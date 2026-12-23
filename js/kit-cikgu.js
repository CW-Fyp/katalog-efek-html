(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  /* ===== 1. Peta 5 Laluan Kerjaya ===== */
  var TRACKS={
    web:{
      title:'🌐 Web Developer (Frontend & Full-Stack)',
      summary:'Membina laman web, portal syarikat, e-dagang dan sistem aplikasi yang berjalan terus di pelayar.',
      lang:'HTML, CSS, JavaScript/TypeScript, SQL, PHP atau Node.js',
      portfolio:'1 laman perniagaan responsif + 1 sistem CRUD lengkap dengan log masuk dan laporan.',
      steps:[
        ['Fasa 1: Asas Paparan','HTML semantik, CSS Flexbox/Grid, kontras WCAG.','belajar-html-css.html','Belajar HTML & CSS'],
        ['Fasa 2: Interaksi & UI','JavaScript DOM, acara borang, palet warna dan efek.','belajar-js.html','Belajar JavaScript'],
        ['Fasa 3: Pangkalan Data','Reka bentuk ERD, jadual SQL, PHP PDO & keselamatan.','belajar-erd.html','Reka Bentuk ERD'],
        ['Fasa 4: Terbit & Uji','Git/GitHub, cPanel/GitHub Pages dan ujian UAT.','belajar-hosting.html','Hosting & Deploy']
      ]
    },
    mob:{
      title:'📱 Mobile App Developer (Dart & Flutter)',
      summary:'Membina aplikasi Android dan iOS daripada satu pangkalan kod yang sama dengan prestasi lancar.',
      lang:'Dart 3, Flutter SDK, JSON/REST API, SQLite / Firebase',
      portfolio:'1 aplikasi utiliti luar talian + 1 aplikasi tempahan/kedai yang bersambung API.',
      steps:[
        ['Fasa 1: Asas Dart','Jenis data, null safety (? / ??), kelas dan async/await.','belajar-dart.html','Asas Dart & Simulator'],
        ['Fasa 2: Widget & Borang','Butang Material 3, Column/Row, ListView.builder dan Form.','fungsi-dart.html','Pustaka 42 Widget'],
        ['Fasa 3: API & Data','Panggil REST API, simpan tetapan & kawal state skrin.','belajar-api.html','API Praktikal'],
        ['Fasa 4: Uji & Terbit','Uji pelbagai saiz telefon dan jana APK/AAB ke Play Store.','belajar-ujian-uat.html','Ujian & Serahan']
      ]
    },
    game:{
      title:'🎮 Game Developer (C# Unity / Godot 4)',
      summary:'Mencipta permainan 2D/3D, simulasi pendidikan dan pengalaman interaktif untuk PC, web dan telefon.',
      lang:'C#, Matematik Vektor 2D/3D, Shader asas (GLSL/HLSL)',
      portfolio:'3 klon klasik (Pong, Platformer, Top-down) + 1 mini game diterbitkan di Itch.io.',
      steps:[
        ['Fasa 1: Logik & C#','Pemboleh ubah, gelung, kelas dan asas keluarga C#.','belajar-c.html','Asas C, C++ & C#'],
        ['Fasa 2: Gelung Game','Update/deltaTime, fizik, perlanggaran dan input pemain.','rujukan-game.html','Kod Game & Demo'],
        ['Fasa 3: Pustaka & Juice','Raycast, UI HUD, audio, Screen Shake, Hitstop dan Godot/Unity.','fungsi-game-csharp.html','32 Fungsi C# Game'],
        ['Fasa 4: 3D & Shader','Asas pencahayaan, kamera 3D dan bahan visual.','makmal-3d.html','Makmal 3D & Shader']
      ]
    },
    swe:{
      title:'⚙️ Software Engineer (Backend, Seni Bina & DevOps)',
      summary:'Mereka sistem perisian berskala besar, selamat, mudah diselenggara dan diautomasi.',
      lang:'Python / C# / TypeScript / Go, SQL, Linux Terminal, Git',
      portfolio:'API berdokumentasi dengan ujian automatik, kawalan peranan RBAC dan skrip automasi.',
      steps:[
        ['Fasa 1: Algoritma & Struktur','Logik kawalan, carian, isihan dan nyahpepijat ralat.','belajar-algoritma.html','Logik & Algoritma'],
        ['Fasa 2: Seni Bina & API','Struktur folder bersih, ERD, Auth/RBAC dan keselamatan web.','belajar-auth-rbac.html','Auth & RBAC'],
        ['Fasa 3: Prestasi & Automasi','Indeks SQL, caching, terminal, Git dan Cron backup.','belajar-prestasi-cache.html','Prestasi & Cache'],
        ['Fasa 4: Ujian & Kualiti','Makmal Debug, kes ujian UAT dan serahan profesional.','makmal-debug.html','Makmal Debug']
      ]
    },
    ai:{
      title:'🚀 Pembina Produk Digital & AI (Indie Builder)',
      summary:'Menggabungkan kemahiran web/sistem dengan Claude, Gemini dan OpenBot untuk melancarkan produk sendiri.',
      lang:'HTML/CSS/JS, PHP/SQL atau Flutter + Kemahiran Prompt & Audit',
      portfolio:'1 produk mikro hidup dengan halaman jualan, demo interaktif dan pengguna berbayar pertama.',
      steps:[
        ['Fasa 1: Asas AI & Prompt','Fahami kekuatan dan had model AI tanpa bergantung membuta tuli.','belajar-ai.html','AI untuk Pemula'],
        ['Fasa 2: Rancang & Bina','PRD 1 halaman, 12 prompt siap salin dan aliran multi-AI bersih.','bina-produk-ai.html','Bengkel Produk AI'],
        ['Fasa 3: Reka Bentuk Tajam','Warna boleh baca (WCAG), palet jenama dan templat hidup.','makmal-warna.html','Makmal Warna'],
        ['Fasa 4: Bayaran & Jualan','Kira margin, integrasi FPX/Webhook dan SEO untuk SME.','belajar-bayaran-my.html','Bayaran MY & Webhook']
      ]
    }
  };

  function renderTrack(k){
    var t=TRACKS[k]||TRACKS.web;
    $('#careerBody').innerHTML=
      '<h3 style="margin:0 0 6px;color:var(--k0b5a54-t)">'+t.title+'</h3>'+
      '<p style="margin:0 0 10px;font-size:14.5px">'+esc(t.summary)+'</p>'+
      '<p style="font-size:13.5px;margin:4px 0"><strong>Bahasa &amp; Alat Teras:</strong> '+esc(t.lang)+'</p>'+
      '<p style="font-size:13.5px;margin:4px 0 12px"><strong>Sasaran Portfolio:</strong> '+esc(t.portfolio)+'</p>'+
      '<div class="track-steps">'+t.steps.map(function(s){
        return '<div class="tr-step"><b>'+esc(s[0])+'</b><p style="margin:0 0 8px">'+esc(s[1])+'</p><a class="pill" href="'+s[2]+'">Buka: '+esc(s[3])+' →</a></div>';
      }).join('')+'</div>';
    document.querySelectorAll('#careerTabs button').forEach(function(b){
      var on=b.dataset.k===k;
      b.setAttribute('aria-selected',on?'true':'false');
      if(on)$('#careerPanel').setAttribute('aria-labelledby',b.id);
    });
  }
  $('#careerTabs').addEventListener('click',function(e){
    var b=e.target.closest('button[data-k]');
    if(b)renderTrack(b.dataset.k);
  });
  renderTrack('web');

  /* ===== 2. Penjana Tugasan & Rubrik 100 Markah ===== */
  var RUBRIC={
    web:{
      pemula:{tajuk:'Laman Profil & Katalog Perniagaan Kecil',obj:'Membina 1 laman HTML/CSS responsif lengkap dengan palet warna lulus kontras WCAG ≥4.5:1 dan borang hubungi.',viva:['Tunjukkan bahagian CSS yang mengawal susun atur telefon 390px.','Kenapa warna teks dan latar ini dipilih dari segi kontras?']},
      sederhana:{tajuk:'Aplikasi Web Interaktif Berbilang Paparan (SPA Ringkas)',obj:'Membina katalog produk dengan carian masa nyata, troli localStorage dan modal <dialog> boleh diakses papan kekunci.',viva:['Apa berlaku jika data localStorage dipadam?','Terangkan aliran acara (event listener) apabila butang Tambah diklik.']},
      fyp:{tajuk:'Portal Web Penuh dengan Aksesibiliti WCAG 2.2 & Prestasi Tinggi',obj:'Membina portal organisasi lengkap dengan penapisan dinamik, mod gelap, PWA luar talian dan laporan audit 0 ralat konsol.',viva:['Bagaimana anda menguji kebolehgunaan tanpa tetikus (papan kekunci sahaja)?','Bandingkan kos prestasi animasi transform berbanding width/top.']}
    },
    sys:{
      pemula:{tajuk:'Sistem Pendaftaran Kelab (Borangan + Senarai)',obj:'Menghasilkan jadual SQL asas, borang simpan rekod menggunakan PDO prepared statement dan paparan senarai carian.',viva:['Mengapa kita guna tanda ? dalam PDO berbanding mencantum teks SQL terus?','Apa kegunaan kunci utama (PRIMARY KEY)?']},
      sederhana:{tajuk:'Sistem Tempahan & Panel Admin (PHP 8.2 + MySQL)',obj:'Membangunkan tempahan slot dengan semakan pertindihan, log masuk password_hash, perlindungan CSRF dan eksport CSV.',viva:['Bagaimana token CSRF menghalang hantaran borang palsu?','Tunjukkan bagaimana sistem menangkis aksara <script> (XSS).']},
      fyp:{tajuk:'Sistem Pengurusan Industri Penuh + RBAC & Laporan UAT',obj:'Membina sistem berbilang peranan (Admin/Staf/Pelanggan), muat naik fail selamat (finfo_file), log audit dan borang UAT ditandatangani.',viva:['Bagaimana anda elak pengguna biasa mencapai rekod pelanggan lain (IDOR)?','Tunjukkan cara simulasi pengesahan webhook bayaran.']}
    },
    dart:{
      pemula:{tajuk:'Aplikasi Kad Profil & Senarai Tugasan Flutter',obj:'Membina skrin Flutter menggunakan Scaffold, Column/Row, ElevatedButton dan setState untuk tambah/tanda siap tugasan.',viva:['Apakah beza StatelessWidget dan StatefulWidget dalam aplikasi ini?','Apa berlaku jika teks sangat panjang dalam Row tanpa Expanded?']},
      sederhana:{tajuk:'Aplikasi Katalog & Borang Tempahan Mudah Alih',obj:'Menggunakan ListView.builder, Form/TextFormField dengan pengesahan, navigasi 2 skrin dan simpanan SharedPreferences.',viva:['Kenapa pilih ListView.builder berbanding Column biasa?','Mengapa TextEditingController mesti dipanggil dispose()?']},
      fyp:{tajuk:'Aplikasi Rentas Platform Flutter + REST API & Pengurusan State',obj:'Membina aplikasi lengkap bersambung pangkalan data awan/API, tangani status loading/error/offline dan ujian widget automatik.',viva:['Bagaimana null safety Dart mencegah aplikasi crash bila medan API kosong?','Terangkan aliran data daripada JSON pelayan ke UI kad.']}
    },
    game:{
      pemula:{tajuk:'Mini Game 2D Tangkap Objek / Elak Halangan (C#)',obj:'Mencipta pergerakan pemain berasaskan deltaTime, pengesanan perlanggaran skor dan skrin Game Over dengan butang Mula Semula.',viva:['Kenapa pergerakan didarab Time.deltaTime?','Apa beza Collider biasa dengan Trigger?']},
      sederhana:{tajuk:'Platformer 2D dengan "Game Feel / Juice"',obj:'Mengimplementasi fizik lompat (FixedUpdate), Raycast tanah, audio PlayOneShot, Screen Shake, partikel dan simpan skor tertinggi.',viva:['Kenapa fizik Rigidbody perlu diletak dalam FixedUpdate()?','Tunjukkan kesan sekiranya Hitstop dan Screen Shake dimatikan.']},
      fyp:{tajuk:'Permainan Indie 2D/3D Lengkap + AI State Machine & Terbitan Itch.io',obj:'Membangunkan sekurang-kurangnya 3 tahap boleh main, AI musuh berasaskan State Machine, sistem simpanan JSON dan ujian pemain (playtest).',viva:['Bagaimana Object Pooling membantu kestabilan kadar bingkai (FPS)?','Terangkan seni bina komunikasi antara pemain, HUD dan audio tanpa kod berselirat.']}
    },
    ai:{
      pemula:{tajuk:'Prototaip Halaman Produk Dibina Bersama AI',obj:'Menghasilkan PRD 1 halaman, membina demo interaktif dengan bantuan AI, dan melakukan semakan manual semua teks serta pautan.',viva:['Bahagian kod mana yang anda ubah suai sendiri selepas AI menjananya?','Nyatakan 1 kesilapan AI yang anda kesan semasa ujian.']},
      sederhana:{tajuk:'Produk Utiliti Mikro Sedia Lancar',obj:'Menyiapkan alat web berguna (kalkulator/penjana), halaman jualan jelas, ujian mudah alih 390px dan video demo 45 saat.',viva:['Siapakah sasaran pembeli dan mengapa mereka perlukan alat ini?','Bagaimana anda mengira titik pulang modal produk ini?']},
      fyp:{tajuk:'Produk Digital Penuh + Audit Keselamatan & Pelan Pemasaran',obj:'Membangunkan Micro-SaaS atau pek sistem lengkap menggunakan aliran multi-AI tanpa konflik, lulus audit keselamatan dan ujian 5 pengguna sebenar.',viva:['Apakah maklum balas terbesar daripada 5 penguji sebenar?','Tunjukkan bukti keselamatan input dan privasi data pengguna.']}
    }
  };

  var CRITERIA=[
    ['Fungsi & Keperluan Utama','35%','Semua ciri wajib berjalan lancar tanpa ralat konsol dan mengendalikan kes luar jangka.'],
    ['Kualiti Kod & Struktur','20%','Penamaan fail/fungsi kemas, teratur, tiada kod mati dan bebas kelemahan asas.'],
    ['UI/UX, Kontras & Responsif','15%','Paparan bersih pada skrin telefon (390px) dan desktop, kontras teks ≥4.5:1.'],
    ['Kefahaman Viva (Anti-Salin)','20%','Pelajar mampu menerangkan aliran kod dan membuat ubah suai kecil secara langsung.'],
    ['Dokumentasi & Pembentangan','10%','Panduan pemasangan/penggunaan jelas serta demo ringkas yang meyakinkan.']
  ];

  var lastMd='';
  function renderRubric(){
    var f=$('#rField').value, l=$('#rLvl').value;
    var r=RUBRIC[f][l];
    var fLbl=$('#rField').options[$('#rField').selectedIndex].text;
    var lLbl=$('#rLvl').options[$('#rLvl').selectedIndex].text;
    $('#rOut').innerHTML=
      '<h3 style="margin:0 0 6px;color:var(--k0b5a54-t)">Lembaran Tugasan: '+esc(r.tajuk)+'</h3>'+
      '<p style="margin:0 0 8px"><span class="pill">'+esc(fLbl)+'</span> <span class="pill o">'+esc(lLbl)+'</span></p>'+
      '<p style="font-size:14px"><strong>Objektif Tugasan:</strong> '+esc(r.obj)+'</p>'+
      '<p style="font-size:14px;margin:8px 0 4px"><strong>Soalan Semakan Viva (Pastikan Kefahaman Sebenar):</strong></p>'+
      '<ol style="padding-left:20px;font-size:13.5px;margin-bottom:10px">'+r.viva.map(function(v){return '<li>'+esc(v)+'</li>'}).join('')+'</ol>'+
      '<div class="tw"><table class="tb"><thead><tr><th>Kriteria Pemarkahan</th><th>Wajaran</th><th>Ciri Markah Penuh (Cemerlang)</th></tr></thead><tbody>'+
      CRITERIA.map(function(c){return '<tr><td><strong>'+c[0]+'</strong></td><td>'+c[1]+'</td><td>'+c[2]+'</td></tr>'}).join('')+
      '</tbody></table></div>';

    lastMd='# Tugasan: '+r.tajuk+'\n**Bidang:** '+fLbl+' | **Tahap:** '+lLbl+'\n\n'+
      '## Objektif\n'+r.obj+'\n\n## Soalan Viva\n'+r.viva.map(function(v,i){return (i+1)+'. '+v}).join('\n')+
      '\n\n## Rubrik Pemarkahan (100%)\n| Kriteria | Wajaran | Cemerlang |\n|---|---|---|\n'+
      CRITERIA.map(function(c){return '| '+c[0]+' | '+c[1]+' | '+c[2]+' |'}).join('\n');
  }
  $('#rField').addEventListener('change',renderRubric);
  $('#rLvl').addEventListener('change',renderRubric);
  $('#rCopy').addEventListener('click',function(){
    if(navigator.clipboard)navigator.clipboard.writeText(lastMd).catch(function(){});
    var s=$('#rStat'); s.style.display='inline-block'; setTimeout(function(){s.style.display='none'},1800);
  });
  $('#rPrint').addEventListener('click',function(){window.print()});
  renderRubric();

  /* ===== 3. Kamus 20 Efek & Istilah Moden 2025-2026 ===== */
  var GLOSS=[
    ['Scroll-Driven Animation','CSS & Efek','Animasi CSS (animation-timeline: scroll()/view()) yang bergerak ikut skrol pengguna pada 60fps tanpa JS berat.'],
    ['Liquid Glass','CSS & Efek','Evolusi kaca kabur (backdrop-filter + pembiasan cahaya halus + OKLCH) untuk bar terapung dan panel moden.'],
    ['OKLCH & OKLAB','CSS & Efek','Ruang warna moden yang sepadan dengan mata manusia; menghasilkan gradien cerah tanpa bahagian kelabu kusam.'],
    ['CSS Anchor Positioning','CSS & Efek','Menambat tooltip atau menu terus kepada butang pencetus dan membalik arah automatik di tepi skrin tanpa JS.'],
    ['View Transitions API','CSS & Efek','Peralihan animasi lancar antara dua halaman HTML atau dua keadaan UI secara terbina dalam pelayar.'],
    ['Bento Grid','CSS & Efek','Susun atur kad berkotak pelbagai saiz (ala kotak bento Jepun) untuk menonjolkan ciri produk dengan pantas.'],
    ['Kinetic Typography','CSS & Efek','Teks yang bergerak, berubah berat fon atau muncul mengikut irama untuk menarik perhatian pada bahagian Hero.'],
    ['Scrollytelling','CSS & Efek','Teknik penceritaan visual di mana gambar, carta atau 3D berubah langkah demi langkah semasa pembaca menatal.'],
    ['Design Tokens','CSS & Efek','Pemboleh ubah reka bentuk berpusat (warna, jarak, jejari bucu) supaya web dan aplikasi berkongsi identiti seragam.'],
    ['Game Juice / Game Feel','Game & App','Lapisan maklum balas halus (Screen Shake, Hitstop, bunyi, partikel) yang membuat kawalan game terasa memuaskan.'],
    ['Hitstop','Game & App','Jeda mikro (~40ms) tepat ketika serangan mengenai musuh supaya hentaman terasa berat dan berimpak.'],
    ['Coyote Time','Game & App','Tempoh ihsan ~0.12 saat yang masih membenarkan pemain melompat walaupun kaki baru sahaja melepasi tepi tebing.'],
    ['Shader (GLSL / HLSL)','Game & App','Program kecil yang berjalan terus atas GPU untuk melukis riak air, api, kilauan atau kesan kartun (cel-shading).'],
    ['State Management','Game & App','Cara teratur menyegerakkan data aplikasi (seperti troli atau status log masuk) di semua skrin Flutter/Web.'],
    ['CI/CD Pipeline','Kejuruteraan','Automasi yang menjalankan ujian kod dan menerbitkan laman/aplikasi secara automatik setiap kali kod ditolak ke GitHub.'],
    ['Docker Container','Kejuruteraan','Membungkus aplikasi bersama versi bahasa dan pustakanya dalam satu bekas supaya tidak lagi berlaku "di laptop saya jalan".'],
    ['Edge Functions','Kejuruteraan','Kod pelayan kecil yang berjalan di pelayan terdekat dengan lokasi pengguna untuk tindak balas sangat pantas.'],
    ['MCP (Model Context Protocol)','AI Moden','Piawaian terbuka yang membolehkan ejen AI menyambung ke alat luar (fail, pelayar, pangkalan data, GitHub) dengan selamat.'],
    ['RAG (Retrieval-Augmented)','AI Moden','Teknik mencari fakta daripada dokumen atau pangkalan data anda dahulu sebelum AI menulis jawapan supaya lebih tepat.'],
    ['Agentic Workflow','AI Moden','Aliran kerja di mana AI bukan sekadar menjawab soalan, tetapi merancang langkah, menjalankan ujian dan mengesahkan hasil sendiri.']
  ];

  var glGrid=$('#glGrid'), glCat='';
  function renderGl(){
    var q=($('#glQ').value||'').toLowerCase().trim();
    var items=GLOSS.filter(function(g){
      return (!glCat||g[1]===glCat)&&(!q||g[0].toLowerCase().indexOf(q)>-1||g[2].toLowerCase().indexOf(q)>-1);
    });
    $('#glN').textContent=items.length+' / '+GLOSS.length;
    glGrid.innerHTML=items.map(function(g){
      return '<article class="gl-c"><h4><span>'+esc(g[0])+'</span><span class="pill">'+esc(g[1])+'</span></h4><p style="margin:4px 0 0">'+esc(g[2])+'</p></article>';
    }).join('');
  }
  $('#glQ').addEventListener('input',renderGl);
  document.querySelectorAll('#glChips button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('#glChips button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on'); glCat=b.dataset.g; renderGl();
    });
  });
  renderGl();

  BL.quiz($('#qz'),[
    ['Apakah cara paling berkesan bagi cikgu memastikan pelajar benar-benar faham projek yang dibina dengan bantuan AI?',['Larang penggunaan komputer terus','Minta pelajar menerangkan baris kod penting dan melakukan ubah suai kecil secara langsung','Beri markah penuh hanya pada tangkapan skrin','Jangan semak kod langsung'],1,'Kaedah "Terang Balik, Pecah & Baiki" menguji kefahaman sebenar pelajar dengan cepat.'],
    ['Apakah kelebihan Scroll-Driven Animation CSS berbanding pendengar skrol JavaScript lama?',['Ia perlukan 5 pustaka luar','Ia berjalan lancar pada GPU/compositor tanpa menyekat benang utama pelayar','Ia hanya berfungsi pada fail PDF','Ia memadam warna halaman'],1,'Animasi skrol asli CSS memberikan kelancaran 60fps serta mengurangkan beban JS.'],
    ['Apakah maksud "Coyote Time" dalam reka bentuk permainan platformer?',['Tempoh ihsan seketika selepas keluar tepi platform yang masih membenarkan lompatan','Had masa 60 minit permainan','Animasi awan bergerak','Kesan bunyi latar belakang'],0,'Ia mengurangkan rasa kecewa pemain dan menjadikan kawalan lompatan lebih responsif.'],
    ['Apakah tujuan utama MCP (Model Context Protocol) dalam ekosistem AI moden?',['Menghias warna fon laman web','Membolehkan ejen AI berhubung dengan alat, fail dan perkhidmatan luar secara piawai dan selamat','Menggantikan pangkalan data SQL','Memampatkan gambar JPEG'],1,'MCP menyediakan jambatan piawai antara model AI dengan alat kerja sebenar.']
  ],'kuiz');
})();
