// Jana templates/index.json daripada senarai T dalam templat.html (rujukan untuk AI & manusia).
import fs from 'fs';
const src = fs.readFileSync(new URL('../templat.html', import.meta.url), 'utf8');
const C = eval('(' + src.match(/const C=(\{[^;]*\});/)[1] + ')');
const T = eval(src.match(/const T=(\[[\s\S]*?\n\]);/)[1]);
const KIT = { restoran: 'php-kit/restoran', korporat: 'php-kit/korporat', homestay: 'php-kit/homestay', 'penuh-gerak': 'php-kit/gerak' };
const base = 'https://cw-fyp.github.io/katalog-efek-html/templates/';
const raw = 'https://raw.githubusercontent.com/CW-Fyp/katalog-efek-html/main/templates/';
const out = {
  arahan: 'Bila pengguna beri pautan mana-mana templat: hasil akhir sebiji macam asal, tukar maklumat sahaja. Lihat GUNA-TEMPLAT.md.',
  jumlah: T.length,
  templat: T.map(([f, nama, kat, gaya, des, ciri, warna]) => ({ fail: f, nama, kategori: C[kat] || kat, gaya, penerangan: des, ciri, warna,
    pautan: base + f + '.html', asal_raw: raw + f + '.html', thumbnail: base + 'thumbs/' + f + '.jpg', ...(KIT[f] ? { kit_php: KIT[f] + '/' } : {}) }))
};
fs.writeFileSync(new URL('../templates/index.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(out.jumlah, 'templat → templates/index.json');
