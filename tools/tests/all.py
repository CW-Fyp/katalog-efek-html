import asyncio
from playwright.async_api import async_playwright
pgs=['index','efek','reka-bentuk','pustaka','banding','panduan','teknologi','templat','makmal-3d','belajar','belajar-iot','belajar-sql','belajar-anim','mula','makmal-kod','belajar-uiux','belajar-seo','belajar-api','belajar-bisnes','templates/sis-kehadiran-qr','belajar-motion','templates/sis-qr-aset','templates/alat-qr']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,vw in (('d',1280),('m',390)):
            for n in pgs:
                pg=await b.new_page(viewport={'width':vw,'height':800});errs=[]
                pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
                await pg.goto(f'http://localhost:8770/katalog-efek-html/{n}.html');await pg.wait_for_timeout(700)
                ov=await pg.evaluate('document.documentElement.scrollWidth-innerWidth')
                nv=await pg.evaluate("(()=>{const x=document.querySelector('.sitenav nav');return x?x.scrollWidth-x.clientWidth:0})()")
                bad=errs or ov>0 or (tag=='d' and nv>0)
                if bad: print(tag,n,errs[:2],'ov',ov,'nav',nv)
                await pg.close()
        await b.close();print('semak selesai')
asyncio.run(main())
