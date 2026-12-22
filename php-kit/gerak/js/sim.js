// Enjin data demo: pesanan, rider, hab, pelanggan, bayaran. Tiada DOM di sini.
// Bila sambung ke pangkalan data sebenar, fail inilah yang diganti; halaman hanya baca Sim.S.

const City = (() => {
  const U = 10, RIVER = 18, COLS = 25, ROWS = 17, NORTH = 8;
  const X = c => (c - (COLS - 1) / 2) * U;
  const Z = r => r < NORTH ? (r - NORTH + 1) * U - RIVER / 2 : (r - NORTH) * U + RIVER / 2;
  const areaAt = (c, r) => CONFIG.kawasan.find(a => c >= a.c[0] && c < a.c[1] + 1 && r >= a.r[0] && r <= a.r[1]);

  // Laluan ikut jalan; menyeberang sungai hanya di jambatan.
  function path(a, b, alt) {
    let pts;
    if ((a.r < NORTH) !== (b.r < NORTH)) {
      const br = CONFIG.jambatan.reduce((m, k) => Math.abs(a.c - k) + Math.abs(b.c - k) < Math.abs(a.c - m) + Math.abs(b.c - m) ? k : m);
      pts = [[a.c, a.r], [br, a.r], [br, b.r], [b.c, b.r]];
    } else if (alt) {
      const k = b.c >= a.c ? Math.floor(b.c) : Math.ceil(b.c);
      pts = [[a.c, a.r], [k, a.r], [k, b.r], [b.c, b.r]];
    } else pts = [[a.c, a.r], [a.c, b.r], [b.c, b.r]];
    return measure(pts.map(([c, r]) => ({ x: X(c), z: Z(r) })));
  }
  function measure(pts) {
    const p = [pts[0]], s = [0];
    for (const q of pts.slice(1)) {
      const l = p[p.length - 1], d = Math.abs(q.x - l.x) + Math.abs(q.z - l.z);
      if (d > .01) { p.push(q); s.push(s[s.length - 1] + d); }
    }
    return { p, s, len: s[s.length - 1] };
  }
  const reverse = path => measure([...path.p].reverse());
  function at(path, d) {
    const { p, s } = path;
    if (d <= 0) return p[0];
    for (let i = 1; i < p.length; i++) if (d <= s[i]) {
      const f = (d - s[i - 1]) / (s[i] - s[i - 1]);
      return { x: p[i - 1].x + (p[i].x - p[i - 1].x) * f, z: p[i - 1].z + (p[i].z - p[i - 1].z) * f };
    }
    return p[p.length - 1];
  }
  return { U, RIVER, COLS, ROWS, NORTH, X, Z, areaAt, path, reverse, at };
})();

const Sim = (() => {
  const SPEED = 12;            // unit peta seminit
  const BINS = 46;             // histogram masa hantar, 1 minit setiap bin
  const HOURLY = [8, 4, 3, 2, 4, 10, 34, 74, 118, 142, 132, 130, 172, 162, 128, 120, 124, 160, 186, 198, 192, 166, 104, 48];
  const DAYF = [1.12, .9, .88, .93, .97, 1.1, 1.18]; // Ahad..Sabtu
  const BASKET = 18.4;
  const RESTOCK = 4;           // stok ditambah sendiri bila sampai tahap ini

  let seed = 20261;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const weighted = list => { let x = rnd(); return list.find(a => (x -= a.syer) < 0) || list[0]; };
  const between = (a, b) => a + rnd() * (b - a);
  const hubOf = id => S.hubs.find(h => h.id === id);
  const round2 = n => Math.round(n * 100) / 100;

  const S = {
    t: CONFIG.jamMula, auto: true, promise: CONFIG.janjiMinit,
    orders: [], done: [], riders: [], hubs: [], customers: [], feed: [], notifs: [], payouts: [],
    today: {}, yday: {}, history: [], nextId: 48210, spawnIn: .3,
  };

  // Taburan masa hantar sekitar purata m (log-normal + ekor kecil lewat), jumlah = 1
  const distCache = {};
  function dist(m) {
    const key = m.toFixed(1);
    if (distCache[key]) return distCache[key];
    const mu = Math.log(m * .96), sg = .26;
    const w = Array.from({ length: BINS }, (_, i) => Math.exp(-((Math.log(i + .5) - mu) ** 2) / (2 * sg * sg)) / (i + .5) + (i > 21 && i < 34 ? .0011 : 0));
    const sum = w.reduce((a, b) => a + b);
    return distCache[key] = w.map(v => v / sum);
  }

  const emptyDay = () => ({ rev: 0, n: 0, done: 0, byHour: Array(24).fill(0), revHour: Array(24).fill(0), bins: Array(BINS).fill(0), sum: 0 });

  function names() {
    const lists = [
      [['Aiman', 'Hafiz', 'Syafiq', 'Amir', 'Danish', 'Faris', 'Haziq', 'Iqbal', 'Khairul', 'Luqman', 'Nabil', 'Rizal', 'Syahmi', 'Zaki'], ['Hakim', 'Rahman', 'Zulkifli', 'Azman', 'Idris', 'Kamal', 'Osman', 'Salleh', 'Yusof', 'Halim']],
      [['Aisyah', 'Balqis', 'Farah', 'Hanis', 'Liyana', 'Maisarah', 'Nadia', 'Puteri', 'Qistina', 'Sofea', 'Umairah', 'Wani'], ['Ahmad', 'Hamid', 'Ismail', 'Jamal', 'Latif', 'Mansor', 'Razak', 'Samad', 'Talib']],
      [['Lim', 'Tan', 'Wong', 'Ng', 'Chong', 'Lee', 'Ooi', 'Teoh'], ['Wei Jie', 'Jia Hui', 'Kah Mun', 'Zi Xuan', 'Hui Min', 'Jun Hao', 'Mei Yee', 'Yi Ling']],
      [['Kavitha', 'Suresh', 'Priya', 'Dinesh', 'Anand', 'Shalini', 'Vikram', 'Divya'], ['Raj', 'Kumar', 'Nair', 'Pillai', 'Maniam', 'Ramesh', 'Gopal']],
      [['Jeffrey', 'Melissa', 'Ronny', 'Stella'], ['Anak Jugah', 'Gimbang', 'Lojuntin', 'Unggul']],
    ];
    const used = new Set();
    return () => {
      for (;;) {
        const x = rnd(), l = lists[x < .36 ? 0 : x < .66 ? 1 : x < .84 ? 2 : x < .95 ? 3 : 4];
        const n = pick(l[0]) + ' ' + pick(l[1]);
        if (!used.has(n)) { used.add(n); return n; }
      }
    };
  }

  function homeIn(area) {
    return { c: between(area.c[0] + .15, Math.min(area.c[1] + .85, City.COLS - 1.1)), r: Math.round(between(area.r[0], area.r[1])) };
  }

  function seedWorld() {
    const name = names();
    const kinds = ['Motosikal elektrik', 'E-basikal', 'Basikal kargo'];
    CONFIG.hab.forEach(h => {
      const stock = {};
      CONFIG.produk.forEach(p => stock[p.id] = Math.round(between(5, 120)));
      S.hubs.push({ ...h, open: true, cap: 14, stock, x: City.X(h.c), z: City.Z(h.r) });
      S.today[h.id] = emptyDay(); S.yday[h.id] = emptyDay();
    });
    for (let i = 0; i < 44; i++) {
      const h = S.hubs[i % 4], on = i < 36, drops = on ? Math.round(between(11, 25)) : 0;
      S.riders.push({
        id: 'R' + (101 + i), name: name(), hub: h.id, kind: pick(kinds), on, ending: false, state: on ? 'hub' : 'off',
        order: null, path: null, d: 0, v: SPEED, x: h.x, z: h.z, drops, earned: round2(drops * CONFIG.upahHantar), rating: round2(between(4.55, 4.96)), bat: between(38, 98), phone: '01' + pick([2, 3, 7, 9]) + '-555 ' + String(1000 + i * 37),
      });
    }
    for (let i = 0; i < 260; i++) {
      const area = weighted(CONFIG.kawasan), n = Math.max(1, Math.round(rnd() ** 2.4 * 70));
      S.customers.push({ id: 'P' + (1001 + i), name: name(), area: area.id, home: homeIn(area), orders: n, spend: round2(n * between(13, 26)), last: rnd() < .12 ? Math.round(between(31, 90)) : Math.round(rnd() ** 2 * 24) });
    }
    // Sejarah 180 hari setiap hab, hari terakhir = semalam
    const day0 = new Date(); day0.setHours(12, 0, 0, 0);
    for (let k = 180; k >= 1; k--) {
      const date = new Date(day0); date.setDate(date.getDate() - k);
      const base = 2480 * DAYF[date.getDay()] * (1 - k * .0011) * between(.95, 1.05);
      const hubs = {};
      CONFIG.hab.forEach((h, i) => {
        const n = Math.round(base * h.syer * between(.96, 1.04));
        hubs[h.id] = { n, rev: round2(n * BASKET * between(.97, 1.03)), mins: 13.6 + k * .006 + [.1, -.5, .7, -.2][i] + between(-.5, .5) };
      });
      S.history.push({ date, hubs });
    }
    // Semalam mengikut jam, dan hari ini sehingga jam mula
    const last = S.history[S.history.length - 1], tot = HOURLY.reduce((a, b) => a + b);
    CONFIG.hab.forEach(h => {
      const y = S.yday[h.id], d = S.today[h.id];
      for (let k = 0; k < 24; k++) {
        const v = Math.round(HOURLY[k] / tot * last.hubs[h.id].n * between(.94, 1.06));
        y.byHour[k] = v; y.revHour[k] = v * BASKET * between(.96, 1.04);
        const part = Math.min(1, Math.max(0, S.t / 60 - k));
        if (part) { const w = Math.round(HOURLY[k] * h.syer * between(.88, 1.02) * part); d.byHour[k] = w; d.revHour[k] = w * BASKET * between(.96, 1.04); d.n += w; d.rev += d.revHour[k]; }
      }
      dist(13.7).forEach((p, i) => { const v = Math.round(p * d.n); d.bins[i] = v; d.done += v; d.sum += v * (i + .5); });
      d.n = d.done;
    });
    // Bayaran minggu lepas
    const mon = new Date(day0); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7) - 7);
    const sun = new Date(mon); sun.setDate(sun.getDate() + 6);
    S.payWeek = { from: mon, to: sun };
    S.riders.forEach((r, i) => {
      const drops = Math.round(between(62, 134)), base = drops * CONFIG.upahHantar, bonus = drops > 110 ? 40 : drops > 90 ? 20 : 0, tips = round2(between(4, 38));
      S.payouts.push({ id: 'B' + (301 + i), rider: r.id, drops, base, bonus, tips, total: round2(base + bonus + tips), status: i === 7 ? 'dibayar' : 'menunggu' });
    });
    S.payWeeks = Array.from({ length: 8 }, (_, i) => {
      const d = new Date(mon); d.setDate(d.getDate() - (7 - i) * 7);
      return { date: d, total: i === 7 ? S.payouts.reduce((a, p) => a + p.total, 0) : Math.round(between(18600, 21400) * (.93 + i * .01)) };
    });
  }

  // ---- pesanan ----
  const feed = (kind, text, order) => { S.feed.unshift({ id: ++feed.n, t: S.t, kind, text, order }); S.feed.length = Math.min(S.feed.length, 40); };
  feed.n = 0;
  const notify = (kind, text, go) => { S.notifs.unshift({ id: ++notify.n, t: S.t, kind, text, go, read: false }); S.notifs.length = Math.min(S.notifs.length, 30); };
  notify.n = 0;
  const first = n => /^(Lim|Tan|Wong|Ng|Chong|Lee|Ooi|Teoh) /.test(n) ? n : n.split(' ')[0];

  function nearestHub(home) {
    const open = S.hubs.filter(h => h.open);
    let best = null, len = Infinity;
    for (const h of open) { const l = City.path(h, home).len; if (l < len) { len = l; best = h; } }
    return best;
  }

  // lines: [{id: produk, q}]. Pulangkan {order} atau {error}.
  function addOrder({ customer, name, area, lines }) {
    let cust = customer || S.customers.find(c => c.name.toLowerCase() === String(name || '').trim().toLowerCase() && c.area === area);
    const a = CONFIG.kawasan.find(k => k.id === (cust ? cust.area : area));
    if (!cust && !String(name || '').trim()) return { error: 'Isi nama pelanggan.' };
    if (!a) return { error: 'Pilih kawasan.' };
    lines = (lines || []).filter(l => l.q > 0);
    if (!lines.length) return { error: 'Pilih sekurang-kurangnya satu barang.' };
    const home = cust ? cust.home : homeIn(a), hub = nearestHub(home);
    if (!hub) return { error: 'Semua hab sedang ditutup. Buka satu hab dahulu.' };
    for (const l of lines) if (hub.stock[l.id] < l.q) return { error: `Stok ${CONFIG.produk.find(p => p.id === l.id).nama} di hab ${hub.nama} tinggal ${hub.stock[l.id]}.` };
    if (!cust) { cust = { id: 'P' + (1001 + S.customers.length), name: String(name).trim().slice(0, 40), area: a.id, home, orders: 0, spend: 0, last: 0 }; S.customers.push(cust); }

    lines = lines.map(l => ({ ...l, ...CONFIG.produk.find(p => p.id === l.id) }));
    lines.forEach(l => {
      hub.stock[l.id] -= l.q;
      if (hub.stock[l.id] <= RESTOCK) { hub.stock[l.id] += 60; feed('stok', `Stok ${l.nama} ditambah di ${hub.nama}`); }
    });
    const total = round2(lines.reduce((s, l) => s + l.harga * l.q, 0)), id = CONFIG.awalan + '-' + S.nextId++;
    const o = {
      id, cust: cust.id, name: cust.name, area: a.id, hub: hub.id, lines, items: lines.reduce((s, l) => s + l.q, 0), total,
      t0: S.t, state: 'new', acceptAt: S.t + between(.4, 1.1), readyAt: 0, pickedAt: 0, rider: null, warned: false,
      path: City.path(hub, home, S.nextId % 2),
    };
    S.orders.push(o);
    cust.orders++; cust.spend = round2(cust.spend + total); cust.last = 0;
    const d = S.today[hub.id], h = Math.floor(S.t / 60) % 24;
    d.n++; d.rev += total; d.byHour[h]++; d.revHour[h] += total;
    feed('pesan', `${first(cust.name)} pesan ${o.items} barang`, id);
    return { order: o };
  }

  function spawn() {
    let c; do c = pick(S.customers); while (c.last > 30 && rnd() < .9);
    const hub = nearestHub(c.home);
    if (!hub) return;
    const n = 1 + Math.floor(rnd() * rnd() * 6), stock = CONFIG.produk.filter(p => hub.stock[p.id] > RESTOCK), lines = [];
    for (let i = 0; i < n && stock.length; i++) lines.push({ id: stock.splice(Math.floor(rnd() * stock.length), 1)[0].id, q: rnd() < .25 ? 2 : 1 });
    addOrder({ customer: c, lines });
  }

  function accept(o) { if (o.state !== 'new') return; o.state = 'packing'; o.readyAt = S.t + 4.3 + Math.min(o.items, 10) * .45 + between(0, 2.4); }

  function start(o, r) {
    o.state = 'way'; o.rider = r.id; o.pickedAt = S.t;
    // lebih kurang 1 dalam 16 perjalanan tersekat trafik
    Object.assign(r, { state: 'deliver', order: o.id, path: o.path, d: 0, v: SPEED * (rnd() < .06 ? between(.32, .5) : between(.92, 1.1)) });
    feed('ambil', `${first(r.name)} ambil ${o.id}`, o.id);
  }

  // Rider bebas di hab dahulu, kemudian rider yang paling hampir balik ke hab.
  function candidates(hubId) {
    const mine = S.riders.filter(r => r.hub === hubId && r.on && !r.ending && r.bat > 15);
    return [...mine.filter(r => r.state === 'hub').sort((a, b) => b.bat - a.bat),
      ...mine.filter(r => r.state === 'return').sort((a, b) => (a.path.len - a.d) - (b.path.len - b.d))];
  }
  function assign(o, riderId) {
    if (!['packing', 'ready'].includes(o.state) || o.rider) return false;
    const list = candidates(o.hub), r = riderId ? list.find(x => x.id === riderId) : list[0];
    if (!r) return false;
    if (o.state === 'packing') { o.state = 'ready'; o.readyAt = S.t; }
    if (r.state === 'hub') start(o, r);
    else { r.state = 'pickup'; r.order = o.id; o.rider = r.id; }
    return true;
  }

  function deliver(o) {
    if (o.state !== 'way') return false;
    const r = S.riders.find(x => x.id === o.rider), d = S.today[o.hub];
    o.state = 'done'; o.doneAt = S.t; o.mins = S.t - o.t0;
    d.done++; d.sum += o.mins; d.bins[Math.min(BINS - 1, Math.floor(o.mins))]++;
    S.orders.splice(S.orders.indexOf(o), 1);
    S.done.unshift(o); S.done.length = Math.min(S.done.length, 80);
    r.drops++; r.earned = round2(r.earned + CONFIG.upahHantar);
    const left = r.path.len - r.d;
    Object.assign(r, { state: 'return', order: null, path: City.reverse(o.path), d: left, v: SPEED });
    feed('sampai', `${o.id} sampai ke ${first(o.name)} dalam ${Math.round(o.mins)} minit`, o.id);
    return true;
  }

  function setShift(r, on) {
    if (on) Object.assign(r, { on: true, ending: false, state: r.state === 'off' ? 'hub' : r.state });
    else if (r.state === 'hub') Object.assign(r, { on: false, ending: false, state: 'off' });
    else r.ending = true;
  }

  function tick(dt) {
    S.t += dt;
    if (S.t >= 1440) rollover();
    S.spawnIn -= dt;
    while (S.spawnIn <= 0) { spawn(); S.spawnIn += -Math.log(1 - rnd()) / (HOURLY[Math.floor(S.t / 60) % 24] * .96 / 60); }

    for (const o of [...S.orders]) {
      if (o.state === 'new' && S.t >= o.acceptAt) accept(o);
      if (o.state === 'packing' && S.t >= o.readyAt) o.state = 'ready';
      if (o.state === 'ready' && !o.rider && S.auto) assign(o);
      if (!o.warned && S.t - o.t0 > S.promise) { o.warned = true; feed('lewat', `${o.id} melebihi janji ${S.promise} minit`, o.id); notify('lewat', `${o.id} untuk ${o.name} sudah lewat`, 'order:' + o.id); }
    }
    for (const r of S.riders) {
      if (r.state === 'hub') { r.bat = Math.min(100, r.bat + dt * 1.6); continue; }
      if (r.state === 'off') continue;
      r.d += r.v * dt; const was = r.bat; r.bat = Math.max(3, r.bat - r.v * dt * .045);
      if (was >= 20 && r.bat < 20) notify('bateri', `Bateri ${r.name} tinggal ${Math.round(r.bat)}%`, 'rider:' + r.id);
      if (r.d >= r.path.len) {
        if (r.state === 'deliver') deliver(S.orders.find(o => o.id === r.order));
        else {
          const h = hubOf(r.hub), o = r.state === 'pickup' && S.orders.find(x => x.id === r.order);
          Object.assign(r, { state: 'hub', order: null, path: null, d: 0, x: h.x, z: h.z });
          if (o) start(o, r); else if (r.ending) setShift(r, false);
        }
      }
      if (r.path) { const p = City.at(r.path, r.d); r.x = p.x; r.z = p.z; }
    }
  }

  // Lepas tengah malam: hari ini jadi semalam.
  function rollover() {
    S.t -= 1440;
    const shift = o => ['t0', 'acceptAt', 'readyAt', 'pickedAt', 'doneAt'].forEach(k => { if (o[k]) o[k] -= 1440; });
    S.orders.forEach(shift); S.done.forEach(shift);
    S.feed.forEach(f => f.t -= 1440); S.notifs.forEach(f => f.t -= 1440);
    const last = S.history[S.history.length - 1], date = new Date(last.date), hubs = {};
    date.setDate(date.getDate() + 1);
    for (const h of S.hubs) {
      const d = S.today[h.id];
      hubs[h.id] = { n: d.n, rev: d.rev, mins: d.done ? d.sum / d.done : 13.6 };
      S.yday[h.id] = d; S.today[h.id] = emptyDay();
    }
    S.history.push({ date, hubs }); S.history.shift();
    S.riders.forEach(r => { r.drops = 0; r.earned = 0; });
  }

  function step(dt) { while (dt > 0) { const k = Math.min(dt, .1); tick(k); dt -= k; } }

  // ---- bacaan untuk halaman; hub = 'all' atau id hab ----
  const ids = hub => hub === 'all' ? CONFIG.hab.map(h => h.id) : [hub];
  function today(hub) {
    const o = emptyDay(), y = emptyDay(), h = Math.floor(S.t / 60) % 24, f = S.t / 60 - h;
    for (const id of ids(hub)) {
      const a = S.today[id], b = S.yday[id];
      for (const k of ['rev', 'n', 'done', 'sum']) o[k] += a[k];
      for (const k of ['byHour', 'revHour', 'bins']) a[k].forEach((v, i) => o[k][i] += v);
      for (const k of ['byHour', 'revHour']) b[k].forEach((v, i) => y[k][i] += v);
    }
    y.rev = y.revHour.reduce((s, v, i) => s + (i < h ? v : i === h ? v * f : 0), 0);
    const ontime = o.bins.reduce((s, v, i) => s + (i < S.promise ? v : 0), 0);
    return { ...o, hour: h, avg: o.done ? o.sum / o.done : 0, ontime: o.done ? ontime / o.done * 100 : 100, basket: o.n ? o.rev / o.n : 0, yday: y, delta: y.rev ? (o.rev / y.rev - 1) * 100 : 0 };
  }

  function range(hub, days, back = 0) {
    const end = S.history.length - back, rows = S.history.slice(Math.max(0, end - days), end), bins = Array(BINS).fill(0);
    const out = { days: [], n: 0, rev: 0, bins, hubs: {} };
    ids(hub).forEach(id => out.hubs[id] = { n: 0, ok: 0 });
    let mins = 0;
    for (const row of rows) {
      let n = 0, rev = 0;
      for (const id of ids(hub)) {
        const d = row.hubs[id], w = dist(d.mins);
        n += d.n; rev += d.rev; mins += d.mins * d.n; out.hubs[id].n += d.n;
        w.forEach((p, i) => { bins[i] += p * d.n; if (i < S.promise) out.hubs[id].ok += p * d.n; });
      }
      out.days.push({ date: row.date, n, rev }); out.n += n; out.rev += rev;
    }
    out.mins = out.n ? mins / out.n : 0;
    out.ontime = out.n ? Object.values(out.hubs).reduce((s, h) => s + h.ok, 0) / out.n * 100 : 0;
    return out;
  }

  const inHub = (list, hub) => hub === 'all' ? list : list.filter(x => x.hub === hub);
  const eta = o => {
    if (o.state === 'way') { const r = S.riders.find(x => x.id === o.rider); return Math.max(0, (r.path.len - r.d) / r.v); }
    const wait = o.rider ? (r => (r.path.len - r.d) / r.v)(S.riders.find(x => x.id === o.rider)) : 0;
    return Math.max(wait, (o.readyAt || S.t + 3) - S.t, 0) + o.path.len / SPEED;
  };
  const isLate = o => (o.state === 'done' ? o.mins : S.t - o.t0) > S.promise;
  const order = id => S.orders.find(o => o.id === id) || S.done.find(o => o.id === id);
  const rider = id => S.riders.find(r => r.id === id);

  seedWorld();
  step(32); // panaskan enjin supaya sudah ada pesanan dan rider di jalan
  S.notifs.forEach((n, i) => n.read = i > 2);

  return { S, HOURLY, DAYF, step, addOrder, accept, assign, candidates, deliver, setShift, notify, feed, today, range, inHub, eta, isLate, order, rider, hub: hubOf, nearestHub, first };
})();
