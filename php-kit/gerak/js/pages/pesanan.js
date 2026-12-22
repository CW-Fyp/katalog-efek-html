const COLS4 = [['new', 'Baharu', 'Menunggu diterima', 'c1'], ['packing', 'Dibungkus', 'Sedang disiapkan di hab', 'c2'], ['way', 'Dalam perjalanan', 'Sudah dengan rider', 'c4'], ['done', 'Sampai', 'Hantaran terkini', 'c0']];
const colOf = o => o.state === 'ready' ? 'packing' : o.state;
INPUT.oq = v => { UI.q.oq = v; render(); };
ACT.oview = v => { UI.q.oview = v; render(); };
ACT.olate = () => { UI.q.olate = !UI.q.olate; render(); };

function orderCard(o) {
  const r = o.rider && Sim.rider(o.rider), el = o.state === 'done' ? o.mins : Sim.S.t - o.t0, late = Sim.isLate(o);
  return `<article class="ocard" data-k="${o.id}" ${o.state !== 'done' ? 'data-drag' : ''} data-id="${o.id}"><button class="cover" data-act="order:${o.id}" aria-label="Buka ${o.id}, ${esc(o.name)}"></button>
    <div class="row sp"><span class="mono">${o.id}</span>${o.state === 'ready' ? `<span class="chip s">${r ? 'Rider menuju hab' : 'Siap, tunggu rider'}</span>` : ''}<time class="mono">${jam(o.state === 'done' ? o.doneAt : o.t0)}</time></div>
    <div class="row">${avatar(o.name)}<div class="grow"><b>${esc(o.name)}</b><span>${area(o.area)} · ${o.hub}</span></div></div>
    <div class="row sp"><span class="mut row">${ico('pesanan')}${o.items} barang</span><b>${rm(o.total, 2)}</b></div>
    <div class="bat">${meter(el / Sim.S.promise, late ? 'bad' : el / Sim.S.promise > .8 ? 'c3' : '')}<span>${o.state === 'way' ? 'ETA ' + seg(Sim.eta(o)) : seg(el)}</span></div>
    ${r ? `<div class="row rd-r">${avatar(r.name)}<span class="grow">${esc(r.name)}</span>${late ? '<span class="chip late s">Lewat</span>' : ''}</div>` : ''}</article>`;
}

page('pesanan', {
  title: 'Pesanan',
  enter() {
    const el = $('#main'); let d = null, telan = false;
    const lajur = (x, y) => document.elementFromPoint(x, y)?.closest('.bcol');
    const tanda = c => document.querySelectorAll('.bcol').forEach(x => x.classList.toggle('over', x === c));
    // Satu cara untuk tetikus dan sentuh: tetikus terus seret; jari tekan lama dahulu supaya tatal masih jalan.
    const angkat = () => {
      const c = d.card, b = c.getBoundingClientRect();
      UI.drag = true; d.ghost = c.cloneNode(true); d.ghost.classList.add('ghost'); d.ghost.style.width = b.width + 'px';
      d.dx = d.x - b.left; d.dy = d.y - b.top; c.classList.add('drag'); document.body.append(d.ghost); letak(d.x, d.y); navigator.vibrate?.(15);
    };
    const letak = (x, y) => { d.ghost.style.transform = `translate(${x - d.dx}px,${y - d.dy}px) rotate(2deg)`; };
    const gerak = e => {
      if (!d || e.pointerId !== d.p) return;
      const jauh = Math.hypot(e.clientX - d.x, e.clientY - d.y);
      if (!d.ghost) { if (e.pointerType === 'mouse') { if (jauh > 6) angkat(); else return; } else { if (jauh > 10) tamat(); return; } }
      letak(e.clientX, e.clientY); tanda(lajur(e.clientX, e.clientY));
      const papan = $('.board'); // telefon: seret ke tepi untuk capai lajur lain
      if (papan && e.clientX > innerWidth - 36) papan.scrollLeft += 18; else if (papan && e.clientX < 36) papan.scrollLeft -= 18;
      if (e.clientY > innerHeight - 90) scrollBy(0, 14); else if (e.clientY < 90) scrollBy(0, -14);
    };
    const tamat = e => {
      if (!d) return;
      const { id, ghost, card, masa } = d; d = null; clearTimeout(masa);
      if (!ghost) return;
      ghost.remove(); card.classList.remove('drag'); tanda(null); UI.drag = false; telan = true; setTimeout(() => telan = false, 50);
      const c = e?.type === 'pointerup' && lajur(e.clientX, e.clientY), o = c && Sim.order(id);
      if (o) jatuh(o, c.dataset.col);
      render();
    };
    const jatuh = (o, to) => {
      const from = colOf(o), seq = COLS4.map(x => x[0]); if (from === to) return;
      if (seq.indexOf(to) !== seq.indexOf(from) + 1) toast('Gerakkan pesanan satu langkah ke hadapan pada satu masa.');
      else if (to === 'packing') Sim.accept(o);
      else if (to === 'way') toast(o.rider ? 'Rider sudah dipilih dan sedang balik ke hab.' : Sim.assign(o) ? `${Sim.rider(o.rider).name} ambil ${o.id}` : 'Tiada rider bebas di hab ini sekarang.');
      else if (Sim.deliver(o)) toast(`${o.id} ditanda sampai`);
    };
    const ev = {
      pointerdown: e => {
        const card = e.target.closest('.ocard[data-drag]'); if (!card || e.button || d) return;
        d = { card, id: card.dataset.id, x: e.clientX, y: e.clientY, p: e.pointerId };
        if (e.pointerType !== 'mouse') d.masa = setTimeout(angkat, 300);
      },
      touchmove: e => { if (d?.ghost) e.preventDefault(); },
      contextmenu: e => { if (e.target.closest('.ocard')) e.preventDefault(); },
      dragstart: e => e.preventDefault(),
    };
    for (const k in ev) el.addEventListener(k, ev[k], { passive: false });
    const klik = e => { if (telan) { e.stopPropagation(); e.preventDefault(); } };
    addEventListener('pointermove', gerak); addEventListener('pointerup', tamat); addEventListener('pointercancel', tamat); addEventListener('click', klik, true);
    this.tutup = () => { tamat(); for (const k in ev) el.removeEventListener(k, ev[k]); removeEventListener('pointermove', gerak); removeEventListener('pointerup', tamat); removeEventListener('pointercancel', tamat); removeEventListener('click', klik, true); };
  },
  leave() { this.tutup(); UI.drag = false; },
  render() {
    const q = (UI.q.oq || '').trim().toLowerCase(), all = Sim.inHub([...Sim.S.orders].reverse(), UI.hub).concat(Sim.inHub(Sim.S.done, UI.hub));
    const list = all.filter(o => (!UI.q.olate || Sim.isLate(o)) && (!q || [o.id, o.name, area(o.area)].some(s => s.toLowerCase().includes(q)))), table = UI.q.oview === 'jadual';
    const wait = all.filter(o => o.state === 'ready' && !o.rider).length;
    return `<header class="pg-h"><div><h1>Pesanan</h1><p>${SENTUH ? 'Tekan lama lalu seret' : 'Seret'} kad untuk gerakkan pesanan · ${wait ? `<b>${wait}</b> menunggu rider` : 'tiada yang menunggu rider'}</p></div>
      <div class="tools">${searchBox('oq', UI.q.oq || '', 'Cari pesanan')}<button class="chip b" data-act="olate" aria-pressed="${!!UI.q.olate}">${ico('clock')}Lewat</button>${segmented('oview', [['papan', ico('board') + 'Papan'], ['jadual', ico('table') + 'Jadual']], table ? 'jadual' : 'papan', 'Paparan')}</div></header>
    ${table ? `<section class="card tbl"><div class="scroll"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th class="hm">Hab</th><th>Status</th><th class="hm">Rider</th><th class="r hm">Barang</th><th class="r">Jumlah</th><th class="r">Masa</th></tr></thead><tbody>
      ${list.slice(0, 60).map(o => `<tr data-k="${o.id}"><td><button class="link mono" data-act="order:${o.id}">${o.id}</button></td><td><b>${esc(o.name)}</b><span>${area(o.area)}</span></td><td class="hm">${Sim.hub(o.hub).nama}</td><td>${chip(STATE[o.state])}${Sim.isLate(o) ? ' <span class="chip late s">Lewat</span>' : ''}</td><td class="hm">${o.rider ? esc(Sim.rider(o.rider).name) : '<span class="mut">Belum ada</span>'}</td><td class="r hm">${o.items}</td><td class="r">${rm(o.total, 2)}</td><td class="r">${o.state === 'done' ? seg(o.mins) : seg(Sim.S.t - o.t0)}</td></tr>`).join('') || `<tr><td colspan="8">${empty('Tiada pesanan sepadan', 'Cuba buang penapis atau carian.')}</td></tr>`}</tbody></table></div></section>`
    : `<div class="board">${COLS4.map(([id, t, sub, c]) => { let l = list.filter(o => colOf(o) === id); const jam0 = o => o.state === 'ready' && !o.rider ? o.t0 : Infinity;
      if (id === 'packing') l.sort((a, b) => jam0(a) - jam0(b) || 0); // yang paling lama menunggu rider di atas
      return `<section class="bcol" data-col="${id}" data-k="${id}" aria-label="${t}, ${l.length}"><header><div><h2><i class="dot ${c}"></i>${t}</h2><p>${sub}</p></div><b>${l.length}</b></header><div class="bl">${(id === 'done' ? l.slice(0, 20) : l).map(orderCard).join('') || empty(UI.q.olate || q ? 'Tiada padanan' : 'Kosong buat masa ini')}</div></section>`; }).join('')}</div>`}`;
  },
});
