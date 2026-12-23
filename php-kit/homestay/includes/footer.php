</main>
<footer class="footer">
  <div class="container footer-grid">
    <div>
      <a class="brand brand-light" href="<?= base_url('index.php') ?>">
        <img src="<?= base_url('icons/logo.svg') ?>" alt="" width="34" height="34">
        <span><?= APP_NAME ?><em>.my</em></span>
      </a>
      <p class="footer-about">Menghubungkan anda dengan homestay paling istimewa di 14 negeri, dari rumah kampung warisan hingga villa tepi laut.</p>
    </div>
    <div>
      <h4>Terokai</h4>
      <a href="<?= base_url('index.php?category=Pantai#senarai') ?>">Homestay Pantai</a>
      <a href="<?= base_url('index.php?category=Tanah+Tinggi#senarai') ?>">Tanah Tinggi</a>
      <a href="<?= base_url('index.php?category=Kampung#senarai') ?>">Rumah Kampung</a>
      <a href="<?= base_url('index.php?category=Villa#senarai') ?>">Villa Mewah</a>
    </div>
    <div>
      <h4>Akaun</h4>
      <a href="<?= base_url('login.php') ?>">Log Masuk Pengguna</a>
      <a href="<?= base_url('register.php') ?>">Daftar Akaun</a>
      <a href="<?= base_url('my_bookings.php') ?>">Tempahan Saya</a>
      <a href="<?= base_url('admin/login.php') ?>">Portal Admin</a>
    </div>
    <div>
      <h4>Hubungi</h4>
      <p>📞 <?= APP_PHONE ?></p>
      <p>✉️ hello@teratak.my</p>
      <p>🕘 Setiap hari, 8 pagi – 11 malam</p>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>&copy; <?= date('Y') ?> <?= APP_NAME ?>.my · Homestay Booking System</span>
    <span>Dibina dengan ❤️ di Malaysia</span>
  </div>
</footer>

<!-- Chatbot -->
<div class="chatbot" id="chatbot">
  <button class="chat-fab" id="chatFab" aria-label="Buka pembantu chat">
    <svg class="chat-fab-icon" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="#06231b" d="M12 3C6.5 3 2 6.8 2 11.5c0 2.4 1.2 4.6 3.2 6.1L4.5 21l4-2.1c1.1.3 2.3.5 3.5.5 5.5 0 10-3.8 10-8.5S17.5 3 12 3Zm-4.5 9.7a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4.5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4.5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"/></svg>
    <span class="chat-fab-ping"></span>
  </button>
  <section class="chat-window" id="chatWindow" aria-label="Chat dengan Mak Teh" hidden>
    <header class="chat-head">
      <div class="chat-avatar">MT</div>
      <div>
        <strong>Mak Teh</strong>
        <small><span class="dot"></span> Pembantu maya · dalam talian</small>
      </div>
      <button class="chat-close" id="chatClose" aria-label="Tutup chat">✕</button>
    </header>
    <div class="chat-body" id="chatBody"></div>
    <div class="chat-chips" id="chatChips"></div>
    <form class="chat-input" id="chatForm" autocomplete="off">
      <input type="text" id="chatText" placeholder="Tanya apa sahaja..." maxlength="300" aria-label="Mesej">
      <button type="submit" aria-label="Hantar">➤</button>
    </form>
  </section>
</div>

<script>window.APP_BASE = '<?= base_url() ?>'; window.APP_CSRF = '<?= csrf_token() ?>';</script>
<script src="<?= base_url('assets/app.js') ?>?v=2" defer></script>
<script src="<?= base_url('assets/chatbot.js') ?>?v=5" defer></script>
</body>
</html>
