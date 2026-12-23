/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/monograph.js
   Masthead toggle, Index hover thumbnail preview, and keyboard shortcuts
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

  // 2. Selected Works index hover & focus thumbnail switcher
  const rows = Array.from(document.querySelectorAll('.index-row[data-preview]'));
  const previewFrame = document.querySelector('.preview-frame');
  const previewImg = document.getElementById('indexPreviewImg');
  const previewCaption = document.getElementById('indexPreviewCaption');

  if (rows.length > 0 && previewImg && previewCaption) {
    const activatePreview = (row) => {
      const src = row.getAttribute('data-preview');
      const caption = row.getAttribute('data-caption') || '';
      const fit = row.getAttribute('data-fit') || 'cover';
      if (!src) return;

      rows.forEach((item) => item.classList.remove('is-previewed'));
      row.classList.add('is-previewed');

      if (previewFrame) {
        previewFrame.classList.toggle('is-contain', fit === 'contain');
      }
      if (previewImg.getAttribute('src') !== src) {
        previewImg.setAttribute('src', src);
      }
      previewCaption.textContent = caption;
    };

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activatePreview(row));
      row.addEventListener('focus', () => activatePreview(row));
    });
  }

  // 3. Keyboard navigation (respects inputs and open dialogs)
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const active = document.activeElement;
    if (
      active &&
      (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable)
    ) {
      return;
    }

    if (document.querySelector('dialog[open]')) return;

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

    if (key === 'i' || key === 's' || key === 'p') {
      jumpTo('index');
    } else if (key === 'd') {
      jumpTo('academy');
    } else if (key === 'n') {
      jumpTo('invariants');
    } else if (key === 'a') {
      jumpTo('about');
    } else if (key === 'v') {
      const atelierLink = document.querySelector('.masthead-nav a[href*="art.html"]');
      if (atelierLink) window.location.href = atelierLink.getAttribute('href');
    } else if (key === 'c') {
      const cvLink = document.querySelector('a[href$="Moreno_Kristovan_CV.pdf"]');
      if (cvLink) cvLink.click();
    }
  });
})();
