(function(){
  var $ = function(s){ return document.querySelector(s); };

  var ROLES = ['admin','staf','pelanggan','tetamu'];
  var ROLE_LABEL = {admin:'Admin', staf:'Staf', pelanggan:'Pelanggan', tetamu:'Tetamu'};
  var ACTIONS = [
    {id:'view_cat', label:'Lihat Katalog Awam', perms:{admin:'allow',staf:'allow',pelanggan:'allow',tetamu:'allow'},
      note:'Halaman awam tidak memerlukan log masuk.',
      code:'// Laluan awam — tiada sekatan peranan diperlukan\n$produk = $pdo->query("SELECT id, nama, harga FROM produk WHERE aktif = 1")->fetchAll();'},
    {id:'book_create', label:'Buat Tempahan', perms:{admin:'allow',staf:'allow',pelanggan:'allow',tetamu:'deny401'},
      note:'Pengguna mesti log masuk supaya tempahan terikat pada pengguna_id yang sah.',
      code:'$u = require_login(); // 401/Redirect ke login.php jika belum log masuk\n$pdo->prepare("INSERT INTO tempahan (pengguna_id, tarikh) VALUES (?, ?)")->execute([$u["id"], $tarikh]);'},
    {id:'book_own', label:'Edit Tempahan Sendiri', perms:{admin:'allow',staf:'allow',pelanggan:'own',tetamu:'deny401'},
      note:'Pelanggan hanya dibenarkan mengubah rekod miliknya sendiri (pencegahan IDOR).',
      code:'$u = require_login();\n// Jika bukan admin/staf, WAJIB tapis pengguna_id = $u["id"]\nif ($u["peranan"] === "pelanggan") {\n  $st = $pdo->prepare("UPDATE tempahan SET nota = ? WHERE id = ? AND pengguna_id = ?");\n  $st->execute([$nota, $id, $u["id"]]);\n}'},
    {id:'book_approve', label:'Luluskan Semua Tempahan', perms:{admin:'allow',staf:'allow',pelanggan:'deny403',tetamu:'deny401'},
      note:'Hanya kakitangan operasi (Staf) dan Admin dibenarkan mengubah status tempahan pelanggan lain.',
      code:'$u = require_role(["admin", "staf"]); // Pulangkan 403 Forbidden jika pelanggan cuba akses\n$pdo->prepare("UPDATE tempahan SET status = \'disahkan\', disahkan_oleh = ? WHERE id = ?")->execute([$u["id"], $id]);'},
    {id:'report_fin', label:'Eksport Laporan Kewangan', perms:{admin:'allow',staf:'deny403',pelanggan:'deny403',tetamu:'deny401'},
      note:'Data jualan & keuntungan penuh terhad kepada Admin sahaja (Prinsip Keistimewaan Minimum).',
      code:'$u = require_role(["admin"]);\nheader("Content-Type: text/csv; charset=UTF-8");\n// Eksport rekod jualan'},
    {id:'user_manage', label:'Urus Akaun & Tukar Peranan', perms:{admin:'allow',staf:'deny403',pelanggan:'deny403',tetamu:'deny401'},
      note:'Pengurusan peranan hanya untuk Admin dan mesti direkodkan dalam audit_log.',
      code:'$u = require_role(["admin"]);\ncsrf_verify($_POST["csrf"] ?? null);\n// Elak admin memadam atau menurunkan peranan dirinya sendiri secara tidak sengaja'}
  ];

  var curRole = 'admin';
  var curAct = 'view_cat';

  function badgeOf(st){
    if (st === 'allow') return '✅ Benar';
    if (st === 'own') return '🟡 Sendiri Sahaja';
    if (st === 'deny401') return '🔒 401 Login';
    return '⛔ 403 Sekat';
  }

  function renderActs(){
    $('#rbActs').innerHTML = ACTIONS.map(function(a){
      return '<button type="button" class="' + (a.id === curAct ? 'on' : '') + '" data-a="' + a.id + '">' + a.label + '</button>';
    }).join('');
  }

  function renderTable(){
    var head = '<tr><th>Tindakan</th>' + ROLES.map(function(r){ return '<th>' + ROLE_LABEL[r] + '</th>'; }).join('') + '</tr>';
    var rows = ACTIONS.map(function(a){
      return '<tr><td><b>' + a.label + '</b></td>' + ROLES.map(function(r){
        var sel = (r === curRole && a.id === curAct) ? ' act-now' : '';
        return '<td class="rb-cell' + sel + '" data-r="' + r + '" data-a="' + a.id + '">' + badgeOf(a.perms[r]) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    $('#rbTable').innerHTML = head + rows;
  }

  function updateRbac(){
    document.querySelectorAll('#rbRoles button').forEach(function(b){
      b.classList.toggle('on', b.dataset.r === curRole);
    });
    renderActs();
    renderTable();
    var act = ACTIONS.filter(function(x){ return x.id === curAct; })[0];
    var st = act.perms[curRole];
    var box = $('#rbResult');
    if (st === 'allow') {
      box.className = 'rb-box rb-allow';
      box.innerHTML = '<b>HTTP 200 OK — DIBENARKAN</b> (' + ROLE_LABEL[curRole] + ' → ' + act.label + ')<br>' + act.note;
    } else if (st === 'own') {
      box.className = 'rb-box rb-warn';
      box.innerHTML = '<b>HTTP 200 OK — TERHAD KEPADA REKOD SENDIRI</b> (' + ROLE_LABEL[curRole] + ' → ' + act.label + ')<br>' + act.note;
    } else if (st === 'deny401') {
      box.className = 'rb-box rb-deny';
      box.innerHTML = '<b>HTTP 401 Unauthorized / Redirect ke login.php</b> — Pengguna belum log masuk.<br>' + act.note;
    } else {
      box.className = 'rb-box rb-deny';
      box.innerHTML = '<b>HTTP 403 Forbidden — DITOLAK</b> (' + ROLE_LABEL[curRole] + ' tidak mempunyai keizinan untuk "' + act.label + '").<br>' + act.note;
    }
    $('#rbCode').textContent = act.code;
  }

  $('#rbRoles').addEventListener('click', function(e){
    var b = e.target.closest('button[data-r]');
    if (b){ curRole = b.dataset.r; updateRbac(); }
  });
  $('#rbActs').addEventListener('click', function(e){
    var b = e.target.closest('button[data-a]');
    if (b){ curAct = b.dataset.a; updateRbac(); }
  });
  $('#rbTable').addEventListener('click', function(e){
    var td = e.target.closest('td[data-r]');
    if (td){ curRole = td.dataset.r; curAct = td.dataset.a; updateRbac(); }
  });
  updateRbac();

  // Aliran Lupa Kata Laluan
  var RST = [
    {d:'Pengguna memasukkan e-mel. Pelayan SENTIASA memaparkan mesej generik ("Jika e-mel wujud, pautan telah dihantar") supaya penyerang tidak dapat meneka senarai e-mel berdaftar.',
     c:'// Jangan dedahkan sama ada e-mel wujud dalam DB\nflash("Jika e-mel berdaftar, pautan tetapan semula telah dihantar.");'},
    {d:'Jika e-mel wujud, pelayan menjana token rawak 32 bait (kriptografi selamat) dan hanya menyimpan HASH SHA-256 token tersebut bersama masa tamat tempoh 30 minit.',
     c:'$tokenMentah = bin2hex(random_bytes(32));\n$tokenHash   = hash("sha256", $tokenMentah);\n$tamat       = date("Y-m-d H:i:s", time() + 1800);\n$pdo->prepare("INSERT INTO reset_token (pengguna_id, token_hash, expires_at) VALUES (?, ?, ?)")\n    ->execute([$u["id"], $tokenHash, $tamat]);'},
    {d:'Hantar pautan dengan $tokenMentah melalui e-mel (HTTPS sahaja). Jika pangkalan data bocor sekalipun, penyerang tidak boleh guna $tokenHash untuk merampas akaun.',
     c:'$pautan = "https://sistem.my/reset.php?token=" . urlencode($tokenMentah);\n// Hantar $pautan melalui SMTP / PHPMailer'},
    {d:'Apabila pengguna klik pautan, hash semula $_GET["token"], semak dalam jadual reset_token di mana expires_at > NOW() dan used_at IS NULL, lalu simpan kata laluan baharu dengan password_hash().',
     c:'$hash = hash("sha256", $_POST["token"] ?? "");\n// Sahkan token belum tamat & belum digunakan, kemudian:\n$pwHash = password_hash($pwBaharu, PASSWORD_DEFAULT);\n// Tandakan token sebagai used_at = NOW() (satu kali guna sahaja!)'},
    {d:'Jana semula ID sesi (session_regenerate_id) dan tamatkan token/sesi aktif lain supaya peranti lama tidak lagi boleh mengakses akaun.',
     c:'session_regenerate_id(true);\n// Hantar notis e-mel: "Kata laluan akaun anda baru sahaja ditukar."'}
  ];

  function showRst(i){
    document.querySelectorAll('#rstFlow .rst-st').forEach(function(b, idx){ b.classList.toggle('on', idx === i); });
    $('#rstDesc').textContent = RST[i].d;
    $('#rstCode').textContent = RST[i].c;
  }
  $('#rstFlow').addEventListener('click', function(e){
    var b = e.target.closest('.rst-st');
    if (b) showRst(+b.dataset.i);
  });
  showRst(0);

  BL.quiz($('#qz'), [
    ['Apakah perbezaan antara kod status HTTP 401 dan HTTP 403?', ['401 bermaksud belum log masuk (Unauthorized); 403 bermaksud sudah log masuk tetapi tiada kebenaran (Forbidden)', '401 bermaksud halaman tiada; 403 bermaksud pelayan rosak', 'Kedua-duanya sama sahaja', '403 hanya untuk fail imej'], 0, '401 = siapa anda (autentikasi); 403 = anda tidak dibenarkan (autorisasi/RBAC).'],
    ['Apakah serangan IDOR (Insecure Direct Object Reference)?', ['Kata laluan terlalu pendek', 'Pengguna menukar nombor ID pada URL/borang untuk mengakses rekod milik pengguna lain kerana pelayan tidak menyemak pemilikan', 'CSS tidak dimuatkan', 'Pangkalan data penuh'], 1, 'Sentiasa semak AND pengguna_id = $u["id"] untuk rekod milik pengguna biasa.'],
    ['Mengapa token lupa kata laluan patut disimpan dalam bentuk hash (SHA-256) di pangkalan data?', ['Supaya e-mel jadi lebih laju', 'Supaya jika pangkalan data bocor, penyerang tidak dapat terus menggunakan token tersebut', 'Kerana MySQL tidak terima huruf rawak', 'Untuk menjimatkan bateri telefon'], 1, 'Menyimpan hash token sama prinsipnya seperti hash kata laluan — pangkalan data tidak menyimpan kunci mentah.'],
    ['Apakah mekanisme autentikasi paling praktikal dan selamat untuk sistem PHP biasa di cPanel?', ['Simpan user_id dalam localStorage', 'Sesi PHP di pelayan dengan cookie HttpOnly + SameSite=Lax', 'Hantar kata laluan pada setiap URL', 'Guna cookie biasa yang boleh dibaca JavaScript'], 1, 'Cookie HttpOnly tidak boleh dicuri melalui skrip XSS dan sesi pelayan boleh dibatalkan bila-bila masa.']
  ], 'auth-rbac');
})();
