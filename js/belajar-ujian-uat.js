(function(){
  var $ = function(s){ return document.querySelector(s); };
  var KEY = 'uat-kes-ujian-v1';
  var DEFAULTS = [
    {id:'TC-01', mod:'Autentikasi', step:'Log masuk dengan e-mel & kata laluan sah', exp:'Berjaya masuk ke papan pemuka & sesi dicipta', st:'lulus'},
    {id:'TC-02', mod:'Autentikasi (Negatif)', step:'Log masuk dengan kata laluan salah 3 kali', exp:'Ditolak dengan mesej ralat generik tanpa dedah akaun', st:'lulus'},
    {id:'TC-03', mod:'Kawalan Akses', step:'Buka /admin/index.php tanpa log masuk', exp:'Diarahkan ke login.php (HTTP 302/401)', st:'lulus'},
    {id:'TC-04', mod:'CRUD Rekod', step:'Tambah rekod baharu & tekan Refresh (F5)', exp:'Rekod disimpan sekali sahaja (corak PRG)', st:'belum'},
    {id:'TC-05', mod:'Muat Naik (Negatif)', step:'Cuba muat naik fail shell.php atau imej 5MB', exp:'Ditolak oleh semakan MIME finfo_file() & had saiz', st:'belum'},
    {id:'TC-06', mod:'Responsif Mudah Alih', step:'Buka semua halaman pada lebar 390px', exp:'Tiada limpahan mendatar & menu boleh dibuka', st:'belum'}
  ];

  function load(){
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) return arr;
      }
    } catch (e) {}
    return DEFAULTS.map(function(x){ return Object.assign({}, x); });
  }

  function save(){
    try { localStorage.setItem(KEY, JSON.stringify(cases)); } catch (e) {}
  }

  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  var cases = load();

  function render(){
    var total = cases.length;
    var pass = cases.filter(function(c){ return c.st === 'lulus'; }).length;
    var fail = cases.filter(function(c){ return c.st === 'gagal'; }).length;
    var pend = total - pass - fail;
    var pct = total ? Math.round((pass / total) * 100) : 0;

    $('#uatStats').innerHTML =
      '<div class="uat-st"><b>' + total + '</b><small>Jumlah Kes</small></div>' +
      '<div class="uat-st"><b style="color:var(--k15803d-t)">' + pass + '</b><small>✅ Lulus</small></div>' +
      '<div class="uat-st"><b style="color:var(--kb91c1c-t)">' + fail + '</b><small>❌ Gagal</small></div>' +
      '<div class="uat-st"><b style="color:var(--k64748b-t)">' + pend + '</b><small>⏳ Belum</small></div>' +
      '<div class="uat-st"><b>' + pct + '%</b><small>Kadar Lulus</small></div>';

    $('#uatProg').style.width = pct + '%';

    var head = '<tr><th>ID</th><th>Modul</th><th>Langkah Ujian</th><th>Jangkaan Hasil</th><th>Status</th><th></th></tr>';
    var rows = cases.map(function(c, idx){
      return '<tr>' +
        '<td><code>' + esc(c.id) + '</code></td>' +
        '<td><b>' + esc(c.mod) + '</b></td>' +
        '<td>' + esc(c.step) + '</td>' +
        '<td>' + esc(c.exp) + '</td>' +
        '<td style="white-space:nowrap">' +
          '<button type="button" class="uat-btn' + (c.st === 'lulus' ? ' st-lulus' : '') + '" data-i="' + idx + '" data-st="lulus">✅ Lulus</button>' +
          '<button type="button" class="uat-btn' + (c.st === 'gagal' ? ' st-gagal' : '') + '" data-i="' + idx + '" data-st="gagal">❌ Gagal</button>' +
          '<button type="button" class="uat-btn' + (c.st === 'belum' ? ' st-belum' : '') + '" data-i="' + idx + '" data-st="belum">⏳</button>' +
        '</td>' +
        '<td><button type="button" class="uat-btn" data-del="' + idx + '" title="Padam">🗑️</button></td>' +
      '</tr>';
    }).join('');
    $('#uatTable').innerHTML = head + rows;
    save();
  }

  $('#uatTable').addEventListener('click', function(e){
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.del !== undefined) {
      cases.splice(+b.dataset.del, 1);
      render();
      return;
    }
    if (b.dataset.st) {
      cases[+b.dataset.i].st = b.dataset.st;
      render();
    }
  });

  $('#uatForm').addEventListener('submit', function(e){
    e.preventDefault();
    var mod = $('#uMod').value.trim();
    var step = $('#uStep').value.trim();
    var exp = $('#uExp').value.trim();
    if (!mod || !step || !exp) return;
    var nextNo = cases.length + 1;
    var id = 'TC-' + (nextNo < 10 ? '0' + nextNo : nextNo);
    cases.push({id:id, mod:mod, step:step, exp:exp, st:'belum'});
    $('#uMod').value = '';
    $('#uStep').value = '';
    $('#uExp').value = '';
    render();
  });

  $('#uatCopyMd').addEventListener('click', function(){
    var lines = ['| ID | Modul | Langkah Ujian | Jangkaan Hasil | Status |', '|---|---|---|---|---|'];
    cases.forEach(function(c){
      var label = c.st === 'lulus' ? 'Lulus' : (c.st === 'gagal' ? 'Gagal' : 'Belum Diuji');
      lines.push('| ' + c.id + ' | ' + c.mod + ' | ' + c.step + ' | ' + c.exp + ' | ' + label + ' |');
    });
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join('\n')).then(function(){
        $('#uatCopyMd').textContent = '✅ Jadual Markdown Disalin!';
        setTimeout(function(){ $('#uatCopyMd').textContent = '📋 Salin Jadual Markdown (Laporan FYP)'; }, 1800);
      });
    }
  });

  $('#uatReset').addEventListener('click', function(){
    cases = DEFAULTS.map(function(x){ return Object.assign({}, x); });
    render();
  });

  render();

  BL.quiz($('#qz'), [
    ['Apakah tujuan utama UAT (User Acceptance Testing)?', ['Memeriksa kelajuan internet pejabat', 'Memastikan pengguna akhir/klien mengesahkan sistem memenuhi keperluan sebenar sebelum Go-Live', 'Menulis kod CSS', 'Menggantikan pangkalan data'], 1, 'UAT dijalankan oleh pengguna sebenar untuk menandatangani penerimaan sistem.'],
    ['Apakah yang dimaksudkan dengan "Kes Ujian Negatif" (Negative Test Case)?', ['Ujian yang sentiasa gagal', 'Menguji sistem dengan input salah, kosong atau tanpa keizinan untuk memastikan ia menolak dengan selamat', 'Ujian yang tidak perlu dijalankan', 'Ujian hanya pada waktu malam'], 1, 'Kes negatif mendedahkan pepijat keselamatan dan mesej ralat yang kurang jelas.'],
    ['Perkara manakah WAJIB dilakukan sebelum menyerahkan sistem PHP kepada klien di cPanel?', ['Aktifkan display_errors = On', 'Tinggalkan fail phpinfo.php untuk rujukan', 'Matikan display_errors, tukar kata laluan demo dan sertakan fail SQL bersih + README', 'Padam semua fail .htaccess'], 2, 'Membiarkan display_errors atau phpinfo() mendedahkan maklumat sensitif pelayan.'],
    ['Berapakah kecacatan tahap Kritikal (Blocker) yang dibenarkan sebelum sistem dilancarkan (Go-Live)?', ['0 — semua isu kritikal mesti diselesaikan terlebih dahulu', 'Maksimum 5', 'Tidak penting asalkan warna cantik', '10% daripada jumlah kes ujian'], 0, 'Kecacatan kritikal menghalang fungsi teras atau mengancam keselamatan, jadi ia mesti 0.']
  ], 'ujian-uat');
})();
