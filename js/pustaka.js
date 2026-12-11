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
  gal('#btn', D.btn, 'pb'); gal('#card', D.card, 'pc'); gal('#load', D.loaders, ''); gal('#txt', D.text, 'px'); D.micro = window.PKMICRO || []; gal('#mi', D.micro, 'pmi'); D.mgd = window.PKMOTION || []; gal('#mg', D.mgd, 'pmg');

  /* --- 3b. Latar & corak (berkumpulan) + penjana --- */
  const DEF = { a: '#6d4aff', b: '#f6f3ff', s: 24 };
  const DUP = /^(Titik \(polka\)|Blueprint|Jalur serong|Papan dam|Zig-zag|Segi tiga|Mesh gradient|Sunburst \(conic\)|Vignette spotlight|Grain \(noise SVG\)|Jalur bergerak|Gradien beranimasi)$/;
  const legacy = D.bg.filter(x => !DUP.test(x[0])).map(([n, k, c]) => ({ g: /urora/.test(n) ? 'Aurora' : 'Asas', n, k, raw: c }));
  const BG = [...legacy.filter(x => x.g === 'Aurora'), ...(window.PKBG || []), ...legacy.filter(x => x.g === 'Asas')];
  const bgCss = (x, a, b, sz, sel) => x.raw ? x.raw.split('&').join(sel)
    : `${sel}{${x.f(a, b, sz)}}` + (typeof x.extra === 'function' ? x.extra(a, b, sz) : x.extra || '').split('§').join(sel);
  const pretty = c => c.replace(/}(?!$)/g, '}\n').replace(/;(?![^(]*\))/g, ';\n  ').replace(/{/g, ' {\n  ');
  const BGG = [...new Set(BG.map(x => x.g))];
  $('#bgs').innerHTML = BGG.map(g => `<h3 class="sub">${g} <small>${BG.filter(x => x.g === g).length}</small></h3><div class="tiles w">${BG.map((x, i) => {
    if (x.g !== g) return '';
    const d = x.d || DEF, cls = `bgx-${i}`, k = x.raw ? x.k : (x.k === 'A' ? 'P' : x.k);
    css += bgCss(x, d.a, d.b, d.s, '.' + cls);
    const code = pretty(bgCss(x, d.a, d.b, d.s, '.latar'));
    const gen = !x.raw && x.f.length > 0;
    return `<div class="tile gl" data-k="${esc((x.n + ' ' + g + ' ' + (x.t || '')).toLowerCase())}" data-c="${k}"><div class="stg"><div class="pbg ${cls}"></div></div>
      <div class="meta"><b>${esc(x.n)}</b>${x.t ? `<small class="nt">${esc(x.t)}</small>` : ''}<div class="row">${tag(k)}${gen ? `<button class="gen" data-i="${i}" title="Ubah warna & saiz">🎛️</button>` : ''}<button class="copy" data-copy="${esc(code)}">Salin CSS</button></div></div></div>`;
  }).join('')}</div>`).join('');
  D.bg = BG;

  /* Penjana corak */
  const GI = BG.map((x, i) => [x, i]).filter(([x]) => !x.raw && x.f.length > 0);
  const gsel = $('#g-pat'), gpv = $('#g-pv'), gcode = $('#g-code');
  if (gsel) {
    gsel.innerHTML = BGG.map(g => { const o = GI.filter(([x]) => x.g === g); return o.length ? `<optgroup label="${g}">${o.map(([x, i]) => `<option value="${i}">${esc(x.n)}</option>`).join('')}</optgroup>` : ''; }).join('');
    const gst = document.createElement('style'); document.head.appendChild(gst);
    const draw = () => { const x = BG[+gsel.value], a = $('#g-a').value, b = $('#g-b').value, sz = +$('#g-s').value;
      $('#g-sv').textContent = sz + 'px'; gst.textContent = bgCss(x, a, b, sz, '#g-pv'); gcode.value = pretty(bgCss(x, a, b, sz, '.latar')); };
    const load = i => { const x = BG[i], d = x.d || DEF; gsel.value = i; $('#g-a').value = d.a.length === 4 ? '#' + [...d.a.slice(1)].map(c => c + c).join('') : d.a; $('#g-b').value = d.b.length === 4 ? '#' + [...d.b.slice(1)].map(c => c + c).join('') : d.b; $('#g-s').value = d.s || 24; draw(); };
    ['#g-a', '#g-b', '#g-s'].forEach(id => $(id).addEventListener('input', draw)); gsel.addEventListener('change', () => load(+gsel.value));
    $('#g-pal').addEventListener('click', e => { const p = e.target.closest('[data-p]'); if (!p) return; const [a, b] = p.dataset.p.split(','); $('#g-a').value = a; $('#g-b').value = b; draw(); });
    $('#g-swap').addEventListener('click', () => { const a = $('#g-a').value; $('#g-a').value = $('#g-b').value; $('#g-b').value = a; draw(); });
    $('#g-rand').addEventListener('click', () => { const [x, i] = GI[Math.random() * GI.length | 0]; load(i); const pals = $$('#g-pal [data-p]'); pals[Math.random() * pals.length | 0].click(); });
    $('#g-copy').addEventListener('click', () => { navigator.clipboard ? navigator.clipboard.writeText(gcode.value).then(() => { $('#g-copy').textContent = '✅ Disalin'; setTimeout(() => $('#g-copy').textContent = 'Salin CSS', 1200); }) : (gcode.select(), document.execCommand('copy')); });
    $('#bgs').addEventListener('click', e => { const b = e.target.closest('.gen'); if (!b) return; load(+b.dataset.i); $('#gen').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    load(GI[0][1]);
  }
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
  const counts = { kf: D.kf.length, ease: D.ease.length, btn: D.btn.length, card: D.card.length, load: D.loaders.length, txt: D.text.length, bgs: D.bg.length, mi: D.micro.length, mg: D.mgd.length,
    ref: D.props.length + D.tw.length + D.bs.length + D.jsapi.length + D.gsap.length + D.motion.length + D.aos.length };
  $$('[data-n]').forEach(e => e.textContent = counts[e.dataset.n]);
  const demos = counts.kf + counts.ease + counts.btn + counts.card + counts.load + counts.txt + counts.bgs + counts.mi + counts.mg;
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
