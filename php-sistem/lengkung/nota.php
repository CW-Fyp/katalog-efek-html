<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$GLOBALS['_aksi'] = '<a class="btn" href="?borang=nota">+ Nota</a>'; head('Nota'); $L = rows('SELECT * FROM nota WHERE user_id=? ORDER BY kemas DESC,id DESC', [uid()]); ?>
<div class="nt"><?php foreach ($L as $x): ?><a class="kad" href="<?= buka('nota', $x['id']) ?>"><b><?= e($x['nama']) ?></b><p><?= e($x['isi']) ?></p><small><?= tkh($x['kemas']) ?></small></a><?php endforeach; if (!$L): ?><p class="kosong">Belum ada nota. Tulis yang pertama.</p><?php endif; ?></div>
<?php echo dialog_semasa(); foot();
