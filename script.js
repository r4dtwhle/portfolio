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

// Pill filter for the portfolio grid.
(function () {
  var pills = Array.prototype.slice.call(document.querySelectorAll('.pill'));
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
      pill.setAttribute('aria-pressed', 'true');
      var f = pill.getAttribute('data-filter');
      works.forEach(function (w) {
        w.hidden = !(f === 'all' || w.getAttribute('data-cat') === f);
      });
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
