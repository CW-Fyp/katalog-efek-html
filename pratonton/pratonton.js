/* Dipasang pada setiap halaman pratonton: butang simpan tidak berfungsi di sini kerana tiada pelayan PHP. */
(function () {
  var k = document.currentScript.getAttribute('data-k'), t, jam;
  /* mod English: kamus dijana oleh tools/en_templat.py */
  try { if (localStorage.getItem('lang') === 'en') document.write('<script src="../en/' + k + '.js"><\/script>'); } catch (e) { }
  function kata(m) {
    if (!t) { t = document.createElement('div'); t.setAttribute('role', 'status'); t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#0f172a;color:#fff;padding:12px 18px;border-radius:12px;font:600 14px/1.45 system-ui,sans-serif;box-shadow:0 12px 30px #0006;width:max-content;max-width:min(88vw,460px);text-align:center'; }
    var d = document.querySelector('dialog[open]'); (d || document.body).appendChild(t);
    t.textContent = m; t.hidden = false; clearTimeout(jam); jam = setTimeout(function () { t.hidden = true; }, 3800);
  }
  document.addEventListener('submit', function (e) { e.preventDefault(); e.stopImmediatePropagation(); if (e.target.method !== 'dialog') kata('Ini pratonton. Simpan, cari dan padam berfungsi selepas anda muat turun dan pasang di pelayan PHP.'); }, true);
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-tiada]'); if (a) { e.preventDefault(); kata('Halaman ini tidak disertakan dalam pratonton. Ia ada dalam versi penuh.'); } }, true);
  window.confirm = function () { return false; };
})();
