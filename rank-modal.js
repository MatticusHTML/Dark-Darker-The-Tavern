// Makes rows in a "show all 10 classes" ranking list clickable — opens a
// shared dialog explaining how the current page's stat actually benefits
// the clicked class. Needs CLASS_STAT_NOTES (from class-stat-notes.js) and
// a `data-stat="strength"`-style attribute on the .full-rank-list itself.

document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('.full-rank-list[data-stat]');
  if (!list || typeof CLASS_STAT_NOTES === 'undefined') return;

  const statKey = list.dataset.stat;
  const notes = CLASS_STAT_NOTES[statKey];
  if (!notes) return;

  const statLabel = statKey.toUpperCase();

  // build the dialog once, reused for every row
  const dialog = document.createElement('dialog');
  dialog.className = 'rank-modal';
  dialog.innerHTML =
    '<div class="rank-modal-inner">' +
      '<button type="button" class="rank-modal-close" aria-label="Close">✕</button>' +
      '<div class="rank-modal-header">' +
        '<img class="rank-modal-thumb" alt="">' +
        '<div>' +
          '<div class="rank-modal-stat"></div>' +
          '<div class="rank-modal-name"></div>' +
          '<div class="rank-modal-value"></div>' +
        '</div>' +
      '</div>' +
      '<p class="rank-modal-body"></p>' +
      '<a class="rank-modal-link"></a>' +
    '</div>';
  document.body.appendChild(dialog);

  const thumbEl = dialog.querySelector('.rank-modal-thumb');
  const statEl  = dialog.querySelector('.rank-modal-stat');
  const nameEl  = dialog.querySelector('.rank-modal-name');
  const valueEl = dialog.querySelector('.rank-modal-value');
  const bodyEl  = dialog.querySelector('.rank-modal-body');
  const linkEl  = dialog.querySelector('.rank-modal-link');
  const closeBtn = dialog.querySelector('.rank-modal-close');

  closeBtn.addEventListener('click', () => dialog.close());
  // clicking the backdrop (the <dialog> element itself, outside the inner card) closes it
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  [...list.querySelectorAll('.rank-row')].forEach((row) => {
    const nameNode = row.querySelector('.rank-name');
    const className = nameNode ? nameNode.textContent.trim() : '';
    const note = className && notes[className];
    if (!note) return; // no write-up for this class — leave the row inert

    row.classList.add('is-clickable');
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-haspopup', 'dialog');

    const open = () => {
      const rank = row.querySelector('.rank-num')?.textContent.trim() || '';
      const value = row.querySelector('.rank-value')?.textContent.trim() || '';
      const thumbSrc = row.querySelector('.rank-thumb')?.getAttribute('src') || '';

      thumbEl.src = thumbSrc;
      thumbEl.alt = className;
      statEl.textContent = statLabel;
      nameEl.textContent = className;
      valueEl.textContent = 'Base ' + value + ' · Rank #' + rank;
      bodyEl.textContent = note;
      linkEl.href = className.toLowerCase() + '.html';
      linkEl.textContent = 'View ' + className + '’s full build →';

      dialog.showModal();
    };

    row.addEventListener('click', open);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
});
