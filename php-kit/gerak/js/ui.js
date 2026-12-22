// Alat bantu paparan: morph DOM, format, komponen kecil dan carta. Semua fungsi pulangkan HTML.
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const num = (n, d = 0) => Number(n).toLocaleString('en-MY', { minimumFractionDigits: d, maximumFractionDigits: d });
const rm = (n, d = 0) => `${CONFIG.matawang} ${num(n, d)}`;
const compact = n => n >= 1e4 ? +(n / 1e3).toFixed(1) + 'K' : num(n, n % 1 ? 1 : 0);
const SENTUH = matchMedia('(pointer: coarse)').matches;
const jam = t => { t = ((Math.floor(t) % 1440) + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
const HARI = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'], BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const tarikh = d => `${d.getDate()} ${BULAN[d.getMonth()]}`;
const area = id => CONFIG.kawasan.find(a => a.id === id).nama;
const seg = m => m < 1 ? '<1 min' : Math.round(m) + ' min';

const STATE = { new: ['Baharu', 'c1'], packing: ['Dibungkus', 'c2'], ready: ['Siap', 'c3'], way: ['Dalam perjalanan', 'c4'], done: ['Sampai', 'c0'] };
const RSTATE = { deliver: ['Menghantar', 'c4'], pickup: ['Ambil pesanan', 'c2'], return: ['Balik ke hab', 'c3'], hub: ['Di hab', 'c0'], off: ['Luar syif', 'cx'] };

// ---- morph: kemas kini DOM sedia ada tanpa membuang fokus, tatal atau animasi CSS ----
function morph(el, html) { const t = document.createElement('template'); t.innerHTML = html; kids(el, t.content); }
function kids(a, b) {
  const keyed = new Map(); for (const n of a.children) if (n.dataset.k) keyed.set(n.dataset.k, n);
  let cur = a.firstChild;
  for (const nb of [...b.childNodes]) {
    const k = nb.dataset?.k, m = k ? keyed.get(k) : cur;
    if (m && m.nodeName === nb.nodeName && m.dataset?.k === k) { if (m !== cur) a.insertBefore(m, cur); else cur = cur.nextSibling; same(m, nb); }
    else a.insertBefore(nb, cur);
  }
  while (cur) { const n = cur.nextSibling; cur.remove(); cur = n; }
}
function same(a, b) {
  if (a.nodeType !== 1) { if (a.data !== b.data) a.data = b.data; return; }
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  if (a.dataset.keep !== undefined) return;
  if (a.nodeName === 'INPUT') { if (a.type === 'checkbox') a.checked = b.hasAttribute('checked'); else if (a !== document.activeElement) a.value = b.getAttribute('value') || ''; return; }
  if (a.nodeName === 'SELECT') { if (a !== document.activeElement) { const v = b.value; kids(a, b); a.value = v; } return; }
  kids(a, b);
}

// ---- komponen ----
const hue = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
const initials = n => { const w = n.split(' '); return (w[0][0] + (w[1] ? w[1][0] : '')).toUpperCase(); };
const avatar = (n, dot) => `<span class="av" style="--h:${hue(n)}" aria-hidden="true">${esc(initials(n))}${dot ? `<i class="dot ${dot}"></i>` : ''}</span>`;
const chip = ([label, c]) => `<span class="chip"><i class="dot ${c}"></i>${label}</span>`;
const head = (title, sub = '', right = '') => `<header class="card-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;
const stat = (icon, label, value, foot, hot) => `<section class="card stat"><span class="sq${hot ? ' hot' : ''}">${ico(icon)}</span><p class="lbl">${label}</p><p class="big">${value}</p><p class="foot">${foot}</p></section>`;
const delta = (v, goodUp = true, unit = '%') => { const up = v >= 0, good = up === goodUp; return `<span class="delta ${Math.abs(v) < .05 ? '' : good ? 'good' : 'bad'}">${ico(up ? 'up' : 'down')}${num(Math.abs(v), 1)}${unit}</span>`; };
const toggle = (act, on, label) => `<button class="sw" role="switch" aria-checked="${on}" aria-label="${esc(label)}" data-act="${act}"><i></i></button>`;
const segmented = (act, items, cur, label) => `<div class="segc" role="group" aria-label="${esc(label)}">${items.map(([v, t]) => `<button data-act="${act}:${v}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
const searchBox = (id, value, ph) => `<label class="find">${ico('search')}<input type="search" data-in="${id}" value="${esc(value)}" placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="off"></label>`;
const meter = (f, cls = '', label = '') => `<span class="meter ${cls}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><i style="width:${(Math.min(1, Math.max(0, f)) * 100).toFixed(1)}%"></i></span>`;
const empty = (t, s = '') => `<div class="empty"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>`;

// angka bergolek; lebar ikut setiap angka dalam fon Onest supaya "1" tidak nampak renggang
const DW = [.661, .386, .562, .611, .636, .615, .624, .511, .625, .621];
function roll(text) {
  return `<span class="roll" role="text" aria-label="${esc(text)}">${[...text].map((c, i, a) => /\d/.test(c) ? `<span class="rd" data-k="${a.length - i}" aria-hidden="true" style="width:${DW[c]}em"><i style="transform:translateY(-${c}0%)">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</i></span>` : `<span data-k="${a.length - i}" aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</span>`;
}

// ---- carta ----
const stack = parts => { const tot = parts.reduce((s, p) => s + p.v, 0) || 1; return `<div class="stack" role="img" aria-label="${parts.map(p => `${p.t} ${p.v}`).join(', ')}">${parts.filter(p => p.v).map(p => `<span data-k="${p.c}" class="${p.c}" style="flex-grow:${p.v}" data-tip="${esc(p.t)}: ${p.v} (${Math.round(p.v / tot * 100)}%)">${p.big ? `<b>${p.v}</b>` : ''}</span>`).join('')}</div>`; };
const legend = items => `<ul class="legend">${items.map(([c, t, v]) => `<li><i class="dot ${c}"></i>${t}${v === undefined ? '' : `<b>${v}</b>`}</li>`).join('')}</ul>`;

function curve(pts) { // Catmull-Rom → Bezier
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) { const p = pts[Math.max(0, i - 1)], a = pts[i], b = pts[i + 1], n = pts[Math.min(pts.length - 1, i + 2)]; d += `C${(a[0] + (b[0] - p[0]) / 6).toFixed(2)},${(a[1] + (b[1] - p[1]) / 6).toFixed(2)} ${(b[0] - (n[0] - a[0]) / 6).toFixed(2)},${(b[1] - (n[1] - a[1]) / 6).toFixed(2)} ${b[0].toFixed(2)},${b[1].toFixed(2)}`; }
  return d;
}
function spark(vals, label) {
  const mx = Math.max(...vals, 1), pts = vals.map((v, i) => [i / Math.max(1, vals.length - 1) * 100, 38 - v / mx * 34]), d = curve(pts), l = pts[pts.length - 1];
  return `<div class="spark" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 100 42" preserveAspectRatio="none"><path class="a" d="${d}L100,42L0,42Z"/><path class="l" d="${d}"/></svg><i style="left:${l[0]}%;top:${l[1] / 42 * 100}%"></i></div>`;
}
const nice = m => { const p = 10 ** Math.floor(Math.log10(m || 1)), f = m / p; return [1, 2, 3, 4, 5, 6, 8, 10].find(k => f <= k) * p; };
const yaxis = (mx, fmt = compact) => `<div class="yax" aria-hidden="true">${[1, .5, 0].map(f => `<span style="bottom:${f * 100}%">${fmt(mx * f)}</span>`).join('')}</div>`;

// lajur: bars = [{v, ghost, tip, x, c}]
function columns(bars, { max, label, cls = '', axis = true, ref, fmt } = {}) {
  const mx = max || nice(Math.max(...bars.map(b => Math.max(b.v, b.ghost || 0)), 1));
  return `<figure class="cols ${cls}" role="img" aria-label="${esc(label)}">${axis ? yaxis(mx, fmt) : ''}<div class="plot">${axis ? '<i class="gl" style="bottom:100%"></i><i class="gl" style="bottom:50%"></i>' : ''}
    ${bars.map(b => `<div class="col" data-tip="${esc(b.tip)}">${b.ghost !== undefined ? `<i class="gh" style="height:${b.ghost / mx * 100}%"></i>` : ''}<i class="br ${b.c || ''}" style="height:${b.v / mx * 100}%"></i></div>`).join('')}
    ${ref ? `<div class="ref" style="left:${ref.at * 100}%"><span>${ref.t}</span></div>` : ''}</div>
    ${axis ? `<div class="xax" aria-hidden="true">${bars.map(b => `<span>${b.x ?? ''}</span>`).join('')}</div>` : ''}</figure>`;
}
function lines(cur, prev, { label, tips, xs }) {
  const mx = nice(Math.max(...cur, ...prev)), n = cur.length, y = v => 100 - v / mx * 100, pt = a => a.map((v, i) => [(i + .5) / n * 100, y(v)]), c = pt(cur), d = curve(c);
  return `<figure class="cols line" role="img" aria-label="${esc(label)}">${yaxis(mx)}<div class="plot"><i class="gl" style="bottom:100%"></i><i class="gl" style="bottom:50%"></i>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="a" d="${d}L${c[n - 1][0]},100L${c[0][0]},100Z"/><path class="p" d="${curve(pt(prev))}"/><path class="l" d="${d}"/></svg>
    ${cur.map((v, i) => `<div class="hit" data-tip="${esc(tips[i])}"><i style="top:${y(v)}%"></i></div>`).join('')}</div>
    <div class="xax sparse" aria-hidden="true">${xs.map(([i, t]) => `<span style="left:${(i + .5) / n * 100}%">${t}</span>`).join('')}</div></figure>`;
}
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(2)},${y0.toFixed(2)}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`; };
function donut(parts, center, sub, label) {
  const tot = parts.reduce((s, p) => s + p.v, 0) || 1; let a = -Math.PI / 2;
  const live = parts.filter(p => p.v), gap = live.length > 1 ? .07 : 0;
  return `<div class="donut" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="48"/>${live.map(p => { const w = p.v / tot * Math.PI * 2, d = live.length === 1 ? arc(60, 60, 48, a, a + 6.2830) : arc(60, 60, 48, a + gap / 2, a + Math.max(gap, w) - gap / 2); a += w; return `<path data-k="${p.c}" class="${p.c}" d="${d}" data-tip="${esc(p.t)}: ${p.v}"/>`; }).join('')}</svg><p><b>${center}</b><span>${sub}</span></p></div>`;
}
const ringPct = (v, label) => { const L = 2 * Math.PI * 48; return `<div class="ring" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="48"/><circle class="v" cx="60" cy="60" r="48" stroke-dasharray="${(L * v / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 60 60)"/></svg></div>`; };
function gauge(v, promise) {
  const max = Math.max(30, promise * 1.5), N = 45, A0 = Math.PI, ang = m => A0 + Math.min(1, m / max) * Math.PI; let t = '';
  for (let i = 0; i <= N; i++) { const a = A0 + i / N * Math.PI, c = Math.cos(a), s = Math.sin(a); t += `<line class="${i / N <= v / max ? 'on' : ''}" x1="${(100 + 74 * c).toFixed(1)}" y1="${(100 + 74 * s).toFixed(1)}" x2="${(100 + 88 * c).toFixed(1)}" y2="${(100 + 88 * s).toFixed(1)}"/>`; }
  const p = ang(promise), c = Math.cos(p), s = Math.sin(p);
  return `<div class="gauge" role="img" aria-label="Purata ${num(v, 1)} minit berbanding janji ${promise} minit"><svg viewBox="0 0 200 112">${t}<line class="pr" x1="${100 + 68 * c}" y1="${100 + 68 * s}" x2="${100 + 93 * c}" y2="${100 + 93 * s}"/><path class="nd" style="transform:rotate(${(Math.min(1, v / max) * 180 - 90).toFixed(1)}deg)" d="M98.4,68L100,31L101.6,68Z"/></svg><p><b>${num(v, 1)}</b><span>minit</span></p></div>`;
}

// ---- petua bila tuding / sentuh ----
const Tip = (() => {
  const el = document.createElement('div'); el.id = 'tip'; el.hidden = true; el.setAttribute('role', 'tooltip');
  const show = e => {
    const t = e.target.closest?.('[data-tip]'); if (!t) { el.hidden = true; return; }
    el.textContent = t.dataset.tip; el.hidden = false; (t.closest('dialog') || document.body).append(el);
    const b = t.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, side = t.closest('.rail');
    const x = side ? b.right + 10 : b.left + b.width / 2 - w / 2, y = side ? b.top + b.height / 2 - h / 2 : b.top - h - 8;
    el.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px'; el.style.top = (y < 8 ? b.bottom + 8 : y) + 'px';
  };
  addEventListener('pointerover', show); addEventListener('focusin', e => e.target.matches?.(':focus-visible') && show(e));
  addEventListener('scroll', () => el.hidden = true, true); addEventListener('pointerleave', () => el.hidden = true);
  return { hide: () => el.hidden = true };
})();
