(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  var PROMPTS=[
    ['1. Validasi Masalah & Persona','Rancang','Gemini / Claude',
      'Saya mahu bina [jenis sistem/produk] untuk [sasaran pengguna di Malaysia]. Senaraikan 5 masalah paling menyakitkan yang mereka sanggup bayar untuk selesaikan, 3 pesaing sedia ada berserta kelemahan mereka, dan cadangkan 1 ciri MVP yang boleh siap dalam 14 hari.'],
    ['2. Tulis PRD Ringkas 1 Halaman','Rancang','Claude',
      'Berdasarkan idea [nama produk], tulis dokumen spesifikasi (PRD) 1 halaman: matlamat, peranan pengguna (Awam/Pelanggan/Admin), 5 aliran utama, perkara yang DIKECUALIKAN untuk versi 1, dan kriteria siap yang boleh diuji.'],
    ['3. Reka Skema Pangkalan Data SQL','Rancang','Claude / Gemini',
      'Reka skema MySQL (InnoDB, utf8mb4) untuk sistem [nama sistem]. Sertakan kunci utama, kunci asing, indeks carian, kolum created_at/updated_at, dan 5 baris data contoh Malaysia yang realistik.'],
    ['4. Bina Prototaip Laman Penuh Interaktif','Bina Kod','Gemini / Claude',
      'Bina 1 fail HTML berdiri sendiri tanpa pustaka luaran untuk [nama sistem] dengan data demo tersimpan dalam localStorage, penukar peranan Pelanggan/Admin, borang berfungsi dan susun atur responsif (tiada limpahan pada skrin 390px).'],
    ['5. Bina Modul Flutter (Dart) Bersih','Bina Kod','Claude',
      'Bina halaman Flutter [nama skrin] dalam Dart 3 (null safety) menggunakan Material 3: senarai kad carian, borang dengan pengesahan Form/TextFormField, dan mesej SnackBar. Asingkan model data daripada widget UI.'],
    ['6. Tulis Skrip C# Game Unity / Godot','Bina Kod','Claude',
      'Tulis skrip C# [Unity / Godot 4] untuk mekanik [contoh: lompat dengan Coyote Time & Input Buffer]. Terangkan setiap pemboleh ubah [SerializeField]/[Export] supaya mudah dilaras di editor.'],
    ['7. Sediakan Pakej Automasi OpenBot','Bina Kod','OpenBot',
      'Semak folder projek tempatan saya, jalankan skrip ujian automatik, rekod sebarang ralat konsol atau limpahan skrin mudah alih, dan sediakan fail ZIP berisi fail baharu sahaja bersama panduan integrasi GitHub.'],
    ['8. Nyahpepijat Berpandukan Punca Sebenar','Audit','Claude',
      'Ini mesej ralat penuh: [tampal ralat]. Ini kod berkaitan: [tampal kod]. Jangan meneka: terangkan 2 punca paling mungkin, bagaimana mengesahkan punca sebenar, dan beri pembaikan paling kecil tanpa merosakkan fungsi lain.'],
    ['9. Audit Keselamatan & Privasi Sebelum Lancar','Audit','Claude',
      'Semak kod [PHP/JS/SQL] ini untuk kelemahan OWASP: SQL Injection, XSS, CSRF, kebocoran kunci API, muat naik fail berbahaya, dan kawalan akses peranan (IDOR). Susun ikut tahap kritikal dan beri kod pembetulan.'],
    ['10. Senarai Semak UAT Pelanggan','Audit','Gemini',
      'Tulis jadual 15 kes ujian UAT dalam Bahasa Melayu ringkas untuk pelanggan bukan teknikal menguji sistem [nama sistem] sebelum serahan penuh (lajur: Langkah, Hasil Dijangka, Lulus/Gagal).'],
    ['11. Tulis Halaman Jualan (Copywriting)','Pasar','Gemini / Claude',
      'Tulis teks halaman jualan untuk [nama produk] berharga RM[harga] bagi [sasaran]. Guna struktur: tajuk utama berasaskan manfaat, 3 masalah utama, demo sebelum/selepas, jadual pakej, 5 soalan lazim (FAQ) dan butang CTA jelas.'],
    ['12. Skrip Video Demo 45 Saat (TikTok/Reels)','Pasar','Gemini',
      'Tulis skrip video menegak 45 saat untuk mempromosikan [nama produk]: 3 saat pertama tunjuk masalah biasa, 25 saat tunjuk rakaman skrin sistem menyelesaikan kerja dalam 3 klik, 10 saat bukti nilai, 7 saat ajakan klik pautan bio.']
  ];

  var prList=$('#prList'), prCat='';
  function renderPr(){
    var items=PROMPTS.filter(function(p){return !prCat||p[1]===prCat});
    prList.innerHTML=items.map(function(p,i){
      return '<div class="pr-card">'+
        '<div class="pr-top"><b>'+esc(p[0])+'</b><div><span class="pill">'+esc(p[1])+'</span><span class="pill o">'+esc(p[2])+'</span> <button type="button" class="btn pr-cp" data-i="'+i+'" style="padding:4px 10px;font-size:12.5px">Salin Prompt</button></div></div>'+
        '<pre class="cd" style="white-space:pre-wrap">'+esc(p[3])+'</pre>'+
      '</div>';
    }).join('');
    prList.querySelectorAll('.pr-cp').forEach(function(btn){
      btn.addEventListener('click',function(){
        var txt=items[+btn.dataset.i][3];
        if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
        btn.textContent='✓ Disalin!';
        setTimeout(function(){btn.textContent='Salin Prompt'},1600);
      });
    });
  }
  document.querySelectorAll('#prChips button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('#prChips button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on'); prCat=b.dataset.p; renderPr();
    });
  });
  renderPr();

  var BIZ=[
    ['Micro-SaaS Tempahan & Invois SME','Web & Sistem','RM49–RM149/bln','ToyyibPay / Billplz / Stripe','Sistem fokus 1 industri (kedai dobi, bengkel, tadika, salun) yang menyelesaikan rekod harian.'],
    ['Kit Sistem PHP/MySQL Siap Pasang','Web & Sistem','RM99–RM399/lesen','Gumroad / OnPay / WhatsApp','Kod sumber lengkap yang pembeli atau pelajar boleh terus muat naik ke cPanel dalam 10 minit.'],
    ['Direktori Niche & Papan Kerja','Web & Sistem','RM150–RM500/iklan','FPX / Stripe','Portal tersusun mengikut bidang (cth: homestay mesra keluarga, kerja jarak jauh, vendor kahwin).'],
    ['Alat Kalkulator & Utiliti Web','Web & Sistem','Freemium / Iklan','AdSense + Pelan Pro','Kalkulator pinjaman, sebut harga, penjana invois atau penyemak kontras dengan ciri Pro eksport PDF.'],
    ['Aplikasi Mudah Alih Flutter (Android/iOS)','Mobile & Game','RM15–RM49 / Langganan','Google Play / App Store','Aplikasi tabiat, pengurusan kewangan, nota kuliah atau pendamping kedai dibina daripada 1 kod Dart.'],
    ['Game Indie 2D Web / PC / Mudah Alih','Mobile & Game','RM10–RM45 / Iklan','Itch.io / Steam / Play Store','Game arked pendek, teka-teki pendidikan atau visual novel dibina dengan Unity/Godot C#.'],
    ['Pek Templat Laman Web & Komponen UI','Templat & Aset','RM39–RM199/pek','Gumroad / Lemon Squeezy','Koleksi 5 hingga 10 laman web penuh industri atau blok komponen HTML/CSS sedia ubah suai.'],
    ['Pek Aset Game (UI, Sprite, Skrip C#)','Templat & Aset','USD 9–29/pek','Unity Asset Store / Itch.io','Skrip C# siap pakai (sistem dialog, inventori, HUD) atau pek tema menu game.'],
    ['E-book & Modul Kursus Interaktif','Templat & Aset','RM29–RM149','OnPay / Gumroad / Substack','Nota bergambar bersama latihan kod dan projek siap untuk pelajar diploma/ijazah atau guru.'],
    ['Sambungan Pelayar (Chrome Extension)','Automasi & Servis','USD 5–19/bln','Chrome Web Store / Stripe','Alat kecil penjimatan masa (cth: simpan petikan, autofill borang, eksport jadual web ke CSV).'],
    ['Bot Automasi WhatsApp / Telegram SME','Automasi & Servis','RM500–RM2,500 setup','Invois / FPX','Borang tempahan yang automatik menghantar resit, peringatan janji temu dan rumusan harian kepada pemilik kedai.'],
    ['Pakej Bina Website & Penyelenggaraan','Automasi & Servis','RM800–RM3,500/projek','Deposit 50% + 50%','Guna templat + AI untuk siapkan laman profesional pelanggan dalam 5 hari dengan yuran jagaan tahunan.']
  ];

  var bizGrid=$('#bizGrid'), bizCat='';
  function renderBiz(){
    var items=BIZ.filter(function(b){return !bizCat||b[1]===bizCat});
    bizGrid.innerHTML=items.map(function(b){
      return '<article class="biz-c">'+
        '<h4>'+esc(b[0])+'</h4>'+
        '<div class="biz-meta"><span class="pill">'+esc(b[1])+'</span><span class="pill o">'+esc(b[2])+'</span></div>'+
        '<p>'+esc(b[4])+'</p>'+
        '<small style="color:var(--k475569-t)"><strong>Saluran Bayaran:</strong> '+esc(b[3])+'</small>'+
      '</article>';
    }).join('');
  }
  document.querySelectorAll('#bizChips button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('#bizChips button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on'); bizCat=b.dataset.b; renderBiz();
    });
  });
  renderBiz();

  /* ===== Kalkulator Potensi Hasil ===== */
  function calc(){
    var m=$('#cModel').value;
    var harga=Math.max(0,+$('#cHarga').value||0);
    var qty=Math.max(0,+$('#cQty').value||0);
    var kos=Math.max(0,+$('#cKos').value||0);
    var fee=Math.max(0,+$('#cFee').value||0)/100;
    var kasar=harga*qty;
    var caj=kasar*fee;
    var bersih=kasar-caj-kos;
    /* Untuk langganan, andaikan 25% churn ringan dan pertumbuhan kumulatif mudah */
    var tahun=m==='sub'?Math.round(bersih*12*1.35):Math.round(bersih*12);
    var fmt=function(n){return 'RM '+Math.round(n).toLocaleString('ms-MY')};
    $('#kKasar').textContent=fmt(kasar);
    $('#kBersih').textContent=fmt(bersih);
    $('#kTahun').textContent=fmt(tahun);

    var plan={
      one:'Pelan 14 Hari (Sekali Bayar):\n• Hari 1-3: Sahkan 1 masalah & kumpul 10 bakal pembeli.\n• Hari 4-8: Bina produk utama + demo video/live.\n• Hari 9-11: Siapkan halaman jualan + gerbang ToyyibPay/Gumroad.\n• Hari 12-14: Lancar harga pengenalan (Early Bird) & kumpul testimoni.',
      sub:'Pelan 14 Hari (Micro-SaaS Langganan):\n• Hari 1-3: Temu bual 5 pemilik SME, bina demo klik.\n• Hari 4-9: Bina 1 aliran teras (login + rekod + laporan).\n• Hari 10-12: Beri 3 pengguna cuba percuma 14 hari & baiki pepijat.\n• Hari 13-14: Tukar kepada pelan berbayar bulanan/tahunan.',
      svc:'Pelan 14 Hari (Servis Siap Pasang):\n• Hari 1-2: Pilih 1 industri (cth: klinik/bengkel/homestay) + 2 demo hidup.\n• Hari 3-5: Tunjuk demo terus kepada 15 pemilik bisnes tempatan.\n• Hari 6-11: Ubah suai templat mengikut jenama klien pertama.\n• Hari 12-14: Serah bersama dokumen panduan + tawar pelan jagaan tahunan.'
    }[m];
    var be=harga*(1-fee)>0?Math.ceil(kos/(harga*(1-fee))):0;
    $('#cPlan').textContent='Titik pulang modal: '+be+' jualan/bulan untuk tutup kos RM'+kos+'\n\n'+plan;
  }
  ['cModel','cHarga','cQty','cKos','cFee'].forEach(function(id){
    $('#'+id).addEventListener('input',calc);
    $('#'+id).addEventListener('change',calc);
  });
  calc();

  BL.quiz($('#qz'),[
    ['Mengapa lebih selamat melantik satu alat AI sahaja untuk menolak perubahan (git push) ke GitHub?',['Supaya fail jadi lebih besar','Mengelakkan konflik cantuman (merge conflict) apabila banyak versi diubah serentak','Kerana GitHub hanya terima satu fail','Supaya tidak perlu buat ujian'],1,'Alat lain boleh menyerahkan fail baharu dalam ZIP + panduan integrasi untuk digabung bersih.'],
    ['Apakah perkara pertama yang patut dibuat sebelum menyuruh AI menulis kod sistem penuh?',['Beli iklan mahal dahulu','Kenal pasti 1 masalah jelas, tulis PRD ringkas dan skema data','Tukar warna butang 20 kali','Terbitkan tanpa menguji'],1,'PRD dan skema data memastikan kod yang dijana teratur dan tidak perlu dibina semula.'],
    ['Mengapa model jualan "Micro-SaaS" atau "Kit Sistem Fokus 1 Industri" mudah dipasarkan?',['Kerana pembeli nampak terus penyelesaian khusus untuk kerja harian mereka','Kerana ia tidak perlukan sebarang demo','Kerana semua orang mahu kod kosong','Kerana harganya mesti percuma'],0,'Penyelesaian khusus seperti sistem dobi atau tempahan klinik lebih cepat meyakinkan pemilik bisnes.'],
    ['Apakah semakan wajib sebelum menjual kod atau melancarkan sistem kepada pelanggan?',['Biarkan kata laluan tanpa hash','Audit keselamatan asas (XSS, SQLi, CSRF) dan ujian skrin telefon 390px','Buang semua butang batal','Sembunyikan pautan demo'],1,'Keselamatan dan responsif mudah alih melindungi kepercayaan pelanggan serta mengelakkan kerosakan data.']
  ],'kuiz');
})();
