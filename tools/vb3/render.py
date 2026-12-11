import asyncio,subprocess,base64,sys
from playwright.async_api import async_playwright
n=sys.argv[1];FPS=30
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///tmp/vb3/{n}/v.html'); await pg.evaluate('ready()')
        tot=await pg.evaluate('TOTAL');N=int(tot*FPS)
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',f'/tmp/vb3/{n}/video.mp4'],stdin=subprocess.PIPE)
        for i in range(N):
            d=await pg.evaluate(f"(render({i/FPS}),document.getElementById('c').toDataURL('image/jpeg',0.92))")
            ff.stdin.write(base64.b64decode(d.split(',',1)[1]))
        await b.close();ff.stdin.close();ff.wait();print(n,'video',ff.returncode,tot)
asyncio.run(main())
