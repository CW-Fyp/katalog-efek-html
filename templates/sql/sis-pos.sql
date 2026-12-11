-- POS: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE produk (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(100) NOT NULL, kategori VARCHAR(50), harga DECIMAL(8,2) NOT NULL, aktif TINYINT(1) DEFAULT 1);
CREATE TABLE jualan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_resit VARCHAR(20) NOT NULL UNIQUE,
  kaedah ENUM('tunai','kad','qr') NOT NULL DEFAULT 'tunai',
  jumlah_kecil DECIMAL(10,2) NOT NULL,
  cukai DECIMAL(10,2) NOT NULL DEFAULT 0,
  jumlah DECIMAL(10,2) NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_hari (dicipta)
);
CREATE TABLE item_jualan (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  jualan_id INT NOT NULL, produk_id INT NOT NULL, kuantiti INT NOT NULL, harga DECIMAL(8,2) NOT NULL,
  FOREIGN KEY (jualan_id) REFERENCES jualan(id) ON DELETE CASCADE,
  FOREIGN KEY (produk_id) REFERENCES produk(id)
);
INSERT INTO produk (nama, kategori, harga) VALUES ('Nasi Lemak','Makanan',6.50),('Teh Tarik','Minuman',3.00),('Roti Canai','Makanan',2.00);
-- Jualan hari ini ikut kaedah bayaran
-- SELECT kaedah, COUNT(*) bil, SUM(jumlah) jumlah FROM jualan WHERE DATE(dicipta)=CURDATE() GROUP BY kaedah;
