from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':1080,'height':1920}); g.goto('file:///tmp/v_pred29/anim_ig.html'); g.evaluate('ready()')
    g.evaluate("""x=MAIN;x.setTransform(1,0,0,1,0,0);bg(2,'#7b5cff');warp(2.2,540,1000,1,.8,['#fff',YL,'#9d8bff',SC_]);rays(540,1000,1,YL,.55,22);
      T('MY 2029',480,260,'#fff');T('PREDICTIONS',700,190,YL);
      clownXRP(540,1120,215,6,1,1);
      coin3('btc',165,930,115,.25,BC);coin3('eth',915,930,115,-.25,EC);coin3('sui',185,1330,115,-.2,SC_);coin3('hype',895,1330,115,.2,HC);
      T('XRP = ?',1500,190,'#fff');""")
    g.query_selector('canvas').screenshot(path='pred29_thumb.jpg',type='jpeg',quality=92); b.close()
