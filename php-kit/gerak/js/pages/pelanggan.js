const SEG = { vip: 'VIP', kerap: 'Kerap', baharu: 'Baharu', biasa: 'Biasa', tidur: 'Tidak aktif' };
const segOf = c => c.last > 30 ? 'tidur' : c.spend >= 700 ? 'vip' : c.orders >= 12 ? 'kerap' : c.orders <= 2 ? 'baharu' : 'biasa';
const lastT = d => d === 0 ? 'Hari ini' : d === 1 ? 'Semalam' : `${d} hari lepas`;
INPUT.cq = v => { UI.q.cq = v; UI.q.cn = 20; render(); };
ACT.cseg = v => { UI.q.cseg = v; UI.q.cn = 20; render(); };
ACT.csort = v => { UI.q.csort = v; render(); };
ACT.cmore = () => { UI.q.cn = (UI.q.cn || 20) + 20; render(); };
ACT.cust = id => Dialog.open(() => {
  const c = Sim.S.customers.find(x => x.id === id), o = [...Sim.S.orders, ...Sim.S.done].filter(x => x.cust === id).sort((a, b) => b.t0 - a.t0), h = Sim.nearestHub(c.home);
  return dlgHead(esc(c.name), `${c.id} · ${area(c.area)}`) + `<div class="dlg-b"><div class="row wrap"><span class="chip">${SEG[segOf(c)]}</span><span class="mut">Hab terdekat: ${h ? h.nama : 'tiada yang dibuka'}</span></div>
    <div class="kv3"><div><b>${c.orders}</b><span>pesanan</span></div><div><b>${rm(c.spend, 2)}</b><span>jumlah belanja</span></div><div><b>${rm(c.orders ? c.spend / c.orders : 0, 2)}</b><span>purata troli</span></div></div>
    <p class="mut row">${ico('clock')}Pesanan terakhir: ${lastT(c.last)}</p><h3>Pesanan hari ini</h3>${o.length ? o.map(x => `<button class="lrow" data-k="${x.id}" data-act="order:${x.id}"><div class="grow"><b>${x.id}</b><span>${jam(x.t0)} · ${x.items} barang · ${rm(x.total, 2)}</span></div>${chip(STATE[x.state])}</button>`).join('') : empty('Tiada pesanan sejak halaman dibuka')}</div>`;
});

page('pelanggan', {
  title: 'Pelanggan',
  render() {
    const A = Sim.S.customers.filter(c => c.orders), q = (UI.q.cq || '').trim().toLowerCase(), sg = UI.q.cseg || 'all', so = UI.q.csort || 'spend', lim = UI.q.cn || 20;
    const list = A.filter(c => (sg === 'all' || segOf(c) === sg) && (!q || c.name.toLowerCase().includes(q) || area(c.area).toLowerCase().includes(q))).sort((a, b) => so === 'last' ? a.last - b.last : b[so] - a[so]);
    const tot = A.reduce((s, c) => s + c.spend, 0), n = A.reduce((s, c) => s + c.orders, 0);
    return `<header class="pg-h"><div><h1>Pelanggan</h1><p><b>${num(A.length)}</b> pelanggan · <b>${A.filter(c => c.last === 0).length}</b> memesan hari ini</p></div>
      <div class="tools">${searchBox('cq', UI.q.cq || '', 'Nama atau kawasan')}${segmented('csort', [['spend', 'Belanja'], ['orders', 'Pesanan'], ['last', 'Terkini']], so, 'Susun ikut')}</div></header>
    <div class="stats">${stat('pelanggan', 'Pelanggan', num(A.length), 'pernah memesan', 1)}${stat('refresh', 'Memesan semula', Math.round(A.filter(c => c.orders > 1).length / A.length * 100) + '%', 'lebih daripada sekali')}${stat('money', 'Belanja setiap pelanggan', rm(tot / A.length), 'sepanjang masa')}${stat('cart', 'Purata troli', rm(tot / n, 2), 'setiap pesanan')}</div>
    <div class="fchips" role="group" aria-label="Tapis kumpulan">${[['all', 'Semua'], ...Object.entries(SEG)].map(([v, t]) => `<button class="chip b" data-act="cseg:${v}" aria-pressed="${sg === v}">${t}<b>${v === 'all' ? A.length : A.filter(c => segOf(c) === v).length}</b></button>`).join('')}</div>
    <section class="card tbl"><div class="scroll"><table><thead><tr><th>Pelanggan</th><th class="hm">Kawasan</th><th class="hm">Kumpulan</th><th class="r hm">Pesanan</th><th class="r">Belanja</th><th class="r">Terakhir</th></tr></thead><tbody>
      ${list.slice(0, lim).map(c => `<tr data-k="${c.id}"><td><button class="link row" data-act="cust:${c.id}">${avatar(c.name)}<b>${esc(c.name)}</b></button></td><td class="hm">${area(c.area)}</td><td class="hm"><span class="chip s">${SEG[segOf(c)]}</span></td><td class="r hm">${c.orders}</td><td class="r">${rm(c.spend, 2)}</td><td class="r">${lastT(c.last)}</td></tr>`).join('') || `<tr><td colspan="6">${empty('Tiada pelanggan sepadan', 'Cuba nama atau kumpulan lain.')}</td></tr>`}</tbody></table></div>
      ${list.length > lim ? `<button class="btn more" data-act="cmore">Tunjuk 20 lagi (${list.length - lim} berbaki)</button>` : ''}</section>`;
  },
});
