// Menú móvil. Sin JavaScript el menú se muestra abierto (clase "sin-js").
(function () {
  document.body.classList.remove('sin-js');
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu');
  if (!boton || !menu) return;
  function cerrar() { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); }
  boton.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();
