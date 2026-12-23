#!/usr/bin/env python3
"""Jana salinan English semua templat: templates/X.html -> templates-en/X.html
Templat asal (BM) tidak disentuh. Guna: python3 tools/en_templat.py [nama ...]   |   --semak : pastikan salinan terkini   |   --baki : senarai teks yang belum ada terjemahan
Kamus: tools/en_templat.json ("kamus": BM -> EN, "#" = nombor; "dinamik": teks yang dibina JS bagi setiap templat) + kamus js/i18n.js.
Teks dalam HTML ditukar terus. Teks yang dibina JS ditukar semasa dipapar oleh skrip kecil #tpl-en, jadi logik asal kekal sama."""
import glob, html, json, os, re, subprocess, sys
from html.parser import HTMLParser
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = json.load(open(R + '/tools/en_templat.json', encoding='utf-8'))
D0 = json.loads(subprocess.run(['node', '-e', "const s=require('fs').readFileSync(process.argv[1],'utf8');const a=s.indexOf('const D = {')+10;const b=s.indexOf('\\n  };',a);console.log(JSON.stringify(eval('('+s.slice(a,b)+'\\n})')))", R + '/js/i18n.js'], capture_output=True, text=True, check=True).stdout)
K = {k.lower(): v for k, v in D0.items() if '{' not in k}
K.update({k.lower(): v for k, v in J['kamus'].items()})
TEPAT = {**D0, **J['kamus']}
NO = re.compile(r'\d+(?:[.,]\d+)*')
TEPI2 = [re.compile(p, re.S) for p in (r'^()(.*?[^\W\d_][)"”.!?%…]*)([^\w"”)>.!?%…]*[\W\d_]+)$', r'^([\W\d_]+)([^\W\d_].*)()$', r'^([\W\d_]+)([^\W\d_].*?[^\W\d_][)"”.!?%…]*)([^\w"”)>.!?%…]*[\W\d_]+)$')]
TEPI = re.compile(r'^([^\w"“(<#.]*)(.*?)([^\w"”)>.!?%…]*)$', re.S)
CORAK = [(re.compile(p), g) for p, g in [
    (r'^JS seksyen (.*) \((\d+) baris\)$', 'JS for section {} ({} lines)'), (r'^HTML \+ CSS (.*) disalin$', 'HTML + CSS {} copied'), (r'^([\w#.-]+) disalin$', '{} copied'),
    (r'^Buka (GK-.*)$', 'Open {}'), (r'^Padam (.+)$', 'Delete {}'), (r'^Tambah (.+)$', 'Add {}'), (r'^Buka (.+)$', 'Open {}'), (r'^Luluskan (.+)$', 'Approve {}'), (r'^Edit (.+)$', 'Edit {}'), (r'^Kurang (.+)$', 'Less {}'), (r'^Tutup (.+)$', 'Close {}')]]
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
memo = {}; SEMAK = '--semak' in sys.argv; LAPUK = []; KEKAL = set(); KHAS = {}

def huruf(s, o):
    """ikut huruf besar/kecil teks asal"""
    a = re.sub(r'[^A-Za-z]', '', s)
    if len(a) > 2 and a.isupper(): return o.upper()
    if len(re.sub(r'[^A-Za-z]', '', o)) > 2 and o.isupper() and not a.isupper() and re.sub(r'[^A-Z]', '', o) not in a.upper(): o = o.title() if sum(w[:1].isupper() for w in s.split()) > 1 else o.capitalize()
    if s[:1].isupper() and o[:1].islower() and o[:4] != 'e.g.': return o[0].upper() + o[1:]
    if s[:1].islower() and re.match(r'[A-Z][a-z]', o) and not re.match(r'(I|Malay|English|Raya|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b', o): return o[0].lower() + o[1:]
    return o

def cari(s):
    if s in KHAS: return KHAS[s]
    o = cari0(s); return o and TUNGGAL.sub(lambda m: m[1] + m[2], o)   # "1 minutes" -> "1 minute"

TUNGGAL = re.compile(r'(?<![\d.,/–-])(1 (?:working |business )?)(minute|hour|day|week|month|year|item|person|night|guest|order|ticket|unit)s\b')
def cari0(s):
    if s in TEPAT: return TEPAT[s]
    n = NO.findall(s); k = NO.sub('#', s)
    o = TEPAT.get(k)
    if o is None:
        o = K.get(k.lower())
        if o is not None: o = huruf(s, o)
    if o is None: return None
    if '#' in o and n: i = iter(n); o = re.sub('#', lambda m: next(i, '#'), o)
    return o

def T(s, d=0):
    """terjemahan, atau None"""
    if s in memo: return memo[s]
    if d > 4 or s in KEKAL or not re.search('[A-Za-z]{2}', s) or re.match(r'[#.][a-z]\S*$|[A-Z]{2,}-\d\S*$|[A-Z]{4,}\d+$', s): return None   # #laluan, .kelas dan kod AHLI-101 kekal
    o = cari(s)
    if o is None:
        m = TEPI.match(s)
        if m and m[2] != s and m[2]:
            x = T(m[2], d + 1)
            if x is not None: o = m[1] + x + m[3]
    if o is None:
        for r in TEPI2:
            m = r.match(s)
            if m:
                x = cari(m[2])
                if x is not None: o = m[1] + x + m[3]; break
    if o is None and re.search(r'[.!?] [^\sa-z]', s):
        a = re.split(r'(?<=[.!?]) (?=[^\sa-z])', s)
        if len(a) > 1:
            q = [T(x, d + 1) for x in a]
            if any(x is not None for x in q): o = ' '.join(y if x is None else x for x, y in zip(q, a))
    if o is None:
        for p in (' — ', ' · ', ' • ', ' | ', ' → ', ' ✦ ', ' ⚡ ', ' / '):
            if p in s:
                a = s.split(p); q = [T(x, d + 1) for x in a]
                if any(x is not None for x in q): o = p.join(y if x is None else x for x, y in zip(q, a)); break
    if o is None and ': ' in s:
        a = s.split(': ', 1); q = [T(x, d + 1) for x in a]
        if any(x is not None for x in q): o = ': '.join(y if x is None else x for x, y in zip(q, a))
    if o is None:
        for r, g in CORAK:
            m = r.match(s)
            if m: o = g.format(*[T(x, d + 1) or x for x in m.groups()]); break
    if d == 0: memo[s] = o
    return o

def ganti(teks):
    """teks mentah dalam HTML -> English, ruang tepi kekal"""
    a = norm(html.unescape(teks)); x = a and T(a)
    if not x or x == a: return teks
    x = html.escape(x, quote=False); m = re.match(r'^(\s*).*?(\s*)$', teks, re.S)
    return m[1] + x + m[2]

ATR = re.compile(r'(\s(?:placeholder|aria-label|title|alt|data-label|data-th)=)("([^"]*)"|\'([^\']*)\')')
def atribut(tag):
    def f(m):
        v = m[3] if m[3] is not None else m[4]; q = m[2][0]; a = norm(html.unescape(v)); x = a and T(a)
        return m[0] if not x or x == a else m[1] + q + html.escape(x, quote=True) + q
    t = ATR.sub(f, tag)
    if re.match(r'<input\b', t, re.I) and re.search(r'type=["\']?(submit|button|reset)', t): t = re.sub(r'(\svalue=)"([^"]*)"', lambda m: m[1] + '"' + html.escape(T(norm(html.unescape(m[2]))) or html.unescape(m[2])) + '"', t)
    if re.match(r'<meta\b', t, re.I) and re.search(r'(name|property)="(description|og:title|og:description|twitter:title|twitter:description)"', t): t = re.sub(r'(\scontent=)"([^"]*)"', lambda m: m[1] + '"' + html.escape(T(norm(html.unescape(m[2]))) or html.unescape(m[2])) + '"', t)
    return t

SKRIP = r"""<script id="tpl-en">/* English copy: text built by the script below is shown in English. App logic and saved data stay as they are. */
(function(){var D=__D__,B=new Map(),L=new WeakMap(),O=new WeakMap(),F=Object.keys(D).filter(function(k){return k.length>__F__&&k.indexOf('#')<0__G__}).sort(function(a,b){return b.length-a.length}),A=['placeholder','aria-label','title','alt'],N=/\d+(?:[.,]\d+)*/g,E=[/^()([\s\S]*?\p{L}[)"”.!?%…]*)([^\p{L}\p{N}"”)>.!?%…]*[^\p{L}]+)$/u,/^([^\p{L}]+)(\p{L}[\s\S]*)()$/u,/^([^\p{L}]+)(\p{L}[\s\S]*?\p{L}[)"”.!?%…]*)([^\p{L}\p{N}"”)>.!?%…]*[^\p{L}]+)$/u],M=new Set(Object.keys(D)),H=Object.prototype.hasOwnProperty;
var X=__X__.map(function(x){return[new RegExp('^'+x[0].replace(/[.*+?^$()|[\]\\\/]/g,'\\$&').replace(/\{\}/g,'(.*?)')+'$'),x[1]]});
function K(s,d){var i,m,n;if(s.length<300)for(i=0;i<X.length;i++)if(m=s.match(X[i][0]))return n=1,X[i][1].replace(/\{(=?)(\d?)\}/g,function(_,e,k){var g=m[k?+k+1:n++];return e&&t(g,(d||0)+1)||g}).replace(/(^|[^\d.,\/–-])1 (minute|hour|day|month|person|night|guest|ticket|review|homestay|room)s\b/g,'$1ONE $2').replace(/ONE /g,'1 ')}
function c(s){if(H.call(D,s))return D[s];var n=s.match(N);if(n){var o=D[s.replace(N,'#')],i=0;if(o!==undefined)return o.replace(/#/g,function(){return n[i++]||'#'}).replace(/(^|[^\d.,\/–-])1 (minute|hour|day|week|month|year|item|person|night|guest|order|ticket|unit)s\b/g,function(_,a,b){return a+'1 '+b})}}
function t(s,d){if(!/[a-z]{2}/i.test(s)||/^([#.][a-z]\S*|[A-Z]{2,}-\d\S*|[A-Z]{4,}\d+)$/.test(s))return;if(!d&&B.has(s))return B.get(s);var o=c(s),m,i;if(o===undefined&&X.length&&(d||0)<4)o=K(s,d);
 if(o===undefined&&(m=s.match(/^([^\p{L}\p{N}"“(<#.]*)([\s\S]*?)([^\p{L}\p{N}"”)>.!?%…]*)$/u))&&m[2]&&m[2]!==s&&(d||0)<4){i=t(m[2],(d||0)+1);if(i!==undefined)o=m[1]+i+m[3]}
 if(o===undefined)E.some(function(r){var m=s.match(r),x=m&&c(m[2]);if(x!==undefined&&x!==null){o=m[1]+x+m[3];return true}});
 if(o===undefined&&(d||0)<4&&/[.!?] [^\sa-z]/.test(s)){var a=s.split(/(?<=[.!?]) (?=[^\sa-z])/),q=a.map(function(x){return a.length>1?t(x,(d||0)+1):undefined});if(q.some(function(x){return x!==undefined}))o=q.map(function(x,k){return x===undefined?a[k]:x}).join(' ')}
 if(o===undefined&&(d||0)<4)[' — ',' · ',' • ',' | ',' → '].some(function(p){if(s.indexOf(p)<0)return;var a=s.split(p),q=a.map(function(x){return t(x,(d||0)+1)});if(q.some(function(x){return x!==undefined})){o=q.map(function(x,k){return x===undefined?a[k]:x}).join(p);return true}});
 if(o===undefined&&(d||0)<4)[': '].some(function(p){if(s.indexOf(p)<0)return;var a=s.split(p),q=a.map(function(x){return t(x,(d||0)+1)});if(q.some(function(x){return x!==undefined})){o=q.map(function(x,k){return x===undefined?a[k]:x}).join(p);return true}});
 if(o===undefined&&(d||0)<4){var g=(d||0)+1,z=/^[\p{L}\p{N}]/u;F.some(function(k){var r;if(k.length>=s.length)return;
  if(s.slice(0,k.length)===k&&!z.test(s.charAt(k.length))){r=s.slice(k.length);o=D[k]+(t(r,g)||r);return true}
  if(s.slice(-k.length)===k&&!/[\p{L}\p{N}]$/u.test(s.slice(0,-k.length))){r=s.slice(0,-k.length);o=(t(r,g)||r)+D[k];return true}})}
 if(!d){if(B.size>4000)B.clear();B.set(s,o)}return o}
function T(s){s=String(s);var a=s.replace(/\s+/g,' ').trim(),x=a&&t(a);return x===undefined||!x?s:s.match(/^\s*/)[0]+x+s.match(/\s*$/)[0]}
function n(x){var p=x.parentNode;if(!p||L.get(x)===x.nodeValue||/^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(p.nodeName)||p.closest('[translate=no]')||p.nodeName==='PRE'&&/[{}<>=]/.test(x.nodeValue)||(p.isContentEditable&&p.closest('[contenteditable]').contains(document.activeElement)))return;var v=x.nodeValue,o=T(v);if(o!==v){if(p.nodeName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.text);L.set(x,o);O.set(x,v);x.nodeValue=o}}
function G(s){return String(s).split('\n').map(function(l){return /[{}<>;]|=>/.test(l)?l:T(l)}).join('\n')}
function W(u){return typeof u==='string'&&/wa\.me|whatsapp/.test(u)?u.replace(/([?&]text=)([^&#]*)/,function(m,a,b){try{return a+encodeURIComponent(G(decodeURIComponent(b.replace(/\+/g,' '))))}catch(_){return m}}):u}
function e(x){if(x.nodeName==='A'){var h=x.getAttribute('href'),j=h&&W(h);if(j&&j!==h&&L.get(x)!==h){L.set(x,j);x.setAttribute('href',j)}}for(var i=0;i<4;i++){var v=x.getAttribute(A[i]);if(v){var o=T(v);if(o!==v)x.setAttribute(A[i],o)}}}
function w(r){if(r.nodeType===3)return n(r);if(r.nodeType!==1)return;e(r);var k=document.createTreeWalker(r,5),x;while(x=k.nextNode())x.nodeType===3?n(x):e(x)}
new MutationObserver(function(m){m.forEach(function(r){r.type==='childList'?r.addedNodes.forEach(w):r.type==='attributes'?e(r.target):n(r.target)})}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:A.concat('href')});
/* __bm(el): teks asal, untuk logik yang membaca teks butang */
window.__bm=function(b){var k=document.createTreeWalker(b,4),x,r='',a,q;while(x=k.nextNode())r+=L.get(x)===x.nodeValue?O.get(x):x.nodeValue;a=r.trim();if(M.has(a))return r;for(q in D)if(D[q]===a)return q;return r};
['alert','confirm','prompt'].forEach(function(k){var f=window[k];window[k]=function(a,b){return f.call(window,a===undefined?'':T(a),b)}});
/* teks yang disalin, dimuat turun atau dihantar ke WhatsApp */
try{var cb=navigator.clipboard,cw=cb&&cb.writeText.bind(cb);if(cw)cb.writeText=function(s){return cw(G(s))}}catch(_){}
var Bl=window.Blob;window.Blob=function(p,o){return new Bl(p&&o&&/^text\/(plain|markdown)/.test(o.type||'')?[].map.call(p,function(x){return typeof x==='string'?G(x):x}):p||[],o||{})};window.Blob.prototype=Bl.prototype;
var wo=window.open;window.open=function(u,a,b){return wo.call(window,W(u),a,b)};
var tv=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');Object.defineProperty(HTMLTextAreaElement.prototype,'value',{configurable:true,enumerable:true,get:tv.get,set:function(v){tv.set.call(this,this.readOnly?G(v):v)}});
/* carian: perkataan English yang ditaip turut memadan data asal BM. Hanya untuk teks yang baru ditaip pengguna. */
var ty='',al=[],SI=String.prototype.includes,SX=String.prototype.indexOf;
function AL(q){var o=[],r,k;if(q.length>1&&q.length<40&&/^[\w\s'-]+$/.test(q)){r=new RegExp('(^|[^a-z])'+q.replace(/[^\w\s]/g,'.'),'i');for(k in D)if(k.length>2&&SX.call(k,'#')<0&&k.length<80&&r.test(D[k]))o.push(k)}var b=new RegExp('(^|[^a-z])'+q.replace(/[^\w\s]/g,'.')+'s?($|[^a-z])','i'),u=o.filter(function(k){return b.test(D[k])});return(u.length?u:o).map(function(k){return k.toLowerCase()})}
window.__en=T;window.__ada=function(h,q){h=h.toLowerCase();return SI.call(h,q)||AL(q).some(function(k){return SI.call(h,k)})};
addEventListener('input',function(e){var v=e.target.value;if(typeof v!=='string'||e.target.type==='password')return;ty=v.trim().toLowerCase();al=AL(ty)},true);
String.prototype.includes=function(q,p){return SI.call(this,q,p)||!p&&al.length>0&&typeof q==='string'&&q.toLowerCase()===ty&&al.some(function(k){return SI.call(this.toLowerCase(),k)},this)};
String.prototype.indexOf=function(q,p){var i=SX.call(this,q,p),j;if(i<0&&!p&&al.length&&typeof q==='string'&&q.toLowerCase()===ty)for(var x=0;x<al.length;x++)if((j=SX.call(this.toLowerCase(),al[x]))>-1)return j;return i};
if(window.CanvasRenderingContext2D)['fillText','strokeText','measureText'].forEach(function(k){var P=CanvasRenderingContext2D.prototype,f=P[k];P[k]=function(){arguments[0]=T(arguments[0]);return f.apply(this,arguments)}})
})()</script>"""

def petikan(js):
    """ayat dalam skrip: '...', "...", `...` dan teks antara tag HTML"""
    S = set()
    for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`", js):
        a = next(x for x in m.groups() if x is not None)
        for b in re.split(r'<[^<>]*>|\$\{[^{}]*\}|\\n', a): S.add(norm(html.unescape(b.replace("\\'", "'").replace('\\"', '"'))))
    for b in re.findall(r'>([^<>{}`\'"$]{2,})<', js): S.add(norm(html.unescape(b)))
    for b in re.split(r"[`'\"<>{}]|\\n", js): S.add(norm(html.unescape(b)))
    return {x for x in S if re.search('[A-Za-z]{2}', x)}

TOK = re.compile(r'(<!--.*?-->|<(script|style|pre|code)\b[^>]*>.*?</\2\s*>|<[^>"\']*(?:"[^"]*"[^>"\']*|\'[^\']*\'[^>"\']*)*>)', re.S | re.I)
def kecil(ps):
    """kamus kecil {BM: EN} untuk teks yang diterjemah semasa dipapar"""
    C = {}
    for a in sorted({norm(html.unescape(a)) for a in ps}):
        for z in dict.fromkeys((a, TEPI.match(a)[2])):
            x = T(z)
            if x and x != z:
                nz = NO.findall(z)
                if nz and nz != ['1'] and NO.findall(x) == nz: z, x = NO.sub('#', z), NO.sub('#', x)
                C.setdefault(z, x)
    # buang yang sudah tercapai melalui versi tanpa ikon tepi
    return dict(sorted((k, v) for k, v in C.items() if not (TEPI.match(k)[2] != k and C.get(TEPI.match(k)[2], '\0') in v)))

def jana(f):
    n = os.path.basename(f)[:-5]; s = open(f, encoding='utf-8').read()
    KEKAL.clear(); KEKAL.update(J.get('kekal', {}).get(n, [])); KHAS.clear(); KHAS.update(J.get('khas', {}).get(n, {})); memo.clear(); G = []
    for a, b in J.get('frasa', {}).get(n, []):   # ayat bercampur tag: ditukar sekali gus supaya susunan perkataan betul
        r = re.compile(re.sub(r'(?:\\?\s)+', r'\\s+', re.escape(a)))
        if not r.search(s): print('frasa tak jumpa:', n, a[:70])
        G.append(b); s = r.sub('\x01%d\x01' % (len(G) - 1), s)
    for a, b in J.get('js', {}).get(n, []): s = s.replace(a, b)
    js = '\n'.join(re.findall(r'<script\b[^>]*>(.*?)</script>', s, re.S))
    out = []; statik = set(); i = 0; opt = ''
    def teks(x):
        a = norm(html.unescape(x)); statik.add(a); return ganti(x)
    for m in TOK.finditer(s):
        t = s[i:m.start()]; i = m.end()
        if t:
            y = teks(t)
            if opt and y != t: out[-1] = re.sub(r'>$', ' value="' + html.escape(norm(html.unescape(t))) + '">', out[-1])
            out.append(y)
        g = m[0]; opt = ''
        if g.startswith('<!--'): g = g.replace('templates/' + n + '.html', 'templates-en/' + n + '.html')
        elif m[2]:
            if m[2].lower() == 'style': g = re.sub(r'(content:\s*)(["\'])([^"\'\\]+)\2', lambda q: q[1] + q[2] + (T(norm(q[3])) or q[3]) + q[2] if (T(norm(q[3])) or '').find(q[2]) < 0 else q[0], g)
        else:
            g = atribut(g)
            if re.match(r'<option\b', g, re.I) and ' value=' not in g: opt = 'y'
        out.append(g)
    out.append(s[i:]); r = ''.join(out)
    # kamus kecil untuk teks yang dibina JS
    ps = petikan(js) | {norm(html.unescape(x)) for x in re.findall(r'\s(?:data-[\w-]+|value)="([^"<>]{2,})"', s)}
    C = kecil(a for a in ps | {norm(html.unescape(x)) for x in J['dinamik'].get(n, [])} if a in ps or a in js or a not in statik)
    r = re.sub('\x01(\\d+)\x01', lambda m: G[int(m[1])], r)
    r = re.sub(r'<html\b([^>]*)\blang="[^"]*"', r'<html\1lang="en"', r, count=1)
    r = r.replace("script:not([src]):not(#tcp-js)", "script:not([src]):not(#tcp-js):not(#tpl-en)")
    for a, b in (('send(b.textContent)', 'send(__bm(b))'), ('cat=b.textContent', 'cat=__bm(b)'), ('t.e.textContent !== s', '__bm(t.e) !== s')): r = r.replace(a, b)
    r = re.sub(r'((?:src|href)=["\'])(img/|audio/|jejakqr)', r'\1../templates/\2', r).replace("register('jejakqr-sw.js", "register('../templates/jejakqr-sw.js")
    if C or '__bm(' in r:
        k = re.sub(r'var X=__X__.*?(?=function c\(s\))', '', SKRIP, flags=re.S).replace('if(o===undefined&&X.length&&(d||0)<4)o=K(s,d);', '').replace('__F__', '3').replace('__G__', '').replace('__D__', json.dumps(C, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
        r = re.sub(r'<body\b[^>]*>', lambda m: m[0] + '\n' + k, r, count=1)
    p = R + '/templates-en/' + n + '.html'
    if SEMAK:
        if not os.path.exists(p) or open(p, encoding='utf-8').read() != r: LAPUK.append(n)
    else: os.makedirs(R + '/templates-en', exist_ok=True); open(p, 'w', encoding='utf-8').write(r)
    return statik | set(J['dinamik'].get(n, []))

class Teks(HTMLParser):
    """teks dan atribut yang nampak pada satu halaman"""
    def __init__(self): super().__init__(convert_charrefs=True); self.st = 0; self.o = []
    def handle_starttag(self, t, a):
        self.st += t in ('script', 'style', 'code', 'textarea'); self.o += [v for k, v in a if v and k in ('placeholder', 'aria-label', 'title', 'alt')]
    def handle_endtag(self, t): self.st -= t in ('script', 'style', 'code', 'textarea') and self.st > 0
    def handle_data(self, d): self.st or self.o.append(d)

KIT = ['galeri-upload', 'gerak', 'homestay', 'korporat', 'restoran', 'starter', 'telegram-borang']   # php-kit yang ada bahasa/en.js
def teks_php(folder):
    """teks yang mungkin dipapar dalam kod PHP"""
    out = set()
    for L in json.loads(subprocess.run(['php', R + '/tools/php_teks.php'] + folder, capture_output=True, text=True, check=True).stdout or '{}').values():
        for s in L:
            for x in re.split(r'<[^<>]*>|<[^<>]*$|^[^<>]*>|\n', s) + re.findall(r'(?:placeholder|aria-label|title|alt|data-sahkan|data-l)="([^"<>]{3,})"', s): out.add(norm(html.unescape(x)))
    return {x for x in out if re.search('[A-Za-z]{2}', x)}

def pratonton():
    """Sistem PHP: satu fail bahasa bagi setiap sistem. pratonton/en/<k>.js (pratonton + ZIP php-sistem) dan php-kit/<k>/bahasa/en.js.
    Mesej yang hanya wujud dalam PHP: "kit" dan "corak" ({} = data, {=} = data yang turut diterjemah) dalam en_templat.json"""
    baki = {}; TEPAT.update(J['kit']); K.update({k.lower(): v for k, v in J['kit'].items()}); inti = set(sorted(os.listdir(R + '/php-sistem')))
    for k in sorted(set(os.listdir(R + '/pratonton')) | set(KIT)):
        F = sorted(glob.glob(f'{R}/pratonton/{k}/*.html')); ps = set()
        if k == 'en' or not (F or k in KIT): continue
        KEKAL.clear(); KEKAL.update(J['kekal'].get('pratonton/' + k, [])); KHAS.clear(); KHAS.update(J['khas'].get('pratonton/' + k, {})); memo.clear()
        for f in F: h = Teks(); h.feed(open(f, encoding='utf-8').read()); ps |= {norm(x) for x in h.o}
        for f in glob.glob(f'{R}/pratonton/{k}/assets/*.js') + (glob.glob(f'{R}/php-kit/{k}/js/**/*.js', recursive=True) if k == 'gerak' else []): ps |= petikan(open(f, encoding='utf-8').read())
        if k == 'gerak': ps |= set(J['dinamik'].get('penuh-gerak', [])); KHAS.update(J['khas'].get('penuh-gerak', {}))
        ps |= {norm(x) for x in petikan(open(R + '/pratonton/pratonton.js', encoding='utf-8').read())}
        folder = [R + '/php-sistem/_core', R + '/php-sistem/' + k] if k in inti else [R + '/php-kit/' + k]
        ps |= teks_php(folder); kod = '\n'.join(open(f, encoding='utf-8').read() for d in folder for f in glob.glob(d + '/**/*.php', recursive=True) + glob.glob(d + '/**/*.js', recursive=True) if '/bahasa/' not in f)
        for x in list(ps):
            if T(x) is not None: continue
            a = next((x[:i] for i in range(len(x) - 1, 11, -1) if x[i] == ' ' and x[:i] in J['kamus']), None)   # awalan tetap + data ("... di sekitar Muar.")
            if a: ps.add(a)
            else: baki.setdefault(NO.sub('#', x), k)
        ps |= {a for a in J['kit'] if a.replace('"', '\\"') in kod or a in kod}
        cor = [[a, b] for a, b in J['corak'].items() if any(len(p) > 5 and p in kod.replace('\\"', '"') for p in [max((p.strip() for p in re.split(r'\{\}', a)), key=len)] + re.split(r'\{\}', a)) or a.startswith('📅 {} (')]
        cor.sort(key=lambda x: -len(x[0]))
        js = SKRIP.replace('<script id="tpl-en">', '').replace('</script>', '').replace('__X__', json.dumps(cor, ensure_ascii=False, separators=(',', ':'))).replace('__F__', '9').replace('__G__', "&&k.indexOf(' ')>0")
        js = js.replace('__D__', json.dumps(kecil(ps), ensure_ascii=False, separators=(',', ':')))
        js = js.rstrip()[:-len('})()')] + ';w(document.documentElement);document.documentElement.lang="en"})();\n'
        for p in ([f'{R}/pratonton/en/{k}.js'] if F else []) + ([f'{R}/php-kit/{k}/bahasa/en.js'] if k in KIT else []):
            if SEMAK:
                if not os.path.exists(p) or open(p, encoding='utf-8').read() != js: LAPUK.append(os.path.relpath(p, R))
            else: os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(js)
    return baki

if __name__ == '__main__':
    pilih = [a for a in sys.argv[1:] if a[0] != '-']; baki = {}
    F = [f for f in sorted(glob.glob(R + '/templates/*.html')) if not pilih or os.path.basename(f)[:-5] in pilih]
    for f in F:
        for a in jana(f): 
            if T(norm(html.unescape(a))) is None: baki.setdefault(NO.sub('#', norm(html.unescape(a))), os.path.basename(f)[:-5])
    if not pilih: baki.update(pratonton())
    if SEMAK: print(len(F), 'salinan English disemak; lapuk:', LAPUK); sys.exit(bool(LAPUK))
    print(len(F), 'templat English dijana')
    if '--baki' in sys.argv: json.dump(baki, open('/tmp/en_baki.json', 'w'), ensure_ascii=False, indent=0); print(len(baki), 'teks tanpa terjemahan (/tmp/en_baki.json)')
