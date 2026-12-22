CREATE TABLE rider (id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, zon TEXT NOT NULL DEFAULT '', tel TEXT NOT NULL DEFAULT '', aktif INTEGER NOT NULL DEFAULT 1);
CREATE TABLE bungkusan (
  id INTEGER PRIMARY KEY AUTOINCREMENT, awb TEXT NOT NULL UNIQUE,
  pengirim TEXT NOT NULL, penerima TEXT NOT NULL, tel_penerima TEXT NOT NULL DEFAULT '', alamat TEXT NOT NULL,
  berat REAL NOT NULL CHECK (berat > 0), cod REAL NOT NULL DEFAULT 0 CHECK (cod >= 0), yuran REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Dicipta' CHECK (status IN ('Dicipta','Diambil','Di hab','Dalam penghantaran','Dihantar','Dipulangkan')),
  rider_id INTEGER REFERENCES rider(id), gagal INTEGER NOT NULL DEFAULT 0, cod_disetor INTEGER NOT NULL DEFAULT 0,
  dicipta TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
CREATE TABLE jejak (id INTEGER PRIMARY KEY AUTOINCREMENT, bungkusan_id INTEGER NOT NULL REFERENCES bungkusan(id), status TEXT NOT NULL, nota TEXT NOT NULL DEFAULT '', masa TEXT NOT NULL DEFAULT (datetime('now','localtime')));
CREATE INDEX ix_bk_status ON bungkusan(status);
