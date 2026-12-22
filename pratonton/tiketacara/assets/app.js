// Penapis jadual, pengesahan padam, auto-segar paparan awam.
document.addEventListener('input', function (e) {
  var c = e.target.closest('[data-cari]'); if (!c) return;
  var t = c.nextElementSibling && c.nextElementSibling.querySelector('tbody'); if (!t) return;
  var k = c.value.toLowerCase();
  t.querySelectorAll('tr').forEach(function (r) { r.style.display = r.textContent.toLowerCase().indexOf(k) > -1 ? '' : 'none'; });
});
document.addEventListener('submit', function (e) {
  var m = e.target.getAttribute('data-sahkan'); if (m && !confirm(m)) e.preventDefault();
});
document.querySelectorAll('.tb').forEach(function (t) { t.classList.add('resp'); });
var r = document.querySelector('[data-segar]'); if (r) setTimeout(function () { location.reload(); }, (+r.getAttribute('data-segar') || 15) * 1000);
document.querySelectorAll('[data-cetak]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });

// Borang dalam <dialog>: dibuka dari pelayan (?borang=...), dijadikan modal di sini.
var dl = document.querySelector('dialog[data-auto]');
if (dl) { dl.close(); dl.showModal(); dl.addEventListener('cancel', function (e) { e.preventDefault(); location.href = dl.getAttribute('data-tutup'); }); }
var mu = document.querySelector('details.saya'); if (mu) document.addEventListener('click', function (e) { if (!mu.contains(e.target)) mu.open = false; });
