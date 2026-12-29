// The light of the lamp on the title menu: three copies of the painting's lamp corner, each lit differently, that
// css/menu.css fades in and out over the painting. They are blended here, once, because WebKit (Safari's engine)
// can draw a fading CSS blend layer as a plain pale box.
(function () {
  const painting = document.getElementById('title-painting'), SCALE = 1536 / 960;
  // The middle and radii of each light in menu pixels, then its colors from the middle out
  const LIGHTS = {
    'lamp-dim':       ['multiply',    180, 60.8, 160, 117.8,   [[0, '#6b5638'], [0.45, '#a8987c'], [1, '#fff']]],
    'lamp-bright':    ['color-dodge', 180, 64.6, 153.6, 110.2, [[0, '#6b4a1c'], [0.5, '#33220c'], [1, '#000']]],
    'title-lamp-off': ['multiply',    180, 72, 178, 122,       [[0, '#434d46'], [0.42, '#4f5a52'], [0.74, '#a9b1a8'], [1, '#fff']]],
  };
  // If the painting is missing, the lamp has nothing to light.
  painting.decode().then(() => Object.keys(LIGHTS).forEach(id => {
    const [blend, x, y, rx, ry, colors] = LIGHTS[id];
    const canvas = document.getElementById(id), ctx = canvas.getContext('2d');
    ctx.drawImage(painting, 0, 0, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    colors.forEach(([at, color]) => glow.addColorStop(at, color));
    ctx.globalCompositeOperation = blend;
    ctx.setTransform(rx * SCALE, 0, 0, ry * SCALE, x * SCALE, y * SCALE);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
  }), () => {});
})();
