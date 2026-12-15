(function(){
  var $ = function(s){ return document.querySelector(s); };
  var HARI = ['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];

  function pad2(n){ return (n < 10 ? '0' : '') + n; }

  function describeCron(m, h, d, mo, w){
    var parts = [];
    if (m === '*' && h === '*' && d === '*' && mo === '*' && w === '*') {
      return 'Dijalankan setiap minit (hati-hati beban CPU cPanel!).';
    }
    if (/^\*\/(\d+)$/.test(m) && h === '*') {
      parts.push('Setiap ' + RegExp.$1 + ' minit');
    } else if (/^\d+$/.test(m) && h === '*') {
      parts.push('Setiap jam pada minit ke-' + m);
    } else if (/^\d+$/.test(m) && /^\d+$/.test(h)) {
      parts.push('Pada jam ' + pad2(+h) + ':' + pad2(+m));
    } else if (/^\d+$/.test(m) && /^\*\/(\d+)$/.test(h)) {
      parts.push('Setiap ' + RegExp.$1 + ' jam pada minit ke-' + m);
    } else {
      parts.push('Minit [' + m + '], Jam [' + h + ']');
    }

    if (d !== '*') {
      parts.push('pada tarikh ' + d + ' haribulan');
    }
    if (mo !== '*') {
      parts.push('dalam bulan ' + mo);
    }
    if (w !== '*') {
      if (w === '1-5') parts.push('setiap Isnin hingga Jumaat');
      else if (/^[0-6]$/.test(w)) parts.push('setiap hari ' + HARI[+w]);
      else parts.push('pada hari minggu [' + w + ']');
    } else if (d === '*' && mo === '*' && !/^\*\/(\d+)$/.test(m) && h !== '*') {
      parts.push('setiap hari');
    }
    return parts.join(', ') + '.';
  }

  function update(){
    var m = ($('#crM').value || '*').trim();
    var h = ($('#crH').value || '*').trim();
    var d = ($('#crD').value || '*').trim();
    var mo = ($('#crMo').value || '*').trim();
    var w = ($('#crW').value || '*').trim();
    var user = ($('#crUser').value || 'syarikat').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    var script = ($('#crScript').value || 'cron/peringatan.php').trim().replace(/^\/+/, '');
    var expr = [m, h, d, mo, w].join(' ');

    $('#crExpr').textContent = expr;
    $('#crBm').textContent = '🕒 Maksud: ' + describeCron(m, h, d, mo, w);
    $('#crCmd').textContent =
      '# Ekspresi Cron: ' + expr + '\n' +
      '/usr/local/bin/php /home/' + user + '/' + script + ' >> /home/' + user + '/logs/cron.log 2>&1';
  }

  $('#crPresets').addEventListener('click', function(e){
    var b = e.target.closest('button[data-e]');
    if (!b) return;
    document.querySelectorAll('#crPresets button').forEach(function(x){ x.classList.toggle('on', x === b); });
    var f = b.dataset.e.split(' ');
    $('#crM').value = f[0];
    $('#crH').value = f[1];
    $('#crD').value = f[2];
    $('#crMo').value = f[3];
    $('#crW').value = f[4];
    update();
  });

  ['#crM','#crH','#crD','#crMo','#crW','#crUser','#crScript'].forEach(function(sel){
    $(sel).addEventListener('input', update);
  });

  $('#crCopy').addEventListener('click', function(){
    var txt = $('#crCmd').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function(){
        $('#crCopy').textContent = '✅ Arahan Disalin!';
        setTimeout(function(){ $('#crCopy').textContent = '📋 Salin Arahan cPanel'; }, 1600);
      });
    }
  });

  update();

  BL.quiz($('#qz'), [
    ['Apakah maksud ekspresi Cron "0 2 * * *"?', ['Setiap 2 minit', 'Setiap hari pada jam 2:00 pagi', 'Setiap 2 haribulan', 'Setiap bulan Februari'], 1, 'Medan 1 = minit 0, medan 2 = jam 2, dan * * * bermaksud setiap hari sepanjang tahun.'],
    ['Mengapa skrip PHP Cron lebih selamat diletakkan di luar public_html/ atau menyemak PHP_SAPI === "cli"?', ['Supaya skrip jadi lebih pendek', 'Supaya orang luar tidak boleh mencetuskan kerja latar belakang hanya dengan membuka URL dalam pelayar', 'Kerana cPanel melarang PHP dalam public_html', 'Supaya CSS tidak bertembung'], 1, 'Skrip penyelenggaraan seperti hantar e-mel pukal atau backup tidak patut boleh dicetuskan pelawat awam.'],
    ['Apakah kelebihan menyimpan kelayakan mysqldump dalam fail ~/.my.cnf (chmod 600) berbanding menulis -pKataLaluan terus dalam arahan Cron?', ['Kata laluan tidak terdedah dalam senarai proses pelayan atau e-mel log Cron', 'Backup menjadi 10 kali lebih kecil', 'MySQL tidak menyokong flag -p', 'Ia memadam jadual lama'], 0, 'Meletakkan kata laluan terus pada baris perintah boleh kelihatan dalam log atau senarai proses sistem.'],
    ['Mengapa tetapan display_errors patut dimatikan (Off) di pelayan produksi walaupun log_errors dihidupkan (On)?', ['Supaya pelayan tidak mencatat sebarang ralat', 'Supaya pengguna/penyerang tidak melihat laluan fail dalaman dan maklumat sensitif pelayan, sementara pembangun tetap dapat menyemak error_log', 'Untuk mempercepatkan HTML', 'Kerana PHP 8.2 membuang error_log'], 1, 'Log ralat kekal direkod di pelayan untuk nyahpepijat tanpa mendedahkan struktur dalaman kepada pelawat.']
  ], 'cron-backup');
})();
