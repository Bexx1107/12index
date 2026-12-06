// Pack 12 — Optical Chroma Cursor Tilt Engine
// Drives real-time specular foil angle (--ang) and refraction fold position (--pos)
// on every [data-prism] chamfered component so moving your cursor tilts the holographic foil.

export function initPrismTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-prism]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width);
      const ny = (e.clientY - r.top) / Math.max(1, r.height);
      const pos = nx * 100;
      const ang = 105 + (nx - 0.5) * 44 + (ny - 0.5) * 20;
      el.style.setProperty('--pos', `${pos.toFixed(1)}%`);
      el.style.setProperty('--ang', `${ang.toFixed(1)}deg`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--pos', '38%');
      el.style.setProperty('--ang', '118deg');
    });
  });
}
