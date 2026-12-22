/* sistem-php.html: kad + penonton. Pautan terus: sistem-php.html#ruai membuka pratonton Ruai. */
(function () {
  var S = window.SISTEM_PHP, $ = function (i) { return document.getElementById(i); }, d = $('sp-d'), kini, GH = 'https://github.com/CW-Fyp/katalog-efek-html/blob/main/';
  [].forEach.call(document.querySelectorAll('.sp-g'), function (g) {
    var j = g.getAttribute('data-j');
    g.innerHTML = S.filter(function (s) { return s.jenis === j; }).map(function (s) {
      return '<article class="sp-k" data-k="' + s.k + '"><button type="button" data-a="tonton" aria-label="Tonton ' + s.nama + '"><img src="' + s.thumb + '" alt="" loading="lazy" width="640" height="400"></button><div class="sp-t"><span><span class="sp-j ' + j + '">' + (j === 'kit' ? '🧰 Kit PHP' : '🐘 Sistem PHP penuh') + '</span></span><h3>' + s.ikon + ' ' + s.nama + '</h3><p>' + s.info + '</p><small>PHP 8.2 · Data: ' + s.db + ' · ' + s.n + ' halaman pratonton</small>' +
        '<div class="sp-b"><button type="button" data-a="tonton">▶ Tonton</button><a href="' + s.zip + '" download>⬇ ZIP</a><a href="' + GH + s.panduan + '" target="_blank" rel="noopener">Panduan</a>' + (s.templat && s.k !== 'gerak' ? '<a href="templates/' + s.templat + '.html" target="_blank" rel="noopener">Demo HTML</a>' : '') + '</div></div></article>';
    }).join('');
  });
  function papar(awam) { var u = awam ? kini.awam : kini.mula; $('sp-i').src = u; $('sp-o').href = u; $('sp-s').setAttribute('aria-pressed', String(!awam)); $('sp-a').setAttribute('aria-pressed', String(awam)); }
  function buka(k) {
    kini = S.filter(function (s) { return s.k === k; })[0]; if (!kini) return;
    $('sp-n').textContent = kini.ikon + ' ' + kini.nama; $('sp-z').href = kini.zip; $('sp-a').hidden = $('sp-s').hidden = !kini.awam; papar(kini.laman);   // laman web dibuka pada halaman awam dahulu, sistem pada papan pemuka
   
    if (!d.open) d.showModal(); history.replaceState(null, '', '#' + k);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-a=tonton]'); if (b) buka(b.closest('.sp-k').getAttribute('data-k')); });
  $('sp-s').onclick = function () { papar(false); }; $('sp-a').onclick = function () { papar(true); }; $('sp-x').onclick = function () { d.close(); };
  $('sp-l').onclick = function () { var t = document.querySelector('.sp-f').classList.toggle('tel'); this.setAttribute('aria-pressed', String(t)); };
  d.addEventListener('close', function () { if (d.open) return;   // sudah dibuka semula
    $('sp-i').src = 'about:blank'; history.replaceState(null, '', location.pathname + location.search); });
  addEventListener('hashchange', function () { buka(location.hash.slice(1)); }); buka(location.hash.slice(1));
})();
