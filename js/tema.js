/* Mod cerah / gelap. Dimuat dalam <head> (sebelum halaman dilukis) supaya tiada kelipan warna. Pilihan disimpan; jika tiada, ikut tetapan peranti. */
(function () {
  var H = document.documentElement, Q = matchMedia('(prefers-color-scheme: dark)');
  var simpan = function () { try { return localStorage.getItem('tema'); } catch (e) { return null; } };
  var pakai = function () {
    var g = (simpan() || (Q.matches ? 'gelap' : 'cerah')) === 'gelap', m = document.querySelector('meta[name="theme-color"]');
    H.classList.toggle('gelap', g); if (m) m.content = g ? '#101a12' : '#f3f8ee';
    document.querySelectorAll('.temabtn').forEach(function (b) { b.setAttribute('aria-pressed', g); });
    return g;
  };
  window.TEMA = { gelap: function () { return H.classList.contains('gelap'); }, tukar: function () { try { localStorage.setItem('tema', H.classList.contains('gelap') ? 'cerah' : 'gelap'); } catch (e) { } pakai(); dispatchEvent(new Event('tema')); }, pakai: pakai };
  pakai(); document.addEventListener('DOMContentLoaded', pakai);
  if (Q.addEventListener) Q.addEventListener('change', pakai);
  addEventListener('storage', function (e) { if (e.key === 'tema') pakai(); });
})();
