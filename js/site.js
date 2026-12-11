/* ===== Skrip kongsi: nav, butang salin, service worker ===== */
(function () {
  const pages = [
    ['index.html', 'Utama'], ['efek.html', 'Efek'], ['reka-bentuk.html', 'Reka Bentuk'],
    ['pustaka.html', 'Pustaka'], ['banding.html', '3 Cara'], ['panduan.html', 'Panduan'], ['teknologi.html', 'Teknologi'], ['templat.html', 'Templat'], ['makmal-3d.html', 'Makmal'], ['mula.html', 'Mula'], ['belajar.html', 'Belajar']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html');
  const nav = document.createElement('header');
  nav.className = 'sitenav';
  nav.innerHTML = `<div class="in"><a class="logo" href="index.html"><img src="icons/icon-192.png" alt=""><span>Katalog Web</span></a>
    <nav>${pages.map(([h, t]) => `<a href="${h}"${(h === here || (h === 'mula.html' && /^(belajar-|makmal-kod)/.test(here))) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <a class="gh" href="https://github.com/CW-Fyp/katalog-efek-html" target="_blank" rel="noopener">GitHub ↗</a></div>`;
  document.body.prepend(nav);

  /* Header melekat (sticky): ukur tinggi sebenar supaya bar tapisan melekat di bawahnya
     dan pautan #anchor tidak tersorok di bawah header. */
  const root = document.documentElement;
  const ukur = () => {
    const h = nav.offsetHeight, bar = document.querySelector('.filters, .bar');
    root.style.setProperty('--navh', h + 'px');
    root.style.setProperty('--stick', (h + (bar ? bar.offsetHeight : 0)) + 'px');
  };
  ukur(); addEventListener('resize', ukur, { passive: true }); addEventListener('load', ukur);

  /* Butang salin: <button class="copy" data-copy="teks"> atau dalam <pre class="code"> */
  document.querySelectorAll('pre.code').forEach(p => {
    if (p.querySelector('.copy')) return;
    const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'Salin'; p.appendChild(b);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.copy'); if (!b) return;
    const txt = b.dataset.copy ?? b.closest('pre').innerText.replace(/Salin$|Disalin ✓$/, '').trim();
    const done = () => { const o = b.textContent; b.textContent = 'Disalin ✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = o; b.classList.remove('ok'); }, 1400); };
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(done).catch(() => {
      const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (_) {} t.remove();
    });
  });

  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
})();
