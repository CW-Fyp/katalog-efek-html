(function(){
  var PRESETS = {
    produk: "CREATE TABLE produk (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nama VARCHAR(120) NOT NULL,\n  kategori VARCHAR(60) NOT NULL,\n  harga DECIMAL(8,2) NOT NULL,\n  stok INT NOT NULL DEFAULT 0,\n  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);",
    tempahan: "CREATE TABLE tempahan (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nama_pelanggan VARCHAR(120) NOT NULL,\n  telefon VARCHAR(20) NOT NULL,\n  tarikh DATE NOT NULL,\n  catatan TEXT,\n  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);",
    pesakit: "CREATE TABLE pesakit (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  no_kp VARCHAR(24) NOT NULL,\n  nama VARCHAR(120) NOT NULL,\n  telefon VARCHAR(24),\n  alahan VARCHAR(255)\n);"
  };

  var $ = function(s){ return document.querySelector(s); };
  var tab = 'list', generated = { list:'', form:'' };

  function parseSql(sql){
    var tm = sql.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?`?(\w+)`?\s*\(([\s\S]*)\)/i);
    if (!tm) return null;
    var table = tm[1];
    var cols = [];
    tm[2].split(/\r?\n/).forEach(function(raw){
      var line = raw.trim().replace(/,$/, '');
      if (!line || /^(PRIMARY|FOREIGN|UNIQUE|KEY|INDEX|CONSTRAINT|--)/i.test(line)) return;
      var m = line.match(/^`?(\w+)`?\s+([A-Z]+(?:\([^)]*\))?)/i);
      if (!m) return;
      var name = m[1], type = m[2].toUpperCase();
      if (/AUTO_INCREMENT/i.test(line) || /^(dicipta|dikemas_kini|created_at|updated_at)$/i.test(name)) return;
      cols.push({ name: name, type: type, req: /NOT\s+NULL/i.test(line) });
    });
    return cols.length ? { table: table, cols: cols } : null;
  }

  function buildCode(schema){
    var t = schema.table, cols = schema.cols;
    var names = cols.map(function(c){ return c.name; });
    var ths = cols.map(function(c){ return '<th>' + c.name + '</th>'; }).join('');
    var tds = cols.map(function(c){ return '<td><?= e((string)$r[\'' + c.name + '\']) ?></td>'; }).join('');

    var listPhp = [
      '<?php',
      'declare(strict_types=1);',
      "require_once __DIR__ . '/includes/auth.php';",
      "require_once __DIR__ . '/includes/helpers.php';",
      "require_once __DIR__ . '/includes/csrf.php';",
      "require_once __DIR__ . '/config/database.php';",
      '',
      'require_login();',
      '',
      "if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['aksi'] ?? '') === 'padam') {",
      "    csrf_verify($_POST['csrf'] ?? null);",
      "    $st = $pdo->prepare('DELETE FROM " + t + " WHERE id = ?');",
      "    $st->execute([(int)($_POST['id'] ?? 0)]);",
      "    flash('Rekod dipadam.');",
      "    redirect('senarai-" + t + ".php');",
      '}',
      '',
      "$rows = $pdo->query('SELECT id, " + names.join(', ') + " FROM " + t + " ORDER BY id DESC LIMIT 100')->fetchAll();",
      "$pageTitle = 'Senarai " + t + "';",
      "require __DIR__ . '/includes/header.php';",
      '?>',
      '<h1>Senarai ' + t + '</h1>',
      '<p><a class="btn p" href="borang-' + t + '.php">+ Tambah Baharu</a></p>',
      '<div class="tw"><table>',
      '  <thead><tr><th>ID</th>' + ths + '<th>Tindakan</th></tr></thead>',
      '  <tbody>',
      '  <?php foreach ($rows as $r): ?>',
      '    <tr>',
      '      <td>#<?= (int)$r[\'id\'] ?></td>' + tds,
      '      <td>',
      '        <form method="post" onsubmit="return confirm(\'Padam rekod ini?\')">',
      '          <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">',
      '          <input type="hidden" name="aksi" value="padam">',
      '          <input type="hidden" name="id" value="<?= (int)$r[\'id\'] ?>">',
      '          <button type="submit" class="btn bad sm">Padam</button>',
      '        </form>',
      '      </td>',
      '    </tr>',
      '  <?php endforeach; ?>',
      '  </tbody>',
      '</table></div>',
      "<?php require __DIR__ . '/includes/footer.php'; ?>"
    ].join('\n');

    var assigns = cols.map(function(c){ return "    $" + c.name + " = trim((string)($_POST['" + c.name + "'] ?? ''));"; }).join('\n');
    var placeholders = cols.map(function(){ return '?'; }).join(', ');
    var vars = cols.map(function(c){ return '$' + c.name; }).join(', ');
    var inputs = cols.map(function(c){
      var tp = /INT|DECIMAL|FLOAT|DOUBLE/.test(c.type) ? 'number' : /DATE/.test(c.type) ? 'date' : 'text';
      var req = c.req ? ' required' : '';
      if (/TEXT/.test(c.type)) return '  <label>' + c.name + '<textarea name="' + c.name + '" rows="3"' + req + '></textarea></label>';
      return '  <label>' + c.name + '<input type="' + tp + '" name="' + c.name + '"' + req + '></label>';
    }).join('\n');

    var formPhp = [
      '<?php',
      'declare(strict_types=1);',
      "require_once __DIR__ . '/includes/auth.php';",
      "require_once __DIR__ . '/includes/helpers.php';",
      "require_once __DIR__ . '/includes/csrf.php';",
      "require_once __DIR__ . '/config/database.php';",
      '',
      'require_login();',
      '',
      "if ($_SERVER['REQUEST_METHOD'] === 'POST') {",
      "    csrf_verify($_POST['csrf'] ?? null);",
      assigns,
      "    $st = $pdo->prepare('INSERT INTO " + t + " (" + names.join(', ') + ") VALUES (" + placeholders + ")');",
      '    $st->execute([' + vars + ']);',
      "    flash('Rekod " + t + " berjaya disimpan.');",
      "    redirect('senarai-" + t + ".php');",
      '}',
      '',
      "$pageTitle = 'Tambah " + t + "';",
      "require __DIR__ . '/includes/header.php';",
      '?>',
      '<h1>Tambah Rekod ' + t + '</h1>',
      '<form method="post" class="fg">',
      '  <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">',
      inputs,
      '  <button type="submit" class="btn p">Simpan</button>',
      '</form>',
      "<?php require __DIR__ . '/includes/footer.php'; ?>"
    ].join('\n');

    return { list: listPhp, form: formPhp };
  }

  function run(){
    var sc = parseSql($('#sqlIn').value);
    if (!sc) {
      $('#parseInfo').textContent = 'Format CREATE TABLE tidak dikesan.';
      return;
    }
    generated = buildCode(sc);
    $('#parseInfo').textContent = 'Jadual `' + sc.table + '` · ' + sc.cols.length + ' medan dikesan';
    $('#phpOut').textContent = generated[tab];
  }

  $('#cgPresets').addEventListener('click', function(e){
    var b = e.target.closest('[data-p]'); if (!b) return;
    $('#sqlIn').value = PRESETS[b.dataset.p]; run();
  });
  $('#outTabs').addEventListener('click', function(e){
    var b = e.target.closest('[data-o]'); if (!b) return;
    tab = b.dataset.o;
    document.querySelectorAll('#outTabs .cg-btn').forEach(function(x){ x.classList.toggle('p', x === b); });
    $('#phpOut').textContent = generated[tab];
  });
  $('#genBtn').addEventListener('click', run);
  $('#copyOut').addEventListener('click', function(){
    var btn = this;
    navigator.clipboard && navigator.clipboard.writeText(generated[tab]).then(function(){
      btn.textContent = '✓ Disalin';
      setTimeout(function(){ btn.textContent = '📋 Salin Kod PHP'; }, 1400);
    });
  });

  $('#sqlIn').value = PRESETS.produk;
  run();
})();
