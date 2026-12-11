#!/usr/bin/env bash
# Uji projek tanpa MySQL: guna SQLite + pelayan terbina dalam PHP.  Guna:  bash ujian-setempat.sh
set -e
cd "$(dirname "$0")"
T=$(mktemp -d); cp -r web/* "$T"/; cp web/.htaccess "$T"/ 2>/dev/null || true
sqlite3 "$T/iot.sqlite" < sql/schema-sqlite.sql 2>/dev/null || php -r '$p=new PDO("sqlite:'"$T"'/iot.sqlite");$p->exec(file_get_contents("sql/schema-sqlite.sql"));'
cat > "$T/config.php" <<PHP
<?php
define('DB_DSN','sqlite:$T/iot.sqlite'); define('API_KEY','kunci-ujian'); define('HAD_AMARAN',8.0);
define('LEWAT_MINIT',10); define('MIN_SELANG_SAAT',0); define('ZON_MASA','Asia/Kuala_Lumpur');
PHP
php -S 127.0.0.1:8899 -t "$T" >/dev/null 2>&1 & PID=$!
trap 'kill $PID 2>/dev/null; rm -rf "$T"' EXIT
sleep 1
H='Content-Type: application/json'
echo "1) tanpa kunci (jangka 401):";  curl -s -o /dev/null -w "%{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -d '{"device":"peti-01","suhu":4.5}'
echo "2) bacaan sah (jangka 200):";   curl -s -w " %{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -H 'X-API-Key: kunci-ujian' -d '{"device":"peti-01","suhu":4.5}'
echo "3) melebihi had (amaran true):"; curl -s -w " %{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -H 'X-API-Key: kunci-ujian' -d '{"device":"peti-01","suhu":11.2}'
echo "4) suhu mustahil (jangka 422):"; curl -s -o /dev/null -w "%{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -H 'X-API-Key: kunci-ujian' -d '{"device":"peti-01","suhu":999}'
echo "5) device berbahaya (jangka 422):"; curl -s -o /dev/null -w "%{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -H 'X-API-Key: kunci-ujian' -d '{"device":"a;DROP TABLE","suhu":4}'
echo "6) JSON rosak (jangka 400):";   curl -s -o /dev/null -w "%{http_code}\n" -X POST 127.0.0.1:8899/baca.php -H "$H" -H 'X-API-Key: kunci-ujian' -d '{rosak'
echo "7) GET (jangka 405):";          curl -s -o /dev/null -w "%{http_code}\n" 127.0.0.1:8899/baca.php
echo "8) data.php:";                  curl -s "127.0.0.1:8899/data.php?device=peti-01&jam=24" | head -c 300; echo
