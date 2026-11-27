/* Accordion. Without JavaScript every answer stays visible. */
(() => {
  'use strict';
  const buttons = document.querySelectorAll('.faq__q');
  const set = (button, open) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
  };
  buttons.forEach((button) => {
    set(button, false);
    button.addEventListener('click', () => set(button, button.getAttribute('aria-expanded') !== 'true'));
  });
})();
