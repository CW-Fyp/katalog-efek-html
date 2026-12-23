(function(){
  var $ = function(s){ return document.querySelector(s); };
  var PATTERNS = {
    '1n': {
      title: 'Pola 1-ke-Banyak (1:N) — Pelanggan & Pesanan',
      desc: 'Satu pelanggan boleh membuat banyak pesanan, tetapi setiap pesanan hanya dimiliki oleh seorang pelanggan. Kunci asing (pelanggan_id) sentiasa diletakkan di sebelah "Banyak".',
      tables: [
        {name:'pelanggan', badge:'1 (Induk)', cols:[['PK','id','INT UNSIGNED'],['','nama','VARCHAR(120)'],['','emel','VARCHAR(160) UNIQUE'],['','telefon','VARCHAR(20)'],['','created_at','TIMESTAMP']]},
        {rel:'1 ──▶ N'},
        {name:'pesanan', badge:'N (Anak)', cols:[['PK','id','INT UNSIGNED'],['FK','pelanggan_id','INT UNSIGNED'],['','status','ENUM(...)'],['','jumlah','DECIMAL(10,2)'],['','created_at','TIMESTAMP']]}
      ],
      note: 'Tip: Letakkan ON DELETE RESTRICT pada pelanggan_id supaya sejarah pesanan tidak terpadam jika staf cuba memadam pelanggan.',
      sql: 'CREATE TABLE pelanggan (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  nama VARCHAR(120) NOT NULL,\n  emel VARCHAR(160) NOT NULL UNIQUE,\n  telefon VARCHAR(20) NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n\nCREATE TABLE pesanan (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  pelanggan_id INT UNSIGNED NOT NULL,\n  status ENUM(\'baru\',\'dibayar\',\'selesai\',\'batal\') NOT NULL DEFAULT \'baru\',\n  jumlah DECIMAL(10,2) NOT NULL DEFAULT 0.00,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  INDEX idx_pesanan_pelanggan (pelanggan_id),\n  CONSTRAINT fk_pesanan_pelanggan\n    FOREIGN KEY (pelanggan_id) REFERENCES pelanggan(id)\n    ON DELETE RESTRICT ON UPDATE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;'
    },
    'mn': {
      title: 'Pola Banyak-ke-Banyak (M:N) — Pelajar & Kursus (Jadual Pivot)',
      desc: 'Seorang pelajar boleh mendaftar banyak kursus, dan satu kursus mempunyai ramai pelajar. Pangkalan data hubungan tidak menyokong M:N secara terus — anda perlukan jadual perantara (pivot) seperti pendaftaran.',
      tables: [
        {name:'pelajar', badge:'M', cols:[['PK','id','INT UNSIGNED'],['','no_matrik','VARCHAR(20) UNIQUE'],['','nama','VARCHAR(120)']]},
        {rel:'1 ──▶ N'},
        {name:'pendaftaran', badge:'Pivot', cols:[['PK/FK','pelajar_id','INT UNSIGNED'],['PK/FK','kursus_id','INT UNSIGNED'],['','tarikh_daftar','DATE'],['','gred','VARCHAR(4)']]},
        {rel:'N ◀── 1'},
        {name:'kursus', badge:'N', cols:[['PK','id','INT UNSIGNED'],['','kod','VARCHAR(15) UNIQUE'],['','tajuk','VARCHAR(150)']]}
      ],
      note: 'Tip: Gunakan kunci primer komposit PRIMARY KEY (pelajar_id, kursus_id) supaya pelajar yang sama tidak boleh didaftarkan dua kali dalam kursus yang sama.',
      sql: 'CREATE TABLE pelajar (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  no_matrik VARCHAR(20) NOT NULL UNIQUE,\n  nama VARCHAR(120) NOT NULL\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\nCREATE TABLE kursus (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  kod VARCHAR(15) NOT NULL UNIQUE,\n  tajuk VARCHAR(150) NOT NULL\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\nCREATE TABLE pendaftaran (\n  pelajar_id INT UNSIGNED NOT NULL,\n  kursus_id INT UNSIGNED NOT NULL,\n  tarikh_daftar DATE NOT NULL,\n  gred VARCHAR(4) DEFAULT NULL,\n  PRIMARY KEY (pelajar_id, kursus_id),\n  FOREIGN KEY (pelajar_id) REFERENCES pelajar(id) ON DELETE CASCADE,\n  FOREIGN KEY (kursus_id) REFERENCES kursus(id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
    },
    'inv': {
      title: 'Pola Invois + Item Baris (Salinan Sejarah Harga)',
      desc: 'Satu invois mempunyai kepala invois (no_invois, tarikh, jumlah) dan banyak baris item. Setiap item menyimpan salinan harga_unit semasa transaksi supaya perubahan katalog tidak merosakkan rekod perakaunan.',
      tables: [
        {name:'invois', badge:'Kepala', cols:[['PK','id','INT UNSIGNED'],['','no_invois','VARCHAR(30) UNIQUE'],['FK','pelanggan_id','INT UNSIGNED'],['','jumlah_besar','DECIMAL(10,2)'],['','status','ENUM(...)']]},
        {rel:'1 ──▶ N'},
        {name:'item_invois', badge:'Baris', cols:[['PK','id','INT UNSIGNED'],['FK','invois_id','INT UNSIGNED'],['FK','produk_id','INT UNSIGNED NULL'],['','nama_salinan','VARCHAR(150)'],['','kuantiti','SMALLINT UNSIGNED'],['','harga_unit','DECIMAL(10,2)']]}
      ],
      note: 'Tip: Jika produk dipadam dari katalog, produk_id boleh jadi NULL (ON DELETE SET NULL), tetapi nama_salinan dan harga_unit dalam invois tetap kekal tepat.',
      sql: 'CREATE TABLE invois (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  no_invois VARCHAR(30) NOT NULL UNIQUE,\n  pelanggan_id INT UNSIGNED NOT NULL,\n  jumlah_besar DECIMAL(10,2) NOT NULL DEFAULT 0.00,\n  status ENUM(\'draf\',\'belum_bayar\',\'dibayar\',\'batal\') NOT NULL DEFAULT \'belum_bayar\',\n  dikeluarkan_pada DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\nCREATE TABLE item_invois (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  invois_id INT UNSIGNED NOT NULL,\n  produk_id INT UNSIGNED DEFAULT NULL,\n  nama_salinan VARCHAR(150) NOT NULL,\n  kuantiti SMALLINT UNSIGNED NOT NULL DEFAULT 1,\n  harga_unit DECIMAL(10,2) NOT NULL,\n  INDEX idx_item_invois (invois_id),\n  FOREIGN KEY (invois_id) REFERENCES invois(id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
    },
    'audit': {
      title: 'Pola Soft Delete & Audit Log (Jejak Perubahan)',
      desc: 'Dalam sistem sebenar (HR, kewangan, tempahan), elakkan DELETE kekal. Tandakan deleted_at (Soft Delete) dan rekodkan siapa membuat perubahan dalam jadual audit_log.',
      tables: [
        {name:'dokumen', badge:'Soft Delete', cols:[['PK','id','INT UNSIGNED'],['','tajuk','VARCHAR(180)'],['','status','VARCHAR(30)'],['','deleted_at','DATETIME NULL']]},
        {rel:'Catat ▶'},
        {name:'audit_log', badge:'Jejak', cols:[['PK','id','BIGINT UNSIGNED'],['FK','pengguna_id','INT UNSIGNED NULL'],['','tindakan','VARCHAR(40)'],['','entiti','VARCHAR(60)'],['','entiti_id','INT UNSIGNED'],['','butiran_json','JSON'],['','created_at','TIMESTAMP']]}
      ],
      note: 'Tip: Semasa SELECT rekod aktif, sentiasa tambah WHERE deleted_at IS NULL. Audit log pula hanya boleh INSERT — jangan beri fungsi UPDATE/DELETE padanya.',
      sql: 'CREATE TABLE dokumen (\n  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  tajuk VARCHAR(180) NOT NULL,\n  status VARCHAR(30) NOT NULL DEFAULT \'aktif\',\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  deleted_at DATETIME DEFAULT NULL,\n  INDEX idx_dokumen_aktif (deleted_at)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\nCREATE TABLE audit_log (\n  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  pengguna_id INT UNSIGNED DEFAULT NULL,\n  tindakan VARCHAR(40) NOT NULL,\n  entiti VARCHAR(60) NOT NULL,\n  entiti_id INT UNSIGNED NOT NULL,\n  butiran_json JSON DEFAULT NULL,\n  alamat_ip VARCHAR(45) DEFAULT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  INDEX idx_audit_entiti (entiti, entiti_id)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
    }
  };

  function render(key){
    var p = PATTERNS[key];
    if (!p) return;
    document.querySelectorAll('#erdTabs button').forEach(function(b){
      b.classList.toggle('on', b.dataset.k === key);
    });
    $('#erdTitle').textContent = p.title;
    $('#erdDesc').textContent = p.desc;
    $('#erdNote').textContent = p.note;
    $('#erdSql').textContent = p.sql;
    $('#erdDiagram').innerHTML = p.tables.map(function(t){
      if (t.rel) return '<div class="erd-rel">' + t.rel + '</div>';
      var rows = t.cols.map(function(c){
        var tag = '';
        if (c[0].indexOf('PK') !== -1) tag += '<span class="erd-k erd-pk">PK</span>';
        if (c[0].indexOf('FK') !== -1) tag += '<span class="erd-k erd-fk">FK</span>';
        return '<li><span>' + tag + c[1] + '</span><span style="color:var(--k64748b-t)">' + c[2] + '</span></li>';
      }).join('');
      return '<div class="erd-tbl"><h5><span>' + t.name + '</span><small style="opacity:.85">' + t.badge + '</small></h5><ul>' + rows + '</ul></div>';
    }).join('');
  }

  $('#erdTabs').addEventListener('click', function(e){
    var b = e.target.closest('button[data-k]');
    if (b) render(b.dataset.k);
  });

  $('#erdCopy').addEventListener('click', function(){
    var txt = $('#erdSql').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function(){
        $('#erdCopy').textContent = '✅ Disalin!';
        setTimeout(function(){ $('#erdCopy').textContent = '📋 Salin SQL'; }, 1600);
      });
    }
  });

  render('1n');

  BL.quiz($('#qz'), [
    ['Dalam hubungan 1-ke-Banyak antara Pelanggan (1) dan Pesanan (N), di jadual manakah kunci asing pelanggan_id patut diletakkan?', ['Dalam jadual pelanggan', 'Dalam jadual pesanan', 'Dalam kedua-dua jadual', 'Tidak perlu kunci asing'], 1, 'Kunci asing sentiasa diletakkan pada jadual di sebelah "Banyak" (N).'],
    ['Bagaimana cara memodelkan hubungan Banyak-ke-Banyak (contoh: Pelajar & Kursus) dalam MySQL?', ['Simpan senarai ID dipisahkan koma dalam satu lajur', 'Cipta jadual perantara (pivot) dengan dua kunci asing', 'Guna jenis data TEXT', 'Guna dua pangkalan data berasingan'], 1, 'Jadual pivot memecahkan M:N kepada dua hubungan 1:N yang bersih dan mematuhi 1NF.'],
    ['Apakah jenis data paling selamat untuk menyimpan harga atau jumlah wang dalam MySQL?', ['FLOAT', 'DOUBLE', 'DECIMAL(10,2)', 'VARCHAR(20)'], 2, 'DECIMAL menyimpan nilai perpuluhan secara tepat tanpa ralat pembundaran binari seperti FLOAT.'],
    ['Mengapa jadual item_invois menyimpan salinan harga_unit walaupun jadual produk sudah ada lajur harga?', ['Supaya jadual jadi lebih besar', 'Supaya perubahan harga produk di masa depan tidak mengubah jumlah invois lama', 'Kerana MySQL tidak boleh buat JOIN', 'Untuk menjimatkan ruang cakera'], 1, 'Rekod kewangan mesti kekal tepat mengikut harga pada tarikh pembelian.']
  ], 'erd');
})();
