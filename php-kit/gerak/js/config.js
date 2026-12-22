// Semua yang biasa ditukar ada dalam fail ini: jenama, bandar, hab, kawasan, produk.
const CONFIG = {
  jenama: 'Gerak',
  pengguna: 'Admin',
  bandar: 'Teluk Permai',
  sungai: 'Sungai Serai',
  matawang: 'RM',
  awalan: 'GK',          // awalan nombor pesanan, contoh GK-48210
  jamMula: 12 * 60,      // jam simulasi bermula (minit selepas tengah malam)
  janjiMinit: 20,        // janji masa penghantaran
  upahHantar: 4.5,       // upah rider bagi satu penghantaran

  // syer = bahagian pesanan (jumlah semua = 1)
  // c = lajur jalan (0-24), r = baris jalan (0-7 utara sungai, 8-16 selatan sungai)
  hab: [
    { id: 'KTL', nama: 'Kota Lama', c: 8, r: 4, syer: .26 },
    { id: 'BKH', nama: 'Bukit Hijau', c: 19, r: 3, syer: .27 },
    { id: 'PSB', nama: 'Pasar Besar', c: 5, r: 12, syer: .25 },
    { id: 'TKN', nama: 'Taman Teknologi', c: 19, r: 12, syer: .22 },
  ],
  kawasan: [
    { id: 'desa', nama: 'Desa Damai', c: [0, 5], r: [0, 7], gaya: 'rumah', syer: .08 },
    { id: 'kota', nama: 'Kota Lama', c: [6, 11], r: [0, 7], gaya: 'kedai', syer: .12 },
    { id: 'pusat', nama: 'Pusat Bandar', c: [12, 17], r: [0, 7], gaya: 'menara', syer: .18 },
    { id: 'bukit', nama: 'Bukit Hijau', c: [18, 24], r: [0, 7], gaya: 'pangsa', syer: .16 },
    { id: 'pasar', nama: 'Pasar Besar', c: [0, 8], r: [8, 16], gaya: 'kedai', syer: .18 },
    { id: 'tepi', nama: 'Tepi Sungai', c: [9, 16], r: [8, 16], gaya: 'pangsa', syer: .14 },
    { id: 'tekno', nama: 'Taman Teknologi', c: [17, 24], r: [8, 16], gaya: 'kilang', syer: .14 },
  ],
  jambatan: [4, 11, 18],

  produk: [
    { id: 'telur', nama: 'Telur Gred A, 10 biji', harga: 5.9 },
    { id: 'susu', nama: 'Susu segar 1L', harga: 8.5 },
    { id: 'roti', nama: 'Roti putih', harga: 3.8 },
    { id: 'beras', nama: 'Beras wangi 1kg', harga: 7.2 },
    { id: 'ayam', nama: 'Dada ayam 500g', harga: 9.9 },
    { id: 'ikan', nama: 'Ikan kembung 500g', harga: 8.9 },
    { id: 'bayam', nama: 'Bayam seikat', harga: 1.9 },
    { id: 'pisang', nama: 'Pisang berangan', harga: 4.5 },
    { id: 'tomato', nama: 'Tomato 500g', harga: 2.9 },
    { id: 'bawang', nama: 'Bawang besar 500g', harga: 2.6 },
    { id: 'mi', nama: 'Mi segera, 5 bungkus', harga: 5.4 },
    { id: 'kopi', nama: 'Kopi 3 dalam 1', harga: 11.9 },
    { id: 'minyak', nama: 'Minyak masak 1L', harga: 6.9 },
    { id: 'air', nama: 'Air mineral 1.5L', harga: 2.2 },
  ],
};
