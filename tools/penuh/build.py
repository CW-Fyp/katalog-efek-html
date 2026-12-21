import sys,re
import os
D=os.path.dirname(os.path.abspath(__file__));CSS=open(D+'/fw.css').read()+open(D+'/kit.css').read();FW=open(D+'/fw.js').read();KIT=open(D+'/kit.js').read()
SITES={ # fail:(tajuk, c, cd, cs, a, as, bg)
'sekolah':('SK Taman Harmoni — Portal Sekolah Penuh','#1d4ed8','#1e3a8a','#e0e9ff','#f59e0b','#fff4dc','#f5f7fc'),
'bengkel':('AutoPro — Bengkel Kereta Penuh + Jejak Servis','#dc2626','#991b1b','#fee2e2','#0f172a','#e2e8f0','#f7f5f4'),
'salun':('Ayu Salun — Tempahan Salun Penuh + Mata Ganjaran','#be185d','#831843','#fce7f3','#a16207','#fef3c7','#fdf7f9'),
'gim':('FitZone — Gim & Kelas Penuh','#16a34a','#14532d','#dcfce7','#ea580c','#ffedd5','#f4f8f4'),
'tuisyen':('Cemerlang Tuisyen — Pusat Tuisyen Penuh','#7c3aed','#4c1d95','#ede9fe','#0891b2','#cffafe','#f7f5fc'),
'rempuh':('Rempuh Siaga — Pengesan Kemalangan & Amaran Kecemasan','#dc2626','#7f1d1d','#fee2e2','#f59e0b','#fef3c7','#fbf6f5'),
'pintas':('Pintas — Pengesan Panggilan Penipu','#0f766e','#134e4a','#ccfbf1','#e11d48','#ffe4e6','#f3f8f7'),
'siaga':('Siaga Komuniti — Amaran & Tindak Balas Bencana','#0369a1','#0c4a6e','#e0f2fe','#ea580c','#ffedd5','#f3f8fb'),
'teduh':('Teduh — Keselamatan Warga Emas','#b45309','#78350f','#fef3c7','#0d9488','#ccfbf1','#fbf7f1'),
'prognosys':('Prognosys — Penyelenggaraan Ramalan','#475569','#0f172a','#e2e8f0','#f97316','#ffedd5','#f4f6f8'),
'tuai':('Tuai — Ramalan Hasil Tani Pintar','#15803d','#14532d','#dcfce7','#ca8a04','#fef9c3','#f4f8f3'),
'tadika':('Tadika Cerdas — Dashboard Perkembangan Kanak-kanak','#db2777','#831843','#fce7f3','#2563eb','#dbeafe','#fdf6f9'),
'gridguard':('GridGuardian — Anomali Grid Kuasa','#ca8a04','#713f12','#fef9c3','#1d4ed8','#dbeafe','#faf8f1'),
'risiko':('Risiko Siber — Penilaian untuk PKS','#1e40af','#172554','#dbeafe','#dc2626','#fee2e2','#f4f6fb'),
'rasapulse':('RasaPulse — Sentimen Pelancongan Makanan','#ea580c','#7c2d12','#ffedd5','#7c3aed','#ede9fe','#fcf7f3'),
'hafizmate':('HafizMate — Teman Hafazan (Ulang Kaji Berjarak)','#047857','#064e3b','#d1fae5','#b45309','#fef3c7','#f3f8f5'),
'lexilearn':('LexiLearn — Belajar Inggeris Mesra Disleksia','#7c3aed','#4c1d95','#ede9fe','#f59e0b','#fef3c7','#fdfaf0'),
'usahawan':('Usahawan LMS — Pembelajaran Keusahawanan','#4338ca','#1e1b4b','#e0e7ff','#f97316','#ffedd5','#f5f5fc'),
'sijilchain':('SijilChain — Pengesahan Sijil Rantaian Blok','#0f172a','#020617','#e2e8f0','#10b981','#d1fae5','#f4f5f7'),
'jobmate':('JobMate — Panduan Kerjaya RIASEC','#0891b2','#164e63','#cffafe','#e11d48','#ffe4e6','#f2f8fa'),
'danakampus':('DanaKampus — Dana Ramai Projek Pelajar','#9333ea','#581c87','#f3e8ff','#16a34a','#dcfce7','#f8f4fc'),
'tender':('TenderPintar — e-Perolehan Tender','#334155','#0f172a','#e2e8f0','#0ea5e9','#e0f2fe','#f4f6f8'),
'smarttailor':('SmartTailor — Padanan Kerja Jahitan','#be123c','#881337','#ffe4e6','#a16207','#fef3c7','#fcf5f6'),
'gigmoney':('Gig Money — Rancang Masa & Ramal Pendapatan','#059669','#064e3b','#d1fae5','#7c3aed','#ede9fe','#f2f9f6'),
'dokuauto':('DokuAuto — Pemprosesan Dokumen Automatik','#2563eb','#1e3a8a','#dbeafe','#0d9488','#ccfbf1','#f3f6fc'),
'hadirpintar':('HadirPintar — Kehadiran, Cuti & Gaji','#0d9488','#134e4a','#ccfbf1','#f59e0b','#fef3c7','#f2faf9'),
'klinikq':('KlinikQ — Tempahan & Giliran Klinik','#2563eb','#1e3a8a','#dbeafe','#10b981','#d1fae5','#f3f7fd'),
'stokku':('StokKu — Inventori, Pembelian & Stok','#ea580c','#7c2d12','#ffedd5','#0ea5e9','#e0f2fe','#fdf6f1'),
'invoisku':('Invoisku — Invois, Bayaran & Untung Rugi','#7c3aed','#4c1d95','#ede9fe','#16a34a','#dcfce7','#f7f4fd'),
'mejabantuan':('MejaBantuan — Tiket Sokongan & SLA','#e11d48','#881337','#ffe4e6','#0284c7','#e0f2fe','#fdf3f5'),
'posku':('PosKu — Kaunter Jualan (POS)','#16a34a','#14532d','#dcfce7','#f59e0b','#fef3c7','#f4fbf6'),
'bilikku':('BilikKu — Tempahan Bilik Mesyuarat','#0891b2','#164e63','#cffafe','#7c3aed','#ede9fe','#f2fbfd'),
'asetku':('AsetKu — Pengurusan Aset','#475569','#1e293b','#e2e8f0','#0ea5e9','#e0f2fe','#f6f8fa'),
'pelawat':('PintuMasuk — Pengurusan Pelawat','#b45309','#78350f','#fef3c7','#0f766e','#ccfbf1','#fdf8f0'),
'kelabku':('KelabKu — Keahlian & Yuran','#9333ea','#581c87','#f3e8ff','#e11d48','#ffe4e6','#faf5fe'),
'tiketacara':('TiketAcara — Jual & Imbas Tiket','#7c3aed','#4c1d95','#ede9fe','#f59e0b','#fef3c7','#f8f5ff'),
'kuizku':('KuizKu — Kursus, Kuiz & Sijil','#0891b2','#164e63','#cffafe','#f59e0b','#fef3c7','#f0fbfd'),
'makmalstok':('MakmalStok — Stok Bahan Makmal & FEFO','#16a34a','#14532d','#dcfce7','#dc2626','#fee2e2','#f2fbf5'),
'armadaku':('ArmadaKu — Armada, Tugasan & Servis','#475569','#1e293b','#e2e8f0','#f97316','#ffedd5','#f5f7fa'),
'crmringkas':('CRMRingkas — Saluran Jualan & Susulan','#be123c','#881337','#ffe4e6','#2563eb','#dbeafe','#fff5f6'),
'projekflow':('ProjekFlow — Projek, Kanban & Gantt','#2563eb','#1e3a8a','#dbeafe','#dc2626','#fee2e2','#f4f7fd'),
'rumahsewa':('RumahSewa — Pengurusan Rumah Sewa','#0f766e','#134e4a','#ccfbf1','#d97706','#fef3c7','#f2fbf9'),
'kurierku':('KurierKu — Kurier & Jejak Bungkusan','#ea580c','#7c2d12','#ffedd5','#2563eb','#dbeafe','#fff8f2'),
'rotaku':('RotaKu — Jadual Syif Staf','#4f46e5','#312e81','#e0e7ff','#16a34a','#dcfce7','#f5f5fe'),
'soalselidik':('SoalSelidik — Pembina Kaji Selidik','#db2777','#831843','#fce7f3','#0ea5e9','#e0f2fe','#fdf4f8'),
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
{KIT if 'K.site(' in s else ''}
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
