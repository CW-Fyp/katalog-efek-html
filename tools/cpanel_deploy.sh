#!/usr/bin/env bash
# Kemas kini katalog di cPanel daripada GitHub. Dijalankan oleh Cron Jobs:
#   bash <klon>/tools/cpanel_deploy.sh <folder laman awam>
# Hanya fail statik disalin. Kod PHP, alat dan ujian TIDAK masuk laman awam: kit galeri membenarkan sesiapa
# memuat naik fail, dan pemasang Gerak memberi admin kepada orang pertama yang membukanya. ZIP kit tetap disalin.
# Fail lain dalam folder laman (cth. .well-known, cgi-bin) tidak disentuh.
set -euo pipefail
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
  grep -qs '^Options -Indexes' "$web/.htaccess" || printf '\nOptions -Indexes\n' >> "$web/.htaccess"
  grep -qs 'ErrorDocument 404' "$web/.htaccess" || printf '\nErrorDocument 404 /404.html\n' >> "$web/.htaccess"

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
