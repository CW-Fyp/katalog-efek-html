-- Kit korporat: jadual MySQL (RUJUKAN, PILIHAN).
-- Kit korporat asal menyimpan borang sebut harga ke fail CSV (data/), jadi TIDAK perlu jadual ini.
-- Guna jadual ini hanya jika mahu pindah dari CSV ke MySQL kemudian.
CREATE TABLE IF NOT EXISTS sebut_harga (
  id        INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nama      VARCHAR(100) NOT NULL,
  syarikat  VARCHAR(150) NOT NULL DEFAULT '',
  emel      VARCHAR(150) NOT NULL,
  telefon   VARCHAR(20)  NOT NULL DEFAULT '',
  produk    VARCHAR(100) NOT NULL DEFAULT '',
  mesej     TEXT         NOT NULL,
  dibuat    DATETIME     NOT NULL,
  INDEX idx_dibuat (dibuat)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Simpan (dalam PHP guna PDO prepared statement):
-- INSERT INTO sebut_harga (nama, syarikat, emel, telefon, produk, mesej, dibuat)
-- VALUES (:nama, :syarikat, :emel, :telefon, :produk, :mesej, NOW());
