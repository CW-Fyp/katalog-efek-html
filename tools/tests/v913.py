import asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:8770/katalog-efek-html/'
P=['fungsi-python','fungsi-js','fungsi-php','fungsi-html','fungsi-css','fungsi-sql','fungsi-c','kamus-ralat','ralat-http','belajar-ralat','belajar-ralat-logik','idea-ralat','idea-projek','efek','index','mula']
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();bad=0
        for w,h in [(1366,800),(390,844)]:
            for n in P:
                pg=await br.new_page(viewport={'width':w,'height':h});errs=[]
                pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else 0)
                await pg.goto(B+n+'.html');await pg.wait_for_timeout(500)
                ov=await pg.evaluate("document.documentElement.scrollWidth-innerWidth")
                nf=await pg.evaluate("document.querySelectorAll('.rc').length")
                if errs or ov>1: bad+=1
                print(w,n,'ov',ov,'cards',nf,errs[:2])
                await pg.close()
        pg=await br.new_page(viewport={'width':1366,'height':800});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(B+'kamus-ralat.html');await pg.wait_for_timeout(500)
        await pg.fill('#rfq','keyerror');await pg.wait_for_timeout(300);print('filter keyerror ->',await pg.evaluate("document.querySelector('#rfn').textContent"))
        await pg.fill('#rfq','');await pg.click('.chips button[data-c="Pangkalan data"]');await pg.wait_for_timeout(300);print('chip DB ->',await pg.evaluate("document.querySelector('#rfn').textContent"))
        await pg.goto(B+'belajar-ralat.html');await pg.wait_for_timeout(400);await pg.select_option('#te','a');await pg.click('#tr');print('trycatch:',(await pg.inner_text('#to'))[:60].replace('\n',' | '))
        await pg.goto(B+'belajar-ralat-logik.html');await pg.wait_for_timeout(400)
        for i in [1,2,3,4,6,7,9,10]:
            await pg.click(f'#b{i}');t=await pg.inner_text(f'#o{i}');assert t.strip(),i
        print('logik demos ok', (await pg.inner_text('#o1')).replace('\n',' | '))
        await pg.goto(B+'idea-ralat.html');await pg.wait_for_timeout(400)
        await pg.fill('#vem','abc');await pg.click('#vgo');print('valid msg:',await pg.inner_text('#mem'))
        await pg.click('#boff');print('offline banner',await pg.evaluate("document.getElementById('doff').classList.contains('on')"))
        await pg.click('#tgo');await pg.click('#ugo');await pg.wait_for_timeout(1300);print('upload:',(await pg.inner_text('#umsg'))[:40])
        await pg.screenshot(path='/tmp/shots/idea-ralat.png',full_page=False)
        # efek: tap each new demo
        await pg.goto(B+'efek.html');await pg.wait_for_timeout(800)
        n=await pg.evaluate("document.querySelectorAll('.fx').length");z=await pg.evaluate("[...document.querySelectorAll('.demo[class*=\" z\"]')].length")
        print('fx',n,'z-demos',z,'label',await pg.evaluate("(document.getElementById('n-efek')||{}).textContent||document.body.innerText.match(/\\d+ efek/)"))
        await pg.evaluate("document.querySelector('.demo.z16').scrollIntoView({block:'center'})");await pg.wait_for_timeout(500)
        await pg.screenshot(path='/tmp/shots/efek-z.png')
        print('errors efek',errs, 'BAD',bad)
        await br.close()
asyncio.run(main())
