ACT.arange = v => { UI.q.arange = +v; render(); };
page('analitik', {
  title: 'Analitik',
  render() {
    const D = UI.q.arange || 30, a = Sim.range(UI.hub, D), b = Sim.range(UI.hub, D, D), pc = (x, y) => (x / y - 1) * 100;
    const every = D === 7 ? 1 : D === 30 ? 5 : 15, xs = a.days.map((d, i) => [i, tarikh(d.date)]).filter(([i]) => (a.days.length - 1 - i) % every === 0);
    const b2 = []; for (let i = 4; i < 32; i += 2) b2.push({ i, v: a.bins[i] + a.bins[i + 1] }); const tot = a.bins.reduce((s, v) => s + v, 0), P = Sim.S.promise;
    const mx = Math.max(...Sim.HOURLY) * Math.max(...Sim.DAYF), wk = a.n / D / Sim.HOURLY.reduce((s, v) => s + v, 0);
    return `<header class="pg-h"><div><h1>Analitik</h1><p>${tarikh(a.days[0].date)} hingga ${tarikh(a.days[a.days.length - 1].date)}, berbanding ${D} hari sebelumnya</p></div><div class="tools">${segmented('arange', [[7, '7 hari'], [30, '30 hari'], [90, '90 hari']], D, 'Tempoh')}</div></header>
    <div class="stats">${stat('pesanan', 'Pesanan', num(a.n), delta(pc(a.n, b.n)), 1)}${stat('money', 'Jualan', rm(a.rev), delta(pc(a.rev, b.rev)))}${stat('clock', 'Purata hantar', num(a.mins, 1) + ' min', delta(a.mins - b.mins, false, ' min'))}${stat('target', 'Tepat masa', num(a.ontime, 1) + '%', delta(a.ontime - b.ontime, true, ' mata'))}</div>
    <div class="g21"><section class="card">${head('Pesanan setiap hari', 'Tempoh ini berbanding tempoh sebelumnya', legend([['c4', 'Tempoh ini'], ['cl', 'Sebelumnya']]))}
      ${lines(a.days.map(d => d.n), b.days.map(d => d.n), { label: `Pesanan setiap hari, purata ${num(a.n / D)}`, xs, tips: a.days.map((d, i) => `${HARI[d.date.getDay()]}, ${tarikh(d.date)}\n${num(d.n)} pesanan · ${rm(d.rev)}\nSebelumnya ${num(b.days[i].n)}`) })}</section>
      <section class="card">${head('Berapa lama penghantaran', 'Bahagian pesanan ikut minit')}
      ${columns(b2.map(x => ({ v: x.v / tot * 100, c: x.i >= P ? 'c3' : '', x: x.i % 4 ? '' : x.i, tip: `${x.i}–${x.i + 2} min: ${num(x.v / tot * 100, 1)}%` })), { fmt: v => v + '%', label: `Taburan masa hantar, ${num(a.ontime, 1)}% dalam ${P} minit`, ref: P > 4 && P < 32 ? { at: (P - 4) / 28, t: `Janji ${P} min` } : null })}</section></div>
    <div class="g12"><section class="card">${head('Tepat masa ikut hab', `Sampai dalam ${P} minit`)}<ul class="hb">${Object.entries(a.hubs).map(([id, h]) => { const v = h.ok / h.n * 100; return `<li><span>${Sim.hub(id).nama}</span>${meter(v / 100, 'fat', `${num(v, 1)}%`)}<b>${num(v, 1)}%</b></li>`; }).join('')}</ul></section>
      <section class="card">${head('Bila orang memesan', 'Purata pesanan setiap jam')}<div class="heat" role="img" aria-label="Paling sibuk ${HARI[Sim.DAYF.indexOf(Math.max(...Sim.DAYF))]} sekitar ${Sim.HOURLY.indexOf(Math.max(...Sim.HOURLY))}:00">${[1, 2, 3, 4, 5, 6, 0].map(d => `<div class="hr"><span>${HARI[d]}</span>${Sim.HOURLY.map((v, h) => { const n = v * Sim.DAYF[d]; return `<i style="--v:${(n / mx).toFixed(2)}" data-tip="${HARI[d]} ${String(h).padStart(2, '0')}:00\n${num(n * wk)} pesanan"></i>`; }).join('')}</div>`).join('')}<div class="hr hx"><span></span>${Sim.HOURLY.map((_, h) => `<b>${h % 3 ? '' : String(h).padStart(2, '0')}</b>`).join('')}</div></div>
      <p class="hkey"><span>Kurang</span>${[.05, .25, .5, .75, 1].map(v => `<i style="--v:${v}"></i>`).join('')}<span>Lebih</span></p></section></div>`;
  },
});
