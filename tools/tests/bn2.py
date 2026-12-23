import asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:8770/katalog-efek-html/'
async def lit(pg): return await pg.evaluate("[...document.querySelectorAll('.bnav .bi')].filter(b=>getComputedStyle(b).backgroundColor!='rgba(0, 0, 0, 0)').map(b=>b.dataset.t)")
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':390,'height':844})
        for u in ['templat','mula','belajar-js','efek','index']:
            await pg.goto(B+u+'.html');await pg.wait_for_timeout(500)
            if u=='index': await pg.click('#mnu')  # laman utama: bar di belakang butang Menu
            a=await lit(pg)
            await pg.click('.bnav .bi[data-t=Belajar]');await pg.wait_for_timeout(450);b=await lit(pg)
            await pg.click('.bs-x');await pg.wait_for_timeout(450);c=await lit(pg)
            await pg.click('.bnav .bi[data-t=Katalog]');await pg.wait_for_timeout(450);d=await lit(pg)
            await pg.click('.bnav .bi[data-t=Belajar]');await pg.wait_for_timeout(450);e=await lit(pg)
            print(u,'awal',a,'Belajar buka',b,'tutup',c,'Katalog buka',d,'tukar ke Belajar',e)
        await br.close()
asyncio.run(main())
