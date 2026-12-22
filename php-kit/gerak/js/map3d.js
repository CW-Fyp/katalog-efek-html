// Peta bandar 3D (Three.js). Satu kanvas dikongsi: dipindah ke halaman yang memerlukannya.
const MapView = (() => {
  const T3 = THREE, TELEFON = matchMedia('(pointer: coarse)').matches, DPR = Math.min(window.devicePixelRatio || 1, TELEFON ? 1.25 : 1.75);
  const THEMES = {
    dark: { bg: '#101114', road: '#15161b', pad: '#1b1d24', lane: '#2a2d36', build: '#323546', park: '#14301c', tree: '#245730', river: '#07090d', wave: '#1a2430', hemi: 1.5, sun: 2.1, glow: .8, dots: { deliver: '#c8f549', pickup: '#a78bfa', return: '#ff8a3d', hub: '#9a9da6' } },
    light: { bg: '#f7f8f4', road: '#dfe2d8', pad: '#eceee6', lane: '#cdd1c5', build: '#fbfcf8', park: '#cfe5bf', tree: '#8dbb74', river: '#c4dae6', wave: '#dcebf3', hemi: 2.0, sun: 1.7, glow: .35, fade: .45, dots: { deliver: '#7d9f14', pickup: '#7f45d8', return: '#d2560f', hub: '#7b8074' } },
  };
  const VIEW = { panel: { az: -.26, pol: .98, dist: 250, tx: 0, tz: 14 }, full: { az: -.34, pol: .9, dist: 262, tx: 0, tz: 8 } };
  let R, scene, cam, canvas, labels, host, mode = 'panel', theme = THEMES.dark, flat = false;
  let mats, bmesh, routes, dots, glows, idles, pulse = [], hemi, sun, waves, ring;
  let cur = { ...VIEW.panel }, goal = { ...VIEW.panel }, follow = null, onPick = () => {}, visible = true, failed = false;
  const tags = [];

  // rawak tetap supaya bandar sama setiap kali dibuka
  let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const M = new T3.Matrix4(), Q = new T3.Quaternion(), P = new T3.Vector3(), V = new T3.Vector3(), C = new T3.Color(), Y = new T3.Vector3(0, 1, 0), PAD = new T3.Color();

  function boxes(list, mat, geo) {
    const m = new T3.InstancedMesh(geo || box(), mat, list.length);
    list.forEach((b, i) => { M.compose(P.set(b.x, b.y || 0, b.z), Q.identity(), V.set(b.w, b.h, b.d)); m.setMatrixAt(i, M); if (b.s) m.setColorAt(i, C.setScalar(b.s)); });
    m.frustumCulled = false; scene.add(m); return m;
  }
  // kotak bertapak di y=0, bahagian bawah lebih gelap supaya nampak bayang di jalan
  function box(shade) {
    const g = new T3.BoxGeometry(1, 1, 1); g.translate(0, .5, 0);
    if (shade) {
      const n = g.attributes.position.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) col.fill(g.attributes.position.getY(i) > .5 ? 1 : .42, i * 3, i * 3 + 3);
      g.setAttribute('color', new T3.BufferAttribute(col, 3));
    }
    return g;
  }

  function buildCity() {
    const U = City.U, pads = [], builds = [], parks = [], trees = [], F = 4;
    const parkAt = new Set(['2,2', '9,1', '10,5', '15,5', '21,5', '7,14', '12,9', '13,9', '14,12', '3,9', '21,14', '18,10']);
    for (let c = -F; c < City.COLS - 1 + F; c++) for (let r = -F; r < City.ROWS - 1 + F; r++) {
      if (r === City.NORTH - 1) continue; // sungai
      const x = City.X(c) + U / 2, z = City.Z(r) + U / 2, inside = c >= 0 && c < City.COLS - 1 && r >= 0 && r < City.ROWS - 1;
      const style = inside ? City.areaAt(c, r).gaya : 'pinggir', w = U - 2.4;
      if (inside && parkAt.has(c + ',' + r)) {
        parks.push({ x, z, w, h: .35, d: w });
        for (let k = 0; k < 9; k++) { const s = .8 + rnd() * .9; trees.push({ x: x + (rnd() - .5) * w * .8, z: z + (rnd() - .5) * w * .8, y: s * .9, w: s, h: s * 1.2, d: s }); }
        continue;
      }
      pads.push({ x, z, w, h: .3, d: w });
      const [nx, nz, lo, hi] = { rumah: [3, 3, 1.1, 2.4], kedai: [2, 2, 2.2, 5], menara: [2, 2, 9, 31], pangsa: [2, 2, 3, 9], kilang: [1, 2, 3, 6.5], pinggir: [2, 2, 1, 3] }[style];
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        if (rnd() < .07) continue;
        const cw = w / nx, cd = w / nz, bw = cw * (.72 + rnd() * .18), bd = cd * (.72 + rnd() * .18), bx = x - w / 2 + cw * (i + .5), bz = z - w / 2 + cd * (j + .5), h = lo + rnd() ** 1.7 * (hi - lo), s = .82 + rnd() * .3;
        if (h < 6) { builds.push({ x: bx, z: bz, w: bw, h, d: bd, s }); continue; }
        // bangunan tinggi: susunan aras, makin ke atas makin kecil
        let y = 0, k = 1; const seg = 3.1;
        while (y < h) { const sh = Math.min(seg, h - y); builds.push({ x: bx, z: bz, y, w: bw * k, h: Math.max(.6, sh - .35), d: bd * k, s: s * (1 + y * .012) }); y += seg; if (rnd() < .4) k *= .88; }
      }
    }
    boxes(pads, mats.pad); boxes(parks, mats.park); boxes(trees, mats.tree, new T3.IcosahedronGeometry(1, 0));
    bmesh = boxes(builds, mats.build, box(true));
    // jambatan
    boxes(CONFIG.jambatan.flatMap(c => [{ x: City.X(c), z: 0, y: .1, w: 3.4, h: .5, d: City.RIVER - 1 }, { x: City.X(c) - 1.7, z: 0, y: .6, w: .25, h: .6, d: City.RIVER - 1 }, { x: City.X(c) + 1.7, z: 0, y: .6, w: .25, h: .6, d: City.RIVER - 1 }]), mats.lane);
  }

  // Peta sebenar (OpenStreetMap): jalan sebagai jalur, bangunan dinaikkan dari tapaknya, air sebagai poligon.
  function buildReal(geo) {
    const jalur = [];
    for (const w of geo.roads) for (let i = 0; i + 3 < w.length; i += 2) jalur.push(w.slice(i, i + 4));
    const jalan = new T3.InstancedMesh(box(), mats.lane, jalur.length);
    jalur.forEach(([x1, z1, x2, z2], i) => { const l = Math.hypot(x2 - x1, z2 - z1); Q.setFromAxisAngle(Y, -Math.atan2(z2 - z1, x2 - x1)); M.compose(P.set((x1 + x2) / 2, 0, (z1 + z2) / 2), Q, V.set(l + 1, .2, 1.6)); jalan.setMatrixAt(i, M); });
    jalan.frustumCulled = false; scene.add(jalan);

    const pos = [], col = [], air = [];
    const titik = p => { const v = []; for (let i = 0; i < p.length; i += 2) v.push(new T3.Vector2(p[i], p[i + 1])); if (!T3.ShapeUtils.isClockWise(v)) v.reverse(); return v; };
    const tri = (out, a, b, c) => out.push(...a, ...b, ...c);
    for (const { p, h } of geo.buildings) {
      const v = titik(p), s = .82 + rnd() * .3, atas = [s, s, s], bawah = [s * .42, s * .42, s * .42];
      for (const [a, b, c] of T3.ShapeUtils.triangulateShape(v, [])) { tri(pos, [v[a].x, h, v[a].y], [v[b].x, h, v[b].y], [v[c].x, h, v[c].y]); tri(col, atas, atas, atas); }
      for (let i = 0; i < v.length; i++) {
        const a = v[i], b = v[(i + 1) % v.length];
        tri(pos, [a.x, 0, a.y], [b.x, h, b.y], [b.x, 0, b.y]); tri(col, bawah, atas, bawah);
        tri(pos, [a.x, 0, a.y], [a.x, h, a.y], [b.x, h, b.y]); tri(col, bawah, atas, atas);
      }
    }
    for (const p of geo.water) { const v = titik(p); for (const [a, b, c] of T3.ShapeUtils.triangulateShape(v, [])) tri(air, [v[a].x, .12, v[a].y], [v[b].x, .12, v[b].y], [v[c].x, .12, v[c].y]); }
    const mesh = (p, mat, c) => { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); if (c) g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); const m = new T3.Mesh(g, mat); m.frustumCulled = false; scene.add(m); return m; };
    mats.build.side = mats.river.side = T3.DoubleSide;
    bmesh = mesh(pos, mats.build, col); mesh(air, mats.river);
  }

  function dotTexture(kind) {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 64;
    if (kind === 'glow') { const a = g.createRadialGradient(32, 32, 2, 32, 32, 32); a.addColorStop(0, 'rgba(255,255,255,.75)'); a.addColorStop(.35, 'rgba(255,255,255,.22)'); a.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = a; g.fillRect(0, 0, 64, 64); }
    else { g.fillStyle = 'rgba(8,9,11,1)'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 32, 21, 0, 7); g.fill(); }
    return new T3.CanvasTexture(c);
  }
  function points(max, size, tex, blend) {
    const g = new T3.BufferGeometry();
    g.setAttribute('position', new T3.BufferAttribute(new Float32Array(max * 3), 3).setUsage(T3.DynamicDrawUsage));
    g.setAttribute('color', new T3.BufferAttribute(new Float32Array(max * 3), 3).setUsage(T3.DynamicDrawUsage));
    const m = new T3.Points(g, new T3.PointsMaterial({ size, map: tex, vertexColors: true, transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: false, blending: blend, fog: false }));
    m.frustumCulled = false; m.renderOrder = blend === T3.AdditiveBlending ? 8 : 9; scene.add(m); return m;
  }

  function init() {
    if (R || failed) return;
    canvas = document.createElement('canvas'); canvas.className = 'map-canvas'; canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `Peta 3D ${CONFIG.bandar} dengan kedudukan rider secara langsung`);
    labels = document.createElement('div'); labels.className = 'map-labels'; labels.setAttribute('aria-hidden', 'true');
    try { R = new T3.WebGLRenderer({ canvas, antialias: !TELEFON, powerPreference: 'high-performance' }); } catch (e) { failed = true; return; }
    R.setPixelRatio(DPR);
    scene = new T3.Scene(); scene.fog = new T3.Fog('#000', 100, 500);
    cam = new T3.PerspectiveCamera(34, 1, 5, 1500);
    hemi = new T3.HemisphereLight('#dfe6ff', '#30333d', 1); sun = new T3.DirectionalLight('#ffffff', 1); sun.position.set(-90, 150, 60); scene.add(hemi, sun);
    mats = {
      pad: new T3.MeshLambertMaterial(), park: new T3.MeshLambertMaterial(), tree: new T3.MeshLambertMaterial(), lane: new T3.MeshLambertMaterial(),
      build: new T3.MeshLambertMaterial({ vertexColors: true }), road: new T3.MeshBasicMaterial(), river: new T3.MeshBasicMaterial(),
    };
    const ground = (w, d, z, mat, y) => { const m = new T3.Mesh(new T3.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.set(0, y, z); scene.add(m); return m; };
    ground(1400, 1400, 0, mats.road, 0);
    const geo = CONFIG.geo;
    if (!geo) ground(1400, City.RIVER - 2.4, 0, mats.river, .06);
    waves = boxes(Array.from({ length: geo ? 0 : 46 }, () => ({ x: (rnd() - .5) * 420, z: (rnd() - .5) * 13, y: .1, w: 5 + rnd() * 13, h: .02, d: .16 })), new T3.MeshBasicMaterial({ transparent: true, opacity: .7 }));
    if (geo) buildReal(geo); else buildCity();
    routes = new T3.InstancedMesh(box(), new T3.MeshBasicMaterial({ transparent: true, opacity: .8, depthTest: false }), 260);
    routes.setColorAt(0, C.set('#fff')); routes.frustumCulled = false; routes.renderOrder = 5; scene.add(routes);
    glows = points(60, 40, dotTexture('glow'), T3.AdditiveBlending); idles = points(60, 8, dotTexture('dot'), T3.NormalBlending); dots = points(60, 15, dotTexture('dot'), T3.NormalBlending);
    const rg = new T3.RingGeometry(.9, 1, 48); rg.rotateX(-Math.PI / 2);
    for (const h of Sim.S.hubs) for (const k of [0, 1]) { const m = new T3.Mesh(rg, new T3.MeshBasicMaterial({ transparent: true, depthTest: false })); m.position.set(h.x, .5, h.z); m.userData.k = k; m.renderOrder = 6; scene.add(m); pulse.push(m); }
    ring = new T3.Mesh(rg, new T3.MeshBasicMaterial({ transparent: true, depthTest: false })); ring.renderOrder = 7; ring.visible = false; scene.add(ring);

    const tag = (cls, text, x, z, y = 1) => { const e = document.createElement('span'); e.className = 'tag ' + cls; e.textContent = text; labels.append(e); const t = { e, x, y, z }; tags.push(t); return t; };
    if (geo) {
      for (const a of CONFIG.kawasan) tag('area', a.nama, a.c[0], a.r[0], 4);
      const c = document.createElement('span'); c.className = 'osm'; c.textContent = '© penyumbang OpenStreetMap'; labels.append(c);
    } else {
      for (const a of CONFIG.kawasan) tag('area', a.nama, (City.X(a.c[0]) + City.X(a.c[1])) / 2, City.Z(a.r[0]) + (City.Z(a.r[1]) - City.Z(a.r[0])) * .82, 4);
      tag('river', CONFIG.sungai, City.X(1.4), 0);
    }
    for (const h of Sim.S.hubs) tag('hub', '', h.x, h.z, 9).hub = h.id;
    tags.sel = tag('sel', '', 0, 0, 5);
    bindInput(); setTheme(document.documentElement.dataset.theme || 'dark');
    new IntersectionObserver(e => visible = e[e.length - 1].isIntersecting).observe(canvas);
    canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  }

  function setTheme(name) {
    theme = THEMES[name] || THEMES.dark; if (!R) return;
    scene.background = new T3.Color(theme.bg); scene.fog.color.set(theme.bg);
    for (const k of ['pad', 'park', 'tree', 'lane', 'build', 'road', 'river']) mats[k].color.set(theme[k]);
    waves.material.color.set(theme.wave); hemi.intensity = theme.hemi; sun.intensity = theme.sun;
    glows.material.opacity = theme.glow; glows.material.blending = name === 'light' ? T3.NormalBlending : T3.AdditiveBlending; glows.material.needsUpdate = true;
    pulse.forEach(p => p.material.color.set(theme.dots.deliver)); ring.material.color.set(name === 'light' ? '#14160f' : '#ffffff');
  }

  // ---- kawalan: seret = pusing, dua jari = zum dan gerak, Shift/klik kanan = gerak ----
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function bindInput() {
    const pt = new Map(); let moved = 0, pinch = 0, mid = null;
    const pan = (dx, dy) => { const k = goal.dist / 620, s = Math.sin(goal.az), c = Math.cos(goal.az); goal.tx = clamp(goal.tx - (dx * c + dy * s) * k, -125, 125); goal.tz = clamp(goal.tz - (-dx * s + dy * c) * k, -95, 95); follow = null; };
    canvas.addEventListener('pointerdown', e => { pt.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pt.size === 1) moved = 0; pinch = 0; mid = null; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      const p = pt.get(e.pointerId);
      if (!p) { if (e.pointerType === 'mouse') canvas.style.cursor = hit(e) ? 'pointer' : 'grab'; return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (pt.size === 2) {
        const [a, b] = [...pt.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (pinch) { zoom(pinch / d); pan(m.x - mid.x, m.y - mid.y); } pinch = d; mid = m;
      } else if (e.shiftKey || e.buttons === 2 || (flat && e.pointerType === 'mouse')) pan(dx, dy);
      else { goal.az -= dx * .005; if (!flat) goal.pol = clamp(goal.pol - dy * .004, .2, 1.32); }
    });
    const up = e => { if (pt.delete(e.pointerId) && e.type === 'pointerup' && moved < 6) { const id = hit(e); onPick(id); } pinch = 0; mid = null; };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    // di papan pemuka, tatal biasa menatal halaman; Ctrl/⌘ + tatal mengezum
    canvas.addEventListener('wheel', e => { if (mode === 'full' || e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(Math.exp(e.deltaY * (e.ctrlKey ? .008 : .0012))); } }, { passive: false });
    canvas.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[e.key];
      if (k) { e.preventDefault(); pan(-k[0], -k[1]); } else if (e.key === '+' || e.key === '=') zoom(.8); else if (e.key === '-') zoom(1.25);
    });
  }
  function hit(e) {
    const b = canvas.getBoundingClientRect(); let best = null, d = e.pointerType === 'touch' ? 30 : 18;
    for (const r of Sim.S.riders) if (r.state !== 'off') { const p = project(r.x, 1.2, r.z), k = Math.hypot(p.x - (e.clientX - b.left), p.y - (e.clientY - b.top)); if (p.ok && k < d) { d = k; best = r.id; } }
    return best;
  }
  function project(x, y, z) { P.set(x, y, z).project(cam); return { x: (P.x + 1) / 2 * host.clientWidth, y: (1 - P.y) / 2 * host.clientHeight, ok: P.z < 1 }; }

  function zoom(f) { goal.dist = clamp(goal.dist * f, 45, 420); }
  function toggleFlat() { flat = !flat; goal.pol = flat ? .02 : VIEW[mode].pol; if (flat) goal.az = 0; return flat; }
  function reset() { follow = null; flat = false; goal = { ...VIEW[mode] }; if (host && host.clientWidth < 520) goal.dist *= mode === 'full' ? 1.2 : .95; }
  function track(id) { follow = id; if (id) goal.dist = Math.min(goal.dist, 105); }

  function mount(el, m, pick) {
    init(); host = el; onPick = pick || (() => {});
    if (failed) { el.innerHTML = '<p class="map-fail">Peta 3D perlukan WebGL, tetapi pelayar ini tidak menyokongnya. Halaman lain masih berfungsi seperti biasa.</p>'; return; }
    el.append(canvas, labels); canvas.style.touchAction = m === 'full' ? 'none' : 'pan-y';
    if (m !== mode) { mode = m; } reset(); cur = { ...goal, dist: goal.dist * 1.25, az: goal.az - .25 }; visible = true;
  }
  function unmount() { if (host) { canvas?.remove(); labels?.remove(); } host = null; }

  function setDot(i, r, col, layers) {
    for (const p of layers) { const a = p.geometry.attributes; a.position.setXYZ(i, r.x, 1.2, r.z); a.color.setXYZ(i, col.r, col.g, col.b); }
  }
  let fit = '', time = 0;
  const cols = {};
  let simpanan = 0;
  function frame(dt, opt = {}) {
    if (!host || !R || (!visible && !opt.force)) return;
    // telefon: lukis 30 bingkai sesaat sahaja, jimat bateri dan tidak tersekat
    if (TELEFON && !opt.force && (simpanan += dt) < 1 / 31) return;
    if (TELEFON && !opt.force) { dt = simpanan; simpanan = 0; }
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    if (fit !== mode + w + 'x' + h) {
      fit = mode + w + 'x' + h; R.setSize(w, h, false); cam.aspect = w / h;
      // Peta Langsung: tengah pandangan dialih supaya tidak terlindung senarai rider
      if (mode === 'full') cam.setViewOffset(w, h, w > 760 ? -155 : 0, w > 760 ? 0 : h * .16, w, h); else cam.clearViewOffset();
      cam.updateProjectionMatrix();
    }
    time += dt;
    const fr = follow && Sim.rider(follow); if (fr) { goal.tx = fr.x; goal.tz = fr.z; }
    const k = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1 - Math.exp(-dt * 5);
    for (const q in cur) cur[q] += (goal[q] - cur[q]) * k;
    const sp = Math.sin(cur.pol), y = Math.cos(cur.pol) * cur.dist;
    cam.position.set(cur.tx + Math.sin(cur.az) * sp * cur.dist, Math.max(4, y), cur.tz + Math.cos(cur.az) * sp * cur.dist); cam.lookAt(cur.tx, 0, cur.tz);
    scene.fog.near = cur.dist * 1.02; scene.fog.far = cur.dist * 2.25;
    bmesh.scale.y += ((flat ? .15 : 1) - bmesh.scale.y) * k;
    waves.position.x = (time * 1.6) % 24;

    const hub = opt.hub || 'all', sel = opt.sel; let i = 0, m = 0, n = 0;
    for (const s in theme.dots) (cols[s] ||= new T3.Color()).set(theme.dots[s]);
    const idle = {};
    for (const r of Sim.S.riders) {
      if (r.state === 'off') continue;
      const on = (hub === 'all' || r.hub === hub) && (!opt.state || opt.state === r.state) || r.id === sel, col = C.copy(cols[r.state]); if (!on) col.lerp(PAD.set(theme.pad), .8);
      let pos = r;
      if (r.state === 'hub') { const q = idle[r.hub] = (idle[r.hub] || 0) + 1, a = q * 2.4; pos = { x: r.x + Math.cos(a) * 3.1, z: r.z + Math.sin(a) * 3.1 }; setDot(m++, pos, col, [idles]); }
      else setDot(i++, pos, col, [dots, glows]);
      if (!r.path || !on) continue;
      // baki laluan sahaja
      const { p, s } = r.path; let from = City.at(r.path, r.d);
      for (let j = 1; j < p.length && n < 260; j++) if (s[j] > r.d) {
        const a = from, b = p[j], t = r.id === sel ? 1.5 : .75; from = b;
        Q.setFromAxisAngle(Y, -Math.atan2(b.z - a.z, b.x - a.x));
        M.compose(P.set((a.x + b.x) / 2, .5, (a.z + b.z) / 2), Q, V.set(Math.hypot(b.x - a.x, b.z - a.z) + t, .05, t));
        routes.setMatrixAt(n, M); routes.setColorAt(n++, C.copy(cols[r.state]).lerp(scene.background, r.id === sel ? 0 : (r.state === 'return' ? .62 : .42) * (theme.fade || 1)));
      }
    }
    for (const p of [dots, glows, idles]) { p.geometry.setDrawRange(0, p === idles ? m : i); p.geometry.attributes.position.needsUpdate = p.geometry.attributes.color.needsUpdate = true; }
    routes.count = n; routes.instanceMatrix.needsUpdate = routes.instanceColor.needsUpdate = true;
    pulse.forEach(m => { const f = m.userData.k ? (time * .45) % 1 : 0, s = m.userData.k ? 4 + f * 9 : 4.4; m.scale.set(s, 1, s); m.material.opacity = m.userData.k ? (1 - f) * .5 : .75; });
    const sr = sel && Sim.rider(sel); ring.visible = !!sr && sr.state !== 'off';
    if (ring.visible) { const s = 2.6 + Math.sin(time * 4) * .3; ring.position.set(sr.x, .8, sr.z); ring.scale.set(s, 1, s); }
    R.render(scene, cam);

    for (const t of tags) {
      if (t.hub) { const free = Sim.S.riders.filter(r => r.hub === t.hub && r.state === 'hub').length, s = `${t.hub} · ${free} bebas`; if (t.e.textContent !== s) t.e.textContent = s; }
      if (t === tags.sel) { t.e.hidden = !ring.visible; if (!ring.visible) continue; t.x = sr.x; t.z = sr.z; const s = Sim.first(sr.name); if (t.e.textContent !== s) t.e.textContent = s; }
      const p = project(t.x, t.y, t.z), near = t.hub && p.x > -20 && p.x < host.clientWidth + 20 ? 56 : 0, cut = t.e.classList.contains('area') && (p.x < 46 || p.x > host.clientWidth - 46), far = cam.position.distanceTo(V.set(t.x, 0, t.z)) > scene.fog.far * .8;
      t.e.style.transform = `translate(-50%,-50%) translate(${(near ? clamp(p.x, near, host.clientWidth - near) : p.x).toFixed(1)}px,${p.y.toFixed(1)}px)`; t.e.style.opacity = !p.ok || far || cut ? 0 : '';
    }
  }
  return { mount, unmount, frame, zoom, toggleFlat, reset, track, setTheme, get flat() { return flat; }, get following() { return follow; } };
})();
