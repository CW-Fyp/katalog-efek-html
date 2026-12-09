# Proksi waktu solat (pilihan)

Templat `masjid.html` memanggil `api.waktusolat.app` (data JAKIM e-Solat) terus dari pelayar.
Jika pelayar disekat (CORS, rangkaian pejabat, dll.), templat akan cuba `waktu-solat.php` dalam folder yang sama.

1. Muat naik `masjid.html` dan `waktu-solat.php` ke folder yang sama di cPanel.
2. Pastikan PHP boleh `file_get_contents` ke URL luar (`allow_url_fopen = On`, biasanya aktif di cPanel).
3. Folder `cache/` dicipta automatik. Data disimpan 7 hari untuk setiap zon + bulan.

Diuji: sintaks PHP 8.3. Panggilan sebenar ke API tidak dapat diuji dari persekitaran pembangunan (tiada akses internet).
