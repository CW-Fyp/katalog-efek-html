<?php
$pageTitle = 'Dashboard';
require_once __DIR__ . '/_top.php';

$s = $pdo->query("SELECT
    (SELECT COUNT(*) FROM homestays WHERE is_active = 1) homestays,
    (SELECT COUNT(*) FROM users WHERE role = 'customer') customers,
    (SELECT COUNT(*) FROM bookings) bookings,
    (SELECT COUNT(*) FROM bookings WHERE status = 'pending') pending,
    (SELECT COALESCE(SUM(total_price),0) FROM bookings WHERE status = 'confirmed') revenue,
    (SELECT COALESCE(SUM(total_price),0) FROM bookings WHERE status = 'confirmed' AND DATE_FORMAT(check_in,'%Y-%m') = DATE_FORMAT(CURDATE(),'%Y-%m')) revenue_month,
    (SELECT ROUND(AVG(rating),2) FROM reviews) rating,
    (SELECT COUNT(*) FROM bookings WHERE status <> 'cancelled' AND CURDATE() >= check_in AND CURDATE() < check_out) occupied")->fetch();

$monthly = $pdo->query("SELECT DATE_FORMAT(check_in,'%Y-%m') ym, SUM(status='confirmed') confirmed_n,
    COALESCE(SUM(CASE WHEN status='confirmed' THEN total_price END),0) revenue, COUNT(*) total
    FROM bookings WHERE check_in >= DATE_SUB(DATE_FORMAT(CURDATE(),'%Y-%m-01'), INTERVAL 6 MONTH)
      AND check_in < DATE_ADD(DATE_FORMAT(CURDATE(),'%Y-%m-01'), INTERVAL 3 MONTH)
    GROUP BY ym ORDER BY ym")->fetchAll();
$byStatus = $pdo->query("SELECT status, COUNT(*) n FROM bookings GROUP BY status")->fetchAll(PDO::FETCH_KEY_PAIR);
$byCategory = $pdo->query("SELECT h.category, COALESCE(SUM(b.total_price),0) rev FROM homestays h
    LEFT JOIN bookings b ON b.homestay_id = h.id AND b.status='confirmed' GROUP BY h.category ORDER BY rev DESC")->fetchAll(PDO::FETCH_KEY_PAIR);
$top = $pdo->query("SELECT h.id, h.name, h.location, h.image_url, COUNT(b.id) n, COALESCE(SUM(b.total_price),0) rev
    FROM homestays h JOIN bookings b ON b.homestay_id = h.id AND b.status = 'confirmed'
    GROUP BY h.id ORDER BY rev DESC LIMIT 5")->fetchAll();
$recent = $pdo->query("SELECT b.*, h.name homestay, u.name customer FROM bookings b
    JOIN homestays h ON h.id = b.homestay_id JOIN users u ON u.id = b.user_id
    ORDER BY b.created_at DESC LIMIT 8")->fetchAll();
$maxRev = max(array_column($top, 'rev') ?: [1]);

$bm = ['01'=>'Jan','02'=>'Feb','03'=>'Mac','04'=>'Apr','05'=>'Mei','06'=>'Jun','07'=>'Jul','08'=>'Ogo','09'=>'Sep','10'=>'Okt','11'=>'Nov','12'=>'Dis'];
$chart = [
    'labels'  => array_map(fn($m) => $bm[substr($m['ym'], 5)] . ' ' . substr($m['ym'], 2, 2), $monthly),
    'revenue' => array_map(fn($m) => (float)$m['revenue'], $monthly),
    'count'   => array_map(fn($m) => (int)$m['total'], $monthly),
    'status'  => [(int)($byStatus['confirmed'] ?? 0), (int)($byStatus['pending'] ?? 0), (int)($byStatus['cancelled'] ?? 0)],
    'catL'    => array_keys($byCategory),
    'catV'    => array_map('floatval', array_values($byCategory)),
];
?>
<div class="kpis">
  <div class="kpi kpi-hero">
    <span>Jumlah hasil disahkan</span>
    <strong><?= rm($s['revenue']) ?></strong>
    <small>Bulan ini: <?= rm($s['revenue_month']) ?></small>
  </div>
  <div class="kpi"><span>📅 Tempahan</span><strong data-count="<?= (int)$s['bookings'] ?>">0</strong><small><?= (int)$s['pending'] ?> menunggu pengesahan</small></div>
  <div class="kpi"><span>🏡 Homestay aktif</span><strong data-count="<?= (int)$s['homestays'] ?>">0</strong><small><?= (int)$s['occupied'] ?> sedang didiami hari ini</small></div>
  <div class="kpi"><span>👥 Pelanggan</span><strong data-count="<?= (int)$s['customers'] ?>">0</strong><small>Purata rating ★ <?= e($s['rating']) ?></small></div>
</div>

<div class="panels">
  <section class="apanel span-2">
    <header><h2>Hasil &amp; tempahan bulanan</h2><small>6 bulan lepas hingga 2 bulan hadapan</small></header>
    <div class="chart-box"><canvas id="revChart"></canvas></div>
  </section>
  <section class="apanel">
    <header><h2>Status tempahan</h2></header>
    <div class="chart-box sm"><canvas id="statusChart"></canvas></div>
  </section>
  <section class="apanel">
    <header><h2>Homestay paling laris</h2><a href="homestays.php">Semua →</a></header>
    <ul class="toplist">
      <?php foreach ($top as $i => $t): ?>
        <li>
          <span class="rank"><?= $i + 1 ?></span>
          <img src="<?= e(str_replace('w=1200', 'w=120', $t['image_url'])) ?>" alt="">
          <div><strong><?= e($t['name']) ?></strong><small><?= (int)$t['n'] ?> tempahan · <?= rm($t['rev']) ?></small>
            <i class="bar"><b style="width:<?= round($t['rev'] / $maxRev * 100) ?>%"></b></i></div>
        </li>
      <?php endforeach; ?>
    </ul>
  </section>
  <section class="apanel">
    <header><h2>Hasil ikut kategori</h2></header>
    <div class="chart-box sm"><canvas id="catChart"></canvas></div>
  </section>
  <section class="apanel">
    <header><h2>Tempahan terkini</h2><a href="bookings.php">Urus →</a></header>
    <ul class="feed">
      <?php foreach ($recent as $r): ?>
        <li>
          <span class="avatar sm"><?= e(initials($r['customer'])) ?></span>
          <div><strong><?= e($r['customer']) ?></strong> menempah <em><?= e($r['homestay']) ?></em>
            <small><?= e(date('d M', strtotime($r['check_in']))) ?> – <?= e(date('d M', strtotime($r['check_out']))) ?> · <?= rm($r['total_price']) ?></small></div>
          <span class="badge badge-<?= e($r['status']) ?>"><?= e(status_label($r['status'])) ?></span>
        </li>
      <?php endforeach; ?>
    </ul>
  </section>
</div>

<?php
$extraScripts = '<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<script>window.DASH = ' . json_encode($chart) . ';</script>
<script src="' . base_url('assets/admin.js') . '?v=2"></script>';
require_once __DIR__ . '/_bottom.php';
