(function(){
  var $ = function(s){ return document.querySelector(s); };
  var mbps = 1.6;
  var count = 4;

  function fmtSec(s){
    if (s < 1) return (s * 1000).toFixed(0) + ' ms';
    return s.toFixed(2) + ' saat';
  }

  function update(){
    var badKB = 4096 * count;   // 4 MB per JPEG
    var goodKB = 80 * count;    // 80 KB per WebP
    // masa (saat) = (KB * 8 kilobit) / (mbps * 1000 kilobit/saat) + sedikit RTT 0.15s
    var rtt = mbps <= 1.6 ? 0.35 : 0.08;
    var badSec = (badKB * 8) / (mbps * 1000) + rtt;
    var goodSec = (goodKB * 8) / (mbps * 1000) + rtt;
    var savedMB = ((badKB - goodKB) / 1024).toFixed(2);
    var pctSaved = (((badKB - goodKB) / badKB) * 100).toFixed(1);
    var ratio = (badSec / goodSec).toFixed(1);

    $('#prCountVal').textContent = count + ' gambar';
    $('#prBadLbl').textContent = '❌ JPEG Mentah (' + (badKB / 1024).toFixed(1) + ' MB jumlah): ' + fmtSec(badSec);
    $('#prGoodLbl').textContent = '✅ WebP Dioptimumkan (' + goodKB + ' KB jumlah): ' + fmtSec(goodSec);

    var goodPct = Math.max(8, Math.min(100, (goodSec / badSec) * 100));
    $('#prBadBar').style.width = '100%';
    $('#prBadBar').textContent = fmtSec(badSec);
    $('#prGoodBar').style.width = goodPct.toFixed(1) + '%';
    $('#prGoodBar').textContent = fmtSec(goodSec);

    var lcpStatus = goodSec <= 2.5 ? 'Hijau (LCP ≤ 2.5s)' : 'Perlu lazy-load';
    $('#prKpi').innerHTML =
      '<div class="pr-card"><b>' + ratio + '× lebih laju</b><small>Peningkatan kelajuan muat</small></div>' +
      '<div class="pr-card"><b>' + savedMB + ' MB</b><small>Data pelawat dijimatkan (' + pctSaved + '%)</small></div>' +
      '<div class="pr-card"><b>' + lcpStatus + '</b><small>Anggaran status LCP untuk WebP</small></div>';
  }

  $('#prNet').addEventListener('click', function(e){
    var b = e.target.closest('button[data-mbps]');
    if (!b) return;
    document.querySelectorAll('#prNet button').forEach(function(x){ x.classList.toggle('on', x === b); });
    mbps = parseFloat(b.dataset.mbps);
    update();
  });

  $('#prCount').addEventListener('input', function(){
    count = parseInt(this.value, 10) || 1;
    update();
  });

  update();

  BL.quiz($('#qz'), [
    ['Metrik Core Web Vitals manakah yang mengukur susun atur halaman melompat-lompat semasa dimuatkan?', ['LCP', 'CLS (Cumulative Layout Shift)', 'INP', 'SQL'], 1, 'Tetapkan atribut width & height pada imej untuk mengekalkan CLS ≤ 0.1.'],
    ['Dalam output EXPLAIN MySQL, apakah maksud type: ALL?', ['Semua indeks sedang aktif', 'MySQL melakukan Full Table Scan (membaca setiap baris jadual dari mula hingga akhir)', 'Query tidak mempunyai ralat', 'Jadual kosong'], 1, 'type: ALL pada jadual besar menandakan anda perlukan indeks pada lajur tapisan WHERE/JOIN.'],
    ['Mengapa query WHERE YEAR(tarikh) = 2026 lebih perlahan berbanding julat tarikh biasa?', ['Fungsi YEAR() memaksa MySQL mengira setiap baris dan tidak dapat menggunakan indeks B-Tree pada lajur tarikh', 'MySQL tidak menyokong tahun 2026', 'YEAR() hanya untuk SQLite', 'Ia memerlukan JavaScript'], 0, 'Gunakan WHERE tarikh >= "2026-01-01" AND tarikh < "2027-01-01" supaya indeks kekal aktif.'],
    ['Apakah tetapan Cache-Control yang selamat untuk fail PHP dinamik yang memaparkan maklumat akaun pengguna log masuk?', ['public, max-age=31536000', 'no-store, no-cache, must-revalidate', 'Cache selama 1 tahun', 'Tiada beza dengan fail CSS'], 1, 'Halaman dinamik berprofil pengguna tidak boleh dicache awam untuk mengelakkan data bocor ke pelayar/proksi lain.']
  ], 'prestasi-cache');
})();
