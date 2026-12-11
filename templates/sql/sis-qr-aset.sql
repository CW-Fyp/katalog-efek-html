-- ============================================================
-- JejakQR: skema MySQL / MariaDB (utf8mb4) — inventori, tiket & aset berasaskan QR
-- Import melalui phpMyAdmin (tab Import) atau: mysql -u user -p namadb < sis-qr-aset.sql
-- Setiap barang fizikal = 1 baris dalam `aset` = 1 QR. QR hanya menyimpan KOD (cth AST-0001),
-- semua butiran sebenar ada dalam pangkalan data. Imbas QR -> cari kod -> papar / kemas kini.
-- ============================================================
SET NAMES utf8mb4;

CREATE TABLE jujukan (               -- pembilang kod: AST-0001, TKT-0001 ...
  awalan CHAR(3) PRIMARY KEY,
  nilai  INT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB;
INSERT INTO jujukan (awalan, nilai) VALUES ('AST',0),('TKT',0);

CREATE TABLE kategori (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(60) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE lokasi (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE pengguna (              -- kakitangan yang boleh imbas / log masuk
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nama      VARCHAR(100) NOT NULL,
  emel      VARCHAR(120) UNIQUE,
  peranan   ENUM('admin','penyelia','operator') NOT NULL DEFAULT 'operator',
  kata_laluan VARCHAR(255) NULL,      -- gunakan password_hash() PHP
  aktif     TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE aset (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  kod         VARCHAR(12) NOT NULL UNIQUE,         -- inilah yang dikodkan dalam QR
  nama        VARCHAR(160) NOT NULL,
  kategori_id INT NULL,
  lokasi_id   INT NULL,
  no_siri     VARCHAR(80) NULL,
  pembekal    VARCHAR(120) NULL,
  nilai       DECIMAL(10,2) NULL,
  status      ENUM('stok','keluar','rosak','servis','lupus') NOT NULL DEFAULT 'stok',
  pemegang    VARCHAR(100) NULL,                   -- siapa pegang bila status = keluar
  tarikh_masuk DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  label_dicetak TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id) ON DELETE SET NULL,
  FOREIGN KEY (lokasi_id)   REFERENCES lokasi(id)   ON DELETE SET NULL,
  KEY idx_status (status),
  FULLTEXT KEY ft_aset (nama, no_siri, pembekal)
) ENGINE=InnoDB;

CREATE TABLE peristiwa (             -- sejarah penuh: SETIAP imbasan/tindakan = 1 baris (jangan padam)
  id        BIGINT AUTO_INCREMENT PRIMARY KEY,
  aset_id   INT NOT NULL,
  jenis     ENUM('masuk','keluar','pulang','rosak','servis','siap','lupus','nota') NOT NULL,
  oleh      VARCHAR(100) NULL,                     -- siapa terima / lapor / buat tindakan
  catatan   VARCHAR(500) NULL,
  waktu     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (aset_id) REFERENCES aset(id) ON DELETE CASCADE,
  KEY idx_aset_waktu (aset_id, waktu),
  KEY idx_jenis_waktu (jenis, waktu)
) ENGINE=InnoDB;

CREATE TABLE tiket (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  kod       VARCHAR(12) NOT NULL UNIQUE,           -- TKT-0001 (boleh ada QR sendiri)
  aset_id   INT NULL,
  jenis     ENUM('rosak','servis','permintaan','lain') NOT NULL DEFAULT 'rosak',
  tajuk     VARCHAR(160) NOT NULL,
  keterangan TEXT NULL,
  keutamaan ENUM('rendah','sederhana','tinggi') NOT NULL DEFAULT 'sederhana',
  status    ENUM('buka','proses','selesai') NOT NULL DEFAULT 'buka',
  pelapor   VARCHAR(100) NULL,
  dibuka    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ditutup   DATETIME NULL,
  FOREIGN KEY (aset_id) REFERENCES aset(id) ON DELETE SET NULL,
  KEY idx_status (status, keutamaan)
) ENGINE=InnoDB;

-- ---------- Logik: status aset dikemas kini automatik oleh trigger ----------
DELIMITER $$
CREATE TRIGGER trg_peristiwa_status AFTER INSERT ON peristiwa FOR EACH ROW
BEGIN
  UPDATE aset SET
    status   = CASE NEW.jenis WHEN 'keluar' THEN 'keluar' WHEN 'rosak' THEN 'rosak' WHEN 'servis' THEN 'servis'
                              WHEN 'lupus' THEN 'lupus' WHEN 'nota' THEN status ELSE 'stok' END,
    pemegang = CASE NEW.jenis WHEN 'keluar' THEN NEW.oleh WHEN 'nota' THEN pemegang ELSE NULL END
  WHERE id = NEW.aset_id;
END$$

-- Daftar aset baharu + jana kod + rekod peristiwa "masuk" dalam satu langkah (selamat daripada lumba)
CREATE PROCEDURE sp_daftar_aset(IN p_nama VARCHAR(160), IN p_kat INT, IN p_lok INT, IN p_siri VARCHAR(80),
                                IN p_pembekal VARCHAR(120), IN p_nilai DECIMAL(10,2), IN p_oleh VARCHAR(100))
BEGIN
  DECLARE v_no INT; DECLARE v_id INT;
  START TRANSACTION;
  UPDATE jujukan SET nilai = LAST_INSERT_ID(nilai + 1) WHERE awalan = 'AST';
  SET v_no = LAST_INSERT_ID();
  INSERT INTO aset (kod, nama, kategori_id, lokasi_id, no_siri, pembekal, nilai)
  VALUES (CONCAT('AST-', LPAD(v_no, 4, '0')), p_nama, p_kat, p_lok, p_siri, p_pembekal, p_nilai);
  SET v_id = LAST_INSERT_ID();
  INSERT INTO peristiwa (aset_id, jenis, oleh, catatan) VALUES (v_id, 'masuk', p_oleh, 'Didaftarkan & label QR dijana');
  COMMIT;
  SELECT kod FROM aset WHERE id = v_id;       -- kod inilah yang dijadikan QR
END$$

-- Imbas -> log tindakan mengikut KOD (dipanggil oleh scan.php / API)
CREATE PROCEDURE sp_catat(IN p_kod VARCHAR(12), IN p_jenis VARCHAR(10), IN p_oleh VARCHAR(100), IN p_catatan VARCHAR(500))
BEGIN
  DECLARE v_id INT;
  SELECT id INTO v_id FROM aset WHERE kod = p_kod LIMIT 1;
  IF v_id IS NULL THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Kod aset tidak ditemui';
  END IF;
  INSERT INTO peristiwa (aset_id, jenis, oleh, catatan) VALUES (v_id, p_jenis, p_oleh, p_catatan);
END$$
DELIMITER ;

-- ---------- Paparan (view) berguna ----------
CREATE VIEW v_aset_semasa AS
SELECT a.kod, a.nama, k.nama AS kategori, l.nama AS lokasi, a.status, a.pemegang, a.tarikh_masuk,
       DATEDIFF(CURDATE(), a.tarikh_masuk) AS hari_sejak_masuk,
       (SELECT MAX(waktu) FROM peristiwa p WHERE p.aset_id = a.id) AS aktiviti_terakhir
FROM aset a
LEFT JOIN kategori k ON k.id = a.kategori_id
LEFT JOIN lokasi   l ON l.id = a.lokasi_id;

CREATE VIEW v_perlu_perhatian AS
SELECT kod, nama, status, pemegang, DATEDIFF(CURDATE(), aktiviti_terakhir) AS hari_tak_berubah
FROM v_aset_semasa
WHERE (status = 'keluar' AND DATEDIFF(CURDATE(), aktiviti_terakhir) > 7)
   OR (status IN ('rosak','servis') AND DATEDIFF(CURDATE(), aktiviti_terakhir) > 14);

-- ---------- Data contoh ----------
INSERT INTO kategori (nama) VALUES ('Komputer & IT'),('Mesin'),('Alat ganti'),('Perabot'),('Peralatan pejabat'),('Keselamatan');
INSERT INTO lokasi (nama) VALUES ('Pejabat Utama'),('Stor A'),('Stor B'),('Lantai Pengeluaran'),('Bilik Mesyuarat');
INSERT INTO pengguna (nama, emel, peranan) VALUES ('Pentadbir Contoh','admin@contoh.my','admin'),('Penyelia Stor','stor@contoh.my','penyelia');

CALL sp_daftar_aset('Komputer riba Dell 14"', 1, 1, 'DL14-88231', 'Pembekal ABC', 3299.00, 'Pentadbir Contoh');
CALL sp_daftar_aset('Motor gear 0.5HP', 3, 3, 'MG-0991', 'Pembekal Mesin Jaya', 640.00, 'Penyelia Stor');
CALL sp_daftar_aset('Projektor Epson EB-X06', 5, 5, 'EP-440112', 'Pembekal ABC', 1890.00, 'Pentadbir Contoh');
CALL sp_catat('AST-0001', 'keluar', 'Aina (Jualan)', 'Untuk kerja luar');
CALL sp_catat('AST-0002', 'rosak',  'Hafiz (Pengeluaran)', 'Berbunyi kuat, panas');

-- ---------- Pertanyaan berguna (contoh laporan) ----------
-- 1) Bila barang ini masuk & sejarah penuh (apa yang QR paparkan):
--    SELECT p.waktu, p.jenis, p.oleh, p.catatan FROM peristiwa p JOIN aset a ON a.id=p.aset_id
--    WHERE a.kod='AST-0001' ORDER BY p.waktu DESC;
-- 2) Barang masuk bulan ini:
--    SELECT kod, nama, tarikh_masuk FROM aset WHERE tarikh_masuk >= DATE_FORMAT(CURDATE(),'%Y-%m-01');
-- 3) Barang yang belum dipulangkan lebih 7 hari:     SELECT * FROM v_perlu_perhatian WHERE status='keluar';
-- 4) Berapa lama setiap barang berada dalam stor:    SELECT kod, nama, hari_sejak_masuk FROM v_aset_semasa WHERE status='stok' ORDER BY hari_sejak_masuk DESC;
-- 5) Aset paling kerap rosak:
--    SELECT a.kod, a.nama, COUNT(*) kali FROM peristiwa p JOIN aset a ON a.id=p.aset_id WHERE p.jenis='rosak' GROUP BY a.id ORDER BY kali DESC;
-- 6) Aktiviti setiap hari (untuk carta):             SELECT DATE(waktu) hari, jenis, COUNT(*) FROM peristiwa GROUP BY hari, jenis;

-- ---------- Contoh titik masuk PHP ringkas (scan.php?k=AST-0001) ----------
-- <?php $pdo = new PDO('mysql:host=localhost;dbname=NAMADB;charset=utf8mb4','USER','PASS',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
-- $kod = strtoupper(preg_replace('/[^A-Za-z0-9-]/','', $_GET['k'] ?? ''));
-- $a = $pdo->prepare('SELECT * FROM v_aset_semasa WHERE kod=?'); $a->execute([$kod]); $aset = $a->fetch();
-- // POST tindakan (keluar/pulang/rosak...): $pdo->prepare('CALL sp_catat(?,?,?,?)')->execute([$kod,$_POST['jenis'],$_SESSION['nama'],$_POST['catatan']]);
-- // Sentiasa guna prepared statement dan semak log masuk sebelum membenarkan tindakan.
