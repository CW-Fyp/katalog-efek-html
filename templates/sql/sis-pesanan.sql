-- KedaiKu: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE pelanggan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  emel VARCHAR(120) UNIQUE,
  telefon VARCHAR(20),
  bandar VARCHAR(60)
);
CREATE TABLE produk (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(30) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  kategori VARCHAR(60),
  harga DECIMAL(10,2) NOT NULL,
  stok INT NOT NULL DEFAULT 0
);
CREATE TABLE pesanan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_pesanan VARCHAR(20) NOT NULL UNIQUE,
  pelanggan_id INT NOT NULL,
  status ENUM('baru','dibayar','dibungkus','dihantar','selesai','dibatalkan') NOT NULL DEFAULT 'baru',
  jumlah DECIMAL(10,2) NOT NULL DEFAULT 0,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pelanggan_id) REFERENCES pelanggan(id)
);
CREATE TABLE item_pesanan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pesanan_id INT NOT NULL,
  produk_id INT NOT NULL,
  kuantiti INT NOT NULL,
  harga DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (pesanan_id) REFERENCES pesanan(id) ON DELETE CASCADE,
  FOREIGN KEY (produk_id) REFERENCES produk(id)
);
CREATE INDEX idx_status ON pesanan (status, dicipta);

INSERT INTO produk (sku, nama, kategori, harga, stok) VALUES
('KS-001','Baju-T Kapas Premium','Pakaian',39.90,120),('KS-002','Tumbler Keluli 750ml','Rumah',49.00,60),
('KS-003','Beg Galas Kanvas','Aksesori',89.00,35),('KS-004','Lilin Aromaterapi','Rumah',29.90,80);
INSERT INTO pelanggan (nama, emel, bandar) VALUES ('Aisyah Rahim','aisyah@contoh.my','Shah Alam'),('Farid Hakim','farid@contoh.my','Johor Bahru');

-- Jualan harian 30 hari
-- SELECT DATE(dicipta) hari, COUNT(*) bil, SUM(jumlah) jualan FROM pesanan
-- WHERE status NOT IN ('dibatalkan') AND dicipta >= CURDATE() - INTERVAL 30 DAY GROUP BY hari ORDER BY hari;
