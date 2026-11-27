/* Reusable WhatsApp CTA system. The ONLY place to change the number or message. */
(() => {
  'use strict';

  const CONFIG = Object.freeze({
    // International format, digits only: no "+", spaces or leading zero (Algeria: 213 + number).
    phone: '213XXXXXXXXX',
    message: 'Bonjour, j’ai consulté la page de la formation The Art of Cake et je souhaite connaître les modalités d’inscription, le prix et la réservation.'
  });

  // The placeholder fails this test, so demo mode stays on until a well-formed number is set.
  const isValidPhone = (phone) => /^[1-9]\d{7,14}$/.test(phone);

  const messageForLanguage = (lang = document.documentElement.lang) => lang === 'ar'
    ? 'السلام عليكم، اطلعت على صفحة دورة The Art of Cake وأرغب في معرفة تفاصيل التسجيل والسعر وطريقة الحجز.'
    : 'Bonjour, j’ai consulté la page de la formation The Art of Cake et je souhaite connaître les modalités d’inscription, le prix et la réservation.';

  const buildUrl = (phone = CONFIG.phone, message = messageForLanguage()) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  // Analytics hook: works with GTM's dataLayer, or listen for "whatsapp:click".
  const track = (source, demo) => {
    const detail = { event: 'whatsapp_cta_click', source, demo };
    (window.dataLayer = window.dataLayer || []).push(detail);
    document.dispatchEvent(new CustomEvent('whatsapp:click', { detail }));
  };

  const init = () => {
    const live = isValidPhone(CONFIG.phone);
    const dialog = document.getElementById('wa-demo');
    document.getElementById('demo-msg').textContent = messageForLanguage();

    document.querySelectorAll('[data-whatsapp]').forEach((link) => {
      if (live) {
        link.href = buildUrl();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      } else {
        link.setAttribute('aria-haspopup', 'dialog');
      }
      link.addEventListener('click', (event) => {
        track(link.dataset.whatsapp, !live);
        if (!live) {
          event.preventDefault();
          dialog.showModal();
        }
      });
    });
  };

  document.addEventListener('language:changed', () => {
    const message = messageForLanguage();
    const live = isValidPhone(CONFIG.phone);
    document.getElementById('demo-msg').textContent = message;
    if (live) document.querySelectorAll('[data-whatsapp]').forEach(link => { link.href = buildUrl(CONFIG.phone, message); });
  });

  window.ArtOfCakeWhatsApp = Object.freeze({ buildUrl, isValidPhone });
  init();
})();
