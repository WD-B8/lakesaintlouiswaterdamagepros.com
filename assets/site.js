(function () {
  var b = document.getElementById('menubtn');
  var p = document.getElementById('mobilepanel');
  if (!b || !p) { return; }
  b.addEventListener('click', function () {
    var open = p.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.textContent = open ? 'Close' : 'Menu';
  });
})();
