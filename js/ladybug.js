// The ladybug that walks the window sill on the title menu. The sheets already hold its size, slope, shadow
// and both directions, so this only shows the right cell in the right place. Times are in data/ladybug.js.
const LADYBUG = (function () {
  const T = IH_LADYBUG, F = T.frames, W = T.width, H = T.height;
  const bug = document.getElementById('title-bug');       // the clickable spot, which walks along with it
  const canvas = document.getElementById('title-ladybug'), ctx = canvas.getContext('2d');
  const load = src => { const img = new Image(); img.src = src; return img; };
  const sheets = { walk: load('sprites/ui/menu/ladybug_walk.webp'), turn: load('sprites/ui/menu/ladybug_turn.webp') };
  // Without its pictures the sill just stays empty.
  const ready = Promise.all([sheets.walk.decode(), sheets.turn.decode()]).then(() => true, () => false);

  bug.style.visibility = 'hidden';                        // until the ladybug is there
  let run = 0;                  // goes up on every start and stop, so an older start can't carry on
  let on = false, raf = null, elapsed = 0, last = null, shown = -1;

  function clear() {
    if (shown >= 0) ctx.clearRect(F[shown].x, F[shown].y, W, H);
    shown = -1;
  }
  function show(ms) {
    let i = F.length - 1;
    while (F[i].startMs > ms) i--;
    if (i === shown) return;
    clear();
    const f = F[i];
    ctx.drawImage(sheets[f.sheet], f.sx, f.sy, W, H, f.x, f.y, W, H);
    bug.style.transform = 'translate(' + f.x * 0.625 + 'px,' + f.y * 0.625 + 'px)';     // the painting is shown at 0.625
    bug.style.visibility = '';
    shown = i;
  }
  function tick(now) {
    // A frame's time can be slightly before the moment the loop was started.
    if (last !== null) elapsed += Math.max(0, now - last);
    last = now;
    show(elapsed % T.loopMs);
    raf = requestAnimationFrame(tick);
  }
  function pause() { if (raf !== null) cancelAnimationFrame(raf); raf = last = null; }
  function play() {
    if (raf !== null || document.hidden) return;
    raf = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) pause(); else play(); });

  // Safe to call again while it is walking.
  function start() {
    if (run % 2) return;
    const mine = ++run;
    ready.then(ok => {
      if (!ok || run !== mine) return;
      elapsed = 0;
      show(0);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      on = true;
      play();
    });
  }
  function stop() {
    if (run % 2) run++;
    on = false;
    pause();                    // the last cell stays, so the bug fades out with the menu
  }
  return { start, stop };
})();
