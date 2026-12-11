/* ===== Skrip kongsi: nav, butang salin, service worker ===== */
(function () {
  const pages = [
    ['mula.html', 'Mula'], ['index.html', 'Utama'], ['efek.html', 'Efek'], ['reka-bentuk.html', 'Reka Bentuk'],
    ['pustaka.html', 'Pustaka'], ['banding.html', '3 Cara'], ['panduan.html', 'Panduan'], ['teknologi.html', 'Teknologi'], ['templat.html', 'Templat'], ['makmal-3d.html', 'Makmal'], ['belajar.html', 'Belajar']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html');
  const nav = document.createElement('header');
  nav.className = 'sitenav';
  nav.innerHTML = `<div class="in"><a class="logo" href="index.html"><img src="icons/icon-192.png" alt=""><span>Katalog Web</span></a>
    <nav>${pages.map(([h, t]) => `<a href="${h}"${(h === here || (h === 'mula.html' && /^(belajar-|makmal-kod)/.test(here))) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <a class="gh" href="https://github.com/CW-Fyp/katalog-efek-html" target="_blank" rel="noopener">GitHub ↗</a></div>`;
  document.body.prepend(nav);
  { const sn = nav.querySelector('nav'), ac = sn.querySelector('[aria-current]'); if (ac) sn.scrollLeft = Math.max(0, ac.offsetLeft - sn.clientWidth / 2 + ac.offsetWidth / 2); }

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

  /* ===== Navigasi topik: seterusnya / kembali ke Mula ===== */
  const LALUAN = [['belajar-anim.html','Belajar melalui animasi'],['belajar.html','Belajar web dari asas'],['makmal-kod.html','Makmal Kod'],['belajar-uiux.html','UI/UX dengan mendalam'],['belajar-api.html','API praktikal'],['belajar-sql.html','Pangkalan data & SQL'],['belajar-seo.html','SEO & pemasaran SME'],['belajar-bisnes.html','Perniagaan asas'],['belajar-iot.html','IoT & web'],['templat.html','Templat siap guna']];
  const idx = LALUAN.findIndex(x => x[0] === here);
  if (idx > -1) {
    const nx = LALUAN[idx + 1], f = document.createElement('div');
    f.className = 'topnav';
    f.innerHTML = `<div class="tn-in"><div class="tn-c">Topik ${idx + 1} daripada ${LALUAN.length}</div><div class="tn-b"><a class="tn-back" href="mula.html">← Kembali ke Mula</a>${nx ? `<a class="tn-next" href="${nx[0]}"><small>Topik seterusnya</small><b>${nx[1]} →</b></a>` : `<a class="tn-next" href="mula.html"><small>Tahniah, laluan selesai!</small><b>Kembali ke Mula 🎉</b></a>`}</div></div>`;
    document.body.appendChild(f);
  }

  /* ===== Bahasa BM / EN ===== */
  const lb = document.createElement('button');
  lb.className = 'langbtn'; lb.type = 'button';
  const lang = () => { try { return localStorage.getItem('lang') || 'ms'; } catch (e) { return 'ms'; } };
  lb.textContent = lang() === 'en' ? 'BM' : 'EN';
  lb.setAttribute('aria-label', 'Tukar bahasa / Switch language');
  lb.onclick = () => { try { localStorage.setItem('lang', lang() === 'en' ? 'ms' : 'en'); } catch (e) {} lb.textContent = lang() === 'en' ? 'BM' : 'EN'; window.I18N && I18N.apply(); };
  const gh = nav.querySelector('.gh'); if (gh) gh.before(lb); else nav.querySelector('.in').appendChild(lb);
  const sc = document.createElement('script'); sc.src = 'js/i18n.js'; sc.defer = true; document.body.appendChild(sc);

  /* ===== Efek halus: bar skrol + muncul bila skrol ===== */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pb = document.createElement('div'); pb.className = 'scrollbar-fx'; document.body.appendChild(pb);
  const upd = () => { const h = document.documentElement; pb.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
  addEventListener('scroll', upd, { passive: true }); upd();
  if (!RM && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }), { threshold: .08 });
    document.querySelectorAll('.sec, .cards > *, .pg-head, .hero, .tn-in').forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el); });
    setTimeout(() => document.querySelectorAll('.rv:not(.rv-in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('rv-in'); }), 1500);
  }

  /* ===== Kartun penunjuk jalan ===== */
  if (document.querySelector('.wrap.bl') && !document.querySelector('.mascot')) {
    const tips = { 'mula.html': ['Hai! Tekan kad nombor 1 untuk mula 👇'], 'belajar-anim.html': ['Tekan ▶ Main, lalu baca gelembung cerita.'], 'makmal-kod.html': ['Pilih satu misi, tulis kod, tekan Semak!'] };
    const tp = (tips[here] || ['Selesai baca? Tekan "Topik seterusnya" di bawah.'])[0];
    const mc = document.createElement('div'); mc.className = 'mascot';
    mc.innerHTML = `<button class="mc" aria-label="Kawan pembantu">🦉</button><div class="mt">${tp}</div>`;
    mc.querySelector('.mc').onclick = () => mc.classList.toggle('hide');
    document.body.appendChild(mc);
    setTimeout(() => mc.classList.add('hide'), 9000);
  }

  /* ===== Ilustrasi kartun di tajuk ===== */
  const SC = {
    'mula.html': ['🚀', '🧒', '⭐', 'Jom mula belajar!'], 'belajar-anim.html': ['🧑‍🍳', '🍛', '🧒', 'Web macam restoran'], 'belajar.html': ['🌐', '🏠', '🧒', 'Kenali web'],
    'makmal-kod.html': ['💻', '🧒', '✨', 'Tulis kod pertama'], 'belajar-uiux.html': ['🎨', '🖌️', '🧒', 'Reka yang cantik'], 'belajar-api.html': ['📦', '🛵', '🔌', 'Kurier data'],
    'belajar-sql.html': ['🗄️', '🔎', '🧒', 'Rumah data'], 'belajar-seo.html': ['🕷️', '🔍', '🏪', 'Dijumpai Google'], 'belajar-bisnes.html': ['🛍️', '💰', '🧒', 'Kedai kecil'],
    'belajar-iot.html': ['📡', '🌡️', '💡', 'Dunia fizikal']
  };
  const ph = document.querySelector('.wrap.bl .pg-head');
  if (ph && SC[here]) {
    const [a, b, c, cap] = SC[here];
    const d = document.createElement('div'); d.className = 'toon'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<i class="tc c1">☁️</i><i class="tc c2">☁️</i><span class="tz z1">${a}</span><span class="tz z2">${b}</span><span class="tz z3">${c}</span><em>${cap}</em><u></u>`;
    ph.appendChild(d);
  }
})();
