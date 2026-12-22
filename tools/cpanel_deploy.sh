#!/usr/bin/env bash
# Kemas kini katalog di cPanel daripada GitHub. Dijalankan oleh Cron Jobs:
#   bash <klon>/tools/cpanel_deploy.sh <folder laman awam>
# Hanya fail statik disalin. Kod PHP, alat dan ujian TIDAK masuk laman awam: kit galeri membenarkan sesiapa
# memuat naik fail, dan pemasang Gerak memberi admin kepada orang pertama yang membukanya. ZIP kit tetap disalin.
# Fail lain dalam folder laman (cth. .well-known, cgi-bin) tidak disentuh.
set -euo pipefail
# Tulis semula blok kita sahaja; baris cPanel (cth. pengendali PHP) dikekalkan.
htaccess() {
  local h=$1 t; t=$(mktemp); touch "$h"
  sed '/^# BEGIN katalog$/,/^# END katalog$/d' "$h" > "$t"
  cat >> "$t" <<'HT'
# BEGIN katalog
Options -Indexes
ErrorDocument 404 /404.html
# Laman ini statik: tiada PHP patut berjalan di sini, walaupun fail berjaya diselitkan
<FilesMatch "(?i)(^\.|\.(php[0-9]?|phtml|phar|cgi|pl|py|sh|ini|log|bak)$)">
  Require all denied
</FilesMatch>
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteCond %{REQUEST_URI} !^/\.well-known/
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
</IfModule>
<IfModule mod_headers.c>
Header set X-Content-Type-Options "nosniff"
Header set X-Frame-Options "SAMEORIGIN"
Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
# END katalog
HT
  cmp -s "$t" "$h" || cat "$t" > "$h"; rm -f "$t"
}
main() {
  local web=${1:?beri folder laman awam} repo kerja baru senarai lama
  repo=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd); kerja=$repo/.git/deploy; mkdir -p "$kerja"   # rekod skrip disimpan dalam .git klon
  [ -d "$web" ] || { echo "$(date '+%F %T') GAGAL: folder $web tiada. Cipta subdomain dahulu."; exit 1; }
  exec 9>"$kerja/kunci"; flock -n 9 || exit 0
  cd "$repo"; git fetch -q --depth 1 origin main; git reset -q --hard FETCH_HEAD
  baru=$(git rev-parse HEAD); senarai=$kerja/senarai.txt; lama=$kerja/versi.txt
  [ "$(cat "$lama" 2>/dev/null || true)" = "$baru" ] && [ -f "$web/index.html" ] && exit 0

  git ls-files | grep -vE '\.(php|sh|py|mjs)$|(^|/)\.|^(tools|esp32)/|^CLAUDE\.md$' \
    | grep -vE '^php-(kit|sistem)/[^/]+/' > "$senarai.baru"
  git ls-files | grep -E '^php-sistem/dist/[^/]+\.zip$|^php-kit/gerak/(vendor/|fonts/|favicon\.svg$)|^php-kit/sql/|^esp32/README\.md$' >> "$senarai.baru"
  grep -qx index.html "$senarai.baru" || { echo "$(date '+%F %T') GAGAL: index.html tiada dalam repo"; exit 1; }
  tar -cf - -T "$senarai.baru" | tar -xf - -C "$web"
  sed -i 's#<base href="/katalog-efek-html/">#<base href="/">#' "$web/404.html"
  htaccess "$web/.htaccess"

  # Buang fail yang pernah kita salin tetapi sudah dipadam dari repo
  if [ -f "$senarai" ]; then
    sort "$senarai" > "$senarai.a"; sort "$senarai.baru" > "$senarai.b"
    comm -23 "$senarai.a" "$senarai.b" | while IFS= read -r f; do rm -f -- "$web/$f"; done
    rm -f "$senarai.a" "$senarai.b"
  fi
  mv "$senarai.baru" "$senarai"; echo "$baru" > "$lama"
  echo "$(date '+%F %T') siap ${baru:0:7}: $(wc -l < "$senarai") fail"
}
main "$@"; exit
