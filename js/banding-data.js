/* ===== Data page "Satu komponen, 3 cara" =====
   Setiap komponen: id, nama, nota, tinggi pratonton (h), dan 3 versi:
   css: { style, html, js? }   — HTML + CSS biasa (tiada fail luaran)
   tw:  { html, js? }          — Tailwind CSS v4 (kelas utiliti)
   bs:  { html, js? }          — Bootstrap 5.3 (kelas + data-bs-* untuk JS) */
window.BANDING = [
{
  id: 'butang', nama: 'Butang', h: 120,
  nota: 'Tailwind: tulis semua gaya dalam kelas. Bootstrap: kelas siap (.btn-primary). CSS biasa: tulis sekali, guna semula kelas.',
  css: {
    style: `.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:10px;border:2px solid #4f46e5;background:#4f46e5;color:#fff;font:600 14px system-ui;cursor:pointer;transition:transform .15s,background .2s}
.btn:hover{transform:translateY(-2px);background:#4338ca}
.btn.outline{background:transparent;color:#4f46e5}
.btn:disabled{opacity:.6;cursor:not-allowed;transform:none}
.spin{width:14px;height:14px;border:2px solid #fff;border-right-color:transparent;border-radius:50%;animation:s .7s linear infinite}
@keyframes s{to{transform:rotate(360deg)}}`,
    html: `<button class="btn">Simpan</button>
<button class="btn outline">Batal</button>
<button class="btn">⬇️ Muat turun</button>
<button class="btn" disabled><span class="spin"></span> Memuat…</button>`
  },
  tw: {
    html: `<button class="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-lg border-2 border-indigo-600 bg-indigo-600 text-white text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-indigo-700">Simpan</button>
<button class="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-lg border-2 border-indigo-600 text-indigo-600 text-sm font-semibold transition hover:-translate-y-0.5">Batal</button>
<button class="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-lg border-2 border-indigo-600 bg-indigo-600 text-white text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-indigo-700">⬇️ Muat turun</button>
<button disabled class="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-lg border-2 border-indigo-600 bg-indigo-600 text-white text-sm font-semibold opacity-60 cursor-not-allowed"><span class="size-3.5 rounded-full border-2 border-white border-r-transparent animate-spin"></span> Memuat…</button>`
  },
  bs: {
    html: `<button class="btn btn-primary">Simpan</button>
<button class="btn btn-outline-primary">Batal</button>
<button class="btn btn-primary">⬇️ Muat turun</button>
<button class="btn btn-primary" disabled><span class="spinner-border spinner-border-sm"></span> Memuat…</button>`
  }
},
{
  id: 'kad', nama: 'Kad produk', h: 330,
  nota: 'Kad ialah komponen paling kerap. Bootstrap ada .card siap; Tailwind gabung banyak utiliti; CSS biasa paling pendek dalam HTML.',
  css: {
    style: `.card{max-width:260px;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 1px 3px #0000000f;transition:transform .25s,box-shadow .25s;font-family:system-ui}
.card:hover{transform:translateY(-4px);box-shadow:0 14px 30px #0000001a}
.card .img{height:130px;display:grid;place-items:center;font-size:56px;background:#eef2ff}
.card .body{padding:14px 16px 16px}
.card h3{margin:0 0 4px;font-size:17px}.card p{margin:0 0 12px;color:#6b7280;font-size:14px}
.card .row{display:flex;justify-content:space-between;align-items:center}
.card b{color:#4f46e5;font-size:18px}
.card button{border:0;background:#4f46e5;color:#fff;padding:8px 12px;border-radius:8px;font-weight:600;cursor:pointer}`,
    html: `<div class="card">
  <div class="img">🎧</div>
  <div class="body">
    <h3>Fon kepala Aura</h3>
    <p>Bunyi jelas, bateri 30 jam.</p>
    <div class="row"><b>RM 199</b><button>+ Troli</button></div>
  </div>
</div>`
  },
  tw: {
    html: `<div class="max-w-[260px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
  <div class="grid h-[130px] place-items-center bg-indigo-50 text-6xl">🎧</div>
  <div class="px-4 pt-3.5 pb-4">
    <h3 class="mb-1 text-lg font-bold">Fon kepala Aura</h3>
    <p class="mb-3 text-sm text-gray-500">Bunyi jelas, bateri 30 jam.</p>
    <div class="flex items-center justify-between"><b class="text-lg text-indigo-600">RM 199</b><button class="rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white">+ Troli</button></div>
  </div>
</div>`
  },
  bs: {
    html: `<div class="card shadow-sm" style="max-width:260px">
  <div class="bg-primary-subtle text-center py-4 fs-1">🎧</div>
  <div class="card-body">
    <h5 class="card-title mb-1">Fon kepala Aura</h5>
    <p class="card-text text-secondary small">Bunyi jelas, bateri 30 jam.</p>
    <div class="d-flex justify-content-between align-items-center"><b class="text-primary fs-5">RM 199</b><button class="btn btn-primary btn-sm">+ Troli</button></div>
  </div>
</div>`
  }
},
{
  id: 'navbar', nama: 'Navbar responsif', h: 230,
  nota: 'Kecilkan tetingkap (atau buka di telefon) untuk lihat menu hamburger. Bootstrap buat buka/tutup tanpa tulis JS (data-bs-toggle). Tailwind tiada JS, jadi perlu skrip kecil.',
  css: {
    style: `.nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:12px 18px;background:#111827;color:#fff;border-radius:12px;font-family:system-ui}
.nav b{font-size:18px}
.nav ul{display:flex;gap:18px;list-style:none;margin:0;padding:0}
.nav a{color:#d1d5db;text-decoration:none}.nav a:hover{color:#fff}
#t,.burger{display:none}
@media (max-width:560px){
  .burger{display:block;cursor:pointer;font-size:22px}
  .nav ul{display:none;flex-basis:100%;flex-direction:column;gap:10px;padding-top:12px}
  #t:checked ~ ul{display:flex}
}`,
    html: `<nav class="nav">
  <b>◆ Jenama</b>
  <input type="checkbox" id="t"><label for="t" class="burger">☰</label>
  <ul><li><a href="#">Utama</a></li><li><a href="#">Produk</a></li><li><a href="#">Harga</a></li><li><a href="#">Hubungi</a></li></ul>
</nav>`
  },
  tw: {
    html: `<nav class="flex flex-wrap items-center justify-between rounded-xl bg-gray-900 px-[18px] py-3 text-white">
  <b class="text-lg">◆ Jenama</b>
  <button id="burger" class="text-2xl sm:hidden">☰</button>
  <ul id="menu" class="hidden basis-full flex-col gap-2.5 pt-3 sm:flex sm:basis-auto sm:flex-row sm:gap-[18px] sm:pt-0">
    <li><a class="text-gray-300 hover:text-white" href="#">Utama</a></li><li><a class="text-gray-300 hover:text-white" href="#">Produk</a></li><li><a class="text-gray-300 hover:text-white" href="#">Harga</a></li><li><a class="text-gray-300 hover:text-white" href="#">Hubungi</a></li>
  </ul>
</nav>`,
    js: `burger.onclick = () => { menu.classList.toggle('hidden'); menu.classList.toggle('flex'); };`
  },
  bs: {
    html: `<nav class="navbar navbar-expand-sm navbar-dark bg-dark rounded-3 px-3">
  <a class="navbar-brand fw-bold" href="#">◆ Jenama</a>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="nv">
    <ul class="navbar-nav ms-auto"><li class="nav-item"><a class="nav-link" href="#">Utama</a></li><li class="nav-item"><a class="nav-link" href="#">Produk</a></li><li class="nav-item"><a class="nav-link" href="#">Harga</a></li><li class="nav-item"><a class="nav-link" href="#">Hubungi</a></li></ul>
  </div>
</nav>`
  }
},
{
  id: 'borang', nama: 'Borang log masuk', h: 330,
  nota: 'Bootstrap ada .form-control & .form-label siap dengan gaya fokus. Tailwind perlu tulis gaya fokus sendiri (focus:ring).',
  css: {
    style: `.f{max-width:320px;display:grid;gap:12px;font-family:system-ui}
.f label{display:grid;gap:4px;font-size:14px;font-weight:600}
.f input{padding:10px 12px;border:1.5px solid #d1d5db;border-radius:10px;font:15px system-ui;outline:none;transition:border-color .2s,box-shadow .2s}
.f input:focus{border-color:#4f46e5;box-shadow:0 0 0 4px #4f46e526}
.f .chk{display:flex;gap:8px;align-items:center;font-weight:400}
.f button{padding:11px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:600 15px system-ui;cursor:pointer}`,
    html: `<form class="f">
  <label>E-mel <input type="email" placeholder="nama@contoh.my"></label>
  <label>Kata laluan <input type="password" placeholder="••••••••"></label>
  <label class="chk"><input type="checkbox"> Ingat saya</label>
  <button>Log masuk</button>
</form>`
  },
  tw: {
    html: `<form class="grid max-w-[320px] gap-3">
  <label class="grid gap-1 text-sm font-semibold">E-mel <input type="email" placeholder="nama@contoh.my" class="rounded-lg border-[1.5px] border-gray-300 px-3 py-2.5 text-[15px] font-normal outline-none transition focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/15"></label>
  <label class="grid gap-1 text-sm font-semibold">Kata laluan <input type="password" placeholder="••••••••" class="rounded-lg border-[1.5px] border-gray-300 px-3 py-2.5 text-[15px] font-normal outline-none transition focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/15"></label>
  <label class="flex items-center gap-2 text-sm"><input type="checkbox" class="accent-indigo-600"> Ingat saya</label>
  <button class="rounded-lg bg-indigo-600 py-[11px] font-semibold text-white">Log masuk</button>
</form>`
  },
  bs: {
    html: `<form style="max-width:320px">
  <div class="mb-3"><label class="form-label fw-semibold">E-mel</label><input type="email" class="form-control" placeholder="nama@contoh.my"></div>
  <div class="mb-3"><label class="form-label fw-semibold">Kata laluan</label><input type="password" class="form-control" placeholder="••••••••"></div>
  <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="c1"><label class="form-check-label" for="c1">Ingat saya</label></div>
  <button class="btn btn-primary w-100">Log masuk</button>
</form>`
  }
},
{
  id: 'alert', nama: 'Alert / makluman', h: 230,
  nota: 'Bootstrap: butang tutup berfungsi terus (data-bs-dismiss). CSS & Tailwind: guna onclick kecil.',
  css: {
    style: `.al{display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:10px;margin-bottom:10px;font:14px system-ui;border:1px solid}
.al.ok{background:#ecfdf5;color:#065f46;border-color:#a7f3d0}
.al.warn{background:#fffbeb;color:#92400e;border-color:#fde68a}
.al.err{background:#fef2f2;color:#991b1b;border-color:#fecaca}
.al button{margin-left:auto;border:0;background:none;font-size:16px;cursor:pointer;color:inherit}`,
    html: `<div class="al ok">✅ Data berjaya disimpan.<button onclick="this.parentElement.remove()">✕</button></div>
<div class="al warn">⚠️ Langganan tamat dalam 3 hari.<button onclick="this.parentElement.remove()">✕</button></div>
<div class="al err">⛔ Kata laluan salah.<button onclick="this.parentElement.remove()">✕</button></div>`
  },
  tw: {
    html: `<div class="mb-2.5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-800">✅ Data berjaya disimpan.<button onclick="this.parentElement.remove()" class="ml-auto">✕</button></div>
<div class="mb-2.5 flex items-center gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-800">⚠️ Langganan tamat dalam 3 hari.<button onclick="this.parentElement.remove()" class="ml-auto">✕</button></div>
<div class="mb-2.5 flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">⛔ Kata laluan salah.<button onclick="this.parentElement.remove()" class="ml-auto">✕</button></div>`
  },
  bs: {
    html: `<div class="alert alert-success alert-dismissible fade show">✅ Data berjaya disimpan.<button class="btn-close" data-bs-dismiss="alert"></button></div>
<div class="alert alert-warning alert-dismissible fade show">⚠️ Langganan tamat dalam 3 hari.<button class="btn-close" data-bs-dismiss="alert"></button></div>
<div class="alert alert-danger alert-dismissible fade show">⛔ Kata laluan salah.<button class="btn-close" data-bs-dismiss="alert"></button></div>`
  }
},
{
  id: 'badge', nama: 'Lencana & avatar', h: 140,
  nota: 'Komponen kecil yang kerap dalam dashboard dan senarai.',
  css: {
    style: `.wrap{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-family:system-ui}
.bd{padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700}
.bd.g{background:#dcfce7;color:#166534}.bd.y{background:#fef3c7;color:#92400e}.bd.r{background:#fee2e2;color:#991b1b}
.av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;position:relative}
.av::after{content:"";position:absolute;right:0;bottom:0;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid #fff}
.stack{display:flex}.stack .av{margin-left:-10px;border:2px solid #fff}.stack .av::after{display:none}`,
    html: `<div class="wrap">
  <span class="bd g">Aktif</span><span class="bd y">Menunggu</span><span class="bd r">Batal</span>
  <span class="av" style="background:#4f46e5">AL</span>
  <span class="stack"><span class="av" style="background:#ec4899">SN</span><span class="av" style="background:#0ea5e9">KM</span><span class="av" style="background:#f97316">+3</span></span>
</div>`
  },
  tw: {
    html: `<div class="flex flex-wrap items-center gap-2.5">
  <span class="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">Aktif</span><span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">Menunggu</span><span class="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800">Batal</span>
  <span class="relative grid size-10 place-items-center rounded-full bg-indigo-600 font-bold text-white">AL<span class="absolute right-0 bottom-0 size-[11px] rounded-full border-2 border-white bg-green-500"></span></span>
  <span class="flex -space-x-2.5"><span class="grid size-10 place-items-center rounded-full border-2 border-white bg-pink-500 font-bold text-white">SN</span><span class="grid size-10 place-items-center rounded-full border-2 border-white bg-sky-500 font-bold text-white">KM</span><span class="grid size-10 place-items-center rounded-full border-2 border-white bg-orange-500 font-bold text-white">+3</span></span>
</div>`
  },
  bs: {
    html: `<div class="d-flex flex-wrap align-items-center gap-2">
  <span class="badge rounded-pill text-bg-success">Aktif</span><span class="badge rounded-pill text-bg-warning">Menunggu</span><span class="badge rounded-pill text-bg-danger">Batal</span>
  <span class="position-relative d-inline-grid rounded-circle bg-primary text-white fw-bold" style="width:40px;height:40px;place-items:center">AL<span class="position-absolute bottom-0 end-0 p-1 bg-success border border-2 border-white rounded-circle"></span></span>
  <span class="d-flex"><span class="d-inline-grid rounded-circle text-white fw-bold border border-2 border-white" style="width:40px;height:40px;place-items:center;background:#ec4899">SN</span><span class="d-inline-grid rounded-circle text-white fw-bold border border-2 border-white" style="width:40px;height:40px;place-items:center;background:#0ea5e9;margin-left:-10px">KM</span><span class="d-inline-grid rounded-circle text-white fw-bold border border-2 border-white" style="width:40px;height:40px;place-items:center;background:#f97316;margin-left:-10px">+3</span></span>
</div>`
  }
},
{
  id: 'modal', nama: 'Modal / dialog', h: 320,
  nota: 'CSS biasa & Tailwind boleh guna elemen <dialog> HTML asli (showModal). Bootstrap ada .modal dengan animasi fade siap.',
  css: {
    style: `.open{padding:10px 16px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:600 14px system-ui;cursor:pointer}
dialog{border:0;border-radius:16px;padding:22px;max-width:320px;box-shadow:0 30px 60px #0004;font-family:system-ui}
dialog[open]{animation:pop .25s ease}
dialog::backdrop{background:#0006}
@keyframes pop{from{opacity:0;transform:translateY(12px) scale(.97)}}
dialog h3{margin:0 0 8px}dialog p{color:#6b7280;margin:0 0 16px}
dialog .act{display:flex;gap:8px;justify-content:flex-end}
dialog button{padding:8px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer}
dialog .del{background:#dc2626;border-color:#dc2626;color:#fff}`,
    html: `<button class="open" onclick="dlg.showModal()">Padam fail</button>
<dialog id="dlg">
  <h3>Padam fail ini?</h3>
  <p>Tindakan ini tidak boleh diundur.</p>
  <form method="dialog" class="act"><button>Batal</button><button class="del">Padam</button></form>
</dialog>`
  },
  tw: {
    html: `<button onclick="dlg.showModal()" class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">Padam fail</button>
<dialog id="dlg" class="m-auto max-w-xs rounded-2xl p-[22px] shadow-2xl backdrop:bg-black/40">
  <h3 class="mb-2 text-lg font-bold">Padam fail ini?</h3>
  <p class="mb-4 text-gray-500">Tindakan ini tidak boleh diundur.</p>
  <form method="dialog" class="flex justify-end gap-2"><button class="rounded-lg border border-gray-300 px-3.5 py-2">Batal</button><button class="rounded-lg bg-red-600 px-3.5 py-2 text-white">Padam</button></form>
</dialog>`
  },
  bs: {
    html: `<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#m1">Padam fail</button>
<div class="modal fade" id="m1" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered modal-sm"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">Padam fail ini?</h5><button class="btn-close" data-bs-dismiss="modal"></button></div>
    <div class="modal-body text-secondary">Tindakan ini tidak boleh diundur.</div>
    <div class="modal-footer"><button class="btn btn-light" data-bs-dismiss="modal">Batal</button><button class="btn btn-danger" data-bs-dismiss="modal">Padam</button></div>
  </div></div>
</div>`
  }
},
{
  id: 'tabs', nama: 'Tab', h: 200,
  nota: 'CSS biasa boleh buat tab tanpa JS guna radio + :checked. Tailwind perlu JS. Bootstrap: data-bs-toggle="tab".',
  css: {
    style: `.tabs{font-family:system-ui;max-width:420px}
.tabs input{display:none}
.tabs .bar{display:flex;gap:4px;border-bottom:2px solid #e5e7eb}
.tabs label{padding:8px 14px;cursor:pointer;color:#6b7280;font-weight:600;border-bottom:2px solid transparent;margin-bottom:-2px}
.tabs .p{display:none;padding:14px 2px;color:#374151}
#a:checked ~ .bar [for=a],#b:checked ~ .bar [for=b],#c:checked ~ .bar [for=c]{color:#4f46e5;border-color:#4f46e5}
#a:checked ~ .pa,#b:checked ~ .pb,#c:checked ~ .pc{display:block}`,
    html: `<div class="tabs">
  <input type="radio" name="t" id="a" checked><input type="radio" name="t" id="b"><input type="radio" name="t" id="c">
  <div class="bar"><label for="a">Butiran</label><label for="b">Ulasan</label><label for="c">Penghantaran</label></div>
  <div class="p pa">Fon kepala tanpa wayar, bateri 30 jam.</div>
  <div class="p pb">⭐ 4.8 daripada 1,204 ulasan.</div>
  <div class="p pc">Percuma untuk belian atas RM 50.</div>
</div>`
  },
  tw: {
    html: `<div class="max-w-[420px]">
  <div class="flex gap-1 border-b-2 border-gray-200" id="tb">
    <button data-t="0" class="-mb-0.5 border-b-2 border-indigo-600 px-3.5 py-2 font-semibold text-indigo-600">Butiran</button>
    <button data-t="1" class="-mb-0.5 border-b-2 border-transparent px-3.5 py-2 font-semibold text-gray-500">Ulasan</button>
    <button data-t="2" class="-mb-0.5 border-b-2 border-transparent px-3.5 py-2 font-semibold text-gray-500">Penghantaran</button>
  </div>
  <div class="px-0.5 py-3.5 text-gray-700" id="tp"><div>Fon kepala tanpa wayar, bateri 30 jam.</div><div class="hidden">⭐ 4.8 daripada 1,204 ulasan.</div><div class="hidden">Percuma untuk belian atas RM 50.</div></div>
</div>`,
    js: `tb.onclick = e => { const i = e.target.dataset.t; if (i == null) return;
  [...tb.children].forEach((b, j) => { const on = j == i; b.classList.toggle('border-indigo-600', on); b.classList.toggle('text-indigo-600', on); b.classList.toggle('border-transparent', !on); b.classList.toggle('text-gray-500', !on); });
  [...tp.children].forEach((p, j) => p.classList.toggle('hidden', j != i)); };`
  },
  bs: {
    html: `<div style="max-width:420px">
  <ul class="nav nav-tabs">
    <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#t1">Butiran</button></li>
    <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t2">Ulasan</button></li>
    <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t3">Penghantaran</button></li>
  </ul>
  <div class="tab-content p-3"><div class="tab-pane fade show active" id="t1">Fon kepala tanpa wayar, bateri 30 jam.</div><div class="tab-pane fade" id="t2">⭐ 4.8 daripada 1,204 ulasan.</div><div class="tab-pane fade" id="t3">Percuma untuk belian atas RM 50.</div></div>
</div>`
  }
},
{
  id: 'accordion', nama: 'Accordion (FAQ)', h: 280,
  nota: 'Elemen <details> HTML buat accordion tanpa JS langsung. Bootstrap ada .accordion dengan animasi tinggi.',
  css: {
    style: `.acc{max-width:420px;font-family:system-ui}
.acc details{border:1px solid #e5e7eb;border-radius:10px;margin-bottom:8px;background:#fff}
.acc summary{padding:12px 14px;font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between}
.acc summary::after{content:"+";transition:transform .2s}
.acc details[open] summary::after{transform:rotate(45deg)}
.acc p{margin:0;padding:0 14px 12px;color:#6b7280}`,
    html: `<div class="acc">
  <details open><summary>Berapa lama penghantaran?</summary><p>2–4 hari bekerja di Semenanjung.</p></details>
  <details><summary>Boleh pulangkan barang?</summary><p>Ya, dalam 7 hari jika belum digunakan.</p></details>
  <details><summary>Ada waranti?</summary><p>Waranti pengeluar 12 bulan.</p></details>
</div>`
  },
  tw: {
    html: `<div class="max-w-[420px] space-y-2">
  <details open class="group rounded-lg border border-gray-200 bg-white"><summary class="flex cursor-pointer list-none justify-between px-3.5 py-3 font-semibold">Berapa lama penghantaran?<span class="transition group-open:rotate-45">+</span></summary><p class="px-3.5 pb-3 text-gray-500">2–4 hari bekerja di Semenanjung.</p></details>
  <details class="group rounded-lg border border-gray-200 bg-white"><summary class="flex cursor-pointer list-none justify-between px-3.5 py-3 font-semibold">Boleh pulangkan barang?<span class="transition group-open:rotate-45">+</span></summary><p class="px-3.5 pb-3 text-gray-500">Ya, dalam 7 hari jika belum digunakan.</p></details>
  <details class="group rounded-lg border border-gray-200 bg-white"><summary class="flex cursor-pointer list-none justify-between px-3.5 py-3 font-semibold">Ada waranti?<span class="transition group-open:rotate-45">+</span></summary><p class="px-3.5 pb-3 text-gray-500">Waranti pengeluar 12 bulan.</p></details>
</div>`
  },
  bs: {
    html: `<div class="accordion" id="ac" style="max-width:420px">
  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#q1">Berapa lama penghantaran?</button></h2><div id="q1" class="accordion-collapse collapse show" data-bs-parent="#ac"><div class="accordion-body">2–4 hari bekerja di Semenanjung.</div></div></div>
  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q2">Boleh pulangkan barang?</button></h2><div id="q2" class="accordion-collapse collapse" data-bs-parent="#ac"><div class="accordion-body">Ya, dalam 7 hari jika belum digunakan.</div></div></div>
  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q3">Ada waranti?</button></h2><div id="q3" class="accordion-collapse collapse" data-bs-parent="#ac"><div class="accordion-body">Waranti pengeluar 12 bulan.</div></div></div>
</div>`
  }
},
{
  id: 'jadual', nama: 'Jadual data', h: 250,
  nota: 'Bootstrap: .table .table-hover .table-striped terus kemas. Tailwind & CSS perlu gaya baris sendiri.',
  css: {
    style: `.tb{width:100%;max-width:520px;border-collapse:collapse;font:14px system-ui}
.tb th{text-align:left;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b7280;padding:10px;border-bottom:2px solid #e5e7eb}
.tb td{padding:10px;border-bottom:1px solid #f0f0f3}
.tb tbody tr:hover{background:#f5f3ff}
.tb .n{text-align:right;font-variant-numeric:tabular-nums}
.st{padding:2px 8px;border-radius:999px;font-size:12px;font-weight:700;background:#dcfce7;color:#166534}
.st.p{background:#fef3c7;color:#92400e}`,
    html: `<table class="tb">
  <thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Status</th><th class="n">Jumlah</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td>Aina</td><td><span class="st">Dibayar</span></td><td class="n">RM 120.00</td></tr>
    <tr><td>#1043</td><td>Kumar</td><td><span class="st p">Menunggu</span></td><td class="n">RM 89.90</td></tr>
    <tr><td>#1044</td><td>Mei Ling</td><td><span class="st">Dibayar</span></td><td class="n">RM 245.50</td></tr>
  </tbody>
</table>`
  },
  tw: {
    html: `<table class="w-full max-w-[520px] border-collapse text-sm">
  <thead><tr class="border-b-2 border-gray-200 text-left text-xs tracking-wider text-gray-500 uppercase"><th class="p-2.5">Pesanan</th><th class="p-2.5">Pelanggan</th><th class="p-2.5">Status</th><th class="p-2.5 text-right">Jumlah</th></tr></thead>
  <tbody class="[&>tr]:border-b [&>tr]:border-gray-100 [&>tr:hover]:bg-violet-50">
    <tr><td class="p-2.5">#1042</td><td class="p-2.5">Aina</td><td class="p-2.5"><span class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">Dibayar</span></td><td class="p-2.5 text-right tabular-nums">RM 120.00</td></tr>
    <tr><td class="p-2.5">#1043</td><td class="p-2.5">Kumar</td><td class="p-2.5"><span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">Menunggu</span></td><td class="p-2.5 text-right tabular-nums">RM 89.90</td></tr>
    <tr><td class="p-2.5">#1044</td><td class="p-2.5">Mei Ling</td><td class="p-2.5"><span class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">Dibayar</span></td><td class="p-2.5 text-right tabular-nums">RM 245.50</td></tr>
  </tbody>
</table>`
  },
  bs: {
    html: `<table class="table table-hover align-middle" style="max-width:520px">
  <thead><tr class="small text-uppercase text-secondary"><th>Pesanan</th><th>Pelanggan</th><th>Status</th><th class="text-end">Jumlah</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td>Aina</td><td><span class="badge rounded-pill text-bg-success">Dibayar</span></td><td class="text-end">RM 120.00</td></tr>
    <tr><td>#1043</td><td>Kumar</td><td><span class="badge rounded-pill text-bg-warning">Menunggu</span></td><td class="text-end">RM 89.90</td></tr>
    <tr><td>#1044</td><td>Mei Ling</td><td><span class="badge rounded-pill text-bg-success">Dibayar</span></td><td class="text-end">RM 245.50</td></tr>
  </tbody>
</table>`
  }
},
{
  id: 'progress', nama: 'Bar kemajuan & spinner', h: 170,
  nota: 'Bootstrap ada .progress-bar-animated (jalur bergerak). Dalam CSS biasa, ia hanya gradient + animation.',
  css: {
    style: `.pg{max-width:420px;font:13px system-ui;display:grid;gap:12px}
.bar{height:10px;border-radius:99px;background:#e5e7eb;overflow:hidden}
.bar i{display:block;height:100%;width:var(--v);border-radius:99px;background:#4f46e5}
.bar.st i{background:repeating-linear-gradient(45deg,#4f46e5 0 10px,#6366f1 10px 20px);background-size:28px 28px;animation:m 1s linear infinite}
@keyframes m{to{background-position:28px 0}}
.sp{width:28px;height:28px;border:3px solid #e5e7eb;border-top-color:#4f46e5;border-radius:50%;animation:r .8s linear infinite}
@keyframes r{to{transform:rotate(360deg)}}`,
    html: `<div class="pg">
  <div>Muat naik 72%<div class="bar"><i style="--v:72%"></i></div></div>
  <div>Memproses…<div class="bar st"><i style="--v:45%"></i></div></div>
  <div class="sp"></div>
</div>`
  },
  tw: {
    html: `<div class="grid max-w-[420px] gap-3 text-[13px]">
  <div>Muat naik 72%<div class="h-2.5 overflow-hidden rounded-full bg-gray-200"><i class="block h-full w-[72%] rounded-full bg-indigo-600"></i></div></div>
  <div>Memproses…<div class="h-2.5 overflow-hidden rounded-full bg-gray-200"><i class="block h-full w-[45%] animate-pulse rounded-full bg-indigo-500"></i></div></div>
  <div class="size-7 animate-spin rounded-full border-[3px] border-gray-200 border-t-indigo-600"></div>
</div>`
  },
  bs: {
    html: `<div style="max-width:420px" class="d-grid gap-3 small">
  <div>Muat naik 72%<div class="progress" style="height:10px"><div class="progress-bar" style="width:72%"></div></div></div>
  <div>Memproses…<div class="progress" style="height:10px"><div class="progress-bar progress-bar-striped progress-bar-animated" style="width:45%"></div></div></div>
  <div class="spinner-border text-primary"></div>
</div>`
  }
},
{
  id: 'harga', nama: 'Jadual harga (grid 3 lajur)', h: 380,
  nota: 'Tunjuk cara grid: CSS Grid (repeat auto-fit), Tailwind (grid-cols-1 md:grid-cols-3), Bootstrap (.row .col-md-4).',
  css: {
    style: `.pr{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;font-family:system-ui}
.pl{border:1px solid #e5e7eb;border-radius:16px;padding:18px;background:#fff;display:grid;gap:8px;align-content:start}
.pl.hot{border:2px solid #4f46e5;transform:scale(1.03);box-shadow:0 14px 30px #4f46e522}
.pl b{font-size:28px}.pl small{color:#6b7280}
.pl ul{margin:0;padding-left:18px;color:#4b5563;font-size:14px}
.pl button{margin-top:6px;padding:9px;border-radius:9px;border:1px solid #4f46e5;background:#fff;color:#4f46e5;font-weight:600;cursor:pointer}
.pl.hot button{background:#4f46e5;color:#fff}`,
    html: `<div class="pr">
  <div class="pl"><span>Asas</span><b>RM 0</b><small>selamanya</small><ul><li>1 projek</li><li>Sokongan e-mel</li></ul><button>Mula</button></div>
  <div class="pl hot"><span>Pro ⭐</span><b>RM 29</b><small>/bulan</small><ul><li>10 projek</li><li>Domain sendiri</li><li>Sokongan WhatsApp</li></ul><button>Pilih Pro</button></div>
  <div class="pl"><span>Syarikat</span><b>RM 99</b><small>/bulan</small><ul><li>Tanpa had</li><li>Pengurus akaun</li></ul><button>Hubungi</button></div>
</div>`
  },
  tw: {
    html: `<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
  <div class="grid content-start gap-2 rounded-2xl border border-gray-200 bg-white p-[18px]"><span>Asas</span><b class="text-3xl">RM 0</b><small class="text-gray-500">selamanya</small><ul class="list-disc pl-[18px] text-sm text-gray-600"><li>1 projek</li><li>Sokongan e-mel</li></ul><button class="mt-1.5 rounded-lg border border-indigo-600 py-2 font-semibold text-indigo-600">Mula</button></div>
  <div class="grid scale-[1.03] content-start gap-2 rounded-2xl border-2 border-indigo-600 bg-white p-[18px] shadow-xl shadow-indigo-600/15"><span>Pro ⭐</span><b class="text-3xl">RM 29</b><small class="text-gray-500">/bulan</small><ul class="list-disc pl-[18px] text-sm text-gray-600"><li>10 projek</li><li>Domain sendiri</li><li>Sokongan WhatsApp</li></ul><button class="mt-1.5 rounded-lg bg-indigo-600 py-2 font-semibold text-white">Pilih Pro</button></div>
  <div class="grid content-start gap-2 rounded-2xl border border-gray-200 bg-white p-[18px]"><span>Syarikat</span><b class="text-3xl">RM 99</b><small class="text-gray-500">/bulan</small><ul class="list-disc pl-[18px] text-sm text-gray-600"><li>Tanpa had</li><li>Pengurus akaun</li></ul><button class="mt-1.5 rounded-lg border border-indigo-600 py-2 font-semibold text-indigo-600">Hubungi</button></div>
</div>`
  },
  bs: {
    html: `<div class="row g-3">
  <div class="col-sm-4"><div class="card h-100 p-3"><span>Asas</span><b class="fs-2">RM 0</b><small class="text-secondary">selamanya</small><ul class="small text-secondary mt-2"><li>1 projek</li><li>Sokongan e-mel</li></ul><button class="btn btn-outline-primary mt-auto">Mula</button></div></div>
  <div class="col-sm-4"><div class="card h-100 p-3 border-primary border-2 shadow"><span>Pro ⭐</span><b class="fs-2">RM 29</b><small class="text-secondary">/bulan</small><ul class="small text-secondary mt-2"><li>10 projek</li><li>Domain sendiri</li><li>Sokongan WhatsApp</li></ul><button class="btn btn-primary mt-auto">Pilih Pro</button></div></div>
  <div class="col-sm-4"><div class="card h-100 p-3"><span>Syarikat</span><b class="fs-2">RM 99</b><small class="text-secondary">/bulan</small><ul class="small text-secondary mt-2"><li>Tanpa had</li><li>Pengurus akaun</li></ul><button class="btn btn-outline-primary mt-auto">Hubungi</button></div></div>
</div>`
  }
},
{
  id: 'dropdown', nama: 'Dropdown menu', h: 230,
  nota: 'CSS biasa: <details> sebagai dropdown tanpa JS. Bootstrap: data-bs-toggle="dropdown" (guna Popper dalam bundle).',
  css: {
    style: `.dd{position:relative;display:inline-block;font-family:system-ui}
.dd summary{list-style:none;padding:9px 14px;border:1px solid #d1d5db;border-radius:10px;cursor:pointer;background:#fff;font-weight:600}
.dd summary::after{content:" ▾"}
.dd .menu{position:absolute;top:calc(100% + 6px);left:0;min-width:180px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 14px 30px #0000001f;padding:6px;animation:dd .15s ease}
@keyframes dd{from{opacity:0;transform:translateY(-4px)}}
.dd a{display:block;padding:8px 10px;border-radius:8px;color:#111827;text-decoration:none}
.dd a:hover{background:#f3f4f6}.dd hr{border:0;border-top:1px solid #eee;margin:4px 0}`,
    html: `<details class="dd" open>
  <summary>Akaun saya</summary>
  <div class="menu"><a href="#">👤 Profil</a><a href="#">⚙️ Tetapan</a><hr><a href="#">🚪 Log keluar</a></div>
</details>`
  },
  tw: {
    html: `<details open class="relative inline-block">
  <summary class="cursor-pointer list-none rounded-lg border border-gray-300 bg-white px-3.5 py-2 font-semibold">Akaun saya ▾</summary>
  <div class="absolute top-full left-0 mt-1.5 min-w-[180px] rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl"><a class="block rounded-lg px-2.5 py-2 hover:bg-gray-100" href="#">👤 Profil</a><a class="block rounded-lg px-2.5 py-2 hover:bg-gray-100" href="#">⚙️ Tetapan</a><hr class="my-1 border-gray-100"><a class="block rounded-lg px-2.5 py-2 hover:bg-gray-100" href="#">🚪 Log keluar</a></div>
</details>`
  },
  bs: {
    html: `<div class="dropdown">
  <button class="btn btn-light border dropdown-toggle fw-semibold" data-bs-toggle="dropdown">Akaun saya</button>
  <ul class="dropdown-menu shadow"><li><a class="dropdown-item" href="#">👤 Profil</a></li><li><a class="dropdown-item" href="#">⚙️ Tetapan</a></li><li><hr class="dropdown-divider"></li><li><a class="dropdown-item" href="#">🚪 Log keluar</a></li></ul>
</div>`
  }
},
{
  id: 'nombor', nama: 'Pagination & breadcrumb', h: 150,
  nota: 'Navigasi kecil yang Bootstrap sediakan siap (.pagination, .breadcrumb).',
  css: {
    style: `.bc{display:flex;gap:6px;font:14px system-ui;color:#6b7280;margin-bottom:14px}.bc a{color:#4f46e5;text-decoration:none}
.pgn{display:flex;gap:6px;font:600 14px system-ui}
.pgn a{min-width:36px;height:36px;display:grid;place-items:center;border:1px solid #e5e7eb;border-radius:9px;color:#374151;text-decoration:none}
.pgn a:hover{background:#f3f4f6}.pgn a.on{background:#4f46e5;border-color:#4f46e5;color:#fff}`,
    html: `<nav class="bc"><a href="#">Utama</a> / <a href="#">Produk</a> / <span>Fon kepala</span></nav>
<nav class="pgn"><a href="#">‹</a><a href="#">1</a><a class="on" href="#">2</a><a href="#">3</a><a href="#">›</a></nav>`
  },
  tw: {
    html: `<nav class="mb-3.5 flex gap-1.5 text-sm text-gray-500"><a class="text-indigo-600" href="#">Utama</a> / <a class="text-indigo-600" href="#">Produk</a> / <span>Fon kepala</span></nav>
<nav class="flex gap-1.5 text-sm font-semibold"><a class="grid h-9 min-w-9 place-items-center rounded-lg border border-gray-200 hover:bg-gray-100" href="#">‹</a><a class="grid h-9 min-w-9 place-items-center rounded-lg border border-gray-200 hover:bg-gray-100" href="#">1</a><a class="grid h-9 min-w-9 place-items-center rounded-lg border border-indigo-600 bg-indigo-600 text-white" href="#">2</a><a class="grid h-9 min-w-9 place-items-center rounded-lg border border-gray-200 hover:bg-gray-100" href="#">3</a><a class="grid h-9 min-w-9 place-items-center rounded-lg border border-gray-200 hover:bg-gray-100" href="#">›</a></nav>`
  },
  bs: {
    html: `<nav><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#">Utama</a></li><li class="breadcrumb-item"><a href="#">Produk</a></li><li class="breadcrumb-item active">Fon kepala</li></ol></nav>
<ul class="pagination"><li class="page-item"><a class="page-link" href="#">‹</a></li><li class="page-item"><a class="page-link" href="#">1</a></li><li class="page-item active"><a class="page-link" href="#">2</a></li><li class="page-item"><a class="page-link" href="#">3</a></li><li class="page-item"><a class="page-link" href="#">›</a></li></ul>`
  }
}
];
