#!/usr/bin/env python3
"""Tema laman: satu tempat untuk warna cerah + gelap.

Cara ia berfungsi: CSS halaman (bukan demo/templat) menulis warna sebagai token var(--k<HEX>-<t|b|g|s>), di mana HEX ialah warna
ASAL dan huruf ialah peranannya: t=teks, b=latar, g=garis, s=tetap (tidak bertukar dalam mod gelap). Skrip ini mengira nilai
cerah dan gelap setiap token yang digunakan dan menulis css/tema-token.css.

  python3 tools/tema.py          jana semula css/tema-token.css (selepas tukar HIJAU/KUNING atau tambah token)
  python3 tools/tema.py --tukar  tukar juga #hex baharu dalam CSS halaman kepada token
"""
import glob, math, os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
HIJAU, KUNING = 151, 88          # rona OKLCH jenama: hijau hutan, kuning mangga
CSS = ['main', 'site', 'belajar-core', 'belajar-anim', 'belajar-pages', 'belajar', 'belajar-motion', 'belajar-iot', 'belajar-sql', 'direktori', 'laman-bagus', 'makmal', 'ref', 'tip-ux', 'pustaka', 'design']
CONTOH = re.compile(r'^\s*(\.s-|\.pv |\.pb(?![\w-])|\.pc(?![\w-])(?!.*(st|h4|small| p)$)|\.bx\b|\.wf(?![\w-])|\.lo \.wf|\.pal \.sw|\.swat)')   # pemilih rupa contoh: jangan ditukar
TAK_ATRIBUT = {'efek', 'reka-bentuk', 'fungsi-css', 'rujukan-css', 'banding', 'idea-ralat', 'fungsi-html', 'index', 'makmal-warna'}
def rgb(h):
    h = h.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) in (3, 4) else h
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], (h[6:8] if len(h) == 8 else '')
lin = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
gam = lambda c: 12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
def ke_lch(h):
    (r, g, b), _ = rgb(h); r, g, b = map(lin, (r, g, b))
    l, m, s = (x ** (1 / 3) for x in (.4122214708 * r + .5363325363 * g + .0514459929 * b, .2119034982 * r + .6806995451 * g + .1073969566 * b, .0883024619 * r + .2817188376 * g + .6299787005 * b))
    L, A, B = .2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360
def ke_hex(L, C, H):
    while True:
        a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
        l, m, s = (L + .3963377774 * a + .2158037573 * b) ** 3, (L - .1055613458 * a - .0638541728 * b) ** 3, (L - .0894841775 * a - 1.291485548 * b) ** 3
        c = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s)
        if C < .002 or all(-.002 <= x <= 1.002 for x in c): break
        C -= .004
    return '#' + ''.join(f'{round(max(0, min(1, gam(max(0, x)))) * 255):02x}' for x in c)
TEPAT = {'0f766e': '#14532d', 'f6f4f1': '#f3f8ee', 'f97316': '#ffd257', '1c1b1f': '#12301d', '0b2e2b': '#0f2a19', '0f1f1d': '#0f2a19', 'e7e2db': '#d3e0ce', 'cfe7e4': '#cddfc8'}   # warna jenama
PULAU = '.pulau,.demo,.wc-prev,.mock,.lbd,.tile .stg,.stage,.arena,.pv,.fx-mix,.kview,.dbar .stg,.bx0,.lo .wf,.tkp,.rdm,.cmp .res'                   # kotak demo: kekal cerah
def cerah(h, p):
    if h.lstrip('#') in TEPAT and not (p == 't' and h.endswith('f97316')): return ke_lch(TEPAT[h.lstrip('#')])
    L, C, H = ke_lch(h)
    if L > .995: return L, 0, HIJAU
    if 150 <= H <= 325 and L > .88 and C > .008: return (.9 if p == 'g' else .925 if L < .95 else .945), .034, 138
    if C < .035: return (L - .02 if .26 < L < .5 else L), (.03 if L < .6 else .013), 140          # kelabu -> kelabu kehijauan
    if 25 <= H <= 75 and C > .1 and L > .5: return (.89, .143, KUNING) if p != 't' else (.47, .1, 80)   # oren -> mangga
    if 25 <= H <= 75 and L <= .5: return .45, .095, 78
    if 160 <= H <= 325: return ((L - .115 if L < .6 else L - .06 if L < .8 else L), min(C, .09 if L < .6 else .045), HIJAU if L < .8 else 138)   # teal, biru, ungu -> hijau
    if p == 't' and 110 < H < 160 and .5 < L < .72: return .5, C, H                         # hijau status: cukup gelap atas putih
    return L, C, H                                                                          # merah/kuning/hijau status kekal
def gelap(c, p):
    L, C, H = c
    if p == 't': return (.965 - .32 * L, min(C, .1), H) if L < .66 else c
    if p == 'g': return (.4, min(C, .045), H) if L > .7 and C < .1 else (max(L, .62), C, H)
    if L > .8 and C >= .1: return c                                                          # kuning jenama kekal
    if L > .995: return .272, .026, HIJAU
    if L > .965: return .205, .022, HIJAU
    if L > .75: return .335, min(max(C, .025), .06), H
    if L < .33: return .16, .02, HIJAU
    return L + .03, C, H
def nilai(h, p):
    al = rgb(h)[1]; c = cerah(h, p)
    if p == 's': return ke_hex(*c) + al, ke_hex(*c) + al
    return ke_hex(*c) + al, ke_hex(*gelap(c, p)) + al
# ---- tukar #hex -> token
HEX = re.compile(r'#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b')
def peranan(prop):
    prop = prop.strip().lower()
    if prop in ('color', 'fill', '-webkit-text-fill-color', 'caret-color', 'text-decoration-color'): return 't'
    if prop.startswith('background'): return 'b'
    if prop.startswith(('border', 'outline', 'stroke', 'accent-color', 'column-rule')): return 'g'
    return None                                                                              # bayang dan lain-lain kekal
JS = ['kit-cikgu', 'laluan-pengajian-kerjaya', 'bina-produk-ai', 'belajar-dart', 'belajar-erd', 'belajar-ujian-uat', 'belajar-sql', 'belajar-core', 'belajar-iot', 'belajar', 'latihan', 'makmal-kod', 'pakej-industri', 'tech', 'main']   # HTML yang dijana skrip
def isytihar(blok):
    D = re.split(r';(?![^(]*\))', blok)
    kuning = any(peranan(d.split(':', 1)[0]) == 'b' and any(cerah(x, 'b')[0] > .85 and cerah(x, 'b')[1] >= .1 for x in HEX.findall(d)) for d in D if ':' in d)
    for i, d in enumerate(D):
        if ':' not in d or 'url(' in d: continue
        k, v = d.split(':', 1); p = peranan(k)
        if not p: continue
        if p == 't' and kuning: v = HEX.sub('var(--k1c1b1f-s)', v)                            # teks atas kuning sentiasa gelap
        D[i] = k + ':' + HEX.sub(lambda m: f'var(--k{m[0][1:].lower()}-{p})', v)
    return ';'.join(D)
def tukar_css(s):
    def f(m):
        return m[0] if CONTOH.match(m[1].split('\n')[-1]) or '@property' in m[1] else m[1] + '{' + isytihar(m[2]) + '}'
    return re.sub(r'([^{}]*)\{([^{}]*)\}', f, s)
def tukar_js(s): return re.sub(r'(style=")([^"\n]*#[^"\n]*)(")', lambda m: m[1] + isytihar(m[2]) + m[3], s)
def tukar_html(s, nama):
    s = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m[1] + tukar_css(m[2]) + m[3], s, flags=re.S)
    if nama in TAK_ATRIBUT: return s
    bah = re.split(r'(<pre.*?</pre>|<script.*?</script>|<style.*?</style>|<code.*?</code>)', s, flags=re.S)
    for i in range(0, len(bah), 2): bah[i] = re.sub(r'(<(?!iframe)[a-zA-Z][^<>]*?\sstyle=")([^"]*)(")', lambda m: m[1] + isytihar(m[2]) + m[3], bah[i])
    for i in range(1, len(bah), 2):
        if bah[i].startswith('<script'): bah[i] = tukar_js(bah[i])
    return ''.join(bah)
if __name__ == '__main__':
    F = [f'css/{c}.css' for c in CSS]; H = [f for f in sorted(glob.glob('*.html')) if f != 'index.html']
    if '--tukar' in sys.argv:
        for f in F: s = open(f, encoding='utf8').read(); open(f, 'w', encoding='utf8').write(tukar_css(s))
        for f in H: s = open(f, encoding='utf8').read(); open(f, 'w', encoding='utf8').write(tukar_html(s, f[:-5]))
        for f in JS: f = f'js/{f}.js'; s = open(f, encoding='utf8').read(); open(f, 'w', encoding='utf8').write(tukar_js(s))
    T = sorted({m for f in glob.glob('css/*.css') + H + glob.glob('js/*.js') for m in re.findall(r'--k([0-9a-f]{3,8})-([tbgs])\b', open(f, encoding='utf8').read())})
    c = ''.join(f'--k{h}-{p}:{nilai(h, p)[0]};' for h, p in T); g = ''.join(f'--k{h}-{p}:{nilai(h, p)[1]};' for h, p in T if nilai(h, p)[0] != nilai(h, p)[1])
    open('css/tema-token.css', 'w').write('/* DIJANA oleh tools/tema.py. Jangan edit terus. Senarai :is() = kotak demo yang kekal cerah dalam mod gelap (PULAU). */\n:root,html.gelap :is(' + PULAU + '){' + c + '}\nhtml.gelap{' + g + '}\n')
    print(len(T), 'token,', os.path.getsize('css/tema-token.css'), 'bait')
