/* ===== BM/EN: kamus terjemahan ringkas =====
   Menukar teks yang sepadan tepat. Teks yang tiada dalam kamus kekal dalam BM.
   Tambah terjemahan baharu dalam objek D di bawah (BM : EN). */
(function () {
  const D = {
    /* v9.8 nav & halaman baharu */
    'Cari': 'Search', 'Katalog': 'Catalog', 'Mulakan': 'Get started', 'Bahasa & kod': 'Languages & code', 'Reka bentuk & sistem': 'Design & systems', 'Perniagaan': 'Business',
    'HTML & CSS': 'HTML & CSS', 'JavaScript': 'JavaScript', 'Python': 'Python', 'Bahasa pengaturcaraan': 'Programming languages', 'Jenis-jenis bar': 'Types of bars', 'Kamus istilah': 'Glossary', 'Kamus': 'Glossary',
    'Semua': 'All', 'Semua istilah': 'All terms', 'Kuiz': 'Quiz', 'Demo hidup': 'Live demos', 'Hamburger': 'Hamburger', 'Efek': 'Effects', 'Bahasa lama': 'Old languages',
    /* belajar-anim (diterjemah v9.6) */
    "Tekan butang": "Press the button",
    "pada setiap animasi": "on each animation",
    "Baca gelembung cerita. Tekan": "Read the story bubbles. Press",
    "bila perlu": "when needed",
    "Jawab kuiz di hujung untuk lencana 🏆": "Answer the quiz at the end to earn badges 🏆",
    "HTTP dan API kedengaran sukar, tetapi ia sama seperti memesan makanan. Tonton satu pesanan dari awal sampai habis.": "HTTP and APIs sound hard, but it is just like ordering food. Watch one order from start to finish.",
    "Tekan Main!": "Press Play!",
    "Istilah:": "Terms:",
    "pelayar = pelanggan, API = pelayan, pelayan web = dapur, pangkalan data = peti sejuk, request = pesanan, response = hidangan.": "browser = customer, API = waiter, web server = kitchen, database = fridge, request = order, response = dish.",
    "WWW ialah jutaan \"rumah\" (laman web). Domain ialah nama rumah, dan DNS ialah buku alamat yang tahu di mana rumah itu.": "The WWW is millions of \"houses\" (websites). A domain is the house name, and DNS is the address book that knows where the house is.",
    "ialah rupa (warna, butang).": "is the look (colours, buttons).",
    "ialah rasa menggunakannya (mudah atau menyusahkan). Cuba dua permainan ini.": "is how it feels to use (easy or annoying). Try these two games.",
    "🎯 Permainan sasaran (hukum Fitts)": "🎯 Target game (Fitts's law)",
    "Tekan bintang secepat mungkin. Kecilkan sasaran dan lihat kenapa butang kecil di telefon menjengkelkan.": "Tap the star as fast as you can. Shrink the target and see why tiny buttons on phones are annoying.",
    "Saiz": "Size",
    "Set semula": "Reset",
    "👁️ Kontras & saiz butang": "👁️ Contrast & button size",
    "Beli sekarang": "Buy now",
    "Kontras warna": "Colour contrast",
    "Saiz butang": "Button size",
    "Peraturan UX ringkas": "Simple UX rules",
    "Satu halaman satu tujuan; butang utama jelas; teks cukup besar (16px ke atas); ruang kosong membantu mata; maklum balas bila sesuatu ditekan.": "One page, one purpose; a clear main button; large enough text (16px and up); white space rests the eyes; feedback when something is pressed.",
    "Peraturan 5 saat": "The 5-second rule",
    "Tunjuk halaman kepada kawan selama 5 saat, kemudian tanya: \"Laman ini tentang apa dan apa yang boleh dibuat?\" Jika dia tidak tahu, reka bentuk perlu diperbaiki.": "Show the page to a friend for 5 seconds, then ask: \"What is this site about and what can you do here?\" If they cannot say, the design needs fixing.",
    "Google menghantar robot yang merangkak dari satu pautan ke pautan lain. Halaman tanpa pautan tidak akan dijumpai. Tonton robot bekerja:": "Google sends a robot that crawls from link to link. A page with no links will not be found. Watch the robot work:",
    "▶ Hantar robot": "▶ Send the robot",
    "Tekan butang.": "Press the button.",
    "Sekarang cuba naikkan kedudukan kedai anda. Tandakan apa yang anda buat (nilai mata adalah ilustrasi, bukan formula sebenar Google):": "Now try to raise your shop's ranking. Tick what you do (the points are illustrative, not Google's real formula):",
    "Tajuk halaman jelas": "Clear page title",
    "Penerangan (meta) menarik": "Attractive description (meta)",
    "Laju dibuka": "Opens fast",
    "Selesa di telefon": "Comfortable on a phone",
    "Kandungan berguna & asli": "Useful and original content",
    "Pautan dari laman lain": "Links from other sites",
    "Kedudukan": "Ranking",
    "1,000 orang melawat kedai dalam talian anda. Berapa yang akhirnya membeli? Hidupkan penambahbaikan satu persatu dan lihat corong jualan.": "1,000 people visit your online shop. How many end up buying? Switch on the improvements one by one and watch the sales funnel.",
    "Gambar produk jelas": "Clear product photos",
    "Harga ditunjuk jelas": "Price shown clearly",
    "Mesra telefon": "Phone-friendly",
    "Butang WhatsApp": "WhatsApp button",
    "Bayaran mudah": "Easy payment",
    "Ulasan pelanggan": "Customer reviews",
    "pembeli": "buyers",
    "Angka adalah simulasi ilustrasi untuk belajar konsep, bukan ramalan jualan sebenar. Hasil sebenar bergantung produk, harga dan pasaran.": "The numbers are an illustrative simulation to learn the concept, not a real sales forecast. Real results depend on product, price and market.",
    "Apa berlaku dalam beberapa saat selepas anda menekan Enter? Ikut perjalanan itu.": "What happens in the few seconds after you press Enter? Follow the journey.",
    "Tekan butang untuk membaiki laman satu langkah demi satu langkah dan lihat perbezaannya.": "Press the button to fix the page step by step and see the difference.",
    "KEDAI KAMI LAGI MURAH": "OUR SHOP IS CHEAPER",
    "kami jual macam-macam barang murah murah semua ada datang la beli sekarang tekan sini": "we sell all kinds of cheap stuff everything is here come buy now press here",
    "Laman ini susah dibaca. Tekan \"Baiki\".": "This page is hard to read. Press \"Fix\".",
    "🔧 Baiki seterusnya": "🔧 Fix next",
    "Ulang": "Repeat",
    "Setiap jenis permintaan ada tugas kurier yang berbeza.": "Each type of request gives the courier a different job.",
    "GET: ambil": "GET: fetch",
    "POST: hantar baharu": "POST: send new",
    "PUT: kemas kini": "PUT: update",
    "DELETE: buang": "DELETE: remove",
    "Pilih satu jenis permintaan.": "Pick a type of request.",
    "Tonton sebagai video": "Watch as video",
    "Tiga animasi dalam bentuk video pendek (tanpa bunyi, dengan sari kata dalam gambar). Boleh dimainkan dalam kelas atau dikongsi.": "Three animations as short videos (no sound, with captions in the picture). Play them in class or share them.",
    "Bagaimana contoh.com dijumpai": "How contoh.com is found",
    "Jawab dan kumpul lencana. Kemajuan disimpan dalam pelayar anda sahaja.": "Answer and collect badges. Progress is saved in your browser only.",
    "Seterusnya:": "Next:",
    "✨ Tamat! Tekan Main lagi untuk ulang.": "✨ The end! Press Play again to repeat.",
    "Pelanggan (pelayar)": "Customer (browser)",
    "Pelayan (API)": "Waiter (API)",
    "Dapur (pelayan web)": "Kitchen (web server)",
    "Peti sejuk (pangkalan data)": "Fridge (database)",
    "Anda lapar dan mahu nasi lemak. Anda tidak masuk dapur sendiri.": "You are hungry and want nasi lemak. You do not walk into the kitchen yourself.",
    "1. Anda beri PESANAN kepada pelayan. Dalam web ini dipanggil \"request\" (GET /menu/nasi-lemak).": "1. You give the waiter your ORDER. On the web this is called a \"request\" (GET /menu/nasi-lemak).",
    "2. Pelayan hantar pesanan ke dapur. Pelayan = API: orang tengah yang tahu cara bercakap dengan dapur.": "2. The waiter takes the order to the kitchen. Waiter = API: the go-between who knows how to talk to the kitchen.",
    "3. Dapur ambil bahan dari peti sejuk (pangkalan data).": "3. The kitchen gets ingredients from the fridge (database).",
    "4. Bahan kembali ke dapur, dimasak jadi hidangan.": "4. The ingredients return to the kitchen and are cooked into a dish.",
    "5. Pelayan hantar hidangan kepada anda. Ini RESPONS. Kod 200 OK bermaksud \"berjaya\"!": "5. The waiter brings the dish to you. This is the RESPONSE. Code 200 OK means \"success\"!",
    "Kalau menu tiada? Pelayan cakap 404: \"tiada dalam menu\". Kalau dapur terbakar? 500: \"masalah di dapur\".": "What if it is not on the menu? The waiter says 404: \"not on the menu\". What if the kitchen is on fire? 500: \"problem in the kitchen\".",
    "Komputer anda": "Your computer",
    "Buku alamat (DNS)": "Address book (DNS)",
    "Rumah laman web (pelayan)": "Website house (server)",
    "Anda taip \"contoh.com\". Tetapi komputer hanya faham nombor, macam 203.0.113.7 (alamat IP).": "You type \"contoh.com\". But computers only understand numbers, like 203.0.113.7 (an IP address).",
    "Komputer bertanya buku alamat internet (DNS): \"Di mana rumah contoh.com?\"": "The computer asks the internet's address book (DNS): \"Where is the house of contoh.com?\"",
    "DNS menjawab: \"Di 203.0.113.7!\"": "DNS answers: \"At 203.0.113.7!\"",
    "Sekarang komputer pergi terus ke rumah itu dan minta laman web.": "Now the computer goes straight to that house and asks for the web page.",
    "Pelayan hantar laman balik. Semua ini berlaku dalam sekelip mata! Domain = nama rumah, hosting = tanah dan rumah itu.": "The server sends the page back. All this happens in the blink of an eye! Domain = house name, hosting = the land and the house.",
    "Anda tekan Enter": "You press Enter",
    "Salam selamat (TLS)": "Secure handshake (TLS)",
    "1. Anda taip alamat dan tekan Enter.": "1. You type the address and press Enter.",
    "2. Cari alamat IP melalui DNS.": "2. Look up the IP address through DNS.",
    "3. Berjabat tangan secara rahsia (HTTPS) supaya tiada yang mengintip.": "3. A secret handshake (HTTPS) so nobody can spy.",
    "4. Hantar permintaan ke pelayan web.": "4. Send the request to the web server.",
    "5. Pelayan bertanya pangkalan data.": "5. The server asks the database.",
    "6. Data kembali, halaman disusun dan dihantar ke skrin anda.": "6. The data returns, the page is assembled and sent to your screen.",
    "Mula: sukar dibaca": "Start: hard to read",
    "Teks lebih besar dan jelas": "Larger, clearer text",
    "Saiz dan jenis huruf yang selesa dibaca.": "A comfortable font size and typeface.",
    "Kontras warna yang betul": "Correct colour contrast",
    "Tajuk kuning atas putih tidak kelihatan. Tukar kepada gelap.": "A yellow title on white is invisible. Change it to dark.",
    "Satu tindakan utama yang jelas": "One clear main action",
    "Butang besar, berwarna, dengan kata kerja yang jelas.": "A big, coloured button with a clear verb.",
    "Ruang dan susunan": "Space and layout",
    "Jarak lega membantu mata berehat. Laman nampak profesional.": "Generous spacing rests the eyes. The page looks professional.",
    "Ambil: kurier pergi ke gudang dan bawa pulang salinan produk 5. Tiada apa diubah.": "Fetch: the courier goes to the warehouse and brings back a copy of product 5. Nothing is changed.",
    "Hantar baharu: kurier letak produk baharu di gudang. Jawapan: 201 Created.": "Send new: the courier puts a new product in the warehouse. Reply: 201 Created.",
    "Kemas kini: kurier ganti produk 5 dengan versi baharu.": "Update: the courier replaces product 5 with a new version.",
    "Buang: kurier keluarkan produk 5 dari gudang. Hati-hati, tidak boleh dipatah balik!": "Remove: the courier takes product 5 out of the warehouse. Careful, it cannot be undone!",
    "Apa itu API dalam analogi restoran?": "What is an API in the restaurant analogy?",
    "Pelayan yang menghubungkan anda dengan dapur": "The waiter who connects you to the kitchen",
    "API ialah orang tengah yang membawa permintaan dan jawapan.": "An API is the go-between that carries requests and answers.",
    "Kod 404 bermaksud apa?": "What does code 404 mean?",
    "Pelayan rosak": "The server is broken",
    "Tidak dijumpai": "Not found",
    "Perlu log masuk": "Login required",
    "404 = tiada sumber itu di alamat tersebut.": "404 = that resource does not exist at that address.",
    "Apa fungsi DNS?": "What does DNS do?",
    "Menyimpan gambar": "Stores pictures",
    "Menukar nama domain kepada alamat IP": "Turns a domain name into an IP address",
    "Menghantar e-mel": "Sends email",
    "Memadam virus": "Deletes viruses",
    "DNS ialah buku alamat internet.": "DNS is the internet's address book.",
    "Mana satu penambahbaikan UX?": "Which one is a UX improvement?",
    "Warna kelip-kelip": "Flashing colours",
    "Butang utama yang jelas dan cukup besar": "A clear main button that is big enough",
    "Teks sangat kecil": "Very small text",
    "Seratus butang": "A hundred buttons",
    "Satu tindakan utama yang jelas memudahkan pengguna.": "One clear main action makes it easy for users.",
    "Mengapa halaman tanpa pautan sukar dijumpai Google?": "Why is a page with no links hard for Google to find?",
    "Google malas": "Google is lazy",
    "Robot merangkak melalui pautan": "The robot crawls through links",
    "Terlalu cantik": "Too pretty",
    "Robot mengikut pautan dari halaman ke halaman.": "The robot follows links from page to page.",
    "PUT dalam API biasanya untuk...": "PUT in an API is usually for...",
    "Mengambil data": "Fetching data",
    "Mengemas kini data": "Updating data",
    "Memadam data": "Deleting data",
    "Melihat lencana": "Viewing badges",
    "PUT menggantikan atau mengemas kini sumber sedia ada.": "PUT replaces or updates an existing resource.",
    "Jom mula belajar!": "Let's start learning!", "Web macam restoran": "The web is like a restaurant", "Kenali web": "Know the web", "Tulis kod pertama": "Write your first code", "Reka yang cantik": "Design beautifully", "Kurier data": "Data courier", "Rumah data": "Home of data", "Dijumpai Google": "Found by Google", "Kedai kecil": "Small shop", "Dunia fizikal": "The physical world",
    /* navigasi & umum */
    '⏸ Jeda': '⏸ Pause', '▶ Sambung': '▶ Resume', '▶ Main': '▶ Play',
    '🧭 Baru? Mula dari sini. 3 langkah sahaja:': '🧭 New here? Start here. Just 3 steps:',
    '🧭 Tak tahu nak mula dari mana? Tekan kad nombor 1 di bawah.': '🧭 Not sure where to start? Press card number 1 below.',
    'Tonton animasi (paling mudah, tiada kod)': 'Watch the animation (easiest, no code)', 'Belajar asas web': 'Learn web basics', 'Cuba tulis kod sendiri': 'Try writing code yourself',
    'Hai! Tekan kad nombor 1 untuk mula 👇': 'Hi! Press card number 1 to start 👇', 'Tekan ▶ Main, lalu baca gelembung cerita.': 'Press ▶ Play, then read the story bubbles.',
    'Selesai baca? Tekan "Topik seterusnya" di bawah.': 'Done reading? Press "Next topic" below.',
    'Mula': 'Start', 'Utama': 'Home', 'Efek': 'Effects', 'Reka Bentuk': 'Design', 'Pustaka': 'Library', '3 Cara': '3 Ways', 'Panduan': 'Guide',
    'Teknologi': 'Technology', 'Templat': 'Templates', 'Makmal': 'Lab', 'Belajar': 'Learn',
    '← Kembali ke Mula': '← Back to Start', 'Topik seterusnya': 'Next topic', 'Tahniah, laluan selesai!': 'Congratulations, path complete!', 'Kembali ke Mula 🎉': 'Back to Start 🎉',
    '🧒 Mod Kanak-kanak': '🧒 Kids mode', '🖥️ Mod Kelas': '🖥️ Class mode', '🔊 Bunyi': '🔊 Sound', 'Keluar mod kelas': 'Exit class mode',
    /* laluan topik */
    'Belajar melalui animasi': 'Learn through animation', 'Belajar web dari asas': 'Learn the web from scratch', 'Makmal Kod': 'Code Lab', 'UI/UX dengan mendalam': 'UI/UX in depth',
    'API praktikal': 'Practical APIs', 'Pangkalan data & SQL': 'Databases & SQL', 'SEO & pemasaran SME': 'SEO & marketing for SMEs', 'Perniagaan asas': 'Business basics', 'IoT & web': 'IoT & web', 'Templat siap guna': 'Ready-made templates',
    /* mula.html */
    'Mula di sini 👋': 'Start here 👋',
    'Belajar web, reka bentuk, API, pangkalan data, SEO dan perniagaan kecil dengan animasi dan permainan. Percuma untuk semua.': 'Learn the web, design, APIs, databases, SEO and small business through animations and games. Free for everyone.',
    'Laluan belajar': 'Learning path', 'Guru & kanak-kanak': 'Teachers & kids', 'Kongsi': 'Share',
    'Laluan belajar yang dicadangkan': 'Suggested learning path',
    'Ikut turutan, atau pilih topik yang anda suka. Semuanya percuma, tiada akaun, dan berjalan dalam pelayar.': 'Follow the order, or pick any topic you like. Everything is free, no account needed, and runs in your browser.',
    '1. Tonton animasi': '1. Watch the animations', 'Mula di sini. Restoran web, DNS, UI/UX, SEO dan kedai kecil dalam cerita bergerak.': 'Start here. The web restaurant, DNS, UI/UX, SEO and a small shop as moving stories.',
    '2. Belajar web dari asas': '2. Learn the web from scratch', 'Domain, hosting, HTTP, keselamatan dan cara deploy.': 'Domains, hosting, HTTP, security and how to deploy.',
    '3. Tulis kod pertama': '3. Write your first code', 'Sepuluh misi HTML, CSS & JavaScript dengan semakan automatik.': 'Ten HTML, CSS & JavaScript missions with automatic checking.',
    '4. UI/UX mendalam': '4. UI/UX in depth', 'Kontras, tipografi, ruang dan kebolehcapaian.': 'Contrast, typography, spacing and accessibility.',
    '5. Cuba API sebenar': '5. Try a real API', 'Panggil API awam dan fahami kod status.': 'Call a public API and understand status codes.',
    '6. Pangkalan data & SQL': '6. Databases & SQL', 'Jadual, JOIN, indeks dan transaksi.': 'Tables, JOINs, indexes and transactions.',
    '7. SEO & pemasaran': '7. SEO & marketing', 'Supaya pelanggan menjumpai anda.': 'So customers can find you.',
    '8. Perniagaan asas': '8. Business basics', 'Harga, margin dan titik pulang modal.': 'Pricing, margin and break-even.',
    '9. IoT & web': '9. IoT & web', 'Sensor, ESP32 dan kehadiran.': 'Sensors, ESP32 and attendance.',
    '10. Guna templat': '10. Use templates', '106 templat siap pakai untuk bermula.': '106 ready-to-use templates to get started.',
    'Untuk guru, ibu bapa dan kanak-kanak': 'For teachers, parents and kids',
    'Butang di penjuru kanan bawah: tulisan lebih besar dan bunyi kecil bila jawapan betul.': 'Button at the bottom right: larger text and a small sound when an answer is right.',
    'Tulisan sangat besar untuk projektor. Tekan "Keluar mod kelas" di penjuru atas untuk kembali.': 'Very large text for projectors. Press "Exit class mode" at the top corner to go back.',
    '🏆 Lencana': '🏆 Badges', 'Kumpul lencana dengan menonton, menjawab kuiz dan menyelesaikan misi kod. Disimpan dalam pelayar anda sahaja, tiada data dihantar ke mana-mana.': 'Earn badges by watching, answering quizzes and completing code missions. Stored in your browser only; no data is sent anywhere.',
    '🖨️ Cetak': '🖨️ Print', 'Setiap halaman boleh dicetak atau disimpan sebagai PDF untuk kegunaan kelas.': 'Every page can be printed or saved as PDF for classroom use.',
    'Kongsi dan bantu': 'Share and help', 'Jika halaman ini membantu, kongsikan pautan kepada rakan atau pelajar. Anda juga boleh menyumbang topik baharu; lihat CONTRIBUTING.md dalam repositori.': 'If this page helps, share the link with friends or students. You can also contribute new topics; see CONTRIBUTING.md in the repository.',
    '📋 Salin pautan halaman ini': '📋 Copy this page link',
    /* tajuk halaman belajar */
    'Belajar melalui animasi 🎬': 'Learn through animation 🎬',
    'Lima cerita bergerak dan permainan kecil untuk memahami web dengan mudah. Tidak perlu tahu kod. Sesuai untuk kanak-kanak, pelajar dan usahawan kecil.': 'Five moving stories and small games to understand the web easily. No coding knowledge needed. Great for kids, students and small business owners.',
    'Web itu macam restoran 🍛': 'The web is like a restaurant 🍛', 'Bagaimana "contoh.com" dijumpai? 📖': 'How is "contoh.com" found? 📖',
    'UI dan UX: cantik sahaja tidak cukup 🎨': 'UI and UX: pretty is not enough 🎨', 'SEO: supaya orang jumpa laman anda 🕷️': 'SEO: so people find your site 🕷️',
    'Kedai kecil (SME) di internet 🛍️': 'A small shop (SME) on the internet 🛍️', 'Perjalanan satu klik ⚡': 'The journey of one click ⚡',
    'Reka bentuk buruk jadi baik ✨': 'Bad design made good ✨', 'Kurier API: GET, POST, PUT, DELETE 📦': 'The API courier: GET, POST, PUT, DELETE 📦',
    'Uji pengetahuan anda 🧠': 'Test your knowledge 🧠', 'Restoran web': 'Web restaurant', 'Buku alamat': 'Address book', 'Kedai kecil': 'Small shop', 'Satu klik': 'One click',
    'Baiki reka bentuk': 'Fix the design', 'Kurier API': 'API courier', 'Video': 'Video', 'Kuiz': 'Quiz',
    'Belajar Web: kenali dari dalam': 'Learn the Web: know it from the inside', 'Apa itu website?': 'What is a website?', 'Domain & DNS': 'Domain & DNS', 'Hosting & pelayan': 'Hosting & servers',
    'HTTP & HTTPS': 'HTTP & HTTPS', 'Keselamatan asas': 'Security basics', 'Uji diri': 'Test yourself', 'Glosari': 'Glossary', 'Tonton': 'Watch',
    'Makmal Kod: belajar HTML & CSS dengan tugasan 💻': 'Code Lab: learn HTML & CSS with tasks 💻',
    'Tulis kod sebenar dan lihat hasilnya serta-merta. Sepuluh misi kecil: enam HTML/CSS dan empat JavaScript.': 'Write real code and see the result instantly. Ten small missions: six HTML/CSS and four JavaScript.',
    'UI/UX dengan mendalam 🎨': 'UI/UX in depth 🎨', 'Warna, tipografi, ruang, kebolehcapaian dan cara menguji reka bentuk. Dengan alat interaktif.': 'Colour, typography, spacing, accessibility and how to test a design. With interactive tools.',
    'Kontras': 'Contrast', 'Tipografi': 'Typography', 'Ruang': 'Spacing', 'Akses': 'Access', 'Menguji': 'Testing',
    'API praktikal: cuba sendiri 🔌': 'Practical APIs: try it yourself 🔌', 'Panggil API awam sebenar, lihat permintaan dan respons, dan fahami kod status.': 'Call a real public API, see the request and response, and understand status codes.',
    'Cuba API': 'Try an API', 'Kod': 'Code', 'Kod status': 'Status codes',
    'Pangkalan Data & SQL: tempat data hidup': 'Databases & SQL: where data lives', 'Apa itu': 'What is it', 'Cuba SQL': 'Try SQL', 'Indeks': 'Indexes', 'Relasi & normalisasi': 'Relations & normalisation', 'Transaksi': 'Transactions', 'Pilih jenis': 'Pick a type', 'Amalan baik': 'Good practice',
    'SEO & pemasaran untuk SME 🔍': 'SEO & marketing for SMEs 🔍', 'Supaya pelanggan menjumpai kedai anda: pratonton carian, niat carian, senarai semak dan cara pemasaran murah.': 'So customers find your shop: search preview, search intent, a checklist and low-cost marketing.',
    'Pratonton Google': 'Google preview', 'Niat carian': 'Search intent', 'Senarai semak': 'Checklist', 'Pemasaran SME': 'SME marketing',
    'Perniagaan asas untuk pemula 💰': 'Business basics for beginners 💰', 'Kalkulator harga dan titik pulang modal, serta peraturan wang ringkas untuk usahawan kecil.': 'A price and break-even calculator, plus simple money rules for small business owners.',
    'Harga & margin': 'Price & margin', 'Titik pulang modal': 'Break-even', 'Peraturan wang': 'Money rules',
    'IoT & Web: bila dunia fizikal bercakap dengan laman web': 'IoT & Web: when the physical world talks to a website',
    'Apa itu IoT': 'What is IoT', 'Sensor ke dashboard': 'Sensor to dashboard', 'Perkakasan': 'Hardware', 'Apa boleh buat': 'What you can build', 'Kehadiran: tanpa CCTV': 'Attendance without CCTV', 'CCTV AI': 'AI CCTV',
    'Privasi & undang-undang': 'Privacy & law', 'Keselamatan IoT': 'IoT security', 'Hosting untuk IoT': 'Hosting for IoT', 'Jalan belajar': 'Learning path'
  };
  const attrs = ['aria-label', 'title', 'placeholder'];
  const orig = new WeakMap();
  let obs;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  function tr(node, en) {
    if (node.nodeType === 3) {
      const t = norm(node.nodeValue); if (!t) return;
      if (!orig.has(node)) orig.set(node, node.nodeValue);
      const base = norm(orig.get(node));
      if (en) { const k = D[base]; if (k) node.nodeValue = orig.get(node).replace(base, k); }
      else if (orig.has(node)) node.nodeValue = orig.get(node);
    }
  }
  function walk(root, en) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(n.parentNode.nodeName) ? 3 : 1 });
    let n; const list = []; while ((n = w.nextNode())) list.push(n);
    list.forEach(x => tr(x, en));
  }
  /* h2/h3 dengan nombor dalam <span class="n"> dipadankan melalui nod teks sendiri */
  function apply() {
    const en = (function () { try { return localStorage.getItem('lang') === 'en'; } catch (e) { return false; } })();
    document.documentElement.lang = en ? 'en' : 'ms';
    if (obs) obs.disconnect();
    walk(document.body, en);
    attrs.forEach(a => document.querySelectorAll('[' + a + ']').forEach(el => {
      const k = 'data-o-' + a; if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
      const o = el.getAttribute(k); el.setAttribute(a, en && D[o] ? D[o] : o);
    }));
    const note = document.getElementById('i18nNote');
    if (en && !note) { const d = document.createElement('div'); d.id = 'i18nNote'; d.className = 'i18n-note'; d.textContent = 'English: the Start page and the animation lessons are fully translated. On other pages the menus and headings are in English, but the detailed lesson text is still in Malay (being translated).'; document.body.insertBefore(d, document.body.firstChild.nextSibling); }
    if (!en && note) note.remove();
    obs = new MutationObserver(m => { if (en) m.forEach(x => x.addedNodes.forEach(a => { if (a.nodeType === 1) walk(a, true); else if (a.nodeType === 3) tr(a, true); })); });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.I18N = { apply, D };
  apply();
})();
