/* ==========================================================================
   SchoolDay Portal Interactive Behavior (index.html)
   - Relies on ./core.js for theme wipe, grid toggle, scroll progress & ambient grid
   - Interactive Hero Topology canvas, filtering, Grid / Table switcher & hotkeys
   ========================================================================== */

(() => {
  const core = window.SchoolDayCore;
  if (!core) return;
  const { readPalette, reduced } = core;
  const VIEW_KEY = 'schoolday-view';

  /* ---------- Service Filtering & View Switcher ---------- */
  const filterInput = document.getElementById('service-filter');
  const clearBtn = document.getElementById('filter-clear');
  const resetBtn = document.getElementById('reset-filter');
  const emptyResetBtn = document.getElementById('empty-reset');
  const navFilterBtns = Array.from(document.querySelectorAll('.cw-nav-btn[data-filter]'));
  const stagePills = Array.from(document.querySelectorAll('.stage-pill[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.service-cell'));
  const tableRows = Array.from(document.querySelectorAll('.service-table tbody tr'));
  const statusEl = document.getElementById('matrix-status');
  const stageStatusEl = document.getElementById('stage-status');
  const stageReadoutEl = document.getElementById('stage-coord-readout');
  const emptyEl = document.getElementById('empty-state');
  const emptyQueryEl = document.getElementById('empty-query');
  const gridContainer = document.getElementById('service-grid');
  const tableContainer = document.getElementById('service-table-wrap');
  const viewBtns = Array.from(document.querySelectorAll('.view-btn[data-view]'));

  let activeDomain = 'all';
  let activeQuery = '';
  let activeView = 'grid';
  let hoveredNodeIdx = -1;

  try {
    const savedView = localStorage.getItem(VIEW_KEY);
    if (savedView === 'table' || savedView === 'grid') activeView = savedView;
  } catch (_) {}

  const DOMAIN_META = {
    all: { label: 'SYSTEM ATLAS · 08 NODES', readout: 'ALL · 08 NODES' },
    ai: { label: 'AI INFRASTRUCTURE · 03 NODES', readout: 'AI · CPAMP / NEW API / MAGPIE' },
    work: { label: 'PORTFOLIO & QUANT · 02 NODES', readout: 'WORK · 作品集 / 股票分析' },
    ops: { label: 'OPS & SECURITY · 03 NODES', readout: 'OPS · 3X-UI / KOMARI / CROWDSEC' },
  };

  function setView(view, persist = true) {
    activeView = view === 'table' ? 'table' : 'grid';
    viewBtns.forEach((btn) => {
      const isMatch = btn.dataset.view === activeView;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    if (persist) {
      try { localStorage.setItem(VIEW_KEY, activeView); } catch (_) {}
    }
    renderVisibility();
  }

  function matchesItem(el) {
    const domain = el.dataset.domain || '';
    const hay = (el.dataset.search || '').toLowerCase();
    const domainOk = activeDomain === 'all' || domain === activeDomain;
    const queryOk = !activeQuery || hay.includes(activeQuery);
    return domainOk && queryOk;
  }

  function renderVisibility() {
    let visibleCount = 0;
    cards.forEach((card) => {
      const show = matchesItem(card);
      card.hidden = !show;
      if (show) visibleCount++;
    });
    tableRows.forEach((row) => {
      row.hidden = !matchesItem(row);
    });

    navFilterBtns.forEach((btn) => {
      const isMatch = btn.dataset.filter === activeDomain;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    stagePills.forEach((pill) => {
      const isMatch = pill.dataset.filter === activeDomain;
      pill.classList.toggle('is-active', isMatch);
      pill.setAttribute('aria-pressed', String(isMatch));
    });

    const isFiltered = activeDomain !== 'all' || activeQuery !== '';
    if (clearBtn) clearBtn.hidden = !activeQuery;
    if (resetBtn) resetBtn.hidden = !isFiltered;

    if (statusEl) {
      statusEl.textContent = `显示 ${visibleCount} / ${cards.length} 项`;
    }

    const meta = DOMAIN_META[activeDomain] || DOMAIN_META.all;
    if (stageStatusEl) stageStatusEl.textContent = meta.label;
    if (stageReadoutEl && hoveredNodeIdx === -1) stageReadoutEl.textContent = meta.readout;

    const isEmpty = visibleCount === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    if (emptyQueryEl) {
      emptyQueryEl.textContent = activeQuery ? `「${activeQuery}」` : '当前分组';
    }
    if (gridContainer) gridContainer.hidden = isEmpty || activeView !== 'grid';
    if (tableContainer) tableContainer.hidden = isEmpty || activeView !== 'table';
  }

  function setDomain(domain) {
    activeDomain = domain || 'all';
    renderVisibility();
  }

  function resetAll() {
    activeDomain = 'all';
    activeQuery = '';
    if (filterInput) filterInput.value = '';
    renderVisibility();
  }

  navFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => setDomain(btn.dataset.filter || 'all'));
  });

  stagePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter || 'all';
      setDomain(activeDomain === target ? 'all' : target);
    });
  });

  if (filterInput) {
    filterInput.addEventListener('input', () => {
      activeQuery = filterInput.value.trim().toLowerCase();
      renderVisibility();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeQuery = '';
      if (filterInput) {
        filterInput.value = '';
        filterInput.focus();
      }
      renderVisibility();
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view || 'grid', true));
  });

  /* ---------- Card <-> Topology Node Bidirectional Sync ---------- */
  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      hoveredNodeIdx = idx;
    });
    card.addEventListener('mouseleave', () => {
      if (hoveredNodeIdx === idx) hoveredNodeIdx = -1;
    });
  });

  let palette = readPalette();
  window.addEventListener('themechange', () => {
    palette = readPalette();
  });

  /* ---------- Interactive Hero Spatial Topology Canvas ---------- */
  const heroCanvas = document.getElementById('hero-canvas');
  const stageWrap = document.getElementById('stage-canvas-wrap');
  if (heroCanvas && stageWrap) {
    const hctx = heroCanvas.getContext('2d');
    let hw = 480;
    let hh = 244;
    let hdpr = 1;
    let stagePointer = { x: 0, y: 0, inside: false, normX: 0, normY: 0 };

    const NODES = [
      { id: 0, code: '01', name: '作品集', domain: 'work', gate: 'open', rx: 0.14, ry: 0.32, phase: 0.2, labelPos: 'right' },
      { id: 1, code: '02', name: '股票系统', domain: 'work', gate: 'otp', rx: 0.18, ry: 0.68, phase: 1.4, labelPos: 'right' },
      { id: 2, code: '03', name: 'CPAMP', domain: 'ai', gate: 'otp', rx: 0.48, ry: 0.27, phase: 2.1, labelPos: 'below' },
      { id: 3, code: '04', name: 'New API', domain: 'ai', gate: 'login', rx: 0.50, ry: 0.53, phase: 3.0, labelPos: 'below' },
      { id: 4, code: '05', name: 'Magpie', domain: 'ai', gate: 'otp', rx: 0.46, ry: 0.77, phase: 3.9, labelPos: 'below' },
      { id: 5, code: '06', name: '3x-ui', domain: 'ops', gate: 'otp', rx: 0.74, ry: 0.30, phase: 4.7, labelPos: 'right' },
      { id: 6, code: '07', name: 'Komari', domain: 'ops', gate: 'login', rx: 0.76, ry: 0.56, phase: 5.4, labelPos: 'right' },
      { id: 7, code: '08', name: 'CrowdSec', domain: 'ops', gate: 'otp', rx: 0.70, ry: 0.73, phase: 6.1, labelPos: 'right' },
    ];

    const LINKS = [
      [0, 1], [0, 2], [2, 3], [3, 4], [2, 4], [3, 5], [5, 6], [6, 7], [5, 7], [1, 4], [4, 7],
    ];

    const resizeHeroCanvas = () => {
      const rect = stageWrap.getBoundingClientRect();
      hw = Math.max(260, Math.round(rect.width));
      hh = Math.max(220, Math.round(rect.height));
      hdpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = hw * hdpr;
      heroCanvas.height = hh * hdpr;
    };
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas, { passive: true });

    let computedNodes = [];

    heroCanvas.addEventListener('pointermove', (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      stagePointer = {
        x,
        y,
        inside: true,
        normX: (x / rect.width - 0.5) * 2,
        normY: (y / rect.height - 0.5) * 2,
      };

      let hit = -1;
      let bestDist = 26;
      for (const n of computedNodes) {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bestDist) {
          bestDist = d;
          hit = n.id;
        }
      }
      hoveredNodeIdx = hit;
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === hit));
      if (stageReadoutEl) {
        if (hit >= 0) {
          const node = NODES[hit];
          stageReadoutEl.textContent = `${node.code} · ${node.name} · CLICK TO FILTER`;
        } else {
          const meta = DOMAIN_META[activeDomain] || DOMAIN_META.all;
          stageReadoutEl.textContent = meta.readout;
        }
      }
    });

    heroCanvas.addEventListener('pointerleave', () => {
      stagePointer.inside = false;
      hoveredNodeIdx = -1;
      cards.forEach((c) => c.classList.remove('is-highlighted'));
      if (stageReadoutEl) {
        const meta = DOMAIN_META[activeDomain] || DOMAIN_META.all;
        stageReadoutEl.textContent = meta.readout;
      }
    });

    heroCanvas.addEventListener('click', () => {
      if (hoveredNodeIdx >= 0) {
        const domain = NODES[hoveredNodeIdx].domain;
        setDomain(activeDomain === domain ? 'all' : domain);
      }
    });

    function drawHeroCanvas(now) {
      if (!hctx) return;
      if (!reduced) requestAnimationFrame(drawHeroCanvas);

      hctx.setTransform(hdpr, 0, 0, hdpr, 0, 0);
      hctx.clearRect(0, 0, hw, hh);

      const t = reduced ? 0 : now * 0.001;
      const tiltX = stagePointer.inside ? stagePointer.normX * 8 : Math.sin(t * 0.45) * 4;
      const tiltY = stagePointer.inside ? stagePointer.normY * 6 : Math.cos(t * 0.35) * 3;
      const cx = hw * 0.5 + tiltX * 0.6;
      const cy = hh * 0.5 + tiltY * 0.6;

      const rings = [Math.min(hw, hh) * 0.24, Math.min(hw, hh) * 0.41];
      hctx.strokeStyle = palette.rule;
      hctx.lineWidth = 1;
      rings.forEach((r, idx) => {
        hctx.beginPath();
        hctx.setLineDash(idx === 1 ? [4, 4] : []);
        hctx.arc(cx, cy, r, 0, Math.PI * 2);
        hctx.stroke();
      });
      hctx.setLineDash([]);

      if (!reduced) {
        const sweep = (t * 0.65) % (Math.PI * 2);
        hctx.strokeStyle = palette.accent;
        hctx.globalAlpha = 0.2;
        hctx.beginPath();
        hctx.moveTo(cx, cy);
        hctx.lineTo(cx + Math.cos(sweep) * rings[1], cy + Math.sin(sweep) * rings[1]);
        hctx.stroke();
        hctx.globalAlpha = 1;
      }

      computedNodes = NODES.map((n) => {
        const floatX = reduced ? 0 : Math.cos(t * 0.8 + n.phase) * 4.5;
        const floatY = reduced ? 0 : Math.sin(t * 0.9 + n.phase) * 4.5;
        const isActive = activeDomain === 'all' || activeDomain === n.domain;
        const isFocus = hoveredNodeIdx === n.id;
        return {
          ...n,
          x: n.rx * hw + tiltX + floatX,
          y: n.ry * hh + tiltY + floatY,
          isActive,
          isFocus,
        };
      });

      LINKS.forEach(([ia, ib], idx) => {
        const a = computedNodes[ia];
        const b = computedNodes[ib];
        const activeEdge = (a.isActive && b.isActive) || a.isFocus || b.isFocus;
        hctx.strokeStyle = activeEdge ? palette.accent : palette.rule;
        hctx.globalAlpha = a.isFocus || b.isFocus ? 0.85 : activeEdge ? 0.34 : 0.14;
        hctx.lineWidth = a.isFocus || b.isFocus ? 1.5 : 1;
        hctx.beginPath();
        hctx.moveTo(a.x, a.y);
        hctx.lineTo(b.x, b.y);
        hctx.stroke();

        if (!reduced && activeEdge) {
          const p = ((t * 0.35 + idx * 0.21) % 1);
          const px = a.x + (b.x - a.x) * p;
          const py = a.y + (b.y - a.y) * p;
          hctx.fillStyle = palette.accent;
          hctx.globalAlpha = 0.75;
          hctx.fillRect(px - 1.5, py - 1.5, 3, 3);
        }
      });
      hctx.globalAlpha = 1;

      const clusters = [
        { label: 'WORK', x: hw * 0.20 + tiltX * 0.4, y: 20, domain: 'work' },
        { label: 'AI INFRA', x: hw * 0.49 + tiltX * 0.4, y: 20, domain: 'ai' },
        { label: 'OPS / SEC', x: hw * 0.78 + tiltX * 0.4, y: 20, domain: 'ops' },
      ];
      hctx.font = '700 10px "JetBrains Mono", monospace';
      hctx.textAlign = 'center';
      clusters.forEach((c) => {
        const active = activeDomain === 'all' || activeDomain === c.domain;
        hctx.fillStyle = active ? palette.accentText : palette.inkMuted;
        hctx.globalAlpha = active ? 0.85 : 0.35;
        hctx.fillText(c.label, c.x, c.y);
      });
      hctx.globalAlpha = 1;
      hctx.textAlign = 'left';

      computedNodes.forEach((n) => {
        const alpha = n.isActive || n.isFocus ? 1 : 0.24;
        hctx.globalAlpha = alpha;

        if (n.isFocus && !reduced) {
          const pulse = 14 + Math.sin(t * 5) * 2;
          hctx.strokeStyle = palette.accent;
          hctx.lineWidth = 1.25;
          hctx.strokeRect(n.x - pulse * 0.5, n.y - pulse * 0.5, pulse, pulse);
        }

        const nodeColor =
          n.gate === 'open'
            ? palette.gateOpen
            : n.gate === 'login'
              ? palette.gateLogin
              : palette.accent;

        hctx.fillStyle = palette.surface;
        hctx.fillRect(n.x - 5, n.y - 5, 10, 10);
        hctx.strokeStyle = n.isFocus ? palette.ink : nodeColor;
        hctx.lineWidth = n.isFocus ? 2 : 1.5;
        hctx.strokeRect(n.x - 5, n.y - 5, 10, 10);

        hctx.fillStyle = nodeColor;
        hctx.fillRect(n.x - 2, n.y - 2, 4, 4);

        const label = `${n.code} ${n.name}`;
        hctx.font = n.isFocus ? '700 10.5px "JetBrains Mono", monospace' : '600 10px "JetBrains Mono", monospace';
        const tw = Math.ceil(hctx.measureText(label).width);
        const rawLx = n.labelPos === 'below' ? Math.round(n.x - tw * 0.5) : Math.round(n.x + 9);
        const lx = Math.min(hw - tw - 10, Math.max(8, rawLx));
        const ly = n.labelPos === 'below' ? Math.round(n.y + 9) : Math.round(n.y - 7);
        hctx.fillStyle = palette.surface;
        hctx.fillRect(lx - 4, ly, tw + 8, 15);
        hctx.strokeStyle = n.isFocus ? palette.accent : palette.rule;
        hctx.lineWidth = 1;
        hctx.strokeRect(lx - 4 + 0.5, ly + 0.5, tw + 7, 14);
        hctx.fillStyle = n.isFocus ? palette.accentText : palette.ink;
        hctx.fillText(label, lx, ly + 11);
      });
      hctx.globalAlpha = 1;
    }

    requestAnimationFrame(drawHeroCanvas);
  }

  /* ---------- Keyboard Shortcuts ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if (e.key === 'Escape') {
      if (isTyping || activeQuery || activeDomain !== 'all') {
        resetAll();
        if (isTyping) document.activeElement.blur();
      }
      return;
    }

    if (isTyping) return;

    if (e.key === '/') {
      e.preventDefault();
      filterInput?.focus();
      return;
    }

    if (e.key === 'g' || e.key === 'G') {
      core.toggleGrid();
      return;
    }

    if (e.key === 't' || e.key === 'T') {
      core.toggleTheme();
      return;
    }

    if (/^[1-8]$/.test(e.key)) {
      const targetLink = document.querySelector(`.service-cell[data-hotkey="${e.key}"] .cell-link`);
      if (targetLink) {
        e.preventDefault();
        targetLink.click();
      }
    }
  });

  setView(activeView, false);
})();
