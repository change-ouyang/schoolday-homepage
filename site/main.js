/* ==========================================================================
   SchoolDay Portfolio Runtime (site/index.html)
   - Relies on ../assets/core.js for theme wipe, grid toggle, progress & ambient grid
   - Scroll-spy nav, scroll-reveal sections, project filter & interactive 3D globe
   ========================================================================== */

(() => {
  document.documentElement.dataset.sdReady = '1';

  const core = window.SchoolDayCore;
  if (!core) return;
  const { readPalette, reduced } = core;

  /* ---------- Keyboard Shortcuts (G Grid, T Theme) ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'g' || e.key === 'G') core.toggleGrid();
    if (e.key === 't' || e.key === 'T') core.toggleTheme();
  });

  /* ---------- Scroll Reveal Observer ---------- */
  const revealBlocks = Array.from(document.querySelectorAll('.reveal-block'));
  if (reduced || !('IntersectionObserver' in window)) {
    revealBlocks.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    );
    revealBlocks.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Project Category Filter ---------- */
  const filterBtns = Array.from(document.querySelectorAll('.project-filter-btn[data-proj-filter]'));
  const projectCards = Array.from(document.querySelectorAll('[data-proj-cat]'));
  const projectsDuo = document.getElementById('projects-duo');

  function setProjectFilter(cat) {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.projFilter === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach((card) => {
      const match = cat === 'all' || card.dataset.projCat === cat;
      card.hidden = !match;
    });
    if (projectsDuo) {
      const anyVisibleInDuo = Array.from(projectsDuo.querySelectorAll('[data-proj-cat]')).some((el) => !el.hidden);
      projectsDuo.hidden = !anyVisibleInDuo;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => setProjectFilter(btn.dataset.projFilter || 'all'));
  });

  /* ---------- Scroll Spy for Active Diagonal Nav ---------- */
  const navLinks = Array.from(document.querySelectorAll('.cw-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  function updateScrollSpy() {
    if (sections.length === 0) return;
    const threshold = 130;
    let active = sections[0];
    for (const item of sections) {
      const rect = item.target.getBoundingClientRect();
      if (rect.top <= threshold) active = item;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      active = sections[sections.length - 1];
    }
    sections.forEach((item) => item.link.classList.toggle('is-active', item === active));
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();

  /* ---------- Procedural 3D Crouwel Wireframe & Dot-Matrix Globe ---------- */
  const canvas = document.getElementById('globe-canvas');
  const stage = document.getElementById('globe-stage');
  const coordsEl = document.getElementById('globe-coords');
  const hintEl = document.getElementById('globe-hint');
  const spinBtn = document.getElementById('globe-spin');
  const resetBtn = document.getElementById('globe-reset');

  if (!canvas || !stage) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const DEG = Math.PI / 180;

  const LAND_PATCHES = [
    [48, 70, -165, -55], [30, 50, -128, -72], [15, 32, -112, -82],
    [-5, 12, -80, -35], [-25, -4, -76, -38], [-52, -24, -73, -55],
    [36, 70, -10, 42], [50, 59, -8, 2],
    [10, 36, -17, 50], [-34, 12, 10, 42],
    [42, 74, 42, 170], [20, 44, 65, 138], [8, 24, 92, 110], [31, 45, 129, 146],
    [-39, -11, 113, 154],
  ];

  function isLand(lat, lon) {
    for (let i = 0; i < LAND_PATCHES.length; i++) {
      const [minLat, maxLat, minLon, maxLon] = LAND_PATCHES[i];
      if (lat >= minLat && lat <= maxLat && lon >= minLon && lon <= maxLon) {
        const n = Math.sin(lat * 0.35 + lon * 0.21) * Math.cos(lon * 0.17 - lat * 0.29);
        const edgeLat = Math.min(lat - minLat, maxLat - lat);
        const edgeLon = Math.min(lon - minLon, maxLon - lon);
        if (edgeLat < 3.5 || edgeLon < 4.5) return n > -0.15;
        return n > -0.62;
      }
    }
    return false;
  }

  const landPoints = [];
  for (let lat = -75; lat <= 75; lat += 3.5) {
    const stepLon = Math.max(3.5, 3.5 / Math.max(0.25, Math.cos(lat * DEG)));
    for (let lon = -180; lon < 180; lon += stepLon) {
      if (isLand(lat, lon)) {
        const phi = (90 - lat) * DEG;
        const theta = (lon + 180) * DEG;
        landPoints.push({
          x: -Math.sin(phi) * Math.cos(theta),
          y: Math.cos(phi),
          z: Math.sin(phi) * Math.sin(theta),
        });
      }
    }
  }

  const STATIONS = [
    { name: 'CDU · 成都', lat: 30.67, lon: 104.06, dx: -72, dy: 14 },
    { name: 'BJS · 北京', lat: 39.9, lon: 116.4, dx: 8, dy: -8 },
    { name: 'TYO · 东京', lat: 35.68, lon: 139.69, dx: 8, dy: 9 },
    { name: 'AMS · 阿姆斯特丹', lat: 52.37, lon: 4.9, dx: 8, dy: 3 },
  ].map((s) => {
    const phi = (90 - s.lat) * DEG;
    const theta = (s.lon + 180) * DEG;
    return {
      ...s,
      x: -Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
    };
  });

  const INIT_ROT_Y = -2.88;
  const INIT_ROT_X = 0.52;
  let rotY = INIT_ROT_Y;
  let rotX = INIT_ROT_X;
  let velY = 0;
  let velX = 0;
  let zoom = 1;
  let targetZoom = 1;
  let autoSpin = !reduced;
  let dragging = false;
  let wheelEngaged = false;
  let lastX = 0;
  let lastY = 0;
  let pointerX = -999;
  let pointerY = -999;
  let hoveredStation = -1;
  let dpr = 1;
  let width = 400;
  let height = 330;

  function toVec(lat, lon) {
    const phi = (90 - lat) * DEG;
    const theta = (lon + 180) * DEG;
    return {
      x: -Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
    };
  }

  function rotatePoint(p) {
    const cy = Math.cos(rotY);
    const sy = Math.sin(rotY);
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.x * sy + p.z * cy;
    const cx = Math.cos(rotX);
    const sx = Math.sin(rotX);
    const y2 = p.y * cx - z1 * sx;
    const z2 = p.y * sx + z1 * cx;
    return { x: x1, y: y2, z: z2 };
  }

  let palette = readPalette();
  window.addEventListener('themechange', () => {
    palette = readPalette();
    draw();
  });

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(260, Math.round(rect.width));
    height = Math.max(260, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    draw();
  }

  function updateCoordsReadout() {
    if (!coordsEl) return;
    const vy = Math.sin(rotX);
    const z1 = Math.cos(rotX);
    const vx = z1 * Math.sin(rotY);
    const vz = z1 * Math.cos(rotY);
    const latDeg = Math.asin(Math.max(-1, Math.min(1, vy))) / DEG;
    const theta = Math.atan2(vz, -vx);
    let lonDeg = theta / DEG - 180;
    lonDeg = ((lonDeg + 540) % 360) - 180;
    const latLabel = `${Math.abs(latDeg).toFixed(1)}°${latDeg >= 0 ? 'N' : 'S'}`;
    const lonLabel = `${Math.abs(lonDeg).toFixed(1)}°${lonDeg >= 0 ? 'E' : 'W'}`;
    coordsEl.textContent = `${latLabel} · ${lonLabel} · Z ${zoom.toFixed(2)}×`;
  }

  function draw(now = performance.now()) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.345 * zoom;

    ctx.strokeStyle = palette.rule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - radius - 22, cy);
    ctx.lineTo(cx + radius + 22, cy);
    ctx.moveTo(cx, cy - radius - 22);
    ctx.lineTo(cx, cy + radius + 22);
    ctx.stroke();

    ctx.strokeStyle = palette.accentText;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const pt = rotatePoint(toVec(lat, lon));
        if (pt.z >= -0.05) {
          const sx = cx + pt.x * radius;
          const sy = cy - pt.y * radius;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = lat === 0 ? palette.accentText : palette.rule;
      ctx.lineWidth = lat === 0 ? 1.1 : 0.85;
      ctx.stroke();
    }

    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -84; lat <= 84; lat += 6) {
        const pt = rotatePoint(toVec(lat, lon));
        if (pt.z >= -0.05) {
          const sx = cx + pt.x * radius;
          const sy = cy - pt.y * radius;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = palette.rule;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }

    for (let i = 0; i < landPoints.length; i++) {
      const pt = rotatePoint(landPoints[i]);
      if (pt.z > 0.02) {
        const sx = cx + pt.x * radius;
        const sy = cy - pt.y * radius;
        const size = pt.z > 0.55 ? 2.4 : 1.7;
        ctx.fillStyle = pt.z > 0.4 ? palette.ink : palette.accentText;
        ctx.fillRect(sx - size * 0.5, sy - size * 0.5, size, size);
      }
    }

    const arcPairs = [
      [STATIONS[0], STATIONS[1]],
      [STATIONS[0], STATIONS[2]],
      [STATIONS[1], STATIONS[3]],
    ];
    arcPairs.forEach(([a, b]) => {
      ctx.beginPath();
      let started = false;
      for (let t = 0; t <= 1.001; t += 0.05) {
        const lx = a.x + (b.x - a.x) * t;
        const ly = a.y + (b.y - a.y) * t;
        const lz = a.z + (b.z - a.z) * t;
        const len = Math.hypot(lx, ly, lz) || 1;
        const elev = 1 + Math.sin(Math.PI * t) * 0.14;
        const pt = rotatePoint({ x: (lx / len) * elev, y: (ly / len) * elev, z: (lz / len) * elev });
        if (pt.z > -0.05) {
          const sx = cx + pt.x * radius;
          const sy = cy - pt.y * radius;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = palette.accentText;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    });

    let nextHovered = -1;
    let bestStationDist = 26;
    const pulse = (now * 0.0012) % 1;
    STATIONS.forEach((st, idx) => {
      const pt = rotatePoint(st);
      if (pt.z > 0.08) {
        const sx = cx + pt.x * radius;
        const sy = cy - pt.y * radius;
        const dist = pointerX >= 0 ? Math.hypot(sx - pointerX, sy - pointerY) : 999;
        if (dist < bestStationDist) {
          bestStationDist = dist;
          nextHovered = idx;
        }
        const isHot = hoveredStation === idx;

        if (!reduced) {
          const box = (isHot ? 10 : 6) + pulse * 10;
          ctx.strokeStyle = palette.accentText;
          ctx.globalAlpha = 1 - pulse;
          ctx.lineWidth = isHot ? 1.5 : 1;
          ctx.strokeRect(sx - box * 0.5, sy - box * 0.5, box, box);
          ctx.globalAlpha = 1;
        }

        ctx.fillStyle = palette.accentText;
        ctx.fillRect(sx - 3, sy - 3, 6, 6);

        ctx.font = isHot ? '700 10.5px "JetBrains Mono", monospace' : '600 10px "JetBrains Mono", monospace';
        const prevBaseline = ctx.textBaseline;
        ctx.textBaseline = 'middle';
        const lx = Math.round(sx + st.dx);
        const ly = Math.round(sy + st.dy + (st.dy < 0 ? -4 : 2));
        const tw = Math.ceil(ctx.measureText(st.name).width);
        const padX = 5;
        const boxH = 15;
        const bx = lx - padX;
        const by = Math.round(ly - boxH * 0.5);
        ctx.fillStyle = palette.surface;
        ctx.fillRect(bx, by, tw + padX * 2, boxH);
        ctx.strokeStyle = isHot ? palette.accentText : palette.rule;
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, tw + padX * 2 - 1, boxH - 1);
        ctx.fillStyle = isHot ? palette.accentText : palette.ink;
        ctx.fillText(st.name, lx, ly);
        ctx.textBaseline = prevBaseline;
      }
    });

    if (nextHovered !== hoveredStation) {
      hoveredStation = nextHovered;
      if (hintEl) {
        hintEl.textContent =
          hoveredStation >= 0
            ? `已锁定站点：${STATIONS[hoveredStation].name} (${STATIONS[hoveredStation].lat.toFixed(1)}°, ${STATIONS[hoveredStation].lon.toFixed(1)}°)`
            : '拖拽旋转 · 点击后滚轮缩放 · 悬停站点高亮';
      }
    }

    updateCoordsReadout();
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    wheelEngaged = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velX = 0;
    velY = 0;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.0055;
    velX = dy * 0.0055;
    rotY += velY;
    rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
    draw();
  });

  function stopDrag(e) {
    dragging = false;
    try { canvas.releasePointerCapture?.(e.pointerId); } catch (_) {}
  }

  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);
  canvas.addEventListener('pointerleave', () => {
    dragging = false;
    pointerX = -999;
    pointerY = -999;
    hoveredStation = -1;
  });

  canvas.addEventListener('wheel', (e) => {
    if (!wheelEngaged) return;
    e.preventDefault();
    targetZoom = Math.max(0.75, Math.min(1.55, targetZoom - e.deltaY * 0.0012));
  }, { passive: false });

  if (spinBtn) {
    const syncSpinText = () => {
      spinBtn.textContent = autoSpin ? '旋转 ON' : '旋转 OFF';
      spinBtn.setAttribute('aria-pressed', String(autoSpin));
    };
    syncSpinText();
    spinBtn.addEventListener('click', () => {
      autoSpin = !autoSpin;
      syncSpinText();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      rotY = INIT_ROT_Y;
      rotX = INIT_ROT_X;
      velX = 0;
      velY = 0;
      targetZoom = 1;
      zoom = 1;
      draw();
    });
  }

  let raf = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!dragging) {
      if (autoSpin && !reduced) rotY += 0.0028;
      if (Math.abs(velY) > 0.0001 || Math.abs(velX) > 0.0001) {
        rotY += velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        velY *= 0.92;
        velX *= 0.92;
      }
    }
    zoom += (targetZoom - zoom) * 0.14;
    draw(now);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  tick(performance.now());

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!raf) tick(performance.now());
        } else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
    }, { threshold: 0.05 });
    io.observe(stage);
  }
})();
