import asyncio,subprocess,base64,sys
from playwright.async_api import async_playwright
v,html,out,DUR=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4]); FPS=30; N=int(DUR*FPS)
async def main():
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out+'.part.mp4'],stdin=subprocess.PIPE)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///tmp/v_{v}/{html}'); await pg.evaluate('ready()')
        for i in range(N):
            d=await pg.evaluate(f"(render({i/FPS}),document.getElementById('c').toDataURL('image/jpeg',0.92))")
            ff.stdin.write(base64.b64decode(d.split(',',1)[1]))
        await b.close()
    ff.stdin.close(); ff.wait()
    if ff.returncode==0:
        import os; os.rename(out+'.part.mp4',out)
    print(v,html,ff.returncode)
asyncio.run(main())
