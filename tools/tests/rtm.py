# Halaman Belajar React/Tailwind/Framer Motion: demo, kuiz, tiada limpahan.
from playwright.sync_api import sync_playwright
B='http://localhost:8770/katalog-efek-html/'
bad=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1366,390):
        for pg in ['belajar-react','belajar-tailwind','belajar-framer-motion']:
            P=b.new_context(viewport={'width':w,'height':800},service_workers='block').new_page();errs=[]
            P.on('pageerror',lambda e:errs.append(str(e)));P.goto(B+pg+'.html');P.wait_for_timeout(700)
            ov=P.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
            if pg=='belajar-react':
                P.click('#c-p');P.click('#c-p');P.fill('#t-i','Tugas X');P.click('#t-a')
                ok=P.evaluate("document.querySelector('#c-v').textContent=='2'&&document.querySelectorAll('#t-l li').length==3")
                P.fill('#p-n','Zzz');ok=ok and 'Zzz' in P.evaluate("document.querySelector('#p-v').textContent")
            elif pg=='belajar-tailwind':
                css=P.evaluate("document.querySelector('#tw-o').textContent")
                ok='padding:1rem' in css and 'border-radius:.75rem' in css and 'background-color:#0f766e' in css
                P.fill('#tw-i','bg-teal-700 hover:bg-red-500 md:text-2xl dark:bg-black');ok=ok and '#tw-x:hover{background-color:#ef4444}' in P.evaluate("document.querySelector('#tw-st').textContent") and '@media (min-width:768px)' in P.evaluate("document.querySelector('#tw-st').textContent") and 'min-width:768px' in P.evaluate("document.querySelector('#tw-o').textContent")
                P.fill('#tw-i','bg-violet-500 ring-2 rounded-t-lg');ok=ok and 'background-color:#8b5cf6' in P.evaluate("document.querySelector('#tw-o').textContent")
                P.fill('#tw-i','xyz-1');ok=ok and 'Tidak dikenali' in P.evaluate("document.querySelector('#tw-u').textContent")
                P.evaluate("var r=document.getElementById('rw');r.value=1100;r.dispatchEvent(new Event('input'))")
                ok=ok and 'grid-cols-4' in P.evaluate("document.querySelector('#ro').textContent")
            else:
                P.click('#m3g');P.click('#m4g');P.click('#m5a');P.wait_for_timeout(500)
                ok=P.evaluate("document.querySelectorAll('#m5 li').length")==3
                P.click('#m5 li button');P.wait_for_timeout(500)
                ok=ok and P.evaluate("document.querySelectorAll('#m5 li').length")==2
            q=P.evaluate("document.querySelectorAll('#qz *').length>3")
            txt=P.evaluate("document.body.innerText")
            if not ok or not q or errs or ov>1 or 'undefined' in txt: bad.append((pg,w,ok,q,errs[:2],ov))
            print(pg,w,'ok',ok,'kuiz',q,'ov',ov);P.close()
print('rtm', 'GAGAL' if bad else 'ok', bad)
