/* ===== Logik demo interaktif (tiada library) ===== */
const on = (sel, ev, fn, opt) => { const el = typeof sel === 'string' ? $(sel) : sel; el && el.addEventListener(ev, fn, opt); return el; };
const rel = (el, e) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }; };

/* ---------- 3D: carousel cincin ---------- */
(() => { const r = $('#ring3d'), col = ['#6d4aff', '#ff4f7b', '#16b8a6', '#ffb020', '#3b82f6', '#1c1b1f'];
  col.forEach((c, i) => r.insertAdjacentHTML('beforeend', `<i style="background:${c};transform:rotateY(${i * 60}deg) translateZ(90px)">${i + 1}</i>`)); })();

/* ---------- TEKS ---------- */
$$('[data-wavy]').forEach(h => { h.innerHTML = [...h.textContent].map((c, i) => `<span style="animation-delay:${i * .1}s">${c}</span>`).join(''); });

(() => { const el = $('#scr'), text = el.textContent, ch = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$0123456789';
  function run() { let f = 0; const tot = 24;
    (function step() { el.textContent = [...text].map((c, i) => i < (f / tot) * text.length ? c : ch[Math.random() * ch.length | 0]).join('');
      if (f++ < tot) setTimeout(step, 45); else el.textContent = text; })(); }
  on(el.closest('.demo'), 'click', run); run(); })();

(() => { const box = $('#split'), h = box.querySelector('h5');
  h.innerHTML = [...h.textContent].map((c, i) => `<span style="animation-delay:${i * .06}s">${c}</span>`).join('');
  box.classList.add('go');
  on(box, 'click', () => { box.classList.remove('go'); void box.offsetWidth; box.classList.add('go'); }); })();

(() => { const el = $('#typer'), ws = ['Laju.', 'Ringan.', 'Cantik.', 'Mudah.']; let w = 0, i = 0, del = false;
  (function step() { if (isShown(el)) { const s = ws[w]; el.textContent = s.slice(0, i);
      if (!del && i++ > s.length) { del = true; return setTimeout(step, 900); }
      if (del && i-- === 0) { del = false; w = (w + 1) % ws.length; } }
    setTimeout(step, del ? 50 : 110); })(); })();

/* ---------- SCROLL ---------- */
$$('[data-sc]').forEach(b => on(b, 'click', () => { const s = $('#sc1'); s.scrollTop = b.dataset.sc === 'bot' ? s.scrollHeight : 0; }));

(() => { const px = $('#px'), lys = $$('.ly', px), sp = [.8, .55, .25];
  on(px, 'scroll', () => lys.forEach((l, i) => l.style.transform = `translateY(${px.scrollTop * sp[i]}px)`), { passive: true }); })();

(() => { const s = $('#hz'), row = s.querySelector('.row');
  on(s, 'scroll', () => { const p = s.scrollTop / (s.scrollHeight - s.clientHeight); row.style.transform = `translateX(${-p * (row.scrollWidth - s.clientWidth + 28)}px)`; }, { passive: true }); })();

(() => { const s = $('#zm'), el = s.querySelector('.hero div');
  on(s, 'scroll', () => { const p = s.scrollTop / (s.scrollHeight - s.clientHeight); el.style.transform = `scale(${1 + p * 1.8}) rotate(${p * 90}deg)`; }, { passive: true }); })();

(() => { const box = $('#iobox'); const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { root: box, threshold: .4 });
  $$('p', box).forEach(p => o.observe(p)); })();

(() => { const box = $('#infb'), il = $('.il', box), ld = $('.ld', box); let n = 0, sibuk = false;
  const o = new IntersectionObserver(e => { if (!e[0].isIntersecting || sibuk) return; sibuk = true; setTimeout(() => {
    for (let i = 0; i < 5; i++) il.insertAdjacentHTML('beforeend', `<p>Item ${++n}</p>`); sibuk = false;
    if (n >= 30) { ld.textContent = 'Tamat ✓'; o.disconnect(); } else { o.unobserve(ld); o.observe(ld); } }, n ? 450 : 0); }, { root: box, rootMargin: '20px' });
  o.observe(ld); })();
(() => { const box = $('#cerb'), ps = $$('p', box);
  on(box, 'scroll', () => { let a = ps[0]; ps.forEach(p => { if (p.offsetTop - box.scrollTop < box.clientHeight * .75) a = p; }); if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) a = ps[2]; box.dataset.n = a.dataset.n; ps.forEach(p => p.classList.toggle('on', p === a)); }, { passive: true }); ps[0].classList.add('on'); })();

/* ---------- KOMPONEN UI ---------- */
$$('details.acd').forEach(d => on(d.querySelector('summary'), 'click', e => {
  e.preventDefault();
  if (d.open) { d.classList.remove('op'); setTimeout(() => d.open = false, 400); }
  else { d.open = true; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('op'))); }
}));

(() => { const dlg = $('#dlg'); on('#opendlg', 'click', () => dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''));
  on('#closedlg', 'click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
  on(dlg, 'click', e => { if (e.target === dlg) dlg.close(); }); })();

(() => { const box = $('#toasts'), msg = ['Disimpan ✓', 'Fail dimuat naik', 'Mesej dihantar', 'Tetapan dikemas kini']; let n = 0;
  on('#toastbtn', 'click', () => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg[n++ % msg.length]; box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2200); }); })();

(() => { const tabs = $('#tabs'), ind = tabs.querySelector('.ind'), bs = $$('button', tabs);
  const go = b => { bs.forEach(x => x.classList.toggle('on', x === b)); ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft - 4}px)`; };
  bs.forEach(b => on(b, 'click', () => go(b))); requestAnimationFrame(() => go(bs[0])); })();

(() => { const ba = $('#ba'), inp = ba.querySelector('input');
  on(inp, 'input', () => ba.style.setProperty('--cut', inp.value + '%')); })();

on('#ripbtn', 'click', e => { const b = e.currentTarget, r = rel(b, e), s = document.createElement('span'), d = Math.max(r.w, r.h);
  s.className = 'rp'; s.style.cssText = `width:${d}px;height:${d}px;left:${r.x - d / 2}px;top:${r.y - d / 2}px`; b.appendChild(s); setTimeout(() => s.remove(), 650); });

/* ---------- KURSOR ---------- */
(() => { const t = $('#tilt'), c = t.querySelector('.card');
  on(t, 'pointermove', e => { const r = rel(t, e), x = r.x / r.w - .5, y = r.y / r.h - .5; c.style.transform = `rotateX(${-y * 30}deg) rotateY(${x * 30}deg)`; });
  on(t, 'pointerleave', () => c.style.transform = ''); })();

on('#spot', 'pointermove', e => { const r = rel(e.currentTarget, e); e.currentTarget.style.setProperty('--x', r.x + 'px'); e.currentTarget.style.setProperty('--y', r.y + 'px'); });

(() => { const m = $('#mag'), b = m.querySelector('.btn');
  on(m, 'pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  on(m, 'pointerleave', () => b.style.transform = ''); })();

(() => { const box = $('#cur'), dot = box.querySelector('.cd'), ring = box.querySelector('.cr'); let mx = 0, my = 0, rx = 0, ry = 0;
  on(box, 'pointermove', e => { const r = rel(box, e); mx = r.x; my = r.y; dot.style.transform = `translate(${mx}px,${my}px)`; });
  (function loop() { if (isShown(box)) { rx += (mx - rx) * .15; ry += (my - ry) * .15; ring.style.transform = `translate(${rx}px,${ry}px)`; } requestAnimationFrame(loop); })(); })();

(() => { const m = $('#mpar'), ls = $$('.ly', m);
  on(m, 'pointermove', e => { const r = rel(m, e), x = r.x / r.w - .5, y = r.y / r.h - .5; ls.forEach(l => l.style.transform = `translate(${-x * l.dataset.d}px,${-y * l.dataset.d}px)`); });
  on(m, 'pointerleave', () => ls.forEach(l => l.style.transform = '')); })();

(() => { const b = $('#bcur'), c = b.querySelector('.bc');
  on(b, 'pointermove', e => { const r = rel(b, e); c.style.transform = `translate(${r.x}px,${r.y}px)`; }); })();

/* ---------- CSS MODEN ---------- */
on('#vt', 'click', () => { const g = $('#vt .gr'), swap = () => { $$('i', g).sort(() => Math.random() - .5).forEach(c => g.appendChild(c)); g.style.gridTemplateColumns = g.style.gridTemplateColumns ? '' : 'repeat(2,38px)'; };
  document.startViewTransition ? document.startViewTransition(swap) : swap(); });

(() => { const words = ['CSS', 'SVG', 'Canvas', 'WebGL', 'GSAP', 'Lottie']; let pc = 0;
  on('#addPill', 'click', () => { const p = $('#pills'); if (p.children.length >= 6) { p.innerHTML = ''; pc = 0; return; }
    const s = document.createElement('span'); s.textContent = words[pc++ % 6]; p.appendChild(s); }); })();

/* ---------- JAVASCRIPT ---------- */
on('#waapi', 'click', e => e.currentTarget.querySelector('.b').animate(
  [{ transform: 'none' }, { transform: 'rotate(360deg) scale(1.4)', borderRadius: '50%', background: '#ff4f7b' }, { transform: 'none' }],
  { duration: 900, easing: 'cubic-bezier(.3,1.4,.5,1)' }));

(() => { const el = $('#countup span');
  const run = (to = 12480, dur = 1400) => { const t0 = performance.now();
    (function tick(t) { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en'); if (p < 1) requestAnimationFrame(tick); })(t0); };
  on('#countup', 'click', () => run());
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { run(); o.disconnect(); } }).observe(el); })();

(() => { const el = $('#odo');
  const odo = text => { el.innerHTML = ''; [...text].forEach(ch => { if (/\d/.test(ch)) { const c = document.createElement('span');
      c.style.cssText = 'display:flex;flex-direction:column;transition:transform 1.5s cubic-bezier(.2,.9,.2,1)';
      for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) c.insertAdjacentHTML('beforeend', `<span>${i}</span>`);
      el.appendChild(c); requestAnimationFrame(() => requestAnimationFrame(() => c.style.transform = `translateY(-${(10 + +ch) * 1.15}em)`)); } else el.append(ch); }); };
  odo('48,920'); on('#odobox', 'click', () => odo(String(Math.floor(Math.random() * 90000 + 10000)).replace(/\B(?=(\d{3})+$)/, ','))); })();

(() => { const g = $('#flipgrid'), col = ['#6d4aff', '#ff4f7b', '#16b8a6', '#ffb020', '#3b82f6', '#1c1b1f'];
  col.forEach((c, i) => g.insertAdjacentHTML('beforeend', `<i style="width:50px;height:36px;border-radius:9px;background:${c};display:grid;place-items:center;color:#fff;font:700 12px system-ui;font-style:normal">${i + 1}</i>`));
  on('#flip', 'click', () => { const els = $$('i', g), first = new Map(els.map(e => [e, e.getBoundingClientRect()]));
    els.sort(() => Math.random() - .5).forEach(e => g.appendChild(e));
    els.forEach(e => { const a = first.get(e), b = e.getBoundingClientRect();
      e.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.3,1.3,.5,1)' }); }); }); })();

(() => { const box = $('#spring'), b = box.querySelector('.b'); let x = 0, y = 0, vx = 0, vy = 0, drag = false, sx, sy;
  on(b, 'pointerdown', e => { drag = true; b.setPointerCapture(e.pointerId); sx = e.clientX - x; sy = e.clientY - y; b.style.cursor = 'grabbing'; });
  on(b, 'pointermove', e => { if (!drag) return; x = e.clientX - sx; y = e.clientY - sy; });
  on(b, 'pointerup', () => { drag = false; b.style.cursor = 'grab'; });
  (function loop() { if (!drag) { vx += -x * .12; vy += -y * .12; vx *= .82; vy *= .82; x += vx; y += vy; }
    if (isShown(box)) b.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })(); })();

/* ---------- CANVAS: pembantu ---------- */
function fit(c) { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = Math.max(1, r.width * d); c.height = Math.max(1, r.height * d); return d; }
const loops = [];
function canvasLoop(c, setup, draw) { const ctx = c.getContext('2d'); let d = fit(c), st = setup(c, d);
  loops.push(() => { d = fit(c); st = setup(c, d); });
  (function frame(t) { if (isShown(c)) draw(ctx, c, st, d, t); requestAnimationFrame(frame); })(0); return () => st; }
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => loops.forEach(f => f()), 200); });

/* confetti */
(() => { const c = $('#conf'), ctx = c.getContext('2d'); let ps = [], run = false, d = 1;
  const burst = () => { d = fit(c); for (let i = 0; i < 120; i++) ps.push({ x: c.width / 2, y: c.height * .6, vx: (Math.random() - .5) * 12 * d, vy: (-Math.random() * 10 - 4) * d, w: (4 + Math.random() * 5) * d, h: (6 + Math.random() * 6) * d, r: Math.random() * 6, vr: (Math.random() - .5) * .3, col: ['#6d4aff', '#ff4f7b', '#ffb020', '#16b8a6'][i % 4] });
    if (!run) { run = true; loop(); } };
  const loop = () => { ctx.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.vy += .35 * d; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); });
    ps = ps.filter(p => p.y < c.height + 40); if (ps.length) requestAnimationFrame(loop); else run = false; };
  on('#confbox', 'click', burst); })();

/* particle network */
canvasLoop($('[data-cv=net]'), (c, d) => Array.from({ length: 40 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: (Math.random() - .5) * .6 * d, vy: (Math.random() - .5) * .6 * d })),
  (ctx, c, pts, d) => { ctx.clearRect(0, 0, c.width, c.height); const L = 70 * d;
    pts.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > c.width) p.vx *= -1; if (p.y < 0 || p.y > c.height) p.vy *= -1; });
    for (let i = 0; i < pts.length; i++) { const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) { const b = pts[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < L) { ctx.strokeStyle = `rgba(167,139,250,${1 - dist / L})`; ctx.lineWidth = d; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
      ctx.fillStyle = '#e9e3ff'; ctx.beginPath(); ctx.arc(a.x, a.y, 2 * d, 0, 7); ctx.fill(); } });

/* starfield */
canvasLoop($('[data-cv=star]'), c => Array.from({ length: 160 }, () => ({ x: (Math.random() - .5) * c.width, y: (Math.random() - .5) * c.height, z: Math.random() * c.width })),
  (ctx, c, st, d) => { ctx.fillStyle = 'rgba(5,4,10,.35)'; ctx.fillRect(0, 0, c.width, c.height); const cx = c.width / 2, cy = c.height / 2;
    st.forEach(s => { s.z -= 3 * d; if (s.z <= 1) { s.z = c.width; s.x = (Math.random() - .5) * c.width; s.y = (Math.random() - .5) * c.height; }
      const k = 120 * d / s.z, x = cx + s.x * k, y = cy + s.y * k, r = Math.max(.4, (1 - s.z / c.width) * 2.4 * d);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }); });

/* matrix rain */
canvasLoop($('[data-cv=matrix]'), (c, d) => ({ fs: 12 * d, cols: Array(Math.ceil(c.width / (12 * d))).fill(0).map(() => Math.random() * -20), last: 0 }),
  (ctx, c, st, d, t) => { if (t - st.last < 55) return; st.last = t; ctx.fillStyle = 'rgba(0,0,0,.09)'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#2bff88'; ctx.font = `${st.fs}px monospace`; const ch = 'アイウエオカキクケコ01ABCDEF';
    st.cols.forEach((y, i) => { ctx.fillText(ch[Math.random() * ch.length | 0], i * st.fs, y * st.fs); st.cols[i] = y * st.fs > c.height && Math.random() > .96 ? 0 : y + 1; }); });

/* snow */
canvasLoop($('[data-cv=snow]'), (c, d) => Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: (1 + Math.random() * 2.5) * d, s: (.4 + Math.random()) * d, o: Math.random() * 6 })),
  (ctx, c, fl, d, t) => { ctx.clearRect(0, 0, c.width, c.height); ctx.fillStyle = 'rgba(255,255,255,.9)';
    fl.forEach(f => { f.y += f.s; f.x += Math.sin(t / 900 + f.o) * .4 * d; if (f.y > c.height + 5) { f.y = -5; f.x = Math.random() * c.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); }); });

/* gelombang sinus */
canvasLoop($('[data-cv=wave]'), () => ({}),
  (ctx, c, st, d, t) => { ctx.clearRect(0, 0, c.width, c.height); const cols = ['#6d4aff', '#ff4f7b', '#16b8a6'];
    cols.forEach((col, k) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5 * d; ctx.globalAlpha = .85; ctx.beginPath();
      for (let x = 0; x <= c.width; x += 4) { const y = c.height / 2 + Math.sin(x * .02 / d + t / 600 * (1 + k * .3) + k) * (18 + k * 8) * d * Math.sin(x / c.width * Math.PI);
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); ctx.globalAlpha = 1; });

/* bunga api */
(() => { const c = $('[data-cv=fw]'); let parts = [];
  const boom = (x, y, d) => { const hue = Math.random() * 360; for (let i = 0; i < 70; i++) { const a = Math.random() * 7, s = Math.random() * 3.5 * d;
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, a: 1, col: `hsl(${hue + Math.random() * 40},90%,65%)` }); } };
  let last = 0;
  canvasLoop(c, () => ({}), (ctx, cv, st, d, t) => { if (t - last > 1400) { last = t; boom(cv.width * (.25 + Math.random() * .5), cv.height * (.25 + Math.random() * .3), d); }
    ctx.fillStyle = 'rgba(10,8,18,.25)'; ctx.fillRect(0, 0, cv.width, cv.height);
    parts.forEach(p => { p.vy += .05 * d; p.x += p.vx; p.y += p.vy; p.a -= .015; ctx.globalAlpha = Math.max(p.a, 0); ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 2 * d, 2 * d); });
    ctx.globalAlpha = 1; parts = parts.filter(p => p.a > 0); });
  on(c.closest('.demo'), 'click', e => { const r = rel(c, e), d = c.width / r.w; boom(r.x * d, r.y * d, d); }); })();

/* jejak kursor */
(() => { const c = $('#trail'); let pts = [];
  on(c.closest('.demo'), 'pointermove', e => { const r = rel(c, e), d = c.width / r.w; pts.push({ x: r.x * d, y: r.y * d, l: 1 }); });
  canvasLoop(c, () => ({}), (ctx, cv, st, d) => { ctx.clearRect(0, 0, cv.width, cv.height); pts.forEach(p => p.l -= .03); pts = pts.filter(p => p.l > 0);
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; ctx.strokeStyle = `hsla(${280 - i * 2},90%,65%,${b.l})`; ctx.lineWidth = 6 * b.l * d; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }); })();

/* WebGL shader */
(() => { const c = $('#gl'), gl = c.getContext('webgl');
  if (!gl) { c.parentNode.insertAdjacentHTML('beforeend', '<span style="position:absolute;font-size:12px">WebGL tak disokong</span>'); return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform float t;uniform vec2 r;void main(){vec2 u=gl_FragCoord.xy/r;float v=sin(u.x*6.0+t)+sin(u.y*5.0+t*1.3)+sin((u.x+u.y)*4.0+t*.7);vec3 col=.5+.5*cos(v+vec3(0.,2.,4.)+t*.3);gl_FragColor=vec4(mix(col,vec3(.43,.29,1.),.35),1.);}'));
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const ut = gl.getUniformLocation(p, 't'), ur = gl.getUniformLocation(p, 'r');
  const size = () => { fit(c); gl.viewport(0, 0, c.width, c.height); }; size(); loops.push(size);
  (function loop(ms) { if (isShown(c)) { gl.uniform1f(ut, ms / 1000); gl.uniform2f(ur, c.width, c.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } requestAnimationFrame(loop); })(0); })();

/* ---------- MEDIA ---------- */
(() => { const b = $('#blurup'); const load = () => { b.classList.remove('loaded'); setTimeout(() => b.classList.add('loaded'), 900); };
  on(b.querySelector('.btn'), 'click', load);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { load(); o.disconnect(); } }).observe(b); })();

/* ---------- 17. LAYOUT ---------- */
$$('.lyw').forEach(r => on(r, 'input', () => r.nextElementSibling.style.setProperty('--w', r.value)));

/* ---------- 18. TEMA ---------- */
(() => { const d = $('.th1'); on(d, 'click', () => d.querySelector('b').textContent = d.classList.contains('on') ? '🌙 Mod gelap' : '☀️ Mod cerah'); })();
(() => { const d = $('.th3'), r = d.querySelector('input'); const set = () => d.style.setProperty('--c', `hsl(${r.value} 80% 60%)`); on(r, 'input', set); set(); })();
(() => { const d = $('.th4'), c = ['#6d4aff', '#ff4f7b', '#16b8a6', '#ffb020']; let i = 0;
  on(d, 'click', e => { if (e.target.closest('input,label')) return; d.style.setProperty('--ac', c[++i % c.length]); }); })();
(() => { const d = $('.th5'), r = d.querySelector('input'); on(r, 'input', () => d.style.setProperty('--h', r.value)); })();

/* ---------- 19. BORANG ---------- */
(() => { const i = $('#pwi'), m = $('#pwm'), l = $('#pwl'), cols = ['#e0445a', '#f08a24', '#f0b429', '#2fb36b'], txt = ['Lemah', 'Sederhana', 'Baik', 'Kuat 💪'];
  on(i, 'input', () => { const v = i.value; let s = 0;
    if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^\w]/.test(v)) s++;
    m.style.transform = `scaleX(${v ? Math.max(s, 1) / 4 : 0})`; m.style.background = cols[Math.max(s - 1, 0)]; l.textContent = v ? txt[Math.max(s - 1, 0)] : 'Taip kata laluan'; });
  on('#pwt', 'click', () => { i.type = i.type === 'password' ? 'text' : 'password'; }); })();
(() => { const ins = $$('#otp input');
  ins.forEach((x, k) => { on(x, 'input', () => { x.value = x.value.replace(/\D/g, '').slice(-1); if (x.value && ins[k + 1]) ins[k + 1].focus(); });
    on(x, 'keydown', e => { if (e.key === 'Backspace' && !x.value && ins[k - 1]) ins[k - 1].focus(); }); }); })();
(() => { const r = $('#rgi'), o = $('#rgo'), w = r.parentNode;
  const set = () => { const p = r.value / r.max * 100; w.style.setProperty('--p', p); o.textContent = 'RM ' + r.value; }; on(r, 'input', set); set(); })();
(() => { const d = $('#drop'), f = d.querySelector('input'), b = d.querySelector('b');
  const show = n => { b.textContent = '✅ ' + n; };
  ['dragenter', 'dragover'].forEach(ev => on(d, ev, e => { e.preventDefault(); d.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => on(d, ev, e => { e.preventDefault(); d.classList.remove('over'); }));
  on(d, 'drop', e => { const x = e.dataTransfer.files[0]; if (x) show(x.name); });
  on(f, 'change', () => f.files[0] && show(f.files[0].name)); })();

/* ---------- 20. NAVIGASI ---------- */
(() => { const s = $('#shrink'), h = s.querySelector('.hdr'); on(s, 'scroll', () => h.classList.toggle('small', s.scrollTop > 10), { passive: true }); })();
(() => { const s = $('#headroom'), h = s.querySelector('.hdr'); let last = 0;
  on(s, 'scroll', () => { const y = s.scrollTop; h.classList.toggle('hide', y > last && y > 40); last = y; }, { passive: true }); })();
(() => { const d = $('#drawer'); on(d, 'click', e => { if (e.target.closest('[data-open]')) d.classList.add('open'); if (e.target.closest('[data-close]')) d.classList.remove('open'); }); })();
(() => { const s = $('#totop'), b = $('#ttb'), pr = b.querySelector('.pr');
  on(s, 'scroll', () => { const p = s.scrollTop / (s.scrollHeight - s.clientHeight); b.classList.toggle('show', s.scrollTop > 30); pr.style.strokeDashoffset = 107 * (1 - p); }, { passive: true });
  on(b, 'click', () => s.scrollTo({ top: 0, behavior: 'smooth' })); })();
(() => { const n = $('#bn'), bs = $$('button', n), ind = n.querySelector('.ind'), scr = $('#bnscr'), lab = ['🏠 Utama', '🔍 Cari', '🛒 Troli', '👤 Profil'];
  bs.forEach((b, i) => on(b, 'click', () => { bs.forEach(x => x.classList.toggle('on', x === b)); ind.style.transform = `translateX(${i * 100}%)`; scr.textContent = lab[i]; })); })();
(() => { const box = $('#spy'), links = $$('#spyn a');
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.t === e.target.id)); }), { root: box, threshold: .6 });
  $$('section', box).forEach(s => o.observe(s));
  links.forEach(a => on(a, 'click', () => { const t = document.getElementById(a.dataset.t); box.scrollTo({ top: t.offsetTop - box.offsetTop, behavior: 'smooth' }); })); })();
