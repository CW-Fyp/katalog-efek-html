from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();P=b.new_context(service_workers='block').new_page();P.on('pageerror',lambda e:print('pageerror',str(e)[:110]))
    P.goto('http://localhost:8770/katalog-efek-html/kamus.html#1abc');P.wait_for_timeout(600);print('done')
