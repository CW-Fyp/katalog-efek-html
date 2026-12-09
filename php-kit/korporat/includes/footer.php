<?php /* Footer kongsi — ditutup selepas kandungan setiap page */ ?>
</main>
<footer><div class="w"><span>© <?= date('Y') ?> <?= e(SITE_NAME) ?> Sdn Bhd (syarikat rekaan)</span><span><?php foreach (NAV as $file => $label): ?><a href="<?= e($file) ?>"><?= e($label) ?></a> · <?php endforeach; ?>Privasi</span></div></footer>
<script src="js/main.js?v=1"></script>
</body>
</html>
