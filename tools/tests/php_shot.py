import sys, os, subprocess, tempfile, time
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import php_sistem
from playwright.sync_api import sync_playwright
k = sys.argv[1]; pages = sys.argv[2:] or ['index.php']; tmp = tempfile.mkdtemp(); d, _ = php_sistem.bina(k, os.path.join(tmp, k))
p = subprocess.Popen(['php', '-S', '127.0.0.1:8899', '-t', d], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
U = 'http://127.0.0.1:8899/'
with sync_playwright() as pw:
    b = pw.chromium.launch(); P = b.new_page(viewport={'width': 1366, 'height': 800}); P.goto(U)
    P.fill('[name=nama]', 'Admin'); P.fill('[name=email]', 'a@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.fill('[name=pass2]', 'KataLaluan123'); P.click('form button')
    P.fill('[name=email]', 'a@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.click('form button')
    for pg in pages:
        for w, h, t in ((1366, 800, 'd'), (390, 800, 'm')):
            P.set_viewport_size({'width': w, 'height': h}); P.goto(U + pg); P.wait_for_timeout(300)
            P.screenshot(path=f'/tmp/shot-{k}-{pg.split(".")[0].replace("?","_").replace("=","")}-{t}.png', full_page=False)
    b.close()
p.terminate()
