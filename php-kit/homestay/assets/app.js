// Teratak.my: interaksi laman + PWA
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Navigasi lutsinar bertukar pejal bila skrol
  const nav = $('#nav');
  if (nav && nav.classList.contains('nav-transparent')) {
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 60);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Menu mudah alih
  const toggle = $('#navToggle'), links = $('#navLinks');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  const sbToggle = $('#sbToggle'), sidebar = $('#sidebar');
  sbToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));

  // Animasi muncul semasa skrol
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const sibs = $$('.reveal:not(.in)', en.target.parentElement);
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 6) * 70 + 'ms';
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  $$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  // Kaunter nombor
  const countUp = (el) => {
    const target = +el.dataset.count, dur = 1600, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString('ms-MY');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const cio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
  })) : null;
  $$('[data-count]').forEach((el) => (cio ? cio.observe(el) : (el.textContent = el.dataset.count)));

  // Tunjuk/sorok kata laluan dan isi akaun demo
  $$('.pw-toggle').forEach((b) => b.addEventListener('click', () => {
    const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password';
  }));
  $$('[data-fill]').forEach((b) => b.addEventListener('click', () => {
    const [em, pw] = b.dataset.fill.split('|'), f = b.closest('main, .auth-box') || document;
    $('input[name=email]', f).value = em; $('input[name=password]', f).value = pw;
    $('input[name=password]', f).closest('form').querySelector('button[type=submit]').focus();
  }));

  // Pengiraan harga tempahan secara langsung
  const form = $('#bookForm');
  if (form) {
    const price = +form.dataset.price, ci = $('[name=check_in]', form), co = $('[name=check_out]', form);
    const fmt = (n) => 'RM ' + n.toLocaleString('ms-MY');
    const calc = () => {
      if (ci.value) {
        const min = new Date(ci.value); min.setDate(min.getDate() + 1);
        co.min = min.toLocaleDateString('en-CA');
        if (co.value && co.value <= ci.value) co.value = co.min;
      }
      const n = ci.value && co.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
      $('#bookSummary').hidden = n < 1;
      if (n > 0) {
        $('#sumLine').textContent = `${fmt(price)} × ${n} malam`;
        $('#sumSub').textContent = fmt(price * n);
        $('#sumTotal').textContent = fmt(price * n);
      }
    };
    ci.addEventListener('change', calc); co.addEventListener('change', calc); calc();
  }

  // Galeri lightbox
  const lb = $('#lightbox');
  if (lb) {
    $$('[data-lightbox]').forEach((b) => b.addEventListener('click', () => { $('img', lb).src = b.dataset.lightbox.replace(/w=\d+/, 'w=1800'); lb.hidden = false; }));
    lb.addEventListener('click', () => (lb.hidden = true));
    addEventListener('keydown', (e) => e.key === 'Escape' && (lb.hidden = true));
  }

  // Kongsi
  $$('[data-share]').forEach((b) => b.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); b.textContent = '✓ Pautan disalin'; }
    } catch (e) { /* pengguna batal */ }
  }));

  // ---------- PWA ----------
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => navigator.serviceWorker.register((window.APP_BASE || '/homestaybookingsystem/') + 'sw.js').catch(() => {}));
  }
  let deferred = null;
  const installBtns = () => [$('#installBtn'), ...$$('[data-install]')].filter(Boolean);
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferred = e;
    const b = $('#installBtn'); if (b) b.hidden = false;
  });
  installBtns().forEach((b) => b.addEventListener('click', async () => {
    if (deferred) {
      deferred.prompt();
      await deferred.userChoice; deferred = null;
      const nb = $('#installBtn'); if (nb) nb.hidden = true;
    } else if (matchMedia('(display-mode: standalone)').matches) {
      alert('Teratak sudah dipasang sebagai app di peranti ini 🎉');
    } else {
      alert('Untuk pasang: di Chrome/Edge klik ikon ⊕ "Install" di bar alamat. Di iPhone (Safari): tekan Kongsi → "Add to Home Screen".');
    }
  }));
  addEventListener('appinstalled', () => { const b = $('#installBtn'); if (b) b.hidden = true; });
})();
