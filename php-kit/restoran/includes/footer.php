<footer>© <?= date('Y') ?> <?= e(SITE_NAME) ?> (jenama rekaan) · Kit PHP restoran</footer>
<script>window.MENU = <?= json_encode(array_map(fn($c) => $c['item'], MENU), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;</script>
<script src="js/main.js?v=1"></script>
</body>
</html>
