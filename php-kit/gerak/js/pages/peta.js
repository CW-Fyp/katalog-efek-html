ACT.mstate = s => { UI.q.mapState = UI.q.mapState === s ? null : s; render(); };
ACT.msel = id => { UI.q.sel = UI.q.sel === id ? null : id; MapView.track(UI.q.sel); render(); };
ACT.mfollow = () => { MapView.track(MapView.following ? null : UI.q.sel); render(); };

page('peta', {
  title: 'Peta Langsung', short: 'Peta',
  enter() { MapView.mount($('#bigmap'), 'full', id => { UI.q.sel = id; if (!id) MapView.track(null); render(); }); if (UI.q.sel) MapView.track(UI.q.sel); },
  leave() { MapView.unmount(); UI.q.sel = null; },
  render() {
    const R = Sim.inHub(Sim.S.riders, UI.hub), n = s => R.filter(r => r.state === s).length, st = UI.q.mapState, rank = ['deliver', 'pickup', 'return', 'hub'];
    const list = R.filter(r => r.state !== 'off' && (!st || r.state === st)).sort((a, b) => rank.indexOf(a.state) - rank.indexOf(b.state) || a.name.localeCompare(b.name));
    const r = UI.q.sel && Sim.rider(UI.q.sel), o = r?.order && Sim.order(r.order);
    return `<h1 class="vh">Peta Langsung</h1><div class="map" id="bigmap" data-keep></div>
      <section class="card float left"><div class="fchips" role="group" aria-label="Tapis rider">${rank.map(s => `<button class="chip" data-act="mstate:${s}" aria-pressed="${st === s}"><i class="dot ${RSTATE[s][1]}"></i>${{ pickup: 'Ambil', return: 'Balik' }[s] || RSTATE[s][0]}<b>${n(s)}</b></button>`).join('')}</div>
        <ul class="rl">${list.map(x => { const q = x.order && Sim.order(x.order); return `<li data-k="${x.id}"><button class="lrow ${x.id === UI.q.sel ? 'on' : ''}" data-act="msel:${x.id}">${avatar(x.name, RSTATE[x.state][1])}<div class="grow"><b>${esc(x.name)}</b><span>${x.state === 'deliver' ? `${q.id} · ${area(q.area)}` : RSTATE[x.state][0] + ' ' + (x.state === 'pickup' ? q.id : Sim.hub(x.hub).nama)}</span></div>${x.path ? `<span class="mut">${seg((x.path.len - x.d) / x.v)}</span>` : ''}</button></li>`; }).join('') || `<li>${empty('Tiada rider dalam status ini')}</li>`}</ul></section>
      ${r && r.state !== 'off' ? `<section class="card float sel"><div class="row">${avatar(r.name, RSTATE[r.state][1])}<div class="grow"><b>${esc(r.name)}</b><span class="mut">${RSTATE[r.state][0]} · bateri ${Math.round(r.bat)}%</span></div><button class="icb" data-act="msel:${r.id}" aria-label="Tutup">${ico('x')}</button></div>
        ${r.path ? `<div class="bat">${meter(r.d / r.path.len, RSTATE[r.state][1])}<span>${seg((r.path.len - r.d) / r.v)}</span></div>` : ''}
        ${o ? `<p class="mut">${o.id} untuk ${esc(o.name)}, ${area(o.area)}</p>` : ''}
        <div class="row btns"><button class="btn sm" data-act="mfollow" aria-pressed="${!!MapView.following}">${ico('locate')}${MapView.following ? 'Henti ikut' : 'Ikut'}</button>${o ? `<button class="btn sm" data-act="order:${o.id}">Pesanan</button>` : ''}<button class="btn sm" data-act="rider:${r.id}">Profil</button></div></section>` : ''}
      ${mapTools()}`;
  },
});
