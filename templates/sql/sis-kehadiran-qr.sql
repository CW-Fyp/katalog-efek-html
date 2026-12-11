-- ============================================================
-- HadirQR: skema MySQL / MariaDB (utf8mb4) — sistem kehadiran QR / RFID / kamera fon
-- Import melalui phpMyAdmin (tab Import) atau: mysql -u user -p namadb < sis-kehadiran-qr.sql
-- Prinsip: SATU baris kehadiran setiap pekerja setiap hari (UNIQUE pekerja_id+tarikh).
-- Imbasan pertama hari itu = masuk, imbasan kedua = keluar. Setiap percubaan (berjaya/gagal) disimpan dalam `imbasan`.
-- ============================================================
SET NAMES utf8mb4;

CREATE TABLE syif (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  nama         VARCHAR(40) NOT NULL,
  masuk        TIME NOT NULL DEFAULT '09:00:00',
  keluar       TIME NOT NULL DEFAULT '18:00:00',
  grace_minit  TINYINT UNSIGNED NOT NULL DEFAULT 10      -- masuk sehingga sekian minit lewat masih dikira tepat
) ENGINE=InnoDB;

CREATE TABLE pekerja (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  kod       VARCHAR(10) NOT NULL UNIQUE,                  -- dikodkan dalam QR lencana: HDR-S001
  nama      VARCHAR(100) NOT NULL,
  jabatan   VARCHAR(60) NULL,
  rfid_uid  VARCHAR(20) NULL UNIQUE,                      -- UID kad/tag RFID (pilihan)
  pin_hash  VARCHAR(255) NULL,                            -- password_hash() PHP; jangan simpan PIN teks biasa
  syif_id   INT NOT NULL DEFAULT 1,
  aktif     TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (syif_id) REFERENCES syif(id)
) ENGINE=InnoDB;

CREATE TABLE peranti (                                    -- kiosk / skrin QR pintu / pembaca RFID (ESP32)
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nama        VARCHAR(60) NOT NULL,
  jenis       ENUM('kiosk','qr_pintu','rfid','swafoto') NOT NULL,
  kunci_hash  VARCHAR(255) NOT NULL,                      -- hash kunci API peranti
  lat         DECIMAL(9,6) NULL, lng DECIMAL(9,6) NULL, radius_m SMALLINT UNSIGNED NULL,
  aktif       TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE kehadiran (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  pekerja_id   INT NOT NULL,
  tarikh       DATE NOT NULL,
  masuk        DATETIME NULL,
  keluar       DATETIME NULL,
  kaedah_masuk  ENUM('kiosk','qr','rfid','swafoto','pin','manual') NULL,
  kaedah_keluar ENUM('kiosk','qr','rfid','swafoto','pin','manual') NULL,
  lewat_minit  SMALLINT UNSIGNED NOT NULL DEFAULT 0,      -- 0 jika tepat / dalam grace
  awal_minit   SMALLINT UNSIGNED NOT NULL DEFAULT 0,      -- keluar sebelum waktu
  jam_kerja    DECIMAL(5,2) GENERATED ALWAYS AS (IF(keluar IS NULL, NULL, ROUND(TIMESTAMPDIFF(MINUTE, masuk, keluar)/60, 2))) STORED,
  lat DECIMAL(9,6) NULL, lng DECIMAL(9,6) NULL, jarak_m INT NULL,  -- untuk swafoto/GPS
  foto_path    VARCHAR(200) NULL,                          -- simpan fail di luar public_html jika boleh
  bendera      VARCHAR(40) NULL,                           -- cth 'luar_kawasan'
  UNIQUE KEY uq_hari (pekerja_id, tarikh),
  KEY idx_tarikh (tarikh),
  FOREIGN KEY (pekerja_id) REFERENCES pekerja(id)
) ENGINE=InnoDB;

CREATE TABLE imbasan (                                    -- log mentah: SETIAP percubaan, termasuk yang ditolak
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  pekerja_id INT NULL,
  peranti_id INT NULL,
  kaedah     VARCHAR(10) NOT NULL,
  hasil      ENUM('masuk','keluar','ditolak') NOT NULL,
  sebab      VARCHAR(80) NULL,                              -- 'token_tamat', 'luar_kawasan', 'baru_masuk', 'sudah_lengkap'
  dicatat    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_masa (dicatat)
) ENGINE=InnoDB;

CREATE TABLE pembetulan (                                  -- jejak audit: siapa ubah apa dan mengapa
  id        BIGINT AUTO_INCREMENT PRIMARY KEY,
  rekod_id  BIGINT NOT NULL,
  oleh      VARCHAR(100) NOT NULL,
  sebab     VARCHAR(200) NOT NULL,
  sebelum   JSON NOT NULL,
  selepas   JSON NOT NULL,
  dicatat   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rekod_id) REFERENCES kehadiran(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Prosedur: satu pintu untuk semua kaedah (kiosk, QR, RFID, swafoto) ----------
DELIMITER //
CREATE PROCEDURE sp_imbas(IN p_pekerja INT, IN p_kaedah VARCHAR(10), IN p_peranti INT, IN p_waktu DATETIME)
BEGIN
  DECLARE v_masuk TIME; DECLARE v_keluar TIME; DECLARE v_grace INT; DECLARE v_id BIGINT; DECLARE v_in DATETIME; DECLARE v_out DATETIME;
  SELECT s.masuk, s.keluar, s.grace_minit INTO v_masuk, v_keluar, v_grace
    FROM pekerja p JOIN syif s ON s.id = p.syif_id WHERE p.id = p_pekerja AND p.aktif = 1;
  IF v_masuk IS NULL THEN
    INSERT INTO imbasan (pekerja_id, peranti_id, kaedah, hasil, sebab, dicatat) VALUES (p_pekerja, p_peranti, p_kaedah, 'ditolak', 'pekerja_tidak_aktif', p_waktu);
  ELSE
    SELECT id, masuk, keluar INTO v_id, v_in, v_out FROM kehadiran WHERE pekerja_id = p_pekerja AND tarikh = DATE(p_waktu);
    IF v_id IS NULL THEN
      INSERT INTO kehadiran (pekerja_id, tarikh, masuk, kaedah_masuk, lewat_minit)
      VALUES (p_pekerja, DATE(p_waktu), p_waktu, p_kaedah,
              GREATEST(0, TIMESTAMPDIFF(MINUTE, TIMESTAMP(DATE(p_waktu), v_masuk), p_waktu) - IF(TIMESTAMPDIFF(MINUTE, TIMESTAMP(DATE(p_waktu), v_masuk), p_waktu) > v_grace, 0, 9999)));
      INSERT INTO imbasan (pekerja_id, peranti_id, kaedah, hasil, dicatat) VALUES (p_pekerja, p_peranti, p_kaedah, 'masuk', p_waktu);
    ELSEIF v_out IS NULL AND TIMESTAMPDIFF(MINUTE, v_in, p_waktu) >= 2 THEN
      UPDATE kehadiran SET keluar = p_waktu, kaedah_keluar = p_kaedah,
        awal_minit = GREATEST(0, TIMESTAMPDIFF(MINUTE, p_waktu, TIMESTAMP(DATE(p_waktu), v_keluar)))
      WHERE id = v_id;
      INSERT INTO imbasan (pekerja_id, peranti_id, kaedah, hasil, dicatat) VALUES (p_pekerja, p_peranti, p_kaedah, 'keluar', p_waktu);
    ELSE
      INSERT INTO imbasan (pekerja_id, peranti_id, kaedah, hasil, sebab, dicatat)
      VALUES (p_pekerja, p_peranti, p_kaedah, 'ditolak', IF(v_out IS NULL, 'baru_masuk', 'sudah_lengkap'), p_waktu);
    END IF;
  END IF;
END//
DELIMITER ;

-- ---------- Paparan & laporan ----------
CREATE VIEW v_hari_ini AS
SELECT p.kod, p.nama, p.jabatan, k.masuk, k.keluar, k.lewat_minit, k.kaedah_masuk,
       CASE WHEN k.id IS NULL THEN 'belum'
            WHEN k.keluar IS NOT NULL THEN 'balik'
            WHEN k.lewat_minit > 0 THEN 'lewat' ELSE 'tepat' END AS status
FROM pekerja p LEFT JOIN kehadiran k ON k.pekerja_id = p.id AND k.tarikh = CURDATE()
WHERE p.aktif = 1;

CREATE VIEW v_ringkasan_bulanan AS
SELECT p.kod, p.nama, DATE_FORMAT(k.tarikh, '%Y-%m') AS bulan,
       COUNT(*) AS hari_hadir, SUM(k.lewat_minit > 0) AS kali_lewat,
       ROUND(SUM(IFNULL(k.jam_kerja,0)), 2) AS jumlah_jam,
       SEC_TO_TIME(AVG(TIME_TO_SEC(TIME(k.masuk)))) AS purata_masuk
FROM kehadiran k JOIN pekerja p ON p.id = k.pekerja_id
GROUP BY p.id, bulan;

-- Data contoh
INSERT INTO syif (nama, masuk, keluar, grace_minit) VALUES ('Pejabat', '09:00:00', '18:00:00', 10);
INSERT INTO pekerja (kod, nama, jabatan, rfid_uid) VALUES
 ('S001','Aina','Jualan','04A3F21B'), ('S002','Bakri','Pengeluaran','04A3F4D2'), ('S003','Chong','Pengeluaran','04A3F5E9'), ('S004','Dewi','IT',NULL);
CALL sp_imbas(1, 'kiosk', NULL, NOW());

-- Siapa belum masuk hari ini?
-- SELECT nama FROM v_hari_ini WHERE status = 'belum';
-- Pekerja paling kerap lewat bulan ini:
-- SELECT nama, kali_lewat FROM v_ringkasan_bulanan WHERE bulan = DATE_FORMAT(CURDATE(), '%Y-%m') ORDER BY kali_lewat DESC;
-- Imbasan yang ditolak (cuba tipu / token tamat) minggu ini:
-- SELECT * FROM imbasan WHERE hasil = 'ditolak' AND dicatat >= NOW() - INTERVAL 7 DAY;

-- ============ CONTOH PHP: token QR pintu yang bertukar (pelayan, bukan pelayar) ============
-- function token_qr(string $rahsia, int $step = 30, ?int $t = null): string {
--     $slice = intdiv($t ?? time(), $step);
--     return 'HQR-' . base_convert((string)$slice, 10, 36) . '-' . substr(hash_hmac('sha256', (string)$slice, $rahsia), 0, 10);
-- }
-- function sah_token(string $token, string $rahsia, int $step = 30): bool {   // terima slice semasa dan sebelumnya
--     foreach ([0, 1] as $ofset) if (hash_equals(token_qr($rahsia, $step, time() - $ofset * $step), $token)) return true;
--     return false;
-- }
-- // scan.php: pastikan pekerja sudah log masuk (sesi) ATAU hantar ID + PIN; semak token; semak jarak GPS jika wajib;
-- // kemudian CALL sp_imbas(?, 'qr', ?, NOW()). Jangan percaya masa/ID dari pelayar tanpa pengesahan.
