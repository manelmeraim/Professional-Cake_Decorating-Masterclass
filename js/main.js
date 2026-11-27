/* Navigation, scroll states, reveal motion and course data. */
(() => {
  'use strict';
  const header = document.getElementById('header');
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  const desktop = window.matchMedia('(min-width: 1024px)');

  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    // Keep keyboard and screen-reader users inside the open menu.
    document.querySelectorAll('main, footer, .mobile-cta, .announce').forEach((el) => { el.inert = open; });
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  header.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  desktop.addEventListener('change', () => setMenu(false));
  // A menu link that opens the demo notice gets hidden with the menu: send focus back to the menu button.
  let fromMenu = false;
  nav.addEventListener('click', (e) => { fromMenu = Boolean(e.target.closest('[data-whatsapp]')); });
  document.getElementById('wa-demo').addEventListener('close', () => {
    if (!fromMenu) return;
    fromMenu = false;
    requestAnimationFrame(() => menuBtn.focus({ preventScroll: true }));
  });

  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    // Mobile bar: shown once the hero actions scroll away, hidden near other closing CTAs.
    const bar = document.getElementById('mobile-cta');
    const visible = new Set();
    let pastHero = false;
    const update = () => {
      const show = pastHero && visible.size === 0;
      bar.classList.toggle('is-visible', show);
    };
    const actions = document.querySelector('.hero__actions');
    new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    }).observe(actions);
    const hideNear = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible[en.isIntersecting ? 'add' : 'delete'](en.target));
      update();
    });
    document.querySelectorAll('.pricing__price, .final, .footer').forEach((el) => hideNear.observe(el));

    // Reveal: only elements that start below the fold are animated.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const reveal = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.remove('is-waiting');
          reveal.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px 80px 0px' });
      document.querySelectorAll('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('is-waiting'); reveal.observe(el); }
      });
    }
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  // data/course.json overrides the HTML defaults. fetch() needs http(s), so file:// keeps the defaults.
  if (location.protocol.startsWith('http')) {
    fetch('data/course.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => {
        window.artOfCakeCourseData = data;
        document.querySelectorAll('[data-course]').forEach((el) => {
          const value = data[el.dataset.course];
          if (value) el.textContent = value;
        });
        document.dispatchEvent(new CustomEvent('course:data-loaded'));
      })
      .catch(() => { /* HTML already holds complete content. */ });
  }
})();
