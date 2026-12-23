/* Carian percuma dalam laman (tanpa pelayan): baca js/search-index.json */
(function () {
  let idx = null, box, inp, rs, sel = 0, list = [];
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function build() {
    box = document.createElement('div'); box.className = 'srch'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Carian');
    box.innerHTML = '<div class="bx"><input type="search" placeholder="Cari: python, padding, hamburger, navbar..." aria-label="Cari" autocomplete="off"><div class="rs"></div><div class="ft">↑↓ pilih · Enter buka · Esc tutup · percuma, berjalan dalam pelayar</div></div>';
    document.body.appendChild(box); inp = box.querySelector('input'); rs = box.querySelector('.rs');
    box.addEventListener('click', e => { if (e.target === box) close(); });
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { sel = Math.min(list.length - 1, sel + 1); paint(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
      else if (e.key === 'Enter' && list[sel]) location.href = list[sel].url;
    });
  }
  function close() { box.classList.remove('on'); document.body.style.overflow = ''; }
  function run() {
    const q = norm(inp.value.trim()); if (!q || !idx) { list = []; rs.innerHTML = q ? '' : '<div class="ft">Taip untuk mencari dalam semua halaman dan templat.</div>'; return; }
    const ws = q.split(/\s+/).filter(Boolean); list = padan(ws).slice(0, 14); sel = 0; paint(ws);
  }
  let bhs = '';
  const muat = () => { const b = document.documentElement.lang === 'en' ? '-en' : ''; return idx && bhs === b ? Promise.resolve(idx) : fetch('js/search-index' + b + '.json' + (window.VF || '')).then(r => r.json()).then(d => { bhs = b; return idx = d; }); };
  function padan(ws) {
    const res = [];
    idx.forEach(pg => pg.s.forEach(s => {
      const h = norm(s.h), x = norm(s.x), pt = norm(pg.pt); let sc = 0, all = true;
      ws.forEach(w => { let k = 0; if (h.includes(w)) k += 6 + (h.startsWith(w) ? 3 : 0); if (pt.includes(w)) k += 2; if (x.includes(w)) k += 1; if (!k) all = false; sc += k; });
      if (all && sc) res.push({ sc, t: s.h, x: s.x, pt: pg.pt, url: s.u || (pg.p + (s.id ? '#' + s.id : '')) });
    }));
    return res.sort((a, b) => b.sc - a.sc);
  }
  function hl(t, ws) { let o = esc(t); ws.forEach(w => { if (w.length > 1) o = o.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return o; }
  function paint(ws) {
    ws = ws || norm(inp.value.trim()).split(/\s+/);
    rs.innerHTML = list.length ? list.map((r, i) => `<a href="${r.url}" class="${i === sel ? 'sel' : ''}"><small>${esc(r.pt)}</small><b>${hl(r.t, ws)}</b><span>${hl(r.x.slice(0, 120), ws)}</span></a>`).join('') : '<div class="ft">Tiada hasil. Cuba perkataan lain (cth: padding, python, api).</div>';
  }
  /* dipakai kotak carian laman utama: janji senarai hasil */
  window.cariHalaman = q => muat().then(() => { const ws = norm(q.trim()).split(/\s+/).filter(Boolean); return ws.length ? padan(ws) : []; });
  window.openSearch = function (q) {
    if (!box) build();
    box.classList.add('on'); document.body.style.overflow = 'hidden'; inp.value = typeof q === 'string' ? q : ''; rs.innerHTML = '<div class="ft">Memuatkan…</div>'; inp.focus();
    muat().then(run).catch(() => { rs.innerHTML = '<div class="ft">Gagal memuat indeks carian.</div>'; });
  };
  if (window.__openSearchPending) { window.__openSearchPending = false; window.openSearch(); }
})();
