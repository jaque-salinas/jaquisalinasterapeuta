/* Jaqui Salinas Terapeuta — aparición suave y cálida al hacer scroll (reveal) */
(function () {
  'use strict';
  var SELECTOR = '.hero-content, .about-inner, .section-title, .section-subtitle, .service-card, .quote-item, .sidebar-card';
  var targets = document.querySelectorAll(SELECTOR);
  if (!targets.length) return;
  if (!('IntersectionObserver' in window)) return; /* sin soporte, todo queda visible */
  /* Escalona ligeramente las tarjetas y las citas para una aparición cálida */
  document.querySelectorAll('.service-card').forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
  });
  document.querySelectorAll('.quote-item').forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 50 + 'ms';
  });
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
        /* Tras aparecer, retira .reveal y el retardo: el hover vuelve a su
           transición propia (0.25s) y no se siente lento */
        setTimeout(function () {
          entry.target.classList.remove('reveal');
          entry.target.style.transitionDelay = '';
        }, 800);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
