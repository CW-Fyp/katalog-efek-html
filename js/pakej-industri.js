(function(){
  var BUNDLES = [
    {
      cat:'Makanan & Katering', ic:'🍛', bg:'#fef3e2', title:'Pakej Kedai Makan, Kafe & Katering',
      sub:'Dari laman menu hingga kaunter POS & resit termal',
      note:'Sesuai untuk restoran, gerai, kafe dan bisnes katering kenduri di cPanel.',
      items:[
        ['Laman Restoran (Menu + Tempah Meja)', 'templates/restoran.html', 'Laman'],
        ['Katering & Kalkulator Pax Kenduri', 'templates/biz-katering.html', 'Laman'],
        ['Sistem POS Kaunter + SST 6%', 'templates/sis-pos.html', 'Sistem'],
        ['Resit Termal 80mm Sedia Cetak', 'templates/dok-resit.html', 'Cetak'],
        ['Mesej WhatsApp Sedia Guna', 'templates/emel-whatsapp.html', 'Mesej'],
        ['Kit PHP Restoran (MySQL + Admin)', 'php-kit/restoran-php-kit.zip', 'PHP ZIP']
      ]
    },
    {
      cat:'Kesihatan & Servis', ic:'🏥', bg:'#e6f7f5', title:'Pakej Klinik, Farmasi & Salon',
      sub:'Tempahan slot, papan giliran, rekod pesakit & bil',
      note:'Gabungkan laman depan awam dengan sistem giliran dalaman dan skema MySQL.',
      items:[
        ['Laman Klinik & Tempahan Slot', 'templates/klinik.html', 'Laman'],
        ['Sistem Giliran & Rekod Pesakit', 'templates/sis-rekod-pesakit.html', 'Sistem'],
        ['Skema MySQL Rekod Pesakit', 'templates/sql/sis-rekod-pesakit.sql', 'SQL'],
        ['Sistem TemuJanji Kalendar Mingguan', 'templates/sis-booking.html', 'Sistem'],
        ['Kedai Farmasi & Produk OTC', 'templates/shop-farmasi.html', 'E-dagang']
      ]
    },
    {
      cat:'Penginapan & Sewaan', ic:'🏡', bg:'#fef3c7', title:'Pakej Homestay, Hotel & Bilik Sewa',
      sub:'Laman tempahan penuh, pengurusan unit & resit sewa',
      note:'Merangkumi semakan tarikh bertindih, peringatan WhatsApp dan versi PHP+MySQL.',
      items:[
        ['Teratak.my — Homestay Penuh + Admin', 'templates/homestay.html', 'Laman'],
        ['Sistem Pengurusan Sewa & Bil Utiliti', 'templates/sis-sewa-hartanah.html', 'Sistem'],
        ['Skema MySQL Sewa & Invois', 'templates/sql/sis-sewa-hartanah.sql', 'SQL'],
        ['Sistem Bilik & Daftar Masuk/Keluar', 'templates/sis-hotel.html', 'Sistem'],
        ['Kit PHP Homestay (MySQL Penuh)', 'php-kit/homestay-php-kit.zip', 'PHP ZIP']
      ]
    },
    {
      cat:'E-dagang & SME', ic:'🛍️', bg:'#f3fbf1', title:'Pakej Kedai Online & Peniaga Kecil',
      sub:'Katalog, Linktree bio, pengurusan pesanan & poster',
      note:'Lengkap daripada pautan bio media sosial hingga panel admin dan dokumen PDPA.',
      items:[
        ['Pautan Bio & Kad Digital (Linktree MY)', 'templates/biz-linkbio.html', 'Laman'],
        ['Kedai Fesyen / Runcit / Digital', 'templates/shop-produk-digital.html', 'E-dagang'],
        ['Sistem Pengurusan Pesanan & Stok', 'templates/sis-pesanan.html', 'Sistem'],
        ['Poster Jualan 1:1 (PNG/SVG)', 'templates/poster-jualan.html', 'Poster'],
        ['Penjana Dasar Privasi PDPA & Terma', 'templates/dok-pdpa-terma.html', 'Dokumen'],
        ['Kit Borang PHP → Notifikasi Telegram', 'php-kit/telegram-borang-php-kit.zip', 'PHP ZIP']
      ]
    },
    {
      cat:'Pendidikan & FYP', ic:'🎓', bg:'#eef2ff', title:'Pakej Pelajar IPT, FYP & Pusat Latihan',
      sub:'Showcase FYP, LMS kursus, ERD SQL & Starter Kit PHP 8.2',
      note:'Pakej terpantas untuk membina, menguji dan membentangkan projek tahun akhir.',
      items:[
        ['Showcase Projek Tahun Akhir (FYP)', 'templates/port-fyp-showcase.html', 'Portfolio'],
        ['Sistem E-Pembelajaran & Kuiz (LMS)', 'templates/sis-lms-kursus.html', 'Sistem'],
        ['Pembina ERD & Skema SQL Visual', 'templates/alat-erd-builder.html', 'Alat'],
        ['Penjana CRUD PHP daripada SQL', 'alat-crud-php.html', 'Alat'],
        ['Modul Ujian Sistem & UAT', 'belajar-ujian-uat.html', 'Belajar'],
        ['Starter Kit PHP 8.2 (Auth+CSRF+CRUD)', 'php-kit/starter-php-kit.zip', 'PHP ZIP']
      ]
    },
    {
      cat:'Acara & Komuniti', ic:'🎟️', bg:'#f5f3ff', title:'Pakej Persatuan, Masjid & Penganjur Acara',
      sub:'Pendaftaran e-tiket, undian AGM, sijil & jemputan',
      note:'Untuk kelab universiti, PIBG, masjid, seminar dan karnival komuniti.',
      items:[
        ['Portal Persatuan / PIBG / Koperasi', 'templates/komuniti-persatuan.html', 'Komuniti'],
        ['Sistem Pendaftaran & Check-In E-Tiket', 'templates/sis-acara-tiket.html', 'Sistem'],
        ['Sistem E-Undian Persatuan (1 ID = 1 Undi)', 'templates/sis-undi-polling.html', 'Sistem'],
        ['Poster Acara A4 & Sijil Penghargaan', 'templates/dok-sijil.html', 'Cetak'],
        ['E-mel Jemputan Acara (600px)', 'templates/emel-jemputan.html', 'E-mel']
      ]
    },
    {
      cat:'Agensi & Freelancer', ic:'💼', bg:'#e0f2fe', title:'Pakej Freelancer Web & Agensi Digital',
      sub:'Kira sebut harga, kontrak A4, milestone, invois & API docs',
      note:'Urus keseluruhan kitaran projek klien daripada cadangan hingga penyelenggaraan.',
      items:[
        ['Kalkulator Harga Bina Website', 'templates/alat-kalkulator-web.html', 'Alat'],
        ['Perjanjian Projek Web A4 (Kontrak)', 'templates/dok-kontrak-freelance.html', 'Dokumen'],
        ['Sistem Projek & Milestone Freelancer', 'templates/sis-projek-freelance.html', 'Sistem'],
        ['Portal Dokumentasi REST API', 'templates/dok-api-docs.html', 'Dokumen'],
        ['Halaman Status Uptime & Changelog', 'templates/util-status-changelog.html', 'Alat'],
        ['DevKit Harian (JSON/Base64/JWT/Diff)', 'templates/alat-dev-harian.html', 'Alat']
      ]
    }
  ];

  var cats = ['Semua'].concat(BUNDLES.map(function(b){ return b.cat; }));
  var cur = 'Semua';
  var $ = function(s){ return document.querySelector(s); };

  $('#pkCats').innerHTML = cats.map(function(c){
    return '<button type="button" class="chip'+(c==='Semua'?' on':'')+'" data-c="'+c+'">'+c+'</button>';
  }).join('');

  function render(){
    var q = $('#pkQ').value.trim().toLowerCase();
    var list = BUNDLES.filter(function(b){
      var txt = (b.cat + ' ' + b.title + ' ' + b.sub + ' ' + b.note + ' ' + b.items.map(function(x){return x[0];}).join(' ')).toLowerCase();
      return (cur === 'Semua' || b.cat === cur) && (!q || txt.indexOf(q) > -1);
    });
    $('#pkCnt').textContent = list.length + ' / ' + BUNDLES.length + ' pakej';
    $('#pkGrid').innerHTML = list.map(function(b){
      return '<article class="pk-card"><div class="pk-head"><span class="pk-ic" style="background:'+b.bg+'">'+b.ic+'</span><div><h2>'+b.title+'</h2><small>'+b.sub+'</small></div></div>'
        + '<div class="pk-list">' + b.items.map(function(it){
          var dl = it[1].endsWith('.zip') || it[1].endsWith('.sql') ? ' download' : ' target="_blank" rel="noopener"';
          return '<a class="pk-item" href="'+it[1]+'"'+dl+'><b>'+it[0]+'</b><span>'+it[2]+'</span></a>';
        }).join('') + '</div><div class="pk-foot">'+b.note+'</div></article>';
    }).join('') || '<p style="color:var(--k6f6a64-t)">Tiada pakej sepadan.</p>';
  }

  $('#pkCats').addEventListener('click', function(e){
    var b = e.target.closest('.chip'); if (!b) return;
    cur = b.dataset.c;
    document.querySelectorAll('#pkCats .chip').forEach(function(x){ x.classList.toggle('on', x === b); });
    render();
  });
  $('#pkQ').addEventListener('input', render);
  render();
})();
