/* ===== Skrip kongsi: nav, butang salin, service worker ===== */
(function () {
  /* Menu: tajuk besar + dropdown. Tambah halaman baharu di sini sahaja. */
  const MENU = [
    { t: 'Utama', h: 'index.html' },
    { t: 'Mula', h: 'mula.html' },
    { t: 'Belajar', g: [
      ['Mulakan', [['belajar-roadmap.html', '🧭', 'Peta jalan belajar', 'Mula dari mana, ikut urutan'], ['laluan-pengajian-kerjaya.html', '🧭', 'Diploma, Degree, Master & majoring', 'Peralihan tahap + 6 cabang CS/IT'], ['kit-cikgu.html', '🎓', 'Kit Cikgu & laluan kerjaya', '5 laluan, silibus & rubrik 100 markah'], ['belajar-asas-komputer.html', '💻', 'Asas komputer & internet', 'Bit, byte, CPU, DNS'], ['belajar-anim.html', '🎬', 'Animasi', 'Cerita bergerak, paling mudah'], ['belajar.html', '🌐', 'Web dari asas', 'Domain, hosting, HTTP'], ['kamus.html', '📖', 'Kamus istilah', '269 istilah, apa maksudnya'], ['sumber-percuma.html', '🆓', 'Sumber percuma', 'Kursus tanpa bayar'], ['belajar-ai.html', '🤖', 'AI untuk pemula', 'Guna AI dengan bijak']]],
      ['Bahasa & kod', [['belajar-html-css.html', '🧱', 'HTML & CSS', 'Padding, margin, kira piksel'], ['belajar-js.html', '⚡', 'JavaScript', 'Buat laman bergerak'], ['latihan.html', '🛠️', 'Latihan kod', '33 latihan, disemak automatik'], ['belajar-python.html', '🐍', 'Python', 'AI, data & automasi'], ['belajar-bahasa.html', '🔤', 'Bahasa pengaturcaraan', 'C, C++, C#, Java, PHP...'], ['belajar-c.html', '🧩', 'C, C++ & C#', 'Satu program, tiga bahasa'], ['belajar-dart.html', '🎯', 'Dart & Flutter', 'Asas Dart 3 + simulator skrin telefon'], ['belajar-algoritma.html', '🧠', 'Logik & algoritma', 'Bubble sort bergerak'], ['belajar-framework.html', '🧰', 'Framework & pustaka', 'React, Laravel, Tailwind'], ['makmal-kod.html', '💻', 'Makmal Kod', '10 misi tulis kod']]],
      ['Sistem & backend PHP', [['belajar-struktur-projek.html', '🗂️', 'Struktur folder', 'HTML, PHP cPanel & API'], ['belajar-php-sistem.html', '🐘', 'Sistem PHP & MySQL', 'PDO, CSRF & Starter Kit'], ['belajar-erd.html', '📐', 'Reka bentuk ERD', 'Dari idea ke jadual SQL'], ['belajar-bayaran-my.html', '💳', 'Bayaran MY & Webhook', 'FPX, DuitNow & HMAC'], ['belajar-auth-rbac.html', '🔑', 'Auth & RBAC', 'Sesi, JWT, OAuth & peranan'], ['belajar-upload-selamat.html', '📤', 'Upload fail selamat', 'finfo_file & halang skrip'], ['belajar-cron-backup.html', '⏰', 'Cron, backup & log', 'Automasi cPanel berkala'], ['belajar-demo-ke-sebenar.html', '🚀', 'Demo ke sistem sebenar', 'Peraturan di pelayan, kata laluan'], ['belajar-pwa.html', '📲', 'PWA & luar talian', 'Manifest, service worker, cache'], ['belajar-ujian-automatik.html', '🧪', 'Ujian automatik', 'Playwright & GitHub Actions'], ['belajar-php-laravel.html', '🌉', 'PHP ke Laravel', 'Padanan PDO ke Eloquent']]],
      ['Fungsi bahasa', [['fungsi-python.html', '🐍', 'Fungsi Python', '57 fungsi, hasil sebenar'], ['fungsi-js.html', '⚡', 'Fungsi JavaScript', '51 fungsi, hasil sebenar'], ['fungsi-php.html', '🐘', 'Fungsi PHP', '40 fungsi, hasil sebenar'], ['fungsi-sql.html', '🗄️', 'Fungsi SQL', '36 klausa, hasil sebenar'], ['fungsi-c.html', '🧩', 'Fungsi C, C++ & C#', '36 contoh, GCC sebenar'], ['fungsi-dart.html', '🎯', 'Fungsi Dart & Flutter', '42 widget: butang, borang & API'], ['fungsi-game-csharp.html', '🎮', 'Fungsi C# Game Dev', '32 fungsi Unity/Godot + Game Feel'], ['fungsi-html.html', '🧱', 'Tag & atribut HTML', '54 dengan demo hidup'], ['fungsi-css.html', '🎨', 'Sifat CSS', '62 dengan demo hidup']]],
      ['Rujukan & ralat', [['rujukan-css.html', '📐', 'Rujukan CSS', '16 fungsi dengan demo'], ['rujukan-js.html', '🧪', 'Rujukan JavaScript', 'Fungsi yang boleh dicuba'], ['rujukan-python-php.html', '🖥️', 'Python & PHP dalam web', 'Kod pelayan sebenar'], ['rujukan-game.html', '🎮', 'Kod game & web', 'C++, C#, JS + game mini'], ['belajar-ralat.html', '🐞', 'Belajar ralat', 'Jenis, cara baca, nyahpepijat'], ['kamus-ralat.html', '🚨', 'Kamus ralat', '145 mesej, punca, penyelesaian'], ['ralat-http.html', '🌐', 'Ralat HTTP & 500', 'Semua kod status + senarai semak'], ['belajar-ralat-logik.html', '🧠', 'Ralat logik', '12 punca dengan demo'], ['makmal-debug.html', '🔎', 'Makmal Debug', 'Cari & baiki 6 bug sebenar']]],
      ['Alat, ujian & web', [['belajar-git.html', '🌿', 'Git & GitHub', 'Simpan sejarah kod'], ['belajar-regex.html', '🔎', 'Regex', 'Penguji hidup, corak teks'], ['belajar-terminal.html', '⌨️', 'Terminal asas', 'Perintah paling berguna'], ['belajar-hosting.html', '🚀', 'Hosting & deploy', 'Laman sampai ke internet'], ['belajar-keselamatan.html', '🔒', 'Keselamatan web', 'HTTPS, kata laluan, XSS'], ['belajar-ujian-uat.html', '✅', 'Ujian & UAT', 'Kes ujian & serahan projek'], ['belajar-prestasi-cache.html', '⚡', 'Prestasi & caching', 'WebP, indeks SQL & cache', ['belajar-react.html', '⚛️', 'React', 'Komponen, props, state'], ['belajar-tailwind.html', '🌬️', 'Tailwind CSS', 'Kelas utiliti'], ['belajar-framer-motion.html', '🎬', 'Framer Motion', 'Animasi untuk React']]]],
      ['Reka bentuk & data', [['belajar-uiux.html', '🎨', 'UI/UX', 'Warna, huruf, ruang'], ['belajar-aksesibiliti.html', '♿', 'Aksesibiliti', 'Kontras dan papan kekunci'], ['panduan.html', '📐', 'Panduan UX & WCAG', 'Hukum UX dan kontras'], ['belajar-bar.html', '🧭', 'Jenis-jenis bar', 'Navbar, sidebar, floating, hamburger'], ['belajar-api.html', '🔌', 'API', 'Cuba panggil API sebenar'], ['belajar-sql.html', '🗄️', 'Pangkalan data', 'SQL dan jadual'], ['belajar-iot.html', '📡', 'IoT', 'Sensor ke dashboard'], ['belajar-motion.html', '🎞️', 'Gerakan', 'Motion & animasi'], ['makmal-warna.html', '🎨', 'Makmal Warna', 'Kontras WCAG, skala 50-950, buta warna']]],
      ['Perniagaan', [['belajar-seo.html', '🔍', 'SEO', 'Supaya dijumpai Google'], ['belajar-bisnes.html', '💰', 'Perniagaan asas', 'Harga & margin'], ['bina-produk-ai.html', '🚀', 'Bina produk dengan AI', 'Prompt, 12 produk jualan & kalkulator']]]
    ] },
    { t: 'Katalog', g: [
      ['Cari idea & pakej', [['templat.html?cat=penuh', '🌟', 'Laman Penuh (Hidup)', '15 website multi-halaman berfungsi'], ['pakej-industri.html', '📦', 'Pakej Siap Lancar', 'Bundle ikut industri & FYP'], ['templat.html', '📄', 'Templat', '207 laman & sistem siap guna'], ['sistem-php.html', '🐘', 'Sistem PHP penuh', 'Tonton & muat turun'], ['alat-crud-php.html', '⚙️', 'Penjana CRUD PHP', 'SQL → kod PHP 8.2 selamat'], ['idea-projek.html', '💡', 'Idea projek', 'Idea web, IoT, sistem'], ['idea-ralat.html', '🧯', 'Idea paparan ralat', '404, 500, offline, borang'], ['efek-ui.html', '🧩', 'Komponen UI', 'Komponen interaktif']]],
      ['Pustaka efek', [['index.html', '🏠', 'Utama', 'Semua bahagian'], ['efek.html', '✨', 'Efek', '226 efek & animasi'], ['pustaka.html', '📚', 'Pustaka', '600+ demo hidup'], ['makmal-3d.html', '🧪', 'Makmal 3D', 'Shader & canvas']]],
      ['Reka & teknologi', [['reka-bentuk.html', '🎨', 'Reka Bentuk', '20 gaya, palet, font'], ['banding.html', '⚖️', '3 Cara', 'CSS / Tailwind / Bootstrap'], ['teknologi.html', '🛠️', 'Teknologi', '62 teknologi']]],
      ['Direktori & rujukan', [['direktori-ui.html', '🧩', 'Pustaka komponen UI', 'Aceternity, Bencho, shadcn dll'], ['direktori-ai.html', '🤖', 'Alat AI untuk membangun', 'Kod, UI, MCP, agen'], ['direktori-aset.html', '🎨', 'Ikon, font & aset', 'Percuma, dengan nota lesen'], ['direktori-js.html', '📚', 'Pustaka JS & Java', 'Ikut tugas'], ['direktori-api.html', '🔌', 'API percuma', 'Termasuk data Malaysia'], ['komponen-salin.html', '📋', 'Komponen salin', '22 komponen siap guna'], ['corak-susun-atur.html', '📐', 'Corak susun atur', 'Layout & token'], ['corak-skrol.html', '📜', 'Corak skrol', '9 cara skrol, kod siap'], ['skrin-memuat.html', '⏳', '10 skrin memuat', 'Loading siap salin'], ['butiran-ui.html', '🔍', '9 butiran UI', 'Biasa lawan kemas'], ['sedia-lancar.html', '🚀', 'Sedia lancar', 'Semak 20 perkara'], ['react-tailwind-motion.html', '⚛️', 'Coretan React/Tailwind/Motion', 'Kod + pratonton'], ['layout-unik.html', '🧭', 'Layout web unik', '24 layout kreatif'], ['prinsip-animasi.html', '🎞️', '20 prinsip animasi', 'Demo klik & tuding'], ['dashboard-ui-lanjutan.html', '📊', 'Dashboard UI gelap', 'React + HTML/CSS'], ['belajar-laman-bagus.html', '✨', 'Pelajaran laman bagus', '10 prinsip, togol bezanya']]],
    ] },
    { t: 'Templat', h: 'templat.html' }
  ];
  const here = (location.pathname.split('/').pop() || 'index.html');
  const topHere = MENU.some(m => m.h === here); /* halaman yang ada butang atas sendiri (Utama, Mula, Templat) jangan nyalakan kumpulan juga */
  const inGroup = m => !topHere && m.g && m.g.some(([, it]) => it.some(x => x[0] === here));
  const nav = document.createElement('header');
  nav.className = 'sitenav';
  let PRG = {}; try { PRG = (JSON.parse(localStorage.getItem('belajar-progress') || '{}').d) || {}; } catch (e) { }
  const tick = f => PRG['pg:' + f] ? '<u class="ck" title="Kuiz selesai">✓</u>' : '';
  const lk = (x, cls) => `<a class="${cls || 'mi'}" href="${x[0]}"${x[0] === here ? ' aria-current="page"' : ''}><i>${x[1]}</i><span><b>${x[2]}${tick(x[0])}</b><small>${x[3]}</small></span></a>`;
  const panel = m => {
    const tot = m.g.reduce((a, [, it]) => a + it.length, 0);
    return `<div class="dd" role="menu"><div class="dd-top"><input type="search" class="dd-q" placeholder="Tapis pantas dalam ${m.t} (cth: PHP, SQL, FPX, ralat)…" aria-label="Tapis menu ${m.t}"><span class="dd-cnt">${tot} topik</span></div><div class="dd-cols">${m.g.map(([n, it]) => `<div class="dg"><h6>${n}</h6>${it.map(x => lk(x)).join('')}</div>`).join('')}</div></div>`;
  };
  window.addEventListener('belajar-done', e => { document.querySelectorAll('a[href="' + e.detail + '"] > span > b').forEach(b => { if (!b.querySelector('.ck')) b.insertAdjacentHTML('beforeend', '<u class="ck" title="Kuiz selesai">✓</u>'); }); });
  nav.innerHTML = `<div class="in"><a class="logo" href="index.html"><img src="icons/icon-192.png" alt=""><span>Katalog Web</span></a>
    <nav class="mn">${MENU.map(m => m.h
      ? `<a class="top${m.h === here ? ' on' : ''}" href="${m.h}"${m.h === here ? ' aria-current="page"' : ''}>${m.t}</a>`
      : `<div class="tdd${inGroup(m) ? ' on' : ''}"><button class="top" type="button" aria-expanded="false" aria-haspopup="true">${m.t} <em>▾</em></button>${panel(m)}</div>`).join('')}</nav>
    <div class="tools"><button class="sbtn" type="button" aria-label="Cari">🔍<span>Cari</span></button><button class="mbtn" type="button" aria-label="Menu" aria-expanded="false"><b></b><b></b><b></b></button></div>
    <div class="mpanel">${MENU.map(m => m.h ? `<a class="mtop" href="${m.h}">${m.t}</a>` : `<details${inGroup(m) ? ' open' : ''}><summary>${m.t}</summary>${m.g.map(([n, it]) => `<h6>${n}</h6>${it.map(x => lk(x, 'mi')).join('')}`).join('')}</details>`).join('')}</div></div>`;
  document.body.prepend(nav);
  /* Bottom bar untuk telefon & tablet (<=900px): ibu jari mudah capai. Belajar/Katalog buka helaian dari bawah. */
  (function () {
    const bn = document.createElement('nav'); bn.className = 'bnav'; bn.setAttribute('aria-label', 'Menu utama');
    const gm = n => MENU.find(m => m.t === n);
    const act = n => { const m = gm(n); return m && here !== 'templat.html' && here !== 'mula.html' && (m.h ? m.h === here : inGroup(m)); };
    const it = (ic, t, a, extra) => `<${a ? 'a href="' + a + '"' : 'button type="button"'} class="bi${extra || ''}"${extra && extra.indexOf('on') > -1 ? ' aria-current="page"' : ''} data-t="${t}"><i>${ic}</i><span>${t}</span></${a ? 'a' : 'button'}>`;
    bn.innerHTML = it('🌱', 'Mula', 'mula.html', here === 'mula.html' ? ' on' : '') + it('📘', 'Belajar', '', act('Belajar') ? ' on' : '') + it('🧰', 'Katalog', '', act('Katalog') ? ' on' : '') + it('🧩', 'Templat', 'templat.html', here === 'templat.html' ? ' on' : '') + it('🔍', 'Cari', '');
    const sh = document.createElement('div'); sh.className = 'bsheet'; sh.innerHTML = '<div class="bs-b"></div><div class="bs-p" role="dialog" aria-modal="true"><div class="bs-h"><b></b><button type="button" class="bs-x" aria-label="Tutup">✕</button></div><div class="bs-c"></div></div>';
    document.body.append(bn, sh);
    const close = () => { sh.classList.remove('open'); bn.querySelectorAll('.bi.sel').forEach(b => b.classList.remove('sel')); document.documentElement.classList.remove('bs-lock'); };
    const open = (name, btn) => {
      const m = gm(name); sh.querySelector('.bs-h b').textContent = name;
      sh.querySelector('.bs-c').innerHTML = m.g.map(([n, items]) => `<h6>${n}</h6><div class="bs-g">${items.map(x => lk(x, 'mi')).join('')}</div>`).join('');
      bn.querySelectorAll('.bi.sel').forEach(b => b.classList.remove('sel')); btn.classList.add('sel');
      sh.classList.add('open'); document.documentElement.classList.add('bs-lock'); sh.querySelector('.bs-c').scrollTop = 0;
    };
    bn.addEventListener('click', e => {
      const b = e.target.closest('.bi'); if (!b) return; const t = b.dataset.t;
      if (t === 'Belajar' || t === 'Katalog') { e.preventDefault(); b.classList.contains('sel') ? close() : open(t, b); }
      else if (t === 'Cari') { close(); window.openSearch && window.openSearch(); }
      else close();
    });
    sh.addEventListener('click', e => { if (e.target.closest('.bs-b,.bs-x') || e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    /* sembunyi bila skrol ke bawah jauh, muncul bila skrol ke atas */
    let ly = scrollY; addEventListener('scroll', () => { const y = scrollY; if (sh.classList.contains('open')) return; bn.classList.toggle('hide', y > ly + 6 && y > 300); if (y < ly - 4 || y < 300) bn.classList.remove('hide'); ly = y; }, { passive: true });
  })();
  window.openSearch = () => { window.__openSearchPending = true; const sc = document.createElement('script'); sc.src = 'js/search.js'; document.body.appendChild(sc); };
  /* buka / tutup dropdown (klik, bukan hover, supaya berfungsi di telefon) */
  const closeAll = () => { nav.querySelectorAll('.tdd.open').forEach(d => { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); }); nav.classList.remove('mopen'); nav.querySelector('.mbtn').setAttribute('aria-expanded', 'false'); };
  nav.addEventListener('click', e => {
    const b = e.target.closest('.tdd > button');
    if (b) { const d = b.parentNode, was = d.classList.contains('open'); closeAll(); if (!was) { d.classList.add('open'); b.setAttribute('aria-expanded', 'true'); const qi = d.querySelector('.dd-q'); if (qi) { qi.value = ''; qi.dispatchEvent(new Event('input')); setTimeout(() => qi.focus(), 30); } } return; }
    if (e.target.closest('.mbtn')) { const o = !nav.classList.contains('mopen'); closeAll(); if (o) { nav.classList.add('mopen'); nav.querySelector('.mbtn').setAttribute('aria-expanded', 'true'); } return; }
    if (e.target.closest('.sbtn')) { closeAll(); window.openSearch && window.openSearch(); }
  });
  nav.addEventListener('input', e => {
    const qi = e.target.closest('.dd-q'); if (!qi) return;
    const dd = qi.closest('.dd'), q = qi.value.trim().toLowerCase();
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
    if (cnt) cnt.textContent = q ? `${vis} / ${tot} topik` : `${tot} topik`;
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
  const LALUAN = [['belajar-roadmap.html','Peta jalan belajar'],['laluan-pengajian-kerjaya.html','Diploma, Degree & majoring'],['kit-cikgu.html','Kit Cikgu & laluan kerjaya'],['belajar-asas-komputer.html','Asas komputer & internet'],['belajar-anim.html','Belajar melalui animasi'],['belajar.html','Belajar web dari asas'],['belajar-html-css.html','HTML & CSS'],['belajar-js.html','JavaScript'],['latihan.html','Latihan kod'],['belajar-python.html','Python'],['belajar-bahasa.html','Bahasa pengaturcaraan'],['belajar-c.html','C, C++ & C#'],['belajar-dart.html','Dart & Flutter'],['makmal-kod.html','Makmal Kod'],['belajar-uiux.html','UI/UX dengan mendalam'],['makmal-warna.html','Makmal Warna'],['belajar-bar.html','Jenis-jenis bar'],['belajar-api.html','API praktikal'],['belajar-sql.html','Pangkalan data & SQL'],['belajar-erd.html','Reka bentuk ERD & jadual'],['belajar-seo.html','SEO & pemasaran SME'],['belajar-bisnes.html','Perniagaan asas'],['bina-produk-ai.html','Bina produk dengan AI'],['belajar-iot.html','IoT & web'],['belajar-git.html','Git & GitHub'],['belajar-regex.html','Regex dengan penguji hidup'],['belajar-terminal.html','Terminal asas'],['belajar-struktur-projek.html','Struktur folder & seni bina'],['belajar-php-sistem.html','Bina sistem PHP & MySQL'],['belajar-bayaran-my.html','Gerbang bayaran MY & Webhook'],['belajar-auth-rbac.html','Autentikasi & RBAC'],['belajar-upload-selamat.html','Muat naik fail selamat'],['belajar-cron-backup.html','Cron Job, backup & log'],['belajar-demo-ke-sebenar.html','Dari demo ke sistem sebenar'],['belajar-pwa.html','PWA & luar talian'],['belajar-ujian-automatik.html','Ujian automatik (Playwright & Actions)'],['belajar-php-laravel.html','Jambatan PHP ke Laravel'],['belajar-ujian-uat.html','Ujian sistem & UAT'],['belajar-prestasi-cache.html','Prestasi web & caching'],['belajar-keselamatan.html','Keselamatan web'],['belajar-hosting.html','Hosting & deploy'],['belajar-aksesibiliti.html','Aksesibiliti'],['belajar-algoritma.html','Logik & algoritma'],['belajar-framework.html','Framework & pustaka'],['belajar-ai.html','AI untuk pemula'],['rujukan-css.html','Rujukan CSS'],['rujukan-js.html','Rujukan JavaScript'],['rujukan-python-php.html','Python & PHP dalam web'],['rujukan-game.html','Kod game & web'],['fungsi-html.html','Tag & atribut HTML'],['fungsi-css.html','Sifat CSS'],['fungsi-python.html','Fungsi Python'],['fungsi-js.html','Fungsi JavaScript'],['fungsi-php.html','Fungsi PHP'],['fungsi-sql.html','Fungsi SQL'],['fungsi-c.html','Fungsi C, C++ & C#'],['fungsi-dart.html','Fungsi Dart & Flutter'],['fungsi-game-csharp.html','Fungsi C# Game Dev'],['belajar-ralat.html','Belajar ralat'],['kamus-ralat.html','Kamus ralat'],['ralat-http.html','Ralat HTTP & 500'],['belajar-ralat-logik.html','Ralat logik'],['makmal-debug.html','Makmal Debug (Cari Bug)'],['efek-ui.html','Komponen UI'],['idea-projek.html','Idea projek'],['pakej-industri.html','Pakej Siap Lancar'],['alat-crud-php.html','Penjana CRUD PHP'],['kamus.html','Kamus istilah'],['sumber-percuma.html','Sumber belajar percuma'],['templat.html','Templat siap guna'],['direktori-ui.html','Pustaka komponen UI'],['direktori-ai.html','Alat AI'],['direktori-aset.html','Ikon, font & aset'],['direktori-js.html','Pustaka JS & Java'],['direktori-api.html','API percuma'],['komponen-salin.html','Komponen salin'],['corak-susun-atur.html','Corak susun atur'],['corak-skrol.html','Corak skrol'],['skrin-memuat.html','10 skrin memuat'],['butiran-ui.html','9 butiran UI'],['sedia-lancar.html','Sedia lancar'],['belajar-laman-bagus.html','Pelajaran laman bagus'],['layout-unik.html','Layout web unik'],['prinsip-animasi.html','20 prinsip animasi'],['dashboard-ui-lanjutan.html','Dashboard UI gelap'],['belajar-react.html','React'],['belajar-tailwind.html','Tailwind CSS'],['belajar-framer-motion.html','Framer Motion'],['react-tailwind-motion.html','Coretan React/Tailwind/Motion']];
  const idx = LALUAN.findIndex(x => x[0] === here);
  if (idx > -1) {
    const nx = LALUAN[idx + 1], f = document.createElement('div');
    f.className = 'topnav';
    f.innerHTML = `<div class="tn-in"><div class="tn-c">Topik ${idx + 1} daripada ${LALUAN.length}</div><div class="tn-b"><a class="tn-back" href="mula.html">← Kembali ke Mula</a>${nx ? `<a class="tn-next" href="${nx[0]}"><small>Topik seterusnya</small><b>${nx[1]} →</b></a>` : `<a class="tn-next" href="mula.html"><small>Tahniah, laluan selesai!</small><b>Kembali ke Mula 🎉</b></a>`}</div></div>`;
    document.body.appendChild(f);
  }

  /* ===== Bahasa BM / EN ===== */
  const lb = document.createElement('button');
  lb.className = 'langbtn'; lb.type = 'button';
  const lang = () => { try { return localStorage.getItem('lang') || 'ms'; } catch (e) { return 'ms'; } };
  lb.textContent = lang() === 'en' ? 'BM' : 'EN';
  lb.setAttribute('aria-label', 'Tukar bahasa / Switch language');
  /* kamus EN besar (~1 MB): dimuat hanya bila bahasa EN dipilih */
  let i18nLoading = false;
  const loadI18n = () => { if (window.I18N || i18nLoading) return; i18nLoading = true; const sc = document.createElement('script'); sc.src = 'js/i18n.js'; sc.defer = true; document.body.appendChild(sc); };
  lb.onclick = () => { try { localStorage.setItem('lang', lang() === 'en' ? 'ms' : 'en'); } catch (e) {} lb.textContent = lang() === 'en' ? 'BM' : 'EN'; if (window.I18N) I18N.apply(); else if (lang() === 'en') loadI18n(); };
  const tl = nav.querySelector('.tools'); tl.insertBefore(lb, tl.querySelector('.mbtn'));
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
    const tips = { 'mula.html': ['Hai! Mulakan dengan kad Animasi 👇'], 'belajar-anim.html': ['Tekan ▶ Main, lalu baca gelembung cerita.'], 'makmal-kod.html': ['Pilih satu misi, tulis kod, tekan Semak!'] };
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
  var b = function (s, c) { var x = document.createElement('script'); x.src = s; x.defer = true; if (c) x.onload = c; document.head.appendChild(x); };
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
