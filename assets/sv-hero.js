/* Sila dienstpagina-hero: taalwissel voor losse teksten en een rustige scroll-parallax (alleen transform). */
(function () {
  function tr() {
    var en = document.documentElement.lang === 'en';
    document.querySelectorAll('[data-nl][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute(en ? 'data-en' : 'data-nl');
    });
  }
  tr();
  new MutationObserver(tr).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layers = [].slice.call(document.querySelectorAll('.sv-art .par'));
  if (reduced || !layers.length) return;
  var ticking = false;
  function update() {
    var y = Math.min(window.scrollY, 700);
    layers.forEach(function (el) {
      var f = parseFloat(el.getAttribute('data-par')) || 0;
      el.style.setProperty('--sv-p', (-y * f).toFixed(1) + 'px');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
})();
