(function () {
  'use strict';

  var root = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Thème clair / sombre ---------- */
  var themeToggle = document.getElementById('theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'light' ? '#f5f7f9' : '#0a0f14');
    }
  }

  themeToggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    // localStorage peut être bloqué (navigation privée) : le thème reste alors valable pour la page en cours
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  if (root.getAttribute('data-theme') === 'light') {
    applyTheme('light');
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');

  function setMenu(open) {
    navMenu.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  navToggle.addEventListener('click', function () {
    setMenu(!navMenu.classList.contains('is-open'));
  });

  navMenu.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') setMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  /* ---------- Effet "terminal qui tape" ---------- */
  var typed = document.getElementById('typed');

  if (typed && !reducedMotion) {
    var text = typed.textContent;
    var index = 0;
    typed.textContent = '';

    var typeNext = function () {
      index += 1;
      typed.textContent = text.slice(0, index);
      if (index < text.length) {
        // léger aléa pour un rythme de frappe plus naturel
        setTimeout(typeNext, 45 + Math.random() * 60);
      }
    };

    setTimeout(typeNext, 500);
  }

  /* ---------- Apparition au scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- Lien actif dans la navigation ---------- */
  var navLinks = navMenu.querySelectorAll('a');
  var sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window) {
    // bande d'observation étroite au milieu de l'écran : une seule section active à la fois
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- Année du pied de page ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
