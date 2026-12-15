import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8770/katalog-efek-html/'
E='</scr'+'ipt>'
SOL={6:'<p id="teks">a</p><button id="btn">x</button><script>document.getElementById("btn").addEventListener("click",function(){document.getElementById("teks").textContent="Halo!"})'+E,
7:'<h2 id="kira">0</h2><button id="tambah">+1</button><script>var n=0;document.getElementById("tambah").onclick=function(){n++;document.getElementById("kira").textContent=n}'+E,
8:'<input id="nama"><button id="salam">s</button><p id="hasil"></p><script>document.getElementById("salam").onclick=function(){document.getElementById("hasil").textContent="Halo, "+document.getElementById("nama").value+"!"}'+E,
9:'<button id="tukar">t</button><script>document.getElementById("tukar").onclick=function(){document.body.classList.toggle("gelap")}'+E}
evil='<script>var r=[];try{r.push(typeof parent.document.body)}catch(e){r.push("induk disekat")}try{r.push(typeof localStorage.getItem("x"))}catch(e){r.push("storage disekat")}fetch("https://example.com").then(function(){r.push("RANGKAIAN TERBUKA");document.body.textContent=r.join(" | ")},function(){r.push("rangkaian disekat");document.body.textContent=r.join(" | ")});'+E
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1280,'height':900});errs=[]
        pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(B+'makmal-kod.html');await pg.wait_for_timeout(600)
        for i in range(6,10):
            await pg.click(f'#ms [data-i="{i}"]');await pg.fill('#ed',SOL[i]);await pg.click('#run');await pg.wait_for_timeout(300);await pg.click('#chk');await pg.wait_for_timeout(800);print(i,'betul ->',await pg.inner_text('#mr'))
        await pg.click('#ms [data-i="6"]');await pg.fill('#ed',evil);await pg.click('#run');await pg.wait_for_timeout(1500)
        print('sekuriti:',await pg.frame_locator('#pv').locator('body').inner_text())
        await pg.fill('#ed','<script>while(false){}'+E);await pg.click('#run')
        print('badges',await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('belajar-progress')).b)"))
        await pg.screenshot(path='/tmp/shots/selepas-makmal-js.png')
        await pg.goto(B+'belajar-anim.html');await pg.wait_for_timeout(500)
        print('nav',await pg.evaluate("[...document.querySelectorAll('.sitenav nav a')].map(a=>a.textContent+(a.getAttribute('aria-current')?'*':'')).join(',')"),'navov',await pg.evaluate("(function(n){return n.scrollWidth>n.clientWidth})(document.querySelector('.sitenav nav'))"))
        print('video',await pg.evaluate("document.querySelectorAll('video').length"),'og',await pg.evaluate("document.querySelector('meta[property=\"og:image\"]').content"))
        await pg.set_viewport_size({'width':390,'height':800});print('mobile ov',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"));print(errs);await b.close()
asyncio.run(main())
