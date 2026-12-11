-- Inventori: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE gudang (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(80) NOT NULL, lokasi VARCHAR(120));
CREATE TABLE produk (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(30) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  kategori VARCHAR(60),
  kos DECIMAL(10,2) NOT NULL DEFAULT 0,
  harga DECIMAL(10,2) NOT NULL DEFAULT 0,
  paras_minimum INT NOT NULL DEFAULT 10
);
CREATE TABLE stok (
  produk_id INT NOT NULL, gudang_id INT NOT NULL, kuantiti INT NOT NULL DEFAULT 0,
  PRIMARY KEY (produk_id, gudang_id),
  FOREIGN KEY (produk_id) REFERENCES produk(id), FOREIGN KEY (gudang_id) REFERENCES gudang(id)
);
CREATE TABLE pergerakan_stok (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  produk_id INT NOT NULL, gudang_id INT NOT NULL,
  jenis ENUM('masuk','keluar','pelarasan') NOT NULL,
  kuantiti INT NOT NULL,
  catatan VARCHAR(160),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_produk (produk_id, dicipta)
);
INSERT INTO gudang (nama, lokasi) VALUES ('Gudang Utama','Shah Alam'),('Gudang Kecil','Johor Bahru');
-- Stok di bawah paras minimum
-- SELECT p.sku, p.nama, SUM(s.kuantiti) baki, p.paras_minimum FROM produk p JOIN stok s ON s.produk_id=p.id
-- GROUP BY p.id HAVING baki < p.paras_minimum;
