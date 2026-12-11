import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
n=sys.argv[1]; arg=sys.argv[2:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':1080,'height':1920}); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e))); g.goto(f'file:///tmp/vb3/{n}/v.html'); g.evaluate('ready()')
    tot=g.evaluate('TOTAL'); T=[float(a) for a in arg] or [1.0+i*(tot-1.8)/17 for i in range(18)]
    ims=[Image.open(io.BytesIO(base64.b64decode(g.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/png'))").split(',')[1]))).convert('RGB').resize((360,640)) for t in T]
    b.close()
print(tot,errs[:3])
cols=6; rows=(len(ims)+cols-1)//cols
s=Image.new('RGB',(cols*370+10,rows*670+10),(60,60,66)); d=ImageDraw.Draw(s)
for i,(im,t) in enumerate(zip(ims,T)): X=10+(i%cols)*370; Y=10+(i//cols)*670; s.paste(im,(X,Y)); d.text((X+4,Y+642),str(round(t,2)),fill='white')
s.save(f'/tmp/vb3/{n}/check.jpg',quality=85)
