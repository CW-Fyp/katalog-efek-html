CREATE TABLE rumah (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alamat TEXT NOT NULL, jenis TEXT NOT NULL DEFAULT 'Teres', bilik INTEGER NOT NULL DEFAULT 3,
  sewa REAL NOT NULL CHECK (sewa >= 0), nota TEXT NOT NULL DEFAULT ''
);
CREATE TABLE penyewa (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  rumah_id INTEGER NOT NULL REFERENCES rumah(id),
  nama TEXT NOT NULL, tel TEXT NOT NULL DEFAULT '',
  mula TEXT NOT NULL, tamat TEXT NOT NULL, deposit REAL NOT NULL DEFAULT 0,
  aktif INTEGER NOT NULL DEFAULT 1,
  CHECK (tamat > mula)
);
-- Satu penyewa aktif sahaja bagi satu rumah: pangkalan data menjamin, bukan sekadar borang.
CREATE UNIQUE INDEX ux_rumah_aktif ON penyewa(rumah_id) WHERE aktif = 1;
CREATE TABLE bayaran (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  penyewa_id INTEGER NOT NULL REFERENCES penyewa(id),
  bulan TEXT NOT NULL, jumlah REAL NOT NULL CHECK (jumlah > 0),
  tarikh TEXT NOT NULL, kaedah TEXT NOT NULL DEFAULT 'Pindahan bank',
  UNIQUE (penyewa_id, bulan)
);
CREATE TABLE aduan (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  rumah_id INTEGER NOT NULL REFERENCES rumah(id),
  tajuk TEXT NOT NULL, butiran TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Baru' CHECK (status IN ('Baru','Dibaiki','Selesai')),
  kos REAL NOT NULL DEFAULT 0, tarikh TEXT NOT NULL, selesai TEXT
);
