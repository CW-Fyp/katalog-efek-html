<?php
// Chatbot "Mak Teh": pembantu berasaskan peraturan yang menjawab terus daripada pangkalan data.
require_once __DIR__ . '/../config.php';
header('Content-Type: application/json; charset=utf-8');

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$raw = trim((string)($input['message'] ?? ''));
$msg = mb_strtolower(mb_substr($raw, 0, 300));
$msg = preg_replace('/\s+/u', ' ', $msg);

const SAMA = [   // sinonim, singkatan dan English -> kata kunci bot
    '(?:next|coming) weekend' => 'hujung minggu depan',
    'this weekend' => 'hujung minggu ini',
    'day after tomorrow' => 'lusa',
    'tonight' => 'malam ini',
    'today' => 'hari ini',
    'nights?' => 'malam',
    '(?:by |near )?the (?:beach|sea)|beach ?(?:side|front)|sea ?(?:side|front)|beach(?:es)?' => 'tepi pantai',
    'swimming pools?|pools?' => 'kolam',
    'under|below|less than|cheaper than|up to|not more than|around|sekitar|dalam lingkungan|bwh|bwah' => 'bawah',
    'persons?|people|guests?|adults?|peoples|org|pax' => 'orang',
    'for(?= \d)|utk(?= )|untk' => 'untuk',
    'cheapest|lowest price|termurah|plg murah' => 'paling murah',
    'cheap(?:er)?|affordable|budget friendly|low cost|murahh+' => 'murah',
    'most expensive|priciest' => 'paling mahal',
    'expensive' => 'mahal',
    'most popular|top rated|best rated|plg popular' => 'paling popular',
    'luxur(?:y|ious)|fancy' => 'mewah',
    'pets?|cats?|dogs?|kuching saya|meow' => 'kucing',
    'villages?|kg' => 'kampung',
    'traditional' => 'tradisional',
    'mountains?|hills?|highlands?|cool weather|cold place|tempat sejuk' => 'tanah tinggi',
    'forest|jungle' => 'hutan',
    'river' => 'sungai',
    'lake' => 'tasik',
    'kids?|child(?:ren)?|baby|babies|toddlers?' => 'kanak-kanak',
    'washing machine|laundry' => 'mesin basuh',
    'prayer room|mosque|tempat solat' => 'surau',
    'air ?con(?:ditioning|ditioner|d)?|ekon|ekond' => 'aircond',
    'kitchen|cook' => 'dapur',
    'wi ?-?fi|internet' => 'wifi',
    'how (?:do|can|to) ?(?:i |we )?(?:book|reserve|make a (?:booking|reservation))|(?:mcm ?mana|macam ?mana|mcmne|camne|cmne|cane|cara|bagaimana) (?:nak |utk |untuk )?(?:tempah|book|buat tempahan|booking)' => 'cara tempah',
    'how (?:do|can|to) ?(?:i |we )?pay|pay|payments?|byr|bayaran|byar' => 'bayar',
    'cancel(?:lation|led|ling)?|refunds?|btl|cancle|cansel' => 'batal',
    'my (?:bookings?|reservations?)|tempahan sy' => 'tempahan saya',
    'sign ?up|register|create an account|buat akaun|cipta akaun' => 'daftar akaun',
    'phone(?: number)?|call you|no tel(?:efon)?|contact|reach you|talk to (?:someone|a person|human)' => 'hubungi',
    'what time|pkl brp|pukul brape|jam brp' => 'pukul berapa',
    'good (?:morning)' => 'selamat pagi',
    'good (?:evening|night)' => 'selamat malam',
    'thank(?:s| you)(?: so much| a lot)?|tima kasih|tenkiu|tq+' => 'terima kasih',
    'how much(?: is it| does it cost)?|what(?: is|\'s) the price|prices?|brp harga|harga brp|berapa hrg|brape' => 'berapa harga',
    'rules?|smok(?:e|ing)|part(?:y|ies)|merokok' => 'peraturan',
    'which (?:states?|places?|locations?)|where (?:do you have|are your).*|negeri mana(?: ada)?|kat mana (?:ada|je)|lokasi mana' => 'senarai negeri',
    'discounts?|promo(?:tion)?s?|vouchers?|offers?|diskaun|tawaran' => 'promosi',
    'breakfast' => 'sarapan',
    'nk' => 'nak',
    'x ?de|takde|takda|xda|tak ada' => 'tiada',
    'tmpt' => 'tempat',
    'umah' => 'rumah',
    'leh|bole' => 'boleh',
    'mggu' => 'minggu',
    'bln' => 'bulan',
    'brp|berape' => 'berapa',
    'sbln' => 'sebulan',
];
/** Samakan sinonim, kemudian betulkan perkataan yang tersilap eja satu atau dua huruf. */
function faham(string $s, array $kosa): string {
    foreach (SAMA as $a => $b) $s = preg_replace('/(^|[^\p{L}\d])(?:' . str_replace('/', '\/', $a) . ')(?![\p{L}\d])/u', '${1}' . $b, $s) ?? $s;
    return preg_replace_callback('/[a-z-]{5,}/', function ($m) use ($kosa) {
        $w = $m[0]; if (isset($kosa[$w])) return $w;
        $had = strlen($w) > 7 ? 2 : 1; $cocok = $w;
        foreach ($kosa as $v => $_) if ($v[0] === $w[0] && abs(strlen($v) - strlen($w)) <= $had) { $j = levenshtein($w, $v); if ($j < $had || ($j === $had && $cocok === $w)) { $cocok = $v; $had = $j; } }
        return $cocok;
    }, $s);
}
function respond($reply, $cards = [], $chips = []) {
    echo json_encode(['reply' => $reply, 'cards' => $cards, 'chips' => array_values($chips)], JSON_UNESCAPED_UNICODE);
    exit;
}
function has($msg, array $words) {
    foreach ($words as $w) {
        if (preg_match('/(^|[^\p{L}\d])' . preg_quote($w, '/') . '($|[^\p{L}\d])/u', $msg)) return true;
    }
    return false;
}
function to_cards($rows) {
    return array_map(fn($h) => [
        'name' => $h['name'], 'location' => $h['location'], 'price' => rm($h['price_per_night']),
        'rating' => $h['review_count'] ? number_format($h['rating'], 1) : null,
        'image' => str_replace('w=1200', 'w=400', (string)$h['image_url']),
        'url' => base_url('homestay.php?id=' . (int)$h['id']),
    ], $rows);
}
function tarikh($d) {
    $bln = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
    return (int)$d->format('j') . ' ' . $bln[(int)$d->format('n') - 1];
}
$kosa = array_fill_keys(array_filter(explode(' ', 'pantai pulau snorkel gunung sejuk kampung tradisional warisan villa mewah bandar apartment chalet kabin hutan sungai tasik kolam berenang panggang jakuzi kucing anjing haiwan sarapan bayi pendiang surau masjid homestay tempah tempahan bayar batal hubungi telefon daftar akaun popular murah mahal bawah orang malam minggu hujung depan kosong harga berapa senarai negeri peraturan promosi tetamu terima kasih langkawi cameron melaka johor pahang perak kelantan terengganu selangor sabah sarawak kedah penang pinang perlis'), fn($w) => strlen($w) > 4), 1);
$asal = $msg; $msg = faham($msg, $kosa);
$DEFAULT_CHIPS = ['Homestay tepi pantai', 'Bawah RM200', 'Untuk 10 orang', 'Kosong hujung minggu ini', 'Cara tempah'];

if ($msg === '') respond('Mak Teh tak dengar apa-apa tu. Cuba taip soalan anda ya 😊', [], $DEFAULT_CHIPS);
$first = is_logged_in() ? ' ' . explode(' ', current_user()['name'])[0] : '';

// ---------- Perbualan ringkas ----------
$short = mb_strlen($msg) < 40;
if ($short && has($msg, ['assalamualaikum', 'salam', 'assalamualaikum wbt', 'askum'])) {
    respond("Waalaikumussalam$first! 👋 Saya **Mak Teh**, pembantu maya Teratak.\n\nSaya boleh carikan homestay ikut lokasi, bajet, tarikh, bilangan tetamu atau kemudahan. Nak bercuti ke mana?",
        [], ['Homestay di Langkawi', 'Tanah tinggi sejuk', 'Ada kolam renang', 'Paling murah']);
}
if ($short && has($msg, ['apa khabar', 'apa cerita', 'how are you', 'sihat'])) {
    respond("Khabar baik, terima kasih bertanya$first! 😊 Mak Teh sentiasa sedia bantu. Ada percutian yang sedang dirancang?",
        [], ['Homestay di Langkawi', 'Tanah tinggi sejuk', 'Paling popular']);
}
if ($short && has($msg, ['hai', 'hi', 'hello', 'helo', 'hey', 'yo', 'selamat pagi', 'selamat petang', 'selamat malam', 'start', 'mak teh'])) {
    respond("Hai$first! 👋 Saya **Mak Teh**, pembantu maya Teratak.\n\nSaya boleh carikan homestay ikut lokasi, bajet, tarikh, bilangan tetamu atau kemudahan. Nak bercuti ke mana?",
        [], ['Homestay di Langkawi', 'Tanah tinggi sejuk', 'Ada kolam renang', 'Paling murah']);
}
if (has($msg, ['terima kasih', 'thanks', 'thank you', 'tq', 'tqvm', 'mekasih', 'tenkiu'])) {
    respond('Sama-sama! 🌺 Semoga percutian anda indah. Kalau ada soalan lagi, Mak Teh ada di sini.', [], ['Cari homestay lain', 'Tempahan saya']);
}
if ($short && preg_match('/^(ok|okay|okey|oke|baik|alright|noted|faham|orait|set|boleh)[\s!.]*$/u', $msg)) {
    respond('Baik! 👍 Ada apa-apa lagi Mak Teh boleh bantu?', [], $DEFAULT_CHIPS);
}
if ($short && preg_match('/^(bye|selamat tinggal|jumpa lagi|bai|tata)[\s!.]*$/u', $msg)) {
    respond('Jumpa lagi! 👋 Semoga hari anda menyeronokkan.', [], []);
}
if (has($msg, ['siapa awak', 'siapa kamu', 'who are you', 'kamu siapa', 'awak siapa', 'awak bot', 'kamu bot'])) {
    respond("Saya Mak Teh 🤖, pembantu maya Teratak. Saya kenal setiap homestay dalam sistem ini dan boleh bantu anda cari, banding, semak tarikh kosong dan faham cara menempah.", [], $DEFAULT_CHIPS);
}

// ---------- Soalan Lazim ----------
if (has($msg, ['cara tempah', 'macam mana nak tempah', 'camne nak tempah', 'how to book', 'cara book', 'proses tempahan', 'macam mana nak book', 'macam mana tempah', 'cara nak tempah'])) {
    respond("Mudah sahaja, 4 langkah:\n1️⃣ **Daftar / log masuk** akaun pengguna\n2️⃣ Pilih homestay dan klik **Tempah**\n3️⃣ Pilih tarikh masuk, keluar dan bilangan tetamu. Jumlah harga dikira automatik\n4️⃣ Hantar. Status jadi **Menunggu** sehingga tuan rumah mengesahkan ✅\n\nSistem akan tolak tarikh yang bertindih secara automatik.",
        [], ['Daftar akaun', 'Cara bayar', 'Boleh batal?']);
}
if (has($msg, ['bayar', 'payment', 'pembayaran', 'deposit', 'online banking', 'fpx', 'kad kredit', 'cara bayar'])) {
    respond("💳 Anda **tidak dicaj** semasa membuat tempahan. Selepas tuan rumah mengesahkan, butiran bayaran (pindahan bank / FPX / tunai semasa daftar masuk) akan dihantar terus oleh tuan rumah melalui WhatsApp atau e-mel.",
        [], ['Cara tempah', 'Hubungi tuan rumah']);
}
if (has($msg, ['batal', 'cancel', 'refund', 'pulang duit', 'bayaran balik', 'batalkan'])) {
    respond("Boleh! Tempahan berstatus **Menunggu** boleh dibatalkan sendiri di halaman [Tempahan Saya](" . base_url('my_bookings.php') . ") dengan butang *Batal*. Untuk tempahan yang sudah disahkan, sila hubungi tuan rumah melalui WhatsApp " . APP_PHONE . ".",
        [], ['Tempahan saya', 'Hubungi kami']);
}
if (has($msg, ['check in', 'check-in', 'checkin', 'daftar masuk', 'check out', 'checkout', 'daftar keluar', 'pukul berapa', 'jam berapa'])) {
    respond("🕒 **Daftar masuk:** dari jam 3:00 petang\n🕛 **Daftar keluar:** sebelum jam 12:00 tengah hari\n\nPerlukan daftar masuk awal atau keluar lewat? Tulis dalam ruangan *Catatan* semasa menempah dan tuan rumah akan cuba bantu.", [], ['Cara tempah', 'Paling popular']);
}
if (has($msg, ['hubungi', 'contact', 'telefon', 'whatsapp', 'call', 'email', 'e-mel', 'nombor', 'customer service', 'hubungi kami', 'hubungi tuan rumah'])) {
    respond("📞 " . APP_PHONE . "\n✉️ hello@teratak.my\n💬 WhatsApp: wa.me/" . APP_WHATSAPP . "\n\nKami beroperasi setiap hari, 8 pagi hingga 11 malam.", [], ['Cara tempah']);
}
if (has($msg, ['daftar akaun', 'register', 'sign up', 'signup', 'buat akaun', 'cipta akaun']) || $msg === 'daftar') {
    respond("Daftar percuma dalam 30 saat di halaman [Daftar](" . base_url('register.php') . ") ✨. Anda cuma perlukan nama, e-mel dan kata laluan.", [], ['Cara tempah']);
}
if (has($msg, ['admin', 'nak jadi host', 'senaraikan homestay', 'portal admin'])) {
    respond("Tuan rumah dan pentadbir log masuk melalui [Portal Admin](" . base_url('admin/login.php') . ") 🔐 yang berasingan daripada log masuk pengguna. Di sana anda boleh mengesahkan tempahan, mengurus homestay dan melihat laporan hasil.", [], $DEFAULT_CHIPS);
}
if (has($msg, ['pasang app', 'install', 'pwa', 'download app', 'muat turun app', 'app'])) {
    respond("📲 Teratak boleh dipasang sebagai app! Di Chrome/Edge klik butang **Pasang App** di menu atas, atau di iPhone tekan *Kongsi → Add to Home Screen*. App akan berfungsi walaupun talian lemah.", [], $DEFAULT_CHIPS);
}
if (has($msg, ['wifi', 'wi-fi', 'internet', 'parking', 'parkir', 'tempat letak kereta', 'dapur', 'masak'])) {
    respond("✅ **Semua** homestay Teratak menyediakan WiFi percuma, dapur untuk memasak dan tempat letak kereta.\n\nKemudahan lain berbeza ikut rumah. Cuba tanya, contohnya *\"ada kolam renang\"*, *\"ada BBQ\"* atau *\"boleh bawa kucing\"*.",
        [], ['Ada kolam renang', 'Ada BBQ', 'Boleh bawa kucing?']);
}
if (has($msg, ['tempahan saya', 'my booking', 'booking saya', 'status tempahan', 'semak tempahan', 'tempahan aku'])) {
    if (!is_logged_in()) respond("Sila [log masuk](" . base_url('login.php') . ") dahulu, kemudian Mak Teh boleh tunjukkan tempahan anda 🔐", [], ['Cara tempah']);
    $st = $pdo->prepare("SELECT b.*, h.name FROM bookings b JOIN homestays h ON h.id = b.homestay_id
        WHERE b.user_id = ? AND b.check_out >= CURDATE() AND b.status <> 'cancelled' ORDER BY b.check_in LIMIT 5");
    $st->execute([current_user()['id']]);
    $rows = $st->fetchAll();
    if (!$rows) respond("Anda tiada tempahan akan datang buat masa ini. Jom rancang percutian! 🧳", [], ['Paling popular', 'Bawah RM200']);
    $lines = array_map(fn($b) => "• **{$b['name']}**: " . tarikh(new DateTime($b['check_in'])) . ' → ' . tarikh(new DateTime($b['check_out'])) . ' (' . status_label($b['status']) . ')', $rows);
    respond("Ini tempahan akan datang anda:\n" . implode("\n", $lines) . "\n\nButiran penuh di [Tempahan Saya](" . base_url('my_bookings.php') . ").", [], ['Boleh batal?']);
}

if (has($msg, ['peraturan'])) respond('📋 Peraturan am: jaga kebersihan, tiada merokok di dalam rumah, dan majlis besar perlu kebenaran tuan rumah. Peraturan khusus ditulis pada halaman setiap homestay.', [], ['Boleh bawa kucing?', 'Hubungi kami']);
if (has($msg, ['promosi'])) respond('Tiada kod promosi buat masa ini. Untuk jimat, cuba cari ikut bajet.', [], ['Paling murah', 'Bawah RM200']);
if (has($msg, ['senarai negeri'])) {
    $n = $pdo->query('SELECT DISTINCT state FROM homestays WHERE is_active = 1 ORDER BY state')->fetchAll(PDO::FETCH_COLUMN);
    respond('Kami ada homestay di ' . implode(', ', $n) . '. Nak lihat yang mana?', [], ['Paling popular', 'Homestay tepi pantai']);
}
if (preg_match('/^(?:\W*(?:berapa harga|homestay|semalam|satu malam|ya|ni|untuk|malam)\W*)+$/u', $msg) && has($msg, ['berapa harga'])) {
    $h = $pdo->query('SELECT MIN(price_per_night) a, MAX(price_per_night) b FROM homestays WHERE is_active = 1')->fetch();
    respond('💰 Harga bermula **' . rm($h['a']) . '** hingga **' . rm($h['b']) . '** semalam. Beritahu bajet anda, contohnya *"bawah RM200"*.', [], ['Paling murah', 'Bawah RM200', 'Bawah RM300']);
}

// ---------- Tarikh (cth "20 nov", "20-22/11", "esok", "hujung minggu ini") ----------
$MONTHS = ['januari' => 1, 'jan' => 1, 'februari' => 2, 'feb' => 2, 'mac' => 3, 'march' => 3, 'mar' => 3, 'april' => 4, 'apr' => 4,
    'mei' => 5, 'may' => 5, 'jun' => 6, 'june' => 6, 'julai' => 7, 'july' => 7, 'jul' => 7, 'ogos' => 8, 'august' => 8, 'ogo' => 8, 'aug' => 8,
    'september' => 9, 'sept' => 9, 'sep' => 9, 'oktober' => 10, 'october' => 10, 'okt' => 10, 'oct' => 10, 'november' => 11, 'nov' => 11,
    'disember' => 12, 'december' => 12, 'dis' => 12, 'dec' => 12];
$today = new DateTime('today');
$mkDate = function ($d, $m, $y = null) use ($today) {
    if (!checkdate((int)$m, (int)$d, (int)($y ?: $today->format('Y')))) return null;
    $dt = new DateTime(sprintf('%04d-%02d-%02d', $y ?: $today->format('Y'), $m, $d));
    if (!$y && $dt < $today) $dt->modify('+1 year');
    return $dt;
};
$checkIn = $checkOut = null;
$scan = $msg;
$monRe = implode('|', array_map(fn($k) => preg_quote($k, '/'), array_keys($MONTHS)));
if (preg_match("/(\d{1,2})\s*(?:-|hingga|sampai|to|–)\s*(\d{1,2})\s*($monRe)\b(?:\s*(20\d\d))?/u", $scan, $m)) {
    $checkIn = $mkDate($m[1], $MONTHS[$m[3]], $m[4] ?? null); $checkOut = $mkDate($m[2], $MONTHS[$m[3]], $m[4] ?? null);
    $scan = str_replace($m[0], ' ', $scan);
} elseif (preg_match("/(\d{1,2})\s*-\s*(\d{1,2})\s*\/\s*(\d{1,2})(?:\s*\/\s*(20\d\d))?/u", $scan, $m)) {
    $checkIn = $mkDate($m[1], $m[3], $m[4] ?? null); $checkOut = $mkDate($m[2], $m[3], $m[4] ?? null);
    $scan = str_replace($m[0], ' ', $scan);
} else {
    $found = [];
    if (preg_match_all("/(\d{1,2})\s*($monRe)\b(?:\s*(20\d\d))?|(\d{1,2})\s*\/\s*(\d{1,2})(?:\s*\/\s*(20\d\d))?/u", $scan, $mm, PREG_SET_ORDER)) {
        foreach ($mm as $m) {
            $dt = !empty($m[2]) ? $mkDate($m[1], $MONTHS[$m[2]], $m[3] ?? null) : $mkDate($m[4], $m[5], $m[6] ?? null);
            if ($dt) { $found[] = $dt; $scan = str_replace($m[0], ' ', $scan); }
        }
    }
    if (has($msg, ['esok', 'tomorrow'])) $found[] = (clone $today)->modify('+1 day');
    if (has($msg, ['lusa'])) $found[] = (clone $today)->modify('+2 day');
    if (has($msg, ['malam ini', 'malam ni', 'tonight', 'hari ini', 'harini'])) $found[] = clone $today;
    if (has($msg, ['hujung minggu', 'weekend', 'cuti minggu'])) {
        // Hujung minggu = Jumaat hingga Ahad (2 malam)
        $fri = (clone $today)->modify(in_array($today->format('N'), ['5', '6'], true) ? 'friday this week' : 'next friday');
        if ($fri < $today) $fri = clone $today;
        if (has($msg, ['minggu depan', 'next weekend'])) $fri->modify('+7 day');
        $found[] = $fri; $found[] = (clone $fri)->modify('sunday this week');
    }
    if ($found) {
        usort($found, fn($a, $b) => $a <=> $b);
        $checkIn = $found[0];
        $checkOut = count($found) > 1 && end($found) > $checkIn ? end($found) : null;
    }
}
if ($checkIn) {
    if (!$checkOut || $checkOut <= $checkIn) $checkOut = (clone $checkIn)->modify('+1 day');
    if ($checkIn < $today) { $checkIn = null; $checkOut = null; }
}
$nights = $checkIn ? $checkIn->diff($checkOut)->days : 0;
$dateLabel = $checkIn ? '📅 ' . tarikh($checkIn) . ' → ' . tarikh($checkOut) . " ($nights malam)" : '';

// ---------- Penapis carian ----------
$where = ['h.is_active = 1']; $params = []; $understood = [];
$filters = ['place' => null, 'cat' => null, 'amen' => [], 'guests' => null, 'price' => null];
$ALIASES = ['kl' => 'Kuala Lumpur', 'penang' => 'Pulau Pinang', 'pinang' => 'Pulau Pinang', 'n9' => 'Negeri Sembilan', 'ns' => 'Negeri Sembilan',
    'jb' => 'Johor', 'tganu' => 'Terengganu', 'ganu' => 'Terengganu', 'kelate' => 'Kelantan', 'pd' => 'Port Dickson', 'cameron' => 'Cameron Highlands',
    'genting' => 'Bukit Tinggi', 'kinabalu' => 'Kundasang', 'tioman' => 'Tioman', 'perhentian' => 'Perhentian', 'redang' => 'Terengganu',
    'borneo' => 'Sabah', 'kk' => 'Sabah', 'fraser' => 'Bukit Fraser'];

$places = [];
foreach ($pdo->query("SELECT DISTINCT state FROM homestays WHERE is_active = 1")->fetchAll(PDO::FETCH_COLUMN) as $s) $places[mb_strtolower($s)] = $s;
foreach ($pdo->query("SELECT location FROM homestays WHERE is_active = 1")->fetchAll(PDO::FETCH_COLUMN) as $loc) {
    $town = trim(explode(',', $loc)[0]);
    $places[mb_strtolower($town)] = $town;
    foreach (preg_split('/\s+/', mb_strtolower($town)) as $part) {
        if (mb_strlen($part) >= 5 && !in_array($part, ['pulau', 'bukit', 'kuala', 'sungai', 'tasik', 'bandar', 'hulu', 'tinggi', 'jonker'], true)) $places[$part] ??= $town;
    }
}
foreach ($ALIASES as $k => $v) $places[$k] = $v;
uksort($places, fn($a, $b) => mb_strlen($b) - mb_strlen($a));
foreach ($places as $key => $val) {
    if (has($scan, [$key])) { $filters['place'] = $val; break; }
}

$CATS = ['Pantai' => ['pantai', 'laut', 'beach', 'pulau', 'island', 'snorkel', 'tepi laut', 'tepi pantai'],
    'Tanah Tinggi' => ['tanah tinggi', 'sejuk', 'gunung', 'highland', 'dingin', 'berkabus'],
    'Kampung' => ['kampung', 'tradisional', 'warisan', 'rumah kayu', 'kampong', 'heritage'],
    'Villa' => ['villa', 'mewah', 'luxury', 'banglo', 'mansion', 'premium'],
    'Bandar' => ['bandar', 'city', 'kota', 'urban', 'apartment', 'loft', 'studio'],
    'Chalet' => ['chalet', 'cabin', 'kabin', 'hutan', 'sungai', 'air terjun', 'tasik', 'alam semula jadi']];
foreach ($CATS as $cat => $words) {
    if (has($scan, $words)) { $filters['cat'] = $cat; break; }
}

$AMEN = ['Kolam renang' => ['kolam', 'pool', 'swimming', 'berenang', 'kolam renang'], 'BBQ' => ['bbq', 'barbeku', 'panggang', 'bakar ayam'],
    'Jakuzi' => ['jakuzi', 'jacuzzi'], 'Haiwan dibenarkan' => ['kucing', 'anjing', 'pet', 'pets', 'haiwan', 'haiwan peliharaan'],
    'Sarapan' => ['sarapan', 'breakfast'], 'Kanak-kanak mesra' => ['budak', 'kanak-kanak', 'anak kecil', 'baby', 'bayi', 'anak-anak'],
    'Pendiang api' => ['pendiang', 'fireplace', 'unggun'], 'Pemandangan laut' => ['view laut', 'sea view', 'pemandangan laut'],
    'Pemandangan gunung' => ['view gunung', 'pemandangan gunung', 'mountain view'], 'Penghawa dingin' => ['aircond', 'air cond', 'aircon', 'penghawa dingin', 'air-cond'],
    'Mesin basuh' => ['mesin basuh', 'washing machine', 'dobi'], 'Surau berdekatan' => ['surau', 'masjid', 'solat']];
foreach ($AMEN as $am => $words) {
    if (has($scan, $words)) $filters['amen'][] = $am;
}
// "pemandangan laut/gunung" ialah kemudahan, bukan kategori
if (($filters['cat'] === 'Pantai' && in_array('Pemandangan laut', $filters['amen'], true) && !has($scan, ['pantai', 'beach', 'pulau']))
    || ($filters['cat'] === 'Tanah Tinggi' && in_array('Pemandangan gunung', $filters['amen'], true) && !has($scan, ['tanah tinggi', 'sejuk', 'highland']))) {
    $filters['cat'] = null;
}

if (preg_match('/(\d{1,2})\s*(orang|org|pax|tetamu|people|person|guests?|ahli|dewasa)\b/u', $scan, $m)
    || preg_match('/(?:untuk|for|seramai|utk)\s*(\d{1,2})\b(?!\s*(?:malam|hari|night|rm))/u', $scan, $m)) {
    if ((int)$m[1] > 0) $filters['guests'] = (int)$m[1];
} elseif (has($scan, ['keluarga besar', 'rombongan', 'family besar', 'ramai-ramai', 'reunion'])) {
    $filters['guests'] = 10;
}

$order = 'review_count DESC, rating DESC';
if (preg_match('/(?:bawah|kurang|below|under|bajet|budget|max|maksimum|<|tak lebih|tidak lebih|dalam)\s*(?:dari|daripada|than)?\s*(?:rm)?\s*(\d{2,4})/u', $scan, $m)
    || preg_match('/rm\s*(\d{2,4})\s*(?:ke bawah|kebawah|and below|sahaja|je)/u', $scan, $m)) {
    $filters['price'] = (int)$m[1];
    $order = 'h.price_per_night DESC';
} elseif (has($scan, ['murah', 'cheap', 'jimat', 'paling rendah', 'termurah', 'bajet', 'budget', 'paling murah'])) {
    $order = 'h.price_per_night ASC'; $understood[] = '💰 harga termurah';
} elseif (has($scan, ['mahal', 'termahal', 'paling mahal'])) {
    $order = 'h.price_per_night DESC'; $understood[] = '💎 premium';
}
if (has($scan, ['popular', 'terbaik', 'best', 'top', 'rating tinggi', 'recommended', 'cadang', 'cadangkan', 'syor', 'paling bagus', 'highly rated'])) {
    $order = 'rating DESC, review_count DESC'; $understood[] = '⭐ rating tertinggi';
}

// ---------- Tanya tentang homestay tertentu (nama) ----------
$GENERIC = ['homestay', 'rumah', 'villa', 'chalet', 'teratak', 'pantai', 'kampung', 'bukit', 'house', 'beach', 'suite', 'heritage', 'residence',
    'retreat', 'cottage', 'lodge', 'water', 'cabin', 'forest', 'garden', 'mansion', 'studio', 'coast', 'ocean', 'breeze', 'highland', 'indah', 'tepi',
    'sungai', 'tasik', 'kebun', 'riverside', 'skyline', 'old', 'town', 'lake', 'home', 'casa', 'seri', 'johor', 'melaka', 'penang', 'perlis', 'kayu', 'damai', 'laut', 'biru', 'pinang', 'farmstay', 'shophouse', 'loft', 'straits'];
$all = $pdo->query(HOMESTAY_SELECT . ' WHERE h.is_active = 1 GROUP BY h.id')->fetchAll();
$best = null; $bestScore = 0;
foreach ($all as $h) {
    $score = 0;
    foreach (array_unique(preg_split('/[\s\'’]+/u', mb_strtolower($h['name']))) as $w) {
        if (mb_strlen($w) >= 4 && !in_array($w, $GENERIC, true) && has($asal, [$w])) $score++;
    }
    if ($score > $bestScore) { $best = $h; $bestScore = $score; }
}
$anyFilter = $filters['place'] || $filters['cat'] || $filters['amen'] || $filters['guests'] || $filters['price'];
if ($best && ($bestScore >= 2 || !$anyFilter || mb_strpos($asal, mb_strtolower($best['name'])) !== false)) {
    $h = $best;
    $lines = ["**{$h['name']}**", "📍 {$h['location']} · {$h['category']}",
        "🛏️ {$h['rooms']} bilik · 👥 maks {$h['max_guests']} tetamu",
        "💰 " . rm($h['price_per_night']) . "/malam" . ($h['review_count'] ? " · ★ " . number_format($h['rating'], 1) . " ({$h['review_count']} ulasan)" : '')];
    $am = array_slice(array_filter(explode(',', (string)$h['amenities'])), 0, 6);
    if ($am) $lines[] = '✨ ' . implode(' · ', $am);
    if ($checkIn) {
        $c = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE homestay_id = ? AND status <> 'cancelled' AND check_in < ? AND check_out > ?");
        $c->execute([$h['id'], $checkOut->format('Y-m-d'), $checkIn->format('Y-m-d')]);
        $lines[] = '';
        $lines[] = $c->fetchColumn()
            ? "❌ Maaf, sudah ditempah untuk $dateLabel. Cuba tarikh lain atau homestay berdekatan."
            : "✅ **Masih kosong** untuk $dateLabel! Anggaran " . rm($h['price_per_night'] * $nights) . " untuk $nights malam.";
    } else {
        $nb = $pdo->prepare("SELECT check_in, check_out FROM bookings WHERE homestay_id = ? AND status <> 'cancelled' AND check_out >= CURDATE() ORDER BY check_in LIMIT 3");
        $nb->execute([$h['id']]);
        $busy = array_map(fn($b) => tarikh(new DateTime($b['check_in'])) . '–' . tarikh(new DateTime($b['check_out'])), $nb->fetchAll());
        $lines[] = '';
        $lines[] = $busy ? "📅 Tarikh terdekat yang sudah ditempah: " . implode(', ', $busy) . ". Tanya Mak Teh tarikh anda, cth *\"{$h['name']} 20 nov\"*." : "📅 Banyak tarikh masih kosong!";
    }
    respond(implode("\n", $lines), to_cards([$h]), ['Cara tempah', 'Homestay lain di ' . $h['state'], 'Bawah RM' . (int)(ceil($h['price_per_night'] / 50) * 50)]);
}

// ---------- Carian homestay ----------
$searchWords = ['cari', 'nak', 'ada', 'homestay', 'tempat', 'rumah', 'carikan', 'suggest', 'recommend', 'cuti', 'bercuti', 'holiday', 'percutian',
    'senarai', 'lain', 'kosong', 'available', 'senaraikan', 'tunjuk', 'mana', 'menginap', 'stay', 'harga'];
if (!$anyFilter && !$understood && !$checkIn && !has($msg, $searchWords)) {
    respond("Hmm, Mak Teh belum faham soalan itu 🤔. Cuba tanya seperti:\n• *\"Homestay di Melaka bawah RM200\"*\n• *\"Villa ada kolam untuk 10 orang\"*\n• *\"Kosong tak 20-22 nov di Langkawi?\"*\n• *\"Macam mana nak batal tempahan?\"*",
        [], $DEFAULT_CHIPS);
}

function run_search($pdo, $filters, $order, $checkIn, $checkOut) {
    $where = ['h.is_active = 1']; $params = []; $labels = [];
    if ($filters['place']) { $where[] = '(h.state LIKE ? OR h.location LIKE ?)'; array_push($params, "%{$filters['place']}%", "%{$filters['place']}%"); $labels[] = '📍 ' . $filters['place']; }
    if ($filters['cat']) { $where[] = 'h.category = ?'; $params[] = $filters['cat']; $labels[] = '🏷️ ' . $filters['cat']; }
    foreach ($filters['amen'] as $am) { $where[] = 'h.amenities LIKE ?'; $params[] = "%$am%"; $labels[] = '✨ ' . $am; }
    if ($filters['guests']) { $where[] = 'h.max_guests >= ?'; $params[] = $filters['guests']; $labels[] = "👥 {$filters['guests']} orang"; }
    if ($filters['price']) { $where[] = 'h.price_per_night <= ?'; $params[] = $filters['price']; $labels[] = '💰 ≤ RM' . $filters['price']; }
    if ($checkIn) {
        $where[] = "NOT EXISTS (SELECT 1 FROM bookings b WHERE b.homestay_id = h.id AND b.status <> 'cancelled' AND b.check_in < ? AND b.check_out > ?)";
        array_push($params, $checkOut->format('Y-m-d'), $checkIn->format('Y-m-d'));
    }
    $w = implode(' AND ', $where);
    $st = $pdo->prepare(HOMESTAY_SELECT . " WHERE $w GROUP BY h.id ORDER BY $order LIMIT 4");
    $st->execute($params);
    $cnt = $pdo->prepare("SELECT COUNT(*) FROM homestays h WHERE $w");
    $cnt->execute($params);
    return [$st->fetchAll(), (int)$cnt->fetchColumn(), $labels];
}

[$rows, $total, $labels] = run_search($pdo, $filters, $order, $checkIn, $checkOut);
$labels = array_merge($labels, $understood);
if ($dateLabel) $labels[] = $dateLabel;
$chips = ['Bawah RM200', 'Ada kolam renang', 'Untuk 10 orang', 'Kosong hujung minggu ini', 'Cara tempah'];

if ($rows) {
    $what = $labels ? ' untuk ' . implode(' · ', $labels) : '';
    $intro = $labels
        ? "Mak Teh jumpa **$total homestay**" . ($checkIn ? ' yang masih kosong' : '') . "$what." . ($total > count($rows) ? ' Ini ' . count($rows) . ' yang terbaik:' : ' Ini dia:')
        : "Ini antara homestay paling digemari tetamu kami 🌟:";
    respond($intro, to_cards($rows), $chips);
}

// Tiada padanan: longgarkan syarat satu demi satu dan beritahu pengguna
$relax = [
    'price'  => fn($f) => array_merge($f, ['price' => null]),
    'amen'   => fn($f) => array_merge($f, ['amen' => []]),
    'guests' => fn($f) => array_merge($f, ['guests' => null]),
    'cat'    => fn($f) => array_merge($f, ['cat' => null]),
    'date'   => null,
];
$reason = ['price' => 'bajet tersebut', 'amen' => 'kemudahan itu', 'guests' => 'bilangan tetamu itu', 'cat' => 'kategori itu', 'date' => 'tarikh itu'];
$f = $filters; $ci = $checkIn; $co = $checkOut; $dropped = [];
foreach ($relax as $key => $fn) {
    if ($key === 'date') { if (!$ci) continue; $ci = $co = null; }
    elseif (empty($f[$key])) continue;
    else $f = $fn($f);
    $dropped[] = $reason[$key];
    [$rows2, $total2] = run_search($pdo, $f, $key === 'price' ? 'h.price_per_night ASC' : $order, $ci, $co);
    if ($rows2) {
        respond("Alamak, tiada homestay yang sepadan dengan semua syarat (" . implode(', ', $labels) . ") 😅\n\nTapi jika Mak Teh abaikan **" . implode(' dan ', $dropped) . "**, ada **$total2 pilihan** yang hampir:", to_cards($rows2), $chips);
    }
}
respond("Alamak, Mak Teh tak jumpa homestay yang sepadan dengan " . implode(', ', $labels) . " 😅\n\nCuba longgarkan sikit syaratnya, contohnya naikkan bajet atau pilih negeri berdekatan.",
    [], ['Paling popular', 'Paling murah', 'Homestay tepi pantai']);
