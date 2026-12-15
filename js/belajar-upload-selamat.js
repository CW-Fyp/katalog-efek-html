(function(){
  var $ = function(s){ return document.querySelector(s); };
  var PRESETS = {
    jpg:  {name:'produk-baju.jpg', size:420,  mime:'image/jpeg'},
    php:  {name:'shell.php',       size:4,    mime:'text/x-php'},
    dbl:  {name:'gambar.php.jpg',  size:18,   mime:'text/x-php'},
    big:  {name:'banner-4k.png',   size:5200, mime:'image/png'},
    trav: {name:'../../.htaccess', size:1,    mime:'text/plain'},
    svg:  {name:'logo-xss.svg',    size:12,   mime:'image/svg+xml'}
  };
  var ALLOWED = {'image/jpeg':'jpg', 'image/png':'png', 'image/webp':'webp'};

  function fakeHex(){
    var s = '', chars = '0123456789abcdef';
    for (var i = 0; i < 32; i++) s += chars[(i * 7 + 11) % 16];
    return s;
  }

  function inspect(){
    var name = ($('#upName').value || '').trim();
    var sizeKb = Number($('#upSize').value) || 0;
    var mime = $('#upMime').value;

    var sizeOk = sizeKb > 0 && sizeKb <= 2048;
    var mimeOk = !!ALLOWED[mime];
    var cleanNameWarn = (/(\.\.|\/|\\|\.php)/i).test(name);
    var extOut = ALLOWED[mime] || null;
    var allOk = sizeOk && mimeOk;

    var steps = [
      {
        ok: sizeOk,
        txt: sizeOk
          ? '1. Had Saiz: LULUS (' + sizeKb + ' KB ≤ 2048 KB / 2 MB).'
          : '1. Had Saiz: DITOLAK (' + sizeKb + ' KB melebihi had 2 MB — lindungi ruang cakera & RAM pelayan).'
      },
      {
        ok: mimeOk,
        txt: mimeOk
          ? '2. Semakan finfo_file() (Magic Bytes): LULUS — MIME sebenar "' + mime + '" ada dalam senarai putih.'
          : '2. Semakan finfo_file() (Magic Bytes): DITOLAK — MIME sebenar ialah "' + mime + '"' +
            (mime === 'image/svg+xml' ? ' (SVG boleh mengandungi <script> XSS!)' : ' (bukan imej JPEG/PNG/WebP tulen!).')
      },
      {
        ok: true,
        txt: cleanNameWarn
          ? '3. Nama Fail Asal ("' + name + '"): DIABAIKAN SEPENUHNYA — corak mencurigakan (../ atau .php) tidak akan pernah sampai ke sistem fail.'
          : '3. Nama Fail Asal ("' + name + '"): DIABAIKAN — pelayan sentiasa menjana nama rawak baharu.'
      },
      {
        ok: allOk,
        txt: allOk
          ? '4. Nama Storan Selamat: uploads/' + fakeHex() + '.' + extOut + ' (chmod 0644, dilindungi uploads/.htaccess).'
          : '4. Storan: DIBATALKAN — fail sementara PHP dibuang serta-merta, tidak dipindahkan ke uploads/.'
      }
    ];

    $('#upChecks').innerHTML = steps.map(function(s){
      return '<li class="' + (s.ok ? 'ok' : 'no') + '">' + (s.ok ? '✅ ' : '❌ ') + s.txt + '</li>';
    }).join('');

    var v = $('#upVerdict');
    v.className = 'up-verdict ' + (allOk ? 'ok' : 'no');
    v.textContent = allOk
      ? 'KEPUTUSAN: MUAT NAIK LULUS — Disimpan sebagai uploads/' + fakeHex() + '.' + extOut
      : 'KEPUTUSAN: MUAT NAIK DITOLAK — Pelayan kekal selamat daripada fail berbahaya/tidak sah.';
  }

  $('#upPresets').addEventListener('click', function(e){
    var b = e.target.closest('button[data-p]');
    if (!b) return;
    document.querySelectorAll('#upPresets button').forEach(function(x){ x.classList.toggle('on', x === b); });
    var p = PRESETS[b.dataset.p];
    $('#upName').value = p.name;
    $('#upSize').value = p.size;
    $('#upMime').value = p.mime;
    inspect();
  });

  ['#upName','#upSize','#upMime'].forEach(function(sel){
    $(sel).addEventListener('input', inspect);
    $(sel).addEventListener('change', inspect);
  });

  inspect();

  BL.quiz($('#qz'), [
    ['Mengapa semakan $_FILES["imej"]["type"] sahaja tidak mencukupi untuk memastikan fail ialah gambar sebenar?', ['Ia terlalu lambat', 'Nilai itu datang dari pelayar dan mudah dipalsukan penyerang', 'Ia hanya berfungsi di Windows', 'PHP 8 sudah membuang $_FILES'], 1, 'Gunakan new finfo(FILEINFO_MIME_TYPE) untuk membaca magic bytes sebenar fail di pelayan.'],
    ['Mengapa fail .svg berisiko jika dibenarkan muat naik oleh pengguna awam dan dibuka terus di domain anda?', ['Saiz SVG terlalu besar', 'SVG ialah XML yang boleh mengandungi tag &lt;script&gt; (serangan XSS)', 'Pelayar moden tidak menyokong SVG', 'SVG merosakkan MySQL'], 1, 'Jika pengguna memuat naik SVG berniat jahat dan admin membukanya, skrip boleh mencuri sesi.'],
    ['Apakah tujuan utama meletakkan fail uploads/.htaccess yang mematikan enjin PHP?', ['Meningkatkan kualiti gambar', 'Menghalang pelayan melaksanakan sebarang skrip PHP dalam folder uploads/ sebagai lapisan pertahanan kedua', 'Memadam gambar lama automatik', 'Menyambung ke pangkalan data'], 1, 'Defense in Depth: walaupun fail skrip terlepas, Apache tidak akan menjalankannya.'],
    ['Bagaimanakah nama fail muat naik patut dijana sebelum disimpan ke folder uploads/?', ['Kekalkan nama asal pengguna', 'Guna bin2hex(random_bytes(16)) bersama sambungan daripada peta senarai putih MIME', 'Guna tarikh sahaja (2026.jpg)', 'Guna $_GET["nama"]'], 1, 'Nama rawak mengelakkan tindihan fail, path traversal dan sambungan berganda (.php.jpg).']
  ], 'upload-selamat');
})();
