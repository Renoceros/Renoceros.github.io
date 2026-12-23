/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/atelier.js
   Archival plate inspection dialog & progressive full-resolution loading
   ========================================================================== */

(function () {
  'use strict';

  const cards = Array.from(document.querySelectorAll('.plate-card'));
  const dialog = document.getElementById('plateDialog');
  const dialogImg = document.getElementById('plateDialogImg');
  const dialogTitle = document.getElementById('plateDialogTitle');
  const dialogClose = document.getElementById('plateDialogClose');

  if (cards.length === 0 || !dialog || !dialogImg || !dialogTitle) return;

  let activePlateIndex = 0;

  const openPlate = (index) => {
    activePlateIndex = (index + cards.length) % cards.length;
    const card = cards[activePlateIndex];
    const fullSrc = card.getAttribute('data-full');
    const label = card.getAttribute('data-label') || 'Archival Plate';

    dialogTitle.textContent = label;
    dialogImg.setAttribute('src', fullSrc || '');
    dialogImg.setAttribute('alt', label);

    if (!dialog.open) {
      dialog.showModal();
    }
  };

  cards.forEach((card, index) => {
    const trigger = card.querySelector('.plate-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openPlate(index));
    }

    // Fallback if thumbnail fails to load
    const thumb = card.querySelector('img');
    const fullSrc = card.getAttribute('data-full');
    if (thumb && fullSrc) {
      thumb.addEventListener('error', () => {
        if (thumb.getAttribute('src') !== fullSrc) {
          thumb.setAttribute('src', fullSrc);
        }
      });
    }
  });

  if (dialogClose) {
    dialogClose.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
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
