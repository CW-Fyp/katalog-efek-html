"""Kontras teks setiap halaman, mod cerah dan gelap, desktop dan telefon. Guna: python3 tools/tests/kontras.py [halaman,...] [--json fail]
Teks dalam kotak demo (contoh rupa) dilangkau. GAGAL jika di bawah 3:1 (atau 4.5:1 untuk teks biasa)."""
import sys, glob, json, collections
from playwright.sync_api import sync_playwright
A = [a for a in sys.argv[1:] if not a.startswith('-') and not a.endswith('.json')]
H = A[0].split(',') if A else sorted(f[:-5] for f in glob.glob('*.html'))
JS = r'''(LANGKAU)=>{
const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});cv.canvas.width=cv.canvas.height=1;const M={};
const col=s=>{if(M[s])return M[s];cv.clearRect(0,0,1,1);cv.fillStyle='#000';cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=cv.getImageData(0,0,1,1).data;return M[s]=[d[0],d[1],d[2],d[3]/255]};
const mix=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
const lum=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const kon=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const O={};
const W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const siap=new Set();
while(n=W.nextNode()){const t=n.data.trim();if(!/[\p{L}\p{N}]/u.test(t))continue;const e=n.parentElement;if(siap.has(e)||e.closest(LANGKAU))continue;siap.add(e);
 const s=getComputedStyle(e);if(s.visibility=='hidden'||!e.getClientRects().length||s.webkitBackgroundClip=='text')continue;
 let L=[],x=e,op=1,gb=false;while(x){const c=getComputedStyle(x);op*=+c.opacity;const im=c.backgroundImage;const bc=col(c.backgroundColor);
  if(im!='none'){if(im.includes('url(')){gb=true;break}const st=(im.match(/rgba?\([^)]*\)|color\([^)]*\)|oklch\([^)]*\)/g)||[]).map(col);if(st.length)L.push(st.map(k=>mix(k,bc[3]?mix(bc,[255,255,255,1]):k)))}
  else if(bc[3]>0)L.push([bc]);if(L.length&&L[L.length-1].every(k=>k[3]>=1))break;x=x.parentElement}
 if(gb||op<.35)continue;let B=[col(getComputedStyle(document.documentElement).backgroundColor)];if(!B[0][3])B=[document.documentElement.classList.contains('gelap')?[16,26,18,1]:[255,255,255,1]];
 for(let i=L.length-1;i>=0;i--){const N=[];for(const k of L[i])for(const b of B)N.push(mix(k,b));B=N.slice(0,6)}
 let r=99;const f=col(e instanceof SVGElement?s.fill:s.color);for(const b of B)r=Math.min(r,kon(mix(f,b),b));
 const px=parseFloat(s.fontSize),besar=px>=24||(px>=18.6&&+s.fontWeight>=700);if(r>=(besar?3:4.5)||e.closest('[disabled],.dis'))continue;
 const nm=q=>q.tagName.toLowerCase()+(q.id?'#'+q.id:'')+[...q.classList].filter(c=>!/^rv/.test(c)).map(c=>'.'+c).join('');const k=(e.parentElement?nm(e.parentElement)+'>':'')+nm(e);
 (O[k]=O[k]||{r:99,n:0,t:t.slice(0,40),f:s.color,b:B[0].map(Math.round).join()}).n++;O[k].r=Math.min(O[k].r,+r.toFixed(2))}
return O}'''
LANGKAU = '.pulau,.fx .demo,.tile .stg,.stage,.arena,.pv,.kview,.dbar .stg,.bx0,.lo .wf,.tkp,.rdm,.cmp .res,.sw,.bad,.noc,#ba,#ub,script,style,noscript,iframe'
G = collections.OrderedDict()
with sync_playwright() as p:
    b = p.chromium.launch()
    for tema in ('cerah', 'gelap'):
        for w in (1280, 390):
            c = b.new_context(viewport={'width': w, 'height': 900}, service_workers='block', reduced_motion='reduce'); c.add_init_script("try{localStorage.setItem('tema','%s')}catch(e){}" % tema)
            for f in H:
                P = c.new_page(); P.goto(f'http://localhost:8770/katalog-efek-html/{f}.html', wait_until='load'); P.wait_for_timeout(350)
                P.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); P.wait_for_timeout(150)
                if f == H[0]: P.evaluate("document.querySelectorAll('.sitenav .tdd').forEach(d=>d.classList.add('open'))")
                O = P.evaluate(JS, LANGKAU)
                for k, v in O.items():
                    g = G.setdefault((tema, k), dict(v, hal=[])); g['r'] = min(g['r'], v['r']); g['hal'].append(f'{f}@{w}')
                P.close()
            c.close()
R = sorted(({'tema': t, 'el': k, **v} for (t, k), v in G.items()), key=lambda x: x['r'])
for a in sys.argv:
    if a.endswith('.json'): json.dump(R, open(a, 'w'), ensure_ascii=False)
for x in R[:int(next((a[2:] for a in sys.argv if a.startswith('-n')), 12))]: print(x['tema'], x['r'], x['el'][:90], '|', x['t'][:28], '|', x['f'], 'atas', x['b'], '|', len(x['hal']), x['hal'][0])
print(len(H), 'halaman x 2 mod x 2 saiz:', len(R), 'jenis teks kurang kontras', ' GAGAL ' if R else 'OK')
