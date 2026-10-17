/* Monochrome Portfolio — interactions (vanilla JS, no dependencies) */

// Nav turns solid once the hero is behind it.
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var onScroll = function () {
    if (window.scrollY > window.innerHeight * 0.6) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mobile menu — full-screen overlay toggled from the nav.
(function () {
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');
  if (!nav || !toggle || !menu) return;
  var root = document.documentElement;
  function isOpen() { return nav.classList.contains('menu-open'); }
  function setOpen(open) {
    nav.classList.toggle('menu-open', open);
    root.classList.toggle('menu-lock', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setOpen(!isOpen()); });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  var wide = window.matchMedia('(min-width: 901px)');
  var onWide = function (e) { if (e.matches) setOpen(false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide);
  else if (wide.addListener) wide.addListener(onWide);
})();

// Asset slots — swap placeholder frames for the images listed in assets/config.js.
(function () {
  var assets = window.PORTFOLIO_ASSETS || {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-asset]'), function (frame) {
    var name = frame.getAttribute('data-asset');
    var src = assets[name];
    if (!src) return;
    var img = new Image();
    img.className = 'frame-img';
    img.alt = '';
    img.decoding = 'async';
    if (name !== 'hero') img.loading = 'lazy';
    img.onload = function () { frame.classList.add('has-img'); };
    img.onerror = function () { frame.removeChild(img); };   // keep the placeholder
    img.src = src;
    frame.appendChild(img);
  });
})();

// Pill filter for the portfolio grid — fades the whole grid out, swaps, fades back in.
(function () {
  var pills = Array.prototype.slice.call(document.querySelectorAll('.pill'));
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  var grid = document.getElementById('workGrid');
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var timer;
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
      pill.setAttribute('aria-pressed', 'true');
      var f = pill.getAttribute('data-filter');
      clearTimeout(timer);
      if (grid) grid.classList.add('is-fading');
      timer = setTimeout(function () {
        works.forEach(function (w) {
          w.hidden = !(f === 'all' || w.getAttribute('data-cat') === f);
        });
        if (grid) {
          void grid.offsetWidth;
          grid.classList.remove('is-fading');
        }
      }, reduce && reduce.matches ? 0 : 250);
    });
  });
})();

// Scroll reveal — content eases up each time it enters the viewport (replays on scroll back).
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('reveal-ready');
  var groups = [
    '.hero-inner > *', '.preview-card', '.stat', '.section-head', '.pills', '.work',
    '.capabilities-head', '.feature', '.contact .display-xl', '.contact-actions', '.footer'
  ];
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // Delay goes on only now: set earlier, it would hold the element visible as it's hidden.
      var delay = entry.target.getAttribute('data-reveal-delay');
      if (delay) entry.target.style.transitionDelay = delay;
      entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  // Re-arm only once fully off-screen, so nothing visibly blinks out at the edge.
  var reset = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) return;
      entry.target.classList.remove('is-visible');
      entry.target.classList.toggle('from-above', entry.boundingClientRect.top < 0);
      entry.target.style.transitionDelay = '';
    });
  }, { threshold: 0 });
  // Drop the stagger once revealed so later hover transitions aren't delayed.
  var settle = function (e) {
    if (e.target !== this || e.propertyName !== 'opacity') return;
    this.style.transitionDelay = '';
  };
  groups.forEach(function (sel) {
    var counts = [];
    var parents = [];
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      var p = parents.indexOf(el.parentNode);
      if (p < 0) { p = parents.push(el.parentNode) - 1; counts[p] = 0; }
      var i = counts[p]++;
      if (sel === '.work') i = i % 3;
      el.classList.add('reveal');
      if (i) el.setAttribute('data-reveal-delay', Math.min(i * 80, 240) + 'ms');
      el.addEventListener('transitionend', settle);
      io.observe(el);
      reset.observe(el);
    });
  });
})();

// Copy email — clipboard with select-text fallback.
(function () {
  var btn = document.getElementById('copyBtn');
  var email = document.getElementById('email');
  var status = document.getElementById('copyStatus');
  if (!btn || !email) return;
  var label = btn.textContent;
  var timer;
  function flash(text, message) {
    clearTimeout(timer);
    btn.textContent = text;
    if (status) status.textContent = message;
    timer = setTimeout(function () {
      btn.textContent = label;
      if (status) status.textContent = '';
    }, 1600);
  }
  function selectText() {
    var r = document.createRange();
    r.selectNodeContents(email);
    var sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(r);
    flash('Selected', 'Email address selected');
  }
  btn.addEventListener('click', function () {
    var text = email.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        flash('Copied', 'Email copied to clipboard');
      }).catch(selectText);
    } else { selectText(); }
  });
})();
