// Moving pictures: small effects drawn on top of a scene, in the scene's own pixels (240x266).
// Which picture gets which effects is set in data/live.js. js/effects.js starts and stops them.
// Nothing in here knows about cases, clues or saves.

window.IH_LIVE = (function () {
  'use strict';

  const W = 240, H = 266, TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rgb = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255); };
  const canvas = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; };
  const wipe = c => { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, W, H); };
  // Steady "random" numbers: the same n always gives the same value from 0 to 1.
  const rand = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  // Light changes in steps, as in the art, not in a smooth fade.
  const steps = (v, n) => Math.round(v * n) / n;
  const FAILING = 1.1;      // seconds of quick flicker before a lamp goes out
  const wave = (t, period) => 0.5 - 0.5 * Math.cos(t / period * TAU);

  const pictures = {};
  function picture(src) {
    if (!pictures[src]) {
      const img = new Image();
      pictures[src] = img;
      img.wait = new Promise(done => { img.onload = () => done(true); img.onerror = () => { delete pictures[src]; done(false); }; });
      img.src = src;
    }
    return pictures[src];
  }
  const stencil = name => picture('sprites/fx/' + name + '.png');
  // Keep only what lies inside the stencil.
  function cut(c, name) { c.globalCompositeOperation = 'destination-in'; c.globalAlpha = 1; c.drawImage(stencil(name), 0, 0); c.globalCompositeOperation = 'source-over'; }
  // A round pool of light in four flat steps.
  function pool(c, x, y, r, color, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    for (let i = 0; i < 6; i++) { const v = 'rgba(' + color + ',' + (a * Math.pow(1 - i / 6, 1.5)).toFixed(3) + ')'; g.addColorStop(i / 6, v); g.addColorStop((i + 0.98) / 6, v); }
    g.addColorStop(1, 'rgba(' + color + ',0)');
    c.fillStyle = g; c.fillRect(Math.floor(x - r), Math.floor(y - r), Math.ceil(r * 2) + 1, Math.ceil(r * 2) + 1);
  }
  let lastDrop = null;      // where the drop in the network was last seen
  const once = make => { let v = null; return () => v || (v = make()); };

  // ── The effects ─────────────────────────────────────────────────
  // Each takes its settings and the picture it lies on, and returns draw(ctx, t): t is in seconds.
  // All places are in scene pixels. `mask` names a stencil in sprites/fx/.
  const KINDS = {

    // A lamp or lantern: { x, y, r, amount, color, dropout? }. The light it throws on the picture slowly
    // gets stronger and weaker. dropout is the seconds between moments when an old bulb cuts out.
    // It flickers quickly just before that, and at no other time.
    lamp(s, pic) {
      const lit = once(() => { const c = canvas(); pool(c, s.x, s.y, s.r, '255,255,255', 1); c.globalCompositeOperation = 'source-in'; c.drawImage(pic, 0, 0, W, H); return c.canvas; });
      const color = rgb(s.color || '#ffc870'), amount = s.amount || 0.2;
      return (c, t) => {
        const u = t * 0.75 + s.x, beat = Math.floor(u), ease = 0.5 - 0.5 * Math.cos((u - beat) * Math.PI);
        let n = 1.7 * (rand(beat) + (rand(beat + 1) - rand(beat)) * ease - 0.5);        // a new level about every 1.3 seconds
        if (s.dropout) {
          const round = Math.floor(t / s.dropout), at = t - round * s.dropout - s.dropout * (0.35 + 0.4 * rand(round + 5));
          if ((at > 0 && at < 0.09) || (at > 0.2 && at < 0.26) || (at > 0.34 && at < 0.62)) {
            c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H); pool(c, s.x, s.y, s.r, '6,8,18', 0.6); return;
          }
          if (at > -FAILING && at < 0.34) n = 2 * rand(Math.floor(t * 11)) - 1.2;
        }
        n = steps(clamp(n, -1, 1), 10);
        if (n > 0) {
          c.globalCompositeOperation = 'lighter'; c.globalAlpha = n * amount; c.drawImage(lit(), 0, 0);
          c.globalAlpha = 1; pool(c, s.x, s.y, s.r * 0.8, color, n * amount * 0.35); c.globalCompositeOperation = 'source-over';
        } else if (n < 0) pool(c, s.x, s.y, s.r, '10,6,14', -n * amount * 1.7);
      };
    },

    // A light that breathes: { x, y, r, color, min, max, period, rise?, box? }. box keeps it inside a place.
    glow(s) {
      const color = rgb(s.color);
      return (c, t) => {
        const a = (s.min + (s.max - s.min) * wave(t, s.period || 4)) * (s.rise ? clamp(t / s.rise, 0, 1) : 1);
        if (s.box) { c.beginPath(); c.rect(s.box[0], s.box[1], s.box[2] - s.box[0], s.box[3] - s.box[1]); c.clip(); }
        c.globalCompositeOperation = 'lighter'; pool(c, s.x, s.y, s.r, color, steps(a, 24)); c.globalCompositeOperation = 'source-over';
      };
    },

    // A small light that blinks: { x, y, w, h, color, dark, on, off, r? }. `dark` is its color when it's off.
    blink(s) {
      const color = rgb(s.color), on = s.on || 1.1, off = s.off || 1.1;
      return (c, t) => {
        if (t % (on + off) < on) { c.globalCompositeOperation = 'lighter'; pool(c, s.x + s.w / 2, s.y + s.h / 2, s.r || 9, color, 0.55); c.globalCompositeOperation = 'source-over'; }
        else { c.fillStyle = s.dark; c.fillRect(s.x, s.y, s.w, s.h); }
      };
    },

    // Rows of small lights: { points: [[x, y]], color, r }. Steady, unless one of these is set:
    //   blinks   they go dark together this many times, then stay on
    //   off, on  they go out, or come on, one by one, this many seconds apart, in the order of the points
    lights(s) {
      const color = rgb(s.color), f = (c, t) => s.points.forEach(([x, y], i) => {
        const at = t - 0.4 - i * (s.off || s.on || 0);
        let lit = 1;
        if (s.blinks) lit = t % 0.9 > 0.55 && t < s.blinks * 0.9 ? 0 : 1;
        else if (s.off) lit = at < 0 ? 1 : at < 0.1 ? 0.3 : at < 0.18 ? 0.8 : 0;
        else if (s.on) lit = at < 0 ? 0 : at < 0.1 ? 0.8 : at < 0.18 ? 0.3 : 1;
        if (!lit) return;
        c.globalCompositeOperation = 'lighter'; pool(c, x + 0.5, y + 0.5, s.r || 14, color, steps(lit * (0.5 + 0.12 * wave(t + i * 0.37, 3.2)), 12));
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = lit; c.fillStyle = s.color; c.fillRect(x - 1, y - 1, 3, 3); c.fillStyle = '#e8fffb'; c.fillRect(x, y, 1, 1); c.globalAlpha = 1;
      });
      f.still = 99;
      return f;
    },

    // A drop of water handed round a loop, from knot to knot: { path: [[x, y]], hold, go, color, picture, size }. It rests at each
    // point for `hold` seconds and takes `go` to reach the next. With one point it comes there from wherever it last was, and hangs.
    // picture is a square in sprites/object/, and size is how wide it is drawn, in scene pixels.
    carry(s) {
      const n = s.path.length, each = s.hold + s.go, color = rgb(s.color), drop = picture(s.picture);
      let from = null;
      const f = (c, t) => {
        let x, y, size = s.size;
        if (n === 1) {
          from = from || lastDrop || { x: s.path[0][0], y: s.path[0][1], size };
          const u = clamp(t / s.go, 0, 1), e = u * u * (3 - 2 * u);
          x = from.x + (s.path[0][0] - from.x) * e; y = from.y + (s.path[0][1] - from.y) * e + (u === 1 ? Math.sin((t - s.go) * 1.6) * 1.4 : 0); size = from.size + (size - from.size) * e;
        } else {
          const i = Math.floor(t / each), u = clamp((t - i * each - s.hold) / s.go, 0, 1), e = u * u * (3 - 2 * u), a = s.path[i % n], b = s.path[(i + 1) % n];
          x = a[0] + (b[0] - a[0]) * e; y = a[1] + (b[1] - a[1]) * e + Math.sin(u * Math.PI) * 3;
          lastDrop = { x, y, size };
        }
        x = Math.round(x); y = Math.round(y); size = Math.round(size / 2) * 2;
        c.globalCompositeOperation = 'lighter'; pool(c, x, y, size * 1.3, color, 0.34); c.globalCompositeOperation = 'source-over';
        c.drawImage(drop, x - size / 2, y - size / 2, size, size);
      };
      f.still = 0;
      return f;
    },

    // Handwriting: { strokes: [[[x, y], ...]], color, speed }. The strokes are drawn one after another, at `speed` pixels a second.
    ink(s) {
      const dots = [];
      s.strokes.forEach((line, k) => {
        line.slice(1).forEach(([x1, y1], i) => {
          const [x0, y0] = line[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
          for (let d = i ? 1 : 0; d <= n; d++) dots.push([Math.round(x0 + (x1 - x0) * d / n), Math.round(y0 + (y1 - y0) * d / n), rand(dots.length + k)]);
        });
        for (let d = 0; d < 5; d++) dots.push(null);          // the pencil lifts
      });
      const f = (c, t) => {
        c.fillStyle = s.color;
        dots.slice(0, Math.floor(t * s.speed)).forEach(d => { if (d) { c.globalAlpha = 1; c.fillRect(d[0], d[1], 1, 1); c.globalAlpha = 0.35 + 0.6 * d[2]; c.fillRect(d[0] + 1, d[1], 1, 1); } });
        c.globalAlpha = 1;
      };
      f.still = 99;
      return f;
    },

    // A leaf that was rolled up opens: { mask, patch, x, flat, secs, tint, also? }. mask is the leaf, patch is what lies behind it, and
    // x is the line it rolls up against. Below row `flat` is the stem, which keeps its width. While shut it has the color `tint`,
    // and so has the stencil `also`. shut: true keeps it that way, and back: true rolls it up again.
    unroll(s, pic) {
      const [open, shut, also] = [0, 1, 2].map(i => once(() => {
        if (i === 2 && !s.also) return null;
        const c = canvas(); c.drawImage(pic, 0, 0, W, H);
        if (i) { c.globalCompositeOperation = 'color'; c.fillStyle = s.tint; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#c8b4a4'; c.fillRect(0, 0, W, H); }
        cut(c, i === 2 ? s.also : s.mask); return c.canvas;
      }));
      const f = (c, t) => {
        let u = s.shut ? 0 : clamp(t / s.secs, 0, 1);
        if (s.back) u = 1 - u;
        if (u === 1) return;
        if (also()) { c.globalAlpha = 1 - u; c.drawImage(also(), 0, 0); c.globalAlpha = 1; }
        c.drawImage(stencil(s.patch), 0, 0);
        const green = steps(clamp(u * 2.2, 0, 1), 8);
        for (let y = 0; y < H; y++) {
          const v = clamp(u * 1.7 - (s.flat - y) / s.flat * 0.7, 0, 1), k0 = 0.13 + 0.87 * v * v * (3 - 2 * v), k = k0 + (1 - k0) * clamp((y - s.flat + 24) / 24, 0, 1);
          if (k < 0.5) [-1, 1].forEach(d => c.drawImage(shut(), 0, y, W, 1, s.x - s.x * k + d, y, W * k, 1));       // no gaps while it's shut tight
          [[shut(), 1], [open(), green]].forEach(([img, a]) => { if (a) { c.globalAlpha = a; c.drawImage(img, 0, y, W, 1, s.x - s.x * k, y, W * k, 1); } });
        }
        c.globalAlpha = 1;
      };
      f.still = s.shut || s.back ? 0 : 99;
      if (s.back) f.still = 99;
      return f;
    },

    // Something that grows out from one point: { patch, at: [x, y], r, secs }. patch is the finished thing on an empty background.
    grow(s) {
      const f = (c, t) => { c.beginPath(); c.arc(s.at[0], s.at[1], s.r * clamp(t / s.secs, 0, 1), 0, TAU); c.clip(); c.drawImage(stencil(s.patch), 0, 0); };
      f.still = 99;
      return f;
    },

    // The old picture clears away from one point outward, in ragged clumps: { patch, at: [x, y], r, secs }. patch is what still covers the new one.
    uncover(s) {
      const CELL = 4;
      return (c, t) => {
        if (t >= s.secs) return;
        const p = stencil(s.patch), edge = (s.r + 16) * Math.pow(clamp(t / s.secs, 0, 1), 0.8) - 16;
        for (let y = 0; y < H; y += CELL) for (let x = 0; x < W; x += CELL)
          if (Math.hypot(x - s.at[0], y - s.at[1]) + rand(x * 7 + y) * 16 > edge) c.drawImage(p, x, y, CELL, CELL, x, y, CELL, CELL);
      };
    },

    // The shrinking machine draws its power: { depth, at, hold, spare? }. The lights sag, stutter and
    // come back, once. spare lists circles [x, y, r] that keep their light, such as the water drop.
    dip(s) {
      const dark = canvas(), at = s.at === undefined ? 0.7 : s.at, hold = s.hold || 2.4;
      return (c, t) => {
        const u = t - at;
        if (u < 0 || u > hold + 1.1) return;
        let a = u < 0.12 ? 0.6 : u < 0.22 ? 0.2 : u < 0.4 ? 0.8 : u < hold ? 1 - 0.06 * wave(t, 1.8) : u < hold + 0.1 ? 0.5 : u < hold + 0.25 ? 0.85 : 1 - (u - hold - 0.25) / 0.85;
        wipe(dark); dark.fillStyle = '#04040c'; dark.fillRect(0, 0, W, H);
        dark.globalCompositeOperation = 'destination-out';
        dark.fillStyle = 'rgba(0,0,0,0.8)'; dark.beginPath();
        (s.spare || []).forEach(([x, y, r]) => { dark.moveTo(x + r, y); dark.arc(x, y, r, 0, TAU); });
        dark.fill();
        c.globalAlpha = steps(clamp(a, 0, 1), 10) * s.depth; c.drawImage(dark.canvas, 0, 0); c.globalAlpha = 1;
      };
    },

    // Lights out, and they stay out: { color? }. A quick flicker comes first.
    out(s) {
      const f = (c, t) => {
        const u = t - FAILING, a = u < 0 ? 0.4 * rand(Math.floor(t * 11)) : u < 0.08 ? 0.8 : u < 0.2 ? 0.1 : 1;
        c.globalCompositeOperation = 'multiply'; c.globalAlpha = a; c.fillStyle = s.color || '#40426e'; c.fillRect(0, 0, W, H);
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      };
      f.still = 9;
      return f;
    },

    // Bubbles: { boxes: [[left, top, right, bottom]], count, speed, color, across? }. They rise, or run to the right with across.
    bubbles(s) {
      const color = rgb(s.color || '#dff6ff');
      const dot = (c, x, y, size, a) => {
        c.fillStyle = 'rgba(' + color + ',' + a + ')';
        if (size === 1) c.fillRect(x, y, 1, 1);
        else if (size === 2) { c.fillRect(x, y, 2, 2); c.fillStyle = 'rgba(255,255,255,' + a + ')'; c.fillRect(x, y, 1, 1); }
        else { c.fillRect(x + 1, y, 2, 1); c.fillRect(x + 1, y + 3, 2, 1); c.fillRect(x, y + 1, 1, 2); c.fillRect(x + 3, y + 1, 1, 2); c.fillStyle = 'rgba(255,255,255,' + a + ')'; c.fillRect(x + 1, y + 1, 1, 1); }
      };
      return (c, t) => s.boxes.forEach(([x0, y0, x1, y1], b) => {
        for (let i = 0; i < s.count; i++) {
          const k = rand(b * 31 + i), k2 = rand(b * 17 + i + 90), size = i % 4 === 0 ? 4 : i % 4 === 1 ? 1 : 2, long = s.across ? x1 - x0 : y1 - y0;
          const u = ((i / s.count + k * 0.1) + t * s.speed * (0.75 + k * 0.5) / long) % 1, near = clamp(Math.min(u, 1 - u) * 9, 0, 1);
          const side = Math.round(Math.sin(t * 1.4 + k * 9));
          const x = s.across ? x0 + u * long : x0 + 1 + k2 * (x1 - x0 - size - 2) + side, y = s.across ? y0 + 1 + k2 * (y1 - y0 - size - 2) : y1 - u * long;
          dot(c, Math.round(x), Math.round(y), size, steps(near, 4) * (s.max || 0.85));
        }
      });
    },

    // Water, heat or anything that swims: { mask? or box, amp, wave, speed }. Rows of the picture slide from side to side.
    // With a box, the movement dies away towards the box's top and bottom.
    ripple(s, pic) {
      const p = canvas(), [x0, y0, x1, y1] = s.box || [0, 0, W, H];
      return (c, t) => {
        wipe(p);
        for (let y = y0; y < y1; y++) {
          const soft = s.box ? Math.sin((y - y0 + 0.5) / (y1 - y0) * Math.PI) : 1;
          const dx = Math.round(s.amp * soft * Math.sin(y / s.wave + t * s.speed) + s.amp * 0.4 * soft * Math.sin(y / s.wave * 2.3 - t * s.speed * 0.7));
          p.drawImage(pic, x0, y, x1 - x0, 1, x0 + dx, y, x1 - x0, 1);
        }
        if (s.mask) cut(p, s.mask);
        c.drawImage(p.canvas, 0, 0);
      };
    },

    // Bands of light that run through a shape: { mask, color, dx, dy, gap, width, speed, max }. dx, dy is the way they run.
    shine(s) {
      const p = canvas(), color = rgb(s.color), len = Math.hypot(s.dx, s.dy), ux = s.dx / len, uy = s.dy / len;
      return (c, t) => {
        wipe(p);
        const far = W + H, off = t * s.speed % s.gap;
        p.save(); p.transform(ux, uy, -uy, ux, 0, 0);
        for (let u = -far + off; u < far; u += s.gap) [0, 0.1, 0.2, 0.3, 0.4].forEach(d => {
          p.fillStyle = 'rgba(' + color + ',' + s.max / 9 + ')'; p.fillRect(u + d * s.width, -far, s.width * (1 - d * 2), far * 2);
        });
        p.restore(); cut(p, s.mask);
        c.globalCompositeOperation = 'lighter'; c.drawImage(p.canvas, 0, 0); c.globalCompositeOperation = 'source-over';
      };
    },

    // A shape that gets brighter and dimmer: { mask, color, min, max, period, rise?, tint? }. With tint the shape first takes on the
    // color itself, as far as `tint` (0 to 1). rise is how many seconds it takes to come up.
    pulse(s, pic) {
      const lit = once(() => { const c = canvas(); c.fillStyle = s.color; c.fillRect(0, 0, W, H); cut(c, s.mask); return c.canvas; });
      const dyed = once(() => { const c = canvas(); c.drawImage(pic, 0, 0, W, H); c.globalCompositeOperation = 'color'; c.fillStyle = s.color; c.fillRect(0, 0, W, H); cut(c, s.mask); return c.canvas; });
      return (c, t) => {
        const up = s.rise ? clamp(t / s.rise, 0, 1) : 1;
        if (s.tint) { c.globalAlpha = steps(up * s.tint, 12); c.drawImage(dyed(), 0, 0); }
        c.globalCompositeOperation = 'lighter'; c.globalAlpha = steps(up * (s.min + (s.max - s.min) * wave(t, s.period)), 28);
        c.drawImage(lit(), 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      };
    },

    // Dye in a shape: { mask, color, ... } and one of these:
    //   at, r, secs           a blot that spreads from a point as far as r, and stays there
    //   from, to, secs, rest, pool?   a stretch of color that runs from row `from` down to row `to`, sinks away into the stencil `pool`,
    //                         and comes again after `rest` seconds
    dye(s, pic) {
      const [ink, sunk] = [s.mask, s.pool].map(name => once(() => {
        const c = canvas(); c.drawImage(pic, 0, 0, W, H); c.globalCompositeOperation = 'color'; c.fillStyle = s.color; c.fillRect(0, 0, W, H);
        c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.25; c.fillRect(0, 0, W, H); cut(c, name); return c.canvas;
      }));
      const f = (c, t) => {
        if (s.at) { c.beginPath(); c.arc(s.at[0], s.at[1], s.r * Math.sqrt(clamp(t / s.secs, 0, 1)), 0, TAU); c.clip(); c.drawImage(ink(), 0, 0); return; }
        const u = t % (s.secs + s.rest), LONG = 46, head = s.from + (s.to + LONG - s.from) * u / s.secs;
        for (let y = s.from; y < s.to; y++) {
          const a = steps(clamp((y - head + LONG) / 24, 0, 1) * clamp((head - y) / 6, 0, 1), 6);
          if (a) { c.globalAlpha = a; c.drawImage(ink(), 0, y, W, 1, 0, y, W, 1); }
        }
        const late = u - s.secs * 0.72;
        if (s.pool && late > 0) { c.globalAlpha = 0.7 * steps(clamp(late / 0.5, 0, 1) * clamp((s.secs * 0.28 + s.rest * 0.7 - late) / 1, 0, 1), 8); c.drawImage(sunk(), 0, 0); }
        c.globalAlpha = 1;
      };
      f.still = s.at ? 99 : s.secs * 0.5;
      return f;
    },

    // Glints inside a shape that come and go out of step: { mask, color, max, size, speed, tall? }. size is how long they get.
    shimmer(s) {
      const p = canvas(), color = rgb(s.color), size = s.size || 6, tall = s.tall || 1;
      return (c, t) => {
        wipe(p);
        for (let y = 0, n = 0; y < H; y += tall + 2) for (let x = 0; x < W; x += size + 3) {
          const k = rand(n++), a = Math.max(0, Math.sin(t * s.speed * (0.6 + k) + k * 40) - 0.3) / 0.7;
          if (a > 0) { const w = Math.max(1, Math.round(size * (0.4 + k * 0.6) * a)); p.fillStyle = 'rgba(' + color + ',' + steps(a * s.max, 6) + ')'; p.fillRect(x + Math.round(rand(n + 0.5) * size - w / 2), y + (k > 0.5 ? 1 : 0), w, tall); }
        }
        cut(p, s.mask);
        c.globalCompositeOperation = 'lighter'; c.drawImage(p.canvas, 0, 0); c.globalCompositeOperation = 'source-over';
      };
    },

    // Plants in a light wind: { box, amp, period, top?, phase?, mask?, patch? }. The foot stays put and the tips move; with top it hangs instead.
    // Everything in the box moves. Where something else stands in it, such as a trunk, `mask` picks out the leaves and `patch` is what lies behind them.
    sway(s, pic) {
      const [x0, y0, x1, y1] = s.box, h = y1 - y0, now = canvas();
      const only = once(() => { const c = canvas(); c.drawImage(pic, 0, 0, W, H); cut(c, s.mask); return c.canvas; });
      return (c, t) => {
        if (s.mask) c.drawImage(stencil(s.patch), 0, 0);
        else { wipe(now); now.drawImage(c.canvas, 0, 0); }      // the picture with whatever has moved already
        const gust = 0.65 + 0.35 * Math.sin(t * 0.37 + (s.phase || 0) * 2);
        for (let y = y0; y < y1; y++) {
          const reach = Math.pow(s.top ? (y - y0) / h : (y1 - y) / h, 1.3);
          const dx = Math.round(s.amp * gust * reach * Math.sin(t / s.period * TAU + (s.phase || 0) + (y - y0) / h * 1.2));
          if (dx || s.mask) c.drawImage(s.mask ? only() : now.canvas, x0, y, x1 - x0, 1, x0 + dx, y, x1 - x0, 1);
        }
      };
    },

    // Germs or cells that swim on the spot: { boxes: [[x, y, w, h]], mask, patch, amp, speed }. patch is the bare ground under them.
    swim(s, pic) {
      const only = once(() => { const c = canvas(); c.drawImage(pic, 0, 0, W, H); cut(c, s.mask); return c.canvas; });
      return (c, t) => {
        c.drawImage(stencil(s.patch), 0, 0);
        s.boxes.forEach(([x, y, w, h], i) => {
          const k = rand(i + 3) * 9, v = s.speed * (0.8 + rand(i) * 0.4), ox = s.amp * Math.sin(t * v + k), oy = s.amp * 0.7 * Math.sin(t * v * 0.73 + k * 2);
          for (let col = 0; col < w; col++) c.drawImage(only(), x + col, y, 1, h, x + col + Math.round(ox), y + Math.round(oy + 0.8 * Math.sin(col / 4 - t * v * 5 + k)), 1, h);
        });
      };
    },

    // Specks in the air: { area: [left, top, right, bottom], count, color, vx, vy, drift, max, size?, mask? }. vy below 0 rises.
    motes(s) {
      const color = rgb(s.color), [x0, y0, x1, y1] = s.area, w = x1 - x0, h = y1 - y0, p = canvas(), mod = (v, n) => ((v % n) + n) % n;
      return (c, t) => {
        const d = s.mask ? p : c;
        if (s.mask) wipe(p);
        for (let i = 0; i < s.count; i++) {
          const k = rand(i), k2 = rand(i + 50), v = 0.6 + k * 0.8, size = (s.size || 1) + (i % 5 === 0 ? 1 : 0);
          const u = mod(k2 * w + (s.vx || 0) * t * v, w), n = mod(k * 7.3 * h + s.vy * t * v, h);
          const x = x0 + u + Math.sin(t * 0.7 + k * 20) * (s.drift || 0), y = y0 + n;
          const edge = clamp(Math.min(u / w, 1 - u / w, n / h, 1 - n / h) * 7, 0, 1), a = steps(edge * s.max * (0.55 + 0.45 * Math.sin(t * 1.6 + k2 * 30)), 6);
          if (a > 0) { d.fillStyle = 'rgba(' + color + ',' + a + ')'; d.fillRect(Math.round(x), Math.round(y), size, size); }
        }
        if (s.mask) { cut(p, s.mask); c.drawImage(p.canvas, 0, 0); }
      };
    },

    // Drops: { points: [[x, from, to]], every, color }. A bead swells, falls and breaks into two specks.
    drips(s) {
      return (c, t) => {
        c.fillStyle = s.color;
        s.points.forEach(([x, from, to], i) => {
          const each = s.every * (0.85 + rand(i) * 0.4), at = (t + i * s.every * 0.43) % each, fall = Math.sqrt((to - from) / 130), u = at - 1.1, land = u - fall;
          if (u < 0) c.fillRect(x, from, 1, at < 0.5 ? 1 : 2);
          else if (land < 0) c.fillRect(x, Math.round(from + 130 * u * u), 1, 3);
          else if (land < 0.28) { const o = Math.round(1 + land * 14), y = Math.round(to - Math.sin(land / 0.28 * Math.PI) * 3); c.fillRect(x - o, y, 1, 1); c.fillRect(x + o, y, 1, 1); }
        });
      };
    },

    // Steam: { x, y, h, color, max }. A thin curl that climbs and thins out.
    steam(s) {
      const color = rgb(s.color || '#e8e0d0');
      return (c, t) => {
        for (let i = 0; i < s.h; i++) {
          const u = i / s.h, break_ = Math.sin(i * 0.33 - t * 2.6) + 0.55;
          if (break_ < 0) continue;
          const x = s.x + Math.sin(i / 6 - t * 1.7) * (0.6 + u * 3) + Math.sin(t * 0.5) * u * 2, a = steps((s.max || 0.5) * (1 - u) * clamp(u * 6, 0.3, 1), 8);
          c.fillStyle = 'rgba(' + color + ',' + a + ')'; c.fillRect(Math.round(x), Math.round(s.y - i), u < 0.5 ? 2 : 1, 1);
        }
      };
    },

    // Cold air or fog: { paths: [[x, y, dx, dy]], color, count, max, life, size }. Soft puffs that spread as they go.
    mist(s) {
      const color = rgb(s.color);
      return (c, t) => s.paths.forEach(([x, y, dx, dy], j) => {
        for (let i = 0; i < s.count; i++) {
          const k = rand(i + j * 13), u = (t / s.life + i / s.count + k * 0.1) % 1, e = 1 - (1 - u) * (1 - u), r = s.size * (0.35 + e);
          const px = Math.round(x + dx * e + (k - 0.5) * 8), py = Math.round(y + dy * e + Math.sin(t + k * 9) * 2);
          c.fillStyle = 'rgba(' + color + ',' + steps(s.max * Math.sin(u * Math.PI), 14) + ')';
          for (let q = -Math.round(r / 2); q <= r / 2; q++) { const half = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow(q / (r / 2 + 0.5), 2))) * r); c.fillRect(px - half, py + q, half * 2, 1); }
        }
      });
    },

    // Falling leaves: { area: [left, top, right, ground], every, colors, small? }
    leaves(s) {
      const [x0, y0, x1, ground] = s.area, FALL = 9;
      return (c, t) => {
        const newest = Math.floor(t / s.every);
        for (let n = newest; n >= 0 && n > newest - Math.ceil((FALL + 5) / s.every) - 1; n--) {
          const k = rand(n + 11), at = t - n * s.every, land = ground - rand(n + 40) * 22, secs = FALL * (0.7 + k * 0.4), u = Math.min(1, at / secs);
          const x = Math.round(x0 + rand(n + 70) * (x1 - x0) + Math.sin(at * 1.9 * (u < 1 ? 1 : 0) + k * 6) * 7 * (u < 1 ? 1 : 0) - u * 9), y = Math.round(y0 + (land - y0) * u);
          const a = u < 1 ? 1 : clamp(1 - (at - secs - 2.5) / 1.5, 0, 1);
          if (a <= 0) continue;
          c.globalAlpha = steps(a, 5); c.fillStyle = s.colors[n % s.colors.length];
          const flat = u >= 1 || Math.sin(at * 3.8 + k * 6) > 0;
          if (s.small) { c.fillRect(x, y, flat ? 3 : 1, flat ? 1 : 2); c.globalAlpha = 1; continue; }
          if (flat) { c.fillRect(x - 2, y, 5, 2); c.fillRect(x - 1, y - 1, 3, 1); } else { c.fillRect(x, y - 2, 2, 5); c.fillRect(x - 1, y - 1, 1, 3); }
          c.fillStyle = s.dark || '#a06a10'; c.fillRect(x + (flat ? 3 : 0), y + (flat ? 1 : 2), 1, 1); c.globalAlpha = 1;
        }
      };
    },

    // Birds: { y, every, color, count, from? }. A few cross the sky, then it is empty for a while.
    birds(s) {
      return (c, t) => {
        const trip = 15, at = (t + (s.first || 0)) % s.every, p = canvas.sky || (canvas.sky = canvas());
        if (at > trip) return;
        wipe(p); p.fillStyle = s.color;
        for (let i = 0; i < s.count; i++) {
          const x = Math.round(s.from + (s.to - s.from) * (at / trip) - i * 9 * Math.sign(s.to - s.from) - rand(i) * 4), y = Math.round(s.y + (i % 2 ? 5 : 0) + i * 2 - at * 0.7 + Math.sin(at * 1.2 + i) * 1.5);
          const flap = Math.floor(at * 5 + i * 1.7) % 3;
          p.fillRect(x, y, 1, 1);
          if (flap === 0) { p.fillRect(x - 1, y - 1, 1, 1); p.fillRect(x + 1, y - 1, 1, 1); p.fillRect(x - 2, y - 2, 1, 1); p.fillRect(x + 2, y - 2, 1, 1); }
          else if (flap === 1) { p.fillRect(x - 2, y, 5, 1); }
          else { p.fillRect(x - 1, y, 3, 1); p.fillRect(x - 2, y + 1, 1, 1); p.fillRect(x + 2, y + 1, 1, 1); }
        }
        const [a, b, d, e] = s.sky; c.drawImage(p.canvas, a, b, d - a, e - b, a, b, d - a, e - b);
      };
    },

    // Clouds that drift behind everything else: { clouds, patch, speed }. clouds is their stencil,
    // and patch is the sky without them. The patch also keeps them behind whatever stands in front.
    clouds(s, pic) {
      const p = canvas(), only = once(() => { const c = canvas(); c.drawImage(pic, 0, 0, W, H); cut(c, s.clouds); return c.canvas; });
      return (c, t) => {
        const dx = Math.round(t * s.speed) % W;
        wipe(p); p.drawImage(stencil(s.patch), 0, 0);
        p.globalCompositeOperation = 'source-atop'; p.drawImage(only(), dx, 0); p.drawImage(only(), dx - W, 0);
        c.drawImage(p.canvas, 0, 0);
      };
    },

    // Stars: { points, sky }. They dim and come back, each in its own time.
    stars(s) {
      return (c, t) => s.points.forEach(([x, y], i) => {
        const k = rand(i), a = Math.sin(t * (0.22 + k * 0.5) + k * 50);
        if (a > 0.1) { c.fillStyle = 'rgba(' + rgb(s.sky) + ',' + steps(Math.min(1, a) * 0.85, 5) + ')'; c.fillRect(x, y, 1, 1); }
        else if (a < -0.86) { c.fillStyle = 'rgba(255,255,255,' + steps((-a - 0.86) / 0.14 * 0.5, 5) + ')'; c.fillRect(x - 1, y, 3, 1); c.fillRect(x, y - 1, 1, 3); }
      });
    },

    // A glint on metal or glass: { points: [[x, y]], every, color? }
    glint(s) {
      return (c, t) => s.points.forEach(([x, y], i) => {
        const u = ((t + i * s.every * 0.41) % s.every) / 0.55;
        if (u > 1) return;
        const r = Math.round(Math.sin(u * Math.PI) * 4);
        c.fillStyle = s.color || '#ffffff'; c.fillRect(x - r, y, r * 2 + 1, 1); c.fillRect(x, y - r, 1, r * 2 + 1);
        if (r > 2) c.fillRect(x - 1, y - 1, 3, 3);
      });
    },

    // An old television: { box, round }. A bright band rolls down, and now and then the picture tears sideways.
    tape(s, pic) {
      const [x0, y0, x1, y1] = s.box, w = x1 - x0, h = y1 - y0, p = canvas();
      return (c, t) => {
        wipe(p); p.drawImage(pic, x0, y0, w, h, x0, y0, w, h);
        const round = Math.floor(t / 2.7), at = t - round * 2.7 - rand(round) * 1.4, top = y0 + 8 + rand(round + 9) * (h - 60), tall = 16 + rand(round + 20) * 24;
        if (at > 0 && at < 0.42) for (let y = Math.round(top); y < top + tall; y++) {
          const dx = Math.round((at < 0.1 ? 7 : at < 0.2 ? -5 : at < 0.32 ? 10 : 3) * (0.6 + rand(Math.floor(y / 5) + round) * 0.8));
          p.drawImage(pic, x0, y, w, 1, x0 + dx, y, w, 1); p.drawImage(pic, x0, y, Math.abs(dx) + 1, 1, dx > 0 ? x0 : x1 - Math.abs(dx) - 1, y, Math.abs(dx) + 1, 1);
        }
        const roll = y0 + (t * 34) % (h + 40) - 30;
        for (let i = 0; i < 26; i++) { const y = Math.round(roll + i); if (y < y0 || y >= y1) continue; if (i > 19) p.drawImage(pic, x0, y, w, 1, x0 + (i % 2 ? 2 : -1), y, w, 1); p.fillStyle = 'rgba(255,255,255,' + (i > 19 ? 0.34 : i * 0.012) + ')'; p.fillRect(x0, y, w, 1); }
        for (let i = 0; i < 12; i++) { const n = Math.floor(t * 14) * 12 + i; p.fillStyle = i % 2 ? 'rgba(20,60,50,0.4)' : 'rgba(255,255,255,0.5)'; p.fillRect(x0 + rand(n) * w, y0 + Math.floor(rand(n + 0.5) * h), 3 + rand(n + 0.2) * 14, 1); }
        p.fillStyle = 'rgba(8,24,22,' + (Math.floor(t * 14) % 2 ? 0.07 : 0) + ')'; p.fillRect(x0, y0, w, h);
        c.save(); c.beginPath(); s.edge.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip(); c.drawImage(p.canvas, 0, 0); c.restore();
      };
    },

    // The same television before and while it comes on: { box, edge, light }. `light` is the standby light, [x, y, w, h].
    // Off: the glass is black and the room is dark. With warm: true it switches on: a line of light that opens into
    // snow, a picture that rolls until it catches, and the room brightening with it. Then it gets out of the way.
    telly(s, pic) {
      const [x0, y0, x1, y1] = s.box, w = x1 - x0, h = y1 - y0, mid = Math.round((y0 + y1) / 2), was = canvas(), p = canvas();
      const glass = c => { c.beginPath(); s.edge.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
      const room = (c, lit) => {                                    // 0 is the dark room, 1 is as painted
        const v = steps(lit, 12), mix = (a, b) => Math.round(a + (b - a) * v);
        c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(' + mix(74, 255) + ',' + mix(80, 255) + ',' + mix(112, 255) + ')';
        c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
      };
      const dead = c => {
        c.fillStyle = '#0b1117'; c.fillRect(x0, y0, w, h);
        c.fillStyle = '#101921'; c.beginPath(); c.ellipse(x0 + w * 0.5, mid, w * 0.43, h * 0.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#17232b';                                    // a little of the room, reflected
        for (let y = 0; y < 34; y++) { c.fillRect(x0 + 34 - Math.floor(y / 2), y0 + 13 + y, 13, 1); c.fillRect(x0 + 52 - Math.floor(y / 2), y0 + 13 + y, 4, 1); }
      };
      const standby = (c, a) => {
        const [x, y, lw, lh] = s.light;
        c.globalAlpha = 0.35 + 0.65 * a; c.drawImage(pic, x, y, lw, lh, x, y, lw, lh); c.globalAlpha = 1;
        c.globalCompositeOperation = 'lighter'; pool(c, x + lw / 2, y + lh / 2, 15, '255,170,80', 0.34 * a); c.globalCompositeOperation = 'source-over';
      };
      const inGlass = (c, draw) => { c.save(); glass(c); c.clip(); draw(); c.restore(); };
      const off = c => { room(c, 0); inGlass(c, () => dead(c)); };
      if (!s.warm) {
        const f = (c, t) => { off(c); standby(c, steps(wave(t + 1.2, 2.4), 5)); };
        f.still = 0;
        return f;
      }
      const LINE = 1.7, OPEN = 1.95, SNOW = 2.25, ROLL = 2.75, END = 3.7;
      return (c, t) => {
        if (t >= END) return;
        if (t < LINE) { off(c); standby(c, t < 0.12 ? 0 : t < 0.9 ? Math.floor(t * 16) % 2 : 1); return; }     // the tape goes in
        wipe(was); was.drawImage(c.canvas, 0, 0);                    // the running tape, from the effect under this one
        const n = Math.floor(t * 18), flick = rand(n);
        room(c, t < OPEN ? 0.12 : t < SNOW ? 0.45 + 0.2 * flick : t < ROLL ? 0.4 + 0.25 * flick : clamp(0.6 + 0.4 * (t - ROLL) / (END - ROLL - 0.2), 0, 1));
        inGlass(c, () => {
          dead(c);
          if (t < OPEN) {
            const half = Math.round(w / 2 * clamp((t - LINE) / 0.16, 0.04, 1)), cx = Math.round((x0 + x1) / 2);
            c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(120,220,190,0.25)'; c.fillRect(cx - half, mid - 4, half * 2, 9);
            c.fillStyle = 'rgba(190,245,215,0.6)'; c.fillRect(cx - half, mid - 2, half * 2, 5); c.globalCompositeOperation = 'source-over';
            c.fillStyle = '#f6ffe8'; c.fillRect(cx - half, mid - 1, half * 2, 2);
            return;
          }
          wipe(p);
          if (t < ROLL) {                                          // snow
            p.fillStyle = '#5f8f84'; p.fillRect(x0, y0, w, h);
            for (let i = 0; i < 1100; i++) { const k = rand(i + n * 7.3), size = 1 + Math.floor(rand(i + n * 3.1) * 4); p.fillStyle = i % 3 === 0 ? '#23403f' : i % 3 === 1 ? '#a9d3b8' : '#ecf5cd'; p.fillRect(x0 + Math.floor(k * w), y0 + Math.floor(rand(k * 91 + i) * h / 2) * 2, size, 2); }
          } else {                                                 // the picture, rolling slower and slower
            const u = clamp((t - ROLL) / 0.75, 0, 1), slip = Math.round((1 - u) * (1 - u) * 2 * h) % h;
            p.drawImage(was.canvas, x0, y0, w, h, x0, y0 - slip, w, h);
            if (slip) { p.drawImage(was.canvas, x0, y0, w, h, x0, y1 - slip, w, h); p.fillStyle = '#0b1117'; p.fillRect(x0, y1 - slip - 3, w, 6); }
            for (let i = 0; i < 260 * (1 - u); i++) { const k = rand(i + n * 5.7); p.fillStyle = i % 2 ? '#a9d3b8' : '#23403f'; p.fillRect(x0 + Math.floor(k * w), y0 + Math.floor(rand(k * 77 + i) * h), 3, 1); }
          }
          const tall = Math.max(2, Math.round(h * steps(clamp((t - OPEN) / (SNOW - OPEN), 0, 1), 9)));
          c.drawImage(p.canvas, x0, y0, w, h, x0, mid - (tall >> 1), w, tall);
          const over = steps(0.75 * clamp(1 - (t - OPEN) / 0.6, 0, 1), 8);
          if (over) { c.fillStyle = 'rgba(240,255,225,' + over + ')'; c.fillRect(x0, mid - (tall >> 1), w, tall); }
        });
        standby(c, 1 - clamp((t - ROLL) / 0.6, 0, 1));
      };
    },

    // Something that rattles: { shapes: [outline], amp, on, off }. It rings twice, then rests.
    rattle(s, pic) {
      return (c, t) => {
        const at = t % (s.on * 2 + 0.25 + s.off), ring = at < s.on || (at > s.on + 0.25 && at < s.on * 2 + 0.25);
        if (!ring) return;
        const n = Math.floor(t * 22);
        s.shapes.forEach((edge, i) => {
          const dx = (n + i) % 2 ? 1 : -1, dy = -Math.round(rand(n + i));
          c.save(); c.beginPath(); edge.forEach(([x, y], j) => j ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy)); c.closePath(); c.clip(); c.drawImage(pic, dx, dy, W, H); c.restore();
        });
      };
    },

    // Something round that turns: { x, y, r, spin } in turns a second, or { x, y, r, twitch } in degrees for a nervous needle.
    turn(s, pic) {
      const disc = once(() => { const c = canvas(); c.beginPath(); c.arc(s.x + 0.5, s.y + 0.5, s.r, 0, TAU); c.clip(); c.drawImage(pic, 0, 0, W, H); return c.canvas; });
      return (c, t) => {
        const beat = Math.floor(t * 8), a = s.spin ? Math.floor(t * s.spin * 24) / 24 * TAU : (Math.sin(t * 1.3 + s.x) * 0.5 + (rand(beat + s.x) - 0.5) * 1.4) * s.twitch / 360 * TAU + (s.push || 0) / 360 * TAU * clamp(t * 2, 0, 1);
        c.save(); c.imageSmoothingEnabled = false; c.translate(s.x + 0.5, s.y + 0.5); c.rotate(a); c.translate(-s.x - 0.5, -s.y - 0.5); c.drawImage(disc(), 0, 0); c.restore();
      };
    },

    // A second hand: { x, y, r, color }
    second(s) {
      return (c, t) => {
        const n = Math.floor(t), kick = t - n < 0.09 ? 0.35 : 0, a = (n + 34 + kick) / 60 * TAU;
        c.fillStyle = s.color;
        for (let i = -4; i <= s.r; i += 0.5) c.fillRect(s.x + Math.round(Math.sin(a) * i), s.y - Math.round(Math.cos(a) * i), 1, 1);
        c.fillRect(s.x - 1, s.y - 1, 3, 3);
      };
    },

    // Goods moving along a pipe: { rows: [top, bottom], clear, rings, items: [[left, right]], speed, plain, gold? }.
    // `clear` is an empty column of pipe, `rings` stay in front, and `plain` is the picture without the tag.
    // gold: { item, box, r } is the tagged one. It goes once and does not come back.
    belt(s, pic) {
      const base = s.plain ? picture(s.plain) : pic, [y0, y1] = s.rows, h = y1 - y0;
      return (c, t) => {
        const gone = Math.round(t * s.speed), g = s.gold;
        if (g) c.drawImage(base, g.box[0], g.box[1], g.box[2] - g.box[0], g.box[3] - g.box[1], g.box[0], g.box[1], g.box[2] - g.box[0], g.box[3] - g.box[1]);
        c.save(); c.beginPath(); c.rect(0, y0, W, h); c.clip();
        c.drawImage(base, s.clear, y0, 1, h, 0, y0, W, h);
        s.items.forEach(([a, b], i) => {
          const tagged = g && g.item === i, x = a + gone, from = tagged && x < W + 20 ? pic : base, w = b - a, at = ((x + w) % (W + w)) - w;
          c.drawImage(from, a, y0, w, h, at, y0, w, h);
        });
        s.rings.forEach(([a, b]) => c.drawImage(base, a, y0, b - a, h, a, y0, b - a, h));
        c.restore();
        if (g) { const x = s.items[g.item][1] - 4 + gone; if (x < W + g.r) { c.globalCompositeOperation = 'lighter'; pool(c, x, (y0 + y1) / 2, g.r, '255,170,30', 0.4 + 0.1 * Math.sin(t * 5)); c.globalCompositeOperation = 'source-over'; } }
      };
    },

    // A spark that runs along a line and goes out at the end: { path: [[x, y]], speed, color, rest }
    spark(s) {
      const color = rgb(s.color), legs = s.path.slice(1).map((p, i) => Math.hypot(p[0] - s.path[i][0], p[1] - s.path[i][1])), whole = legs.reduce((a, b) => a + b, 0);
      const spot = d => { let i = 0; while (i < legs.length - 1 && d > legs[i]) d -= legs[i++]; const u = clamp(d / legs[i], 0, 1), a = s.path[i], b = s.path[i + 1]; return [Math.round(a[0] + (b[0] - a[0]) * u), Math.round(a[1] + (b[1] - a[1]) * u)]; };
      return (c, t) => {
        const run = whole / s.speed, at = t % (run + s.rest), d = at * s.speed;
        if (at < run) {
          for (let i = 14; i >= 0; i--) if (d - i * 2.5 > 0) { const [x, y] = spot(d - i * 2.5), size = i < 4 ? 3 : i < 9 ? 2 : 1; c.fillStyle = 'rgba(' + color + ',' + steps(0.9 * (1 - i / 15), 8) + ')'; c.fillRect(x - (size >> 1), y - (size >> 1), size, size); }
          const [x, y] = spot(d); c.globalCompositeOperation = 'lighter'; pool(c, x, y, 14, color, 0.6); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#ffffff'; c.fillRect(x - 2, y - 1, 5, 3); c.fillRect(x - 1, y - 2, 3, 5);
        } else if (at < run + 0.7) { const u = (at - run) / 0.7, [x, y] = s.path[s.path.length - 1]; c.globalCompositeOperation = 'lighter'; pool(c, x, y, 12 + u * 22, color, steps(0.9 * (1 - u), 8)); }
        c.globalCompositeOperation = 'source-over';
      };
    },

    // Slips laid out in rows: { patch, rows: [[left, top, width, height]], first?, each }. Everything starts hidden under the
    // bare floor. `first` rows are dealt slip by slip; later rows come down whole. from says how many are already there.
    deal(s, pic) {
      const f = (c, t) => {
        const done = s.from || 0;
        s.rows.forEach(([x, y, w, h], i) => {
          if (i < done) return;
          const last = s.upto !== undefined && i >= s.upto, start = 0.5 + (i - done) * s.each;
          if (!last && t > start + (i === 0 ? 5 * 0.42 : 0.16)) return;
          if (!last && i === 0) { const n = clamp(Math.floor((t - start) / 0.42) + 1, 0, 5), cutAt = Math.round(w * n / 5); if (cutAt < w) c.drawImage(stencil(s.patch), x + cutAt, y, w - cutAt, h, x + cutAt, y, w - cutAt, h); return; }
          c.drawImage(stencil(s.patch), x, y, w, h, x, y, w, h);
          if (!last && t > start) c.drawImage(pic, x, y, w, h, x, y - 3, w, h);       // on its way down
        });
      };
      return f;
    },

    // Stain drifting down through an empty room: { area, color, count, secs }. It falls, fades, and lights up nothing.
    fallout(s) {
      const color = rgb(s.color), [x0, y0, x1, y1] = s.area;
      return (c, t) => {
        for (let i = 0; i < s.count; i++) {
          const k = rand(i), k2 = rand(i + 200), at = t - k2 * 3.2;
          if (at < 0) continue;
          const u = at / (s.secs * (0.7 + k * 0.6));
          if (u > 1) continue;
          const x = x0 + rand(i + 400) * (x1 - x0) + Math.sin(at * 1.3 + k * 20) * 5, y = y0 + (y1 - y0) * u;
          c.fillStyle = 'rgba(' + color + ',' + steps(0.95 * Math.pow(1 - u, 0.8), 8) + ')'; const size = i % 3 ? 1 : 2; c.fillRect(Math.round(x), Math.round(y), size, size);
        }
      };
    },
  };

  // ── Playing them ────────────────────────────────────────────────
  // One player for each canvas. `gate` answers a layer's `requires` rule.
  // A layer may wait for a cue (`cue: 'name'`) or stop at one (`until: 'name'`). Cues come from story steps.
  function player(el) {
    const ctx = el.getContext('2d');
    let raf = null, gen = 0, showing = null, layers = [], cues = {}, waiting = [], base = null, under = null;
    const moving = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const files = specs => specs.flatMap(s => [s.mask, s.patch, s.clouds, s.also, s.pool].filter(Boolean).map(stencil).concat([s.plain, s.picture].filter(Boolean).map(picture)));

    function paint(c, now, gate) {
      const go = moving();
      if (!go && !layers.some(l => l.draw.still !== undefined)) { wipe(c); return; }
      wipe(c); c.imageSmoothingEnabled = false;
      c.drawImage(under || base, 0, 0, W, H);          // the picture itself, so that light adds to it and shade falls on it
      layers.forEach(l => {
        const s = l.spec;
        if (s.requires && !gate(s.requires)) { l.t0 = null; return; }
        if (s.until && cues[s.until] !== undefined) return;
        if (s.cue && cues[s.cue] === undefined) return;
        if (!go && l.draw.still === undefined) return;                 // no movement: only what must be seen
        if (l.t0 === null) l.t0 = now;
        const t = go ? now - (s.cue ? cues[s.cue] : l.t0) : l.draw.still;
        c.save(); l.draw(c, Math.max(0, t)); c.restore();
      });
    }
    function stop() { gen++; under = null; showing = null; if (raf) cancelAnimationFrame(raf); raf = null; layers = []; cues = {}; waiting = []; wipe(ctx); el.style.display = 'none'; }
    // opts: cue (one name or several), gate, delay in ms, onFrame
    function play(src, specs, opts) {
      const o = opts || {};
      if (showing === src && !o.cue && !Object.keys(cues).length && !waiting.length) return;      // already on, so don't start over
      stop();
      if (!specs || !specs.length) return;
      showing = src;
      const mine = gen, pic = picture(src);
      Promise.all([pic].concat(files(specs)).map(i => i.wait)).then(ok => {
        if (mine !== gen || !ok[0]) return;
        base = pic;
        layers = specs.map(spec => ({ spec, draw: KINDS[spec.kind](spec, pic), t0: null }));
        el.style.display = 'block';
        const clock = performance.now() / 1000;
        [].concat(o.cue || [], waiting.splice(0)).forEach(name => { cues[name] = clock; });
        let last = 0;
        (function loop() {
          if (mine !== gen) return;
          const now = performance.now() / 1000;
          if (now - last > 0.03) { last = now; paint(ctx, now, o.gate || (() => true)); }     // about 30 frames a second
          raf = requestAnimationFrame(loop);
        })();
      });
    }
    // '-name' takes a cue back.
    function cue(names) {
      [].concat(names).forEach(name => {
        if (name[0] === '-') delete cues[name.slice(1)];
        else if (layers.length) cues[name] = performance.now() / 1000;
        else waiting.push(name);
      });
    }
    // Lay the effects over this canvas instead of their own picture, while one picture slowly turns into the next.
    const over = cv => { under = cv; };
    return { play, stop, cue, over };
  }
  // Load the pictures firstFrame needs. Nothing to wait for if none of the effects starts by covering something.
  const covers = s => ['deal', 'uncover', 'telly'].includes(s.kind) || (s.kind === 'unroll' && s.shut), parts = s => [s.mask, s.patch, s.also].filter(Boolean).map(stencil);
  const ready = (src, specs) => Promise.all(specs.some(covers) ? [picture(src)].concat(specs.filter(covers).flatMap(parts)).map(i => i.wait) : []);
  // The first moment of a picture's effects, for joining a change of scene without a jump.
  function firstFrame(c, src, specs, cue, gate) {
    const names = [].concat(cue || []), pic = picture(src);
    if (!pic.complete || !pic.naturalWidth) return;
    specs.forEach(s => {
      if ((s.requires && !gate(s.requires)) || (s.cue && !names.includes(s.cue)) || !covers(s) || !parts(s).every(i => i.complete)) return;
      const k = canvas(); KINDS[s.kind](s, pic)(k, 0); c.imageSmoothingEnabled = false; c.drawImage(k.canvas, 0, 0, c.canvas.width, c.canvas.height);
    });
  }

  return { player, ready, firstFrame, picture, stencil };
})();
