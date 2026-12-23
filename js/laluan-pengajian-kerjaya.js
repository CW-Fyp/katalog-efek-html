(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  /* ===== 1. 4 Fasa Peralihan Pengajian & Kerjaya ===== */
  var STAGES={
    spm:{
      title:'🌱 SPM / Matrikulasi / Asasi → Masuk Diploma atau Degree',
      lead:'Jangan risau jika belum pernah tulis satu baris kod pun. Matlamat sebelum masuk semester pertama ialah bina keyakinan logik dan kenal alat harian pengaturcara.',
      must:[
        'Logik pengaturcaraan asas: pemboleh ubah, if/else, gelung (loop) dan fungsi menggunakan Python atau JavaScript.',
        'Cara komputer & internet bekerja: fail, folder, terminal asas, HTTP, pelayar dan pangkalan data.',
        'Asas bina 1 laman web statik sendiri (HTML & CSS) supaya anda nampak hasil kerja terus di skrin.',
        'Biasakan diri membaca mesej ralat (error message) tanpa panik dan mencari penyelesaian secara tersusun.'
      ],
      trap:[
        'Menghafal sintaks kod tanpa menaip dan mencubanya sendiri.',
        'Terus melompat ke framework berat sebelum faham asas HTML/CSS/Python.',
        'Malu bertanya atau tidak menyimpan kerja dalam GitHub sejak awal.'
      ],
      links:[['belajar-asas-komputer.html','Asas Komputer'],['belajar-python.html','Asas Python'],['belajar-html-css.html','HTML & CSS'],['belajar-terminal.html','Terminal Asas']]
    },
    dip:{
      title:'🎓 Pelajar Diploma → Sambung ke Degree (Ijazah Sarjana Muda)',
      lead:'Pelajar Diploma biasanya kuat kerja amali (bina web/sistem asas), tetapi Degree menuntut pemikiran teori, reka bentuk seni bina dan penulisan akademik yang jauh lebih mendalam.',
      must:[
        'Struktur Data & Algoritma (DSA): Array, Linked List, Stack, Queue, Tree, Hash Map dan analisis kerumitan Big-O.',
        'Pengaturcaraan Berorientasikan Objek (OOP) sebenar: Encapsulation, Inheritance, Polymorphism & pengasingan kod bersih.',
        'Matematik Komputer: Matematik Diskret (logik, set, graf), Kebarangkalian & Statistik asas serta Aljabar Linear asas.',
        'Pangkalan Data & Seni Bina Sistem: Normalisasi ERD (1NF–3NF), SQL Join/Indeks, REST API dan keselamatan asas (CSRF/SQLi/Auth).',
        'Kawalan Versi & Linux: Git branch/pull request dan asas baris perintah supaya bersedia untuk kerja berkumpulan dan FYP.'
      ],
      trap:[
        'Terlalu selesa dengan gaya kod satu fail panjang tanpa struktur folder dan fungsi modular.',
        'Mengambil ringan subjek Matematik Diskret & Algoritma padahal ia asas kepada AI, Sains Data dan temu duga kerja.',
        'Menangguhkan carian tajuk & kajian literatur FYP hingga semester akhir.'
      ],
      links:[['belajar-algoritma.html','Logik & Algoritma'],['belajar-erd.html','Reka Bentuk ERD'],['belajar-auth-rbac.html','Auth & RBAC'],['belajar-git.html','Git & GitHub'],['belajar-struktur-projek.html','Seni Bina Sistem']]
    },
    work:{
      title:'💼 Pelajar Degree → Terus Masuk Kerja (Industri)',
      lead:'Sijil ijazah membawa anda ke pintu saringan, tetapi portfolio hidup, cara berfikir semasa nyahpepijat dan keupayaan bekerja dalam pasukan menentukan tawaran kerja.',
      must:[
        '2 hingga 3 projek portfolio HIDUP di internet (GitHub kemas + README jelas + pautan demo boleh diklik, bukan sekadar tangkapan skrin).',
        'Kemahiran praktikal harian: Git kolaborasi (branch, PR, selesaikan konflik), SQL sebenar, panggil & bina REST API serta baca log ralat.',
        'Pengujian & Kualiti Kod: tahu buat kes ujian asas, semak keselamatan (OWASP), responsif mudah alih dan prestasi asas.',
        'Persediaan Temu Duga: latihan menerangkan seni bina projek FYP dalam 3 minit, soalan logik/SQL praktikal dan soalan tingkah laku (STAR).',
        'Pilih 1 bidang fokus utama (cth: Backend, Frontend, Mobile Flutter, AI/Data atau Rangkaian) supaya profil CV anda tajam.'
      ],
      trap:[
        'Menyenaraikan 15 bahasa pengaturcaraan dalam CV tetapi tidak dapat menjawab soalan asas tentang mana-mana satu.',
        'Menyerahkan projek AI 100% tanpa mampu menerangkan bagaimana kod sendiri berfungsi apabila ditanya penemu duga.',
        'Hanya memohon kerja selepas graduasi tanpa memanfaatkan Latihan Industri (Internship) sebagai laluan serapan.'
      ],
      links:[['belajar-ujian-uat.html','Ujian & Serahan'],['makmal-debug.html','Makmal Debug'],['belajar-keselamatan.html','Keselamatan Web'],['belajar-api.html','API Praktikal'],['bina-produk-ai.html','Produk & Portfolio']]
    },
    msc:{
      title:'🔬 Graduan Degree → Sambung Master (Sarjana)',
      lead:'Di peringkat Master, fokus berubah daripada "membina sistem supaya jalan" kepada "membuktikan secara saintifik mengapa kaedah anda lebih baik daripada kajian terdahulu".',
      must:[
        'Kaedah Penyelidikan & Kajian Literatur: mahir mencari dan membandingkan kertas di Google Scholar, IEEE Xplore, ACM dan Scopus.',
        'Statistik & Reka Bentuk Eksperimen: tahu setkan baseline perbandingan, pemboleh ubah kawalan, ujian signifikan dan metrik penilaian tepat (Accuracy, Precision, Recall, F1, RMSE).',
        'Kemahiran Alat Penyelidikan: Python (Jupyter, Pandas, Matplotlib, PyTorch/Scikit-learn), pengurusan rujukan (Zotero/Mendeley) dan penulisan LaTeX/Overleaf.',
        'Kenal Pasti Mod & Penyelia: semak latar penyelidikan bakal penyelia, baca 3 kertas terkini mereka dan sediakan cadangan masalah (Problem Statement) 1 muka surat.',
        'Kebolehulangan (Reproducibility): simpan kod eksperimen, benih rawak (random seed) dan nota versi dataset dengan kemas.'
      ],
      trap:[
        'Menyambung Master semata-mata kerana takut mencari kerja tanpa matlamat kerjaya atau minat bidang yang jelas.',
        'Memilih tajuk terlalu luas (cth: "Guna AI untuk pendidikan") tanpa jurang kajian dan dataset yang boleh diperoleh.',
        'Menjalankan eksperimen tanpa baseline pembanding sehingga sukar membuktikan sumbangan kajian.'
      ],
      links:[['belajar-python.html','Asas Python'],['belajar-ai.html','AI Asas'],['belajar-algoritma.html','Algoritma'],['belajar-prestasi-cache.html','Penilaian Prestasi']]
    }
  };

  function renderStage(k){
    var s=STAGES[k]||STAGES.spm;
    $('#stageBody').innerHTML=
      '<h3 style="margin:0 0 6px;color:var(--k0b5a54-t)">'+s.title+'</h3>'+
      '<p style="margin:0 0 12px;font-size:14.5px">'+esc(s.lead)+'</p>'+
      '<div class="lp-g2">'+
        '<div class="lp-box"><h4>✅ Wajib Kukuhkan &amp; Fokus</h4><ul>'+s.must.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'+
        '<div class="lp-box"><h4>⚠️ Kesilapan Biasa yang Perlu Dielak</h4><ul>'+s.trap.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'+
      '</div>'+
      '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><strong style="font-size:13px;color:var(--k0b5a54-t)">Mula di Katalog Web:</strong> '+
      s.links.map(function(l){return '<a class="pill" href="'+l[0]+'">'+esc(l[1])+' →</a>'}).join('')+'</div>';

    document.querySelectorAll('#stageTabs button').forEach(function(b){
      var on=b.dataset.s===k;
      b.setAttribute('aria-selected',on?'true':'false');
      if(on)$('#stagePanel').setAttribute('aria-labelledby',b.id);
    });
  }
  $('#stageTabs').addEventListener('click',function(e){
    var b=e.target.closest('button[data-s]');
    if(b)renderStage(b.dataset.s);
  });
  renderStage('spm');

  /* ===== 2. 6 Cabang Pengkhususan (Majoring) ===== */
  var MAJORS={
    ai:{
      title:'🤖 Intelligent Systems & Artificial Intelligence (AI)',
      what:'Fokus membina mesin dan perisian yang mampu belajar pola daripada data, memahami bahasa/imej, membuat penaakulan serta membantu keputusan secara pintar.',
      subjects:['Machine Learning & Deep Learning','Natural Language Processing (NLP) & LLM','Computer Vision (Pemprosesan Imej)','Matematik AI: Aljabar Linear, Kebarangkalian & Pengoptimuman','Sistem Pakar, Carian Heuristik (A*) & Etika AI'],
      tools:'Python (terutama), NumPy, Pandas, Scikit-learn, PyTorch/TensorFlow, OpenCV, Hugging Face, API Gemini/Claude, FastAPI, SQL/Vector DB.',
      jobs:'AI/ML Engineer, Applied AI Developer, Computer Vision Engineer, NLP/LLM Engineer, Penyelidik AI.',
      proj:'Pengesan penyakit daun/objek dengan kamera (YOLO/CNN) ATAU pembantu dokumen PDF tempatan berasaskan RAG dengan penilaian ketepatan.',
      links:[['belajar-python.html','Python'],['belajar-ai.html','AI Pemula'],['bina-produk-ai.html','Bengkel Produk AI'],['belajar-algoritma.html','Algoritma']]
    },
    swe:{
      title:'⚙️ Software Engineering (Kejuruteraan Perisian)',
      what:'Fokus mereka bentuk, membina, menguji dan menyelenggara sistem perisian berskala besar secara berdisiplin supaya stabil, selamat dan mudah diubah suai oleh pasukan.',
      subjects:['Kitaran Hayat Perisian (SDLC) & Agile/Scrum','Kejuruteraan Keperluan (SRS) & Pemodelan UML','Seni Bina Perisian, Design Patterns & Clean Code','Pengujian Perisian (Unit, Integrasi, UAT) & DevOps CI/CD','Pembangunan Web Full-Stack & Aplikasi Mudah Alih'],
      tools:'TypeScript/JavaScript, PHP/Laravel, Java/Spring atau C#/.NET, Dart/Flutter, SQL, Git/GitHub, Docker, Playwright/Jest.',
      jobs:'Software Engineer, Full-Stack Developer, Backend/Frontend Engineer, QA/Test Automation Engineer, Solutions Architect.',
      proj:'Sistem pengurusan industri lengkap dengan peranan RBAC, ujian automatik, perlindungan CSRF/XSS, dokumentasi SRS dan deploy hidup.',
      links:[['belajar-struktur-projek.html','Seni Bina'],['belajar-erd.html','ERD & SQL'],['belajar-ujian-uat.html','Ujian & UAT'],['belajar-php-laravel.html','PHP ke Laravel'],['belajar-dart.html','Dart & Flutter']]
    },
    net:{
      title:'🌐 Computer Networks & Cybersecurity (Rangkaian & Keselamatan Siber)',
      what:'Fokus memastikan sambungan internet, pelayan, awan (cloud) dan data organisasi bergerak laju, stabil serta dilindungi daripada pencerobohan siber.',
      subjects:['Model OSI 7 Lapisan, TCP/IP, DNS, HTTP/HTTPS & Subnetting IPv4/IPv6','Routing, Switching, VLAN & Rangkaian Tanpa Wayar','Pentadbiran Pelayan Linux, Firewall, VPN & Cloud (AWS/GCP/Azure)','Keselamatan Web (OWASP Top 10), Kriptografi & Pengujian Penembusan (Pentest)','Pemantauan Insiden (SOC), Forensik Digital & Tadbir Urus Sekuriti'],
      tools:'Linux Terminal (Bash), Wireshark, Cisco Packet Tracer / GNS3, Nmap, Burp Suite, Docker, Cloudflare, Python (skrip automasi).',
      jobs:'Network Engineer, Cybersecurity Analyst (SOC), Penetration Tester, Cloud/DevOps Engineer, System Administrator.',
      proj:'Makmal topologi rangkaian bersubnet & VLAN (Packet Tracer) ATAU laporan audit keselamatan OWASP + pengerasan pelayan Linux/HTTPS.',
      links:[['belajar-terminal.html','Terminal Linux'],['belajar-keselamatan.html','Keselamatan Web'],['belajar-hosting.html','Hosting & DNS'],['ralat-http.html','HTTP & Status'],['belajar-cron-backup.html','Automasi Pelayan']]
    },
    ds:{
      title:'📊 Data Science & Analytics (Sains Data & Analitik)',
      what:'Fokus menukar timbunan data mentah (jualan, kesihatan, log pengguna) kepada corak, papan pemuka visual dan model ramalan untuk menyokong keputusan bisnes.',
      subjects:['Statistik Deskriptif, Inferens & Ujian Hipotesis','SQL Analitik (Window Functions, CTE, Agregasi)','Pembersihan Data (Data Wrangling) & Paip ETL','Visualisasi Data & Penceritaan (Data Storytelling)','Pemodelan Ramalan (Regresi, Klasifikasi, Siri Masa) & Big Data'],
      tools:'Python (Pandas, NumPy, Matplotlib, Scikit-learn), SQL, R (pilihan), Power BI / Tableau, Excel Lanjutan, Jupyter Notebook.',
      jobs:'Data Analyst, Data Scientist, Business Intelligence (BI) Developer, Analytics Engineer, Data Engineer.',
      proj:'Analisis dataset awam Malaysia (cth: data.gov.my) lengkap dengan pembersihan data, papan pemuka interaktif dan model ramalan trend.',
      links:[['belajar-python.html','Python'],['belajar-sql.html','SQL'],['fungsi-sql.html','Fungsi SQL'],['belajar-prestasi-cache.html','Indeks SQL']]
    },
    im:{
      title:'🗂️ Information Management & Systems (Pengurusan Maklumat / MIS)',
      what:'Fokus pada jambatan antara teknologi dengan organisasi: mengurus kitaran hayat maklumat, rekod digital, sistem perusahaan, pematuhan undang-undang (PDPA) dan strategi IT bisnes.',
      subjects:['Pengurusan Rekod Elektronik, Arkib & Taksonomi Maklumat','Analisis Sistem Perniagaan & Proses Kerja (BPMN)','Pangkalan Data Perusahaan, ERP, CRM & Sistem Pengetahuan','Tadbir Urus Data, Privasi & Akta Perlindungan Data Peribadi (PDPA)','Pengurusan Projek IT, Audit Sistem & Transformasi Digital'],
      tools:'SQL & ERD, Excel/Power BI, sistem CRM/ERP (Odoo/SAP asas), alat pemodelan proses, dokumentasi polisi & portal web organisasi.',
      jobs:'Business Analyst, Information Systems Officer, Data Governance Specialist, IT Project Manager, Records/Knowledge Manager, ERP Consultant.',
      proj:'Sistem pengurusan rekod/dokumen digital dengan kawalan akses peranan, jejak audit (audit trail) dan polisi pematuhan PDPA.',
      links:[['belajar-erd.html','Reka Bentuk ERD'],['belajar-auth-rbac.html','Kawalan Peranan'],['belajar-bisnes.html','Asas Bisnes'],['belajar-ujian-uat.html','UAT & Serahan']]
    },
    mm:{
      title:'🎮 Multimedia Interaktif, UI/UX & Pembangunan Game',
      what:'Fokus menggabungkan seni visual, psikologi pengguna (HCI), animasi dan pengaturcaraan untuk menghasilkan pengalaman digital dan permainan yang memikat.',
      subjects:['Interaksi Manusia-Komputer (HCI) & Pengujian Kebolehgunaan','Reka Bentuk UI/UX, Teori Warna, Tipografi & Sistem Reka Bentuk','Grafik Komputer 2D/3D, Animasi & Shader','Pengaturcaraan Game (Fizik, AI Musuh, Game Feel & Enjin Game)','Pembangunan Web Interaktif & Aplikasi Mudah Alih'],
      tools:'Figma, HTML/CSS/JS, C# (Unity / Godot 4), Dart (Flutter), Blender (3D asas), WCAG Contrast Tools.',
      jobs:'UI/UX Designer, Product Designer, Frontend Creative Developer, Game Developer (Unity/Godot), Technical Artist.',
      proj:'Kajian kes penambahbaikan UI/UX lengkap dengan prototaip hidup lulus WCAG ATAU game indie 2D siap diterbitkan di Itch.io.',
      links:[['makmal-warna.html','Makmal Warna'],['fungsi-game-csharp.html','C# Game Dev'],['belajar-uiux.html','UI/UX Mendalam'],['makmal-3d.html','Makmal 3D'],['belajar-dart.html','Dart & Flutter']]
    }
  };

  function renderMajor(k){
    var m=MAJORS[k]||MAJORS.ai;
    $('#majorDetail').innerHTML=
      '<h3 style="margin:0 0 6px;color:var(--k0b5a54-t)">'+m.title+'</h3>'+
      '<p style="margin:0 0 10px;font-size:14.5px">'+esc(m.what)+'</p>'+
      '<div class="lp-g2">'+
        '<div class="lp-box"><h4>📚 Teras Subjek &amp; Fokus Belajar</h4><ul>'+m.subjects.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ul></div>'+
        '<div class="lp-box"><h4>🧰 Bahasa, Alat &amp; Sasaran Kerjaya</h4>'+
          '<p><strong>Bahasa &amp; Alat:</strong> '+esc(m.tools)+'</p>'+
          '<p style="margin-top:6px"><strong>Contoh Jawatan:</strong> '+esc(m.jobs)+'</p>'+
          '<p style="margin-top:6px"><strong>Idea Projek Portfolio Kuat:</strong> '+esc(m.proj)+'</p>'+
        '</div>'+
      '</div>'+
      '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><strong style="font-size:13px;color:var(--k0b5a54-t)">Halaman Berkaitan:</strong> '+
      m.links.map(function(l){return '<a class="pill" href="'+l[0]+'">'+esc(l[1])+' →</a>'}).join('')+'</div>';

    document.querySelectorAll('#majorBtns button').forEach(function(b){
      b.setAttribute('aria-pressed',b.dataset.m===k?'true':'false');
    });
  }
  $('#majorBtns').addEventListener('click',function(e){
    var b=e.target.closest('button[data-m]');
    if(b)renderMajor(b.dataset.m);
  });
  renderMajor('ai');

  /* ===== 3. Simulator Paip Kerja AI (Intelligent Systems) ===== */
  var AI_STEPS=[
    {t:'Langkah 1: Pengumpulan Data Mentah (Bahan Api AI)',d:'Model AI belajar daripada contoh, bukan meneka dari udara. Kualiti data lebih penting daripada saiz model ("Garbage in, garbage out").',code:"# Contoh muat dataset jadual dengan Python Pandas\nimport pandas as pd\ndf = pd.read_csv('permohonan_pinjaman.csv')\nprint(df.shape, df.columns.tolist())",note:'Pelajar AI wajib faham isu bias data, privasi (PDPA) dan keseimbangan kelas data.'},
    {t:'Langkah 2: Pra-Proses & Pecahan Train / Validation / Test',d:'Data dibersihkan (isi nilai kosong, tukar teks kepada nombor/vektor) dan dipecahkan (cth: 80% latihan, 20% ujian) supaya kita tahu adakah model benar-benar faham atau sekadar menghafal.',code:"from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)",note:'Jangan sekali-kali campur data ujian ke dalam data latihan (data leakage)!'},
    {t:'Langkah 3: Latihan Model (Melaras Pemberat / Weights)',d:'Algoritma meneka jawapan, mengira ralat (Loss), lalu melaraskan parameter dalaman (weights) berulang kali supaya ralat semakin kecil.',code:"from sklearn.ensemble import RandomForestClassifier\nmodel = RandomForestClassifier(n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)  # Proses belajar pola berlaku di sini",note:'Untuk Deep Learning (PyTorch), gelung latihan ini menggunakan Backpropagation dan GPU.'},
    {t:'Langkah 4: Penilaian Prestasi (Buktikan Ia Betul-Betul Berkesan)',d:'Kita ukur ketepatan pada data ujian yang belum pernah dilihat model. Untuk kes tidak seimbang (cth: kesan penipuan), guna Precision, Recall & F1-Score, bukan Accuracy semata-mata.',code:"from sklearn.metrics import classification_report\nramalan = model.predict(X_test)\nprint(classification_report(y_test, ramalan))",note:'Jika markah latihan 99% tetapi ujian 60%, model mengalami Overfitting (menghafal).'},
    {t:'Langkah 5: Inferens, Integrasi API & Pemantauan',d:'Model yang siap disimpan (.pkl / .pt / ONNX) atau dipanggil melalui API (seperti Gemini/Claude) ke dalam aplikasi web atau Flutter supaya pengguna sebenar dapat memakainya.',code:"# Contoh dedahkan model melalui FastAPI (Python)\n@app.post('/ramal')\ndef ramal(input_pengguna: dict):\n    hasil = model.predict([proses(input_pengguna)])\n    return {'keputusan': str(hasil[0])}",note:'Inilah bahagian MLOps: pantau kelajuan respons, kos token dan kemerosotan data dari masa ke masa.'}
  ];

  function showAiStep(i){
    var s=AI_STEPS[i]||AI_STEPS[0];
    $('#aiStepInfo').innerHTML=
      '<h4 style="margin:0 0 4px;color:var(--k0b5a54-t)">'+esc(s.t)+'</h4>'+
      '<p style="margin:0 0 8px;font-size:14px">'+esc(s.d)+'</p>'+
      '<pre class="cd">'+esc(s.code)+'</pre>'+
      '<p class="note" style="font-size:13px">💡 '+esc(s.note)+'</p>';
    document.querySelectorAll('#aiPipe button').forEach(function(b){
      b.classList.toggle('on',+b.dataset.i===i);
    });
  }
  $('#aiPipe').addEventListener('click',function(e){
    var b=e.target.closest('button[data-i]');
    if(b)showAiStep(+b.dataset.i);
  });
  showAiStep(0);

  /* ===== 4. Penasihat Peribadi & Senarai Semak localStorage ===== */
  var LS_KEY='laluan-pengajian-chk-v1';
  var saved={}; try{saved=JSON.parse(localStorage.getItem(LS_KEY)||'{}')}catch(e){}
  function saveChk(){try{localStorage.setItem(LS_KEY,JSON.stringify(saved))}catch(e){}}

  function buildPlan(){
    var st=$('#advStage').value, mj=$('#advMajor').value;
    var sObj=STAGES[st], mObj=MAJORS[mj];
    var key=st+'-'+mj;
    var items=[
      'Kuasai asas fasa: '+sObj.must[0],
      'Tutup jurang utama: '+sObj.must[1],
      'Fokus subjek cabang: '+mObj.subjects[0]+' & '+mObj.subjects[1],
      'Pasang & kuasai alat teras: '+mObj.tools.split(',').slice(0,4).join(','),
      'Siapkan projek sasaran: '+mObj.proj
    ];
    var doneCnt=0;
    var html='<p style="margin:8px 0 4px;font-size:14px"><strong>Pelan Gabungan:</strong> '+esc(sObj.title)+' + '+esc(mObj.title)+'</p>';
    html+='<ul class="chk-list" id="advChk">';
    items.forEach(function(it,idx){
      var cid=key+'-'+idx, on=!!saved[cid]; if(on)doneCnt++;
      html+='<li><label class="'+(on?'chk-done':'')+'"><input type="checkbox" data-cid="'+cid+'"'+(on?' checked':'')+'><span>'+esc(it)+'</span></label></li>';
    });
    html+='</ul>';
    html+='<div class="out" id="advProg">Kemajuan persediaan anda: '+doneCnt+' / '+items.length+' selesai ('+Math.round(doneCnt/items.length*100)+'%)</div>';
    $('#advOut').innerHTML=html;
    $('#advChk').addEventListener('change',function(e){
      var cb=e.target.closest('input[data-cid]');
      if(!cb)return;
      saved[cb.dataset.cid]=cb.checked?1:0;
      saveChk();
      buildPlan();
    });
  }
  $('#advStage').addEventListener('change',buildPlan);
  $('#advMajor').addEventListener('change',buildPlan);
  buildPlan();

  BL.quiz($('#qz'),[
    ['Apakah jurang terbesar yang patut dikukuhkan pelajar Diploma sebelum masuk ke Degree CS/IT?',['Menukar warna latar editor kod','Struktur Data & Algoritma (DSA), OOP kemas, Matematik Diskret dan seni bina sistem','Menghafal nama semua jenama telefon','Mengelak penggunaan Git'],1,'Diploma biasanya kuat amali; mengukuhkan DSA, OOP dan Matematik Diskret menjadikan semester Degree jauh lebih lancar.'],
    ['Dalam pembelajaran mesin (AI), apakah maksud Overfitting?',['Model terlalu kecil saiz failnya','Model menghafal data latihan (skor latihan sangat tinggi) tetapi gagal pada data ujian baharu','Komputer kekurangan ruang cakera','Dataset mempunyai 2 kolum sahaja'],1,'Pemecahan Train/Test dan ujian pada data baharu membantu mengesan overfitting.'],
    ['Pengkhususan manakah paling menumpukan tadbir urus data, rekod digital, PDPA dan sistem perusahaan (ERP/CRM)?',['Multimedia & Game','Information Management / Systems (MIS)','Pemprosesan Isyarat Audio','Reka Bentuk Grafik 3D'],1,'Information Management menghubungkan tadbir urus maklumat, pematuhan dan proses perniagaan.'],
    ['Apakah perbezaan utama antara fokus Degree ke Kerja berbanding Degree ke Master Penyelidikan?',['Kerja tekankan portfolio sistem hidup & kolaborasi; Master Penyelidikan tekankan kajian literatur, eksperimen & bukti saintifik','Tiada sebarang perbezaan','Master tidak perlukan pembacaan kertas kajian','Kerja industri tidak perlukan Git'],0,'Memahami matlamat setiap laluan membantu anda melabur masa pada kemahiran yang tepat.']
  ],'kuiz');
})();
