import sys,base64,json
sys.path.insert(0,'/tmp/vb3')
from specs import S
from playwright.sync_api import sync_playwright
n=sys.argv[1];l1,c1,l2,c2,k=S[n]['thumb']
body=(f"I.push(LG('{k}',540,560,150,{{b:-9}}));for(let i=0;i<3;i++)I.push(L_(circ(540,560,200+i*70,40),{{b:-9,w:6,al:.5-i*.13}}));" if k else "for(let i=0;i<16;i++){const a=i/16*6.283;I.push(L_(ngon(540+Math.cos(a)*420,640+Math.sin(a)*200,26,3,i),{b:-9,w:7,col:i%2?Y:CO}))}")+\
 f"I.push(TX({json.dumps(l1)},540,960,230,{{b:-9,col:'{c1}'}}),TX({json.dumps(l2)},540,1210,120,{{b:-9,col:'{c2}'}}));"
JS="()=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.shadowBlur=0;x.fillStyle='#07070a';x.fillRect(0,0,1080,1920);let g=x.createRadialGradient(540,950,0,540,950,950);g.addColorStop(0,'rgba(255,185,20,.28)');g.addColorStop(1,'rgba(255,185,20,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);flight(20);const I=[];"+body+"I.forEach((it,i)=>B2item(it,40,0,i));x.setTransform(1,0,0,1,0,0);mark(40);return document.getElementById('c').toDataURL('image/jpeg',.93)}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':1080,'height':1920}); g.on('pageerror',lambda e:print('ERR',e)); g.goto(f'file:///tmp/vb3/{n}/v.html'); g.evaluate('ready()'); g.evaluate('render(20)')
    open(f'/tmp/vb3/{n}/thumb.jpg','wb').write(base64.b64decode(g.evaluate(JS).split(',')[1])); b.close()
print('thumb',n)
