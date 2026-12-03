import sys
from playwright.sync_api import sync_playwright
v,js=sys.argv[1],open(sys.argv[2]).read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':1080,'height':1920}); g.goto(f'file:///tmp/v_{v}/anim_ig.html'); g.evaluate('ready()')
    g.evaluate("x=MAIN;x.setTransform(1,0,0,1,0,0);"+js)
    g.query_selector('canvas').screenshot(path=f'/tmp/v_{v}/{v}_thumb.jpg',type='jpeg',quality=92); b.close()
