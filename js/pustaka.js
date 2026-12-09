/* ===== Renderer Pustaka Animasi ===== */
(function () {
  const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.PK;
  const KOS = { C: ['Composite', 'g', 1], P: ['Paint', 'y', 2], L: ['Layout', 'r', 1], H: ['Berat', 'r', 3] };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const tag = k => `<span class="t ${KOS[k][1]}">${KOS[k][0]}</span>`;
  let css = '';

  /* --- 1. Keyframe preset --- */
  const seen = new Set();
  const kfHTML = D.kf.map(([grp, name, fr, dur, ez, org]) => {
    let n = name; while (seen.has(n)) n += '2'; seen.add(n);
    const body = fr.map(([p, c]) => `${+p.toFixed(1)}%{${c}}`).join('');
    const all = fr.map(x => x[1]).join(';');
    const k = /blur/.test(all) ? 'H' : /letter-spacing/.test(all) ? 'L' : /filter|clip-path|box-shadow|border-radius/.test(all) ? 'P' : 'C';
    css += `@keyframes pk-${n}{${body}}`;
    const loop = grp === 'Berterusan';
    const rule = `animation: ${n} ${dur} ${ez} ${loop ? 'infinite' : 'both'}${org ? `;\n  transform-origin: ${org}` : ''}`;
    const code = `@keyframes ${n} {\n${fr.map(([p, c]) => `  ${+p.toFixed(1)}% { ${c.replace(/;/g, '; ')} }`).join('\n')}\n}\n.el {\n  ${rule};\n}`;
    return `<div class="tile kf" data-k="${n.toLowerCase()} ${grp.toLowerCase()}" data-c="${k}" data-a="pk-${n} ${dur} ${ez} ${loop ? 'infinite' : 'both'}" data-o="${org || ''}" data-loop="${loop ? 1 : ''}">
      <div class="stg"><i class="bx">${loop && /orbit|spin/.test(n) ? '' : ''}</i></div>
      <div class="meta"><b>${n}</b><small>${grp} · ${dur}</small><div class="row">${tag(k)}<button class="copy" data-copy="${esc(code)}">Salin</button></div></div></div>`;
  });
  const groups = ['Masuk', 'Keluar', 'Perhatian', 'Berterusan'];
  $('#kfgrid').innerHTML = groups.map(g => `<h3 class="sub">${g} <small>${D.kf.filter(x => x[0] === g).length}</small></h3><div class="tiles">${kfHTML.filter((_, i) => D.kf[i][0] === g).join('')}</div>`).join('');

  /* --- 2. Easing --- */
  const curve = v => { const m = /cubic-bezier\(([^)]+)\)/.exec(v); if (!m) return ''; const [a, b, c, d] = m[1].split(',').map(Number); const Y = y => 46 - y * 36;
    return `<svg viewBox="-4 -4 58 58" class="cv"><path d="M2 ${Y(0)} C${2 + a * 46} ${Y(b)} ${2 + c * 46} ${Y(d)} 48 ${Y(1)}" /></svg>`; };
  $('#easelist').innerHTML = D.ease.map(([n, v, note]) => `<div class="er" data-k="${n.toLowerCase()} ${note.toLowerCase()}" data-c="C" style="--ez:${esc(v)}">${curve(v) || '<span class="cv nb">' + (v.startsWith('linear(') ? 'linear()' : v) + '</span>'}
    <div class="en"><b>${n}</b><small>${note || '&nbsp;'}</small></div><div class="track"><i></i></div><button class="copy" data-copy="transition-timing-function: ${esc(v)};">Salin</button></div>`).join('');

  /* --- 3. Galeri generik --- */
  const gal = (id, list, base) => {
    $(id).innerHTML = list.map(([n, k, c, h, stage], i) => {
      const cls = `${id.slice(1)}-${i}`;
      css += c.split('&').join('.' + cls);
      const code = c.split('&').join('.contoh').replace(/}(?!$)/g, '}\n');
      const html = h.split('class="&"').join(`class="${base} ${cls}"`);
      return `<div class="tile gl" data-k="${n.toLowerCase()}" data-c="${k}"><div class="stg"${stage ? ` style="${stage}"` : ''}>${html}</div>
        <div class="meta"><b>${n}</b><div class="row">${tag(k)}<button class="copy" data-copy="${esc(code)}">Salin CSS</button></div></div></div>`;
    }).join('');
  };
  gal('#btn', D.btn, 'pb'); gal('#card', D.card, 'pc'); gal('#load', D.loaders, ''); gal('#txt', D.text, 'px'); gal('#bgs', D.bg, 'pbg');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* --- 4. Jadual rujukan --- */
  const table = (id, rows, heads, fn) => { $(id).innerHTML = `<table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="rr" data-k="${esc(r.join(' ').toLowerCase())}"${fn ? fn(r) : ''}>${r.map((c, i) => i === 1 && heads[1] === 'Kerja browser' ? `<td>${tag(c)}</td>` : `<td>${i === 0 ? `<code>${esc(c)}</code>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
  table('#rprops', D.props, ['Sifat CSS', 'Kerja browser', 'Nota'], r => ` data-c="${r[1]}"`);
  table('#rtw', D.tw, ['Kelas Tailwind', 'CSS / maksud']);
  table('#rbs', D.bs, ['Bootstrap 5', 'Fungsi']);
  table('#rjs', D.jsapi, ['API JavaScript', 'Guna untuk']);
  table('#rgsap', D.gsap, ['GSAP', 'Guna untuk']);
  table('#rmotion', D.motion, ['Motion (Framer Motion)', 'Guna untuk']);
  table('#raos', D.aos, ['AOS', 'Guna untuk']);

  /* --- Kiraan --- */
  const counts = { kf: D.kf.length, ease: D.ease.length, btn: D.btn.length, card: D.card.length, load: D.loaders.length, txt: D.text.length, bgs: D.bg.length,
    ref: D.props.length + D.tw.length + D.bs.length + D.jsapi.length + D.gsap.length + D.motion.length + D.aos.length };
  $$('[data-n]').forEach(e => e.textContent = counts[e.dataset.n]);
  const demos = counts.kf + counts.ease + counts.btn + counts.card + counts.load + counts.txt + counts.bgs;
  $('#tot').innerHTML = `<span><b>${demos}</b> demo hidup</span><span><b>${counts.ref}</b> baris rujukan</span><span><b>${demos + counts.ref}</b> item semuanya</span>`;

  /* --- Main keyframe --- */
  const play = t => { const b = t.querySelector('.bx'); b.style.animation = 'none'; b.style.transformOrigin = t.dataset.o || ''; void b.offsetWidth; b.style.animation = t.dataset.a; };
  $$('.kf').forEach(t => {
    t.addEventListener('click', e => { if (!e.target.closest('.copy')) play(t); });
    t.querySelector('.bx').addEventListener('animationend', e => { if (!t.dataset.loop) setTimeout(() => { e.target.style.animation = 'none'; }, 500); });
  });
  /* hover pada desktop pun main */
  $$('.kf').forEach(t => t.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) play(t); }));

  /* --- Easing --- */
  const runEase = r => { const i = r.querySelector('.track i'); i.classList.remove('go'); void i.offsetWidth; i.classList.add('go'); };
  $$('.er').forEach(r => r.addEventListener('click', e => { if (!e.target.closest('.copy')) runEase(r); }));
  $('#easeall').addEventListener('click', () => $$('.er:not(.hidden)').forEach(runEase));

  /* --- Jeda di luar skrin + main sekali bila nampak --- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle('vis', e.isIntersecting);
    if (e.isIntersecting && e.target.classList.contains('kf') && !e.target.dataset.done) { e.target.dataset.done = 1; play(e.target); }
  }), { rootMargin: '80px' });
  $$('.tile').forEach(t => io.observe(t));

  /* --- Tapisan: carian + kos --- */
  let kos = 'all';
  const apply = () => { const q = $('#q').value.trim().toLowerCase(); let n = 0;
    $$('.tile,.er,.rr').forEach(e => { const ok = (!q || e.dataset.k.includes(q) || e.innerText.toLowerCase().includes(q)) && (kos === 'all' || e.dataset.c === kos);
      e.classList.toggle('hidden', !ok); if (ok) n++; });
    $$('.psec').forEach(s => s.classList.toggle('hidden', !s.querySelector('.tile:not(.hidden),.er:not(.hidden),.rr:not(.hidden)')));
    $$('h3.sub').forEach(h => h.classList.toggle('hidden', !h.nextElementSibling.querySelector('.tile:not(.hidden)')));
    $('#cnt').textContent = `${n} item dipapar`; };
  $('#q').addEventListener('input', apply);
  $$('button[data-kos]').forEach(b => b.addEventListener('click', () => { kos = b.dataset.kos; $$('button[data-kos]').forEach(x => x.classList.toggle('on', x === b)); apply(); }));
  apply();
})();
