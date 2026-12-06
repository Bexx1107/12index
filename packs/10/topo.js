// Pack 10 — Topographic Contour Island Engine
// 1. Generates organic multi-harmonic closed contour SVG rings inside every [data-topo]
//    element so zero components use rectangular CSS borders or SaaS boxes.
// 2. Renders a sticky 100vh cartographic elevation field on <canvas data-topo-bg>.

const SVG_NS = 'http://www.w3.org/2000/svg';

function buildContourPath(w, h, outPx, ringFromSummit, seed, lobes = 3) {
  const steps = 64;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const isWide = w > 180 || h > 90;

  // Anchor the summit plateau at 100% of the element box so content NEVER escapes;
  // radiate outer elevation rings outward in uniform pixel steps like a real mesa.
  const rx = w * 0.5 + outPx;
  const ry = h * 0.5 + outPx;

  const p1 = seed * 1.37;
  const p2 = seed * 2.71 + 1.1;
  const p3 = seed * 4.13 + 2.4;

  // Subtle organic wave on the summit plateau; progressively richer drift on outer rings
  const drift = 1 + ringFromSummit * 0.32;
  const amp1 = (isWide ? 0.015 : 0.032) * drift;
  const amp2 = (isWide ? 0.011 : 0.022) * drift;
  const amp3 = (isWide ? 0.006 : 0.012) * drift;
  // Slightly positive base bias on summit so inward harmonic troughs stay outside padded text
  const baseBias = ringFromSummit === 0 ? 1.012 : 1.0;
  const exp = isWide ? 5.6 : 3.8;

  const pts = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const wave =
      amp1 * Math.sin(2 * a + p1) +
      amp2 * Math.cos(lobes * a + p2) +
      amp3 * Math.sin(5 * a + p3);
    const mod = baseBias + wave;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rSuper = Math.pow(Math.pow(Math.abs(ca), exp) + Math.pow(Math.abs(sa), exp), -1 / exp);
    const x = cx + ca * rx * rSuper * mod;
    const y = cy + sa * ry * rSuper * mod;
    pts.push([x, y]);
  }

  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const mx = ((prev[0] + curr[0]) * 0.5).toFixed(1);
    const my = ((prev[1] + curr[1]) * 0.5).toFixed(1);
    d += ` Q ${prev[0].toFixed(1)} ${prev[1].toFixed(1)} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  const first = pts[0];
  const fmx = ((last[0] + first[0]) * 0.5).toFixed(1);
  const fmy = ((last[1] + first[1]) * 0.5).toFixed(1);
  d += ` Q ${last[0].toFixed(1)} ${last[1].toFixed(1)} ${fmx} ${fmy} Z`;
  return d;
}

export function initTopoIslands(root) {
  const nodes = [...root.querySelectorAll('[data-topo]')];

  function renderNode(el) {
    const w = Math.max(40, el.offsetWidth);
    const h = Math.max(28, el.offsetHeight);
    const rings = Number(el.dataset.topoRings || 4);
    const seed = Number(el.dataset.topoSeed || 1);
    const lobes = Number(el.dataset.topoLobes || 3);

    let svg = el.querySelector(':scope > svg.tp-svg');
    if (!svg) {
      svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'tp-svg');
      svg.setAttribute('aria-hidden', 'true');
      el.prepend(svg);
    }

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';

    // Uniform pixel step outward from the summit plateau (rings - 1) to outermost ring (0)
    const stepPx = rings >= 5 ? 3.8 : 2.5;

    for (let i = 0; i < rings; i++) {
      const ringFromSummit = rings - 1 - i;
      const outPx = ringFromSummit * stepPx;
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute(
        'd',
        buildContourPath(w, h, outPx, ringFromSummit, seed + i * 0.42, lobes)
      );
      path.setAttribute('class', i === rings - 1 ? 'tp-ring tp-summit' : 'tp-ring');
      path.style.setProperty('--ring-idx', String(i));
      svg.appendChild(path);
    }
  }

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      renderNode(entry.target);
    }
  });

  nodes.forEach((el) => {
    renderNode(el);
    ro.observe(el);
  });
}

export function initTopoBackground() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('canvas[data-topo-bg]').forEach((canvas) => {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const isDark = canvas.dataset.topoBg === 'dark';
    const bgHex = isDark ? '#07090b' : '#ede9df';
    const lineRGB = isDark ? '138, 198, 214' : '28, 42, 36';

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    new ResizeObserver(resize).observe(canvas);

    function draw(now) {
      const t = reducedMotion ? 0 : now * 0.00018;
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, w, h);

      // Draw gentle continuous topographic contour waves across the sheet
      ctx.lineWidth = 1;
      const bands = 14;
      for (let b = 0; b < bands; b++) {
        const baseY = (b / (bands - 1)) * (h + 120) - 60;
        const isMajor = b % 3 === 0;
        ctx.strokeStyle = `rgba(${lineRGB}, ${isDark ? (isMajor ? 0.1 : 0.045) : isMajor ? 0.1 : 0.045})`;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 18) {
          const wave =
            Math.sin(x * 0.006 + b * 0.7 + t) * 26 +
            Math.cos(x * 0.013 - b * 0.4 + t * 0.6) * 12;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Subtle surveyor crosshairs (+)
      ctx.strokeStyle = `rgba(${lineRGB}, ${isDark ? 0.14 : 0.12})`;
      for (let gx = 90; gx < w; gx += 180) {
        for (let gy = 90; gy < h; gy += 180) {
          ctx.beginPath();
          ctx.moveTo(gx - 4, gy);
          ctx.lineTo(gx + 4, gy);
          ctx.moveTo(gx, gy - 4);
          ctx.lineTo(gx, gy + 4);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    requestAnimationFrame(draw);
  });
}
