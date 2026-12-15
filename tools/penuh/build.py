import sys,re
import os
D=os.path.dirname(os.path.abspath(__file__));CSS=open(D+'/fw.css').read();FW=open(D+'/fw.js').read()
SITES={ # fail:(tajuk, c, cd, cs, a, as, bg)
'sekolah':('SK Taman Harmoni — Portal Sekolah Penuh','#1d4ed8','#1e3a8a','#e0e9ff','#f59e0b','#fff4dc','#f5f7fc'),
'bengkel':('AutoPro — Bengkel Kereta Penuh + Jejak Servis','#dc2626','#991b1b','#fee2e2','#0f172a','#e2e8f0','#f7f5f4'),
'salun':('Ayu Salun — Tempahan Salun Penuh + Mata Ganjaran','#be185d','#831843','#fce7f3','#a16207','#fef3c7','#fdf7f9'),
'gim':('FitZone — Gim & Kelas Penuh','#16a34a','#14532d','#dcfce7','#ea580c','#ffedd5','#f4f8f4'),
'tuisyen':('Cemerlang Tuisyen — Pusat Tuisyen Penuh','#7c3aed','#4c1d95','#ede9fe','#0891b2','#cffafe','#f7f5fc'),
}
for k,(t,c,cd,cs,a,as_,bg) in SITES.items():
    try:s=open(f'{D}/site-{k}.js').read()
    except FileNotFoundError: continue
    h=f'''<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t}</title>
<style>
{CSS}
:root{{--c:{c};--cd:{cd};--cs:{cs};--a:{a};--as:{as_};--bg:{bg}}}
</style>
</head>
<body>
<noscript>Templat ini memerlukan JavaScript.</noscript>
<div id="root"></div>
<script>
{s}
</script>
<script>
{FW}
</script>
<script>APP.init&&APP.init();</script>
</body>
</html>
'''
    open(f'{D}/../../templates/penuh-{k}.html','w').write(h);print(k,len(h))
