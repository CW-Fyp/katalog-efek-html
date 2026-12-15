import asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:8770/katalog-efek-html/'
N=['rujukan-css','rujukan-js','rujukan-python-php','rujukan-game','efek-ui','idea-projek','index']
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch()
        for w,h in [(1366,800),(390,844)]:
            ctx=await br.new_context(viewport={'width':w,'height':h},permissions=['clipboard-read','clipboard-write'] if w>900 else [])
            pg=await ctx.new_page()
            errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and errs.append(m.text))
            for n in N:
                await pg.goto(B+n+'.html');await pg.wait_for_timeout(300)
                if await pg.evaluate('document.documentElement.scrollWidth>innerWidth+1'): errs.append(n+' overflow')
            await pg.goto(B+'rujukan-js.html');await pg.wait_for_timeout(300)
            for k in ['qs','ae','ls','ar','js','dt','fe']:
                await pg.click(f'[data-r={k}]');await pg.wait_for_timeout(250)
            print(w,[await pg.inner_text(f'#o-{k}') for k in ['qs','ae','ls','ar','js','dt','fe']])
            await pg.click('[data-r=st]');await pg.wait_for_timeout(1300);print(await pg.inner_text('#o-st'))
            await pg.goto(B+'rujukan-game.html');await pg.wait_for_timeout(300)
            await pg.click('#gm');await pg.wait_for_timeout(1800);await pg.click('#gl');await pg.click('#gr')
            print(await pg.inner_text('#gs'));await pg.screenshot(path=f'/tmp/shots/v911-game-{w}.png')
            await pg.goto(B+'efek-ui.html');await pg.wait_for_timeout(300)
            await pg.click('[data-u=toast]');print('toast',await pg.evaluate("!!document.querySelector('.toast9')"))
            await pg.click('[data-u=modal]');print('dlg',await pg.evaluate("document.querySelector('#dlg').open"));await pg.click('[data-u=modalx]')
            await pg.click('.sw span');print(await pg.inner_text('#swo'))
            await pg.click('[data-u=ring]');await pg.click('[data-u=taip]');await pg.wait_for_timeout(2400);print(await pg.inner_text('#ty'))
            await pg.screenshot(path=f'/tmp/shots/v911-ui-{w}.png')
            await pg.goto(B+'idea-projek.html');await pg.click('#pf button[data-k=iot]');print(await pg.inner_text('#pc'))
            await pg.goto(B+'rujukan-css.html');await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/shots/v911-css-{w}.png')
            print(w,'errs',errs)
        await br.close()
asyncio.run(main())
