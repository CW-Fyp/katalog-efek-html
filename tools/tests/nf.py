import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8770/katalog-efek-html/'
SOL=['<h1>Aisyah</h1>','<style>button{padding:10px 20px;background:red}</style><button>Tekan</button>','<ul><li>a</li><li>b</li><li>c</li></ul>','<a href="https://example.com">Lawati</a>','<style>.kad{padding:20px;background:#fff;border-radius:16px;box-shadow:0 4px 10px #0003}</style><div class="kad">k</div>','<style>.baris{display:flex}.kotak{padding:20px}</style><div class="baris"><div class="kotak">A</div><div class="kotak">B</div></div>']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for vw in (1280,390):
            ctx=await b.new_context(viewport={'width':vw,'height':900});errs=[]
            async def mk(u):
                pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(u+' '+str(e)));pg.on('console',lambda m:m.type=='error' and 'net::' not in m.text and errs.append(u+' '+m.text));await pg.goto(B+u);await pg.wait_for_timeout(700);return pg
            # anim
            pg=await mk('belajar-anim.html')
            await pg.click('[data-play=s1]');await pg.wait_for_timeout(2500);print(vw,'s1 bub',await pg.inner_text('#s1 .bub'))
            for i in range(5): await pg.click('#bafix')
            print('ba',await pg.inner_text('#bac'),await pg.evaluate("document.getElementById('bam').style.width"))
            await pg.click('#vb [data-v="3"]');await pg.wait_for_timeout(300);print('kurier',await pg.inner_text('#s8 .bub'))
            for i in range(6):
                box=pg.locator('.qzb').nth(i);await box.locator('.o').nth(1).click()
            print('kuiz',await pg.locator('.qzb .o.y').count(),'badges',await pg.evaluate("Object.keys((JSON.parse(localStorage.getItem('belajar-progress'))||{}).b||{})"))
            await pg.locator('#kt').dispatch_event('click');await pg.locator('#kk').dispatch_event('click');print('kid',await pg.evaluate("document.body.classList.contains('kid')"))
            await pg.click('#tgr');await pg.locator('.tgt').click();print('game',await pg.inner_text('#tgs'))
            await pg.click('#spg');await pg.wait_for_timeout(1500);print('seo bot',await pg.inner_text('#spt'))
            await pg.locator('#seo label').nth(0).click();await pg.locator('#seo label').nth(2).click();print('rank',await pg.inner_text('#sr'))
            await pg.locator('#sme label').nth(0).click();await pg.locator('#sme label').nth(3).click();print('pembeli',await pg.inner_text('#fb'))
            print('ov',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"))
            if vw==1280:
                await pg.screenshot(path='/tmp/shots/selepas-anim-atas.png');await pg.locator('#s-3').screenshot(path='/tmp/shots/selepas-anim-uiux.png');await pg.locator('#s-4').screenshot(path='/tmp/shots/selepas-anim-seo.png')
            # makmal
            pg=await mk('makmal-kod.html')
            for i,s in enumerate(SOL):
                await pg.click(f'#ms [data-i="{i}"]');await pg.fill('#ed',s);await pg.wait_for_timeout(350);await pg.click('#chk');r=await pg.inner_text('#mr');
                if '✅' not in r: print('makmal',i,r)
            print('makmal badges',await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('belajar-progress')).b)"))
            await pg.click('#ms [data-i="1"]');await pg.fill('#ed','<button>x</button>');await pg.wait_for_timeout(300);await pg.click('#chk');print('salah ->',await pg.inner_text('#mr'))
            if vw==1280: await pg.screenshot(path='/tmp/shots/selepas-makmal-kod.png')
            print('ov',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"))
            for u,acts in [('belajar-uiux.html',None),('belajar-seo.html',None),('belajar-api.html',None),('belajar-bisnes.html',None),('mula.html',None)]:
                pg=await mk(u);print(u,'ov',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"))
                if u=='belajar-uiux.html':
                    await pg.fill('#c1','#777777') if False else None;print(' kontras',await pg.inner_text('#cr'),await pg.inner_text('#cv'));await pg.click('#hm')
                if u=='belajar-seo.html': print(' serp',await pg.inner_text('#sn'));await pg.click('#nt [data-i="3"]');print(' niat',await pg.inner_text('#ni'))
                if u=='belajar-api.html':
                    await pg.click('#ab [data-a="x"]');await pg.wait_for_timeout(1500);print(' api',await pg.inner_text('#rs'),(await pg.inner_text('#rp'))[:60].replace('\n',' '))
                    await pg.click('#sc2 label:nth-child(6)');print(' status',await pg.inner_text('#sct'))
                if u=='belajar-bisnes.html': print(' harga',await pg.inner_text('#hp'),await pg.inner_text('#bp'))
            print(vw,'ERRS',errs)
            await ctx.close()
        await b.close()
asyncio.run(main())
