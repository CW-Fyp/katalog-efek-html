from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8770/katalog-efek-html/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,vh in((1366,800),(390,844)):
        pg=b.new_page(viewport={'width':vw,'height':vh});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        for u in['belajar.html','belajar-js.html','belajar-git.html','fungsi-sql.html','belajar-ralat.html','efek.html','kamus.html']:
            pg.goto(B+u);pg.wait_for_timeout(900)
            n=pg.locator('button.gq').count();print(vw,u,'gq=',n,'ovf',pg.evaluate('document.documentElement.scrollWidth>innerWidth'))
        pg.goto(B+'belajar-js.html');pg.wait_for_timeout(900)
        bt=pg.locator('main button.gq, .wrap button.gq, button.gq').first
        bt.scroll_into_view_if_needed();bt.click();pg.wait_for_timeout(300)
        print('open',pg.locator('.gqp').is_visible(),pg.locator('.gqp b').inner_text(),'|',pg.locator('.gqm').inner_text()[:50])
        pg.screenshot(path=f'/tmp/shots/gq-{vw}.png')
        pg.keyboard.press('Escape');print('esc',pg.locator('.gqp').is_visible())
        pg.locator('.gqt').click();print('toggle hidden',pg.evaluate("document.documentElement.classList.contains('gq-hide')"),pg.locator('button.gq:visible').count())
        pg.goto(B+'kamus.html');pg.wait_for_timeout(500);print('kamus',pg.locator('p#kc').inner_text(),pg.locator('#s-1 h2').inner_text())
        print('errs',errs)
    b.close()
