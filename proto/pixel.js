// PROTOTYPE: the game's pixel pictures (art/pictures/<id>.json in the game repo) as glossy tiles that color in,
// one color at a time, like a level does. Click a picture to color it again.
(function () {
  var PICS = {
    airballoon: { palette: ['#e53e3e', '#f8cf1f', '#3b7dd8', '#374151', '#8b5a2b'], rows: [
      '..223322..', '1122332211', '1122332211', '1122332211', '1122332211', '.22233222.',
      '..223322..', '...4..4...', '...4..4...', '...5555...', '...5555...'] },
    catface: { palette: ['#f2872e', '#e2bfa2', '#f27eb5', '#374151'], rows: [
      '1........1', '111....111', '1331..1331', '1111111111', '1144114411',
      '1111111111', '1122332211', '1122222211', '.11111111.', '..111111..'] }
  };
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return 'rgb(' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t); }).join(',') + ')'; }
  function lum(h) { var c = rgb(h); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }
  function shades(b) {
    var c = rgb(b), yellow = c[0] > 200 && c[1] > 150 && c[2] < 120;
    return { base: b, light: mix(b, '#ffffff', 0.2),
      dark: yellow ? mix(b, '#e0951a', 0.68) : lum(b) > 0.8 ? mix(b, '#d29a52', 0.68) : mix(b, '#000000', 0.25),
      pale: mix(b, '#ffffff', lum(b) > 0.6 ? 0.55 : 0.65) };
  }
  function build(el) {
    var pic = PICS[el.dataset.pic], cells = [];
    el.style.gridTemplateColumns = 'repeat(' + pic.rows[0].length + ', var(--cell))';
    pic.rows.forEach(function (row, y) {
      row.split('').forEach(function (ch, x) {
        var i = document.createElement('i');
        if (ch !== '.') {
          var s = shades(pic.palette[+ch - 1]); i.className = 'cell';
          for (var k in s) i.style.setProperty('--' + k, s[k]);
          cells.push({ el: i, c: +ch, y: y, x: x });
        }
        el.appendChild(i);
      });
    });
    cells.sort(function (a, b) { return a.c - b.c || b.y - a.y || a.x - b.x; });
    el._cells = cells; el._timers = [];
    el.addEventListener('click', function () { play(el); });
  }
  function play(el) {
    el._timers.forEach(clearTimeout); el._timers = [];
    el._cells.forEach(function (c) { c.el.classList.remove('on', 'pop'); });
    var t = 400, last = 0;
    el._cells.forEach(function (c) {
      if (last && c.c !== last) t += 260;
      last = c.c; t += 42;
      el._timers.push(setTimeout(function () {
        c.el.classList.add('on', 'pop');
        setTimeout(function () { c.el.classList.remove('pop'); }, 140);
      }, t));
    });
  }
  var all = Array.prototype.slice.call(document.querySelectorAll('[data-pic]'));
  all.forEach(build);
  function playVisible() { all.forEach(function (el) { if (el.offsetParent !== null) play(el); }); }
  document.addEventListener('variant', playVisible);
  playVisible();
})();
