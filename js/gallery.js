/* Lightbox on native <dialog>: focus stays inside, Escape closes, focus returns to the trigger. */
(() => {
  'use strict';
  const dialog = document.getElementById('lightbox');
  const items = [...document.querySelectorAll('[data-lightbox]')];
  const img = document.getElementById('lb-img');
  const brief = document.getElementById('lb-brief');
  const caption = document.getElementById('lb-cap');
  const count = document.getElementById('lb-count');
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const source = items[index].querySelector('img');
    img.src = source.getAttribute('src');
    img.width = Number(source.getAttribute('width'));
    img.height = Number(source.getAttribute('height'));
    img.alt = source.alt;
    // Placeholder text is only present while a frame has a label; real photos simply have none.
    const label = items[index].querySelector('.photo__label');
    brief.innerHTML = label ? label.innerHTML : '';
    caption.textContent = items[index].dataset.caption;
    count.textContent = `${index + 1} / ${items.length}`;
  };

  items.forEach((button, i) => button.addEventListener('click', () => {
    opener = button;
    show(i);
    dialog.showModal();
    document.body.classList.add('no-scroll');
  }));

  dialog.addEventListener('click', (e) => {
    const action = e.target.closest('[data-lb]')?.dataset.lb;
    if (action === 'prev') show(index - 1);
    else if (action === 'next') show(index + 1);
    else if (action === 'close' || e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    opener?.focus({ preventScroll: true });
  });
})();
