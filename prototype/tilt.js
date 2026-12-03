// PROTOTYPE: variants D and E. The icon tilts after the pointer; in E a click on the game's row flies that row's icon
// (not the hero's) to the game page.
(function () {
  document.querySelectorAll('.d-art').forEach(function (art) {
    var card = art.querySelector('.d-card');
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('live');
      card.style.transform = 'rotateY(' + (x * 26) + 'deg) rotateX(' + (-y * 26) + 'deg)';
      card.style.setProperty('--sx', (50 + x * 90) + '%');
    });
    art.addEventListener('pointerleave', function () { card.classList.remove('live'); card.style.transform = ''; });
  });
  var hero = document.querySelector('.e-hero-icon');
  document.querySelectorAll('.e-game').forEach(function (row) {
    row.addEventListener('click', function () {
      hero.style.viewTransitionName = 'none';
      row.querySelector('img').style.viewTransitionName = 'pp-icon';
    });
  });
  window.addEventListener('pageshow', function () {
    if (!hero) return;
    hero.style.viewTransitionName = '';
    document.querySelectorAll('.e-game img').forEach(function (i) { i.style.viewTransitionName = ''; });
  });
})();
