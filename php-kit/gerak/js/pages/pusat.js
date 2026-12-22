const FEED = { pesan: 'cart', ambil: 'route', sampai: 'check', lewat: 'alert', stok: 'box' };
const flight = hub => { const o = Sim.inHub(Sim.S.orders, hub), n = s => o.filter(x => x.state === s).length; return [{ t: 'Baharu', c: 'c1', v: n('new') }, { t: 'Dibungkus', c: 'c2', v: n('packing') }, { t: 'Siap', c: 'c3', v: n('ready') }, { t: 'Dalam perjalanan', c: 'c4', v: n('way') }]; };
const mapTools = () => `<div class="mtools"><button data-act="zin" aria-label="Zum masuk">${ico('plus')}</button><button data-act="zout" aria-label="Zum keluar">${ico('minus')}</button><button data-act="flat" class="${MapView.flat ? '' : 'on'}" aria-pressed="${!MapView.flat}" aria-label="Paparan 3D">3D</button><button data-act="recentre" aria-label="Set semula pandangan">${ico('locate')}</button></div>`;

page('pusat', {
  title: 'Pusat Kawalan', short: 'Utama',
  enter() { MapView.mount($('#dashmap'), 'panel', id => id && ACT.rider(id)); },
  leave() { MapView.unmount(); },
  render() {
    const S = Sim.S, d = Sim.today(UI.hub), R = Sim.inHub(S.riders, UI.hub), rn = s => R.filter(r => r.state === s).length, fl = flight(UI.hub), act = fl.reduce((s, p) => s + p.v, 0);
    const wait = Sim.inHub(S.orders, UI.hub).filter(o => o.state === 'ready' && !o.rider).length, late = Sim.inHub(S.orders, UI.hub).filter(Sim.isLate).length, road = R.filter(r => ['deliver', 'pickup', 'return'].includes(r.state)).length;
    const h = d.hour, greet = h < 5 || h >= 19 ? 'Selamat malam' : h < 12 ? 'Selamat pagi' : h < 14 ? 'Selamat tengah hari' : 'Selamat petang';
    const f = S.t / 60 - h, proj = d.revHour.slice(0, h + 1).map((v, i) => i === h ? (f > .25 ? v / f : d.revHour[h - 1] || v) : v);
    const feed = UI.hub === 'all' ? S.feed : S.feed.filter(x => x.order && Sim.order(x.order)?.hub === UI.hub);
    const bins = d.bins.slice(4, 32), late2 = i => i + 4 >= S.promise;
    return `<header class="pg-h"><div><h1>${greet}, ${esc(UI.user)}</h1><p><b>${road}</b> rider di jalan · <b>${act}</b> pesanan aktif · ${late ? `<b class="t-bad">${late} lewat</b>` : 'tiada yang lewat'}</p></div>
      <div class="pills"><span class="chip"><i class="dot c4"></i>${rn('deliver')} sedang menghantar</span><span class="chip"><i class="dot c0"></i>${rn('hub')} bebas di hab</span><button class="chip ${wait ? 'warn' : ''}" data-act="go:pesanan">${ico('pesanan')}${wait} menunggu rider</button></div></header>
    <div class="dash">
      <div class="dl">
        <section class="card lime">
          <svg class="deco" viewBox="0 0 200 200" aria-hidden="true"><path d="M160 40h-54a48 48 0 0 0 0 96h54V94"/><circle cx="110" cy="88" r="13"/></svg>
          <div class="row sp"><span class="row">${ico('money')}Jualan hari ini</span>${delta(d.delta)}</div>
          <p class="hero">${roll(rm(d.rev))}</p><p class="cmp">${rm(d.yday.rev)} waktu sama semalam</p>
          ${spark(proj, `Jualan mengikut jam, terkini kadar ${rm(proj[proj.length - 1])} sejam`)}
          <div class="tri"><div><b>${num(d.n)}</b><span>Pesanan</span></div><div><b>${rm(d.basket, 2)}</b><span>Purata troli</span></div><div><b>${num(d.done)}</b><span>Dihantar</span></div></div>
        </section>
        <div class="two">
          <section class="card mini"><p class="lbl">${ico('clock')}Purata hantar</p><p class="big">${num(d.avg, 1)}<small>min</small></p>
            ${columns(bins.map((v, i) => ({ v, c: late2(i) ? 'c3' : '', tip: `${i + 4}–${i + 5} min: ${v} pesanan` })), { max: Math.max(...bins, 1), axis: false, cls: 'thin', label: `Taburan masa hantar, purata ${num(d.avg, 1)} minit` })}
            <p class="foot">Janji ${S.promise} min</p></section>
          <section class="card mini"><p class="lbl">${ico('target')}Tepat masa</p>${ringPct(d.ontime, `${num(d.ontime, 1)} peratus tepat masa`)}<p class="big">${num(d.ontime, 1)}<small>%</small></p><p class="foot">${late ? late + ' sedang lewat' : 'Semua aktif ikut masa'}</p></section>
        </div>
      </div>
      <section class="card mapc">${head(`${esc(CONFIG.bandar)}, langsung`, `Seret untuk pusing · ${SENTUH ? 'dua jari' : 'Ctrl + tatal'} untuk zum`, `<a class="btn sm" href="#/peta">Buka peta${ico('out')}</a>`)}
        <div class="map" id="dashmap" data-keep></div>
        ${legend([['c4', 'Menghantar', rn('deliver')], ['c2', 'Ambil', rn('pickup')], ['c3', 'Balik', rn('return')], ['c0', 'Di hab', rn('hub')]])}${mapTools()}</section>
      <section class="card disp">${head('Penghantaran', 'Barisan dan aktiviti terkini', '<a class="btn sm" href="#/pesanan">Papan</a>')}
        ${stack(fl.map(p => ({ ...p, big: 1 })))}${legend(fl.map(p => [p.c, p.t, p.v]))}
        <ul class="feed">${feed.slice(0, 14).map(x => `<li data-k="${x.id}"><span class="sq ${x.kind}">${ico(FEED[x.kind])}</span>${x.order ? `<button data-act="order:${x.order}">${esc(x.text)}</button>` : `<span>${esc(x.text)}</span>`}<time>${jam(x.t)}</time></li>`).join('') || `<li>${empty('Belum ada aktiviti')}</li>`}</ul></section>
      <div class="low"><section class="card hrs">${head('Pesanan ikut jam', 'Hari ini berbanding semalam', legend([['c4', 'Hari ini'], ['cx', 'Semalam']]))}
        ${columns(d.byHour.map((v, i) => ({ v, ghost: d.yday.byHour[i], x: i % 3 ? '' : String(i).padStart(2, '0'), tip: `${String(i).padStart(2, '0')}:00\n${i <= h ? `Hari ini ${v}\n` : ''}Semalam ${d.yday.byHour[i]}` })), { label: `Pesanan setiap jam. Jumlah hari ini ${d.n}` })}</section>
      <section class="card gau">${head('Masa penghantaran', `Purata hari ini, janji ${S.promise} minit`)}${gauge(d.avg, S.promise)}<p class="note">${d.avg <= S.promise ? `${num(S.promise - d.avg, 1)} minit lebih awal daripada janji` : `${num(d.avg - S.promise, 1)} minit melebihi janji`}</p></section>
      <section class="card don">${head('Pesanan aktif', 'Di mana mereka sekarang')}<div class="row dw">${donut(fl, act, 'aktif', fl.map(p => `${p.t} ${p.v}`).join(', '))}${legend(fl.map(p => [p.c, p.t, p.v]))}</div></section></div>
    </div>`;
  },
});
