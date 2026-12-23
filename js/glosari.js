/* Butang "?" istilah untuk halaman Belajar. Sumber: js/glosari-data.js */
(function () {
  'use strict';
  var G = window.GLOSARI || [];
  if (!G.length || window.__gq) return; window.__gq = 1;
  var SKIP = 'pre,code,a,button,script,style,textarea,select,input,h1,h2,h3,h4,h5,h6,.cd,.dm,.sitenav,.bnav,.bsheet,.gq,.gqp,.gqw,.mascot,.kbar,.mc,svg,.chips,.demo,.out,.rc-h,summary,label,option,.toon,[aria-hidden="true"],.gqt';
  var off = false; try { off = localStorage.getItem('gq-off') === '1'; } catch (e) { }
  document.documentElement.classList.toggle('gq-hide', off);
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); };
  var rx, bina = function () { var tr = document.documentElement.lang === 'en' && window.I18N && I18N.tr; rx = G.map(function (t) {
    var n = tr && tr(t.n), A = n ? t.a.concat(n.replace(/\s*\(.*$/, '')) : t.a;
    return A.map(function (a) {
      var core = '(^|[^\\p{L}\\p{N}_@./-])(' + esc(a) + ')(?![\\p{L}\\p{N}_])';
      return new RegExp(core, a.length <= 3 || /^[A-Z0-9][A-Za-z0-9.]*$/.test(a) && a === a.toUpperCase() ? 'u' : 'iu');
    });
  }); };
  var tandaan = [], done = {}, total = 0, MAXP = 3, MAXT = 40;
  /* i18n.js: buka() pulangkan nod teks asal sebelum terjemah, tanda() pasang semula butang "?" mengikut bahasa semasa */
  window.GQ = {
    buka: function () { hide(); tandaan.forEach(function (t) { var a = t.p[0]; if (a.parentNode) a.parentNode.insertBefore(t.n, a); t.p.forEach(function (x) { x.remove(); }); }); tandaan = []; done = {}; total = 0; },
    tanda: function () { if (sedia) scan(document.body); }
  };
  var sedia = false;
  function scan(root) {
    bina();
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.trim().length < 4) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement; if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n; while ((n = w.nextNode())) nodes.push(n);
    var perBlock = new Map();
    nodes.forEach(function (node) {
      if (total >= MAXT) return;
      var blk = node.parentElement.closest('p,li,td,dd,div') || node.parentElement;
      var used = perBlock.get(blk) || 0; if (used >= MAXP) return;
      var txt = node.nodeValue, hits = [];
      for (var i = 0; i < G.length; i++) {
        if (done[i]) continue;
        for (var j = 0; j < rx[i].length; j++) {
          var m = rx[i][j].exec(txt);
          if (m) { var s = m.index + m[1].length; hits.push({ i: i, s: s, e: s + m[2].length }); break; }
        }
      }
      if (!hits.length) return;
      hits.sort(function (a, b) { return a.s - b.s; });
      var pick = [], last = -1;
      hits.forEach(function (h) { if (h.s >= last && used + pick.length < MAXP && total + pick.length < MAXT) { pick.push(h); last = h.e; } });
      if (!pick.length) return;
      var f = document.createDocumentFragment(), pos = 0;
      pick.forEach(function (h) {
        done[h.i] = 1; total++;
        f.appendChild(document.createTextNode(txt.slice(pos, h.s)));
        var sp = document.createElement('span'); sp.className = 'gqw'; sp.textContent = txt.slice(h.s, h.e); f.appendChild(sp);
        var b = document.createElement('button'); b.type = 'button'; b.className = 'gq'; b.textContent = '?'; b.dataset.i = h.i;
        b.setAttribute('aria-label', 'Apa maksud ' + G[h.i].n + '?'); f.appendChild(b);
        pos = h.e;
      });
      f.appendChild(document.createTextNode(txt.slice(pos)));
      tandaan.push({ n: node, p: [].slice.call(f.childNodes) });
      node.parentNode.replaceChild(f, node); perBlock.set(blk, used + pick.length);
    });
  }
  var pop = document.createElement('div'); pop.className = 'gqp'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Maksud istilah'); pop.hidden = true;
  pop.innerHTML = '<div class="gqh"><b></b><button type="button" class="gqx" aria-label="Tutup">✕</button></div><p class="gqm"></p><p class="gqc"></p><div class="gqf"><a href="kamus.html">Kamus penuh →</a></div>';
  var cur = null;
  function show(btn) {
    var t = G[+btn.dataset.i]; cur = btn;
    pop.querySelector('b').textContent = t.n + (t.a.length > 1 ? '  (' + t.a.slice(1, 3).join(', ') + ')' : '');
    pop.querySelector('.gqm').textContent = t.m;
    pop.querySelector('.gqc').innerHTML = '<span>Bayangkan:</span> ';
    pop.querySelector('.gqc').appendChild(document.createTextNode(t.c));
    pop.querySelector('.gqf a').href = 'kamus.html#g-' + t.s;
    pop.hidden = false; document.querySelectorAll('.gq.on,.gqc2.on').forEach(function (x) { x.classList.remove('on'); }); btn.classList.add('on');
    place();
  }
  function place() {
    if (!cur) return;
    if (innerWidth <= 900) { pop.style.left = pop.style.top = ''; pop.classList.add('sheet'); return; }
    pop.classList.remove('sheet');
    var r = cur.getBoundingClientRect(), pw = Math.min(340, innerWidth - 20);
    pop.style.width = pw + 'px';
    var left = Math.max(10, Math.min(r.left + scrollX - pw / 2 + 10, scrollX + innerWidth - pw - 10));
    var top = r.bottom + scrollY + 8; pop.style.left = left + 'px'; pop.style.top = top + 'px';
    var ph = pop.offsetHeight; if (r.bottom + ph + 12 > innerHeight && r.top > ph + 12) pop.style.top = (r.top + scrollY - ph - 8) + 'px';
  }
  function hide() { pop.hidden = true; if (cur) { cur.classList.remove('on'); } cur = null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.gq,.gqc2');
    if (b) { e.preventDefault(); if (cur === b && !pop.hidden) hide(); else show(b); return; }
    if (e.target.closest('.gqx')) { var c = cur; hide(); if (c) c.focus(); return; }
    if (!pop.hidden && !e.target.closest('.gqp')) hide();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { var c = cur; hide(); if (c) c.focus(); } });
  addEventListener('resize', place);
  function init() {
    document.body.appendChild(pop);
    var root = document.body; sedia = true;
    scan(root);
    var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'gqt'; tg.setAttribute('aria-pressed', off ? 'false' : 'true');
    var lbl = function () { tg.innerHTML = '<span class="gq">?</span> Butang istilah: <b>' + (document.documentElement.classList.contains('gq-hide') ? 'Mati' : 'Hidup') + '</b>'; };
    lbl();
    tg.onclick = function () { var h = document.documentElement.classList.toggle('gq-hide'); tg.setAttribute('aria-pressed', h ? 'false' : 'true'); hide(); lbl(); try { localStorage.setItem('gq-off', h ? '1' : '0'); } catch (e) { } };
    var keys = Object.keys(done);
    if (keys.length >= 3) {
      var sec = document.createElement('section'); sec.className = 'gqs'; sec.innerHTML = '<h3>Istilah dalam halaman ini</h3><p>Tekan mana-mana istilah untuk lihat maksudnya.</p>';
      var wrap = document.createElement('div'); wrap.className = 'gqs-l';
      keys.map(Number).sort(function (a, b) { return G[a].n.localeCompare(G[b].n); }).forEach(function (i) {
        var c = document.createElement('button'); c.type = 'button'; c.className = 'gqc2'; c.textContent = G[i].n; c.dataset.i = i; wrap.appendChild(c);
      });
      sec.appendChild(wrap);
      var ws = document.querySelectorAll('.wrap'); (ws.length ? ws[ws.length - 1] : document.body).appendChild(sec);
    }
    var host = document.querySelector('.pg-head') || root.firstElementChild;
    if (host && total) host.appendChild(tg);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
