const LOW = 15;
ACT.hopen = id => { const h = Sim.hub(id); h.open = !h.open; toast(h.open ? `Hab ${h.nama} menerima pesanan semula` : `Hab ${h.nama} ditutup. Pesanan baru dihantar ke hab lain.`); render(); };
ACT.restock = (id, p) => { const h = Sim.hub(id), x = CONFIG.produk.find(k => k.id === p); h.stock[p] += 60; toast(`60 unit ${x.nama} ditambah di ${h.nama}`); render(); };

page('hab', {
  title: 'Hab',
  render() {
    const H = Sim.S.hubs.filter(h => UI.hub === 'all' || h.id === UI.hub), low = H.flatMap(h => CONFIG.produk.filter(p => h.stock[p.id] < LOW).map(p => ({ h, p, n: h.stock[p.id] }))).sort((a, b) => a.n - b.n);
    const busy = H.map(h => Sim.S.orders.filter(o => o.hub === h.id && ['new', 'packing', 'ready'].includes(o.state)).length);
    return `<header class="pg-h"><div><h1>Hab</h1><p><b>${H.filter(h => h.open).length}</b> daripada ${H.length} hab dibuka · <b>${busy.reduce((a, b) => a + b, 0)}</b> pesanan sedang disiapkan</p></div></header>
    <div class="hgrid">${H.map((h, i) => { const d = Sim.today(h.id), r = Sim.S.riders.filter(x => x.hub === h.id), load = busy[i] / h.cap; return `<section class="card hc" data-k="${h.id}">
      ${head(h.nama, `<span class="mono">${h.id}</span> · ${h.open ? 'Menerima pesanan' : 'Ditutup buat sementara'}`, toggle('hopen:' + h.id, h.open, `Hab ${h.nama} menerima pesanan`))}
      <div class="kv3"><div><b>${num(d.n)}</b><span>pesanan</span></div><div><b>${num(d.avg, 1)}</b><span>min purata</span></div><div><b>${num(d.ontime, 1)}%</b><span>tepat masa</span></div></div>
      <p class="row sp mut"><span>Beban pembungkusan</span><span>${busy[i]} / ${h.cap} pesanan</span></p>${meter(load, load > .85 ? 'bad' : load > .6 ? 'c3' : '', `Beban ${Math.round(load * 100)}%`)}
      <p class="row sp mut"><span>Rider</span><span>${r.filter(x => x.state === 'hub').length} bebas · ${r.filter(x => x.on).length} dalam syif</span></p>${stack(fleet(h.id))}
      <p class="row sp mut"><span>Jualan hari ini</span><b>${rm(d.rev)}</b></p></section>`; }).join('')}</div>
    <div class="g2"><section class="card tbl">${head('Stok rendah', `Barang yang tinggal kurang daripada ${LOW} unit`, low.length ? `<span class="chip">${low.length} barang</span>` : '')}
      ${low.length ? `<ul class="list">${low.slice(0, 10).map(x => `<li data-k="${x.h.id + x.p.id}"><span class="sq">${ico('box')}</span><div class="grow"><b>${x.p.nama}</b><span>${x.h.nama}</span></div><span class="t-warn">${x.n} tinggal</span><button class="btn sm" data-act="restock:${x.h.id}:${x.p.id}" aria-label="Tambah 60 unit ${x.p.nama} di ${x.h.nama}">Tambah 60</button></li>`).join('')}</ul>` : empty('Semua stok mencukupi', 'Barang yang hampir habis akan muncul di sini.')}</section>
      <section class="card">${head('Pesanan hari ini ikut hab', 'Jumlah sejak tengah malam')}<ul class="hb">${H.map(h => { const v = Sim.today(h.id).n, mx = Math.max(...H.map(k => Sim.today(k.id).n), 1); return `<li><span>${h.nama}</span>${meter(v / mx, 'fat')}<b>${num(v)}</b></li>`; }).join('')}</ul></section></div>`;
  },
});
