/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/monograph.js
   Masthead progress & section state, Selected Works filter/sort, & hotkeys
   ========================================================================== */

(function () {
  'use strict';

  // 1. Mobile masthead navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mastheadNav = document.getElementById('mastheadNav');
  if (navToggle && mastheadNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mastheadNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mastheadNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mastheadNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Passive 1px Masthead Scroll Progress, Room Theme & Wipe Reveals
  const progressBar = document.querySelector('.masthead-progress');
  const sectionLabel = document.getElementById('mastheadSection');
  const rooms = Array.from(document.querySelectorAll('[data-room]'));
  const wipeTargets = Array.from(document.querySelectorAll('[data-wipe], .section-band'));

  const revealVisible = () => {
    const triggerY = window.innerHeight * 0.95;
    wipeTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        if (el.hasAttribute('data-wipe')) el.classList.add('is-revealed');
        if (el.classList.contains('section-band')) el.classList.add('is-inview');
      }
    });
  };

  const updateScrollTelemetry = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progressBar) document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));

    if (rooms.length > 0) {
      const anchorY = window.innerHeight * 0.36;
      let current = rooms[0];
      for (const room of rooms) {
        if (room.getBoundingClientRect().top <= anchorY) current = room;
      }
      const roomName = current.getAttribute('data-room') || 'paper';
      document.body.setAttribute('data-room', roomName);
      if (sectionLabel && current.getAttribute('data-label')) {
        sectionLabel.textContent = current.getAttribute('data-label');
      }
    }
    revealVisible();
  };

  window.addEventListener('scroll', updateScrollTelemetry, { passive: true });
  updateScrollTelemetry();

  // 3. Selected Works Preview + Multi-Figure Tabs + Domain Filter & Sort
  const tableCol = document.querySelector('.works-table-col');
  const rows = Array.from(document.querySelectorAll('.index-row[data-slug]'));
  const previewFrame = document.querySelector('.preview-frame');
  const previewImg = document.getElementById('indexPreviewImg');
  const previewCaption = document.getElementById('indexPreviewCaption');
  const previewTabs = document.getElementById('previewFigTabs');
  const previewCount = document.getElementById('previewFigCount');
  const catalog = window.FOLIO_CATALOG || [];

  const setPreviewFigure = (item, figIdx) => {
    const fig = item.figures[figIdx] || item.figures[0];
    if (!fig || !previewImg || !previewCaption) return;
    if (previewFrame) previewFrame.classList.toggle('is-contain', fig.fit === 'contain');
    if (previewImg.getAttribute('src') !== fig.src) previewImg.setAttribute('src', fig.src);
    previewCaption.textContent = fig.caption;
    if (previewCount) previewCount.textContent = `PLATE ${item.num}.${figIdx + 1} // ${item.figures.length} TOTAL`;
    if (previewTabs) {
      previewTabs.querySelectorAll('.filter-tab').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === figIdx);
      });
    }
  };

  const activatePreview = (row) => {
    const slug = row.getAttribute('data-slug');
    const item = catalog.find((entry) => entry.slug === slug);
    rows.forEach((r) => r.classList.remove('is-previewed'));
    row.classList.add('is-previewed');

    if (item && previewTabs) {
      previewTabs.innerHTML = '';
      item.figures.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-tab';
        btn.textContent = `[0${idx + 1}]`;
        btn.addEventListener('click', () => setPreviewFigure(item, idx));
        previewTabs.appendChild(btn);
      });
      setPreviewFigure(item, 0);
    }
  };

  if (rows.length > 0) {
    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activatePreview(row));
      row.addEventListener('focus', () => activatePreview(row));
    });
    activatePreview(rows[0]);
  }

  // Domain filtering and order/year sorting
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const sortBtns = Array.from(document.querySelectorAll('[data-sort]'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      let firstVisible = null;
      rows.forEach((row) => {
        const cats = (row.getAttribute('data-category') || '').split(/\s+/);
        const match = target === 'all' || cats.includes(target);
        row.classList.toggle('is-hidden', !match);
        if (match && !firstVisible) firstVisible = row;
      });
      if (firstVisible) activatePreview(firstVisible);
    });
  });

  sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!tableCol) return;
      const mode = btn.getAttribute('data-sort');
      sortBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      const sorted = [...rows].sort((a, b) => {
        if (mode === 'year') {
          return Number(b.getAttribute('data-year') || 0) - Number(a.getAttribute('data-year') || 0);
        }
        return Number(a.getAttribute('data-order') || 0) - Number(b.getAttribute('data-order') || 0);
      });
      sorted.forEach((row) => tableCol.appendChild(row));
    });
  });

  // 4. Keyboard navigation (respects inputs and open dialogs/drawers)
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const active = document.activeElement;
    if (active && (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable)) return;
    if (document.querySelector('dialog[open], .folio-drawer.is-open')) return;

    const key = event.key.toLowerCase();
    const jumpTo = (sectionId) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto' });
      } else {
        const indexLink = document.querySelector('.masthead-nav a[href*="index.html"]');
        const prefix = indexLink && indexLink.getAttribute('href').startsWith('../') ? '../' : '';
        window.location.href = `${prefix}index.html#${sectionId}`;
      }
    };

    if (key === 'i' || key === 's' || key === 'p') jumpTo('index');
    else if (key === 'd') jumpTo('academy');
    else if (key === 'n') jumpTo('invariants');
    else if (key === 'a') jumpTo('about');
    else if (key === 'v') {
      const atelierLink = document.querySelector('.masthead-nav a[href*="art.html"]');
      if (atelierLink) window.location.href = atelierLink.getAttribute('href');
    } else if (key === 'c') {
      const cvLink = document.querySelector('a[href$="Moreno_Kristovan_CV.pdf"]');
      if (cvLink) cvLink.click();
    }
  });
})();
