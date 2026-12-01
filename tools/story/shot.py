import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920});await pg.goto('file:///tmp/story3/s.html');await pg.wait_for_function("document.title==='done'")
        await (await pg.query_selector('canvas')).screenshot(path='/home/claude/Morro_Story_BTC_Short_61K.jpg',type='jpeg',quality=94);await b.close()
asyncio.run(m())
