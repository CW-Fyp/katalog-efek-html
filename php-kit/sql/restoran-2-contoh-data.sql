-- Kit restoran: data contoh (PILIHAN, untuk cuba panel admin). Nama & nombor rekaan.
-- Jalankan SELEPAS restoran-1-jadual.sql. Padam dengan: DELETE FROM tempahan WHERE nota LIKE '[contoh]%';
INSERT INTO tempahan (nama, telefon, tarikh, masa, pax, nota, status, dibuat) VALUES
('Keluarga Hamid', '0123456789', CURDATE() + INTERVAL 1 DAY, '19:30', 6,  '[contoh] Sambut hari jadi', 'sah',   NOW()),
('Mei Ling',       '0198765432', CURDATE() + INTERVAL 1 DAY, '12:00', 2,  '[contoh]',                  'baru',  NOW()),
('Rizal & rakan',  '0112223333', CURDATE() + INTERVAL 1 DAY, '19:30', 12, '[contoh] Meja panjang',     'baru',  NOW()),
('Puan Devi',      '0134445555', CURDATE(),                  '13:00', 4,  '[contoh] Kerusi bayi',      'hadir', NOW()),
('Encik Faiz',     '0176667777', CURDATE(),                  '20:30', 3,  '[contoh]',                  'batal', NOW());
