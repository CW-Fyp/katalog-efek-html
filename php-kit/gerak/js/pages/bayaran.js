ACT.ptab = v => { UI.q.ptab = v; render(); };
ACT.payask = id => {
  const L = Sim.S.payouts.filter(p => p.status === 'menunggu' && (id === 'all' ? UI.hub === 'all' || Sim.rider(p.rider).hub === UI.hub : p.id === id)), sum = L.reduce((s, p) => s + p.total, 0); if (!L.length) return;
  const ids = L.map(p => p.id);
  ACT.paygo = () => { Sim.S.payouts.forEach(p => { if (ids.includes(p.id)) p.status = 'dibayar'; }); Dialog.close(); toast(`${ids.length} bayaran diluluskan, ${rm(sum, 2)}`); render(); };
  Dialog.open(() => dlgHead('Luluskan bayaran?') + `<div class="dlg-b"><p>${L.length === 1 ? `<b>${esc(Sim.rider(L[0].rider).name)}</b> akan dibayar` : `<b>${L.length} rider</b> akan dibayar sejumlah`} <b>${rm(sum, 2)}</b>.</p><p class="mut">Ini data demo. Tiada wang sebenar dipindahkan.</p></div><footer class="dlg-f"><button class="btn" data-act="close">Batal</button><button class="btn hot" data-act="paygo" autofocus>Luluskan ${rm(sum, 2)}</button></footer>`, 'modal');
};
page('bayaran', {
  title: 'Bayaran',
  render() {
    const A = Sim.S.payouts.filter(p => UI.hub === 'all' || Sim.rider(p.rider).hub === UI.hub), w = A.filter(p => p.status === 'menunggu'), sum = l => l.reduce((s, p) => s + p.total, 0), tab = UI.q.ptab || 'menunggu', list = A.filter(p => tab === 'semua' || p.status === tab).sort((a, b) => b.total - a.total), wk = Sim.S.payWeeks;
    return `<header class="pg-h"><div><h1>Bayaran</h1><p>Upah rider ${tarikh(Sim.S.payWeek.from)} hingga ${tarikh(Sim.S.payWeek.to)} · <b>${w.length}</b> menunggu kelulusan</p></div><div class="tools">${w.length ? `<button class="btn hot" data-act="payask:all">Luluskan semua (${w.length})</button>` : ''}</div></header>
    <div class="stats">${stat('bayaran', 'Menunggu', rm(sum(w)), `${w.length} rider`, 1)}${stat('check', 'Sudah dibayar', rm(sum(A) - sum(w)), `${A.length - w.length} rider`)}${stat('rider', 'Purata setiap rider', rm(sum(A) / A.length, 2), `${num(A.reduce((s, p) => s + p.drops, 0) / A.length)} hantaran seminggu`)}${stat('star', 'Bonus dan tip', rm(A.reduce((s, p) => s + p.bonus + p.tips, 0)), 'termasuk dalam jumlah')}</div>
    <div class="side"><section class="card tbl"><header class="card-h"><div><h2>Senarai bayaran</h2><p>${rm(CONFIG.upahHantar, 2)} setiap hantaran, campur bonus dan tip</p></div>${segmented('ptab', [['menunggu', 'Menunggu'], ['dibayar', 'Dibayar'], ['semua', 'Semua']], tab, 'Status bayaran')}</header>
      <div class="scroll"><table><thead><tr><th>Rider</th><th class="r hm">Hantaran</th><th class="r hm">Asas</th><th class="r hm">Bonus</th><th class="r hm">Tip</th><th class="r">Jumlah</th><th class="r">Tindakan</th></tr></thead><tbody>
      ${list.map(p => { const r = Sim.rider(p.rider); return `<tr data-k="${p.id}"><td><button class="link row" data-act="rider:${r.id}">${avatar(r.name)}<b>${esc(r.name)}</b></button></td><td class="r hm">${p.drops}</td><td class="r hm">${num(p.base, 2)}</td><td class="r hm">${num(p.bonus, 2)}</td><td class="r hm">${num(p.tips, 2)}</td><td class="r"><b>${rm(p.total, 2)}</b></td><td class="r">${p.status === 'dibayar' ? `<span class="chip s ok">${ico('check')}Dibayar</span>` : `<button class="btn sm" data-act="payask:${p.id}" aria-label="Luluskan ${esc(r.name)}">Luluskan</button>`}</td></tr>`; }).join('') || `<tr><td colspan="7">${empty('Tiada bayaran di sini', tab === 'menunggu' ? 'Semua bayaran minggu ini sudah diluluskan.' : '')}</td></tr>`}</tbody></table></div></section>
      <section class="card fl">${head('8 minggu lepas', 'Jumlah upah semua hab')}${columns(wk.map((x, i) => ({ v: x.total, x: i % 2 ? '' : tarikh(x.date), c: i === 7 ? '' : 'dim', tip: `Minggu ${tarikh(x.date)}\n${rm(x.total)}` })), { label: `Upah mingguan, terkini ${rm(wk[7].total)}`, cls: 'wk' })}</section></div>`;
  },
});
