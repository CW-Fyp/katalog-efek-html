# Projek mini IoT: sensor suhu ESP32 → PHP + MySQL → dashboard

Satu sensor murah (DS18B20 atau DHT22) menghantar bacaan suhu melalui HTTPS ke API PHP anda, disimpan dalam MySQL, dan dipaparkan pada dashboard dengan carta dan amaran.

```
ESP32 + sensor ──WiFi──► https://domain-anda.my/iot/baca.php ──► MySQL ──► dashboard.php (carta)
```

## Apa yang perlu disediakan
- Papan ESP32 (mana-mana, cth ESP32 DevKit) dan kabel USB
- Sensor suhu **DS18B20** (kalis air, 3 wayar) + perintang 4.7 kΩ antara DATA dan 3.3 V, **atau** sensor DHT22
- Hosting cPanel dengan PHP 8.x + MySQL, dan HTTPS aktif

## Langkah (kira-kira 30 minit)
1. **Pangkalan data.** Di cPanel buat pangkalan data dan pengguna MySQL. Import `sql/schema.sql` melalui phpMyAdmin.
2. **Konfigurasi.** Salin `web/config.sample.php` kepada `config.php`, isi maklumat DB dan tukar `API_KEY` kepada rentetan rawak panjang (cth hasil `openssl rand -hex 24`). **Jangan** commit `config.php` ke GitHub.
3. **Muat naik** folder `web/` ke `public_html/iot/` (fail `.htaccess` menyekat `config.php`).
4. **Ujian tanpa perkakasan** (daripada terminal komputer):
   ```
   curl -X POST https://domain-anda.my/iot/baca.php -H "X-API-Key: KUNCI_ANDA" \
        -H "Content-Type: application/json" -d '{"device":"peti-01","suhu":4.5}'
   ```
   Balasan sepatutnya `{"ok":true,...}`. Buka `https://domain-anda.my/iot/dashboard.php`.
5. **ESP32.** Buka `esp32_suhu/esp32_suhu.ino` dalam Arduino IDE, pasang pustaka **OneWire** dan **DallasTemperature**, isi WiFi, URL dan kunci API, kemudian muat naik ke papan.
6. Lihat suhu naik di dashboard. Genggam sensor untuk melihat perubahan.

## Fail
| Fail | Fungsi |
|---|---|
| `esp32_suhu/esp32_suhu.ino` | Kod ESP32: baca sensor, hantar JSON setiap 60 saat, cuba semula jika gagal |
| `web/baca.php` | API penerima bacaan: sahkan kunci, sahkan data, simpan |
| `web/dashboard.php` | Dashboard: kad terkini, carta 24 jam, jadual, amaran |
| `web/data.php` | JSON untuk carta (dipanggil oleh dashboard) |
| `web/config.sample.php` | Contoh konfigurasi (salin jadi `config.php`) |
| `web/.htaccess` | Sekat akses terus ke `config.php` |
| `sql/schema.sql` | Jadual MySQL + contoh pertanyaan |
| `sql/schema-sqlite.sql` | Versi SQLite untuk ujian setempat tanpa MySQL |
| `ujian-setempat.sh` | Jalankan semua dengan `php -S` + SQLite dan uji API |

## Keselamatan (baca)
- Satu kunci API setiap peranti jika boleh (jadual `peranti` ada medan untuk ini dalam versi lanjutan).
- API hanya menerima `POST`, mengesahkan nombor dan julat (-55 hingga 125 °C), dan menggunakan *prepared statement*.
- Had kadar ringkas: satu bacaan setiap peranti tidak boleh lebih kerap daripada 5 saat.
- Sensor di kilang/sejuk beku: gunakan perumah kalis air dan kabel yang sesuai.
- Jika mahu masa nyata atau berpuluh sensor, pertimbangkan MQTT (lihat halaman Belajar IoT).
