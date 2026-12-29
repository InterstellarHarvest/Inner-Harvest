// Scene effects: everything drawn behind, on or over the scene picture.
// The engine calls these through window.IH_FX. Nothing in here knows about
// cases, clues or saves.

window.IH_FX = (function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const sceneImg  = $('scene-img');
  const sceneImgB = $('scene-img-b');
  const glowEl    = $('scene-glow');
  const starsCvs  = $('scene-stars');
  const partCvs   = $('scene-particles');   // 480×532: twice the 240×266 scene art

  const LIVE = window.IH_LIVE;
  const live = LIVE.player($('scene-live'));
  let gate = () => true;                    // the engine's answer to a layer's `requires` rule
  const named = {};                         // drawn placeholder → the name its picture will have
  const liveKey = src => named[src] || (src || '').replace('sprites/scene/', '').replace('.png', '');
  // Start what moves in this picture (see data/live.js).
  const playLive = (src, cue) => live.play(src, IH_LIVE_FX[liveKey(src)], { cue, gate: r => gate(r) });

  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hexToRgb = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255); };
  const lerp = (a, b, t) => a + (b - a) * t;

  // ── Placeholder scenes ──────────────────────────────────────────
  // A scene is a picture path, or { label, note, color, name? } while there is no art for it yet.
  // Those are drawn once as a labeled box and used like any other picture. `name` is the picture's future
  // name, such as 'ch6/office', so its effects in data/live.js already play.
  const VIEW_W = 480, VIEW_H = 532;         // the scene window, twice the 240x266 scene art
  const drawn = {};
  function sceneSrc(scene) {
    if (!scene || typeof scene === 'string') return scene;
    const key = scene.label + '|' + scene.note + '|' + scene.color;
    if (drawn[key]) return drawn[key];
    const cv = document.createElement('canvas'), c = cv.getContext('2d'), W = VIEW_W, H = VIEW_H;
    cv.width = W * 2; cv.height = H * 2;
    c.scale(2, 2);
    c.fillStyle = scene.color; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < H; y += 24) for (let x = (y / 24 % 2) * 24; x < W; x += 48) c.fillRect(x, y, 24, 24);
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.setLineDash([12, 9]);
    c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center';
    const wrap = (text, font, width) => {
      c.font = font;
      return text.split(' ').reduce((lines, word) => {
        const next = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + word : word;
        if (c.measureText(next).width > width && lines[lines.length - 1]) lines.push(word); else lines[lines.length - 1] = next;
        return lines;
      }, ['']);
    };
    c.fillStyle = 'rgba(255,255,255,0.65)'; c.font = '18px VT323, monospace';
    c.fillText('placeholder scene', W / 2, 50);
    let y = 112;
    c.fillStyle = '#ffffff';
    wrap(scene.label, '20px "Press Start 2P", monospace', W - 90).forEach(l => { c.fillText(l, W / 2, y); y += 32; });
    y += 4;
    c.fillStyle = 'rgba(255,255,255,0.88)';
    wrap(scene.note || '', '23px VT323, monospace', W - 100).forEach(l => { c.fillText(l, W / 2, y); y += 26; });
    drawn[key] = cv.toDataURL('image/png');
    if (scene.name) named[drawn[key]] = scene.name;
    return drawn[key];
  }

  // Load a picture into an <img>. Only the latest request for an element wins
  // (imgEl.wantSrc), so a slow earlier load can't replace the current picture.
  function loadImg(imgEl, src) {
    imgEl.wantSrc = src;
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        if (imgEl.wantSrc !== src) { resolve(false); return; }
        imgEl.src = src;
        resolve(true);
      };
      img.onerror = () => {
        if (imgEl.wantSrc === src) imgEl.wantSrc = null;   // let a later visit retry
        resolve(false);
      };
      img.src = src;
    });
  }

  // Swap the scene picture; does nothing if it is already showing or loading.
  function setScene(scene) {
    const src = sceneSrc(scene);
    if (!src || sceneImg.wantSrc === src) return;
    sceneImg.classList.remove('loaded');
    sceneImg.classList.toggle('placeholder', src.startsWith('data:'));
    loadImg(sceneImg, src).then(ok => { if (ok) sceneImg.classList.add('loaded'); });
  }

  // ── Moving between scenes ───────────────────────────────────────
  // mode: 'cut'     a quick fade
  //       'wobble'  travel: the old scene is pushed out and both ripple like water.
  //                 opts.up says whether you move up or down the plant
  //       'shrink'  a mosaic like the SNES's: the picture steps through bigger and bigger blocks
  //                 while it zooms into opts.x, opts.y (percent) and darkens, then the new one resolves
  //       'grow'    the same, backwards
  //       'slow'    one picture turns into the next while its effects carry on
  // opts.cue goes to the new picture's effects.
  // onDone runs once the new scene is in place. Players who turn motion off get the fade.
  const moveCvs = $('scene-move');
  const MOVE_MS = { cut: 260, slow: 3400, wobble: 900, shrink: 1500, grow: 1300 };
  let moveRAF = null, moveGen = 0;

  // Copy a picture into a canvas the size of the scene window, cropped the way CSS "cover" does.
  function grab(img, plain) {
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.width = VIEW_W; cv.height = VIEW_H;
    c.fillStyle = '#0a0e1a'; c.fillRect(0, 0, VIEW_W, VIEW_H);
    if (!img || !img.naturalWidth) return cv;
    const k = Math.max(VIEW_W / img.naturalWidth, VIEW_H / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k;
    c.imageSmoothingEnabled = k < 1;
    c.drawImage(img, (VIEW_W - w) / 2, (VIEW_H - h) / 2, w, h);
    c.imageSmoothingEnabled = false;
    if (!plain && img === sceneImg && $('scene-live').style.display === 'block') c.drawImage($('scene-live'), 0, 0, VIEW_W, VIEW_H);   // as it looks right now
    return cv;
  }

  // opts.from: a canvas to start from instead of the scene on show.
  function copy(cv) { const c = document.createElement('canvas'); c.width = VIEW_W; c.height = VIEW_H; c.getContext('2d').drawImage(cv, 0, 0); return c; }
  // Change from the scene on show to a canvas, such as the route map.
  function moveToCanvas(cv, mode, opts, onDone) {
    const gen = ++moveGen;
    if (moveRAF) cancelAnimationFrame(moveRAF);
    const from = grab(sceneImg.classList.contains('loaded') ? sceneImg : null);
    stopAmbient(); stopLiving(); live.stop();
    run(from, copy(cv), reduceMotion() ? 'cut' : mode, opts || {}, gen, () => { moveCvs.style.display = 'none'; onDone(); });
  }
  function moveTo(scene, mode, opts, onDone) {
    const src = sceneSrc(scene), gen = ++moveGen, o = opts || {};
    if (moveRAF) cancelAnimationFrame(moveRAF);
    const old = o.from ? copy(o.from) : grab(sceneImg.classList.contains('loaded') ? sceneImg : null, mode === 'slow');
    const pic = new Image();
    pic.onload = pic.onerror = () => LIVE.ready(src, IH_LIVE_FX[liveKey(src)] || []).then(() => {
      if (gen !== moveGen) return;
      const next = grab(pic), how = reduceMotion() ? 'cut' : mode;
      stopAmbient(); stopLiving();
      if (how !== 'slow') live.stop();
      $('scene-live').style.zIndex = how === 'slow' ? 13 : '';       // the lantern goes on flickering over the change
      if (!reduceMotion()) LIVE.firstFrame(next.getContext('2d'), src, IH_LIVE_FX[liveKey(src)] || [], o.cue, r => gate(r));
      if (how === 'slow') live.over(moveCvs);
      run(old, next, how, o, gen, () => { $('scene-live').style.zIndex = ''; if (how === 'slow') live.stop(); playLive(src, o.cue); moveCvs.style.display = 'none'; onDone(); });
      setScene(scene);
    });
    pic.src = src;
  }

  function run(a, b, mode, o, gen, done) {
    const ctx = moveCvs.getContext('2d'), W = VIEW_W, H = VIEW_H, t0 = performance.now();
    // Block sizes in scene pixels, held for equal beats. Every block takes one color from the
    // picture, never a blend, and the grid stays pinned to the top left corner, as on the SNES.
    const BLOCKS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16], TOP = BLOCKS.length - 1;
    const small = document.createElement('canvas'), sctx = small.getContext('2d');
    const mosaic = (img, step, zoom, x, y) => {
      const w = W / zoom, h = H / zoom, left = x / 100 * (W - w), top = y / 100 * (H - h), px = BLOCKS[step] * 2;
      ctx.imageSmoothingEnabled = false;
      if (step === 0) ctx.drawImage(img, left, top, w, h, 0, 0, W, H);
      else {
        small.width = Math.ceil(W / px); small.height = Math.ceil(H / px);
        sctx.imageSmoothingEnabled = false;
        sctx.drawImage(img, left, top, small.width * px / zoom, small.height * px / zoom, 0, 0, small.width, small.height);
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
        ctx.drawImage(small, 0, 0, small.width * px, small.height * px);
      }
      const dark = [0, 0, 0, 0, 0, 0.12, 0.27, 0.43, 0.6, 0.8][step];
      if (dark) { ctx.fillStyle = 'rgba(0,0,0,' + dark + ')'; ctx.fillRect(0, 0, W, H); }
    };
    const frame = p => {
      if (mode === 'wobble') {
        // Both scenes sit on one tall strip that slides past, each band of rows swaying.
        const e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), sway = Math.sin(Math.PI * p) * 34, BAND = 4;
        const top = o.up ? b : a, bottom = o.up ? a : b, shift = (o.up ? 1 - e : e) * H;
        for (let y = 0; y < H; y += BAND) {
          const ripple = Math.sin(y / 34 + p * 13), at = y + shift + ripple * sway * 0.5, img = at < H ? top : bottom;
          const sy = Math.max(0, Math.min(H - BAND, at < H ? at : at - H));
          ctx.drawImage(img, 0, sy, W, BAND, ripple * sway - sway, y, W + sway * 2, BAND);
        }
      } else if (mode === 'cut' || mode === 'slow') {
        ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0);
        ctx.globalAlpha = p; ctx.drawImage(b, 0, 0); ctx.globalAlpha = 1;
      } else {
        const x = o.x === undefined ? 50 : o.x, y = o.y === undefined ? 50 : o.y, shrink = mode === 'shrink';
        const half = p < 0.5 ? p * 2 : (1 - p) * 2, step = Math.min(TOP, Math.floor(half * (TOP + 1))), zoom = 1 + step / TOP * 1.6;
        if (p < 0.5) mosaic(a, step, shrink ? zoom : 1, x, y);
        else mosaic(b, step, shrink ? 1 : zoom, x, y);
      }
    };
    frame(0);
    moveCvs.style.display = 'block';
    (function loop(now) {
      if (gen !== moveGen) return;
      const p = Math.max(0, Math.min(1, (now - t0) / MOVE_MS[mode]));
      frame(p);
      if (p < 1) moveRAF = requestAnimationFrame(loop);
      else { moveRAF = null; done(); }
    })(t0);
  }
  // ── From the title menu into the game ───────────────────────────
  // The break room breaks up into bigger and bigger blocks, as on the SNES, and goes dark. There is a beat of black,
  // `go` puts the game in place under it, and the blocks clear away from the scene outward once `ready()` is true.
  // room: { picture, bug, lampOff }: the painting, the ladybug's canvas, and the shade of the switched-off lamp.
  // Returns skip(), which jumps to the end.
  const BLACK_MS = 380, ROOM_MS = 950, CLEAR_MS = 1000, PANELS_MS = 620;
  function enterGame(room, go, ready, done) {
    const cv = $('title-exit'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
    const small = document.createElement('canvas'), s = small.getContext('2d');
    const whole = document.createElement('canvas'), w = whole.getContext('2d');
    whole.width = W; whole.height = H;
    let went = false, over = false, raf = null, clear = 0;
    const t0 = performance.now(), CELL = 20;
    const rand = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    const enter = () => { if (!went) { went = true; go(); } };
    const finish = () => { if (over) return; over = true; if (raf) cancelAnimationFrame(raf); enter(); cv.style.display = 'none'; done(); };
    const black = () => { c.globalAlpha = 1; c.fillStyle = '#05070c'; c.clearRect(0, 0, W, H); c.fillRect(0, 0, W, H); };
    const mosaic = p => {
      const SIZES = [4, 8, 12, 16, 20, 32, 40, 64, 80], i = Math.min(SIZES.length - 1, Math.floor(p * SIZES.length)), px = SIZES[i];
      w.globalCompositeOperation = 'source-over';
      if (room.picture.naturalWidth) w.drawImage(room.picture, 0, 0, W, H);
      w.drawImage(room.bug, 0, 0, W, H);
      room.lampOff(w);
      small.width = Math.ceil(W / px); small.height = Math.ceil(H / px);
      s.imageSmoothingEnabled = c.imageSmoothingEnabled = false;
      s.drawImage(whole, 0, 0, small.width * px, small.height * px, 0, 0, small.width, small.height);
      c.globalAlpha = 1; c.drawImage(small, 0, 0, small.width * px, small.height * px);
      c.fillStyle = 'rgba(5,7,12,' + [0, 0, 0.06, 0.14, 0.26, 0.4, 0.56, 0.74, 0.9][i] + ')'; c.fillRect(0, 0, W, H);
    };
    // Every block waits its turn, by its distance from the scene and a little luck, then goes in four steps.
    const uncover = p => {
      c.clearRect(0, 0, W, H); c.fillStyle = '#05070c';
      for (let y = 0; y < H; y += CELL) for (let x = 0; x < W; x += CELL) {
        const far = Math.hypot(x + 10 - 240, y + 10 - 330) / 790, start = far * 0.55 + rand(x * 0.37 + y * 1.91) * 0.2;
        const a = 1 - Math.floor(Math.max(0, Math.min(1, (p - start) / 0.25)) * 4) / 4;
        if (a) { c.globalAlpha = a; c.fillRect(x, y, CELL, CELL); }
      }
      c.globalAlpha = 1;
    };
    (function loop() {
      if (over) return;
      const t = performance.now() - t0 - PANELS_MS;
      if (clear) {
        const p = (performance.now() - clear) / CLEAR_MS;
        if (p >= 1) { finish(); return; }
        uncover(p);
      } else if (t >= 0) {
        cv.style.display = 'block';
        if (t < ROOM_MS) mosaic(t / ROOM_MS);
        else {
          black();
          enter();
          // A picture that never loads must not leave the player in the dark.
          if (t > ROOM_MS + BLACK_MS && (ready() || t > ROOM_MS + 5000)) clear = performance.now();
        }
      }
      raf = requestAnimationFrame(loop);
    })();
    return finish;
  }

  function stopMove() { moveGen++; if (moveRAF) cancelAnimationFrame(moveRAF); moveRAF = null; moveCvs.style.display = 'none'; }

  // ── Scale strip ─────────────────────────────────────────────────
  // A tape measure across the top. `level` is a power of ten in meters: -2 means the
  // whole strip is 1 centimeter long. It has five numbered divisions, each cut in half.
  const stripCvs = $('scale-strip');
  const UNITS = [[2.99, 'km', 'kilometer', 1e3], [-0.01, 'm', 'meter', 1], [-1.99, 'cm', 'centimeter', 1e-2], [-2.99, 'mm', 'millimeter', 1e-3], [-6.01, '\u03bcm', 'micrometer', 1e-6], [-99, 'nm', 'nanometer', 1e-9]];
  let stripLevel = 0, stripRAF = null;
  function drawStrip(level) {
    const c = stripCvs.getContext('2d'), W = stripCvs.width, H = stripCvs.height, FROM = 16, LONG = W - 24;
    stripLevel = level;
    c.fillStyle = '#d9cf96'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#a89c62'; c.fillRect(0, H - 3, W, 3);
    const near = Math.round(level), u = UNITS.find(v => near > v[0] - 0.02), n = Math.round(Math.pow(10, near) / u[3]);
    const label = n + ' ' + u[2] + (n > 1 ? 's' : '');
    c.font = '34px VT323, monospace';
    const room = W - c.measureText(label).width - 60;   // numbers stop before the label
    c.fillStyle = '#23291f'; c.textAlign = 'center';
    c.font = '29px VT323, monospace';
    for (let k = Math.floor(level) - 2; k <= Math.ceil(level); k++) {   // marks 10^k meters apart
      const gap = Math.pow(10, k - level) * LONG, unit = UNITS.find(v => k > v[0] - 0.02);
      if (gap < 12) continue;
      for (let i = 0; i * gap <= LONG + 1; i++) {
        if (i && i % 10 === 0) continue;                // the next size up draws this one
        const x = FROM + i * gap, numbered = i % 2 === 0, tall = numbered || gap > LONG / 2;
        c.fillRect(x - 2, 0, tall ? 4 : 2, Math.min(tall ? 18 : 10, 6 + gap * 0.13));
        if (numbered && i && gap >= 45 && gap < 450 && x < room) c.fillText(Math.round(i * Math.pow(10, k) / unit[3] * 10) / 10 + ' ' + unit[1], x, 41);
      }
    }
    c.font = '34px VT323, monospace';
    c.textAlign = 'right';
    c.fillStyle = c.strokeStyle = '#0b5a47'; c.lineWidth = 1;
    c.fillText(label, W - 16, 41); c.strokeText(label, W - 16, 41);
    stripCvs.setAttribute('aria-label', 'Scale: ' + label);
  }
  function scaleTo(level, ms) {
    if (stripRAF) cancelAnimationFrame(stripRAF);
    stripRAF = null;
    if (!ms || reduceMotion() || level === stripLevel) { drawStrip(level); return; }
    const from = stripLevel, t0 = performance.now();
    (function loop(now) {
      const p = Math.max(0, Math.min(1, (now - t0) / ms)), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
      drawStrip(p < 1 ? from + (level - from) * e : level);
      stripRAF = p < 1 ? requestAnimationFrame(loop) : null;
    })(t0);
  }

  function radialGlow(rgb, x, y, size, mid) {
    return 'radial-gradient(circle at ' + x + '% ' + y + '%, rgba(' + rgb + ',1) 0%, rgba(' + rgb + ',0.5) ' +
      (size * mid) + '%, rgba(' + rgb + ',0) ' + size + '%)';
  }

  // ── Living background ───────────────────────────────────────────
  // Two pictures breathing into each other, plus an optional glow and a column
  // of rising particles. Spec (location.livingBg):
  //   { frameB?, period, bMin, bMax, ease?: 'linear',
  //     rise?: seconds for the glow to come up from nothing,
  //     glow?:    { color, x, y, size, min?, max, phaseOffset? },
  //     relight?: { size, min, max, filter },   the scene picture itself, brightened around the
  //                 glow's center, so the light falls on what is painted there. Not with frameB
  //     shimmer?: { color, count, speed, colX, colW, top, bottom, size, max, blur, wobble } }
  // Players who turn motion off get the glow, holding still.
  let livingRAF = null;
  let livingGen = 0;   // a stopped loop sees a newer generation and does not reschedule itself

  function startLiving(spec) {
    stopLiving();
    const gen = livingGen;
    if (spec.frameB) loadImg(sceneImgB, spec.frameB).then(ok => { if (ok) sceneImgB.classList.add('loaded'); });
    const g = spec.glow || null, relit = spec.relight || null;
    if (relit) {
      const fade = 'radial-gradient(circle at ' + g.x + '% ' + g.y + '%, #000 0%, rgba(0,0,0,0.55) ' + relit.size * 0.4 + '%, transparent ' + relit.size + '%)';
      sceneImgB.style.filter = relit.filter;
      sceneImgB.style.maskImage = sceneImgB.style.webkitMaskImage = fade;
      loadImg(sceneImgB, sceneImg.wantSrc).then(ok => { if (ok && gen === livingGen) sceneImgB.classList.add('loaded'); });
    }
    if (g) {
      glowEl.style.background = radialGlow(hexToRgb(g.color), g.x, g.y, g.size, 0.45);
      glowEl.style.display = 'block';
    }
    const sh = spec.shimmer || null, W = partCvs.width, H = partCvs.height;
    const ctx = sh ? partCvs.getContext('2d') : null;
    const parts = [];
    let col = null;
    if (sh) {
      col = { x: sh.colX / 100 * W, w: sh.colW / 100 * W, top: sh.top / 100 * H, bot: sh.bottom / 100 * H, rgb: hexToRgb(sh.color) };
      partCvs.style.display = 'block';
    }
    function spawn(p, atBottom) {
      p.x = col.x + (Math.random() - 0.5) * col.w;
      p.y = atBottom ? col.bot : col.bot - Math.random() * (col.bot - col.top);
      p.s = sh.speed * (0.55 + Math.random() * 0.9);
      p.r = sh.size * (0.6 + Math.random() * 0.9);
      p.ph = Math.random() * Math.PI * 2;
      return p;
    }
    const ease = p => spec.ease === 'linear' ? (p < 0.5 ? p * 2 : (1 - p) * 2) : 0.5 - 0.5 * Math.cos(2 * Math.PI * p);
    const still = reduceMotion(), t0 = performance.now();
    let last = t0, phase = still ? 0.25 : 0;
    (function loop() {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      phase += dt / Math.max(0.05, spec.period);
      if (spec.frameB) sceneImgB.style.opacity = lerp(spec.bMin, spec.bMax, ease(phase % 1)).toFixed(3);
      const up = still || !spec.rise ? 1 : Math.min(1, (now - t0) / 1000 / spec.rise);
      if (g) glowEl.style.opacity = (up * lerp(g.min || 0, g.max, ease(((phase + (g.phaseOffset || 0)) % 1 + 1) % 1))).toFixed(3);
      if (relit) sceneImgB.style.opacity = (up * lerp(relit.min, relit.max, ease(phase % 1))).toFixed(3);
      if (sh && !still) {
        ctx.clearRect(0, 0, W, H);
        while (parts.length < sh.count) parts.push(spawn({}, false));
        const span = Math.max(1, col.bot - col.top), edge = 0.22;
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = ctx.shadowColor = 'rgb(' + col.rgb + ')';
        ctx.shadowBlur = sh.blur;
        parts.forEach(q => {
          q.y -= q.s * dt; q.x += Math.sin(now / 1000 * 1.3 + q.ph) * sh.wobble * dt;
          if (q.y < col.top) spawn(q, true);
          const rel = (q.y - col.top) / span;
          const a = sh.max * Math.min(1, rel / edge) * Math.min(1, (1 - rel) / edge);
          if (a <= 0) return;
          ctx.globalAlpha = a;
          ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
      }
      if (gen === livingGen && !still) livingRAF = requestAnimationFrame(loop);
    })();
  }

  function stopLiving() {
    livingGen++;
    if (livingRAF) { cancelAnimationFrame(livingRAF); livingRAF = null; }
    sceneImgB.style.opacity = '0'; sceneImgB.classList.remove('loaded'); sceneImgB.wantSrc = null;
    sceneImgB.style.filter = sceneImgB.style.maskImage = sceneImgB.style.webkitMaskImage = '';
    clearGlow(); clearParticles();
  }
  function clearGlow() { glowEl.style.opacity = '0'; glowEl.style.display = 'none'; }
  function clearParticles() {
    partCvs.getContext('2d').clearRect(0, 0, partCvs.width, partCvs.height);
    partCvs.style.display = 'none'; partCvs.style.imageRendering = '';
  }

  // ── Ambient effects ─────────────────────────────────────────────
  // Spec (location.ambientFx), any combination of:
  //   water: { amplitude, wavelength, speed, glintColor, glintSpeed, glintOpacity, mask?, invert? }
  //          ripples the scene picture itself; the mask keeps it to sap, water or cytoplasm
  //   shaft: { color, x, y, size, opacity }                       a soft pool of light
  //   motes: { color, count, speed, drift, size, opacity, twinkle, mask?, area? }   rising specks;
  //          a minus speed makes them fall, and area [left, top, right, bottom] in percent keeps them in a box
  //   flow:  { color, count, speed, rows: [[top, bottom], ...] }     bubbles running left to right along pipes, same pixels
  //   drips: { color, every, points: [[x, from, to], ...] }        drops falling, in 240x266 scene pixels
  //   lamp:  { color, x, y, size, intensity, flicker, flickerSpeed }         flickering glow
  // Mask pictures: opaque pixels block the effect, transparent ones show it (invert flips that).
  let ambientRAF = null;
  const maskCache = {};
  function maskImg(path) {
    if (!path) return null;
    if (!maskCache[path]) { maskCache[path] = new Image(); maskCache[path].src = path; }
    return maskCache[path];
  }
  function applyMask(ctx, mask, invert, W, H) {
    if (!mask || !mask.complete || !mask.naturalWidth) return;
    ctx.globalCompositeOperation = invert ? 'destination-in' : 'destination-out';
    ctx.drawImage(mask, 0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
  }

  function startAmbient(fx) {
    stopAmbient();
    if (!fx || reduceMotion()) return;
    const ctx = partCvs.getContext('2d'), W = partCvs.width, H = partCvs.height;
    ctx.imageSmoothingEnabled = false;
    partCvs.style.display = 'block';
    partCvs.style.imageRendering = fx.water ? 'pixelated' : '';
    const waterMask = maskImg(fx.water && fx.water.mask), motesMask = maskImg(fx.motes && fx.motes.mask);
    const motes = [];
    let last = performance.now();
    (function loop() {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000), t = now / 1000; last = now;
      ctx.clearRect(0, 0, W, H);
      if (fx.water && sceneImg.naturalWidth) {
        const w = fx.water, natW = sceneImg.naturalWidth, natH = sceneImg.naturalHeight, wave = Math.max(4, w.wavelength);
        for (let y = 0; y < H; y += 2) {
          const dx = Math.round(w.amplitude * Math.sin(y / wave + t * w.speed));
          ctx.drawImage(sceneImg, 0, Math.round(y / H * natH), natW, Math.ceil(2 / H * natH) + 1, dx, y, W, 3);
        }
        if (w.glintOpacity > 0) {
          const c = hexToRgb(w.glintColor);
          ctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < 3; i++) {
            const y = ((t * w.glintSpeed * 22 + i * H / 3) % (H + 48)) - 24, grad = ctx.createLinearGradient(0, y - 14, 0, y + 14);
            grad.addColorStop(0, 'rgba(' + c + ',0)'); grad.addColorStop(0.5, 'rgba(' + c + ',' + w.glintOpacity + ')'); grad.addColorStop(1, 'rgba(' + c + ',0)');
            ctx.fillStyle = grad; ctx.fillRect(0, y - 14, W, 28);
          }
          ctx.globalCompositeOperation = 'source-over';
        }
        applyMask(ctx, waterMask, w.invert, W, H);
      }
      if (fx.shaft) {
        const s = fx.shaft, c = hexToRgb(s.color), x = s.x / 100 * W, y = s.y / 100 * H,
              grad = ctx.createRadialGradient(x, y, 0, x, y, s.size / 100 * W);
        grad.addColorStop(0, 'rgba(' + c + ',' + s.opacity + ')'); grad.addColorStop(1, 'rgba(' + c + ',0)');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      }
      if (fx.motes) {
        const m = fx.motes;
        const [x0, y0, x1, y1] = (m.area || [0, 0, 100, 100]).map((v, i) => v / 100 * (i % 2 ? H : W)), anyX = () => lerp(x0, x1, Math.random());
        while (motes.length < m.count) motes.push({ x: anyX(), y: lerp(y0, y1, Math.random()), ph: Math.random() * Math.PI * 2,
          vy: 0.3 + Math.random() * 0.9, r: m.size * (0.6 + Math.random() * 0.9) });
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgb(' + hexToRgb(m.color) + ')';
        motes.forEach(p => {
          p.y -= m.speed * dt * p.vy; p.x += Math.sin(t * 0.6 + p.ph) * m.drift * dt;
          if (p.y < y0 - 4) { p.y = y1 + 4; p.x = anyX(); } else if (p.y > y1 + 4) { p.y = y0 - 4; p.x = anyX(); }
          const edge = m.area ? Math.max(0, Math.min(1, (p.y - y0) / 40, (y1 - p.y) / 40, (p.x - x0) / 40, (x1 - p.x) / 40)) : 1;
          const a = edge * m.opacity * (1 - m.twinkle * 0.5 * (1 + Math.sin(t * 2 + p.ph)));
          if (a <= 0) return;
          ctx.globalAlpha = Math.min(1, a);
          const side = p.r > 1.8 ? 4 : 2; ctx.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, side, side);   // one or two scene pixels
        });
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        applyMask(ctx, motesMask, m.invert, W, H);
      }
      if (fx.flow) {
        const w = fx.flow, sx = W / 240, sy = H / 266;
        ctx.fillStyle = w.color; ctx.globalAlpha = 0.85;
        w.rows.forEach(([top, bottom], r) => {
          for (let i = 0; i < w.count; i++) {   // spread by the golden ratio, so nothing lines up
            const k = (i + r * 7) * 0.618 % 1, x = (i * 240 / w.count + k * 30 + t * w.speed * (0.8 + k * 0.4)) % 240, big = i % 3 ? 1 : 2;
            ctx.fillRect(Math.round(x) * sx, Math.round(lerp(top, bottom - big, (i * 0.38 + r * 0.2) % 1)) * sy, big * sx, big * sy);
          }
        });
        ctx.globalAlpha = 1;
      }
      if (fx.drips) {
        // A bead swells on the tip, lets go, and breaks into two specks where it lands.
        const d = fx.drips, sx = W / 240, sy = H / 266, dot = (x, y, w, h) => ctx.fillRect(Math.round(x) * sx, Math.round(y) * sy, w * sx, h * sy);
        ctx.fillStyle = d.color;
        d.points.forEach(([x, from, to], i) => {
          const at = (t + i * d.every * 0.43) % d.every, fall = Math.sqrt((to - from) / 130), s = at - 1.1, land = s - fall;
          if (s < 0) dot(x, from, 1, at < 0.5 ? 1 : 2);
          else if (land < 0) dot(x, from + 130 * s * s, 1, 3);
          else if (land < 0.28) { const o = 1 + land * 14, y = to - Math.sin(land / 0.28 * Math.PI) * 3; dot(x - o, y, 1, 1); dot(x + o, y, 1, 1); }
        });
      }
      if (fx.lamp) {
        const f = fx.lamp,
              n = 0.5 + 0.5 * (0.6 * Math.sin(t * f.flickerSpeed) + 0.4 * Math.sin(t * f.flickerSpeed * 2.7 + 1.3));
        glowEl.style.background = radialGlow(hexToRgb(f.color), f.x, f.y, f.size, 0.5);
        glowEl.style.display = 'block';
        glowEl.style.opacity = Math.max(0, f.intensity * (1 - f.flicker + f.flicker * n)).toFixed(3);
      }
      ambientRAF = requestAnimationFrame(loop);
    })();
  }

  function stopAmbient() {
    if (!ambientRAF) return;
    cancelAnimationFrame(ambientRAF); ambientRAF = null;
    clearParticles();
    if (!livingRAF) clearGlow();
  }

  // ── Stars behind the scene picture ──────────────────────────────
  // Shows through transparent parts of the picture (a porthole, a night sky).
  // Spec (location.starWindow): { x, y, w, h, twinkle? } in 240×280 art pixels.
  const STAR_LAYERS = [
    { count: 38, speed: 0.08, min: 0.25, max: 0.50 },
    { count: 22, speed: 0.16, min: 0.45, max: 0.70 },
    { count: 10, speed: 0.30, min: 0.65, max: 1.00 },
  ];
  let starsRAF = null, starsKey = null;

  function setStars(win) {
    const key = win ? JSON.stringify(win) : null;
    if (key === starsKey) return;
    starsKey = key;
    if (starsRAF) { cancelAnimationFrame(starsRAF); starsRAF = null; }
    starsCvs.classList.toggle('active', !!win);
    if (!win) return;
    const ctx = starsCvs.getContext('2d'), stars = [];
    STAR_LAYERS.forEach(l => {
      for (let i = 0; i < l.count; i++) stars.push({ x: win.x + Math.random() * win.w, y: win.y + Math.random() * win.h,
        dy: win.twinkle ? 0 : l.speed, base: lerp(l.min, l.max, Math.random()), blink: !!win.twinkle && i < 15, ph: Math.random() * Math.PI * 2 });
    });
    let last = -1000;
    (function tick(ts) {
      starsRAF = requestAnimationFrame(tick);
      if (ts - last < 66) return;   // ~15 fps
      last = ts;
      ctx.clearRect(0, 0, 240, 280);
      ctx.globalAlpha = 1; ctx.fillStyle = '#03050f'; ctx.fillRect(win.x, win.y, win.w, win.h);
      ctx.fillStyle = '#c8e0ff';
      stars.forEach(s => {
        s.y -= s.dy;
        if (s.y < win.y) { s.y = win.y + win.h - 1; s.x = win.x + Math.random() * win.w; }
        ctx.globalAlpha = s.blink ? s.base * (0.5 + 0.5 * Math.sin(ts * 0.0005 + s.ph)) : s.base;
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), 1, 1);
      });
    })(performance.now());
  }

  // ── Backdrop for the title and ending screens ───────────────────
  let backdropRAF = null;
  function startBackdrop(canvas) {
    stopBackdrop();
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const dots = Array.from({ length: 120 }, (_, i) => ({
      x: Math.floor(Math.random() * W), y: Math.floor(Math.random() * H), size: Math.random() < 0.15 ? 2 : 1,
      base: 0.25 + Math.random() * 0.45, blink: i < 15, ph: Math.random() * Math.PI * 2, speed: 0.3 + Math.random() * 0.7 }));
    let last = -1000;
    (function tick(ts) {
      backdropRAF = requestAnimationFrame(tick);
      if (ts - last < 66) return;
      last = ts;
      ctx.clearRect(0, 0, W, H);
      dots.forEach(d => {
        const a = d.blink ? Math.max(0.08, Math.min(1, d.base + Math.sin(ts * 0.001 * d.speed + d.ph) * 0.35)) : d.base;
        ctx.fillStyle = 'rgba(150,230,200,' + a.toFixed(2) + ')';
        ctx.fillRect(d.x, d.y, d.size, d.size);
      });
    })(performance.now());
  }
  function stopBackdrop() { if (backdropRAF) { cancelAnimationFrame(backdropRAF); backdropRAF = null; } }

  // Everything a location can switch on, in one call.
  function showLocation(loc) {
    setScene(loc.scene);
    playLive(sceneSrc(loc.scene));
    setSceneFx(loc);
    setStars(loc.starWindow || null);
  }
  // Only the live effects. A cutscene step switches them on with `sceneFx`; {} switches them off.
  function setSceneFx(loc) {
    stopAmbient(); stopLiving();
    if (loc.livingBg) startLiving(loc.livingBg);
    // Rising particles and ambient effects share one canvas, so shimmer wins.
    if (loc.ambientFx && !(loc.livingBg && loc.livingBg.shimmer)) startAmbient(loc.ambientFx);
  }
  function stopAll() { stopMove(); stopAmbient(); stopLiving(); live.stop(); setStars(null); }

  // Gas sniffer dial: the needle swings from `from` (empty if left out) to `level` (0 to 1), overshoots and settles.
  // end: 'tremble' keeps it shaking there, and 'bend' pushes it on until the tip curls.
  function swingGauge(canvas, level, from = 0, end = '') {
    const c = canvas.getContext('2d'), face = new Image(), MS = 1500;
    const draw = (at, bend = 0) => {
      const a = Math.PI * (0.96 - 0.92 * at);
      c.clearRect(0, 0, 36, 36);
      c.drawImage(face, 0, 0);
      c.fillStyle = '#a8361f';
      let x = Math.cos(a) * 2, y = Math.sin(a) * 2;
      for (let r = 2; r <= 9; r += 0.5) {
        c.fillRect(17 + Math.round(x), 21 - Math.round(y), 1, 1);
        const turn = a + bend * Math.max(0, r - 3.5) * 0.36;
        x += Math.cos(turn) * 0.5; y += Math.sin(turn) * 0.5;
      }
      c.fillStyle = '#14120c';
      c.fillRect(16, 20, 3, 3);
    };
    face.onload = () => {
      if (reduceMotion()) { draw(level, end === 'bend' ? 1 : 0); return; }
      const t0 = performance.now();
      (function step(now) {
        const t = Math.min(1, Math.max(0, now - t0) / MS);
        draw(Math.max(0, Math.min(1, level + (from - level) * Math.exp(-5 * t) * Math.cos(11 * t) * (1 - t))));
        const after = (now - t0 - MS) / 1000;
        if (after > 0 && end === 'tremble') draw(Math.max(0, Math.min(1, level - 0.035 + 0.035 * Math.sin(now / 21) * Math.sin(now / 130))));
        if (after > 0 && end === 'bend') draw(level, Math.min(1, after / 0.9) + 0.05 * Math.sin(now / 24));
        if ((t < 1 || end) && canvas.isConnected) requestAnimationFrame(step);
      })(t0);
    };
    face.src = 'sprites/ui/gauge.png';
  }

  // Signal tracer: a round compass whose needle swings round and settles on `degrees`
  // (0 is right, 90 is up).
  function swingNeedle(canvas, degrees) {
    const c = canvas.getContext('2d'), MS = 1900, disc = (r, color) => {
      c.fillStyle = color;
      for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r + r - y * y)); c.fillRect(18 - w, 18 + y, w * 2 + 1, 1); }
    };
    const draw = deg => {
      const a = deg * Math.PI / 180, x = Math.cos(a), y = -Math.sin(a);
      c.clearRect(0, 0, 36, 36);
      disc(16, '#14120c'); disc(15, '#8a6a3a'); disc(13, '#14120c'); disc(12, '#d9cf96');
      c.fillStyle = '#8a7a4a';
      for (let t = 0; t < 8; t++) c.fillRect(18 + Math.round(Math.cos(t * Math.PI / 4) * 11), 18 + Math.round(Math.sin(t * Math.PI / 4) * 11), 1, 1);
      for (let py = -11; py <= 11; py++) for (let px = -11; px <= 11; px++) {   // a dark tail, then a red arrow
        const along = px * x + py * y, off = Math.abs(px * -y + py * x);
        const wide = along < -7 || along > 11 ? 0 : along < 4 ? 0.75 : (11 - along) * 0.55;
        if (off < wide) { c.fillStyle = along < 0 ? '#5a5038' : '#a8361f'; c.fillRect(18 + px, 18 + py, 1, 1); }
      }
      c.fillStyle = '#14120c'; c.fillRect(17, 17, 3, 3);
    };
    if (reduceMotion()) { draw(degrees); return; }
    const t0 = performance.now();
    (function step(now) {
      const t = Math.min(1, Math.max(0, now - t0) / MS);
      draw(degrees - 300 * Math.exp(-4.5 * t) * Math.cos(9 * t) * (1 - t));
      if (t < 1 && canvas.isConnected) requestAnimationFrame(step);
    })(t0);
  }

  // Swab counter: five digits that run up to `count`, rattling when it is a big number.
  function runCounter(el, count) {
    const show = n => { el.textContent = String(n).padStart(5, '0'); }, MS = Math.min(1600, 300 + count * 120), t0 = performance.now();
    if (!count || reduceMotion()) { show(count); return; }
    show(0);
    (function step(now) {
      const t = Math.min(1, Math.max(0, now - t0) / MS);
      show(Math.floor(count * t * t));
      el.classList.toggle('rattle', t < 1 && count > 99);
      if (t < 1 && el.isConnected) requestAnimationFrame(step);
    })(t0);
  }

  // What moves in a test result, drawn over its picture once the picture has swept in.
  function playResult(canvas, picture, name, wait) {
    const p = LIVE.player(canvas);
    setTimeout(() => { if (canvas.isConnected) p.play(picture || sceneImg.wantSrc, IH_LIVE_FX[name || liveKey(picture)], { gate: r => gate(r) }); }, reduceMotion() ? 0 : wait);
    return p;
  }
  const hasLive = key => !!IH_LIVE_FX[key];

  return { playResult, hasLive, liveKey, cue: names => live.cue(names), setGate: f => { gate = f; }, swingGauge, swingNeedle, runCounter, showLocation, setSceneFx, stopAll, moveTo, moveToCanvas, enterGame, MOVE_MS, scaleTo, startBackdrop, stopBackdrop };
})();
