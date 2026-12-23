/* ===== Katalog: label, senarai kategori, tapisan, jeda di luar skrin ===== */
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const BEBAN = { g: 'Ringan', y: 'Sederhana', r: 'Berat' };
const GPU = { 1: 'Rendah', 2: 'Sederhana', 3: 'Tinggi' };

const items = $$('.fx');
const cats = $$('.cat');

/* 1. Label pada setiap efek (dibaca dari data-*) */
items.forEach(el => {
  const b = el.dataset.b, g = +el.dataset.g;
  const bars = [1, 2, 3].map(i => `<i class="${i <= g ? 'on' : ''}"></i>`).join('');
  const tags = document.createElement('div');
  tags.className = 'tags';
  tags.innerHTML =
    `<span class="t ${b}">${BEBAN[b]}</span>` +
    `<span class="t gpu">GPU ${GPU[g]} ${bars}</span>` +
    `<span class="t">${el.dataset.k}</span>` +
    `<span class="t js">${el.dataset.js ? 'Perlu JS' : 'CSS/HTML sahaja'}</span>` +
    (el.dataset.new ? '<span class="t new">Baru</span>' : '');
  el.querySelector('.info h4').after(tags);
});

/* 2. Statistik atas */
const cnt = (sel) => items.filter(sel).length;
$('#stats').innerHTML =
  `<span><b>${items.length}</b> efek</span><span><b>${cats.length}</b> kategori</span>` +
  `<span><b>${cnt(e => e.dataset.b === 'g')}</b> ringan</span>` +
  `<span><b>${cnt(e => e.dataset.b === 'y')}</b> sederhana</span>` +
  `<span><b>${cnt(e => e.dataset.b === 'r')}</b> berat</span>` +
  `<span><b>${cnt(e => e.dataset.g === '3')}</b> GPU tinggi</span>`;

/* 3. Senarai kategori + pilihan dropdown */
const sel = $('#fcat');
$('#catgrid').innerHTML = cats.map(c => {
  const fx = $$('.fx', c), n = fx.length;
  sel.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.dataset.name}</option>`);
  const b = k => fx.filter(e => e.dataset.b === k).length, w = [['g', 'ringan'], ['y', 'sederhana'], ['r', 'berat']];
  return `<a class="catcard" href="#${c.id}" data-cat="${c.id}"><b>${c.dataset.name}</b><small>${c.dataset.desc}</small>
    <div class="nisbah" aria-hidden="true">${w.map(([k]) => b(k) ? `<i class="${k}" style="flex:${b(k)}"></i>` : '').join('')}</div>
    <div class="n"><span>${n} efek</span>${w.map(([k, t]) => b(k) ? `<span><i class="${k}"></i>${b(k)} ${t}</span>` : '').join('')}</div></a>`;
}).join('');
cats.forEach(c => c.querySelector('h2').insertAdjacentHTML('beforeend', `<small data-c></small>`));

/* 4. Tapisan */
const state = { b: 'all', g: 'all', cat: 'all' };
function apply() {
  let shown = 0;
  items.forEach(el => {
    const ok = (state.b === 'all' || el.dataset.b === state.b) &&
               (state.g === 'all' || el.dataset.g === state.g) &&
               (state.cat === 'all' || el.closest('.cat').id === state.cat);
    el.classList.toggle('hide', !ok);
    if (ok) shown++;
  });
  cats.forEach(c => {
    const v = $$('.fx:not(.hide)', c).length, t = $$('.fx', c).length;
    c.classList.toggle('hide', v === 0);
    c.querySelector('[data-c]').textContent = v === t ? `${t} efek` : `${v} daripada ${t} efek`;
  });
  $('#count').innerHTML = `Papar <b>${shown}</b> / ${items.length} efek` +
    (state.b !== 'all' || state.g !== 'all' || state.cat !== 'all' ? ` · <button class="reset" data-reset>Reset</button>` : '');
  $('#empty').classList.toggle('show', shown === 0);
  $('#filters').dataset.count = `Papar ${shown} / ${items.length} efek · geser ke tepi untuk tapisan lain`;
}
$$('.fg[data-f]').forEach(g => g.addEventListener('click', e => {
  const btn = e.target.closest('.fb'); if (!btn) return;
  $$('.fb', g).forEach(x => x.classList.toggle('on', x === btn));
  state[g.dataset.f] = btn.dataset.v; apply();
}));
sel.addEventListener('change', () => { state.cat = sel.value; apply(); if (sel.value !== 'all') document.getElementById(sel.value).scrollIntoView(); });
document.addEventListener('click', e => {
  if (!e.target.closest('[data-reset]')) return;
  Object.assign(state, { b: 'all', g: 'all', cat: 'all' }); sel.value = 'all';
  $$('.fg[data-f]').forEach(g => $$('.fb', g).forEach(x => x.classList.toggle('on', x.dataset.v === 'all')));
  apply();
});
/* Klik kad kategori: tunjuk kategori itu jika sedang ditapis lain */
$('#catgrid').addEventListener('click', e => {
  const a = e.target.closest('.catcard'); if (!a) return;
  if (state.cat !== 'all' && state.cat !== a.dataset.cat) { state.cat = 'all'; sel.value = 'all'; apply(); }
});
apply();

/* 5. Ketik = toggle untuk demo hover (mesra telefon) */
$$('.demo.tap').forEach(d => d.addEventListener('click', e => { if (!e.target.closest('button,input,a')) d.classList.toggle('on'); }));

/* 6. Jeda animasi yang tak kelihatan */
const visible = new WeakMap();
const io = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('off', !e.isIntersecting);
  visible.set(e.target, e.isIntersecting);
}), { rootMargin: '120px' });
items.forEach(el => { el.classList.add('off'); io.observe(el); });
/* Dipakai oleh demos.js untuk gelung canvas/WebGL */
window.isShown = el => visible.get(el.closest('.fx')) === true && !el.closest('.fx').classList.contains('hide');
