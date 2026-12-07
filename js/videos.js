/* Videos: el loop del pan se pausa si la persona pidió menos movimiento o si no está a la vista;
   al reproducir un video con sonido, se pausan los otros. */
(function () {
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.video-loop').forEach(function (v) {
    if (reducir) { v.removeAttribute('autoplay'); v.pause(); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); });
      }, { threshold: 0.2 }).observe(v);
    }
  });
  var cards = document.querySelectorAll('.video-card video');
  cards.forEach(function (v) {
    v.addEventListener('play', function () {
      cards.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });
})();
