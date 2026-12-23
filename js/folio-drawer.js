/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/folio-drawer.js
   In-page Split Folio Drawer with Prev/Next stepping, Fig tabs & #folio= sync
   ========================================================================== */

(function () {
  'use strict';

  const catalog = window.FOLIO_CATALOG;
  const drawer = document.getElementById('folioDrawer');
  const backdrop = document.getElementById('folioBackdrop');
  if (!Array.isArray(catalog) || !drawer || !backdrop) return;

  const folioCounter = document.getElementById('folioCounter');
  const folioTitle = document.getElementById('folioTitle');
  const folioSpecs = document.getElementById('folioSpecs');
  const folioFigTabs = document.getElementById('folioFigTabs');
  const folioFigBox = document.getElementById('folioFigBox');
  const folioFigImg = document.getElementById('folioFigImg');
  const folioFigCaption = document.getElementById('folioFigCaption');
  const folioProse = document.getElementById('folioProse');
  const folioLinks = document.getElementById('folioLinks');
  const prevBtn = document.getElementById('folioPrev');
  const nextBtn = document.getElementById('folioNext');
  const closeBtn = document.getElementById('folioClose');

  let activeIndex = 0;
  let lastTrigger = null;

  const setFigure = (item, figIdx) => {
    const fig = item.figures[figIdx] || item.figures[0];
    if (!fig) return;

    folioFigBox.classList.toggle('is-diagram', fig.fit === 'contain');
    folioFigImg.setAttribute('src', fig.src);
    folioFigImg.setAttribute('alt', fig.caption);
    folioFigCaption.textContent = fig.caption;

    folioFigTabs.querySelectorAll('.folio-fig-tab').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === figIdx);
      btn.setAttribute('aria-pressed', String(idx === figIdx));
    });
  };

  const renderFolio = (index, updateHash = true) => {
    activeIndex = (index + catalog.length) % catalog.length;
    const item = catalog[activeIndex];

    folioCounter.textContent = `FOLIO ${item.num} / 0${catalog.length}`;
    folioTitle.textContent = item.title;

    folioSpecs.innerHTML = '';
    [
      ['Role', item.role],
      ['Stack', item.stack],
      ['Year', item.year],
      ['Platform', item.platform]
    ].forEach(([key, val]) => {
      const cell = document.createElement('div');
      cell.className = 'folio-spec-cell';
      cell.innerHTML = `<p class="meta-block-label">${key}</p><p class="meta-block-value"></p>`;
      cell.querySelector('.meta-block-value').textContent = val;
      folioSpecs.appendChild(cell);
    });

    folioFigTabs.innerHTML = '';
    if (item.figures.length > 1) {
      folioFigTabs.style.display = 'flex';
      item.figures.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'folio-fig-tab';
        btn.textContent = `Fig. 0${idx + 1}`;
        btn.addEventListener('click', () => setFigure(item, idx));
        folioFigTabs.appendChild(btn);
      });
    } else {
      folioFigTabs.style.display = 'none';
    }
    setFigure(item, 0);

    folioProse.innerHTML = '';
    item.prose.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      folioProse.appendChild(p);
    });

    folioLinks.innerHTML = '';
    item.links.filter((l) => !l.internal).forEach((link) => {
      const a = document.createElement('a');
      a.className = 'inline-action';
      a.href = link.href;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = `${link.label} \u2197`;
      folioLinks.appendChild(a);
    });

    const permalink = document.createElement('a');
    permalink.className = 'inline-action';
    permalink.href = item.spreadUrl;
    permalink.textContent = 'Standalone Spread \u2197';
    folioLinks.appendChild(permalink);

    if (updateHash && location.hash !== `#folio=${item.slug}`) {
      history.pushState({ folio: item.slug }, '', `#folio=${item.slug}`);
    }
  };

  const openFolio = (slug, triggerEl = null, updateHash = true) => {
    const idx = catalog.findIndex((entry) => entry.slug === slug);
    if (idx === -1) return;
    if (triggerEl) lastTrigger = triggerEl;
    renderFolio(idx, updateHash);
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('folio-locked');
    closeBtn?.focus();
  };

  const closeFolio = (updateHash = true) => {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('folio-locked');
    if (updateHash && location.hash.startsWith('#folio=')) {
      history.pushState({}, '', `${location.pathname}${location.search}#index`);
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('.index-row[data-slug]').forEach((row) => {
    row.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openFolio(row.getAttribute('data-slug'), row);
    });
  });

  prevBtn?.addEventListener('click', () => renderFolio(activeIndex - 1));
  nextBtn?.addEventListener('click', () => renderFolio(activeIndex + 1));
  closeBtn?.addEventListener('click', () => closeFolio());
  backdrop.addEventListener('click', () => closeFolio());

  window.addEventListener('keydown', (event) => {
    if (!drawer.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeFolio();
    if (event.key === 'ArrowLeft') { event.preventDefault(); renderFolio(activeIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); renderFolio(activeIndex + 1); }
  });

  const syncFromHash = () => {
    if (location.hash.startsWith('#folio=')) {
      openFolio(location.hash.replace('#folio=', ''), null, false);
    } else {
      closeFolio(false);
    }
  };

  window.addEventListener('hashchange', syncFromHash);
  if (location.hash.startsWith('#folio=')) syncFromHash();
})();
