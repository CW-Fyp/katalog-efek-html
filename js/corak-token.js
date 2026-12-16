/* Studio token reka bentuk: laras pemboleh ubah CSS dan lihat serta-merta. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var box = $('#tk'); if (!box) return;
  var V = { p: '#0f766e', r: 12, sp: 16, fs: 16, sh: 14, ff: 'system-ui, sans-serif' };
  box.innerHTML =
    '<div class="tkc"><label>Warna utama <input type="color" id="tp" value="#0f766e"></label>' +
    '<label>Sudut (radius) <output id="tro">12</output>px <input type="range" id="tr" min="0" max="28" value="12"></label>' +
    '<label>Jarak asas <output id="tso">16</output>px <input type="range" id="ts" min="8" max="32" value="16"></label>' +
    '<label>Saiz tulisan <output id="tfo">16</output>px <input type="range" id="tf" min="13" max="20" value="16"></label>' +
    '<label>Bayang <output id="tho">14</output>px <input type="range" id="th" min="0" max="40" value="14"></label>' +
    '<label>Font <select id="tt"><option value="system-ui, sans-serif">Sistem</option><option value="Georgia, serif">Serif</option><option value="ui-monospace, Menlo, monospace">Mono</option></select></label></div>' +
    '<div class="tkp" id="tpv"><div class="tkk"><h3>Kad contoh</h3><p>Ubah token di sebelah untuk lihat perubahan pada semua komponen.</p><div class="tkr"><button class="b">Utama</button><button class="b o">Garisan</button><span class="tkg">Lencana</span></div><input placeholder="Medan input"></div></div>' +
    '<pre class="kcode" id="tcode" tabindex="0"></pre><button class="chip on" id="tcp">Salin token CSS</button>';
  function hexLum(h) { var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function css() { var on = hexLum(V.p) > .4 ? '#1c1b1f' : '#ffffff'; return ':root {\n  --warna-utama: ' + V.p + ';\n  --warna-atas-utama: ' + on + ';\n  --sudut: ' + V.r + 'px;\n  --jarak: ' + V.sp + 'px;\n  --tulisan: ' + V.fs + 'px;\n  --bayang: 0 ' + Math.round(V.sh / 2) + 'px ' + V.sh + 'px #0003;\n  --font: ' + V.ff + ';\n}'; }
  function apply() {
    var c = css(), p = $('#tpv'); p.style.cssText = c.replace(/:root \{|\}/g, '').replace(/\n/g, '').replace(/--/g, '--');
    $('#tcode').textContent = c;
  }
  [['tp', 'p', 0], ['tr', 'r', 1], ['ts', 'sp', 1], ['tf', 'fs', 1], ['th', 'sh', 1], ['tt', 'ff', 0]].forEach(function (a) {
    var el = $('#' + a[0]); el.oninput = function () { V[a[1]] = a[2] ? +el.value : el.value; var o = $('#' + a[0] + 'o'); if (!o && a[0] !== 'tp' && a[0] !== 'tt') o = $('#t' + a[0][1] + 'o'); if (o) o.textContent = el.value; apply(); };
  });
  $('#tcp').onclick = function () { var b = this, o = b.textContent; try { navigator.clipboard.writeText($('#tcode').textContent).then(function () { b.textContent = 'Disalin ✓'; setTimeout(function () { b.textContent = o; }, 1400); }); } catch (e) { } };
  apply();
})();
