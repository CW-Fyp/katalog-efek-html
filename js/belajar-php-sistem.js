(function(){
  var $ = function(s){ return document.querySelector(s); };
  var STEPS = [
    {d:'Pengguna mengisi borang HTML dan menekan Hantar. Medan tersembunyi token CSRF dihantar bersama melalui kaedah POST.', c:'<form method="post" action="rekod.php">\n  <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">\n  <input name="tajuk" required>\n  <button type="submit">Simpan</button>\n</form>'},
    {d:'Pelayan menyemak sesi log masuk, mengesahkan token CSRF dengan hash_equals(), dan membersihkan input.', c:'$u = require_login();\ncsrf_verify($_POST["csrf"] ?? null);\n$tajuk = trim($_POST["tajuk"] ?? "");'},
    {d:'PHP menyediakan templat SQL terlebih dahulu, kemudian mengikat nilai pengguna secara berasingan supaya suntikan SQL mustahil.', c:'$st = $pdo->prepare("INSERT INTO rekod (pengguna_id, tajuk) VALUES (?, ?)");\n$st->execute([$u["id"], $tajuk]);'},
    {d:'MySQL menyimpan rekod baharu, menyemak kekangan kunci asing (FOREIGN KEY) dan mencipta ID automatik.', c:'-- Rekod disimpan dengan charset utf8mb4\n-- Kunci asing memastikan setiap rekod dimiliki pengguna sah.'},
    {d:'Pelayan membalas 302 Redirect (corak PRG) supaya Refresh (F5) tidak menghantar semula borang yang sama.', c:'flash("Rekod berjaya disimpan.");\nheader("Location: rekod.php");\nexit;'}
  ];
  function show(i){
    document.querySelectorAll('.pf-step').forEach(function(b, idx){ b.classList.toggle('on', idx === i); });
    $('#pfDesc').textContent = STEPS[i].d;
    $('#pfCode').textContent = STEPS[i].c;
  }
  $('#pfFlow').addEventListener('click', function(e){
    var b = e.target.closest('.pf-step'); if (b) show(+b.dataset.i);
  });
  show(0);

  BL.quiz($('#qz'), [
    ['Fungsi PHP manakah yang betul untuk menyimpan kata laluan dalam pangkalan data?', ['md5($pw)', 'password_hash($pw, PASSWORD_DEFAULT)', 'base64_encode($pw)', 'Simpan teks biasa'], 1, 'password_hash() menggunakan algoritma moden dengan salt automatik.'],
    ['Apakah tujuan corak PRG (Post-Redirect-Get) selepas INSERT berjaya?', ['Mempercepatkan CSS', 'Mengelakkan data dihantar dua kali jika pengguna tekan Refresh', 'Menukar MySQL kepada SQLite', 'Menghapuskan keperluan sesi'], 1, 'Redirect selepas POST menjadikan halaman terakhir ialah GET biasa.'],
    ['Mengapa ralat "Headers already sent" berlaku dalam PHP?', ['Kata laluan DB salah', 'Ada output HTML/ruang kosong sebelum session_start() atau header()', 'Fail CSS terlalu besar', 'MySQL tidak dipasang'], 1, 'Header HTTP mesti dihantar sebelum sebarang teks keluar ke pelayar.']
  ], 'php-sistem');
})();
