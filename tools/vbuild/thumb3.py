import asyncio,sys
from playwright.async_api import async_playwright
v,t,l1,c1,l2,c2,out=sys.argv[1:8]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///tmp/v_{v}/anim_ig.html'); await pg.evaluate('ready()')
        await pg.evaluate(f"""const _t=T,_c=chroma,_s=slam,_o=odo;T=()=>{{}};chroma=()=>{{}};slam=()=>{{}};odo=()=>{{}};render({t});T=_t;chroma=_c;slam=_s;odo=_o;
          x=MAIN;x.setTransform(1,0,0,1,0,0);T({l1!r},500,190,{c1!r});T({l2!r},1580,120,{c2!r});""")
        await (await pg.query_selector('canvas')).screenshot(path=out,type='jpeg',quality=92)
        await b.close()
asyncio.run(main())
