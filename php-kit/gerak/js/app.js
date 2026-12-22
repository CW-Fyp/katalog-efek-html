// Rangka aplikasi: tetapan, navigasi, bar atas, dialog, tindakan dan gelung masa.
const KEY = 'gerak.tetapan';
const UI = { hub: 'all', speed: 20, theme: 'dark', user: CONFIG.pengguna, auto: true, promise: CONFIG.janjiMinit, alerts: { lewat: true, bateri: true }, q: {}, page: 'pusat', drag: false };
const PAGES = {}, ACT = {}, INPUT = {};
let HOME = 'pusat';
const page = (id, def) => PAGES[id] = def;

function loadSettings() {
  let s = {}; try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storan disekat: guna lalai */ }
  if (['dark', 'light'].includes(s.theme)) UI.theme = s.theme;
  if ([1, 20, 60].includes(s.speed)) UI.speed = s.speed;
  if (typeof s.user === 'string' && s.user.trim()) UI.user = s.user.slice(0, 30);
  if (typeof s.auto === 'boolean') UI.auto = s.auto;
  if (s.promise >= 10 && s.promise <= 45) UI.promise = Math.round(s.promise);
  if (s.alerts) for (const k in UI.alerts) if (typeof s.alerts[k] === 'boolean') UI.alerts[k] = s.alerts[k];
}
function saveSettings() {
  Sim.S.auto = UI.auto; Sim.S.promise = UI.promise;
  const { theme, speed, user, auto, promise, alerts } = UI;
  try { localStorage.setItem(KEY, JSON.stringify({ theme, speed, user, auto, promise, alerts })); } catch (e) { /* tetapan kekal untuk sesi ini sahaja */ }
}
function setTheme(t) { UI.theme = t; document.documentElement.dataset.theme = t; $('meta[name=theme-color]').content = t === 'light' ? '#edefe8' : '#08090b'; MapView.setTheme(t); }

// ---- rangka ----
const alerts = () => Sim.S.notifs.filter(n => UI.alerts[n.kind] !== false);
const badges = { pesanan: () => Sim.inHub(Sim.S.orders, UI.hub).length, bayaran: () => Sim.S.payouts.filter(p => p.status === 'menunggu').length };
function renderShell() {
  const link = id => { const p = PAGES[id], n = badges[id]?.(); return `<a href="#/${id}" data-k="${id}" class="${id === UI.page ? 'on' : ''}" ${id === UI.page ? 'aria-current="page"' : ''} aria-label="${p.title}${n ? `, ${n}` : ''}" data-tip="${p.title}">${ico(id)}<span>${p.short || p.title}</span>${n ? `<b>${n}</b>` : ''}</a>`; };
  const ids = Object.keys(PAGES), main = ids.filter(i => i !== 'tetapan');
  morph($('#rail'), `<a class="logo" href="#/pusat" aria-label="${esc(CONFIG.jenama)}, ke Pusat Kawalan">${LOGO}</a><nav aria-label="Menu utama">${main.map(link).join('')}</nav><div class="rail-b"><button data-act="theme" data-tip="${UI.theme === 'dark' ? 'Tema terang' : 'Tema gelap'}" aria-label="Tukar tema">${ico(UI.theme === 'dark' ? 'sun' : 'moon')}</button>${link('tetapan')}</div>`);
  const tabs = ['tugasan', 'pusat', 'peta', 'pesanan', 'rider'].filter(i => PAGES[i]);
  morph($('#tabs'), tabs.map(link).join('') + `<button data-act="menu" class="${tabs.includes(UI.page) ? '' : 'on'}">${ico('more')}<span>Lagi</span></button>`);
  const unread = alerts().filter(n => !n.read).length, s = Math.floor(Sim.S.t * 60) % 60;
  morph($('#top'), `<a class="logo m" href="#/pusat" aria-label="${esc(CONFIG.jenama)}">${LOGO}</a>
    <p class="crumb"><span>${esc(CONFIG.bandar)}</span><i>/</i><b>${PAGES[UI.page].title}</b></p>
    <button class="live" data-act="speed" data-tip="Kelajuan simulasi. Tekan untuk tukar" aria-label="Simulasi langsung ${UI.speed} kali. Tukar kelajuan"><i></i><b>LIVE</b><time>${jam(Sim.S.t)}<em>:${String(s).padStart(2, '0')}</em></time><span>${UI.speed}×</span></button>
    <span class="grow"></span>
    <label class="hubsel adm">${ico('hab')}<select data-ch="hub" aria-label="Tapis ikut hab"><option value="all" ${UI.hub === 'all' ? 'selected' : ''}>Semua hab</option>${CONFIG.hab.map(h => `<option value="${h.id}" ${UI.hub === h.id ? 'selected' : ''}>${h.nama}</option>`).join('')}</select>${ico('chev')}</label>
    <button class="sbtn" data-act="search" aria-label="Cari">${ico('search')}<span>Cari pesanan, rider…</span><kbd>Ctrl K</kbd></button>
    <span class="auto adm">${ico('bolt')}<span>Auto-hantar</span>${toggle('auto', UI.auto, 'Auto-hantar rider')}</span>
    <button class="icb" data-act="notif" aria-label="Pemberitahuan, ${unread} belum dibaca">${ico('bell')}${unread ? `<b>${unread}</b>` : ''}</button>
    <button class="btn hot adm" data-act="new" aria-label="Pesanan baru">${ico('plus')}<span>Pesanan baru</span></button>
    <a href="#/tetapan" class="me" aria-label="Tetapan akaun ${esc(UI.user)}">${avatar(UI.user)}</a>`);
}
// Logo: laluan dari hab ke rumah. Tukar SVG ini untuk guna logo sendiri.
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11"/><path d="M28 12.5h-7.5a7.5 7.5 0 0 0 0 15H28V21"/><circle cx="20.8" cy="20" r="2.6"/></svg>';

let lastPage = null;
function render() {
  if (UI.drag) return;
  const p = PAGES[UI.page], el = $('#main');
  if (lastPage !== UI.page) { if (lastPage) PAGES[lastPage].leave?.(); el.innerHTML = ''; el.className = 'pg-' + UI.page; scrollTo(0, 0); document.title = `${p.title} · ${CONFIG.jenama}`; }
  morph(el, p.render());
  if (lastPage !== UI.page) { lastPage = UI.page; p.enter?.(); }
  renderShell(); Dialog.refresh();
}
function route() { const id = location.hash.slice(2).split('/')[0]; UI.page = PAGES[id] ? id : HOME; Dialog.close(); render(); }
const go = id => { if (UI.page === id) Dialog.close(); else location.hash = '#/' + id; };

// ---- dialog tunggal: laci tepi, borang atau carian ----
const Dialog = (() => {
  let fn = null, back = null;
  const el = () => $('#dlg');
  function open(f, cls = 'drawer') { if (!el().open) back = document.activeElement; fn = f; el().className = cls; el().innerHTML = ''; morph(el(), f()); if (!el().open) el().showModal(); el().scrollTop = 0; $('[autofocus]', el())?.focus(); }
  function close() { if (el().open) el().close(); }
  function refresh() { if (fn && el().open) { const h = fn(); if (h === null) close(); else morph(el(), h); } }
  function init() { el().addEventListener('close', () => { if (el().open) return; /* sudah dibuka semula sebelum acara ini sampai */ fn = null; Tip.hide(); if (back?.isConnected) back.focus(); }); el().addEventListener('pointerdown', e => { if (e.target === el()) { const b = el().getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } }); }
  return { open, close, refresh, init };
})();
const dlgHead = (t, s = '') => `<header class="dlg-h"><div><h2>${t}</h2>${s ? `<p>${s}</p>` : ''}</div><button class="icb" data-act="close" aria-label="Tutup">${ico('x')}</button></header>`;

function toast(text, act, label) {
  const e = document.createElement('div'); e.className = 'toast'; e.innerHTML = `<span>${esc(text)}</span>${act ? `<button data-act="${act}">${label}</button>` : ''}`;
  $('#toasts').append(e); setTimeout(() => { e.classList.add('bye'); setTimeout(() => e.remove(), 250); }, 4200);
}

// ---- laci pesanan ----
function orderDrawer(id) {
  return () => {
    const o = Sim.order(id); if (!o) return null;
    const r = o.rider && Sim.rider(o.rider), h = Sim.hub(o.hub), late = Sim.isLate(o), step = ['new', 'packing', 'ready', 'way', 'done'].indexOf(o.state);
    const line = (n, t, sub) => `<li class="${step > n || o.state === 'done' ? 'ok' : step === n ? 'now' : ''}"><i>${step > n || o.state === 'done' ? ico('check') : ''}</i><div><b>${t}</b><span>${sub}</span></div></li>`;
    const free = ['packing', 'ready'].includes(o.state) && !o.rider ? Sim.candidates(o.hub).slice(0, 4) : null;
    return dlgHead(o.id, `${esc(o.name)} · ${area(o.area)}`) + `<div class="dlg-b">
      <div class="row wrap">${chip(STATE[o.state])}${late ? `<span class="chip late">${ico('alert')}Lewat</span>` : ''}<span class="mut">Hab ${h.nama}</span></div>
      <div class="kv3"><div><b>${o.state === 'done' ? seg(o.mins) : seg(Sim.eta(o))}</b><span>${o.state === 'done' ? 'masa hantar' : 'lagi sampai'}</span></div><div><b>${rm(o.total, 2)}</b><span>jumlah</span></div><div><b>${o.items}</b><span>barang</span></div></div>
      <ol class="steps">${line(0, 'Pesanan diterima', jam(o.t0))}${line(1, 'Dibungkus di hab', step > 1 || o.state === 'done' ? 'Siap ' + jam(o.readyAt) : step === 1 ? 'Sedang dibungkus' : 'Belum mula')}${line(2, 'Rider ambil', o.pickedAt ? `${esc(r.name)}, ${jam(o.pickedAt)}` : r ? `${esc(r.name)} sedang balik ke hab` : step === 2 ? 'Menunggu rider' : 'Belum')}${line(3, 'Sampai ke pelanggan', o.doneAt ? jam(o.doneAt) : o.state === 'way' ? `Anggaran ${jam(Sim.S.t + Sim.eta(o))}` : 'Belum')}</ol>
      ${free ? `<h3>Hantar rider</h3>${free.length ? `<ul class="list">${free.map(x => `<li>${avatar(x.name, RSTATE[x.state][1])}<div class="grow"><b>${esc(x.name)}</b><span>${x.state === 'hub' ? 'Bebas di hab' : 'Balik dalam ' + seg((x.path.len - x.d) / x.v)} · bateri ${Math.round(x.bat)}%</span></div><button class="btn sm" data-act="assign:${o.id}:${x.id}">Hantar</button></li>`).join('')}</ul>` : empty('Tiada rider bebas di hab ini', 'Rider pertama yang bebas akan muncul di sini.')}` : ''}
      <h3>Barang</h3><ul class="items">${o.lines.map(l => `<li><span>${l.q}× ${l.nama}</span><b>${rm(l.harga * l.q, 2)}</b></li>`).join('')}</ul></div>
      <footer class="dlg-f">${o.state === 'new' ? `<button class="btn hot" data-act="accept:${o.id}">Terima pesanan</button>` : ''}${o.state === 'way' ? `<button class="btn" data-act="onmap:${r.id}">${ico('peta')}Lihat di peta</button><button class="btn hot" data-act="deliver:${o.id}">Tanda sudah sampai</button>` : ''}${o.state !== 'new' && o.state !== 'way' && r ? `<button class="btn" data-act="rider:${r.id}">Profil rider</button>` : ''}</footer>`;
  };
}
function riderDrawer(id) {
  return () => {
    const r = Sim.rider(id), h = Sim.hub(r.hub), o = r.order && Sim.order(r.order), past = Sim.S.done.filter(x => x.rider === id).slice(0, 5), pay = Sim.S.payouts.find(p => p.rider === id);
    return dlgHead(esc(r.name), `${r.id} · ${r.kind}`) + `<div class="dlg-b">
      <div class="row wrap">${chip(RSTATE[r.state])}${r.ending ? '<span class="chip">Tamat syif lepas balik</span>' : ''}<span class="mut">Hab ${h.nama}</span></div>
      <div class="kv3"><div><b>${r.drops}</b><span>hantaran</span></div><div><b>${rm(r.earned, 2)}</b><span>upah hari ini</span></div><div><b>${num(r.rating, 2)}</b><span>rating</span></div></div>
      <div class="bat">${ico('battery')}${meter(r.bat / 100, r.bat < 20 ? 'bad' : '', `Bateri ${Math.round(r.bat)}%`)}<span>${Math.round(r.bat)}%</span></div>
      <p class="mut row">${ico('phone')}${r.phone}</p>
      ${o ? `<h3>Sedang dibawa</h3><button class="lrow" data-act="order:${o.id}"><div class="grow"><b>${o.id}</b><span>${esc(o.name)} · ${area(o.area)}</span></div><span class="mut">${seg(Sim.eta(o))} lagi</span>${ico('right')}</button>` : ''}
      <h3>Hantaran terkini</h3>${past.length ? past.map(x => `<button class="lrow" data-k="${x.id}" data-act="order:${x.id}"><div class="grow"><b>${x.id}</b><span>${esc(x.name)} · ${area(x.area)}</span></div><span class="mut">${seg(x.mins)}</span>${ico('right')}</button>`).join('') : empty('Belum ada sejak halaman dibuka')}
      ${pay ? `<h3>Bayaran minggu lepas</h3><p class="row"><b>${rm(pay.total, 2)}</b><span class="mut">${pay.drops} hantaran · ${pay.status}</span></p>` : ''}</div>
      <footer class="dlg-f">${r.state !== 'off' && r.state !== 'hub' ? `<button class="btn" data-act="onmap:${r.id}">${ico('peta')}Lihat di peta</button>` : ''}<button class="btn ${r.on ? '' : 'hot'}" data-act="shift:${r.id}">${ico('power')}${r.ending ? 'Batal tamat syif' : r.on ? 'Tamat syif' : 'Mula syif'}</button></footer>`;
  };
}

// ---- borang pesanan baru ----
let F = null;
function newOrder() {
  F = { name: '', area: '', q: {}, err: '' };
  Dialog.open(() => {
    const lines = CONFIG.produk.map(p => ({ ...p, n: F.q[p.id] || 0 })), total = lines.reduce((s, l) => s + l.n * l.harga, 0), known = Sim.S.customers.find(c => c.name.toLowerCase() === F.name.trim().toLowerCase());
    const a = CONFIG.kawasan.find(k => k.id === (F.area || known?.area)), hub = a && Sim.nearestHub(known && known.area === a.id ? known.home : { c: (a.c[0] + a.c[1]) / 2, r: Math.round((a.r[0] + a.r[1]) / 2) });
    return dlgHead('Pesanan baru', 'Hab paling hampir dipilih secara automatik') + `<div class="dlg-b">
      <label class="fld"><span>Nama pelanggan</span><input data-in="f.name" value="${esc(F.name)}" list="cust" maxlength="40" placeholder="Contoh: Aisyah Ahmad" autocomplete="off" autofocus></label>
      <datalist id="cust" data-keep>${Sim.S.customers.slice(0, 80).map(c => `<option value="${esc(c.name)}">`).join('')}</datalist>
      <label class="fld"><span>Kawasan</span><select data-ch="f.area"><option value="">Pilih kawasan</option>${CONFIG.kawasan.map(k => `<option value="${k.id}" ${a?.id === k.id ? 'selected' : ''}>${k.nama}</option>`).join('')}</select></label>
      <p class="mut row">${ico('hab')}${a ? (hub ? `Dihantar dari hab ${hub.nama}` : 'Semua hab sedang ditutup') : 'Pilih kawasan untuk lihat hab'}</p>
      <h3>Barang</h3><ul class="picker">${lines.map(l => `<li class="${l.n ? 'on' : ''}"><div class="grow"><b>${l.nama}</b><span>${rm(l.harga, 2)}</span></div><div class="stepper"><button data-act="fq:${l.id}:-1" aria-label="Kurang ${l.nama}" ${l.n ? '' : 'disabled'}>${ico('minus')}</button><output>${l.n}</output><button data-act="fq:${l.id}:1" aria-label="Tambah ${l.nama}">${ico('plus')}</button></div></li>`).join('')}</ul></div>
      <footer class="dlg-f">${F.err ? `<p class="err" role="alert">${ico('alert')}${esc(F.err)}</p>` : ''}<p class="tot"><span>Jumlah</span><b>${rm(total, 2)}</b></p><button class="btn hot" data-act="fsend">Hantar pesanan</button></footer>`;
  }, 'drawer form');
}
INPUT['f.name'] = v => { F.name = v; F.err = ''; Dialog.refresh(); };
INPUT['f.area'] = v => { F.area = v; F.err = ''; Dialog.refresh(); };
ACT.fq = (id, d) => { F.q[id] = Math.min(20, Math.max(0, (F.q[id] || 0) + +d)); F.err = ''; Dialog.refresh(); };
ACT.fsend = () => {
  const known = Sim.S.customers.find(c => c.name.toLowerCase() === F.name.trim().toLowerCase());
  const r = Sim.addOrder({ name: F.name, area: F.area || known?.area, lines: Object.entries(F.q).map(([id, q]) => ({ id, q })) });
  if (r.error) { F.err = r.error; Dialog.refresh(); return; }
  Dialog.close(); toast(`${r.order.id} diterima, ${rm(r.order.total, 2)}`, 'order:' + r.order.id, 'Lihat'); render();
};

// ---- carian (Ctrl/⌘ K) ----
let sq = '', si = 0;
function results() {
  const q = sq.trim().toLowerCase(), hit = s => s.toLowerCase().includes(q), out = [];
  for (const id in PAGES) if (!q || hit(PAGES[id].title)) out.push([ico(id), PAGES[id].title, 'Halaman', 'go:' + id]);
  if (q) {
    const top = (list, f) => list.filter(f).slice(0, 4); // empat setiap jenis supaya rider dan pelanggan tidak tenggelam
    for (const o of top([...Sim.S.orders, ...Sim.S.done], o => hit(o.id) || hit(o.name))) out.push([ico('pesanan'), o.id, `${esc(o.name)} · ${STATE[o.state][0]}`, 'order:' + o.id]);
    for (const r of top(Sim.S.riders, r => hit(r.name) || hit(r.id))) out.push([avatar(r.name), esc(r.name), `Rider · ${RSTATE[r.state][0]}`, 'rider:' + r.id]);
    for (const c of top(Sim.S.customers, c => hit(c.name))) out.push([avatar(c.name), esc(c.name), `Pelanggan · ${area(c.area)}`, 'cust:' + c.id]);
  }
  return out;
}
ACT.search = () => { sq = ''; si = 0; Dialog.open(() => { const r = results(); si = Math.min(si, Math.max(0, r.length - 1)); return `<label class="cmd">${ico('search')}<input data-in="search" value="${esc(sq)}" placeholder="Nombor pesanan, nama rider atau pelanggan" aria-label="Cari" autocomplete="off" autofocus><button class="icb" data-act="close" aria-label="Tutup">${ico('x')}</button></label><ul class="res">${r.map((x, i) => `<li><button data-act="${x[3]}" class="${i === si ? 'on' : ''}">${x[0]}<b>${x[1]}</b><span>${x[2]}</span></button></li>`).join('') || `<li>${empty('Tiada padanan untuk “' + esc(sq) + '”')}</li>`}</ul>`; }, 'palette'); };
INPUT.search = v => { sq = v; si = 0; Dialog.refresh(); };

// ---- tindakan umum ----
Object.assign(ACT, {
  close: () => Dialog.close(), go: id => go(id), new: newOrder,
  theme: () => { setTheme(UI.theme === 'dark' ? 'light' : 'dark'); saveSettings(); render(); },
  speed: () => { UI.speed = { 1: 20, 20: 60, 60: 1 }[UI.speed]; saveSettings(); render(); },
  auto: () => { UI.auto = !UI.auto; saveSettings(); toast(UI.auto ? 'Auto-hantar dibuka. Rider dipilih secara automatik.' : 'Auto-hantar ditutup. Pilih rider sendiri pada setiap pesanan.'); render(); },
  order: id => Dialog.open(orderDrawer(id)), rider: id => Dialog.open(riderDrawer(id)),
  onmap: id => { UI.q.sel = id; Dialog.close(); go('peta'); if (lastPage === 'peta') MapView.track(id); },
  accept: id => { Sim.accept(Sim.order(id)); render(); },
  assign: (id, rid) => { const o = Sim.order(id); toast(Sim.assign(o, rid) ? `${Sim.rider(o.rider).name} ambil ${id}` : 'Rider itu baru sahaja diambil. Pilih rider lain.'); render(); },
  deliver: id => { if (Sim.deliver(Sim.order(id))) toast(`${id} ditanda sampai`); render(); },
  shift: id => { const r = Sim.rider(id); Sim.setShift(r, !r.on || r.ending); toast(r.ending ? `${r.name} akan tamat syif selepas balik ke hab` : r.on ? `${r.name} dalam syif` : `${r.name} tamat syif`); render(); },
  notif: () => { Dialog.open(() => { const a = alerts(); return dlgHead('Pemberitahuan') + `<div class="dlg-b">${a.length ? `<ul class="list">${a.map(n => `<li data-k="${n.id}"><button class="lrow" data-act="${n.go}"><span class="sq ${n.kind}">${ico(n.kind === 'lewat' ? 'clock' : 'battery')}</span><div class="grow"><b>${esc(n.text)}</b><span>${jam(n.t)}</span></div>${ico('right')}</button></li>`).join('')}</ul>` : empty('Tiada pemberitahuan', 'Pesanan lewat dan bateri rendah akan muncul di sini.')}</div>`; }); Sim.S.notifs.forEach(n => n.read = true); renderShell(); },
  menu: () => Dialog.open(() => `<div class="sheet"><nav>${Object.keys(PAGES).filter(i => !['tugasan', 'pusat', 'peta', 'pesanan', 'rider'].includes(i)).map(i => `<button data-act="go:${i}" class="${i === UI.page ? 'on' : ''}">${ico(i)}<span>${PAGES[i].title}</span>${badges[i]?.() ? `<b>${badges[i]()}</b>` : ''}</button>`).join('')}</nav><div class="opt"><label class="fld adm"><span>Hab</span><select data-ch="hub"><option value="all">Semua hab</option>${CONFIG.hab.map(h => `<option value="${h.id}" ${UI.hub === h.id ? 'selected' : ''}>${h.nama}</option>`).join('')}</select></label><p class="set adm"><span>Auto-hantar</span>${toggle('auto', UI.auto, 'Auto-hantar rider')}</p><p class="set"><span>Tema terang</span>${toggle('theme', UI.theme === 'light', 'Tema terang')}</p></div></div>`, 'bottom'),
  zin: () => MapView.zoom(.75), zout: () => MapView.zoom(1.33), flat: () => { MapView.toggleFlat(); render(); }, recentre: () => { UI.q.sel = null; MapView.reset(); render(); },
});
INPUT.hub = v => { UI.hub = v; render(); };

const run = s => { const [k, ...a] = s.split(':'); ACT[k]?.(...a); };
function bind() {
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) { Tip.hide(); run(b.dataset.act); } });
  document.addEventListener('input', e => { const k = e.target.dataset.in; if (k) INPUT[k](e.target.value); });
  document.addEventListener('change', e => { const k = e.target.dataset.ch; if (k) INPUT[k](e.target.value); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ACT.search(); }
    if ($('#dlg').open && $('#dlg').className === 'palette') {
      const r = results(); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); si = (si + (e.key === 'ArrowDown' ? 1 : -1) + r.length) % (r.length || 1); Dialog.refresh(); }
      if (e.key === 'Enter' && r[si]) { e.preventDefault(); run(r[si][3]); }
    }
  });
  addEventListener('hashchange', route); Dialog.init();
}

// ---- gelung: simulasi dan peta setiap bingkai, halaman dua kali sesaat ----
let prev = 0, acc = 0;
function loop(now) {
  const dt = Math.min(.25, (now - prev) / 1000); prev = now;
  Sim.step(dt * UI.speed / 60); MapView.frame(dt, { hub: UI.hub, sel: UI.q.sel, state: UI.page === 'peta' ? UI.q.mapState : null });
  if ((acc += dt) > .5) { acc = 0; render(); }
  requestAnimationFrame(loop);
}
function boot() { loadSettings(); saveSettings(); setTheme(UI.theme); bind(); route(); requestAnimationFrame(t => { prev = t; loop(t); }); }
