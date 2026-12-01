import asyncio,sys
from playwright.async_api import async_playwright
v,t,l1,c1,l2,c2,out=sys.argv[1:8]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///tmp/v_{v}/anim_ig.html'); await pg.evaluate('ready()')
        await pg.evaluate("numBG=()=>{}");await pg.evaluate(f"""render({t});x=MAIN;x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,'rgba(18,18,20,1)');g.addColorStop(.7,'rgba(18,18,20,.92)');g.addColorStop(1,'rgba(18,18,20,0)');x.fillStyle=g;x.fillRect(0,0,W,640);
          T({l1!r},370,170,{c1!r});T({l2!r},530,84,{c2!r});""")
        await (await pg.query_selector('canvas')).screenshot(path=out,type='jpeg',quality=92)
        await b.close()
asyncio.run(main())
