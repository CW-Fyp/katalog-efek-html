// Mod server (index.php): data datang dari MySQL melalui api.php. Sim.S diisi dari server;
// tindakan dijalankan serta-merta di skrin, kemudian dihantar ke server yang memutuskan.
(() => {
  const S = Sim.S;
  let saya = null, token = '', ver = 0, seq = 0, sibuk = 0, pengguna = [];
  const dibaca = new Set();
  const admin = () => saya?.peranan === 'admin';

  async function api(a, body) {
    const res = await fetch(`api.php?a=${a}&v=${ver}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF': token }, body: JSON.stringify(body) } : { cache: 'no-store' });
    if (res.status === 401) { location.href = 'login.php'; throw new Error('Sesi tamat.'); }
    const j = await res.json().catch(() => ({ ralat: 'Server memberi jawapan yang tidak difahami.' }));
    if (!res.ok || j.ralat) throw new Error(j.ralat || 'Ralat server.');
    return j;
  }
  async function hantar(a, body) {
    seq++; sibuk++;
    try { return await api(a, body); }
    catch (e) { toast(e.message); return null; }
    finally { sibuk--; if (!sibuk) kemas(); }
  }

  const tarikhPenuh = s => new Date(s.length === 10 ? s + 'T12:00' : s);
  function guna(j) {
    token = j.csrf; saya = j.saya;
    const x = j.statik;
    if (x) {
      ver = j.ver;
      Object.assign(CONFIG, { bandar: x.bandar, kawasan: x.kawasan, produk: Object.values(x.produk), geo: x.geo });
      Object.assign(S, { history: x.history.map(r => ({ date: tarikhPenuh(r.date), hubs: r.hubs })), customers: x.customers, payWeeks: x.payWeeks.map(r => ({ date: tarikhPenuh(r.date), total: r.total })), payWeek: { from: tarikhPenuh(x.payWeek.from), to: tarikhPenuh(x.payWeek.to) } });
    }
    for (const k of ['t', 'orders', 'done', 'riders', 'hubs', 'feed', 'notifs', 'payouts', 'today', 'yday', 'nextId', 'demo']) S[k] = j[k];
    S.notifs.forEach(n => n.read = dibaca.has(n.id));
    if (!tunggu) { S.auto = UI.auto = j.auto; S.promise = UI.promise = j.promise; UI.speed = j.speed; }
    CONFIG.hab = S.hubs; UI.user = saya.nama;
    if (saya.peranan !== 'admin') UI.hub = saya.hub;
  }
  async function kemas() {
    const n = seq;
    try {
      const j = await api('keadaan');
      if (n !== seq || j.kosong) return;
      const geoLama = CONFIG.geo;
      guna(j);
      if (geoLama !== undefined && !!geoLama !== !!CONFIG.geo) location.reload();
    } catch (e) { /* rangkaian terputus: cuba lagi pada kitaran seterusnya */ }
  }

  // ---- antara dua bacaan server, rider digerakkan di pelayar supaya peta lancar ----
  Sim.step = dt => {
    S.t += dt;
    for (const r of S.riders) if (r.path) { r.d = Math.min(r.path.len, r.d + r.v * dt); const p = City.at(r.path, r.d); r.x = p.x; r.z = p.z; }
  };
  function petaSebenar() {
    const pt = o => o.x !== undefined ? o : { x: o.c, z: o.r };
    const ukur = p => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z)); return { p, s, len: s[s.length - 1] }; };
    City.path = (a, b) => ukur([pt(a), pt(b)]); // anggaran sahaja; laluan sebenar dikira di server
    City.reverse = path => ukur([...path.p].reverse());
  }

  // ---- tindakan ----
  const { accept, assign, deliver, setShift } = Sim;
  Sim.accept = o => { if (o.state !== 'new') return; accept(o); hantar('terima', { id: o.id }); };
  Sim.assign = (o, rider) => { const ok = assign(o, rider); if (ok) hantar('hantar', { id: o.id, rider }); return ok; };
  Sim.deliver = o => { const ok = deliver(o); if (ok) hantar('sampai', { id: o.id }); return ok; };
  Sim.setShift = (r, on) => { setShift(r, on); hantar('syif', { id: r.id, on }); };

  const { hopen, restock, payask, fsend, notif } = ACT;
  ACT.hopen = id => { hopen(id); hantar('hab_buka', { id, open: Sim.hub(id).open }); };
  ACT.restock = (id, p) => { restock(id, p); hantar('restok', { id, produk: p }); };
  ACT.payask = id => {
    payask(id);
    const lulus = ACT.paygo;
    ACT.paygo = () => { const w = S.payouts.filter(p => p.status === 'menunggu'); lulus(); hantar('bayar', { ids: w.filter(p => p.status === 'dibayar').map(p => p.id) }); };
  };
  ACT.fsend = async () => {
    const known = S.customers.find(c => c.name.toLowerCase() === F.name.trim().toLowerCase());
    const body = { name: F.name, area: F.area || known?.area, lines: Object.entries(F.q).map(([id, q]) => ({ id, q })) };
    seq++; sibuk++;
    try { const r = await api('pesanan_baru', body); Dialog.close(); toast(`${r.order.id} diterima, ${rm(r.order.total, 2)}`, 'order:' + r.order.id, 'Lihat'); }
    catch (e) { F.err = e.message; Dialog.refresh(); }
    finally { sibuk--; await kemas(); render(); }
  };
  ACT.notif = () => { notif(); S.notifs.forEach(n => dibaca.add(n.id)); };

  let tunggu = null, ubah = {};
  const simpanLokal = saveSettings;
  saveSettings = () => {
    const d = { auto: UI.auto, promise: UI.promise, speed: UI.speed };
    for (const k in d) if (admin() && d[k] !== (k === 'speed' ? speedServer : S[k])) ubah[k] = d[k];
    simpanLokal(); if (d.speed) speedServer = d.speed;
    if (!Object.keys(ubah).length) return;
    clearTimeout(tunggu); tunggu = setTimeout(async () => { const b = ubah; ubah = {}; await hantar('tetapan', b); tunggu = null; kemas(); }, 400);
  };
  let speedServer = 0;

  // ---- tetapan versi server ----
  async function senaraiPengguna() { if (admin()) pengguna = (await api('pengguna')).pengguna; }
  ACT.sdemo = () => { S.demo = !S.demo; hantar('tetapan', { demo: S.demo }); render(); };
  ACT.keluar = () => $('#keluar').requestSubmit();
  ACT.utambah = async () => {
    const v = n => $('#u-' + n).value;
    const r = await hantar('pengguna_tambah', { login: v('login'), kata: v('kata'), nama: v('nama'), peranan: v('peranan'), hub: v('hub'), rider: v('rider') });
    if (!r) return;
    await senaraiPengguna(); $('#u-login').value = $('#u-kata').value = $('#u-nama').value = ''; toast('Akaun ditambah'); render();
  };
  ACT.ubuang = id => Dialog.open(() => dlgHead('Buang akaun?') + `<div class="dlg-b"><p>${esc(pengguna.find(p => p.id == id)?.login || '')} tidak boleh log masuk lagi.</p></div><footer class="dlg-f"><button class="btn" data-act="close" autofocus>Batal</button><button class="btn danger" data-act="ubuanggo:${id}">Buang</button></footer>`, 'modal');
  ACT.ubuanggo = async id => { Dialog.close(); if (await hantar('pengguna_buang', { id })) { await senaraiPengguna(); render(); } };

  async function gunaPeta(ambil) {
    const msg = $('#p-msg'), nama = $('#p-nama').value.trim();
    try {
      msg.textContent = 'Memuatkan data peta…';
      const data = await ambil();
      msg.textContent = `Menyimpan ${data.roads.length} jalan dan ${data.buildings.length} bangunan…`;
      await api('peta', { ...data, nama });
      location.reload();
    } catch (e) { msg.textContent = e.message; }
  }
  ACT.pmuat = () => {
    const m = $('#p-koord').value.match(/^\s*(-?\d+(\.\d+)?)\s*[, ]\s*(-?\d+(\.\d+)?)\s*$/);
    if (!m || Math.abs(+m[1]) > 85 || Math.abs(+m[3]) > 180) { $('#p-msg').textContent = 'Isi koordinat seperti 3.1390, 101.6869'; return; }
    gunaPeta(() => OSM.muat(+m[1], +m[3], +$('#p-jejari').value));
  };
  INPUT['p.fail'] = () => { const f = $('#p-fail').files[0]; if (f) gunaPeta(async () => OSM.baca(JSON.parse(await f.text()))); };

  const NAMA_PERANAN = { admin: 'Admin', hab: 'Staf hab', rider: 'Rider' };
  const fld = (label, html) => `<label class="fld"><span>${label}</span>${html}</label>`;
  function tetapanServer() {
    const a = admin();
    return `<header class="pg-h"><div><h1>Tetapan</h1><p>${a ? 'Tetapan operasi disimpan di pangkalan data' : 'Akaun dan paparan anda'}</p></div></header><div class="sets">
      <section class="card">${head('Akaun')}${setRow(esc(saya.nama), NAMA_PERANAN[saya.peranan], '<button class="btn" data-act="keluar">Log keluar</button>')}<form id="keluar" method="post" action="logout.php" data-keep><input type="hidden" name="csrf" value="${token}"></form></section>
      <section class="card">${head('Paparan')}${setRow('Tema', 'Gelap atau terang', segmented('stheme', [['dark', ico('moon') + 'Gelap'], ['light', ico('sun') + 'Terang']], UI.theme, 'Tema'))}
        ${a ? setRow('Kelajuan simulasi', 'Berapa kali lebih laju daripada masa sebenar', segmented('sspeed', [[1, '1×'], [20, '20×'], [60, '60×']], UI.speed, 'Kelajuan simulasi')) : ''}</section>
      ${a ? `<section class="card">${head('Operasi')}
        ${setRow('Janji masa penghantaran', `Dengan ${UI.promise} minit, ${num(Sim.today('all').ontime, 1)}% pesanan hari ini tepat masa`, `<div class="rng"><input type="range" min="10" max="45" step="1" value="${UI.promise}" data-in="s.promise" aria-label="Janji masa penghantaran dalam minit"><b>${UI.promise} min</b></div>`)}
        ${setRow('Auto-hantar', 'Pilih rider paling hampir sebaik pesanan siap', toggle('auto', UI.auto, 'Auto-hantar rider'))}
        ${setRow('Pesanan contoh', 'Jana pesanan rekaan secara automatik. Tutup untuk guna sebenar', toggle('sdemo', S.demo, 'Pesanan contoh'))}</section>
      <section class="card">${head('Akaun pengguna', 'Staf hab nampak habnya sahaja, rider nampak tugasannya sahaja')}
        <ul class="list">${pengguna.map(p => `<li data-k="${p.id}">${avatar(p.nama)}<div class="grow"><b>${esc(p.login)}</b><span>${NAMA_PERANAN[p.peranan]}${p.hub ? ' · ' + esc(Sim.hub(p.hub)?.nama || p.hub) : ''}${p.rider ? ' · ' + esc(Sim.rider(p.rider)?.name || p.rider) : ''}</span></div>${p.login === saya.login ? '' : `<button class="btn sm" data-act="ubuang:${p.id}">Buang</button>`}</li>`).join('')}</ul>
        <div class="frm" data-keep data-k="frm">
          ${fld('Peranan', '<select id="u-peranan" data-ch="u.peranan"><option value="hab">Staf hab</option><option value="rider">Rider</option><option value="admin">Admin</option></select>')}
          <div id="u-w-hub">${fld('Hab', `<select id="u-hub">${S.hubs.map(h => `<option value="${h.id}">${esc(h.nama)}</option>`).join('')}</select>`)}</div>
          <div id="u-w-rider" hidden>${fld('Rider', `<select id="u-rider">${S.riders.map(r => `<option value="${r.id}">${esc(r.name)} (${r.hub})</option>`).join('')}</select>`)}</div>
          ${fld('Nama', '<input id="u-nama" maxlength="40" autocomplete="off">')}
          ${fld('Nama pengguna', '<input id="u-login" maxlength="40" autocomplete="off">')}
          ${fld('Kata laluan (8 aksara ke atas)', '<input id="u-kata" type="password" autocomplete="new-password">')}
          <button class="btn hot" data-act="utambah">${ico('plus')}Tambah akaun</button></div></section>
      <section class="card">${head('Peta kawasan', CONFIG.geo ? `Peta sebenar: ${esc(CONFIG.bandar)}` : 'Sekarang guna bandar rekaan')}
        <div class="frm" data-keep data-k="peta">
          <p class="mut">Pesanan yang belum siap dan yang lama akan dibuang. Hab, rider dan pelanggan dipindahkan ke jalan kawasan baru.</p>
          ${fld('Nama kawasan', '<input id="p-nama" maxlength="40">')}
          ${fld('Koordinat pusat (salin dari Google Maps)', '<input id="p-koord" inputmode="text" placeholder="latitud, longitud">')}
          ${fld('Jejari', '<select id="p-jejari"><option value="800">800 m</option><option value="1200" selected>1.2 km</option><option value="1800">1.8 km</option></select>')}
          <button class="btn hot" data-act="pmuat">${ico('peta')}Muat dari OpenStreetMap</button>
          ${fld('Atau muat naik fail Overpass (.json)', '<input id="p-fail" type="file" accept=".json,application/json" data-ch="p.fail">')}
          <p id="p-msg" class="mut" role="status"></p></div></section>` : ''}
      <section class="card">${head('Pemberitahuan')}${setRow('Pesanan lewat', 'Apabila pesanan melebihi janji masa', toggle('salert:lewat', UI.alerts.lewat, 'Pemberitahuan pesanan lewat'))}${setRow('Bateri rendah', 'Apabila bateri rider di bawah 20%', toggle('salert:bateri', UI.alerts.bateri, 'Pemberitahuan bateri rendah'))}</section></div>`;
  }
  INPUT['u.peranan'] = v => { $('#u-w-hub').hidden = v !== 'hab'; $('#u-w-rider').hidden = v !== 'rider'; };

  // ---- halaman rider ----
  function halamanRider() {
    ICONS.tugasan = ICONS.pesanan;
    page('tugasan', {
      title: 'Tugasan',
      render() {
        const r = Sim.rider(saya.rider), o = r.order && Sim.order(r.order), past = S.done.slice(0, 8);
        const sampai = o && o.state === 'way' && r.d >= r.path.len;
        return `<header class="pg-h"><div><h1>${esc(r.name)}</h1><p>${RSTATE[r.state][0]} · bateri ${Math.round(r.bat)}%</p></div></header><div class="tugas">
          <section class="card">${o ? `${head(o.id, sampai ? 'Sudah tiba. Sahkan selepas serah barang.' : r.state === 'pickup' ? 'Balik ke hab untuk ambil' : 'Dalam perjalanan')}
            <p class="row">${avatar(o.name)}<span class="grow"><b>${esc(o.name)}</b><br><span class="mut">${area(o.area)}</span></span><b>${rm(o.total, 2)}</b></p>
            <ul class="items">${o.lines.map(l => `<li><span>${l.q}× ${esc(l.nama)}</span></li>`).join('')}</ul>
            ${o.state === 'way' ? `<button class="btn hot lebar" data-act="deliver:${o.id}">${ico('check')}Tanda sudah sampai</button>` : ''}
            <a class="btn lebar" href="#/peta">${ico('peta')}Lihat di peta</a>` : empty(r.on ? 'Tiada tugasan sekarang' : 'Anda di luar syif', r.on ? 'Pesanan baru akan muncul di sini.' : 'Mula syif untuk terima pesanan.')}
            <button class="btn lebar ${r.on ? '' : 'hot'}" data-act="shift:${r.id}">${ico('power')}${r.ending ? 'Batal tamat syif' : r.on ? 'Tamat syif' : 'Mula syif'}</button></section>
          <section class="card">${head('Hari ini')}<div class="kv3"><div><b>${r.drops}</b><span>hantaran</span></div><div><b>${rm(r.earned, 2)}</b><span>upah</span></div><div><b>${num(r.rating, 2)}</b><span>rating</span></div></div>
            ${past.map(x => `<p class="lrow" data-k="${x.id}"><span class="grow"><b>${x.id}</b> ${area(x.area)}</span><span class="mut">${seg(x.mins)}</span></p>`).join('')}</section></div>`;
      },
    });
  }

  async function mula() {
    loadSettings(); setTheme(UI.theme);
    let j = await api('keadaan');
    token = j.csrf;
    if (j.kosong) {
      if (j.saya.peranan !== 'admin') { $('#main').innerHTML = '<p class="muat">Data belum disediakan. Minta admin log masuk dahulu.</p>'; return; }
      $('#main').innerHTML = '<p class="muat">Menyediakan data awal…</p>';
      await api('benih', benih());
      j = await api('keadaan');
    }
    if (j.statik.geo) petaSebenar();
    guna(j); speedServer = UI.speed;
    document.body.classList.add('r-' + saya.peranan);
    if (!admin()) {
      const boleh = saya.peranan === 'hab' ? ['pusat', 'peta', 'pesanan', 'rider', 'hab', 'tetapan'] : ['peta', 'tetapan'];
      for (const id in PAGES) if (!boleh.includes(id)) delete PAGES[id];
      if (saya.peranan === 'rider') { halamanRider(); HOME = 'tugasan'; }
    }
    PAGES.tetapan.render = tetapanServer;
    await senaraiPengguna();
    bind(); route();
    requestAnimationFrame(t => { prev = t; loop(t); });
    (async function ulang() { await new Promise(f => setTimeout(f, 2000)); if (!sibuk && !document.hidden) await kemas(); ulang(); })();
  }

  // data awal: dunia demo yang sudah dijana dalam pelayar ini, dihantar ke server sekali sahaja
  function benih() {
    const hubNotif = go => { const [k, id] = go.split(':'); return (k === 'order' ? Sim.order(id) : Sim.rider(id))?.hub || ''; };
    const d = { kawasan: CONFIG.kawasan, bandar: CONFIG.bandar, produk: CONFIG.produk, feedN: Math.max(0, ...S.feed.map(f => f.id)), notifN: Math.max(0, ...S.notifs.map(f => f.id)) };
    for (const k of ['t', 'hubs', 'riders', 'customers', 'orders', 'done', 'payouts', 'history', 'payWeeks', 'payWeek', 'today', 'yday', 'feed', 'nextId']) d[k] = S[k];
    d.notifs = S.notifs.map(n => ({ ...n, hub: hubNotif(n.go) }));
    return d;
  }

  mula().catch(e => { $('#main').innerHTML = `<p class="muat">${esc(e.message)}</p>`; });
})();
