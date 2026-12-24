/* ===== Skrip kongsi: nav, butang salin, service worker ===== */
window.VF = ((document.currentScript || {}).src || '').match(/\?v=.*|$/)[0]; /* ?v=NN sama untuk skrip yang dimuat kemudian (tools/versi.py) */
(function () {
  /* Menu: tajuk besar → kumpulan [ikon, nama, penerangan, halaman]. Tambah halaman baharu di sini sahaja, sekali sahaja
     (tip-ux sengaja ada dalam Belajar dan Tips). Logo menuju ke laman utama. */
  const MENU = [
    { t: 'Mula', h: 'mula.html' },
    { t: 'Belajar', g: [
      ['🌱', 'Mula & asas', 'Baru pertama kali? Sini dulu', [
        ['belajar-roadmap.html', '🗺️', 'Peta jalan belajar', 'Nak mula dari mana, ikut urutan'],
        ['belajar-anim.html', '🎬', 'Belajar melalui animasi', 'Cerita bergerak, paling mudah'],
        ['belajar-asas-komputer.html', '💻', 'Asas komputer & internet', 'Bit, byte, CPU, DNS'],
        ['belajar.html', '🌐', 'Web dari asas', 'Apa itu website, domain, hosting'],
        ['kamus.html', '📖', 'Kamus istilah', '269 istilah, apa maksudnya'],
        ['sumber-percuma.html', '🆓', 'Sumber percuma', 'Kursus tanpa bayar'],
        ['belajar-ai.html', '🤖', 'AI untuk pemula', 'Guna AI dengan bijak']]],
      ['🖌️', 'Bina rupa laman', 'HTML, CSS, JavaScript, UI/UX', [
        ['belajar-html-css.html', '🧱', 'HTML & CSS', 'Padding, margin, kira piksel'],
        ['belajar-js.html', '⚡', 'JavaScript', 'Buat laman bergerak'],
        ['belajar-uiux.html', '🎨', 'UI/UX', 'Warna, huruf dan ruang'],
        ['tip-ux.html', '👆', '10 tip UX & UI', 'Demo sebelum dan selepas'],
        ['belajar-motion.html', '🎞️', 'Motion & animasi', 'Prinsip gerakan dan easing'],
        ['belajar-bar.html', '🧭', 'Jenis-jenis bar', 'Navbar, sidebar, 6 menu bawah'],
        ['belajar-suis.html', '🎚️', 'Suis (toggle)', '10 suis hidup, bila guna'],
        ['belajar-interaksi-ai.html', '✨', '20 mikro-interaksi AI', 'Berfikir, jawapan mengalir, sumber'],
        ['belajar-aksesibiliti.html', '♿', 'Aksesibiliti', 'Kontras dan papan kekunci'],
        ['panduan.html', '📐', 'Panduan UX & WCAG', 'Hukum UX dan kontras'],
        ['makmal-warna.html', '🎨', 'Makmal Warna', 'Kontras WCAG, skala 50-950, buta warna'],
        ['belajar-react.html', '⚛️', 'React', 'Komponen, props, state'],
        ['belajar-tailwind.html', '🌬️', 'Tailwind CSS', 'Kelas utiliti'],
        ['belajar-framer-motion.html', '🎬', 'Framer Motion', 'Animasi untuk React'],
        ['belajar-framework.html', '🧰', 'Framework & pustaka', 'React, Laravel, Tailwind']]],
      ['🗄️', 'Bina sistem', 'PHP, pangkalan data, log masuk', [
        ['belajar-struktur-projek.html', '🗂️', 'Struktur folder', 'HTML, PHP cPanel & API'],
        ['belajar-php-sistem.html', '🐘', 'Sistem PHP & MySQL', 'PDO, CSRF & Starter Kit'],
        ['belajar-sql.html', '🗄️', 'Pangkalan data', 'SQL dan jadual'],
        ['belajar-erd.html', '📐', 'Reka bentuk ERD', 'Dari idea ke jadual SQL'],
        ['belajar-api.html', '🔌', 'API', 'Cuba panggil API sebenar'],
        ['belajar-api-baik.html', '📏', '8 peraturan API', 'Demo dan kod PHP siap uji'],
        ['belajar-auth-rbac.html', '🔑', 'Log masuk & peranan', 'Auth, RBAC, sesi, JWT, OAuth'],
        ['belajar-upload-selamat.html', '📤', 'Muat naik fail selamat', 'Halang skrip dalam fail'],
        ['belajar-bayaran-my.html', '💳', 'Bayaran MY & Webhook', 'FPX, DuitNow & HMAC'],
        ['belajar-cron-backup.html', '⏰', 'Cron, backup & log', 'Automasi cPanel berkala'],
        ['belajar-demo-ke-sebenar.html', '🚀', 'Demo ke sistem sebenar', 'Peraturan di pelayan, kata laluan'],
        ['belajar-php-laravel.html', '🌉', 'PHP ke Laravel', 'Padanan PDO ke Eloquent']]],
      ['🚀', 'Terbit & jaga', 'Hosting, Git, keselamatan, ujian', [
        ['belajar-hosting.html', '🚀', 'Hosting & deploy', 'Laman sampai ke internet'],
        ['belajar-git.html', '🌿', 'Git & GitHub', 'Simpan sejarah kod'],
        ['belajar-terminal.html', '⌨️', 'Terminal asas', 'Perintah paling berguna'],
        ['belajar-keselamatan.html', '🔒', 'Keselamatan web', 'HTTPS, kata laluan, XSS'],
        ['belajar-prestasi-cache.html', '⚡', 'Prestasi & cache', 'Laman laju: WebP, indeks, cache'],
        ['belajar-pwa.html', '📲', 'PWA & luar talian', 'Manifest, service worker, cache'],
        ['belajar-ujian-uat.html', '✅', 'Ujian & UAT', 'Kes ujian dan serahan projek'],
        ['belajar-ujian-automatik.html', '🧪', 'Ujian automatik', 'Playwright & GitHub Actions']]],
      ['⌨️', 'Latihan kod', 'Tulis sendiri, disemak automatik', [
        ['makmal-kod.html', '💻', 'Makmal Kod', '10 misi tulis kod'],
        ['latihan.html', '🛠️', 'Latihan kod', '33 latihan, disemak automatik'],
        ['makmal-debug.html', '🔎', 'Makmal Debug', 'Cari dan baiki 6 pepijat sebenar']]],
      ['🐍', 'Bahasa & logik', 'Python, C, Dart, algoritma', [
        ['belajar-bahasa.html', '🔤', 'Bahasa pengaturcaraan', 'C, C++, C#, Java, PHP...'],
        ['belajar-algoritma.html', '🧠', 'Logik & algoritma', 'Bubble sort bergerak'],
        ['belajar-python.html', '🐍', 'Python', 'AI, data & automasi'],
        ['belajar-c.html', '🧩', 'C, C++ & C#', 'Satu program, tiga bahasa'],
        ['belajar-dart.html', '🎯', 'Dart & Flutter', 'Asas Dart 3 + simulator skrin telefon'],
        ['belajar-regex.html', '🔎', 'Regex', 'Cari corak teks, ada penguji'],
        ['belajar-iot.html', '📡', 'IoT', 'Sensor ke dashboard']]],
      ['📖', 'Rujukan fungsi', 'Lupa cara tulis? Cari di sini', [
        ['fungsi-html.html', '🧱', 'Tag HTML', '54 tag dan atribut, demo hidup'],
        ['fungsi-css.html', '🎨', 'Sifat CSS', '62 sifat, demo hidup'],
        ['rujukan-css.html', '📐', 'Fungsi CSS', 'clamp, grid, transform: 16 demo'],
        ['fungsi-js.html', '⚡', 'Fungsi JavaScript', '51 fungsi, hasil sebenar'],
        ['rujukan-js.html', '🧪', 'JavaScript dalam web', 'Fungsi paling kerap, boleh dicuba'],
        ['fungsi-php.html', '🐘', 'Fungsi PHP', '40 fungsi, hasil sebenar'],
        ['fungsi-sql.html', '🗄️', 'Fungsi SQL', '36 klausa, hasil sebenar'],
        ['fungsi-python.html', '🐍', 'Fungsi Python', '57 fungsi, hasil sebenar'],
        ['rujukan-python-php.html', '🖥️', 'Python & PHP dalam web', 'Kod pelayan sebenar'],
        ['fungsi-c.html', '🧩', 'Fungsi C, C++ & C#', '36 contoh, GCC sebenar'],
        ['fungsi-dart.html', '🎯', 'Fungsi Dart & Flutter', '42 widget: butang, borang & API'],
        ['fungsi-game-csharp.html', '🎮', 'Fungsi C# Game Dev', '32 fungsi Unity/Godot + Game Feel'],
        ['rujukan-game.html', '🎮', 'Kod game & web', 'C++, C#, JS + game mini']]],
      ['🐞', 'Bila ada ralat', 'Maksud mesej dan cara baiki', [
        ['belajar-ralat.html', '🐞', 'Belajar baca ralat', 'Jenis ralat dan cara nyahpepijat'],
        ['kamus-ralat.html', '🚨', 'Kamus ralat', '145 mesej, punca, penyelesaian'],
        ['ralat-http.html', '🌐', 'Ralat HTTP & 500', 'Semua kod status + senarai semak'],
        ['belajar-ralat-logik.html', '🧠', 'Ralat logik', '12 punca dengan demo']]],
      ['🎓', 'Kerjaya & bisnes', 'Pengajian, cikgu, SEO, jualan', [
        ['laluan-pengajian-kerjaya.html', '🧭', 'Diploma, Degree, Master & majoring', 'Peralihan tahap + 6 cabang CS/IT'],
        ['kit-cikgu.html', '🎓', 'Kit Cikgu & laluan kerjaya', '5 laluan, silibus & rubrik 100 markah'],
        ['belajar-seo.html', '🔍', 'SEO', 'Supaya dijumpai Google'],
        ['belajar-bisnes.html', '💰', 'Perniagaan asas', 'Harga & margin'],
        ['bina-produk-ai.html', '🚀', 'Bina produk dengan AI', 'Prompt, 12 produk jualan & kalkulator']]]
    ] },
    { t: 'Katalog', g: [
      ['✨', 'Efek & animasi', 'Benda yang bergerak', [
        ['efek.html', '✨', 'Efek', '235 efek, ada demo dan kod'],
        ['pustaka.html', '📚', 'Pustaka animasi', '600+ animasi, latar dan corak'],
        ['corak-skrol.html', '📜', 'Corak skrol', '9 cara laman bergerak bila diskrol'],
        ['skrin-memuat.html', '⏳', 'Skrin memuat', '10 loading siap salin'],
        ['makmal-3d.html', '🧊', 'Makmal 3D', 'Shader dan canvas']]],
      ['🧩', 'Komponen & susun atur', 'Butang, borang, kad, layout', [
        ['efek-ui.html', '🧩', 'Komponen interaktif', 'Toast, dialog, tab, suis'],
        ['komponen-salin.html', '📋', 'Komponen salin-tampal', '65 komponen + 8 kod API PHP'],
        ['corak-susun-atur.html', '📐', 'Corak susun atur', 'Layout biasa dan token'],
        ['layout-unik.html', '🧭', 'Layout unik', '24 susun atur kreatif'],
        ['dashboard-ui-lanjutan.html', '📊', 'Dashboard gelap', 'React dan HTML/CSS'],
        ['banding.html', '⚖️', '1 komponen, 3 cara', 'CSS, Tailwind, Bootstrap'],
        ['react-tailwind-motion.html', '⚛️', 'Coretan React', 'Dengan Tailwind dan Motion'],
        ['idea-ralat.html', '🧯', 'Paparan ralat', 'Idea 404, 500, offline, borang']]],
      ['📄', 'Templat & sistem siap', 'Ambil dan terus guna', [
        ['templat.html?cat=penuh', '🌟', 'Laman penuh', 'Website berbilang halaman yang hidup'],
        ['templat.html', '📄', 'Semua templat', '210 laman & sistem siap guna'],
        ['pakej-industri.html', '📦', 'Pakej ikut industri', 'Set lengkap untuk satu bidang'],
        ['sistem-php.html', '🐘', 'Sistem PHP penuh', 'Tonton, muat turun, naik ke cPanel'],
        ['alat-crud-php.html', '⚙️', 'Penjana CRUD PHP', 'Tampal SQL, dapat kod PHP']]],
      ['💡', 'Gaya & idea', 'Cari ilham sebelum bina', [
        ['reka-bentuk.html', '🎨', 'Gaya, palet & font', '20 gaya reka bentuk'],
        ['idea-projek.html', '💡', '83 idea projek', 'Web, sistem, IoT, game'],
        ['teknologi.html', '🧰', 'Teknologi', '62 teknologi, mana sesuai']]],
      ['🔗', 'Laman luar percuma', 'Pautan ke pustaka dan alat lain', [
        ['direktori-ui.html', '🧩', 'Pustaka komponen', 'shadcn, Bencho, beUI dan lain-lain'],
        ['direktori-ai.html', '🤖', 'Alat AI', 'Kod, reka bentuk, MCP, ejen'],
        ['direktori-aset.html', '🖼️', 'Ikon, font & gambar', 'Percuma, dengan nota lesen'],
        ['direktori-js.html', '📦', 'Pustaka JavaScript & Java', 'Disusun ikut tugas'],
        ['direktori-api.html', '🔌', 'API percuma', 'Termasuk data Malaysia']]]
    ] },
    { t: 'Templat', h: 'templat.html' },
    { t: 'Tips', g: [
      ['💡', 'Tip reka bentuk', 'Buat laman lebih kemas', [
        ['tips.html', '💡', 'Semua tip', 'Cari dan tapis ikut topik'],
        ['tip-ux.html', '👆', '10 tip UX & UI', 'Demo sebelum dan selepas'],
        ['addon-claude.html', '🔌', 'Add-on Claude yang berguna', '39 alat, bila guna dan harga'],
        ['butiran-ui.html', '🔍', '9 butiran UI', 'Biasa lawan kemas'],
        ['belajar-laman-bagus.html', '✨', '10 pelajaran laman bagus', 'Togol untuk lihat bezanya'],
        ['prinsip-animasi.html', '🎞️', '20 prinsip animasi', 'Demo klik dan tuding'],
        ['sedia-lancar.html', '🚀', 'Semak sebelum lancar', 'Senarai 20 perkara']]]
    ] }
  ];
  const here = (location.pathname.split('/').pop() || 'index.html');
  const topHere = MENU.some(m => m.h === here); /* halaman yang ada butang atas sendiri (Utama, Mula, Templat) jangan nyalakan kumpulan juga */
  const inGroup = m => !topHere && m.g && m.g.some(g => g[3].some(x => x[0] === here));
  const aktif = MENU.find(inGroup); /* satu tajuk sahaja menyala walaupun halaman ada dalam dua menu */
  const sini = m => m.g.length < 2 ? 0 : m.g.findIndex(g => g[3].some(x => x[0] === here)); /* kumpulan halaman ini, -1 jika tiada */
  const mula = m => Math.max(0, sini(m));
  const nav = document.createElement('header');
  nav.className = 'sitenav';
  let PRG = {}; try { PRG = (JSON.parse(localStorage.getItem('belajar-progress') || '{}').d) || {}; } catch (e) { }
  const tick = f => PRG['pg:' + f] ? '<u class="ck" title="Kuiz selesai">✓</u>' : '';
  const lk = (x, cls) => `<a class="${cls || 'mi'}" href="${x[0]}"${x[0] === here ? ' aria-current="page"' : ''}><i>${x[1]}</i><span><b>${x[2]}${tick(x[0])}</b><small>${x[3]}</small></span></a>`;
  /* Panel: kumpulan di kiri, isi kumpulan yang dipilih di kanan. Taip = cari dalam semua kumpulan terus. */
  const kira = m => m.g.reduce((a, g) => a + g[3].length, 0);
  const panel = m => `<div class="dd"><div class="dd-top"><input type="search" class="dd-q" placeholder="Cari dalam ${m.t}" aria-label="Cari dalam menu ${m.t}" autocomplete="off"><span class="dd-cnt" aria-live="polite">${kira(m)} halaman</span></div>
    <div class="dd-in${m.g.length < 2 ? ' satu' : ''}"><div class="dd-k">${m.g.map((g, i) => `<button type="button" class="dk${i === mula(m) ? ' on' : ''}" data-i="${i}" aria-expanded="${i === mula(m)}"><i>${g[0]}</i><span><b>${g[1]}</b><small>${g[2]}</small></span></button>`).join('')}</div>
    <div class="dd-cols">${m.g.map((g, i) => `<div class="dg${i === mula(m) ? ' on' : ''}" data-i="${i}"><h6>${g[1]}</h6><div class="dl">${g[3].map(x => lk(x)).join('')}</div></div>`).join('')}</div></div><p class="dd-0">Tiada halaman yang padan. Cuba perkataan lain.</p></div>`;
  window.addEventListener('belajar-done', e => { document.querySelectorAll('a[href="' + e.detail + '"] > span > b').forEach(b => { if (!b.querySelector('.ck')) b.insertAdjacentHTML('beforeend', '<u class="ck" title="Kuiz selesai">✓</u>'); }); });
  nav.innerHTML = `<div class="in"><a class="logo" href="index.html" title="Laman utama"><img src="icons/icon-192.png" alt=""><span>Katalog Web</span></a>
    <nav class="mn">${MENU.map(m => m.h
      ? `<a class="top${m.h === here ? ' on' : ''}" href="${m.h}"${m.h === here ? ' aria-current="page"' : ''}>${m.t}</a>`
      : `<div class="tdd${m === aktif ? ' on' : ''}"><button class="top" type="button" aria-expanded="false">${m.t} <em>▾</em></button>${panel(m)}</div>`).join('')}</nav>
    <div class="tools"><button class="sbtn" type="button" aria-label="Cari">🔍<span>Cari</span></button></div></div>`;
  document.body.prepend(nav);
  /* Bottom bar untuk telefon & tablet (<=900px): ibu jari mudah capai. Belajar/Katalog buka helaian dari bawah. */
  (function () {
    const bn = document.createElement('nav'); bn.className = 'bnav'; bn.setAttribute('aria-label', 'Menu utama');
    const gm = n => MENU.find(m => m.t === n);
    const act = n => { const m = gm(n); return m && here !== 'templat.html' && here !== 'mula.html' && (m.h ? m.h === here : m === aktif); };
    const it = (ic, t, a, extra) => `<${a ? 'a href="' + a + '"' : 'button type="button"'} class="bi${extra || ''}"${extra && extra.indexOf('on') > -1 ? ' aria-current="page"' : ''} data-t="${t}"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic}"/></svg></i><span>${t}</span></${a ? 'a' : 'button'}>`;
    bn.innerHTML = '<b class="bn-p" aria-hidden="true"></b>' + it('M12 21V11M12 13C12 8 8 6 3 6c0 5 3 7 9 7zM12 10c0-4 3-6 9-6 0 5-3 7-9 7', 'Mula', 'mula.html', here === 'mula.html' ? ' on' : '') + it('M12 6C10 4.500 7 4 3 4v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14', 'Belajar', '', act('Belajar') ? ' on' : '') + it('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', 'Katalog', '', act('Katalog') ? ' on' : '') + it('M4 4h16v16H4zM4 9h16M10 9v11', 'Templat', 'templat.html', here === 'templat.html' ? ' on' : '') + it('M9 18h6M10 21h4M8 15c-2-1.500-3-3.500-3-6a7 7 0 0114 0c0 2.500-1 4.500-3 6z', 'Tips', '', act('Tips') ? ' on' : '') + it('M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4', 'Cari', '');
    /* jubin mangga meluncur ke menu yang dipilih, juga dari halaman sebelumnya */
    const bis = [...bn.querySelectorAll('.bi')], luncur = () => { const k = bis.indexOf(bn.querySelector('.bi.sel') || bn.querySelector('.bi.on')); bn.classList.toggle('tiada', k < 0); if (k > -1) bn.style.setProperty('--k', k); return k; };
    try { const k = +sessionStorage.getItem('bn-k'); if (sessionStorage.getItem('bn-k') !== null && k > -1) { bn.classList.add('mula'); bn.style.setProperty('--k', k); requestAnimationFrame(() => requestAnimationFrame(() => { luncur(); setTimeout(() => bn.classList.remove('mula'), 320); })); } else luncur(); sessionStorage.setItem('bn-k', bis.indexOf(bn.querySelector('.bi.on'))); } catch (e) { luncur(); }
    const sh = document.createElement('div'); sh.className = 'bsheet'; sh.innerHTML = '<div class="bs-b"></div><div class="bs-p" role="dialog" aria-modal="true"><div class="bs-h"><b></b><button type="button" class="bs-x" aria-label="Tutup">✕</button></div><div class="bs-c"></div></div>';
    document.body.append(bn, sh);
    const close = () => { sh.classList.remove('open'); bn.querySelectorAll('.bi.sel').forEach(b => b.classList.remove('sel')); document.documentElement.classList.remove('bs-lock'); luncur(); };
    const open = (name, btn) => {
      const m = gm(name); sh.querySelector('.bs-h b').textContent = name;
      sh.querySelector('.bs-c').innerHTML = `<input type="search" class="bs-q" placeholder="Cari dalam ${name}" aria-label="Cari dalam menu ${name}" autocomplete="off">` + m.g.map((g, i) => `<details class="bs-d"${i === sini(m) ? ' open' : ''}><summary><i>${g[0]}</i><span><b>${g[1]}</b><small>${g[2]}</small></span></summary><div class="bs-g">${g[3].map(x => lk(x)).join('')}</div></details>`).join('') + '<p class="dd-0">Tiada halaman yang padan. Cuba perkataan lain.</p>';
      bn.querySelectorAll('.bi.sel').forEach(b => b.classList.remove('sel')); btn.classList.add('sel'); luncur();
      sh.classList.add('open'); document.documentElement.classList.add('bs-lock'); sh.querySelector('.bs-c').scrollTop = 0;
    };
    bn.addEventListener('click', e => {
      const b = e.target.closest('.bi'); if (!b) return; const t = b.dataset.t;
      if (gm(t) && gm(t).g) { e.preventDefault(); b.classList.contains('sel') ? close() : open(t, b); }
      else if (t === 'Cari') { close(); window.openSearch && window.openSearch(); }
      else close();
    });
    /* satu kumpulan terbuka pada satu masa; semasa mencari, semua kumpulan yang padan dibuka */
    sh.addEventListener('toggle', e => { const d = e.target; if (d.open && !sh.querySelector('.bs-q').value) sh.querySelectorAll('.bs-d[open]').forEach(x => { if (x !== d) x.open = false; }); }, true);
    sh.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase(), ds = [...sh.querySelectorAll('.bs-d')]; let n = 0;
      ds.forEach(d => { let v = 0; d.querySelectorAll('.mi').forEach(a => { const ok = !q || a.textContent.toLowerCase().includes(q); a.classList.toggle('hidden', !ok); v += ok; }); d.classList.toggle('hidden', !v); d.open = q ? !!v : false; n += v; });
      if (!q) { const i = sini(gm(sh.querySelector('.bs-h b').textContent)); if (i > -1) ds[i].open = true; }
      sh.classList.toggle('kosong', !n);
    });
    sh.addEventListener('click', e => { if (e.target.closest('.bs-b,.bs-x') || e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    /* sembunyi bila skrol ke bawah jauh, muncul bila skrol ke atas */
    let ly = scrollY; addEventListener('scroll', () => { const y = scrollY; if (sh.classList.contains('open')) return; bn.classList.toggle('hide', y > ly + 6 && y > 300); if (y < ly - 4 || y < 300) bn.classList.remove('hide'); ly = y; }, { passive: true });
  })();
  window.openSearch = () => { window.__openSearchPending = true; const sc = document.createElement('script'); sc.src = 'js/search.js' + VF; document.body.appendChild(sc); };
  /* buka / tutup dropdown (klik, bukan hover, supaya berfungsi di telefon) */
  const closeAll = () => { nav.querySelectorAll('.tdd.open').forEach(d => { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); }); };
  nav.addEventListener('click', e => {
    const b = e.target.closest('.tdd > button');
    if (b) { const d = b.parentNode, was = d.classList.contains('open'); closeAll(); if (!was) { d.classList.add('open'); b.setAttribute('aria-expanded', 'true'); const qi = d.querySelector('.dd-q'); if (qi) { qi.value = ''; qi.dispatchEvent(new Event('input')); setTimeout(() => qi.focus(), 30); } } return; }
    const k = e.target.closest('.dk');
    if (k) { const d = k.closest('.dd'); d.querySelectorAll('.dk').forEach(x => { x.classList.toggle('on', x === k); x.setAttribute('aria-expanded', x === k); }); d.querySelectorAll('.dg').forEach(x => x.classList.toggle('on', x.dataset.i === k.dataset.i)); return; }
    if (e.target.closest('.sbtn')) { closeAll(); window.openSearch && window.openSearch(); }
  });
  nav.addEventListener('input', e => {
    const qi = e.target.closest('.dd-q'); if (!qi) return;
    const dd = qi.closest('.dd'), q = qi.value.trim().toLowerCase(); dd.classList.toggle('cari', !!q);
    let vis = 0, tot = 0;
    dd.querySelectorAll('.dg').forEach(g => {
      let gv = 0;
      g.querySelectorAll('.mi').forEach(a => {
        tot++;
        const ok = !q || a.textContent.toLowerCase().includes(q);
        a.classList.toggle('hidden', !ok);
        if (ok) { vis++; gv++; }
      });
      g.classList.toggle('hidden', gv === 0);
    });
    const cnt = dd.querySelector('.dd-cnt');
    if (cnt) cnt.textContent = q ? `${vis} daripada ${tot} halaman` : `${tot} halaman`; dd.classList.toggle('kosong', !vis);
  });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); window.openSearch && window.openSearch(); } });

  /* Header melekat (sticky): ukur tinggi sebenar supaya bar tapisan melekat di bawahnya
     dan pautan #anchor tidak tersorok di bawah header. */
  const root = document.documentElement;
  const ukur = () => {
    const h = nav.offsetHeight, bar = document.querySelector('.filters, .bar');
    root.style.setProperty('--navh', h + 'px');
    root.style.setProperty('--stick', (h + (bar ? bar.offsetHeight : 0)) + 'px');
  };
  ukur(); addEventListener('resize', ukur, { passive: true }); addEventListener('load', ukur);

  /* Butang salin: <button class="copy" data-copy="teks"> atau dalam <pre class="code"> */
  document.querySelectorAll('pre.code').forEach(p => {
    if (p.querySelector('.copy')) return;
    const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'Salin'; p.appendChild(b);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.copy'); if (!b) return;
    const txt = b.dataset.copy ?? b.closest('pre').innerText.replace(/Salin$|Disalin ✓$/, '').trim();
    const done = () => { const o = b.textContent; b.textContent = 'Disalin ✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = o; b.classList.remove('ok'); }, 1400); };
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(done).catch(() => {
      const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (_) {} t.remove();
    });
  });

  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js'));

  /* ===== Navigasi topik: seterusnya / kembali ke Mula ===== */
  const LALUAN = [['belajar-roadmap.html','Peta jalan belajar'],['laluan-pengajian-kerjaya.html','Diploma, Degree & majoring'],['kit-cikgu.html','Kit Cikgu & laluan kerjaya'],['belajar-asas-komputer.html','Asas komputer & internet'],['belajar-anim.html','Belajar melalui animasi'],['belajar.html','Belajar web dari asas'],['belajar-html-css.html','HTML & CSS'],['belajar-js.html','JavaScript'],['latihan.html','Latihan kod'],['belajar-python.html','Python'],['belajar-bahasa.html','Bahasa pengaturcaraan'],['belajar-c.html','C, C++ & C#'],['belajar-dart.html','Dart & Flutter'],['makmal-kod.html','Makmal Kod'],['belajar-uiux.html','UI/UX dengan mendalam'],['tip-ux.html','10 tip UX & UI'],['tips.html','Semua tip'],['makmal-warna.html','Makmal Warna'],['belajar-bar.html','Jenis-jenis bar'],['belajar-suis.html','Suis (toggle)'],['belajar-interaksi-ai.html','20 mikro-interaksi AI'],['belajar-api.html','API praktikal'],['belajar-api-baik.html','8 peraturan API'],['belajar-sql.html','Pangkalan data & SQL'],['belajar-erd.html','Reka bentuk ERD & jadual'],['belajar-seo.html','SEO & pemasaran SME'],['belajar-bisnes.html','Perniagaan asas'],['bina-produk-ai.html','Bina produk dengan AI'],['belajar-iot.html','IoT & web'],['belajar-git.html','Git & GitHub'],['belajar-regex.html','Regex dengan penguji hidup'],['belajar-terminal.html','Terminal asas'],['belajar-struktur-projek.html','Struktur folder & seni bina'],['belajar-php-sistem.html','Bina sistem PHP & MySQL'],['belajar-bayaran-my.html','Gerbang bayaran MY & Webhook'],['belajar-auth-rbac.html','Autentikasi & RBAC'],['belajar-upload-selamat.html','Muat naik fail selamat'],['belajar-cron-backup.html','Cron Job, backup & log'],['belajar-demo-ke-sebenar.html','Dari demo ke sistem sebenar'],['belajar-pwa.html','PWA & luar talian'],['belajar-ujian-automatik.html','Ujian automatik (Playwright & Actions)'],['belajar-php-laravel.html','Jambatan PHP ke Laravel'],['belajar-ujian-uat.html','Ujian sistem & UAT'],['belajar-prestasi-cache.html','Prestasi web & caching'],['belajar-keselamatan.html','Keselamatan web'],['belajar-hosting.html','Hosting & deploy'],['belajar-aksesibiliti.html','Aksesibiliti'],['belajar-algoritma.html','Logik & algoritma'],['belajar-framework.html','Framework & pustaka'],['belajar-ai.html','AI untuk pemula'],['rujukan-css.html','Rujukan CSS'],['rujukan-js.html','Rujukan JavaScript'],['rujukan-python-php.html','Python & PHP dalam web'],['rujukan-game.html','Kod game & web'],['fungsi-html.html','Tag & atribut HTML'],['fungsi-css.html','Sifat CSS'],['fungsi-python.html','Fungsi Python'],['fungsi-js.html','Fungsi JavaScript'],['fungsi-php.html','Fungsi PHP'],['fungsi-sql.html','Fungsi SQL'],['fungsi-c.html','Fungsi C, C++ & C#'],['fungsi-dart.html','Fungsi Dart & Flutter'],['fungsi-game-csharp.html','Fungsi C# Game Dev'],['belajar-ralat.html','Belajar ralat'],['kamus-ralat.html','Kamus ralat'],['ralat-http.html','Ralat HTTP & 500'],['belajar-ralat-logik.html','Ralat logik'],['makmal-debug.html','Makmal Debug (Cari Bug)'],['efek-ui.html','Komponen UI'],['idea-projek.html','Idea projek'],['pakej-industri.html','Pakej Siap Lancar'],['alat-crud-php.html','Penjana CRUD PHP'],['kamus.html','Kamus istilah'],['sumber-percuma.html','Sumber belajar percuma'],['templat.html','Templat siap guna'],['direktori-ui.html','Pustaka komponen UI'],['direktori-ai.html','Alat AI'],['direktori-aset.html','Ikon, font & aset'],['direktori-js.html','Pustaka JS & Java'],['direktori-api.html','API percuma'],['komponen-salin.html','Komponen salin'],['corak-susun-atur.html','Corak susun atur'],['corak-skrol.html','Corak skrol'],['skrin-memuat.html','10 skrin memuat'],['butiran-ui.html','9 butiran UI'],['sedia-lancar.html','Sedia lancar'],['belajar-laman-bagus.html','Pelajaran laman bagus'],['layout-unik.html','Layout web unik'],['prinsip-animasi.html','20 prinsip animasi'],['dashboard-ui-lanjutan.html','Dashboard UI gelap'],['belajar-react.html','React'],['belajar-tailwind.html','Tailwind CSS'],['belajar-framer-motion.html','Framer Motion'],['react-tailwind-motion.html','Coretan React/Tailwind/Motion']];
  const idx = LALUAN.findIndex(x => x[0] === here);
  if (idx > -1) {
    const nx = LALUAN[idx + 1], f = document.createElement('div');
    f.className = 'topnav';
    f.innerHTML = `<div class="tn-in"><div class="tn-c">Topik ${idx + 1} daripada ${LALUAN.length}</div><div class="tn-b"><a class="tn-back" href="mula.html">← Kembali ke Mula</a>${nx ? `<a class="tn-next" href="${nx[0]}"><small>Topik seterusnya</small><b>${nx[1]} →</b></a>` : `<a class="tn-next" href="mula.html"><small>Tahniah, laluan selesai!</small><b>Kembali ke Mula 🎉</b></a>`}</div></div>`;
    document.body.appendChild(f);
  }

  /* ===== Kongsi halaman (SMO): WhatsApp, Facebook, salin pautan ===== */
  if (here !== '404.html') {
    const u = location.origin + location.pathname, U = encodeURIComponent(u), kg = document.createElement('div'); kg.className = 'kongsi';
    kg.innerHTML = `<b>Kongsi halaman ini</b><a href="https://wa.me/?text=${encodeURIComponent(document.title + '\n' + u)}" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.facebook.com/sharer/sharer.php?u=${U}" target="_blank" rel="noopener">Facebook</a><button type="button" class="copy" data-copy="${u}">Salin pautan</button>`;
    if (navigator.share) { const sb = document.createElement('button'); sb.type = 'button'; sb.textContent = 'Kongsi melalui app lain'; sb.onclick = () => navigator.share({ title: document.title, url: u }).catch(() => {}); kg.querySelector('b').after(sb); }
    (document.querySelector('.topnav .tn-in') || document.querySelector('body > footer, body > .wrap > footer') || [...document.querySelectorAll('body > .wrap, body > main')].pop() || document.body).append(kg);
  }

  if (here !== 'index.html') { const ij = document.createElement('script'); ij.src = 'js/interaktif.js' + VF; document.body.appendChild(ij); }

  /* ===== Bahasa BM / EN ===== */
  const lb = document.createElement('button');
  lb.className = 'langbtn'; lb.type = 'button';
  const lang = () => { try { return localStorage.getItem('lang') || 'ms'; } catch (e) { return 'ms'; } };
  lb.textContent = lang() === 'en' ? 'BM' : 'EN';
  lb.setAttribute('aria-label', 'Tukar bahasa / Switch language');
  /* kamus EN: hanya bila bahasa EN dipilih, dan hanya untuk halaman ini (js/en/, tools/i18n_halaman.py); js/i18n.js penuh sebagai sandaran */
  let i18nLoading = false;
  const loadI18n = () => { if (window.I18N || i18nLoading) return; i18nLoading = true; const ambil = (u, g) => { const sc = document.createElement('script'); sc.src = u + VF; sc.onerror = g; document.body.appendChild(sc); }; ambil('js/en/' + here.replace(/\.html$/, '') + '.js', () => ambil('js/i18n.js')); };
  lb.onclick = () => { try { localStorage.setItem('lang', lang() === 'en' ? 'ms' : 'en'); } catch (e) {} lb.textContent = lang() === 'en' ? 'BM' : 'EN'; if (window.I18N) I18N.apply(); else if (lang() === 'en') loadI18n(); };
  const tl = nav.querySelector('.tools'); tl.append(lb);
  if (window.TEMA) { /* butang cerah / gelap (js/tema.js) */
    const tb = document.createElement('button'); tb.className = 'temabtn'; tb.type = 'button'; tb.setAttribute('aria-label', 'Mod gelap'); tb.title = 'Mod gelap';
    tb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="bl" d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/><path class="mt" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>';
    tb.onclick = TEMA.tukar; tl.append(tb); TEMA.pakai();
  }
  if (lang() === 'en') loadI18n();

  /* ===== Efek halus: bar skrol + muncul bila skrol ===== */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pb = document.createElement('div'); pb.className = 'scrollbar-fx'; document.body.appendChild(pb);
  const upd = () => { const h = document.documentElement; pb.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
  addEventListener('scroll', upd, { passive: true }); upd();
  if (!RM && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }), { threshold: .08 });
    document.querySelectorAll('.sec, .cards > *, .pg-head, .hero, .tn-in').forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el); });
    setTimeout(() => document.querySelectorAll('.rv:not(.rv-in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('rv-in'); }), 1500);
  }

  /* ===== Kartun penunjuk jalan ===== */
  if (document.querySelector('.wrap.bl') && !document.querySelector('.mascot')) {
    const tips = { 'addon-claude.html': ['Pilih tujuan dahulu, kemudian tapis ikut harga.'], 'mula.html': ['Hai! Mulakan dengan kad Animasi 👇'], 'belajar-anim.html': ['Tekan ▶ Main, lalu baca gelembung cerita.'], 'tip-ux.html': ['Tekan Cuba, banding kiri dan kanan.'], 'makmal-kod.html': ['Pilih satu misi, tulis kod, tekan Semak!'] };
    const tp = (tips[here] || ['Selesai baca? Tekan "Topik seterusnya" di bawah.'])[0];
    const mc = document.createElement('div'); mc.className = 'mascot';
    mc.innerHTML = `<button class="mc" aria-label="Kawan pembantu">🦉</button><div class="mt">${tp}</div>`;
    mc.querySelector('.mc').onclick = () => mc.classList.toggle('hide');
    document.body.appendChild(mc);
    setTimeout(() => mc.classList.add('hide'), 9000);
  }

  /* ===== Ilustrasi kartun di tajuk ===== */
  const SC = {
    'mula.html': ['🚀', '🧒', '⭐', 'Jom mula belajar!'], 'belajar-anim.html': ['🧑‍🍳', '🍛', '🧒', 'Web macam restoran'], 'belajar.html': ['🌐', '🏠', '🧒', 'Kenali web'],
    'makmal-kod.html': ['💻', '🧒', '✨', 'Tulis kod pertama'], 'belajar-uiux.html': ['🎨', '🖌️', '🧒', 'Reka yang cantik'], 'belajar-api.html': ['📦', '🛵', '🔌', 'Kurier data'],
    'belajar-sql.html': ['🗄️', '🔎', '🧒', 'Rumah data'], 'belajar-seo.html': ['🕷️', '🔍', '🏪', 'Dijumpai Google'], 'belajar-bisnes.html': ['🛍️', '💰', '🧒', 'Kedai kecil'],
    'tip-ux.html': ['👆', '✨', '🧒', 'Kecil tapi terasa'], 'tips.html': ['💡', '📌', '🧒', 'Petua pantas'],
    'belajar-iot.html': ['📡', '🌡️', '💡', 'Dunia fizikal']
  };
  const ph = document.querySelector('.wrap.bl .pg-head');
  if (ph && SC[here]) {
    const [a, b, c, cap] = SC[here];
    const d = document.createElement('div'); d.className = 'toon'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<i class="tc c1">☁️</i><i class="tc c2">☁️</i><span class="tz z1">${a}</span><span class="tz z2">${b}</span><span class="tz z3">${c}</span><em>${cap}</em><u></u>`;
    ph.appendChild(d);
  }
})();

/* Butang "?" istilah: hanya halaman kumpulan Belajar (bukan Katalog, bukan Kamus) */
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  var bel = (window.__belajarPages || null);
  var nav = document.querySelector('.sitenav .tdd.on > .top');
  if (!nav || nav.textContent.indexOf('Belajar') !== 0 || here === 'kamus.html') return;
  var b = function (s, c) { var x = document.createElement('script'); x.src = s + VF; x.defer = true; if (c) x.onload = c; document.head.appendChild(x); };
  b('js/glosari-data.js', function () { b('js/glosari.js'); });
})();

/* Pautan Latihan di hujung halaman Belajar yang berkaitan */
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  var M = { 'belajar-html-css.html': ['html', 'HTML dan CSS'], 'belajar-js.html': ['js', 'JavaScript'], 'belajar-algoritma.html': ['js', 'logik dan fungsi'], 'belajar-regex.html': ['regex', 'regex'], 'belajar-bahasa.html': ['js', 'fungsi'], 'belajar-uiux.html': ['css', 'CSS'], 'fungsi-js.html': ['js', 'JavaScript'], 'fungsi-css.html': ['css', 'CSS'], 'fungsi-html.html': ['html', 'HTML'], 'rujukan-css.html': ['css', 'CSS'], 'rujukan-js.html': ['js', 'JavaScript'] };
  var m = M[here]; if (!m) return;
  var run = function () {
    var ws = document.querySelectorAll('.wrap'), host = ws.length ? ws[ws.length - 1] : document.body, d = document.createElement('div'); d.className = 'ltlink';
    d.innerHTML = '<b>🛠️ Sudah baca? Cuba sendiri.</b><span>Latihan ' + m[1] + ' dengan semakan automatik.</span><a href="latihan.html#s-' + ({ js: 1, html: 2, css: 3, regex: 4 }[m[0]]) + '">Buka latihan →</a>';
    host.appendChild(d);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
