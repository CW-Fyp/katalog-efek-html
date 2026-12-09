# Panduan Chatbot "Mak Teh"

Dokumen ini menerangkan cara chatbot dalam Teratak.my berfungsi, dan memberi satu prompt siap guna untuk membina bot yang sama di website lain.

---

## 1. Ringkasan

- **Jenis bot:** berasaskan peraturan (rule-based). **Tiada AI atau API luar**, jadi tiada kos dan tiada kunci API.
- **Cara ia "faham":** cari kata kunci dan corak (regex) dalam mesej, kemudian tanya database MySQL.
- **Bahagian kod:**

| Fail | Peranan |
|---|---|
| `api/chatbot.php` | "Otak" bot. Terima soalan, proses, baca database, pulangkan JSON. |
| `assets/chatbot.js` | Widget chat di pelayar: hantar soalan, papar jawapan, kad homestay dan butang cadangan. |
| `includes/footer.php` | HTML widget (butang bulat, tetingkap chat, kotak input). |
| `assets/style.css` | Gaya widget (bahagian `/* Chatbot */`). |

---

## 2. Aliran keseluruhan

```
Pengguna taip / klik cadangan
        │
        ▼
chatbot.js  ── POST JSON {"message": "..."} ──►  api/chatbot.php
                                                    │
                                                    ├─ 1. Bersihkan mesej (huruf kecil, max 300 aksara)
                                                    ├─ 2. Perbualan ringkas (salam, terima kasih, ok)
                                                    ├─ 3. Soalan lazim (cara tempah, bayar, batal, check-in...)
                                                    ├─ 4. "Tempahan saya" (perlu log masuk)
                                                    ├─ 5. Kesan TARIKH (20 nov, 20-22/11, esok, hujung minggu)
                                                    ├─ 6. Kesan PENAPIS (lokasi, kategori, kemudahan, tetamu, bajet, susunan)
                                                    ├─ 7. Kesan NAMA homestay tertentu ──► jawapan butiran
                                                    ├─ 8. Carian database dengan semua penapis
                                                    └─ 9. Tiada hasil? Longgarkan syarat satu demi satu
                                                    │
chatbot.js  ◄── JSON {"reply", "cards", "chips"} ───┘
        │
        ▼
Papar mesej + kad homestay + butang cadangan baharu
```

**Penting:** semakan dibuat **mengikut turutan**. Langkah pertama yang sepadan terus menjawab dan berhenti (`respond()` memanggil `exit`).

---

## 3. Input dan output

### Input (dari pelayar ke server)
```
POST /homestaybookingsystem/api/chatbot.php
Content-Type: application/json

{ "message": "villa ada kolam untuk 10 orang bawah rm500" }
```
Sesi PHP (cookie) turut dihantar secara automatik. Ini membolehkan bot tahu siapa pengguna yang log masuk (untuk "tempahan saya" dan sapaan nama).

### Output (dari server ke pelayar)
```json
{
  "reply": "Mak Teh jumpa **1 homestay** untuk 🏷️ Villa · ✨ Kolam renang · 👥 10 orang · 💰 ≤ RM500. Ini dia:",
  "cards": [
    {
      "name": "Desaru Coast Villa",
      "location": "Desaru, Johor",
      "price": "RM 460",
      "rating": "4.0",
      "image": "https://images.unsplash.com/...?w=400",
      "url": "/homestaybookingsystem/homestay.php?id=26"
    }
  ],
  "chips": ["Bawah RM200", "Ada kolam renang", "Untuk 10 orang", "Kosong hujung minggu ini", "Cara tempah"]
}
```

| Medan | Maksud |
|---|---|
| `reply` | Teks jawapan. Format ringkas: `**tebal**`, `*condong*`, `[teks](/pautan-dalaman)`, `\n` untuk baris baru. |
| `cards` | 0 hingga 4 kad homestay untuk dipaparkan sebagai karusel. Boleh kosong. |
| `chips` | Cadangan soalan seterusnya (butang). Bila diklik, teksnya dihantar sebagai mesej baharu. |

---

## 4. Setiap langkah pemprosesan

### Langkah 2 & 3: Perbualan ringkas dan soalan lazim
Fungsi `has($msg, [senarai kata])` menyemak sama ada mana-mana kata/frasa muncul sebagai **perkataan penuh** (bukan sebahagian perkataan lain, jadi "hi" tidak sepadan dengan "hidayah").

| Niat | Contoh kata kunci | Jawapan |
|---|---|---|
| Salam | assalamualaikum, salam | "Waalaikumussalam..." |
| Sapaan | hai, hello, selamat pagi | Perkenalan Mak Teh |
| Terima kasih | terima kasih, tq, thanks | "Sama-sama!" |
| Cara tempah | cara tempah, how to book | 4 langkah tempahan |
| Bayaran | bayar, fpx, deposit | Polisi bayaran |
| Batal | batal, cancel, refund | Cara batal + pautan |
| Check-in | check in, pukul berapa | 3 petang / 12 tengah hari |
| Hubungi | whatsapp, telefon, email | Butiran hubungan |
| Kemudahan asas | wifi, parking, dapur | "Semua homestay ada..." |

Sapaan hanya dikesan jika mesej **pendek (< 40 aksara)**, supaya "hai, nak cari homestay di Melaka" tetap pergi ke carian.

### Langkah 4: Tempahan saya
Jika pengguna log masuk (`$_SESSION['user']`), bot membaca jadual `bookings` untuk tempahan akan datang. Jika belum log masuk, bot beri pautan log masuk.

### Langkah 5: Tarikh
Corak yang difahami:

| Ditaip | Ditafsir sebagai |
|---|---|
| `20 nov` | 20 Nov → 21 Nov (1 malam) |
| `20-22 nov`, `20 hingga 22 november` | 20 Nov → 22 Nov |
| `20/11`, `20-22/11` | Format nombor |
| `esok`, `lusa`, `malam ini` | Relatif kepada hari ini |
| `hujung minggu ini / depan` | Jumaat → Ahad |

Jika tarikh sudah lepas tanpa tahun, ia dianggap tahun depan. Teks tarikh dibuang daripada mesej sebelum langkah seterusnya, supaya "20" dalam "20 nov" tidak disalah anggap sebagai "20 orang".

### Langkah 6: Penapis
| Penapis | Cara kesan | Contoh |
|---|---|---|
| Lokasi | Nama negeri & bandar **dibaca dari database** + alias (kl, penang, jb, cameron) | "di langkawi" |
| Kategori | Senarai kata per kategori | pantai/laut → Pantai, sejuk/gunung → Tanah Tinggi |
| Kemudahan | Senarai kata per kemudahan | kolam → Kolam renang, kucing → Haiwan dibenarkan |
| Tetamu | Regex `N orang/pax/tetamu` atau `untuk N` | "untuk 10 orang" |
| Bajet | Regex `bawah/bajet/max RM N` | "bawah rm200" |
| Susunan | murah → harga naik, popular → rating tertinggi | "paling murah" |

### Langkah 7: Nama homestay tertentu
Setiap nama homestay dipecah kepada perkataan. Perkataan umum (homestay, villa, rumah, pantai...) diabaikan. Bot mengira berapa perkataan unik yang muncul dalam mesej:
- **2 atau lebih** sepadan, atau **1** sepadan tanpa penapis lain → jawab dengan **butiran** homestay itu (bilik, harga, rating, kemudahan, tarikh sudah ditempah).
- Jika ada tarikh, bot semak sama ada **masih kosong** dan kira anggaran harga.

### Langkah 8: Carian
Semua penapis digabung menjadi satu query SQL (`run_search`). Ketersediaan tarikh disemak dengan:
```sql
NOT EXISTS (SELECT 1 FROM bookings b
            WHERE b.homestay_id = h.id AND b.status <> 'cancelled'
              AND b.check_in < :check_out AND b.check_out > :check_in)
```
Bot pulangkan 4 terbaik + jumlah keseluruhan.

### Langkah 9: Tiada hasil
Bot buang syarat mengikut turutan **bajet → kemudahan → tetamu → kategori → tarikh** sehingga ada hasil, dan beritahu pengguna syarat mana yang diabaikan. Jika masih kosong, beri cadangan umum.

---

## 5. Data dari database

| Jadual | Lajur yang digunakan bot |
|---|---|
| `homestays` | id, name, location, state, category, amenities (dipisah koma), price_per_night, max_guests, rooms, image_url, is_active |
| `reviews` | homestay_id, rating → purata rating & bilangan ulasan |
| `bookings` | homestay_id, user_id, check_in, check_out, status → tarikh kosong & "tempahan saya" |

**Kelebihan:** bila admin tambah homestay atau bandar baharu, bot terus kenal tanpa ubah kod, sebab senarai lokasi dibaca dari database setiap kali.

---

## 6. Logik cadangan soalan (chips)

- Setiap jawapan server menghantar senarai `chips` yang sesuai dengan konteks. Contohnya selepas "cara tempah" → `Daftar akaun`, `Cara bayar`, `Boleh batal?`; selepas carian → `Bawah RM200`, `Ada kolam renang`, dll.
- Di pelayar, `chatbot.js` **membuang chip yang sama dengan soalan terakhir** pengguna dan hadkan kepada 5.
- Bila tetingkap dibuka kali pertama, bot hantar `"hai"` secara senyap untuk dapat ucapan alu-aluan.
- Sejarah chat disimpan dalam `sessionStorage` (hilang bila tab ditutup).
- Semua teks pengguna di-*escape* sebelum dipaparkan (elak XSS), dan pautan hanya dibenarkan ke laluan dalaman `/homestaybookingsystem/...`.

---

## 7. Apa yang perlu anda sediakan untuk website lain

1. **Skema jadual** website baharu (nama jadual dan lajur), terutamanya jadual "item" yang bot perlu cari (produk/bilik/kursus/servis).
2. **3 hingga 5 baris contoh data** dari jadual itu.
3. **Senarai soalan lazim (FAQ) dan jawapannya** untuk bisnes anda.
4. **Penapis** yang pelanggan biasa guna (lokasi? harga? saiz? tarikh?).
5. **Nama, personaliti dan bahasa** bot (cth "Mak Teh", mesra, Bahasa Melayu santai + emoji).
6. **Bahasa pengaturcaraan** website (PHP/MySQL, Laravel, Node, WordPress...).
7. Laluan URL untuk halaman butiran item, log masuk dan daftar.

---

## 8. Prompt siap guna untuk AI lain

Salin semua di bawah, gantikan bahagian dalam `[KURUNGAN]`, kemudian tampal kepada AI pilihan anda.

````text
Bina chatbot berasaskan peraturan (rule-based, TANPA API AI luar) untuk website saya.
Ia mesti berfungsi seperti spesifikasi di bawah.

## Konteks website
- Jenis bisnes: [cth: kedai kek / sewa kereta / pusat tuisyen]
- Stack: [cth: PHP 8 + MySQL (XAMPP), PDO]
- URL asas: [cth: /namaprojek/]
- Halaman butiran item: [cth: produk.php?id=ID]
- Halaman log masuk / daftar: [cth: login.php / register.php]
- Sesi pengguna log masuk disimpan dalam: [cth: $_SESSION['user'] dengan id, name]

## Skema database
[Tampal CREATE TABLE untuk jadual item utama, jadual ulasan (jika ada) dan jadual tempahan/pesanan (jika ada)]

## Contoh data
[Tampal 3-5 baris INSERT atau jadual contoh]

## Persona bot
- Nama: [cth: Mak Teh]
- Bahasa: [cth: Bahasa Melayu santai, mesra, guna emoji secara sederhana]
- Jawapan ringkas, sentiasa tawarkan langkah seterusnya.

## Seni bina (wajib ikut)
1. Endpoint backend `api/chatbot.[php/js]`:
   - Terima POST JSON: {"message": "teks pengguna"}
   - Pulangkan JSON: {"reply": "teks", "cards": [...], "chips": [...]}
   - `reply` boleh guna **tebal**, *condong*, [teks](/pautan-dalaman) dan \n.
   - `cards`: maksimum 4 item, setiap satu {name, location/subtitle, price, rating, image, url}.
   - `chips`: 3-5 cadangan soalan seterusnya yang sesuai dengan konteks jawapan.
   - Gunakan prepared statements untuk SEMUA query. Hadkan mesej kepada 300 aksara.
2. Pemprosesan mengikut turutan; padanan pertama terus menjawab:
   a. Mesej kosong → minta pengguna taip soalan.
   b. Perbualan ringkas (hanya jika mesej < 40 aksara): salam (jawab "Waalaikumussalam"),
      sapaan (hai/hello), apa khabar, terima kasih, ok/baik, bye.
   c. Soalan lazim (FAQ) dari senarai saya di bawah.
   d. "Pesanan/tempahan saya" → jika log masuk, senaraikan rekod akan datang; jika tidak, beri pautan log masuk.
   e. Kesan TARIKH (jika bisnes saya guna tarikh): "20 nov", "20-22 nov", "20/11", "esok", "lusa",
      "hujung minggu ini" (Jumaat-Ahad). Tarikh lepas tanpa tahun = tahun depan.
      Buang teks tarikh daripada mesej sebelum kesan penapis lain.
   f. Kesan PENAPIS: [senaraikan: lokasi, kategori, harga maksimum, kapasiti, ciri/kemudahan].
      Senarai lokasi/kategori MESTI dibaca dari database (bukan hardcode) + alias singkatan.
      Kata kunci untuk setiap kategori/ciri: [beri senarai].
   g. Kesan NAMA item tertentu: pecah nama kepada perkataan, abaikan perkataan umum,
      kira padanan. Jika ≥2 padanan, atau 1 padanan tanpa penapis lain → jawab dengan butiran
      item itu (harga, ciri, rating, ketersediaan jika ada tarikh).
   h. Carian: gabungkan semua penapis dalam satu SQL, susun ikut popular/rating/harga,
      pulangkan 4 terbaik + jumlah. Semak ketersediaan tarikh dengan NOT EXISTS pada jadual tempahan.
   i. Tiada hasil: longgarkan syarat satu demi satu (bajet → ciri → kapasiti → kategori → tarikh)
      dan beritahu pengguna syarat mana yang diabaikan.
   j. Tidak faham: beri 3-4 contoh soalan yang boleh ditanya + chips lalai.
3. Padanan kata kunci mesti ikut sempadan perkataan penuh (Unicode-aware), supaya "hi" tidak sepadan dengan "hidayah".

## Widget frontend
- Butang bulat terapung di kanan bawah; klik membuka tetingkap chat (≈420px lebar, skrin penuh di telefon < 640px).
- Kepala: avatar, nama bot, "dalam talian". Badan: gelembung mesej (bot kiri putih, pengguna kanan berwarna).
- Penunjuk "sedang menaip" (3 titik) semasa menunggu jawapan.
- Kad item sebagai karusel mendatar yang boleh diklik ke halaman butiran.
- Chips dipapar BERBILANG BARIS (flex-wrap) di atas kotak input dengan tajuk "Cadangan soalan".
  Jangan ulang chip yang sama dengan soalan terakhir pengguna.
- Bila dibuka kali pertama, hantar "hai" secara senyap untuk ucapan alu-aluan.
- Simpan sejarah dalam sessionStorage. Escape semua teks sebelum dipapar (elak XSS);
  hanya benarkan pautan ke laluan dalaman.
- Tema warna: [cth: hijau zamrud #0b3b2e dan emas #c9a24a].

## FAQ bisnes saya
[Senaraikan soalan + jawapan, cth:
- Cara pesan: ...
- Cara bayar: ...
- Polisi batal/pulangan: ...
- Waktu operasi: ...
- Hubungi: telefon, WhatsApp, emel]

## Penghantaran
Beri kod lengkap untuk: endpoint backend, fail JS widget, HTML widget, dan CSS.
Sertakan 20 contoh soalan ujian beserta jawapan yang dijangka supaya saya boleh uji bot.
````

---

## 9. Tip

- **Uji dengan banyak soalan sebenar** dan tambah kata kunci yang tertinggal. Begitulah bot Teratak ditambah baik (60+ soalan diuji).
- Simpan senarai kata kunci dalam tatasusunan di bahagian atas fail supaya mudah dikemas kini.
- Jika kemudian mahu bot yang benar-benar "faham" ayat bebas, anda boleh tukar langkah 2-9 kepada panggilan API model AI (cth Claude), dengan data database dihantar sebagai konteks. Format input/output JSON di atas boleh dikekalkan supaya widget tidak perlu diubah.
