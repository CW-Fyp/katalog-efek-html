/* Enjin Makmal 3D & Shader: satu konteks WebGL dikongsi, hasil disalin ke canvas 2D setiap kad. */
(function () {
  const $ = s => document.querySelector(s), W = 320, H = 200;
  const items = MK.items, red = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  const gl = glc.getContext('webgl', { antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  window.__mkerr = [];
  const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  let buf = null;
  if (gl) { buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); }
  function prog(it) {
    if (it._p !== undefined) return it._p;
    if (!gl) return (it._p = null);
    const fsrc = MK.pre + it.g + '\nvoid main(){mainImage(gl_FragColor,gl_FragCoord.xy);}';
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { const e = it.n + ': ' + gl.getShaderInfoLog(o); window.__mkerr.push(e); console.error(e); return null; } return o; };
    const v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fsrc);
    if (!v || !f) return (it._p = null);
    const p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { const e = it.n + ' (link): ' + gl.getProgramInfoLog(p); window.__mkerr.push(e); console.error(e); return (it._p = null); }
    it._u = { T: gl.getUniformLocation(p, 'T'), R: gl.getUniformLocation(p, 'R'), M: gl.getUniformLocation(p, 'M') };
    return (it._p = p);
  }
  function drawGL(it, ctx, w, h, t, m) {
    const p = prog(it); if (!p) { ctx.fillStyle = '#1a1020'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#f87171'; ctx.font = '12px system-ui'; ctx.fillText(gl ? 'Ralat shader (lihat konsol)' : 'WebGL tiada', 10, 20); return; }
    if (glc.width !== w || glc.height !== h) { glc.width = w; glc.height = h; }
    gl.viewport(0, 0, w, h); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(it._u.T, t); gl.uniform2f(it._u.R, w, h); gl.uniform2f(it._u.M, m.in ? m.x / w : .5, m.in ? m.y / h : .5);
    gl.drawArrays(gl.TRIANGLES, 0, 3); ctx.drawImage(glc, 0, 0, w, h);
  }

  /* ---- bina grid ---- */
  const cats = ['Semua'].concat([...new Set(items.map(i => i.k))]);
  const grid = $('#grid');
  grid.innerHTML = items.map((it, i) => `<article class="mt" data-i="${i}" data-k="${it.k}" data-b="${it.b}" data-q="${(it.n + ' ' + it.k + ' ' + (it.g ? 'glsl shader' : 'canvas js')).toLowerCase()}"><button class="cv" aria-label="Buka ${it.n}"><canvas width="${W}" height="${H}"></canvas><span class="bg ${it.b}">${it.b}</span><span class="ty">${it.g ? 'GLSL' : 'JS'}</span></button><div class="mi"><h3>${it.n}</h3><small>${it.k}</small></div></article>`).join('');
  const state = items.map((it, i) => { const el = grid.children[i], cv = el.querySelector('canvas'); return { it, el, cv, ctx: cv.getContext('2d'), vis: false, m: { x: 0, y: 0, in: false, down: false }, draw: null, t0: performance.now() }; });
  const io = new IntersectionObserver(es => es.forEach(e => { state[+e.target.dataset.i].vis = e.isIntersecting; }), { rootMargin: '60px' });
  state.forEach(s => {
    io.observe(s.el);
    const rel = e => { const r = s.cv.getBoundingClientRect(); s.m.x = (e.clientX - r.left) / r.width * W; s.m.y = (e.clientY - r.top) / r.height * H; };
    s.cv.addEventListener('pointermove', e => { rel(e); s.m.in = true; });
    s.cv.addEventListener('pointerleave', () => { s.m.in = false; s.m.down = false; });
    s.cv.addEventListener('pointerdown', e => { rel(e); s.m.in = true; s.m.down = true; });
    addEventListener('pointerup', () => { s.m.down = false; });
  });
  let paused = false, modal = null;
  function step(s, now, ctx, w, h) {
    const t = (now - s.t0) / 1000;
    if (s.it.g) drawGL(s.it, ctx, w, h, t, s.m);
    else { if (!s.draw) { try { s.draw = s.it.f(ctx, w, h, s.m); } catch (e) { console.error(s.it.n, e); window.__mkerr.push(s.it.n + ': ' + e.message); s.draw = () => { }; } } const dt = (now - (s.last || now)) / 1000; s.last = now; try { s.draw(t, dt); } catch (e) { window.__mkerr.push(s.it.n + ': ' + e.message); s.draw = () => { }; } }
  }
  function frame(now) {
    if (!paused && !modal) for (const s of state) if (s.vis && !s.el.classList.contains('hidden')) { if (!red || !s.drawn) step(s, now, s.ctx, W, H); s.drawn = true; }
    if (modal) { const s = modal; step(s, now, s.mctx, s.mw, s.mh); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---- penapis ---- */
  let cat = 'Semua', bb = '';
  $('#cats').innerHTML = cats.map((c, i) => `<button class="chip${i ? '' : ' on'}" data-c="${c}">${c}</button>`).join('');
  const app = () => { const q = $('#q').value.trim().toLowerCase(); let n = 0; state.forEach(s => { const ok = (cat === 'Semua' || s.it.k === cat) && (!bb || s.it.b === bb) && (!q || s.el.dataset.q.includes(q)); s.el.classList.toggle('hidden', !ok); if (ok) n++; }); $('#cnt').textContent = n + ' / ' + items.length + ' demo'; };
  $('#cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; document.querySelectorAll('#cats button').forEach(x => x.classList.toggle('on', x === b)); app(); };
  $('#beban').onclick = e => { const b = e.target.closest('button'); if (!b) return; bb = b.dataset.b; document.querySelectorAll('#beban button').forEach(x => x.classList.toggle('on', x === b)); app(); };
  $('#q').oninput = app;
  $('#jeda').onclick = function () { paused = !paused; this.textContent = paused ? '▶ Sambung semua' : '⏸ Jeda semua'; };
  app();
  $('#tot').innerHTML = `<b>${items.length}</b> demo hidup · <b>${items.filter(i => i.g).length}</b> shader GLSL · <b>${items.filter(i => !i.g).length}</b> demo canvas/JS`;

  /* ---- modal besar + kod ---- */
  const dlg = $('#md'), mc = $('#mcv'), mx = mc.getContext('2d');
  function codeOf(it) { return it.g ? '/* Fragment shader (GLSL ES 1.0). Uniform: T masa, R saiz, M tetikus 0..1 */\n' + MK.pre + it.g + '\nvoid main(){mainImage(gl_FragColor,gl_FragCoord.xy);}' : '// Fungsi kilang canvas: f(ctx, W, H, m) → mengembalikan lukis(t, dt)\nconst demo = ' + it.f.toString() + ';\n// Guna: const draw = demo(ctx, W, H, {x:0,y:0,in:false,down:false});\n//       requestAnimationFrame(function loop(ms){ draw(ms/1000, 0.016); requestAnimationFrame(loop); });'; }
  grid.addEventListener('click', e => {
    const a = e.target.closest('.mt'); if (!a || !e.target.closest('.cv')) return; const s = state[+a.dataset.i];
    mc.width = 800; mc.height = 500; s.mw = 800; s.mh = 500; s.mctx = mx; s.draw = null; s.t0 = performance.now(); s.mm = s.m; s.last = 0;
    s.m = { x: 0, y: 0, in: false, down: false }; modal = s; $('#mt').textContent = s.it.n; $('#mb').textContent = s.it.b; $('#mb').className = 'bg ' + s.it.b; $('#mk').textContent = s.it.k + ' · ' + (s.it.g ? 'GLSL' : 'JS canvas'); $('#mcode').textContent = codeOf(s.it);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  const closeM = () => { if (modal) { modal.m = modal.mm; modal.draw = null; modal.t0 = performance.now(); modal.last = 0; modal = null; } };
  $('#mx').onclick = () => { dlg.close ? dlg.close() : dlg.removeAttribute('open'); closeM(); };
  dlg.addEventListener('close', closeM); dlg.addEventListener('cancel', closeM);
  const rel2 = e => { if (!modal) return; const r = mc.getBoundingClientRect(); modal.m.x = (e.clientX - r.left) / r.width * 800; modal.m.y = (e.clientY - r.top) / r.height * 500; };
  mc.addEventListener('pointermove', e => { rel2(e); if (modal) modal.m.in = true; }); mc.addEventListener('pointerleave', () => { if (modal) { modal.m.in = false; modal.m.down = false; } }); mc.addEventListener('pointerdown', e => { rel2(e); if (modal) { modal.m.in = true; modal.m.down = true; } }); addEventListener('pointerup', () => { if (modal) modal.m.down = false; });
  $('#mcopy').onclick = function () { const t = $('#mcode').textContent, b = this; const ok = () => { b.textContent = 'Disalin ✓'; setTimeout(() => b.textContent = 'Salin kod', 1400); }; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(ok).catch(() => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (_) { } a.remove(); }); };
})();
