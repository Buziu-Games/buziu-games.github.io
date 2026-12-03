// PROTOTYPE: variant D, the icon tilts after the pointer.
(function () {
  var art = document.querySelector('.d-art'), card = document.getElementById('d-tilt');
  if (!art || !card) return;
  art.addEventListener('pointermove', function (e) {
    var r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.classList.add('live');
    card.style.transform = 'rotateY(' + (x * 26) + 'deg) rotateX(' + (-y * 26) + 'deg)';
    card.style.setProperty('--sx', (50 + x * 90) + '%');
  });
  art.addEventListener('pointerleave', function () { card.classList.remove('live'); card.style.transform = ''; });
})();
