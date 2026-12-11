import json,sys,shutil,os
sys.path.insert(0,'/tmp/vb3')
from make import resolve
LOGOS=['btc','eth','xrp','sui','sol','ada','usdt','usdc','bnb','doge','link','binance','bybit','pepe','shib','flag_us','flag_ar','ledger']
def build(n):
    h=open('/tmp/v_xbull2/anim_ig.html').read(); head=h[:h.index('<script>')]
    s=open('/tmp/v_sui2/sui.js').read()
    part=lambda src,a,b: src[src.index(a):src.index(b)]
    helpers=part(s,'const circ=','// ---------- particle targets')+part(s,'// ---------- particle targets','function eyeOpen')+part(s,'const coin=','function candles')
    parts=part(s,'let KS;','// ---------- overlay scenes'); flight=part(s,'// ---------- 3D star flight','function render(t)')
    f=open('/tmp/v_fud/fud.js').read(); lib=part(f,'const stone=','const T={'); lib2=part(f,'const hit=','const SCN=['); shapes=part(f,'const SHAPES={','const KEY=')
    beats,W=resolve(n)
    for b in beats:b.pop('ctx',None)
    vid=open('/tmp/vb2/b2extra.js').read()+'\nconst BEATS='+json.dumps(beats)+';\n'+open('/tmp/vb3/engine.js').read()
    c=open('/tmp/vb2/common.js').read().replace('//LIB2',lib2).replace('//LIB',lib).replace('//HELPERS',helpers).replace('//SHAPES',shapes).replace('//PARTICLES',parts).replace('//FLIGHT',flight).replace('//VIDEO',vid)
    d=f'/tmp/vb3/{n}';os.makedirs(d,exist_ok=True)
    for k in ('words.json','voice_fast.wav'): shutil.copy(f'/tmp/v_{n}/{k}',f'{d}/{k}')
    show=open('/tmp/v_show/show.js').read().replace("for(const k of['btc','eth','xrp'])","for(const k of"+json.dumps(LOGOS)+")")
    js='const WD='+json.dumps(W)+';\n'+open('/tmp/v_show/geo.js').read()+'\n'+show+'\n'+c
    for k in LOGOS: shutil.copy(f'/home/claude/morro-media/tools/logos/{k}.png',f'{d}/{k}.png')
    open(f'{d}/v.html','w').write(head+'<script>\n'+js+'</script></body></html>'); open(f'{d}/chk.js','w').write(js)
    return beats
if __name__=='__main__':
    for n in sys.argv[1:]:build(n);print('built',n)
