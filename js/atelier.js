/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/atelier.js
   Grid / Stream view toggle & Prev/Next keyboard plate inspection dialog
   ========================================================================== */

(function () {
  'use strict';

  const grid = document.getElementById('plateGrid');
  const cards = Array.from(document.querySelectorAll('.plate-card'));
  const modeBtns = Array.from(document.querySelectorAll('[data-atelier-mode]'));
  const dialog = document.getElementById('plateDialog');
  const dialogImg = document.getElementById('plateDialogImg');
  const dialogTitle = document.getElementById('plateDialogTitle');
  const dialogPrev = document.getElementById('plateDialogPrev');
  const dialogNext = document.getElementById('plateDialogNext');
  const dialogClose = document.getElementById('plateDialogClose');

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-atelier-mode');
      modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (grid) grid.classList.toggle('is-stream', mode === 'stream');
    });
  });

  if (cards.length === 0 || !dialog || !dialogImg || !dialogTitle) return;

  let activePlateIndex = 0;

  const openPlate = (index) => {
    activePlateIndex = (index + cards.length) % cards.length;
    const card = cards[activePlateIndex];
    const fullSrc = card.getAttribute('data-full');
    const label = card.getAttribute('data-label') || 'Archival Plate';

    dialogTitle.textContent = `${label} (${activePlateIndex + 1}/${cards.length})`;
    dialogImg.setAttribute('src', fullSrc || '');
    dialogImg.setAttribute('alt', label);

    if (!dialog.open) dialog.showModal();
  };

  cards.forEach((card, index) => {
    const trigger = card.querySelector('.plate-trigger');
    if (trigger) trigger.addEventListener('click', () => openPlate(index));

    const thumb = card.querySelector('img');
    const fullSrc = card.getAttribute('data-full');
    if (thumb && fullSrc) {
      thumb.addEventListener('error', () => {
        if (thumb.getAttribute('src') !== fullSrc) thumb.setAttribute('src', fullSrc);
      });
    }
  });

  dialogPrev?.addEventListener('click', () => openPlate(activePlateIndex - 1));
  dialogNext?.addEventListener('click', () => openPlate(activePlateIndex + 1));
  dialogClose?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  window.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      openPlate(activePlateIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      openPlate(activePlateIndex - 1);
    }
  });
})();
