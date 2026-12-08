/* ===== Data & tapisan page Reka Bentuk ===== */
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const lum = h => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000; };

  /* --- Palet: [nama, mood, kata kunci, [warna]] --- */
  const P = [
    ['Ungu Moden', 'SaaS, app, teknologi', 'ungu tech saas', ['#f6f4f1', '#1c1b1f', '#6d4aff', '#ff4f7b', '#ffb020']],
    ['Laut Korporat', 'B2B, kilang, kewangan', 'biru korporat industri', ['#f5f8fc', '#0f1b2d', '#0b4fd6', '#3aa0ff', '#f2b705']],
    ['Kopi Kafe', 'Kafe, roti, restoran', 'coklat kafe makanan', ['#f7efe5', '#3b2a20', '#8b5a3c', '#d9a066', '#6b7d3a']],
    ['Hutan Organik', 'Produk semula jadi, spa', 'hijau organik alam', ['#f4ecdf', '#2f3b26', '#6b7d3a', '#a3b18a', '#c0703f']],
    ['Neon Malam', 'Gaming, acara, crypto', 'gelap neon gaming', ['#0b0a12', '#1a1727', '#00f0ff', '#ff2bd6', '#b6ff3b']],
    ['Emas Mewah', 'Hotel, barang kemas', 'hitam emas mewah', ['#0d0d0d', '#1f1b16', '#c9a55a', '#e8dcc2', '#7a6a4f']],
    ['Klinik Bersih', 'Kesihatan, farmasi', 'klinik kesihatan hijau biru', ['#f3fbfa', '#0f2e2b', '#0fa39a', '#7fd8cf', '#ff7a59']],
    ['Pastel Lembut', 'Kecantikan, bayi, kraf', 'pastel lembut comel', ['#fff8f6', '#4a3b47', '#f4a7b9', '#b8e0d2', '#d6c4f0']],
    ['Matahari Terbenam', 'Pelancongan, muzik', 'oren merah jingga', ['#fff6ef', '#2b1b17', '#ff6b35', '#f7c548', '#9e2a63']],
    ['Monokrom Tegas', 'Fesyen, arkitek', 'hitam putih kelabu', ['#fafafa', '#0a0a0a', '#525252', '#d4d4d4', '#ef4444']],
    ['Segar Hijau', 'Runcit, sayur, eco', 'hijau segar runcit', ['#f3fbf1', '#173b1f', '#2fb36b', '#b7e4c7', '#ffb020']],
    ['Pink Kempen', 'Jualan, promosi, Gen Z', 'pink kuning kempen jualan', ['#fff0f6', '#1c1b1f', '#ff2e7e', '#ffe14d', '#2ec4b6']],
    ['Lautan Dalam', 'Marin, logistik, travel', 'biru laut teal', ['#eef7fa', '#06283d', '#1363df', '#47b5ff', '#dff6ff']],
    ['Terakota Bumi', 'Rumah, perabot, seni', 'terakota tanah krim', ['#faf3ea', '#3a2618', '#c2643d', '#e3b18f', '#5b7065']],
    ['Malam Biru', 'Dashboard gelap, fintech', 'gelap biru dashboard', ['#0f172a', '#1e293b', '#38bdf8', '#a78bfa', '#34d399']],
    ['Pendidikan Ceria', 'Sekolah, kursus, kanak-kanak', 'ceria pendidikan', ['#fffbea', '#2d2a6e', '#5b5bd6', '#ffd23f', '#ff7ab6']]
  ];
  $('#palettes').innerHTML = P.map(([n, m, k, c]) => `<div class="pal" data-k="${n} ${m} ${k}"><div class="sw">${c.map(x => `<button style="background:${x};--t:${lum(x) > 140 ? '#111' : '#fff'}" data-hex="${x}" title="${x}">${x}</button>`).join('')}</div>
    <div class="meta"><div><b>${n}</b><small>${m}</small></div><button class="copy" data-copy=":root{\n  --bg:${c[0]};\n  --ink:${c[1]};\n  --brand:${c[2]};\n  --brand-2:${c[3]};\n  --accent:${c[4]};\n}">Salin CSS</button></div></div>`).join('');
  $('#palettes').addEventListener('click', e => { const b = e.target.closest('.sw button'); if (!b) return;
    navigator.clipboard?.writeText(b.dataset.hex); b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 1000); });

  /* --- Font: [tajuk, badan, gaya, sesuai] --- */
  const F = [
    ['DM Serif Display', 'Inter', 'Elegan + moden', 'Landing premium, restoran'],
    ['Playfair Display', 'Source Sans 3', 'Editorial klasik', 'Blog, majalah, fesyen'],
    ['Space Grotesk', 'IBM Plex Sans', 'Tech berani', 'Startup, SaaS, portfolio dev'],
    ['Poppins', 'Lora', 'Mesra + bercerita', 'Blog peribadi, pendidikan'],
    ['Archivo Black', 'Work Sans', 'Tegas, poster', 'Kempen, sukan, agensi'],
    ['Fraunces', 'Manrope', 'Hangat, artisan', 'Kafe, produk buatan tangan'],
    ['Bebas Neue', 'Montserrat', 'Tinggi + tajam', 'Acara, gym, filem'],
    ['Nunito', 'Nunito', 'Bulat ceria (satu keluarga)', 'Kanak-kanak, app sosial'],
    ['Cormorant Garamond', 'Montserrat', 'Mewah halus', 'Hotel, barang kemas, perkahwinan'],
    ['Manrope', 'JetBrains Mono', 'Teknikal', 'Dokumentasi, dashboard, dev tools'],
    ['system-ui', 'system-ui', 'Font sistem (0 KB)', 'Sistem dalaman, paling laju dimuat']
  ];
  const fam = f => f === 'system-ui' ? 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif' : `"${f}",system-ui,sans-serif`;
  $('#fonts').innerHTML = F.map(([h, b, s, u]) => `<div class="fp" data-k="${h} ${b} ${s} ${u}"><div class="h" style="font-family:${fam(h)};font-weight:${/Black|Bebas|DM Serif|Playfair|Fraunces|Cormorant/.test(h) ? 400 : 800}">Kopi panas pagi ini</div>
    <div class="b" style="font-family:${fam(b)}">Bancuhan biji tempatan, dibakar segar setiap minggu. Duduk, rehat, dan nikmati suasana.</div>
    <div class="m"><span><b>${h}</b> + ${b} · ${s}<br>${u}</span><button class="copy" data-copy="h1,h2,h3{font-family:${fam(h).replace(/"/g, "'")}}\nbody{font-family:${fam(b).replace(/"/g, "'")}}">Salin</button></div></div>`).join('');

  /* --- Corak layout: [nama, penerangan, grid-template, sel] --- */
  const L = [
    ['Hero belah dua', 'Teks kiri, gambar kanan. Paling biasa untuk landing page.', '"t i" "t i" "c c"/1fr 1fr', ['t:a', 'i:p', 'c:']],
    ['Hero tengah', 'Tajuk besar di tengah, butang di bawah. Fokus satu mesej.', '"n" "h" "b"/1fr', ['n:', 'h:a', 'b:l']],
    ['Grid kad', 'Senarai produk, artikel atau perkhidmatan dalam kad sama saiz.', 'repeat(2,1fr)/repeat(3,1fr)', ['', '', '', '', '', '']],
    ['Bento', 'Kotak pelbagai saiz, setiap satu satu ciri.', '"a a b" "a a c" "d e e"/1fr 1fr 1fr', ['a:a', 'b:', 'c:p', 'd:', 'e:']],
    ['Dashboard sidebar', 'Menu tetap di kiri, kandungan dan kad statistik di kanan.', '"s h h" "s k k" "s m m"/50px 1fr 1fr', ['s:a', 'h:', 'k:p', 'm:l']],
    ['Z-pattern', 'Mata bergerak zig-zag: logo → menu → kandungan → butang.', '"l . r" "c c c" "x . y"/1fr 1fr 1fr', ['l:a', 'r:', 'c:l', 'x:', 'y:p']],
    ['Zig-zag ciri', 'Gambar dan teks bersilih ganti kiri-kanan untuk setiap ciri.', '"a b" "c d" "e f"/1fr 1fr', ['a:p', 'b:', 'c:', 'd:a', 'e:p', 'f:']],
    ['Harga 3 lajur', 'Tiga pelan sebelah-menyebelah; pelan tengah ditonjolkan.', '"a b c"/1fr 1fr 1fr', ['a:', 'b:a', 'c:']],
    ['Skrin belah', 'Separuh gambar penuh, separuh borang. Bagus untuk log masuk.', '"a b"/1fr 1fr', ['a:p', 'b:l']],
    ['Holy grail', 'Header, tiga lajur (menu, isi, sisi), footer. Klasik portal.', '"h h h" "n m s" "f f f"/40px 1fr 40px', ['h:a', 'n:', 'm:l', 's:', 'f:']],
    ['Majalah', 'Satu artikel utama besar, beberapa artikel kecil di sisi.', '"a a b" "a a c" "d e f"/1fr 1fr 1fr', ['a:p', 'b:', 'c:', 'd:', 'e:', 'f:']],
    ['App mobile', 'Bar atas, kandungan scroll, bar navigasi bawah.', '"t" "m" "m" "b"/1fr', ['t:a', 'm:l', 'b:p']]
  ];
  $('#layouts').innerHTML = L.map(([n, d, g, cells]) => {
    const [rows, cols] = g.split('/'); const named = rows.includes('"');
    const st = named ? `grid-template-areas:${rows};grid-template-columns:${cols}` : `grid-template-rows:${rows};grid-template-columns:${cols}`;
    return `<div class="lo" data-k="${n} ${d}"><div class="wf" style="${st}">${cells.map(c => { const [a, k] = c.split(':'); return `<i class="${k || ''}"${named && a ? ` style="grid-area:${a}"` : ''}></i>`; }).join('')}</div><b>${n}</b><small>${d}</small></div>`;
  }).join('');

  /* --- Tapisan prestasi & carian --- */
  let perf = 'all';
  const apply = () => { const q = $('#q').value.trim().toLowerCase();
    $$('.st').forEach(e => e.classList.toggle('hidden', (perf !== 'all' && e.dataset.p !== perf) || (q && !(e.dataset.k + ' ' + e.innerText).toLowerCase().includes(q))));
    $$('.pal,.fp,.lo').forEach(e => e.classList.toggle('hidden', !!q && !e.dataset.k.toLowerCase().includes(q))); };
  $$('[data-p]').forEach(b => b.tagName === 'BUTTON' && b.addEventListener('click', () => { $$('button[data-p]').forEach(x => x.classList.toggle('on', x === b)); perf = b.dataset.p; apply(); }));
  $('#q').addEventListener('input', apply);
})();
