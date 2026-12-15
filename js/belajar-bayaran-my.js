(function(){
  var $ = function(s){ return document.querySelector(s); };

  // 1. Stepper Aliran Bayaran
  var STEPS = [
    {
      d: 'Pelanggan klik "Bayar Sekarang". Pelayan anda mencipta rekod pesanan dengan status "belum_bayar" dan kira jumlah SEBENAR dari pangkalan data (jangan percaya harga dari medan tersembunyi HTML!).',
      c: '// Di pelayan PHP — kira harga dari jadual produk, BUKAN $_POST["harga"]\n$jumlahSen = (int) round($hargaProduk * $kuantiti * 100);\n$pdo->prepare("INSERT INTO pesanan (no_bil, jumlah_sen, status) VALUES (?, ?, \'belum_bayar\')")\n    ->execute([$noBil, $jumlahSen]);'
    },
    {
      d: 'Pelayan PHP memanggil API gerbang bayaran (Create Bill) melalui cURL dengan kunci rahsia API, jumlah dalam sen, return_url dan callback_url (webhook).',
      c: '$ch = curl_init("https://sandbox.gerbang.my/api/bills");\ncurl_setopt_array($ch, [\n  CURLOPT_POST => true,\n  CURLOPT_RETURNTRANSFER => true,\n  CURLOPT_TIMEOUT => 15,\n  CURLOPT_POSTFIELDS => http_build_query([\n    "order_id" => $noBil,\n    "amount_sen" => $jumlahSen,\n    "return_url" => "https://kedai.my/terima-kasih.php",\n    "callback_url" => "https://kedai.my/webhook.php"\n  ])\n]);\n$res = json_decode(curl_exec($ch), true);'
    },
    {
      d: 'Pelayan anda mengarahkan pelayar pelanggan (302 Redirect) ke URL pembayaran rasmi gerbang. Pelanggan memilih bank FPX atau imbas DuitNow QR terus di laman bank.',
      c: '// Simpan bill_code dari gerbang, kemudian alihkan pelanggan\nheader("Location: " . $res["payment_url"]);\nexit;'
    },
    {
      d: 'Selepas bank mengesahkan transaksi, pelayan gerbang menghantar permintaan POST (Webhook) terus ke webhook.php anda bersama tandatangan HMAC-SHA256 — walaupun pelanggan telah menutup pelayar!',
      c: 'POST /webhook.php HTTP/1.1\nX-Signature: 9a4f8b...e21c\nContent-Type: application/json\n\n{"bill_id":"INV-2026-0088","status":"paid","amount_sen":15000}'
    },
    {
      d: 'Halaman terima-kasih.php hanya membaca status terkini daripada pangkalan data anda. Jika webhook belum tiba (1-2 saat lewat), paparkan "Sedang mengesahkan bayaran..." dan muat semula secara lembut.',
      c: '// terima-kasih.php — JANGAN kemas kini DB berdasarkan $_GET["status"]!\n$st = $pdo->prepare("SELECT status, jumlah_sen FROM pesanan WHERE no_bil = ?");\n$st->execute([$noBil]);\n$pesanan = $st->fetch();'
    }
  ];

  function showStep(i){
    document.querySelectorAll('#payFlow .pay-step').forEach(function(b, idx){
      b.classList.toggle('on', idx === i);
    });
    $('#payDesc').textContent = STEPS[i].d;
    $('#payCode').textContent = STEPS[i].c;
  }
  $('#payFlow').addEventListener('click', function(e){
    var b = e.target.closest('.pay-step');
    if (b) showStep(+b.dataset.i);
  });
  showStep(0);

  // 2. Pure-JS SHA-256 + HMAC-SHA256 (synchronous, works offline & on file://)
  function sha256Bytes(bytes){
    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var l = bytes.length;
    var bitLen = l * 8;
    var padded = bytes.slice();
    padded.push(0x80);
    while ((padded.length % 64) !== 56) padded.push(0);
    for (var i = 7; i >= 0; i--) padded.push((i < 4) ? ((bitLen >>> (i * 8)) & 255) : 0);
    var W = new Array(64);
    function rotr(x, n){ return (x >>> n) | (x << (32 - n)); }
    for (var o = 0; o < padded.length; o += 64){
      for (var t = 0; t < 16; t++){
        W[t] = ((padded[o + t*4] << 24) | (padded[o + t*4 + 1] << 16) | (padded[o + t*4 + 2] << 8) | padded[o + t*4 + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++){
        var s0 = rotr(W[t2-15], 7) ^ rotr(W[t2-15], 18) ^ (W[t2-15] >>> 3);
        var s1 = rotr(W[t2-2], 17) ^ rotr(W[t2-2], 19) ^ (W[t2-2] >>> 10);
        W[t2] = (W[t2-16] + s0 + W[t2-7] + s1) >>> 0;
      }
      var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for (var j = 0; j < 64; j++){
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var t1 = (h + S1 + ch + K[j] + W[j]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2v = (S0 + maj) >>> 0;
        h=g; g=f; f=e; e=(d + t1) >>> 0; d=c; c=b; b=a; a=(t1 + t2v) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    var out = [];
    for (var k = 0; k < 8; k++){
      out.push((H[k] >>> 24) & 255, (H[k] >>> 16) & 255, (H[k] >>> 8) & 255, H[k] & 255);
    }
    return out;
  }

  function strBytes(str){
    var enc = unescape(encodeURIComponent(str));
    var arr = [];
    for (var i = 0; i < enc.length; i++) arr.push(enc.charCodeAt(i));
    return arr;
  }

  function hmacSha256Hex(key, msg){
    var k = strBytes(key);
    if (k.length > 64) k = sha256Bytes(k);
    while (k.length < 64) k.push(0);
    var oPad = [], iPad = [];
    for (var i = 0; i < 64; i++){
      oPad.push(k[i] ^ 0x5c);
      iPad.push(k[i] ^ 0x36);
    }
    var inner = sha256Bytes(iPad.concat(strBytes(msg)));
    var full = sha256Bytes(oPad.concat(inner));
    return full.map(function(b){ return ('0' + b.toString(16)).slice(-2); }).join('');
  }

  var tampered = false;
  function updateHmac(){
    var secret = $('#hmSecret').value || '';
    var bill = $('#hmBill').value || '';
    var status = $('#hmStatus').value || 'paid';
    var amt = $('#hmAmt').value || '0';
    var origPayload = JSON.stringify({bill_id: bill, status: status, amount_sen: Number(amt) || 0});
    var sentSig = hmacSha256Hex(secret, origPayload);
    var receivedPayload = origPayload;
    if (tampered) {
      receivedPayload = JSON.stringify({bill_id: bill, status: 'paid', amount_sen: 100});
    }
    var serverExpected = hmacSha256Hex(secret, receivedPayload);
    var match = (sentSig === serverExpected);

    $('#hmReset').classList.toggle('on', !tampered);
    $('#hmTamper').classList.toggle('on', tampered);

    $('#hmLog').textContent =
      'Muatan diterima webhook.php : ' + receivedPayload + '\n' +
      'Header X-Signature dihantar : ' + sentSig + '\n' +
      'Tandatangan dikira pelayan  : ' + serverExpected;

    var res = $('#hmRes');
    res.className = 'hm-res ' + (match ? 'hm-ok' : 'hm-bad');
    res.textContent = match
      ? '✅ hash_equals() = TRUE — Webhook disahkan tulen daripada gerbang bayaran. Status pesanan selamat dikemas kini.'
      : '❌ hash_equals() = FALSE (HTTP 401) — Muatan telah diubah (contoh: harga ditukar kepada RM1.00 / 100 sen) tetapi tandatangan tidak sepadan! Permintaan ditolak.';
  }

  ['#hmSecret','#hmBill','#hmStatus','#hmAmt'].forEach(function(sel){
    $(sel).addEventListener('input', function(){ tampered = false; updateHmac(); });
  });
  $('#hmReset').addEventListener('click', function(){ tampered = false; updateHmac(); });
  $('#hmTamper').addEventListener('click', function(){ tampered = true; updateHmac(); });
  updateHmac();

  BL.quiz($('#qz'), [
    ['Mengapa tidak selamat menandakan pesanan sebagai "dibayar" berdasarkan parameter URL terima-kasih.php?status=paid?', ['URL itu terlalu panjang', 'Sesiapa sahaja boleh menaip atau mengubah URL tersebut dalam pelayar tanpa membayar', 'PHP tidak boleh membaca $_GET', 'Bank tidak menyokong HTTPS'], 1, 'Pelayar pengguna tidak boleh dipercayai; pengesahan bayaran mesti datang dari Webhook pelayan-ke-pelayan.'],
    ['Apakah fungsi PHP yang betul untuk membandingkan tandatangan HMAC bagi mengelakkan serangan masa (timing attack)?', ['==', 'strcmp()', 'hash_equals()', 'md5()'], 2, 'hash_equals() membandingkan dua rentetan dalam masa malar (constant-time).'],
    ['Apakah maksud idempotensi dalam penerima webhook.php?', ['Memproses webhook sama berulang kali tanpa mencipta kesan berganda (seperti tolak stok 2 kali)', 'Menolak semua permintaan POST', 'Menghantar e-mel setiap minit', 'Menghapuskan kunci rahsia'], 0, 'Gerbang bayaran boleh menghantar semula webhook yang sama jika rangkaian perlahan; semak status sebelum kemas kini.'],
    ['Di manakah jumlah harga pesanan patut dikira sebelum memanggil API Create Bill?', ['Di JavaScript pelayar', 'Di medan hidden <input>', 'Di pelayan PHP berdasarkan harga dalam pangkalan data', 'Di dalam cookie pelayar'], 2, 'Semua nilai dari pelayar boleh diubah dengan DevTools; kira harga di pelayan sahaja.']
  ], 'bayaran-my');
})();
