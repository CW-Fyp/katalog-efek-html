/* Laman utama: papan 15 petak, carian terus, "Lagi", laman penuh, bar ibu jari. Tanpa JS, setiap petak kekal pautan biasa. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const papan = $('#papan'), Q = $$('.q', papan), bidak = $('.bidak', papan), GO = $$('[data-go]');
  let kad = null, sini = 0;
  try { sini = Math.min(14, Math.max(0, +localStorage.getItem('utama-petak') || 0)); } catch (e) { }
  const letak = i => {
    sini = i; Q.forEach((q, j) => q.classList.toggle('sini', j === i));
    if (bidak.parentNode !== Q[i]) Q[i].append(bidak);
    GO.forEach(b => b.textContent = i ? 'Sambung petak ' + (i + 1) : 'Mula di petak 1');
  };
  const tutup = fokus => { if (!kad) return; kad.remove(); kad = null; papan.classList.remove('buka'); if (fokus) Q[sini].focus({ preventScroll: true }); };
  const buka = i => {
    tutup(); letak(i); try { localStorage.setItem('utama-petak', i); } catch (e) { }
    const q = Q[i]; kad = document.createElement('section'); kad.className = 'kd'; kad.style.cssText = q.dataset.k; kad.setAttribute('aria-label', 'Petak ' + (i + 1));
    kad.innerHTML = `<span class="no">Petak ${i + 1}</span><h2></h2><p></p><a class="pg"></a><button type="button" class="tp">Tutup</button>`;
    $('h2', kad).textContent = $('span', q).textContent; $('p', kad).textContent = q.dataset.d;
    const a = $('.pg', kad); a.textContent = q.dataset.b; a.href = q.getAttribute('href');
    const b = bidak.cloneNode(true); $('path', b).setAttribute('fill', 'var(--jT)'); $$('circle', b).forEach(c => c.setAttribute('fill', '#fff')); $('path:last-child', b).setAttribute('stroke', '#fff'); kad.append(b);
    papan.append(kad); papan.classList.add('buka'); a.focus({ preventScroll: true });
    const k = kad.getBoundingClientRect(), bawah = innerWidth > 900 ? innerHeight : innerHeight - 100;
    if (k.top < 70 || k.bottom > bawah) kad.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  Q.forEach((q, i) => q.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); buka(i); }));
  GO.forEach(b => b.addEventListener('click', () => buka(sini)));
  $$('[data-petak]').forEach(b => b.addEventListener('click', () => buka(b.dataset.petak - 1)));
  papan.addEventListener('click', e => { if (e.target.closest('.tp')) tutup(true); });
  letak(sini);

  /* Carian: enjin sama dengan js/search.js, dimuat bila kotak disentuh */
  const inp = $('#cari'), hs = $('#hasil'), esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
  let sedia = null;
  const muat = () => sedia = sedia || new Promise((ok, no) => { if (window.cariHalaman) return ok(); const s = document.createElement('script'); s.src = 'js/search.js' + (window.VF || ''); s.onload = ok; s.onerror = () => { sedia = null; no(); }; document.body.append(s); }).then(() => window.cariHalaman(''));
  const cari = () => {
    const q = inp.value.trim(); hs.hidden = !q; if (!q) return;
    if (!hs.firstChild) hs.innerHTML = '<p>Mencari…</p>';
    muat().then(() => window.cariHalaman(q)).then(r => {
      if (q !== inp.value.trim()) return;
      hs.innerHTML = r.length ? r.slice(0, 5).map(x => `<a href="${esc(x.url)}"><b>${esc(x.t)}</b><span>${esc(x.pt)}</span></a>`).join('') + (r.length > 5 ? '<button type="button">Lihat lagi hasil</button>' : '') : '<p>Tiada yang padan. Cuba perkataan lain, contohnya butang atau kedai.</p>';
    }).catch(() => { hs.innerHTML = '<p>Carian tak dapat dimuat. Semak internet dan cuba lagi.</p>'; });
  };
  inp.addEventListener('focus', () => muat().catch(() => { })); inp.addEventListener('input', cari);
  inp.addEventListener('focus', () => { if (inp.value.trim()) hs.hidden = false; });
  inp.addEventListener('keydown', e => { const a = $('a', hs); if (e.key === 'Enter' && a && !hs.hidden) a.click(); });
  hs.addEventListener('click', e => { if (e.target.closest('button')) { hs.hidden = true; window.openSearch(inp.value.trim()); } });

  /* Salin: ikon jadi ✓, denyut sekali */
  const sl = $('.sl'); let tm;
  sl.addEventListener('click', () => {
    const t = $('span', sl), siap = ok => { t.textContent = ok ? 'Disalin' : 'Tak dapat salin. Cuba lagi.'; sl.classList.toggle('ok', ok); clearTimeout(tm); tm = setTimeout(() => { sl.classList.remove('ok'); t.textContent = 'Salin kod butang ini'; }, 1800); };
    (navigator.clipboard ? navigator.clipboard.writeText(sl.dataset.salin) : Promise.reject()).then(() => siap(true), () => {
      const a = document.createElement('textarea'); a.value = sl.dataset.salin; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } a.remove(); siap(ok);
    });
  });

  /* Lagi: tapis kumpulan */
  $$('[data-ht]').forEach(b => b.addEventListener('click', () => {
    $$('[data-ht]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    $$('.kum').forEach(k => k.hidden = b.dataset.ht !== 'all' && k.dataset.jenis !== b.dataset.ht);
  }));
  const sm = $('#spotMore'), lpg = $('#lpg');
  sm.addEventListener('click', () => { const on = lpg.classList.toggle('all'); sm.textContent = on ? 'Tunjuk kurang' : 'Tunjuk 12 lagi'; sm.setAttribute('aria-expanded', on); });

  /* Bar ibu jari: "Menu" membuka bar enam butang */
  const mnu = $('#mnu'), H = document.documentElement, menu = on => { H.classList.toggle('menu-on', on); mnu.setAttribute('aria-expanded', on); if (on) { const n = $('.bnav'); n.classList.remove('hide'); $('.bi', n).focus({ preventScroll: true }); } };
  mnu.addEventListener('click', () => menu(true));
  document.addEventListener('click', e => { if (!e.target.closest('.cr')) hs.hidden = true; if (!e.target.closest('.bnav,.bsheet,#mnu')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { tutup(true); hs.hidden = true; menu(false); } });
})();
