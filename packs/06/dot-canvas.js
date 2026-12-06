// Generative 3D Stipple Point-Cloud Ribbon (2D Canvas, 60fps, sticky 100vh)
// Pure pitch-black (Dark) / stark paper (Light) ground — NO grid, ONLY the flowing stipple sculpture.

function createPointCloud(count = 6400) {
  const pts = new Float32Array(count * 5); // x, y, z, size, phase
  const bands = 14;
  for (let i = 0; i < count; i++) {
    const band = i % bands;
    const t = ((i / count) * Math.PI * 2) * 3.0 + band * 0.28;
    const u = (band / (bands - 1) - 0.5) * 2.0; // -1..1 across ribbon width

    // Sweeping organic folded ribbon loop
    const rMajor = 1.24 + 0.36 * Math.cos(2.0 * t + u * 0.95);
    const twist = t * 1.5 + u * 0.8;
    const ribbonW = 0.62 + 0.22 * Math.sin(3.0 * t);

    // Organic stipple scatter (denser along fold ridges)
    const h1 = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const h2 = (Math.sin(i * 78.233) * 19341.231) % 1;
    const j1 = (h1 - Math.floor(h1) - 0.5) * 0.14;
    const j2 = (h2 - Math.floor(h2) - 0.5) * 0.14;

    const localR = u * ribbonW + j1;
    const x = (rMajor + localR * Math.cos(twist)) * Math.cos(t) + 0.22 * Math.sin(2.0 * t);
    const y = (rMajor + localR * Math.cos(twist)) * Math.sin(t) * 0.74 + localR * Math.sin(twist) * 0.62 + j2;
    const z = localR * Math.sin(twist) * 0.95 + 0.44 * Math.sin(2.0 * t - 0.6);

    const idx = i * 5;
    pts[idx] = x;
    pts[idx + 1] = y;
    pts[idx + 2] = z;
    pts[idx + 3] = 0.8 + Math.abs(h1 - Math.floor(h1)) * 0.9;
    pts[idx + 4] = (i * 0.013) % (Math.PI * 2);
  }
  return pts;
}

function initDotCanvas(canvas, mode) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const isDark = mode === 'dark';
  const bgHex = isDark ? '#040404' : '#F6F6F4';
  const dotRGB = isDark ? '255, 255, 255' : '12, 12, 12';
  const count = 6400;
  const pts = createPointCloud(count);

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angleY = isDark ? 0.52 : 2.15;
  let angleX = 0.34;

  function draw(now) {
    const t = now * 0.0002;
    if (!reducedMotion) {
      angleY = (isDark ? 0.52 : 2.15) + t * 0.78;
      angleX = 0.34 + Math.sin(t * 0.65) * 0.2;
    }

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, width, height);

    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    const cx = width * 0.5;
    const cy = height * 0.46;
    const scale = Math.min(width, height) * 0.39;
    const fov = 3.35;

    for (let i = 0; i < count; i++) {
      const idx = i * 5;
      const px = pts[idx];
      const py = pts[idx + 1];
      const pz = pts[idx + 2];
      const size = pts[idx + 3];
      const phase = pts[idx + 4];

      const x1 = px * cosY - pz * sinY;
      const z1 = px * sinY + pz * cosY;
      const y2 = py * cosX - z1 * sinX;
      const z2 = py * sinX + z1 * cosX;

      const persp = fov / (fov + z2 + 1.55);
      const sx = cx + x1 * scale * persp;
      const sy = cy + y2 * scale * persp;

      if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;

      const depthAlpha = Math.max(0.05, Math.min(0.92, (persp - 0.5) * 1.45));
      const twinkle = 0.85 + 0.15 * Math.sin(t * 5.0 + phase);
      const alpha = depthAlpha * twinkle * (isDark ? 0.78 : 0.48);

      ctx.fillStyle = `rgba(${dotRGB}, ${alpha.toFixed(3)})`;
      const dotSize = size * persp * 1.15;
      ctx.fillRect(sx, sy, dotSize, dotSize);
    }

    if (!reducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  requestAnimationFrame(draw);
}

document.querySelectorAll('canvas[data-dot-canvas]').forEach((canvas) => {
  initDotCanvas(canvas, canvas.dataset.dotCanvas);
});
