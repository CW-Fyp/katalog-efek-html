INPUT.rq = v => { UI.q.rq = v; render(); };
ACT.rsort = v => { UI.q.rsort = v; render(); };
ACT.rstate = v => { UI.q.rstate = v; render(); };
const fleet = hub => ['deliver', 'pickup', 'return', 'hub', 'off'].map(s => ({ t: RSTATE[s][0], c: RSTATE[s][1], v: Sim.S.riders.filter(r => r.hub === hub && r.state === s).length }));

page('rider', {
  title: 'Rider',
  render() {
    const R = Sim.inHub(Sim.S.riders, UI.hub), on = R.filter(r => r.on), n = s => R.filter(r => r.state === s).length, q = (UI.q.rq || '').trim().toLowerCase(), st = UI.q.rstate || 'all', so = UI.q.rsort || 'drops';
    const low = on.filter(r => r.bat < 20).length, avg = f => on.length ? on.reduce((s, r) => s + f(r), 0) / on.length : 0;
    const list = R.filter(r => (st === 'all' || r.state === st) && (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))).sort((a, b) => so === 'nama' ? a.name.localeCompare(b.name) : b[so] - a[so] || a.id.localeCompare(b.id));
    const job = r => { const o = r.order && Sim.order(r.order); return r.state === 'deliver' ? [ico('pesanan'), `${o.id} · ${area(o.area)} · ${seg(Sim.eta(o))}`] : r.state === 'pickup' ? [ico('route'), `Balik ambil ${o.id}`] : r.state === 'return' ? [ico('route'), `Balik ke ${Sim.hub(r.hub).nama}`] : r.state === 'hub' ? [ico('hab'), 'Bebas untuk pesanan seterusnya'] : [ico('power'), 'Tidak bertugas']; };
    return `<header class="pg-h"><div><h1>Rider</h1><p><b>${on.length}</b> dalam syif · <b>${n('deliver')}</b> menghantar · <b>${n('hub')}</b> menunggu di hab</p></div>
      <div class="tools">${searchBox('rq', UI.q.rq || '', 'Cari rider')}${segmented('rsort', [['drops', 'Hantaran'], ['rating', 'Rating'], ['bat', 'Bateri'], ['nama', 'Nama']], so, 'Susun ikut')}</div></header>
    <div class="stats">${stat('rider', 'Dalam syif', on.length, `daripada ${R.length} rider`, 1)}${stat('check', 'Hantaran setiap rider', num(avg(r => r.drops), 1), 'purata hari ini')}${stat('star', 'Rating armada', num(avg(r => r.rating), 2), 'daripada pelanggan')}${stat('battery', 'Purata bateri', Math.round(avg(r => r.bat)) + '%', low ? `${low} di bawah 20%` : 'tiada di bawah 20%')}</div>
    <div class="fchips" role="group" aria-label="Tapis status">${[['all', 'Semua', R.length], ...Object.keys(RSTATE).map(s => [s, RSTATE[s][0], n(s)])].map(([v, t, k]) => `<button class="chip b" data-act="rstate:${v}" aria-pressed="${st === v}">${v === 'all' ? '' : `<i class="dot ${RSTATE[v][1]}"></i>`}${t}<b>${k}</b></button>`).join('')}</div>
    <div class="side"><div class="rgrid">${list.map(r => { const [i, t] = job(r); return `<article class="card rc" data-k="${r.id}"><div class="row">${avatar(r.name, RSTATE[r.state][1])}<div class="grow"><b>${esc(r.name)}</b><span>${Sim.hub(r.hub).nama} · ${r.kind}</span></div></div>
      <div class="kv3"><div><b>${r.drops}</b><span>hantaran</span></div><div><b>${rm(r.earned)}</b><span>upah</span></div><div><b>${num(r.rating, 2)}</b><span>rating</span></div></div>
      <div class="bat">${ico('battery')}${meter(r.bat / 100, r.bat < 20 ? 'bad' : '', `Bateri ${Math.round(r.bat)}%`)}<span>${Math.round(r.bat)}%</span></div>
      <p class="job">${i}<span>${t}</span></p>
      <div class="row btns"><button class="btn sm" data-act="shift:${r.id}">${r.ending ? 'Batal tamat' : r.on ? 'Tamat syif' : 'Mula syif'}</button><button class="btn sm ghost" data-act="rider:${r.id}" aria-label="Profil ${esc(r.name)}">Profil</button></div></article>`; }).join('') || `<div class="card">${empty('Tiada rider sepadan', 'Cuba status atau nama lain.')}</div>`}</div>
      <section class="card fl">${head('Armada ikut hab', 'Siapa di mana sekarang')}${CONFIG.hab.filter(h => UI.hub === 'all' || h.id === UI.hub).map(h => { const f = fleet(h.id); return `<div class="frow"><p class="row sp"><b>${h.nama}</b><span class="mut">${f.reduce((s, x) => s + x.v, 0)} rider</span></p>${stack(f)}</div>`; }).join('')}${legend(Object.values(RSTATE).map(([t, c]) => [c, t]))}</section></div>`;
  },
});
