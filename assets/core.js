/* ==========================================================================
   SchoolDay Shared Runtime (core.js)
   - Radial expanding View Transition theme toggle + localStorage sync
   - Construction Grid toggle (data-grid="on" / "off")
   - Scroll progress hairline (#portal-progress-bar)
   - Ambient coordinate crosshair & major grid pulses (#ambient-grid-canvas)
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const THEME_KEY = 'schoolday-theme';
  const GRID_KEY = 'schoolday-grid';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  function readPalette() {
    const cs = getComputedStyle(root);
    return {
      isDark: root.getAttribute('data-theme') === 'dark',
      ink: cs.getPropertyValue('--ink').trim() || '#111111',
      inkMuted: cs.getPropertyValue('--ink-muted').trim() || '#525D70',
      accent: cs.getPropertyValue('--accent').trim() || '#0057FF',
      accentText: cs.getPropertyValue('--accent-text').trim() || '#004EEB',
      rule: cs.getPropertyValue('--rule').trim() || '#CBD5E5',
      surface: cs.getPropertyValue('--surface').trim() || '#FFFFFF',
      gateOpen: cs.getPropertyValue('--gate-open-rule').trim() || '#059669',
      gateLogin: cs.getPropertyValue('--gate-login-rule').trim() || '#C2410C',
    };
  }

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Theme Toggle with Radial Expanding Wipe ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  let themeTransitioning = false;

  function applyTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (themeLabel) themeLabel.textContent = next === 'dark' ? '夜间' : '日间';
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', next === 'dark' ? '切换为日间绘图纸主题' : '切换为夜间蓝图主题');
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  }

  applyTheme(root.getAttribute('data-theme') || 'light', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      if (themeTransitioning) return;
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      const canWipe = typeof document.startViewTransition === 'function' && typeof root.animate === 'function';
      if (reduced || !canWipe) {
        applyTheme(next, true);
        return;
      }

      const rect = themeBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const xPercent = (100 * x) / window.innerWidth;
      const yPercent = (100 * y) / window.innerHeight;
      const viewportRadius = Math.hypot(window.innerWidth, window.innerHeight) / Math.SQRT2;
      const radiusPercent = (100 * endRadius) / viewportRadius;

      let cleaned = false;
      let cleanupTimer = 0;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        window.clearTimeout(cleanupTimer);
        root.classList.remove('theme-switching');
        themeTransitioning = false;
      };

      themeTransitioning = true;
      root.classList.add('theme-switching');
      let transition;
      try {
        transition = document.startViewTransition(() => applyTheme(next, true));
      } catch (_) {
        applyTheme(next, true);
        cleanup();
        return;
      }

      cleanupTimer = window.setTimeout(cleanup, 750);
      transition.ready
        .then(() => {
          const anim = root.animate(
            {
              clipPath: [
                `circle(0% at ${xPercent}% ${yPercent}%)`,
                `circle(${radiusPercent}% at ${xPercent}% ${yPercent}%)`,
              ],
            },
            {
              duration: 420,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-new(root)',
            }
          );
          anim.addEventListener('finish', cleanup, { once: true });
          anim.addEventListener('cancel', cleanup, { once: true });
        })
        .catch(cleanup);
      transition.finished.then(cleanup, cleanup);
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
  });

  /* ---------- Construction Grid Toggle ---------- */
  const gridBtn = document.getElementById('grid-toggle');
  const gridLabel = document.getElementById('grid-label');

  function applyGrid(state, persist = true) {
    const next = state === 'off' ? 'off' : 'on';
    root.setAttribute('data-grid', next);
    if (gridLabel) gridLabel.textContent = next === 'on' ? '网格 ON' : '网格 OFF';
    if (gridBtn) gridBtn.setAttribute('aria-pressed', String(next === 'on'));
    if (persist) {
      try { localStorage.setItem(GRID_KEY, next); } catch (_) {}
    }
  }

  let savedGrid = 'on';
  try { savedGrid = localStorage.getItem(GRID_KEY) || 'on'; } catch (_) {}
  applyGrid(savedGrid, false);

  if (gridBtn) {
    gridBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-grid') === 'off' ? 'off' : 'on';
      applyGrid(current === 'on' ? 'off' : 'on', true);
    });
  }

  /* ---------- Scroll Progress Hairline ---------- */
  const progressBar = document.getElementById('portal-progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Ambient Coordinate Crosshair & Major Grid Pulses ---------- */
  let palette = readPalette();
  window.addEventListener('themechange', () => {
    palette = readPalette();
  });

  const ambientCanvas = document.getElementById('ambient-grid-canvas');
  if (ambientCanvas && finePointer && !reduced) {
    const actx = ambientCanvas.getContext('2d');
    let aw = 0;
    let ah = 0;
    let adpr = 1;
    let mx = -9999;
    let my = -9999;
    let tx = -9999;
    let ty = -9999;
    let hasMoved = false;

    const resizeAmbient = () => {
      aw = window.innerWidth;
      ah = window.innerHeight;
      adpr = Math.min(window.devicePixelRatio || 1, 2);
      ambientCanvas.width = aw * adpr;
      ambientCanvas.height = ah * adpr;
    };
    resizeAmbient();
    window.addEventListener('resize', resizeAmbient, { passive: true });

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!hasMoved) {
        mx = tx;
        my = ty;
        hasMoved = true;
      }
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      hasMoved = false;
    });

    const renderAmbient = (now) => {
      requestAnimationFrame(renderAmbient);
      if (!actx || root.getAttribute('data-grid') === 'off') {
        if (actx) actx.clearRect(0, 0, aw, ah);
        return;
      }

      actx.setTransform(adpr, 0, 0, adpr, 0, 0);
      actx.clearRect(0, 0, aw, ah);

      const step = 96;
      const t = now * 0.0014;
      for (let gx = step; gx < aw; gx += step) {
        for (let gy = step; gy < ah; gy += step) {
          const wave = 0.5 + 0.5 * Math.sin(t + gx * 0.015 + gy * 0.015);
          const dist = hasMoved ? Math.hypot(gx - mx, gy - my) : 999;
          const near = Math.max(0, 1 - dist / 220);
          const alpha = 0.08 + wave * 0.07 + near * 0.32;
          actx.strokeStyle = palette.accent;
          actx.globalAlpha = alpha;
          actx.lineWidth = 1;
          const arm = 3 + near * 3;
          actx.beginPath();
          actx.moveTo(gx - arm, gy);
          actx.lineTo(gx + arm, gy);
          actx.moveTo(gx, gy - arm);
          actx.lineTo(gx, gy + arm);
          actx.stroke();
        }
      }

      if (hasMoved) {
        mx += (tx - mx) * 0.2;
        my += (ty - my) * 0.2;

        const grad = actx.createRadialGradient(mx, my, 0, mx, my, 180);
        grad.addColorStop(0, palette.isDark ? 'rgba(76, 139, 255, 0.09)' : 'rgba(0, 87, 255, 0.055)');
        grad.addColorStop(1, 'rgba(0, 87, 255, 0)');
        actx.globalAlpha = 1;
        actx.fillStyle = grad;
        actx.fillRect(mx - 180, my - 180, 360, 360);

        actx.strokeStyle = palette.accent;
        actx.globalAlpha = palette.isDark ? 0.16 : 0.12;
        actx.lineWidth = 1;
        actx.beginPath();
        actx.moveTo(mx, 0);
        actx.lineTo(mx, ah);
        actx.moveTo(0, my);
        actx.lineTo(aw, my);
        actx.stroke();

        actx.globalAlpha = 0.45;
        actx.strokeRect(Math.round(mx) - 6.5, Math.round(my) - 6.5, 13, 13);
      }
      actx.globalAlpha = 1;
    };
    requestAnimationFrame(renderAmbient);
  }

  window.SchoolDayCore = {
    readPalette,
    reduced,
    finePointer,
    toggleTheme: () => themeBtn?.click(),
    toggleGrid: () => gridBtn?.click(),
  };
})();
