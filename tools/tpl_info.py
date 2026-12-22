# Suntik / kemas kini blok "Apa yang digunakan dalam templat ini" di bawah setiap templat.
# Jalankan dari akar repo:  python3 tools/tpl_info.py
# Blok dibalut penanda <!--TPL-INFO--> ... <!--/TPL-INFO--> supaya boleh dijana semula.
import os, re, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TDIR = os.path.join(ROOT, 'templates')

# fail: (prestasi, [efek & animasi], [fungsi JS], [komponen untuk padanan Tailwind/Bootstrap])
M = {
'dashboard-cerah': ('Sederhana', ['Nombor count-up (rAF)', 'Sparkline SVG dilukis (stroke-dashoffset)', 'Donut @property beranimasi', 'Bar scaleX', 'Kilauan (shine) pada kad', 'Tilt 3D ikut tetikus', 'Reveal on scroll', 'Marquee', 'Ping status'], ['Count-up nombor', 'Tooltip carta ikut tetikus', 'Tilt 3D (pointermove)', 'Reveal + jeda animasi (IntersectionObserver)', 'Semak prefers-reduced-motion'], ['grid', 'card', 'navbar', 'sidebar', 'progress', 'badge', 'tooltip']),
'dashboard-gelap': ('Sederhana', ['Border berputar (@property sudut)', 'Gauge conic-gradient', 'Carta bar scaleY', 'Heatmap', 'Log langsung masuk satu-satu', 'Garis imbasan (scan)', 'Teks gradient', 'Ping status'], ['Log langsung (setInterval)', 'Count-up nombor', 'Jeda animasi luar skrin', 'Semak prefers-reduced-motion'], ['grid', 'card', 'navbar', 'progress', 'badge', 'table']),
'app-mobile': ('Ringan', ['Bottom sheet naik dari bawah', 'Bar bajet tumbuh', 'Item transaksi masuk', 'Sorok/tunjuk baki (blur teks)'], ['Bottom nav tukar tab', 'Buka/tutup bottom sheet', 'Tambah transaksi ke senarai', 'Sorok baki'], ['navbar', 'card', 'offcanvas', 'form', 'progress', 'list']),
'landing': ('Sederhana', ['Garisan tangan SVG dilukis', 'Mockup terapung', 'Marquee logo', 'Kad flip 3D', 'Toggle harga bulanan/tahunan', 'Testimoni scroll-snap', 'Kilauan butang', 'Reveal on scroll'], ['Toggle harga', 'Count-up statistik', 'Reveal (IntersectionObserver)', 'FAQ guna <details> (tanpa JS)'], ['navbar', 'grid', 'card', 'accordion', 'button', 'carousel']),
'marketing': ('Sederhana', ['Teks outline besar', 'Lencana berputar', 'Countdown', 'Jalur marquee bersilang', 'Kad neo-brutal goyang', 'Konfeti CSS jatuh', 'Slider sebelum/selepas (clip-path)'], ['Countdown ke tarikh', 'Salin kod baucer (Clipboard API)', 'Slider sebelum/selepas (pointermove)', 'Reveal on scroll'], ['grid', 'card', 'button', 'badge', 'carousel']),
'agensi': ('Ringan', ['Tipografi gergasi naik', 'Marquee bersilang', 'Hover isi penuh pada senarai servis', 'Lencana berputar'], ['Reveal on scroll', 'Tahun auto'], ['navbar', 'grid', 'list', 'button']),
'produk': ('Sederhana', ['Zoom imej ikut tetikus', 'Tukar warna (CSS variable)', 'Stepper nombor gelongsor', 'Butang troli bertukar', 'Wishlist pecah', 'Degupan', 'Bar beli melekat'], ['Galeri thumbnail', 'Tukar varian warna', 'Kuantiti +/-', 'Tambah ke troli', 'Tab maklumat', 'Bunyi klik (Web Audio, pilihan)'], ['grid', 'card', 'tabs', 'button', 'badge', 'sticky']),
'shopping': ('Sederhana', ['Kategori scroll-snap', 'Karusel banner + dot', 'Flash timer', 'Skeleton shimmer', 'Item terbang ke troli (WAAPI)', 'Laci troli', 'Bar penghantaran percuma'], ['Penapis + chip', 'Grid/senarai', 'Troli: tambah, kuantiti, jumlah', 'Karusel auto', 'Timer flash sale'], ['grid', 'card', 'carousel', 'offcanvas', 'badge', 'button', 'progress']),
'restoran': ('Ringan', ['Ken Burns pada hero', 'Menu bertab fade', 'Reveal on scroll'], ['Tab menu', 'Borang tempahan meja', 'Status waktu buka'], ['navbar', 'tabs', 'grid', 'card', 'form']),
'korporat': ('Ringan', ['Statistik count-up', 'Marquee pelanggan', 'Ikon terapung', 'Proses 4 langkah'], ['Count-up', 'Borang sebut harga', 'Menu mobile'], ['navbar', 'grid', 'card', 'form', 'sticky']),
'klinik': ('Ringan', ['Blob latar bergerak', 'Ping status dibuka', 'Accordion FAQ'], ['Pilih tarikh & slot masa', 'Status dibuka/tutup ikut jam', 'FAQ <details>'], ['navbar', 'card', 'accordion', 'form', 'badge', 'sticky']),
'hartanah': ('Ringan', ['Kad masuk', 'Hover angkat kad', 'Ikon kegemaran'], ['Carian & tapisan senarai', 'Tukar jual/sewa', 'Simpan kegemaran', 'Kalkulator pinjaman bulanan'], ['grid', 'card', 'form', 'badge', 'button']),
'portfolio': ('Ringan', ['Teks peranan bertukar (menaip)', 'Kursor berkelip', 'Projek hover', 'Bar kemahiran', 'Garis masa'], ['Typewriter (setInterval)', 'Bar kemahiran animasi', 'Reveal on scroll'], ['navbar', 'grid', 'card', 'progress', 'list', 'sticky']),
'portfolio-sinematik': ('Berat', ['Pintu masuk + loader', 'Tajuk gergasi', 'Karusel 3D (preserve-3d)', 'Kad bertindan', 'Lanyard berayun', 'Spotlight kursor', 'Equalizer muzik', 'Teks gradient', 'Kiub 3D'], ['Muzik latar (pilihan)', 'Karusel 3D ikut seret', 'Spotlight (pointermove)', 'Reveal + jeda animasi', 'Semak reduced-motion'], ['navbar', 'carousel', 'card', 'grid', 'modal']),
'blog': ('Ringan', ['Bar bacaan (scroll progress)', 'Drop cap', 'Kad masuk'], ['Bar progres bacaan', 'Tapis kategori', 'Borang surat berita'], ['navbar', 'grid', 'card', 'badge', 'form']),
'acara': ('Ringan', ['Countdown', 'Teks gradient bergerak', 'Pin peta melantun', 'Tab jadual'], ['Countdown', 'Jadual ikut hari (tab)', 'Pilih tiket'], ['navbar', 'tabs', 'grid', 'card', 'button']),
'kursus': ('Ringan', ['Butang tekan (box-shadow)', 'Progress bar', 'Testimoni scroll-snap', 'Goyang kad'], ['Silibus accordion', 'Kemajuan kursus', 'Reveal on scroll'], ['navbar', 'grid', 'card', 'accordion', 'progress', 'carousel']),
'laporan-sales': ('Ringan', ['KPI count-up', 'Sparkline dilukis', 'Cincin sasaran (stroke-dashoffset)', 'Bar bertindan scaleY', 'Papan pendahulu scaleX', 'Donut kehadiran conic-gradient'], ['Tukar tempoh (hari/minggu/bulan)', 'Tapis ikut salesperson', 'Tooltip bar', 'Jadual boleh susun (sort)', 'Cetak / PDF (@media print)'], ['grid', 'card', 'table', 'progress', 'badge', 'button-group', 'select']),
'saas-ai': ('Ringan', ['Teks gradient', 'Grid latar dengan mask', 'Demo prompt menaip', 'Skeleton → jawapan', 'Marquee logo bermask', 'Spotlight ikut kursor pada bento', 'Penunjuk harga gelongsor'], ['Typewriter prompt', 'Spotlight (--x/--y)', 'Toggle harga bulanan/tahunan', 'FAQ <details>', 'Reveal (IntersectionObserver)'], ['navbar', 'grid', 'card', 'accordion', 'button-group']),
'gym': ('Ringan', ['Tajuk muncul baris demi baris', 'Countdown promo', 'Jalur promo condong', 'Butang potong (clip-path)', 'Penanda BMI gelongsor'], ['Countdown', 'Jadual kelas ikut hari (tab)', 'Kalkulator BMI', 'Toggle pelan'], ['navbar', 'tabs', 'grid', 'card', 'form', 'progress']),
'salon': ('Ringan', ['Hero lengkung + kilauan', 'Bintang berkelip', 'Galeri masonry + kapsyen hover', 'Karusel testimoni auto'], ['Pilih stylist (:has + radio, tanpa JS)', 'Kira jumlah servis', 'Karusel testimoni + dot'], ['navbar', 'grid', 'card', 'form', 'carousel']),
'travel': ('Ringan', ['Matahari berdenyut', 'Awan hanyut', 'Kapal terbang ikut laluan (offset-path)', 'Gunung SVG', 'Kad zoom hover', 'Accordion grid-rows 0fr→1fr'], ['Tapis destinasi (chip + carian)', 'Accordion itinerari', 'Borang langgan'], ['navbar', 'grid', 'card', 'form', 'accordion', 'badge']),
'hotel': ('Ringan', ['Ken Burns latar hero', 'Garis menegak menitis', 'Butang isi dari tepi (scaleX)', 'Zoom gambar bilik', 'Lightbox fade + scale'], ['Widget tempahan: malam × kadar', 'Pilih bilik dari kad', 'Lightbox galeri (Esc tutup)', 'Reveal on scroll'], ['navbar', 'grid', 'card', 'form', 'modal']),
'kahwin': ('Ringan', ['Pintu sampul terbuka (rotateX)', 'Meterai berdenyut', 'Daun gugur', 'Butang muzik berputar', 'Pin peta melantun', 'Ucapan masuk'], ['Buka jemputan', 'Countdown ke majlis', 'Simpan ke kalendar (.ics)', 'RSVP + senarai ucapan'], ['card', 'form', 'list', 'button']),
'tadika': ('Ringan', ['Huruf beralun', 'Blob bertukar bentuk (border-radius)', 'Ikon terapung', 'Awan hanyut', 'Butang 3D ditekan', 'Konfeti JS'], ['Jadual harian + tanda "sekarang"', 'Borang daftar', 'Konfeti bila hantar'], ['navbar', 'grid', 'card', 'table', 'form']),
'bengkel': ('Ringan', ['Pita amaran bergerak', 'Gear berputar', 'Kad pilih servis (:has)', 'Jumlah tween (rAF)', 'Proses bernombor (CSS counter)'], ['Kalkulator anggaran (checkbox × saiz enjin)', 'Pilih hari & slot masa', 'Sahkan tempahan'], ['navbar', 'grid', 'card', 'form', 'list', 'button-group']),
'kurier': ('Ringan', ['Van bergerak di jalan', 'Header melengkung (clip-path)', 'Garis masa jejak masuk satu-satu', 'Titik semasa berdenyut', 'Bar progres scaleX'], ['Jejak bungkusan (regex nombor)', 'Jana garis masa status', 'Kalkulator kadar (berat × zon × jenis)'], ['navbar', 'form', 'list', 'progress', 'badge', 'card']),
'login': ('Ringan', ['Orb latar terapung', 'Penunjuk tab gelongsor', 'Label terapung (floating label)', 'Goncang bila salah', 'Spinner butang', 'Toast naik'], ['Tukar tab log masuk/daftar/lupa', 'Tunjuk/sorok kata laluan', 'Pengesahan borang (Constraint API)', 'Meter kekuatan kata laluan', 'Testimoni bertukar (WAAPI)'], ['form', 'tabs', 'button', 'toast', 'grid']),
'kanban': ('Ringan', ['Kad muncul (pop)', 'Lajur menyala bila seret', 'Kiraan melonjak', 'Dialog muncul'], ['Seret & lepas (HTML5 Drag and Drop)', 'Butang ← → untuk telefon', 'Tambah/padam tugasan (<dialog>)', 'Carian', 'Simpan dalam localStorage (try/catch)'], ['grid', 'card', 'modal', 'badge', 'progress', 'form']),
'invois': ('Ringan', ['Baris baru menyala', 'Baris dibuang gelongsor', 'Jumlah berkelip bila berubah', 'Cop DIBAYAR'], ['Edit teks terus (contenteditable)', 'Tambah/buang baris', 'Kira subjumlah, diskaun, SST', 'Cetak / PDF (@media print)'], ['table', 'form', 'button', 'badge']),
'resume': ('Ringan', ['Cincin avatar berputar (conic-gradient)', 'Bar kemahiran scaleX', 'Garis masa reveal', 'Suis tema gelongsor'], ['Tema gelap/cerah (CSS variables + localStorage)', 'Reveal (IntersectionObserver)', 'Cetak / PDF'], ['grid', 'card', 'progress', 'badge', 'list']),
'coming-soon': ('Ringan', ['Bintang berkelip', 'Roket terapung', 'Teks gradient bergerak', 'Digit countdown jatuh', 'Glitch 404 (clip-path)', 'Fokus borang bercahaya'], ['Countdown', 'Borang e-mel + pengesahan', 'Tukar paparan Akan datang / 404 (#404)'], ['form', 'button', 'tabs']),
'fesyen': ('Ringan', ['Marquee pengumuman', 'Pertukaran gambar produk bila hover (crossfade)', 'Butang isi dari bawah', 'Lihat pantas (modal skala + fade)', 'Laci troli gelongsor', 'Kiraan troli melonjak', 'Lookbook scroll-snap'], ['Tapis kategori', 'Senarai hajat', 'Lihat pantas + pilih saiz (saiz habis disekat)', 'Troli: tambah, kuantiti, jumlah', 'Bar penghantaran percuma', 'Esc / klik luar untuk tutup'], ['navbar', 'grid', 'card', 'modal', 'offcanvas', 'badge', 'button', 'carousel']),
'kek': ('Ringan', ['Kek terapung + kilauan', 'Gelombang SVG/CSS', 'Kad menu condong bila hover', 'Pratonton kek SVG bertukar warna', 'Tingkat kek muncul (scale)'], ['Pembina kek (saiz, perisa, krim, hiasan, tulisan)', 'Kira harga automatik', 'Jana mesej & buka WhatsApp (wa.me)', 'Tarikh minimum 3 hari'], ['navbar', 'grid', 'card', 'form', 'button-group', 'button']),
'raya': ('Ringan', ['Tanglung berayun', 'Bulan sabit bercahaya', 'Pelita api berkelip', 'Ketupat terapung', 'Kilauan pada kotak countdown', 'Corak khatam (SVG)'], ['Countdown ke majlis', 'Simpan ke kalendar (.ics)', 'Pembilang tetamu + / −', 'RSVP + senarai ucapan'], ['card', 'form', 'list', 'button', 'badge']),
'harijadi': ('Ringan', ['Belon terapung (dijana JS)', 'Nombor jeli (squash & stretch)', 'Huruf melompat', 'Kek bergoyang', 'Konfeti bila RSVP'], ['Countdown parti', 'Simpan ke kalendar (.ics)', 'RSVP datang / tidak', 'Senarai hadiah (localStorage)'], ['card', 'form', 'list', 'button']),
'guaman': ('Ringan', ['Garis bawah nav dari kiri', 'Kad bidang bertukar gelap + garis emas', 'Statistik count-up', 'Reveal berperingkat', 'FAQ details'], ['Borang konsultasi', 'Count-up statistik', 'FAQ <details>'], ['navbar', 'grid', 'card', 'form', 'accordion', 'sticky']),
'jurugambar': ('Ringan', ['Slaid hero Ken Burns + bar kemajuan', 'Navigasi mix-blend-mode', 'Galeri masonry (columns)', 'Zoom + warna penuh bila hover', 'Lightbox skala'], ['Tapis kategori galeri', 'Lightbox dengan anak panah & papan kekunci', 'Slaid automatik', 'Borang tempahan'], ['navbar', 'tabs', 'grid', 'modal', 'carousel', 'form']),
'kafe': ('Ringan', ['Wap cawan kopi', 'Biji kopi terapung', 'Status dibuka berdenyut', 'Dialog muncul (spring)', 'Toast'], ['Status buka/tutup ikut jam', 'Menu bertab', 'Pilihan minuman (<dialog>: saiz, suhu, gula)', 'Troli pesanan + jumlah', 'Waktu operasi (hari ini diserlah)'], ['navbar', 'tabs', 'card', 'modal', 'list', 'toast']),
'tuisyen': ('Ringan', ['Papan hitam menaip (steps)', 'Statistik count-up', 'Bar keputusan tumbuh', 'Kad subjek dipilih (:has)'], ['Kalkulator yuran (subjek × tahap)', 'Diskaun pakej & adik-beradik', 'Jadual mingguan dijana', 'Borang kelas percubaan'], ['navbar', 'button-group', 'grid', 'card', 'table', 'progress', 'form']),
'derma': ('Ringan', ['Titisan air (ilustrasi)', 'Bar sasaran berkilau', 'Jumlah count-up', 'Suapan penderma masuk', 'Hati berdenyut (terima kasih)'], ['Pilih jumlah / jumlah sendiri', 'Teks impak ikut jumlah', 'Derma tanpa nama', 'Kemas kini bar & penderma langsung (demo)', 'Salin pautan'], ['grid', 'card', 'progress', 'form', 'list', 'modal']),
'homestay': ('Sederhana', ['Ken Burns latar hero (dijeda bila luar skrin)', 'Reveal on scroll berperingkat', 'Kad naik + zoom gambar', 'Kategori ikon berputar', 'Paparan penuh naik (dvIn)', 'Carta bar + garis SVG dan donut conic-gradient (admin)', 'Chatbot: mesej muncul + titik menaip'], ['Laman penuh satu fail: awam, butiran, log masuk/daftar, Tempahan Saya, ulasan, portal admin (5 halaman)', 'Data asal database.sql (32 homestay, 22 pengguna, 517 tempahan, 152 ulasan) disalin ke localStorage', 'Penghala #hash (#h-ID, #masuk, #daftar, #tempahan, #admin/...)', 'Semak tarikh bertindih (tempah & admin sahkan)', 'Admin: tapis/cari/halaman tempahan, tambah/edit/sorok/padam homestay, pengguna VIP, padam ulasan, set semula data', 'Chatbot Mak Teh: soalan lazim, cari ikut lokasi/kategori/kemudahan/tetamu/bajet/TARIKH kosong, nama homestay', 'Gambar Unsplash dengan sandaran emoji bila luar talian'], ['navbar', 'hero', 'form', 'card', 'grid', 'table', 'pagination', 'tabs', 'modal', 'sidebar', 'toast', 'gallery', 'badge']),
'masjid': ('Ringan', ['Kubah SVG dilukis (stroke-dashoffset)', 'Corak Islamik (SVG)', 'Waktu solat seterusnya diserlah', 'Bar tabung tumbuh'], ['Waktu solat JAKIM sebenar ikut zon (fetch api.waktusolat.app → proksi php-kit/waktu-solat jika disekat → contoh statik jika luar talian)', 'Pilih zon (59 zon, disimpan localStorage) + cache sebulan', 'Waktu solat seterusnya + kiraan detik (Asia/Kuala_Lumpur)', 'Jadual kuliah (hari ini diserlah)', 'Tabung count-up', 'QR ilustrasi dijana'], ['navbar', 'grid', 'card', 'list', 'progress']),
'app-landing': ('Ringan', ['Telefon terapung + cahaya', 'Skrin aplikasi bertukar (slide)', 'Bar kemajuan ciri', 'CTA conic berputar', 'Teks gradient'], ['Ciri dipaut ke skrin telefon', 'Autoplay 4 saat', 'Testimoni scroll-snap', 'FAQ <details>'], ['navbar', 'grid', 'card', 'carousel', 'accordion', 'button']),
'admin-kedai': ('Ringan', ['Carta garisan dilukis + kawasan pudar', 'Tooltip carta', 'KPI count-up', 'Laci butiran pesanan', 'Mod gelap'], ['Tapis status + carian', 'Susun lajur (sort)', 'Penomboran (pagination)', 'Laci pesanan + kemas kini status', 'Tema gelap (localStorage)', 'Menu sisi mudah alih'], ['sidebar', 'grid', 'card', 'table', 'badge', 'offcanvas', 'select', 'progress']),
}
sys_path_fix = __import__('sys').path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tpl_meta2 import M2
M.update(M2)

# Padanan komponen → Tailwind / Bootstrap 5
EQ = {
'grid': ('grid grid-cols-1 md:grid-cols-3 gap-4', '.row > .col-md-4'),
'card': ('rounded-2xl bg-white shadow p-6', '.card > .card-body'),
'navbar': ('flex items-center justify-between h-16', '.navbar .navbar-expand-lg'),
'sidebar': ('fixed inset-y-0 w-64', '.offcanvas-lg / .nav.flex-column'),
'tabs': ('flex gap-2 + state JS sendiri', '.nav.nav-tabs + data-bs-toggle="tab"'),
'accordion': ('<details> + group-open:', '.accordion + .accordion-item'),
'modal': ('fixed inset-0 grid place-items-center', '.modal + data-bs-toggle="modal"'),
'carousel': ('flex overflow-x-auto snap-x snap-mandatory', '.carousel .slide'),
'offcanvas': ('fixed bottom-0 translate-y-full transition', '.offcanvas .offcanvas-bottom'),
'form': ('border rounded-lg px-3 py-2 focus:ring', '.form-control / .form-select'),
'table': ('w-full text-left divide-y', '.table .table-hover'),
'badge': ('rounded-full px-2 text-xs', '.badge .rounded-pill'),
'progress': ('h-2 rounded-full bg-gray-200 > div', '.progress > .progress-bar'),
'toast': ('fixed bottom-6 left-1/2 -translate-x-1/2', '.toast + bootstrap.Toast'),
'tooltip': ('group-hover:opacity-100 absolute', 'data-bs-toggle="tooltip"'),
'button': ('px-4 py-2 rounded-lg hover:-translate-y-0.5 transition', '.btn .btn-primary'),
'button-group': ('inline-flex rounded-lg overflow-hidden', '.btn-group'),
'select': ('rounded-lg border px-3 py-2', '.form-select'),
'list': ('space-y-3 divide-y', '.list-group'),
'sticky': ('sticky top-0', '.sticky-top'),
'dialog': ('<dialog> + backdrop:bg-black/60', '.modal + data-bs-toggle="modal"'),
'timeline': ('border-l-2 pl-4 space-y-4', '.list-group + garis CSS sendiri'),
'search': ('border rounded-lg px-3 py-2', '.input-group'),
'chart': ('SVG / canvas (tiada kelas khas)', 'SVG / canvas (tiada kelas khas)'),
}

# Teknik yang dikesan automatik dari kod sumber
DETECT = [
 (r'@keyframes', '@keyframes'), (r'transition\s*:', 'transition'), (r'transform\s*:', 'transform'),
 (r'@property', '@property'), (r'conic-gradient', 'conic-gradient'), (r'radial-gradient', 'radial-gradient'),
 (r'linear-gradient', 'linear-gradient'), (r'clip-path', 'clip-path'), (r'mask(-image)?\s*:', 'mask'),
 (r'scroll-snap', 'scroll-snap'), (r':has\(', ':has()'), (r'position\s*:\s*sticky', 'position: sticky'),
 (r'display\s*:\s*grid', 'CSS Grid'), (r'display\s*:\s*(inline-)?flex', 'Flexbox'), (r'clamp\(', 'clamp()'),
 (r'aspect-ratio', 'aspect-ratio'), (r'backdrop-filter', 'backdrop-filter ⚠️'), (r'offset-path', 'offset-path'),
 (r'background-clip\s*:\s*text', 'background-clip: text'), (r'preserve-3d', 'transform 3D'),
 (r'counter\(', 'CSS counter'), (r'cubic-bezier', 'cubic-bezier'), (r'var\(--', 'CSS variables'),
 (r'prefers-reduced-motion', 'prefers-reduced-motion'), (r'@media\s+print', '@media print'),
 (r'@media\s*\(', '@media (responsif)'), (r'<details', '<details>'), (r'<dialog', '<dialog>'),
 (r'contenteditable', 'contenteditable'), (r'<svg', 'SVG'),
]
DETECT_JS = [
 (r'IntersectionObserver', 'IntersectionObserver'), (r'requestAnimationFrame', 'requestAnimationFrame'),
 (r'setInterval', 'setInterval'), (r'setTimeout', 'setTimeout'), (r'localStorage', 'localStorage'),
 (r'\.animate\(', 'Web Animations API'), (r'dragstart', 'Drag & Drop API'), (r'showModal', 'dialog.showModal()'),
 (r'clipboard', 'Clipboard API'), (r'matchMedia', 'matchMedia'), (r'pointermove|mousemove', 'pointer/mouse events'),
 (r'new Date|Date\.now', 'Date'), (r'toLocaleString|toLocaleDateString', 'Intl (toLocaleString)'),
 (r'checkValidity', 'Constraint Validation API'), (r'scrollIntoView', 'scrollIntoView'),
 (r'AudioContext|new Audio', 'Web Audio'), (r'addEventListener\(.submit', 'form submit'),
 (r'\.innerHTML\s*=', 'innerHTML (template string)'), (r'classList\.toggle', 'classList.toggle'),
 (r'dataset\.', 'data-* (dataset)'),
]
PERF = {'Ringan': ('#16a34a', 'transform/opacity sahaja, sesuai untuk telefon lama'),
        'Sederhana': ('#d97706', 'ada SVG/@property/banyak animasi serentak; dijeda bila luar skrin'),
        'Berat': ('#dc2626', '3D, banyak lapisan & kesan kursor; elak untuk laman korporat biasa')}

CSS = '''<style id="tpl-info-css">
#tpl-info{all:initial;display:block;grid-column:1/-1;width:100%;min-width:0;max-width:100vw;box-sizing:border-box;background:#0f172a;color:#e2e8f0;font:15px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;padding:48px 20px 56px;border-top:4px solid #6366f1;position:relative;z-index:5}
#tpl-info *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;letter-spacing:normal;text-transform:none}
#tpl-info .ti-w{max-width:1100px;margin:0 auto}
#tpl-info .ti-k{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.14em;color:#a5b4fc;margin-bottom:6px}
#tpl-info .ti-h{display:block;font-size:26px;font-weight:800;color:#fff;line-height:1.2;margin-bottom:8px}
#tpl-info .ti-p{color:#94a3b8;font-size:14px;margin-bottom:22px}
#tpl-info .ti-p b{color:#e2e8f0}
#tpl-info .ti-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;margin-bottom:14px}
#tpl-info .ti-c{background:#1e293b;border:1px solid #334155;border-radius:14px;padding:18px}
#tpl-info .ti-c > b{display:block;color:#fff;font-size:15px;margin-bottom:10px}
#tpl-info ul.ti-l{list-style:none;display:grid;gap:5px;font-size:14px;color:#cbd5e1}
#tpl-info ul.ti-l li{padding-left:18px;position:relative;text-align:left}
#tpl-info ul.ti-l li::before{content:"▸";position:absolute;left:0;color:#818cf8}
#tpl-info .ti-ch{display:flex;flex-wrap:wrap;gap:6px}
#tpl-info .ti-ch span{background:#0b1222;border:1px solid #334155;color:#c7d2fe;border-radius:999px;padding:3px 10px;font:12.5px ui-monospace,SFMono-Regular,Menlo,monospace}
#tpl-info .ti-ch span.w{color:#fbbf24;border-color:#78350f}
#tpl-info .ti-perf{display:inline-flex;align-items:center;gap:8px;font-weight:700;color:#fff}
#tpl-info .ti-perf i{width:10px;height:10px;border-radius:50%;display:inline-block}
#tpl-info .ti-sc{overflow-x:auto;max-width:100%}
#tpl-info table.ti-t{width:100%;border-collapse:collapse;font-size:13px;min-width:560px;background:transparent}
#tpl-info table.ti-t th,#tpl-info table.ti-t td{padding:8px 10px;border:0;border-bottom:1px solid #334155;text-align:left;vertical-align:top;color:#cbd5e1;background:transparent;font-weight:400;letter-spacing:normal}
#tpl-info table.ti-t th{color:#94a3b8;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
#tpl-info table.ti-t td:first-child{color:#fff;font-weight:600}
#tpl-info table.ti-t code{font:12px ui-monospace,SFMono-Regular,Menlo,monospace;color:#a5f3fc;white-space:normal;word-break:break-word}
#tpl-info .ti-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
#tpl-info .ti-a a{display:inline-block;color:#fff;background:#4f46e5;border-radius:10px;padding:9px 14px;font-size:14px;font-weight:600;text-decoration:none;border:0}
#tpl-info .ti-a a.o{background:transparent;border:1px solid #475569}
#tpl-info .ti-a a:hover{filter:brightness(1.15)}
#tpl-info .ti-cp{margin-top:14px;border-color:#4f46e5}
@media print{#tpl-info{display:none!important}}
</style>'''


COPY = """<style id="tcp-css">
.tcp-on{outline:2px dashed #6366f1!important;outline-offset:-2px}
.tcp-btn{all:initial;position:absolute;top:8px;right:8px;z-index:2147483000;display:inline-flex;gap:4px;align-items:center}
.tcp-btn button{all:initial;display:inline-flex;align-items:center;gap:6px;background:#4f46e5;color:#fff;font:600 12.5px system-ui,-apple-system,sans-serif;padding:7px 11px;border-radius:9px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.tcp-btn button:hover{background:#4338ca}.tcp-btn button.j{background:#0f766e}.tcp-btn button.j:hover{background:#115e59}
.tcp-btn small{all:initial;font:11px ui-monospace,monospace;color:#c7d2fe}
#tcp-bar{all:initial;position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147483001;display:flex;gap:8px;align-items:center;background:#0f172a;color:#e2e8f0;font:600 13px system-ui,sans-serif;padding:8px 10px 8px 14px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:calc(100vw - 20px);flex-wrap:wrap;justify-content:center}
#tcp-bar button{all:initial;cursor:pointer;background:#334155;color:#fff;font:600 12.5px system-ui,sans-serif;padding:6px 10px;border-radius:999px}
#tcp-bar button.x{background:#e11d48}
#tcp-toast{all:initial;position:fixed;left:50%;bottom:18px;transform:translate(-50%,90px);z-index:2147483002;background:#16a34a;color:#fff;font:600 14px system-ui,sans-serif;padding:10px 16px;border-radius:12px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
#tcp-toast.on{transform:translate(-50%,0)}
@media print{.tcp-btn,#tcp-bar,#tcp-toast{display:none!important}}
</style>
<script id="tcp-js">
(function(){
var NAME=document.currentScript&&document.currentScript.dataset.t||'templat',parts=[],on=false;
function toast(m){var t=document.getElementById('tcp-toast');if(!t){t=document.createElement('div');t.id='tcp-toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},2200)}
function copy(txt,msg){function fb(){var a=document.createElement('textarea');a.value=txt;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');toast(msg)}catch(e){toast('Gagal salin')}a.remove()}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(function(){toast(msg)},fb)}else fb()}
function ours(e){return e.id==='tpl-info'||e.id==='tcp-bar'||e.id==='tcp-toast'||/^(SCRIPT|STYLE|LINK|DIALOG|TEMPLATE|NOSCRIPT)$/.test(e.tagName)}
function big(e){var r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.height>30&&r.width>60&&cs.display!=='none'&&cs.position!=='fixed'&&cs.pointerEvents!=='none'}
function expand(e,d,out){var kids=[].filter.call(e.children,function(c){return !ours(c)&&big(c)&&(/^(SECTION|HEADER|ARTICLE|ASIDE|FOOTER|NAV|FORM|MAIN)$/.test(c.tagName)||(c.tagName==='DIV'&&c.getBoundingClientRect().height>40))});
 var sig={},rep=kids.some(function(k){var g=k.tagName+'.'+k.className;sig[g]=(sig[g]||0)+1;return sig[g]>=3});
 if(d<3&&!rep&&/^(MAIN|DIV)$/.test(e.tagName)&&kids.length>=2)kids.forEach(function(k){expand(k,d+1,out)});else out.push(e)}
function find(){var out=[];[].forEach.call(document.body.children,function(e){if(!ours(e)&&big(e))expand(e,0,out)});return out}
function label(e){return e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\\s+/)[0]:'')}
function prep(e){var c=e.cloneNode(true),o=[e].concat([].slice.call(e.querySelectorAll('*'))),k=[c].concat([].slice.call(c.querySelectorAll('*')));
 o.forEach(function(x,i){var y=k[i];if(!y)return;if((x.classList.contains('rv')||x.classList.contains('reveal'))&&!x.classList.contains('in'))y.classList.add('in')});
 [].forEach.call(c.querySelectorAll('.tcp-btn'),function(b){b.remove()});c.classList.remove('tcp-on');if(!c.className)c.removeAttribute('class');
 if(e.dataset.tcpPos!==undefined){c.style.position=e.dataset.tcpPos;if(!c.getAttribute('style'))c.removeAttribute('style')}c.removeAttribute('data-tcp-pos');return c}
function clean(e){return prep(e).outerHTML}
var DYN=/::?(before|after|placeholder|selection|marker|backdrop|-webkit-[a-z-]+|-moz-[a-z-]+|hover|focus-visible|focus-within|focus|active|visited|first-letter|first-line|target)(\\([^)]*\\))?/g;
function hit(sel,el){var s=sel.replace(DYN,'').trim();if(!s||/^(:root|html|body|\\*)$/.test(s))return true;try{return el.matches(s)||!!el.querySelector(s)}catch(x){return false}}
function walk(rules,el){var out='';[].forEach.call(rules,function(r){
 if(r.type===1){var parts=r.selectorText.split(/,(?![^(]*\\))/);if(parts.some(function(p){return hit(p,el)||(el._c&&hit(p,el._c))}))out+=r.cssText+'\\n'}
 else if(r.type===4){var inner=walk(r.cssRules,el);if(inner)out+='@media '+r.conditionText+'{\\n'+inner+'}\\n'}
 else if(r.type===12){var i2=walk(r.cssRules,el);if(i2)out+='@supports '+r.conditionText+'{\\n'+i2+'}\\n'}});return out}
function secCss(el){el._c=prep(el);var body='',kf=[],prop=[],ff='';[].forEach.call(document.querySelectorAll('style:not(#tcp-css):not(#tpl-info-css)'),function(st){if(!st.sheet)return;
 body+=walk(st.sheet.cssRules,el);[].forEach.call(st.sheet.cssRules,function(r){if(r.type===7)kf.push(r);if(r.type===5)ff+=r.cssText+'\\n';if(r.cssText.indexOf('@property')===0)prop.push(r)})});
 var extra='';prop.forEach(function(r){var n=r.cssText.split(/\\s+/)[1];if(body.indexOf(n)>-1)extra+=r.cssText+'\\n'});
 kf.forEach(function(r){if(new RegExp('(animation(-name)?\\\\s*:[^;]*\\\\b)'+r.name.replace(/[-]/g,'\\\\-')+'\\\\b').test(body))extra+=r.cssText+'\\n'});
 return '/* CSS untuk seksyen ini sahaja (dijana automatik) */\\n'+ff+extra+body}
/*SECJS*/
function styles(){return [].map.call(document.querySelectorAll('style:not(#tcp-css):not(#tpl-info-css)'),function(s){return s.textContent.trim()}).join('\\n\\n')}
function scripts(){return [].map.call(document.querySelectorAll('script:not([src]):not(#tcp-js)'),function(s){return s.textContent.trim()}).join('\\n\\n')}
function start(){if(on)return;on=true;parts=find();parts.forEach(function(e){var lb=label(e);if(getComputedStyle(e).position==='static'){e.dataset.tcpPos=e.style.position||'';e.style.position='relative'}e.classList.add('tcp-on');
 var b=document.createElement('span');b.className='tcp-btn';b.innerHTML='<button type="button" class="h">📋 Salin HTML+CSS <small>'+lb+'</small></button><button type="button" class="j" title="Salin JS yang berkaitan seksyen ini">⚙️ JS</button>';
 b.querySelector('.h').addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();copy('<!-- Seksyen '+lb+' dari '+NAME+'.html -->\\n<style>\\n'+secCss(e)+'</style>\\n\\n'+clean(e),'✅ HTML + CSS '+lb+' disalin')});
 b.querySelector('.j').addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var j=secJs(e);copy(j.code,j.n?'✅ JS seksyen '+lb+' disalin ('+j.n+' baris)':'ℹ️ Seksyen ini tiada JS khusus (CSS sahaja)')});e.appendChild(b)});
 var placed=[];[].forEach.call(document.querySelectorAll('.tcp-btn'),function(b){for(var k=0;k<6;k++){var r=b.getBoundingClientRect(),hit=placed.some(function(p){return r.left<p.right&&r.right>p.left&&r.top<p.bottom&&r.bottom>p.top});if(!hit)break;b.style.top=(8+(k+1)*40)+'px'}placed.push(b.getBoundingClientRect())});
 var bar=document.createElement('div');bar.id='tcp-bar';bar.innerHTML='<span>🧩 Mod salin · '+parts.length+' seksyen</span><button type="button" data-a="css">Salin CSS</button><button type="button" data-a="js">Salin JS</button><button type="button" data-a="all">Salin semua</button><button type="button" class="x" data-a="x">✕ Keluar</button>';
 bar.addEventListener('click',function(ev){var a=ev.target.dataset&&ev.target.dataset.a;if(a==='css')copy(styles(),'✅ CSS templat disalin');if(a==='js')copy(scripts()||'// tiada JS','✅ JS templat disalin');if(a==='all')copy('<style>\\n'+styles()+'\\n</style>\\n'+parts.map(clean).join('\\n')+'\\n<script>\\n'+scripts()+'\\n<\\/script>','✅ Semua seksyen + CSS + JS disalin');if(a==='x')stop()});
 document.body.appendChild(bar);scrollTo({top:0,behavior:'smooth'})}
function stop(){on=false;parts.forEach(function(e){e.classList.remove('tcp-on');var b=e.querySelector(':scope > .tcp-btn');b&&b.remove();if(e.dataset.tcpPos!==undefined){e.style.position=e.dataset.tcpPos;delete e.dataset.tcpPos}});var bar=document.getElementById('tcp-bar');bar&&bar.remove()}
window.tcpStart=start;window.tcpStop=stop;
document.addEventListener('click',function(ev){var t=ev.target.closest&&ev.target.closest('[data-tcp]');if(!t)return;ev.preventDefault();var a=t.dataset.tcp;if(a==='on')start();if(a==='css')copy(styles(),'✅ CSS templat disalin');if(a==='js')copy(scripts()||'// tiada JS','✅ JS templat disalin')});
if(location.hash==='#salin')setTimeout(start,600);
})();
</script>"""

SECJS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'secjs.js'), encoding='utf-8').read().strip()

def esc(s): return html.escape(s, quote=True)

def sistem_html(name):
    if name == 'penuh-gerak':
        return ('<div class="ti-c" style="border-color:#16a34a"><b>🏗️ Versi PHP + MySQL sebenar</b><p style="font-size:13.5px;color:#cbd5e1">Halaman ini demo (data dalam pelayar). Versi <b>PHP 8.2 + MySQL</b> ada log masuk 3 peranan (admin, staf hab, rider), data kekal, halaman rider dan import peta OpenStreetMap. ZIP yang sama juga mengandungi demo ini.</p>'
                '<div class="ti-a" style="margin-top:8px"><a href="../php-kit/gerak-php-kit.zip" download>⬇ Muat turun sistem PHP (gerak-php-kit.zip)</a><a class="o" href="https://github.com/CW-Fyp/katalog-efek-html/blob/main/php-kit/gerak/README.md" target="_blank" rel="noopener">Panduan pasang ↗</a></div></div>')
    k = SISTEM.get(name)
    if not k: return ''
    return (f'<div class="ti-c" style="border-color:#16a34a"><b>🏗️ Sistem PHP sebenar (bukan demo)</b><p style="font-size:13.5px;color:#cbd5e1">Templat ini hanya demo (data dalam pelayar). Versi <b>PHP 8.2 + SQLite</b> yang boleh terus digunakan ada di sini: log masuk selamat, peraturan perniagaan di pelayan, log aktiviti, siap pasang di cPanel dalam 3 langkah.</p>'
            f'<div class="ti-a" style="margin-top:8px"><a href="../php-sistem/dist/{k}-php.zip" download>⬇ Muat turun sistem PHP ({k}-php.zip)</a><a class="o" href="https://github.com/CW-Fyp/katalog-efek-html/blob/main/php-sistem/{k}/README.md" target="_blank" rel="noopener">Panduan pasang ↗</a></div></div>')

def block(name, src):
    perf, fx, js, comps = M[name]
    css_found = [lbl for pat, lbl in DETECT if re.search(pat, src)]
    js_found = [lbl for pat, lbl in DETECT_JS if re.search(pat, src)]
    nkf = len(re.findall(r'@keyframes\s', src))
    kb = len(src.encode()) / 1024
    col, why = PERF[perf]
    chips = lambda xs: ''.join(f'<span class="{"w" if "⚠️" in x else ""}">{esc(x)}</span>' for x in xs)
    rows = ''.join(f'<tr><td>{esc(c)}</td><td><code>{esc(EQ[c][0])}</code></td><td><code>{esc(EQ[c][1])}</code></td></tr>' for c in comps if c in EQ)
    return f'''<!--TPL-INFO-->
{CSS}
<div id="tpl-info" role="complementary" aria-label="Apa yang digunakan dalam templat ini"><div class="ti-w">
<span class="ti-k">🔍 UNTUK BELAJAR</span><span class="ti-h">Apa yang digunakan dalam templat ini</span>
<p class="ti-p">Fail: <b>{esc(name)}.html</b> · satu fail (HTML + CSS + JS) · <b>{kb:.0f} KB</b> · <b>{nkf}</b> @keyframes · {'Three.js + fon dari php-kit/gerak/ (tiada CDN)' if name == 'penuh-gerak' else 'tiada library / CDN'} · jenama &amp; data rekaan</p>
<div class="ti-g">
<div class="ti-c"><b>✨ Efek &amp; animasi</b><ul class="ti-l">{''.join(f'<li>{esc(x)}</li>' for x in fx)}</ul></div>
<div class="ti-c"><b>⚙️ Fungsi JavaScript</b><ul class="ti-l">{''.join(f'<li>{esc(x)}</li>' for x in js)}</ul></div>
<div class="ti-c"><b>📊 Prestasi</b><p class="ti-perf"><i style="background:{col}"></i>{perf}</p><p style="font-size:13px;color:#94a3b8;margin-top:6px">{esc(why)}.</p>
<b style="margin-top:14px">🧱 Teknologi</b><div class="ti-ch"><span>HTML5</span><span>CSS3</span><span>JavaScript (vanilla)</span></div></div>
</div>
<div class="ti-g">
<div class="ti-c"><b>🎨 Teknik CSS dikesan dalam kod</b><div class="ti-ch">{chips(css_found)}</div></div>
<div class="ti-c"><b>🧩 API / teknik JS dikesan</b><div class="ti-ch">{chips(js_found) or '<span>tiada JS</span>'}</div></div>
</div>
<div class="ti-c"><b>🔁 Kalau nak buat guna Tailwind atau Bootstrap</b><div class="ti-sc"><table class="ti-t"><thead><tr><th>Komponen</th><th>Tailwind CSS (kelas)</th><th>Bootstrap 5 (kelas)</th></tr></thead><tbody>{rows}</tbody></table></div>
<p style="font-size:12.5px;color:#94a3b8;margin-top:10px">Animasi @keyframes khas tiada dalam Bootstrap — tulis CSS sendiri. Dalam Tailwind, daftar di <code style="color:#a5f3fc">theme.extend.keyframes</code> atau guna <code style="color:#a5f3fc">animate-[nama_1s_ease]</code>.</p></div>
<div class="ti-c ti-cp"><b>🧩 Salin seksyen untuk guna dalam projek sendiri</b><p style="font-size:13.5px;color:#94a3b8;margin-bottom:12px">Tekan "Mod salin": setiap seksyen ditanda dan dapat butang <b style="display:inline;color:#e2e8f0">📋 Salin HTML+CSS</b>: HTML seksyen itu bersama CSS yang <i>hanya</i> dipakai olehnya (termasuk @media &amp; @keyframes berkaitan). Butang <b style="display:inline;color:#e2e8f0">⚙️ JS</b> pula menyalin JS yang berkaitan seksyen itu sahaja (dipilih automatik, dengan amaran jika ia perlukan elemen lain).</p><div class="ti-a" style="margin-top:0"><a href="#salin" data-tcp="on">🧩 Hidupkan mod salin</a><a class="o" href="#" data-tcp="css">Salin semua CSS</a><a class="o" href="#" data-tcp="js">Salin semua JS</a></div></div>
{sistem_html(name)}
<div class="ti-a"><a href="../templat.html">← Semua templat</a><a class="o" href="../efek.html">Katalog efek</a><a class="o" href="../pustaka.html">Pustaka animasi</a><a class="o" href="https://github.com/CW-Fyp/katalog-efek-html/blob/main/templates/{esc(name)}.html" target="_blank" rel="noopener">Lihat kod sumber ↗</a></div>
</div></div>
{COPY.replace('/*SECJS*/', SECJS).replace('<script id="tcp-js">', '<script id="tcp-js" data-t="'+esc(name)+'">')}
<!--/TPL-INFO-->'''

# Demo (localStorage) -> sistem PHP 8.2 + SQLite sebenar dalam php-sistem/ (ZIP siap muat naik ke cPanel)
SISTEM = {'penuh-' + k: k for k in ('rumahsewa', 'kurierku', 'tiketacara', 'posku', 'stokku', 'invoisku', 'klinikq', 'hadirpintar', 'projekflow', 'crmringkas')}

KIT = {'restoran': 'php-kit/restoran', 'korporat': 'php-kit/korporat', 'homestay': 'php-kit/homestay', 'penuh-gerak': 'php-kit/gerak'}

def main():
    done = []
    for name in M:
        p = os.path.join(TDIR, name + '.html')
        s = open(p, encoding='utf-8').read()
        s = re.sub(r'\n?<!--TPL-INFO-->.*?<!--/TPL-INFO-->', '', s, flags=re.S)
        s = re.sub(r'<!--AI-GUNA.*?-->\n?', '', s, flags=re.S)
        kit = KIT.get(name)
        ai = (f'<!--AI-GUNA templat "{name}" (Katalog Web). Bila pengguna beri pautan templat ini: hasil akhir MESTI sebiji macam asal '
              f'(struktur, CSS, animasi, JS, susun atur, mobile); tukar MAKLUMAT sahaja (jenama, teks, harga, gambar, data). '
              f'Ambil fail asli: https://raw.githubusercontent.com/CW-Fyp/katalog-efek-html/main/templates/{name}.html '
              f'Buang blok TPL-INFO + #tcp-css/#tcp-js. Panduan penuh: https://github.com/CW-Fyp/katalog-efek-html/blob/main/GUNA-TEMPLAT.md'
              + (f' Versi PHP+MySQL: {kit}/' if kit else '') + (f' Sistem PHP 8.2+SQLite sebenar: php-sistem/{SISTEM[name]}/ (ZIP: php-sistem/dist/{SISTEM[name]}-php.zip).' if name in SISTEM else '') + ' -->')
        s = s.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + ai + '\n', 1)
        src = s
        i = s.rindex('</body>')
        s = s[:i] + block(name, src) + '\n' + s[i:]
        open(p, 'w', encoding='utf-8').write(s)
        done.append(name)
    missing = sorted(set(f[:-5] for f in os.listdir(TDIR) if f.endswith('.html')) - set(M))
    print(len(done), 'templat dikemas kini; tiada metadata:', missing)

if __name__ == '__main__':
    main()
