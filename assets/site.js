(function () {
  // FAQ: on devices with a mouse, hover opens an answer and leaving closes it.
  // A click pins it open. Touch and keyboard keep the normal tap or Enter behaviour.
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.faq details').forEach(function (d) {
      var pinned = false;
      d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') d.open = true; });
      d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !pinned) d.open = false; });
      d.querySelector('summary').addEventListener('click', function (e) {
        e.preventDefault(); pinned = !pinned; d.open = pinned;
      });
    });
  }

  // Copy the email address (falls back to a message if the browser refuses).
  var cb = document.getElementById('copyaddr'), cm = document.getElementById('copied');
  if (cb && cm) {
    cb.addEventListener('click', function () {
      var done = function (msg) { cm.textContent = msg; setTimeout(function () { cm.textContent = ''; }, 4000); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('hello@rakkoadvisory.com').then(function () { done('Copied.'); }, function () { done('Copy not available here. Select the address above.'); });
      } else { done('Copy not available here. Select the address above.'); }
    });
  }

  // Leak animation starts when it scrolls into view.
  var lk = document.getElementById('leak');
  if (lk) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { lk.classList.add('go'); io.disconnect(); } });
      }, { threshold: 0.4 });
      io.observe(lk);
    } else { lk.classList.add('go'); }
  }
})();
