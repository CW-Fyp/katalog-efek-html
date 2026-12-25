#!/bin/sh
# Jalankan SEMUA ujian katalog: semakan statik, CSRF PHP (jika ada php) dan semua suite Playwright.
# Perlu: python3 + playwright (pip install playwright && playwright install chromium). Tangkapan skrin ke /tmp/shots.
R=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); mkdir -p /tmp/shots; ln -s "$R" "$T/katalog-efek-html"
(cd "$T" && python3 -m http.server 8770 >/dev/null 2>&1 & echo $! > "$T/pid"); sleep 1
GAGAL=0
cd "$R"
# Mod pantas: ./tools/jalan-ujian.sh --pantas  (~3-4 min; hanya suite utama, TANPA en/penuh/clk). Sebelum push tetap jalankan penuh.
PANTAS=0; [ "$1" = "--pantas" ] && PANTAS=1
echo "== semak.py"; python3 tools/semak.py | tail -1
echo "== versi"; python3 tools/versi.py --semak || { echo "GAGAL: versi"; GAGAL=1; }
if command -v php >/dev/null; then
  echo "== csrf"; php tools/tests/csrf.php php-kit/homestay/config.php
  php tools/tests/csrf.php php-kit/homestay/config.php bad | grep -q "CSRF" && echo "POST tanpa token disekat: ok" || { echo "GAGAL: CSRF tidak menyekat"; GAGAL=1; }
fi
HALAMAN=$(ls *.html | sed 's/\.html$//' | tr '\n' ' ')
PENUH=$(ls templates/penuh-*.html | sed 's#templates/##;s/\.html$//' | tr '\n' ' ')
PENUH3="rempuh pintas siaga teduh prognosys tuai tadika gridguard risiko rasapulse hafizmate lexilearn usahawan sijilchain jobmate danakampus tender smarttailor gigmoney dokuauto hadirpintar klinikq stokku invoisku mejabantuan posku bilikku asetku pelawat kelabku projekflow rumahsewa kurierku rotaku soalselidik tiketacara kuizku makmalstok armadaku crmringkas"
if [ $PANTAS = 1 ]; then SUITE="hash
sw_segar
utama
tema_api
kontras
seo
menu
direktori
rtm
pustaka2
lazy
flow2
tip_ux"; else SUITE="menu_kontras
en_cari
en_halaman
php_bahasa
en_templat
hash
sw_segar
utama
tema_api
kontras
seo
all
nf
js2
v911
bn2
v913
gq
v919
v920
v921
lazy
flow
flow2
menu
direktori
corak_skrol
butiran_ui
tip_ux
addon_claude
skrin_memuat
dash_baru
dash_tekad_arus
slaid_kad
dash_3d
suis_bar
sistem_php
susun_info
rtm
pustaka2
en $HALAMAN
penuh $PENUH
penuh3 $PENUH3
clk $PENUH"; fi
echo "== gerak"; node php-kit/gerak/ujian/sim.test.js | tail -1; node php-kit/gerak/ujian/sim.test.js >/dev/null 2>&1 || { echo "GAGAL: gerak"; GAGAL=1; }
echo "== cpanel_deploy"; python3 tools/tests/cpanel_deploy_test.py || { echo "GAGAL: cpanel_deploy"; GAGAL=1; }
echo "== api_php"; python3 tools/api_php.py --semak || { echo "GAGAL: api_php"; GAGAL=1; }
echo "== php_sistem"; python3 tools/tests/php_sistem_test.py > "$T/php.txt" 2>&1; cat "$T/php.txt" | cut -c1-200 | tail -15
grep -qE "GAGAL|Traceback" "$T/php.txt" && { echo "GAGAL: php_sistem"; GAGAL=1; }
IFS='
'; for s in $SUITE; do
  n=${s%% *}; a=${s#"$n"}; echo "== $n"; IFS=" "
  python3 tools/tests/$n.py $a > "$T/out.txt" 2>&1; tail -4 "$T/out.txt" | cut -c1-200
  grep -qE "Traceback|EXC |^BAD [1-9]|pageerror| ov [1-9]|overflow [1-9]| bad \[\(| GAGAL " "$T/out.txt" && { echo "GAGAL: $n"; GAGAL=1; }
done
kill "$(cat "$T/pid")" 2>/dev/null
[ $GAGAL = 0 ] && echo "SEMUA UJIAN LULUS" || echo "ADA UJIAN GAGAL (lihat di atas)"
exit $GAGAL
