from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8770/katalog-efek-html/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw in(1366,390):
        c=b.new_context(viewport={'width':vw,'height':850},service_workers='block');pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.goto(B+'latihan.html');pg.wait_for_timeout(800)
        print(vw,'cards',pg.locator('.ltc').count(),'ovf',pg.evaluate('document.documentElement.scrollWidth>innerWidth'))
        # run all solutions through UI by revealing via data
        res=pg.evaluate("""async()=>{const E=LATIHAN.EX,out={};
          const cards=[...document.querySelectorAll('.ltc')];let i=0;
          for(const k of ['js','html','css','regex']){for(const ex of E[k]){const c=cards[i++];const inp=c.querySelector('.ltin');inp.value=ex.s;c.querySelector('.lg').click();await new Promise(r=>setTimeout(r,k==='js'?700:350));out[ex.id]=!!c.querySelector('.ltp')}}
          return out}""")
        bad=[k for k,v in res.items() if not v];print('solusi gagal:',bad,'lulus',sum(res.values()),'/',len(res))
        # wrong answer must fail
        pg.reload();pg.wait_for_timeout(600)
        c=pg.locator('.ltc').nth(0);c.locator('.ltin').fill('function tambah(a,b){return a-b}');c.locator('.lg').click();pg.wait_for_timeout(700);print('salah ->',c.locator('.ltr li.n').count(),'gagal; jawapan btn disabled',c.locator('.ls').is_disabled())
        c.locator('.lg').click();pg.wait_for_timeout(700);print('selepas 2x:',c.locator('.ls').is_disabled())
        c=pg.locator('.ltc').nth(1);c.locator('.ltin').fill('function genapGanjil(n){while(true){}}');c.locator('.lg').click();pg.wait_for_timeout(2200);print('loop ->',c.locator('.ltr li').first.inner_text()[:60])
        print('errs',errs)
        c.close() if False else None
    b.close()
