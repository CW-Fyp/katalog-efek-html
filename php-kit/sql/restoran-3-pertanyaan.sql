-- Kit restoran: pertanyaan SQL yang digunakan oleh kod PHP (RUJUKAN sahaja).
-- Dalam PHP, nilai :nama dsb. diisi melalui PDO prepared statement (bukan digabung terus ke string).

-- 1) Semak kapasiti slot sebelum terima tempahan (tempah.php, dalam transaksi)
--    FOR UPDATE ditambah automatik bila pemacu ialah MySQL (kunci baris sehingga COMMIT).
SELECT COALESCE(SUM(pax), 0) AS terisi
FROM tempahan
WHERE tarikh = :tarikh AND masa = :masa AND status <> 'batal'
FOR UPDATE;

-- 2) Simpan tempahan baru (tempah.php)
INSERT INTO tempahan (nama, telefon, tarikh, masa, pax, nota, status, dibuat)
VALUES (:nama, :telefon, :tarikh, :masa, :pax, :nota, 'baru', NOW());

-- 3) Senarai tempahan ikut tarikh (admin/index.php)
SELECT id, nama, telefon, masa, pax, nota, status
FROM tempahan
WHERE tarikh = :tarikh
ORDER BY masa, id;

-- 4) Ringkasan setiap slot pada satu tarikh (admin/index.php kira dalam PHP dari pertanyaan 3; versi SQL untuk rujukan)
SELECT masa, COALESCE(SUM(pax), 0) AS tetamu
FROM tempahan
WHERE tarikh = :tarikh AND status <> 'batal'
GROUP BY masa;

-- 5) Tukar status (admin/index.php)
UPDATE tempahan SET status = :status WHERE id = :id;

-- 6) Contoh laporan (tiada dalam kit, untuk rujukan): tetamu sebulan ikut status
SELECT DATE_FORMAT(tarikh, '%Y-%m') AS bulan, status, COUNT(*) AS tempahan, SUM(pax) AS tetamu
FROM tempahan
GROUP BY bulan, status
ORDER BY bulan DESC, status;
