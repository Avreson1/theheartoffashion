/**
 * THOF WOMAN — Interactive Pointer-Lit Dot-Matrix Footer Signature ("THOF")
 * Renders a 1560 x 743 dot grid on Void (#000000), almost invisible at rest,
 * illuminating smoothly around the user's pointer.
 */
(() => {
  const CANVAS_W = 1560;
  const CANVAS_H = 743;
  const DOT_STEP = 14;

  function initDotMatrix() {
    const canvas = document.getElementById('thof-dot-matrix');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Build offscreen mask spelling "THOF"
    const offscreen = document.createElement('canvas');
    offscreen.width = CANVAS_W;
    offscreen.height = CANVAS_H;
    const octx = offscreen.getContext('2d');
    octx.fillStyle = '#000000';
    octx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    octx.fillStyle = '#ffffff';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.font = '700 470px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
    octx.fillText('THOF', CANVAS_W / 2, CANVAS_H / 2 + 12);

    const imgData = octx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    const dots = [];
    for (let y = DOT_STEP; y < CANVAS_H - DOT_STEP / 2; y += DOT_STEP) {
      for (let x = DOT_STEP; x < CANVAS_W - DOT_STEP / 2; x += DOT_STEP) {
        const idx = (Math.floor(y) * CANVAS_W + Math.floor(x)) * 4;
        dots.push({ x, y, isLetter: imgData[idx] > 128 });
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: CANVAS_W * 0.5, y: CANVAS_H * 0.5, intensity: 0 };
    let rafId = null;

    function draw() {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      const radius = 240;
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let alpha = dot.isLetter ? 0.055 : 0.015;
        let dotRadius = dot.isLetter ? 2.1 : 1.3;

        if (smooth.intensity > 0.005) {
          const dx = dot.x - smooth.x;
          const dy = dot.y - smooth.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const falloff = Math.pow(1 - dist / radius, 1.8) * smooth.intensity;
            if (dot.isLetter) {
              alpha += falloff * 0.88;
              dotRadius += falloff * 1.35;
            } else {
              alpha += falloff * 0.1;
            }
          }
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick() {
      if (pointer.active) {
        smooth.x += (pointer.x - smooth.x) * 0.18;
        smooth.y += (pointer.y - smooth.y) * 0.18;
        smooth.intensity += (1 - smooth.intensity) * 0.15;
      } else {
        smooth.intensity += (0 - smooth.intensity) * 0.1;
      }

      draw();

      const stillMoving = pointer.active
        ? Math.abs(pointer.x - smooth.x) > 0.5 ||
          Math.abs(pointer.y - smooth.y) > 0.5 ||
          smooth.intensity < 0.99
        : smooth.intensity > 0.005;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function kick() {
      if (reducedMotion) {
        smooth.x = pointer.x;
        smooth.y = pointer.y;
        smooth.intensity = pointer.active ? 1 : 0;
        draw();
        return;
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    // Re-draw once Inter finishes loading so letter shapes use exact webfont metrics
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        octx.fillStyle = '#000000';
        octx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        octx.fillStyle = '#ffffff';
        octx.font = '700 470px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        octx.fillText('THOF', CANVAS_W / 2, CANVAS_H / 2 + 12);
        const refreshed = octx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
        let k = 0;
        for (let y = DOT_STEP; y < CANVAS_H - DOT_STEP / 2; y += DOT_STEP) {
          for (let x = DOT_STEP; x < CANVAS_W - DOT_STEP / 2; x += DOT_STEP) {
            const idx = (Math.floor(y) * CANVAS_W + Math.floor(x)) * 4;
            if (dots[k]) dots[k].isLetter = refreshed[idx] > 128;
            k++;
          }
        }
        draw();
      });
    } else {
      draw();
    }

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
      pointer.y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
      pointer.active = true;
      kick();
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
      kick();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDotMatrix);
  } else {
    initDotMatrix();
  }
})();
