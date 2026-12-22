INPUT['s.user'] = v => { if (v.trim()) { UI.user = v.trim().slice(0, 30); saveSettings(); renderShell(); } };
INPUT['s.promise'] = v => { UI.promise = +v; saveSettings(); render(); };
ACT.sspeed = v => { UI.speed = +v; saveSettings(); render(); };
ACT.stheme = v => { setTheme(v); saveSettings(); render(); };
ACT.salert = k => { UI.alerts[k] = !UI.alerts[k]; saveSettings(); render(); };
ACT.sreset = () => Dialog.open(() => dlgHead('Set semula tetapan?') + `<div class="dlg-b"><p>Nama, tema, janji masa dan pemberitahuan kembali kepada asal. Data demo juga bermula semula.</p></div><footer class="dlg-f"><button class="btn" data-act="close" autofocus>Batal</button><button class="btn danger" data-act="sresetgo">Set semula</button></footer>`, 'modal');
ACT.sresetgo = () => { try { localStorage.removeItem(KEY); } catch (e) { /* tiada storan */ } location.reload(); };
const setRow = (t, s, c) => `<div class="srow"><div><b>${t}</b><span>${s}</span></div>${c}</div>`;

page('tetapan', {
  title: 'Tetapan',
  render() {
    const d = Sim.today('all');
    return `<header class="pg-h"><div><h1>Tetapan</h1><p>Disimpan dalam pelayar ini secara automatik</p></div></header><div class="sets">
      <section class="card">${head('Akaun')}${setRow('Nama anda', 'Dipaparkan pada ucapan di Pusat Kawalan', `<input class="inp" data-in="s.user" value="${esc(UI.user)}" maxlength="30" aria-label="Nama anda">`)}</section>
      <section class="card">${head('Operasi')}
        ${setRow('Janji masa penghantaran', `Dengan ${UI.promise} minit, ${num(d.ontime, 1)}% pesanan hari ini tepat masa`, `<div class="rng"><input type="range" min="10" max="45" step="1" value="${UI.promise}" data-in="s.promise" aria-label="Janji masa penghantaran dalam minit"><b>${UI.promise} min</b></div>`)}
        ${setRow('Auto-hantar', 'Pilih rider paling hampir sebaik pesanan siap', toggle('auto', UI.auto, 'Auto-hantar rider'))}</section>
      <section class="card">${head('Paparan')}${setRow('Tema', 'Gelap atau terang', segmented('stheme', [['dark', ico('moon') + 'Gelap'], ['light', ico('sun') + 'Terang']], UI.theme, 'Tema'))}
        ${setRow('Kelajuan simulasi', 'Berapa kali lebih laju daripada masa sebenar', segmented('sspeed', [[1, '1×'], [20, '20×'], [60, '60×']], UI.speed, 'Kelajuan simulasi'))}</section>
      <section class="card">${head('Pemberitahuan')}${setRow('Pesanan lewat', 'Apabila pesanan melebihi janji masa', toggle('salert:lewat', UI.alerts.lewat, 'Pemberitahuan pesanan lewat'))}${setRow('Bateri rendah', 'Apabila bateri rider di bawah 20%', toggle('salert:bateri', UI.alerts.bateri, 'Pemberitahuan bateri rendah'))}</section>
      <section class="card">${head('Data demo')}${setRow('Set semula', 'Buang tetapan dan mulakan semula data demo', '<button class="btn danger" data-act="sreset">Set semula</button>')}</section></div>`;
  },
});
