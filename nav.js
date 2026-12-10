// Shared site behaviour: mobile menu toggle, current-page highlight, footer year.
(function () {
  var btn = document.querySelector('.menu');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  document.querySelectorAll('#site-nav a').forEach(function (a) {
    if (a.getAttribute('href').replace(/\.html$/, '') === page) a.setAttribute('aria-current', 'page');
  });
  document.querySelectorAll('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
