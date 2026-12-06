// Pack 11 — Frutiger Aero Atmospheric Canvas (Daylight Sky/Bubbles & Vista Midnight Aurora)

export function initAeroBackground() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('canvas[data-aero-bg]').forEach((canvas) => {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const isDark = canvas.dataset.aeroBg === 'dark';
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Procedural floating glass bubbles + sunlit bokeh orbs
    const bubbles = Array.from({ length: 14 }, (_, i) => ({
      x: ((i * 73 + 19) % 94) / 100,
      y: ((i * 47 + 11) % 96) / 100,
      r: 14 + (i % 5) * 11,
      speed: 0.000018 + (i % 4) * 0.000008,
      drift: 12 + (i % 3) * 10,
      phase: i * 1.17,
      tint: i % 3 === 0 ? 'emerald' : 'aqua',
    }));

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

    function drawBubble(bx, by, r, tint) {
      ctx.save();

      // Subtle translucent sphere body
      const bodyGrad = ctx.createRadialGradient(
        bx - r * 0.32,
        by - r * 0.35,
        r * 0.08,
        bx,
        by,
        r
      );
      if (isDark) {
        bodyGrad.addColorStop(0, 'rgba(210, 248, 255, 0.22)');
        bodyGrad.addColorStop(0.55, tint === 'emerald' ? 'rgba(56, 224, 178, 0.06)' : 'rgba(56, 198, 255, 0.07)');
        bodyGrad.addColorStop(0.88, tint === 'emerald' ? 'rgba(72, 240, 188, 0.22)' : 'rgba(92, 218, 255, 0.24)');
        bodyGrad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
      } else {
        bodyGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
        bodyGrad.addColorStop(0.5, tint === 'emerald' ? 'rgba(130, 236, 196, 0.10)' : 'rgba(110, 212, 255, 0.12)');
        bodyGrad.addColorStop(0.86, tint === 'emerald' ? 'rgba(54, 206, 152, 0.24)' : 'rgba(52, 182, 245, 0.28)');
        bodyGrad.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
      }

      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Crisp glass rim
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(180, 244, 255, 0.24)' : 'rgba(255, 255, 255, 0.72)';
      ctx.stroke();

      // Top-left curved specular crescent highlight
      ctx.beginPath();
      ctx.ellipse(
        bx - r * 0.34,
        by - r * 0.36,
        r * 0.28,
        r * 0.14,
        -Math.PI / 4,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = isDark ? 'rgba(235, 252, 255, 0.48)' : 'rgba(255, 255, 255, 0.88)';
      ctx.fill();

      // Bottom-right caustic bounce arc
      ctx.beginPath();
      ctx.arc(bx, by, r * 0.78, Math.PI * 0.12, Math.PI * 0.44);
      ctx.lineWidth = Math.max(1.5, r * 0.08);
      ctx.lineCap = 'round';
      ctx.strokeStyle =
        tint === 'emerald'
          ? isDark
            ? 'rgba(84, 245, 190, 0.38)'
            : 'rgba(64, 218, 158, 0.48)'
          : isDark
            ? 'rgba(92, 224, 255, 0.42)'
            : 'rgba(58, 192, 255, 0.5)';
      ctx.stroke();

      ctx.restore();
    }

    function draw(now) {
      const t = reducedMotion ? 0 : now;

      // 1. Base Sky / Vista Midnight Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      if (isDark) {
        sky.addColorStop(0, '#040e18');
        sky.addColorStop(0.48, '#071c2b');
        sky.addColorStop(0.82, '#07272c');
        sky.addColorStop(1, '#061a1e');
      } else {
        sky.addColorStop(0, '#bfe8ff');
        sky.addColorStop(0.38, '#dff5ff');
        sky.addColorStop(0.76, '#edfaff');
        sky.addColorStop(1, '#d8f6e4');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // 2. Sweeping Vista Silk Aurora Ribbons
      for (let r = 0; r < 3; r++) {
        ctx.save();
        const phase = t * 0.00025 + r * 1.9;
        const yBase = h * (0.24 + r * 0.26);
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= w; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.0045 + phase) * (48 + r * 14) +
            Math.cos(x * 0.009 - phase * 0.7) * 20;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        const ribbonGrad = ctx.createLinearGradient(0, yBase - 80, 0, yBase + 160);
        if (isDark) {
          const col = r === 1 ? '46, 226, 178' : '42, 186, 248';
          ribbonGrad.addColorStop(0, `rgba(${col}, 0.16)`);
          ribbonGrad.addColorStop(0.35, `rgba(${col}, 0.05)`);
          ribbonGrad.addColorStop(1, `rgba(${col}, 0)`);
        } else {
          const col = r === 2 ? '84, 218, 152' : '86, 198, 255';
          ribbonGrad.addColorStop(0, `rgba(${col}, 0.22)`);
          ribbonGrad.addColorStop(0.4, `rgba(255, 255, 255, 0.24)`);
          ribbonGrad.addColorStop(1, `rgba(${col}, 0)`);
        }
        ctx.fillStyle = ribbonGrad;
        ctx.fill();

        // Crisp silk horizon highlight edge
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.0045 + phase) * (48 + r * 14) +
            Math.cos(x * 0.009 - phase * 0.7) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isDark ? 'rgba(130, 238, 255, 0.16)' : 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Drifting Translucent Glass Bubbles
      for (const b of bubbles) {
        const yNorm = (b.y - (t * b.speed) % 1 + 1) % 1;
        const bx = b.x * w + Math.sin(t * 0.0006 + b.phase) * b.drift;
        const by = yNorm * (h + b.r * 2) - b.r;
        drawBubble(bx, by, b.r, b.tint);
      }

      if (!reducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    requestAnimationFrame(draw);
  });
}
