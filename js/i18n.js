/* ===== BM/EN: kamus terjemahan ringkas =====
   Menukar teks yang sepadan tepat. Teks yang tiada dalam kamus kekal dalam BM.
   Tambah terjemahan baharu dalam objek D di bawah (BM : EN). */
(function () {
  const D = {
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
    if (en && !note) { const d = document.createElement('div'); d.id = 'i18nNote'; d.className = 'i18n-note'; d.textContent = 'English is available for the Start page, page titles, menus and navigation. Detailed lessons are still in Malay (Bahasa Melayu) and are being translated.'; document.body.insertBefore(d, document.body.firstChild.nextSibling); }
    if (!en && note) note.remove();
    obs = new MutationObserver(m => { if (en) m.forEach(x => x.addedNodes.forEach(a => { if (a.nodeType === 1) walk(a, true); else if (a.nodeType === 3) tr(a, true); })); });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.I18N = { apply, D };
  apply();
})();
