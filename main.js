(function () {
  'use strict';

  /* ---------- mobile menu (instant toggle, no transition) ---------- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- accordion ---------- */
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('.acc-item').querySelector('.acc-panel');
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* ---------- lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
  var lbCap = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  var current = -1;
  function showLb(i) {
    current = (i + items.length) % items.length;
    var it = items[current];
    lbImg.src = it.getAttribute('data-full');
    lbImg.alt = it.getAttribute('data-alt') || '';
    lbCap.textContent = it.getAttribute('data-alt') || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  }
  function hideLb() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
  }
  if (lightbox) {
    items.forEach(function (it, i) {
      it.addEventListener('click', function () { showLb(i); });
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', hideLb);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { showLb(current - 1); });
    lightbox.querySelector('.lightbox-next').addEventListener('click', function () { showLb(current + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) hideLb(); });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') hideLb();
      if (e.key === 'ArrowLeft') showLb(current - 1);
      if (e.key === 'ArrowRight') showLb(current + 1);
    });
  }

  /* ---------- WhatsApp enquiry form ---------- */
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('eq-name').value.trim();
      var dates = document.getElementById('eq-dates').value.trim();
      var guests = document.getElementById('eq-guests').value.trim();
      var msg = document.getElementById('eq-msg').value.trim();
      var text = 'Assalam-o-Alaikum, I am ' + name + '. I would like to enquire about a room at Gateway Hotel & Restaurant, Naran for ' + dates + ' for ' + guests + '.' + (msg ? ' ' + msg : '') + ' Could you please confirm availability and the rate? Thank you.';
      window.open('https://wa.me/923470959282?text=' + encodeURIComponent(text), '_blank');
    });
  }

  /* ---------- active nav link while scrolling ---------- */
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (a) {
    var el = document.querySelector(a.getAttribute('href'));
    if (el) sections.push({ link: a, el: el });
  });
  if ('IntersectionObserver' in window && sections.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.classList.toggle('active', s.el === en.target);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { obs.observe(s.el); });
  }

  /* ---------- reveal on scroll (transform only; content never hidden) ---------- */
  var revealEls = document.querySelectorAll('.section, .valley-band, .final-cta, .trust');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var robs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); robs.unobserve(en.target); }
      });
    }, { threshold: 0.05 });
    revealEls.forEach(function (el) { robs.observe(el); });
  }
})();
