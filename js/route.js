// The delivery route shown between cases: a crusty old paper map from the van, a road with
// stops, and each case's place drawn beside its stop. A place is redrawn once its case is
// solved, so the map shows what the player did there. The van drives while the talk goes on
// in the right panel. The paper is 240x266, the size of a scene, shown at twice that. The van
// and the places are drawn on top of it at screen size, 480x532, so they can be finer.

window.IH_ROUTE = (function () {
  'use strict';
  const W = 240, H = 266, cvs = document.getElementById('scene-route'), out = cvs.getContext('2d');
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };

  // The middle of the painted road, that the map was painted around, from the Bureau onward.
  // If the map is ever repainted, trace the road again.
  const ROAD = [
    [15.0, 240.0], [17.4, 240.0], [20.8, 240.1], [25.7, 240.1], [33.0, 240.0], [43.5, 239.7], [56.7, 239.3], [71.0, 238.9], [85.0, 238.5], [98.8, 238.1], [112.9, 237.6], [126.8, 237.2],
    [140.0, 237.0], [152.6, 237.3], [164.8, 238.0], [176.1, 238.5], [186.0, 238.0], [194.3, 236.5], [201.2, 234.3], [207.0, 231.5], [212.0, 228.0], [216.3, 223.7], [219.7, 218.5], [222.0, 213.1],
    [223.0, 208.0], [222.4, 203.1], [220.4, 198.2], [217.5, 193.7], [214.0, 190.0], [210.3, 187.4], [206.2, 185.6], [200.9, 184.2], [194.0, 183.0], [184.7, 181.7], [173.6, 180.7], [161.6, 179.9],
    [150.0, 179.5], [138.8, 179.8], [127.6, 180.7], [116.3, 181.6], [105.0, 182.0], [93.2, 181.9], [81.1, 181.5], [69.7, 180.6], [60.0, 179.0], [52.4, 176.6], [46.3, 173.6], [41.3, 170.0],
    [37.0, 166.0], [33.2, 161.3], [30.1, 156.0], [28.0, 150.4], [27.0, 145.0], [27.2, 139.6], [28.6, 134.0], [30.9, 128.8], [34.0, 124.5], [37.7, 121.1], [42.1, 118.4], [47.7, 116.4],
    [55.0, 115.0], [64.6, 114.4], [76.0, 114.6], [88.2, 115.1], [100.0, 115.5], [111.4, 115.7], [122.8, 116.0], [134.1, 116.2], [145.0, 116.0], [155.6, 115.5], [165.9, 114.7], [175.8, 113.5],
    [185.0, 112.0], [193.6, 110.1], [201.7, 107.9], [209.0, 105.2], [215.0, 102.0], [219.9, 98.0], [223.8, 93.4], [226.4, 88.6], [227.5, 84.0], [227.0, 79.4], [225.0, 74.8], [221.7, 70.5],
    [217.0, 67.0], [210.8, 64.7], [203.2, 63.2], [194.4, 62.1], [185.0, 61.0], [174.5, 59.7], [163.0, 58.6], [151.2, 57.6], [140.0, 57.0], [129.1, 56.9], [118.2, 57.2], [108.2, 57.6],
    [100.0, 58.0], [93.9, 58.3], [89.5, 58.6], [86.3, 58.8], [84.0, 59.0], [84.0, 59.0]];
  // Where the van stops for each place. Stop 0 is the Bureau; the rest are Cases 1 to 5. Each
  // stop is right under its place.
  const DOTS = [[33, 240], [140, 237], [194, 183], [34, 125], [145, 116], [88, 59]];
  const road = [];                               // one point for every pixel of road
  ROAD.forEach((q, i) => {
    if (!i) return;
    const o = ROAD[i - 1], n = Math.max(1, Math.round(Math.hypot(q[0] - o[0], q[1] - o[1])));
    for (let k = 0; k < n; k++) road.push({ x: o[0] + (q[0] - o[0]) * k / n, y: o[1] + (q[1] - o[1]) * k / n });
  });
  road.push({ x: ROAD[ROAD.length - 1][0], y: ROAD[ROAD.length - 1][1] });
  const AT = DOTS.map(d => road.reduce((best, p, i) => Math.hypot(p.x - d[0], p.y - d[1]) < Math.hypot(road[best].x - d[0], road[best].y - d[1]) ? i : best, 0));

  function pen(c) {
    const g = c.getContext('2d');
    return (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); };
  }
  const INK = '#2a2018', PAPER = '#d9bf90';
  // A labeled box, before and after, for a place that has no art yet.
  function standIn({ w, h }) {
    const c = document.createElement('canvas'), d = c.getContext('2d');
    c.width = w * 2 + 16; c.height = h;
    ['BEFORE', 'AFTER'].forEach((word, i) => {
      const L = i * (w + 16);
      d.fillStyle = i ? '#7fb08a' : '#a09078'; d.fillRect(L, 0, w, h);
      d.strokeStyle = INK; d.lineWidth = 2; d.setLineDash([6, 4]); d.strokeRect(L + 3, 3, w - 6, h - 6);
      d.fillStyle = INK; d.font = '20px monospace'; d.textAlign = 'center'; d.fillText(word, L + w / 2, h / 2 + 6);
    });
    return c.toDataURL('image/png');
  }
  // The places, in screen pixels: x is the middle, y the ground, w and h the size of one drawing.
  // Each picture holds its drawings in a row, GAP apart: before and after. The Bureau's third has its lights off, for the hidden case.
  // A place without a `src` has no art yet: it is a "?" until its case is reached, then a labeled box.
  const GAP = 16, PLACES = [
    { x: 64,  y: 463, w: 112, h: 80,  src: 'bureau' },
    { x: 266, y: 458, w: 160, h: 72,  src: 'greenhouse' },
    { x: 392, y: 344, w: 128, h: 100, src: 'rooftop' },
    { x: 130, y: 323, w: 88,  h: 72,  src: 'florist', above: true },  // its name goes above the stop
    { x: 250, y: 214, w: 160, h: 80,  src: 'cornfield' },
    { x: 94,  y: 130, w: 128, h: 120, src: 'plaza' },          // plaza; the road ends beside it
  ].map(p => { const q = Object.assign({ img: new Image() }, p); q.img.src = p.src ? 'sprites/map/' + p.src + '.png' : standIn(p); return q; });

  const land = layer(), art = new Image();       // the painted map
  art.onload = () => land.getContext('2d').drawImage(art, 0, 0);
  art.src = 'sprites/map/route.png';

  // The van is its own layer on top of the map, drawn straight onto the screen canvas one to
  // one, facing right, so it can be finer than the paper.
  const van = new Image();
  van.src = 'sprites/map/van.png';

  const buf = layer(), g = buf.getContext('2d'), put = pen(buf), ink = pen(cvs);
  let S = null, raf = null, last = 0;

  // o: { from, to, places: [{ name, known, done }], tag: [small, big], ms, onArrive }
  // The place just solved is shown as it was, then redrawn as it is now, and then the van goes.
  const UPDATE_AT = 500, UPDATE_MS = 1200, LEAVE_AT = 1800;
  function drawPlace(p, frame) {
    out.drawImage(p.img, frame * (p.w + GAP), 0, p.w, p.h, p.x - p.w / 2, p.y - p.h, p.w, p.h);
  }
  // The change itself, like a SNES mosaic that comes loose: the old picture breaks into bigger
  // and bigger chunks, they drift a little way apart so the outline goes ragged, and they close
  // up again as the new picture. t runs from 0 to 1. Every BLOCK by BLOCK patch drifts as one.
  const BLOCK = 12, SIZES = [2, 4, 6, 12], noise = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  function burst(p, t) {
    const { w, h } = p, L = p.x - w / 2, T = p.y - h;
    const back = t >= 0.5, sx = (back ? w + GAP : 0), m = Math.min(1, (back ? 1 - t : t) / 0.42), far = m * m * (3 - 2 * m);
    const size = SIZES[Math.min(SIZES.length - 1, Math.floor(m * SIZES.length))];
    for (let by = Math.floor(-(BLOCK - h % BLOCK) % BLOCK), n = 0; by < h; by += BLOCK) for (let bx = 0; bx < w; bx += BLOCK, n++) {
      const cx = (bx + BLOCK / 2) / w * 2 - 1, cy = (by + BLOCK / 2) / h * 2 - 1.2, edge = Math.min(1, Math.max(Math.abs(cx), Math.abs(cy)));
      const a = Math.atan2(cy, cx) + (noise(n) - 0.5) * 2, r = (2 + noise(n + 0.3) * 16) * (0.45 + 0.75 * edge) * far;
      const dx = Math.round(Math.cos(a) * r / 2) * 2, dy = Math.round(Math.sin(a) * r / 2) * 2;
      for (let y = by; y < by + BLOCK; y += size) for (let x = bx; x < bx + BLOCK; x += size) {
        const u = x + size / 2, v = y + size / 2;
        if (u >= 0 && v >= 0 && u < w && v < h) out.drawImage(p.img, sx + u, v, 1, 1, L + x + dx, T + y + dy, size, size);
      }
    }
  }
  let hover = null;
  // From a stop to the same stop, the van rolls forward a little and that is all.
  const NUDGE = 8;
  function set(o) { S = Object.assign({ pos: AT[o.from], goal: AT[o.to] + (o.from === o.to ? NUDGE : 0), stay: o.from === o.to, puffs: [], flip: o.to < o.from ? -1 : 1, arrived: false, hurry: 1, ms: 9000, age: 0 }, o); hover = null; }
  function draw(now) {
    const beat = Math.floor(now / 260), rolling = !S.arrived && S.age > LEAVE_AT, sinceUpdate = S.age - UPDATE_AT;
    g.drawImage(land, 0, 0);
    DOTS.forEach((d, i) => {
      const q = road[AT[i]], x = Math.round(q.x), y = Math.round(q.y), color = i === S.to ? (beat % 3 ? '#f3c969' : '#fff0b8') : S.places[i].done ? '#2f9a78' : '#8d8778';
      put(x - 4, y - 2, 9, 5, INK); put(x - 3, y - 3, 7, 7, INK); put(x - 2, y - 2, 5, 5, color); put(x - 3, y - 1, 7, 3, color);
    });
    S.puffs.forEach(f => { const r = 1 + Math.floor(f.age / 5); put(f.x - r, f.y - r, r * 2, r * 2, f.age < 8 ? '#f0e8d0' : '#b5a88a'); });
    out.imageSmoothingEnabled = false;
    out.drawImage(buf, 0, 0, W * 2, H * 2);
    S.places.forEach((pl, i) => {
      const { img, x, y, w, h } = PLACES[i], mid = y - h / 2;
      if (pl.known) {
        const changing = i === S.from && !S.stay && pl.done && sinceUpdate < UPDATE_MS;
        if (img.naturalWidth && !(changing && sinceUpdate >= 0)) drawPlace(PLACES[i], S.stay && i === S.from ? 2 : pl.done && !changing ? 1 : 0);
      } else {                                    // not there yet: a pencilled ring and a question mark
        for (let a = 0; a < 6.283; a += 0.03) if (Math.floor(a * 5) % 4) ink(x + Math.cos(a) * w * 0.4, mid + Math.sin(a) * h * 0.4, 2, 2, '#857350');
        [[-3, -8, 6, 2], [2, -7, 3, 5], [-1, -2, 4, 2], [-1, -1, 2, 3], [-1, 4, 2, 2], [-4, -7, 2, 3]].forEach(q => ink(x + q[0] * 2, mid + q[1] * 2, q[2] * 2, q[3] * 2, '#857350'));
      }
      if (hover === i) {                          // four corner marks
        const b = api.box(i), L = b.left - 4, T = b.top - 4, R = L + b.width + 8, B = T + b.height + 8;
        [[INK, 2], ['#fff3c4', 0]].forEach(([c, o]) => [[L, T, 1, 1], [R, T, -1, 1], [L, B, 1, -1], [R, B, -1, -1]].forEach(([cx, cy, sx, sy]) => {
          ink(Math.min(cx, cx + sx * 18) - o, Math.min(cy, cy + sy * 4) - o, 18 + o * 2, 4 + o * 2, c); ink(Math.min(cx, cx + sx * 4) - o, Math.min(cy, cy + sy * 18) - o, 4 + o * 2, 18 + o * 2, c);
        }));
      }
    });
    if (!S.stay && S.places[S.from].done && sinceUpdate >= 0 && sinceUpdate < UPDATE_MS && PLACES[S.from].img.naturalWidth) burst(PLACES[S.from], sinceUpdate / UPDATE_MS);
    out.textAlign = 'center'; out.textBaseline = 'middle'; out.lineJoin = 'round';
    S.places.forEach((pl, i) => {                 // names, inked straight onto the paper, centered under their dots
      out.font = '22px VT323, monospace';
      const dot = road[AT[i]], w = out.measureText(pl.name).width, above = PLACES[i].above;
      const x = Math.max(w / 2 + 14, Math.min(W * 2 - w / 2 - 14, dot.x * 2 - (above ? 12 : 0)));
      // Clear of the road all along the name, which matters where the road slopes.
      const near = road.filter(p => Math.abs(p.x * 2 - x) < w / 2 + 3 && Math.abs(p.y - dot.y) < 20).map(p => p.y * 2);
      let y = Math.round(above ? Math.min(...near) - 20 : Math.max(...near) + 21);
      // The florist's stop is in a bend with road below it, so its name goes above, and the van
      // nudges it up when it parks there.
      const v = road[Math.round(S.pos)];
      if (above && Math.abs(v.x * 2 - x) < w / 2 + 42 && Math.abs(v.y - dot.y) < 40) y = Math.min(y, Math.round(v.y * 2) - 38 - 9);
      out.strokeStyle = PAPER; out.lineWidth = 6; out.strokeText(pl.name, x, y);
      out.fillStyle = i === S.to || hover === i ? '#9c3520' : pl.known ? INK : '#857350'; out.fillText(pl.name, x, y);
    });
    if (S.tag) {                                  // a scrap of paper taped to the corner
      out.textAlign = 'left'; out.font = '24px VT323, monospace';
      const w = Math.max(out.measureText(S.tag[1]).width, out.measureText(S.tag[0]).width) + 28;
      const L = W * 2 - 16 - w;                   // top right, over the woods; the last stop has the top left
      out.fillStyle = 'rgba(30,20,10,0.45)'; out.fillRect(L + 4, 20, w, 54); out.fillStyle = '#f0e6c4'; out.fillRect(L, 16, w, 54);
      out.fillStyle = 'rgba(214,196,130,0.9)'; out.fillRect(L + w / 2 - 26, 8, 52, 14);
      out.fillStyle = '#1b6a52'; out.font = '20px VT323, monospace'; out.fillText(S.tag[0], L + 12, 33);
      out.fillStyle = INK; out.font = '24px VT323, monospace'; out.fillText(S.tag[1], L + 12, 54);
    }
    if (van.naturalWidth) {                       // last, so the van is never under anything on the map
      const q = road[Math.round(S.pos)], hop = rolling && Math.floor(now / 110) % 2 ? 2 : 0;
      out.save();
      const half = van.naturalWidth / 2, edge = half + 6;
      out.translate(Math.max(edge, Math.min(Math.round(q.x * 2), W * 2 - edge)), Math.round(q.y * 2) + 10 - hop); out.scale(S.flip, 1);
      out.drawImage(van, -half, -van.naturalHeight);
      out.restore();
    }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (now - last < 48) return;                  // about 20 pictures a second, like the rest of the pixel art
    const dt = Math.min(100, now - last); last = now;
    S.age += S.hurry > 1 || calm() ? LEAVE_AT + dt : dt;
    if (!S.arrived && S.age > LEAVE_AT) {
      const goal = S.goal, start = AT[S.from], dir = Math.sign(goal - start), left = Math.abs(goal - S.pos), gone = Math.abs(S.pos - start);
      const pace = Math.abs(goal - start) / S.ms * 1.15 * Math.max(0.5, Math.min(1, left / 6, (gone + 3) / 6)) * S.hurry;
      S.pos = calm() || left < pace * dt ? goal : S.pos + dir * pace * dt;
      const a = road[Math.max(0, Math.round(S.pos) - 3)], b = road[Math.min(road.length - 1, Math.round(S.pos) + 3)], dx = (b.x - a.x) * dir;
      if (Math.abs(dx) > 1.5) S.flip = Math.sign(dx);
      if (Math.random() < 0.3) S.puffs.push({ x: road[Math.round(S.pos)].x - van.naturalWidth / 4 * S.flip, y: road[Math.round(S.pos)].y + 1, age: 0 });
      if (S.pos === goal) { S.arrived = true; if (S.onArrive) S.onArrive(); }
    }
    S.puffs.forEach(f => { f.age++; f.y -= 0.4; }); S.puffs = S.puffs.filter(f => f.age < 16);
    draw(now);
  }

  const api = {
    canvas: cvs,
    prepare(o) { set(o); draw(0); return cvs; },
    show() { cvs.style.display = 'block'; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } },
    hide() { cvs.style.display = 'none'; if (raf) cancelAnimationFrame(raf); raf = null; },
    lit(i) { hover = i; },
    box(i) { const { x, y, w, h } = PLACES[i]; return { left: x - w / 2, top: y - h, width: w, height: h }; },
    isOpen: () => cvs.style.display === 'block',
    // If the talk ends first, the van hurries up and then onDone runs.
    whenThere(onDone) { if (S.arrived) onDone(); else { const was = S.onArrive; S.hurry = 6; S.onArrive = () => { if (was) was(); onDone(); }; } },
    spot: i => ({ x: PLACES[i].x / W * 50, y: (PLACES[i].y - PLACES[i].h / 2) / H * 50 }),
  };
  return api;
})();
