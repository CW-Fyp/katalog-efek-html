// Jalankan: node ujian/sim.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const js = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
const load = () => vm.runInNewContext(js('config.js') + js('sim.js') + ';({CONFIG, City, Sim})', { Date, Math, console });
const near = (a, b, e = .01) => Math.abs(a - b) <= e;
let n = 0;
const ujian = (nama, f) => { f(); n++; console.log('  ok  ' + nama); };

ujian('laluan menyeberang sungai hanya di jambatan dan hujungnya tepat', () => {
  const { City, CONFIG } = load();
  for (const h of CONFIG.hab) for (let c = 0; c < 24; c += .7) for (let r = 0; r < City.ROWS; r++) for (const alt of [0, 1]) {
    const p = City.path(h, { c, r }, alt), e = p.p[p.p.length - 1];
    assert(near(e.x, City.X(c)) && near(e.z, City.Z(r)));
    for (let i = 1; i < p.p.length; i++) {
      const a = p.p[i - 1], b = p.p[i];
      assert(near(a.x, b.x) || near(a.z, b.z), 'mesti ikut jalan');
      if (Math.sign(a.z) !== Math.sign(b.z)) assert(CONFIG.jambatan.some(k => near(City.X(k), a.x)), 'seberang bukan di jambatan');
    }
  }
});

ujian('keadaan mula munasabah: purata, tepat masa, pesanan aktif', () => {
  const { Sim } = load(), t = Sim.today('all');
  console.log(`      ${t.n} pesanan, purata ${t.avg.toFixed(1)} min, tepat ${t.ontime.toFixed(1)}%, aktif ${Sim.S.orders.length}, di jalan ${Sim.S.riders.filter(r => !['hub', 'off'].includes(r.state)).length}`);
  assert(t.avg > 11 && t.avg < 17); assert(t.ontime > 88 && t.ontime < 99); assert(Sim.S.orders.length > 8 && Sim.S.orders.length < 45);
});

ujian('48 jam simulasi: tiada pesanan hilang, jumlah sepadan, hari bertukar', () => {
  const { Sim } = load(), S = Sim.S; let maks = 0, lewat = 0;
  for (let i = 0; i < 48 * 60; i++) {
    Sim.step(1); maks = Math.max(maks, S.orders.length); lewat += S.orders.filter(Sim.isLate).length;
    for (const r of S.riders) {
      assert(Number.isFinite(r.x) && Number.isFinite(r.z));
      if (r.state === 'deliver' || r.state === 'pickup') assert.strictEqual(S.orders.find(o => o.id === r.order).rider, r.id);
    }
    for (const o of S.orders) if (o.state === 'way') assert.strictEqual(Sim.rider(o.rider).order, o.id);
    assert(S.t >= 0 && S.t < 1440);
    for (const h of S.hubs) for (const k in h.stock) assert(h.stock[k] >= 0);
  }
  console.log(`      aktif paling banyak ${maks}, purata lewat serentak ${(lewat / 2880).toFixed(2)}`);
  assert(maks < 90); assert.strictEqual(S.history.length, 180);
  const t = Sim.today('all'), sum = ['KTL', 'BKH', 'PSB', 'TKN'].map(h => Sim.today(h)).reduce((a, b) => a + b.rev, 0);
  assert(near(t.rev, sum, .5)); assert.strictEqual(t.byHour.reduce((a, b) => a + b), t.n);
});

ujian('pesanan kekal masuk hari demi hari di setiap hab, prestasi stabil', () => {
  const { Sim } = load();
  for (let d = 0; d < 6; d++) {
    Sim.step(1440); const y = Object.values(Sim.S.yday), n = y.reduce((a, b) => a + b.done, 0);
    const avg = y.reduce((a, b) => a + b.sum, 0) / n, ok = y.reduce((a, b) => a + b.bins.slice(0, 20).reduce((p, q) => p + q), 0) / n * 100;
    console.log(`      hari ${d + 1}: ${y.map(b => b.n).join('/')} pesanan, ${avg.toFixed(1)} min, ${ok.toFixed(1)}% tepat`);
    assert(y.every(b => b.n > 200)); assert(avg > 10 && avg < 17); assert(ok > 85);
  }
});

ujian('auto-hantar tutup: pesanan menunggu; hantar manual berfungsi', () => {
  const { Sim } = load(), S = Sim.S; S.auto = false; Sim.step(15);
  const o = S.orders.find(x => x.state === 'ready' && !x.rider); assert(o, 'patut ada yang menunggu');
  assert(Sim.assign(o)); assert(o.rider); assert(!Sim.assign(o), 'tak boleh dua rider');
});

ujian('pesanan baru: tolak input kosong, stok tak cukup, hab tutup; terima yang betul', () => {
  const { Sim } = load(), S = Sim.S;
  assert(Sim.addOrder({ name: ' ', area: 'desa', lines: [{ id: 'susu', q: 1 }] }).error);
  assert(Sim.addOrder({ name: 'Ali', area: 'xx', lines: [{ id: 'susu', q: 1 }] }).error);
  assert(Sim.addOrder({ name: 'Ali', area: 'desa', lines: [] }).error);
  assert(Sim.addOrder({ name: 'Ali', area: 'desa', lines: [{ id: 'susu', q: 999 }] }).error);
  const a = Sim.today('all').rev, r = Sim.addOrder({ name: 'Ali', area: 'desa', lines: [{ id: 'susu', q: 2 }] });
  assert.strictEqual(r.order.total, 17); assert(near(Sim.today('all').rev - a, 17));
  S.hubs.forEach(h => h.open = false); assert(Sim.addOrder({ name: 'Ali', area: 'desa', lines: [{ id: 'susu', q: 1 }] }).error);
});

ujian('sampai dan syif: rider balik ke hab, tamat syif hanya lepas balik', () => {
  const { Sim } = load(), S = Sim.S, o = S.orders.find(x => x.state === 'way'), r = Sim.rider(o.rider);
  const x = r.x, z = r.z; Sim.setShift(r, false); assert(r.on && r.ending);
  Sim.deliver(o); assert.strictEqual(r.state, 'return'); Sim.step(.01); assert(near(r.x, x, 1) && near(r.z, z, 1), 'rider tak boleh melompat');
  Sim.step(40); assert.strictEqual(r.state, 'off'); Sim.setShift(r, true); assert.strictEqual(r.state, 'hub');
});
console.log(`\n${n} ujian lulus`);
