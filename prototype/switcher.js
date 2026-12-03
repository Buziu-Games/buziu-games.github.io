// PROTOTYPE: the floating variant bar. Never on buziu.games (or its github.io host); ?shot hides it.
(function () {
  var V = [['0', 'Сейчас'], ['A', 'Витрина игры'], ['B', 'Бенто: студия'], ['C', 'Тетрадь на столе'], ['D', 'Ночь: крупный шрифт'], ['E', 'Студия → витрина игры']];
  var html = document.documentElement, params = new URLSearchParams(location.search);
  var live = /(^|\.)buziu\.games$|^buziu-games\.github\.io$/.test(location.hostname);
  if (live || params.has('shot')) return;
  var i = Math.max(0, V.findIndex(function (v) { return v[0] === html.dataset.v; }));
  var bar = document.createElement('nav'); bar.id = 'proto-switcher';
  bar.innerHTML = '<button type="button" aria-label="Previous variant">←</button><span></span><button type="button" aria-label="Next variant">→</button>';
  var label = bar.querySelector('span');
  function render() { label.textContent = V[i][0] + ' · ' + V[i][1] + '  (' + (i + 1) + '/' + V.length + ')'; }
  function go(d) {
    i = (i + d + V.length) % V.length; html.dataset.v = V[i][0];
    params.set('variant', V[i][0]); try { history.replaceState(null, '', '?' + params.toString()); } catch (e) {}
    render(); window.scrollTo(0, 0); document.dispatchEvent(new CustomEvent('variant', { detail: V[i][0] }));
  }
  bar.firstChild.addEventListener('click', function () { go(-1); });
  bar.lastChild.addEventListener('click', function () { go(1); });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1);
  });
  render(); document.body.appendChild(bar);
})();
