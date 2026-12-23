#!/usr/bin/env python3
"""Imbas teks Bahasa Melayu yang belum ada terjemahan EN. Buka setiap halaman dalam mod EN, tekan butang, tab, kuiz dan
<details>, kemudian kutip setiap teks yang tiada dalam js/i18n.js. Guna: python3 tools/imbas_en.py [halaman ...] > baki.json
Perlu pelayan di port 8770 (lihat tools/jalan-ujian.sh)."""
import glob, json, os, sys
from multiprocessing import Pool
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); B = 'http://localhost:8770/katalog-efek-html/'
PAKSA = '--paksa' in sys.argv   # kemas kini tools/i18n_paksa.json: teks yang dibina semasa jalan dan tiada dalam js/en/<halaman>.js
INIT = """localStorage.setItem('lang','en');window.__k=new Set();window.I18N_LOG=new Set(); /* juga ayat penuh yang gagal semasa terjemahan (sebelum dipotong butang ?) */
window.__pungut=()=>{const D=I18N.D,T=I18N.tr||(s=>D[s]),n=s=>s.replace(/\\s+/g,' ').trim(),ada=s=>!s||!/[a-z]{2}/i.test(s)||T(s)!==undefined||I18N.nilai.has(s)||__k.add(s);
 I18N.nilai=I18N.nilai||new Set(Object.values(D).map(n));
 const w=document.createTreeWalker(document.body,4,{acceptNode:x=>/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT)$/.test(x.parentNode.nodeName)||x.parentNode.closest('pre,code,[data-tiada-en]')?2:1});let x;while(x=w.nextNode())ada(n(x.nodeValue));
 for(const a of ['aria-label','title','placeholder','alt'])document.querySelectorAll('['+a+']').forEach(e=>{e.closest('pre,code,[data-tiada-en]')||ada(n(e.getAttribute(a)))});};"""
KLIK = """async()=>{const t=ms=>new Promise(r=>setTimeout(r,ms));__pungut();
 document.querySelectorAll('details').forEach(d=>d.open=true);await t(50);__pungut();
 const mula=Date.now(),L=()=>[...document.querySelectorAll('main button,.wrap button,.wrap [role=button],.wrap .o,.wrap summary,.wrap label,main [data-petak],.topnav button')].filter(e=>!e.closest('.sitenav,.bnav,.bsheet,.srch')&&!/cetak|print|muat turun|download/i.test(e.textContent));
 const siap=new WeakSet();for(let p=0;p<3;p++){for(const e of L()){if(siap.has(e)||Date.now()-mula>45000)continue;siap.add(e);try{e.click()}catch(_){}await t(12);if(siap.n=(siap.n||0)+1,siap.n%4==0)__pungut();}await t(500);__pungut();}
 for(const e of document.querySelectorAll('.wrap input[type=search],.wrap input[type=text],.wrap select')){try{if(e.tagName=='SELECT'){for(const o of [...e.options].slice(0,12)){e.value=o.value;e.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('input',{bubbles:true}));await t(8);__pungut()}}else{e.value='zzzz';e.dispatchEvent(new Event('input',{bubbles:true}));await t(30);__pungut()}}catch(_){}}
 I18N_LOG.forEach(s=>I18N.tr(s)===undefined&&/[a-z]{2}/i.test(s)&&!I18N.nilai.has(s)&&__k.add(s));return [...__k]}"""
def satu(f):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); c = b.new_context(viewport={'width': 1300, 'height': 900}, service_workers='block'); c.add_init_script(INIT); P = c.new_page()
        if PAKSA: c.route('**/js/i18n.js*', lambda r: r.abort())
        P.on('dialog', lambda d: d.dismiss()); c.on('page', lambda q: q is not P and q.close())
        P.goto(B + f); P.wait_for_function('window.I18N'); P.wait_for_timeout(600); P.evaluate("window.open=()=>null;window.print=()=>{};document.addEventListener('click',e=>{const a=e.target.closest('a[href]');a&&!a.getAttribute('href').startsWith('#')&&e.preventDefault()},true)")
        try: r = P.evaluate(KLIK)
        except Exception as x: r = ['!! ' + str(x)[:120]]
        b.close(); return f, r
if __name__ == '__main__':
    os.chdir(R); L = [a for a in sys.argv[1:] if a[0] != '-'] or sorted(glob.glob('*.html'))
    with Pool(2) as q: H = dict(q.imap_unordered(satu, L))
    json.dump(H, open('/tmp/imbas_en.json', 'w'), ensure_ascii=False)
    if not PAKSA: json.dump(H, sys.stdout, ensure_ascii=False, indent=0); sys.exit()
    from playwright.sync_api import sync_playwright
    p = 'tools/i18n_paksa.json'; J = json.load(open(p)) if os.path.exists(p) else {}
    with sync_playwright() as pw:
        b = pw.chromium.launch(); P = b.new_page(); P.set_content('<body></body>'); P.evaluate("Object.defineProperty(document.documentElement,'lang',{get:()=>'en',set(){}})"); P.add_script_tag(path='js/i18n.js')
        # kunci mana yang dipakai oleh terjemahan penuh? pintas D dengan mencuba semula tanpa setiap calon tidak praktikal: rekod akses melalui Proxy
        for f, r in sorted(H.items()):
            k = P.evaluate('''L=>{const O=new Set(),D=I18N.D,NO=/\\d+(?:[.,]\\d+)*/g;const cuba=(s,d)=>{if(d>4||!s)return;if(s in D){O.add(s);return}const n=s.replace(NO,'#');if(n in D){O.add(n);return}
              for(const k in D)if(k.includes('{')){const [a,b,c]=k.split(/\\{=?\\}/);if(b===undefined)continue;if(c!==undefined){const p=k.split(/\\{=?\\}/);let i=0;if(s.startsWith(p[0])&&s.endsWith(p[p.length-1])&&p.every(x=>(i=s.indexOf(x,i))>=0&&((i+=x.length),true)))O.add(k);continue}if(s.length>a.length+b.length&&s.startsWith(a)&&s.endsWith(b)){O.add(k);cuba(s.slice(a.length,s.length-b.length),d+1);return}}
              const m=s.match(/^([^\\p{L}\\p{N}"“(<#.]*)(.*?)([^\\p{L}\\p{N}"”)>.!?%…]*)$/u);if(m&&m[2]!==s&&I18N.tr(m[2])!==undefined){cuba(m[2],d+1);return}
              if(/[.!?] \\S/.test(s))s.split(/(?<=[.!?]) /).forEach(x=>cuba(x,d+1));if(s.includes(' · '))s.split(' · ').forEach(x=>cuba(x,d+1))};
              L.forEach(s=>I18N.tr(s)!==undefined&&cuba(s,0));return [...O]}''', r)
            n = f[:-5]; J[n] = sorted(set(J.get(n, [])) | set(k))
            if not J[n]: del J[n]
    json.dump(dict(sorted(J.items())), open(p, 'w'), ensure_ascii=False, indent=0); print({k: len(v) for k, v in J.items()})
