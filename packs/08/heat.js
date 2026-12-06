// Pack 08 — Thermal Paper (2027)
// Every component is printed as a faint latent impression. Proximity heat from the
// cursor develops it toward full ink; it then cools slowly. Clicks leave scorch marks
// that fade, the cursor leaves a fading heat trail, and a print-head pass on load
// teaches the mechanic.

const HEAT_RADIUS = 170;
const HEAT_RATE = 0.22;
const COOL_RATE = 0.018;

const states = new Map();
let mx = -9999;
let my = -9999;
let lastX = -9999;
let lastY = -9999;
let lastMove = 0;
let running = false;
let sweepStart = 0;
const SWEEP_MS = 1700;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function state(el) {
  let s = states.get(el);
  if (!s) {
    s = { heat: 0, hold: 0 };
    states.set(el, s);
  }
  return s;
}

export function registerHeat(root) {
  root.querySelectorAll('.h').forEach((el) => state(el));
}

export function holdHeat(el, on) {
  const h = el?.closest('.h');
  if (!h) return;
  state(h).hold = on ? 1 : 0;
  kick();
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

function sweepHeat(rect, now) {
  if (!sweepStart) return 0;
  const k = (now - sweepStart) / SWEEP_MS;
  if (k > 1.15) return 0;
  const lineY = k * (window.innerHeight + 240) - 120;
  const cy = (rect.top + rect.bottom) / 2;
  const d = Math.abs(lineY - cy);
  return d < 90 ? 1 - d / 90 : 0;
}

/* -------- heat trail (fixed canvases, one per half) -------- */

const trails = [];

function setupTrails() {
  document.querySelectorAll('canvas[data-trail]').forEach((canvas) => {
    const ctx = canvas.getContext('2d');
    const t = { canvas, ctx, mode: canvas.dataset.trail };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      t.left = r.left;
      t.width = r.width;
    };
    size();
    window.addEventListener('resize', size);
    trails.push(t);
  });
}

function drawTrails() {
  if (reduceMotion) return;
  for (const t of trails) {
    const { ctx, canvas } = t;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.045)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    if (lastX < -9000 || mx < -9000) continue;
    const dist = Math.hypot(mx - lastX, my - lastY);
    if (dist < 0.5) continue;
    const steps = Math.max(1, Math.ceil(dist / 6));
    const rgb = t.mode === 'dark' ? '255, 170, 92' : '104, 70, 38';
    const alpha = t.mode === 'dark' ? 0.07 : 0.06;
    for (let i = 0; i <= steps; i++) {
      const x = lastX + ((mx - lastX) * i) / steps - t.left;
      const y = lastY + ((my - lastY) * i) / steps;
      if (x < -50 || x > t.width + 50) continue;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 44);
      g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - 44, y - 44, 88, 88);
    }
  }
}

/* -------- main loop -------- */

function tick(now) {
  let active = false;
  const vh = window.innerHeight;

  for (const [el, s] of states) {
    if (!el.isConnected) {
      states.delete(el);
      continue;
    }
    const r = el.getBoundingClientRect();
    let target = s.hold;
    if (r.bottom > -60 && r.top < vh + 60) {
      if (mx > -9000) {
        const dx = Math.max(r.left - mx, 0, mx - r.right);
        const dy = Math.max(r.top - my, 0, my - r.bottom);
        const t = Math.max(0, 1 - Math.hypot(dx, dy) / HEAT_RADIUS);
        target = Math.max(target, smooth(t));
      }
      target = Math.max(target, sweepHeat(r, now));
    }
    const rate = target > s.heat ? HEAT_RATE : COOL_RATE;
    let next = s.heat + (target - s.heat) * rate;
    if (Math.abs(target - next) < 0.003) next = target;
    if (next !== s.heat) {
      active = true;
      s.heat = next;
      el.style.setProperty('--heat', next.toFixed(3));
    }
  }

  drawTrails();
  lastX = mx;
  lastY = my;

  const sweeping = sweepStart && now - sweepStart < SWEEP_MS * 1.2;
  if (active || sweeping || now - lastMove < 3200) {
    requestAnimationFrame(tick);
  } else {
    running = false;
  }
}

function kick() {
  if (running) return;
  running = true;
  requestAnimationFrame(tick);
}

/* -------- scorch marks -------- */

function scorch(e) {
  const pane = e.target.closest('.pane');
  if (!pane) return;
  const r = pane.getBoundingClientRect();
  const mark = document.createElement('span');
  mark.className = 'scorch';
  mark.style.left = `${e.clientX - r.left}px`;
  mark.style.top = `${e.clientY - r.top}px`;
  mark.style.setProperty('--rot', `${Math.round(Math.random() * 360)}deg`);
  pane.appendChild(mark);
  mark.addEventListener('animationend', () => mark.remove());
}

export function initHeat() {
  setupTrails();

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
      kick();
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    mx = -9999;
    my = -9999;
    kick();
  });

  window.addEventListener('scroll', kick, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest('.h');
    if (h) {
      const s = state(h);
      s.heat = 1;
      h.style.setProperty('--heat', '1');
    }
    kick();
  });

  document.addEventListener('focusin', (e) => holdHeat(e.target, true));
  document.addEventListener('focusout', (e) => holdHeat(e.target, false));

  if (!reduceMotion) {
    sweepStart = performance.now() + 250;
  }
  kick();
}
