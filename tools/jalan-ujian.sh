#!/bin/sh
# Jalankan SEMUA ujian katalog: semakan statik, CSRF PHP (jika ada php) dan semua suite Playwright.
# Perlu: python3 + playwright (pip install playwright && playwright install chromium). Tangkapan skrin ke /tmp/shots.
R=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); mkdir -p /tmp/shots; ln -s "$R" "$T/katalog-efek-html"
(cd "$T" && python3 -m http.server 8770 >/dev/null 2>&1 & echo $! > "$T/pid"); sleep 1
GAGAL=0
cd "$R"
echo "== semak.py"; python3 tools/semak.py | tail -1
if command -v php >/dev/null; then
  echo "== csrf"; php tools/tests/csrf.php php-kit/homestay/config.php
  php tools/tests/csrf.php php-kit/homestay/config.php bad | grep -q "CSRF" && echo "POST tanpa token disekat: ok" || { echo "GAGAL: CSRF tidak menyekat"; GAGAL=1; }
fi
HALAMAN=$(ls *.html | sed 's/\.html$//' | tr '\n' ' ')
PENUH=$(ls templates/penuh-*.html | sed 's#templates/##;s/\.html$//' | tr '\n' ' ')
for s in hash all nf js2 v911 bn2 v913 gq v919 v920 v921 lazy flow flow2 menu direktori rtm "en $HALAMAN" "penuh $PENUH" "clk $PENUH"; do
  n=${s%% *}; a=${s#"$n"}; echo "== $n"
  python3 tools/tests/$n.py $a > "$T/out.txt" 2>&1; tail -4 "$T/out.txt" | cut -c1-200
  grep -qE "Traceback|EXC |pageerror| ov [1-9]|overflow [1-9]| bad \[\(| GAGAL " "$T/out.txt" && { echo "GAGAL: $n"; GAGAL=1; }
done
kill "$(cat "$T/pid")" 2>/dev/null
[ $GAGAL = 0 ] && echo "SEMUA UJIAN LULUS" || echo "ADA UJIAN GAGAL (lihat di atas)"
exit $GAGAL
