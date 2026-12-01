import asyncio,sys
from playwright.async_api import async_playwright
v=sys.argv[1];ts=[float(a) for a in sys.argv[2:]]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto(f'file:///tmp/v_{v}/anim.html'); await pg.evaluate('ready()')
        for t in ts:
            try:
                await pg.evaluate(f'render({t})')
            except Exception as e: print('ERR',t,str(e)[:300])
            await (await pg.query_selector('canvas')).screenshot(path=f'/tmp/v_{v}/f_{t}.jpg',type='jpeg',quality=80)
        print(errs[:5]);await b.close()
asyncio.run(main())
