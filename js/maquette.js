// Comportements de la maquette uniquement (Google Sites les fournit nativement)
(function () {
  // Menu mobile (Google Sites affiche un menu « hamburger » sur téléphone)
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Bouton pour afficher les étiquettes des blocs Google Sites
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'blocks-toggle';
  var key = 'csl-show-blocks';
  function render(on) {
    document.body.classList.toggle('show-blocks', on);
    btn.textContent = on ? 'Masquer les blocs Google Sites' : 'Afficher les blocs Google Sites';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  var initial = false;
  try { initial = localStorage.getItem(key) === '1'; } catch (e) {}
  render(initial);
  btn.addEventListener('click', function () {
    var on = !document.body.classList.contains('show-blocks');
    render(on);
    try { localStorage.setItem(key, on ? '1' : '0'); } catch (e) {}
  });
  document.body.appendChild(btn);
})();
