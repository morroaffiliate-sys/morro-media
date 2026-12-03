exec(open('/tmp/vbuild/sfxlib.py').read())
WD=json.load(open('words.json'))
def at(w,n=1):
    k=0
    for tt,ww in WD:
        if ''.join(c for c in ww.lower() if c.isalnum())==w:
            k+=1
            if k==n:return tt
    raise Exception(w)
a=at
def honk():
    t=T(.55); f=np.where(t<.2,330,262); ph=2*np.pi*np.cumsum(f)/SR; s=np.tanh(2.5*(saw(ph)+.6*saw(ph*1.01)))*.5; e=adsr(len(t),.01,.12); e[(t>.17)&(t<.23)]*=.15; return lp(s,5)*e
def shutter():
    out=np.zeros(int(.4*SR))
    for st in (0,.11):
        t=T(.06); s=hp(rng.standard_normal(len(t)),2)*np.exp(-t*90); i=int(st*SR); out[i:i+len(s)]+=s*1.3
    return out
def pop_():
    t=T(.35); return verb(hp(rng.standard_normal(len(t)),2)*np.exp(-t*45)*1.8+np.sin(sweep(500,90,.35))*np.exp(-t*22),.25,tail=.4)
def drumroll(d=1.1):
    out=np.zeros(int((d+.1)*SR)); n=int(d*26)
    for k in range(n): t=T(.06); s=lp(rng.standard_normal(len(t)),4)*np.exp(-t*60); i=int(k/26*SR); out[i:i+len(s)]+=s*(.35+.9*k/n)
    return out
def splash(): t=T(1.0); return verb(lp(rng.standard_normal(len(t)),6)*np.exp(-t*5)*(1-np.exp(-t*60))*2,.3)
def slidewhistle(): t=T(.7); return np.sin(sweep(300,1500,.7))*.45*adsr(len(t),.03,.12)
def gloop(d=1.0):
    out=np.zeros(int((d+.3)*SR))
    for k in range(int(d*9)):
        n=rng.uniform(.09,.2); t=T(n); f0=rng.uniform(110,300); s=np.sin(sweep(f0,f0*rng.uniform(2.0,3.2),n))*np.sin(np.pi*t/n)**2; i=int((k/9+rng.uniform(0,.05))*SR); out[i:i+len(s)]+=s*.7
    return verb(out,.2,tail=.3)

def bell():
    t=T(1.1); s=sum(np.sin(2*np.pi*f*t)*np.exp(-t*3.2) for f in (880,2093,2640))*.3
    for st in (.16,.32): i=int(st*SR); s[i:]+=s[:len(s)-i]*.6
    return s
C=[(.02,whip(),.3),(.2,shatter(),.34),(.75,icecrack(),.5),(a('seventy'),shatter(),.3),(a('seventy'),deephit(),.4),(a('down')-.5,wahfall(1.4),.14),
(a('and')-.2,revcym(.5),.2),(a('exactly'),beam(1.2),.15),(a('exactly')+.6,click(),.5),(a('watching'),confirm(),.24),
(a('the')-.2,whip(),.22),(a('the'),bell(),.26),(a('war'),thud(),.45),(a('war')+.5,thud(),.45),(a('sec'),clap(),.3),(a('sec')+.45,metal(),.18),(a('over')-.4,upriser(.45),.22),(a('over'),boom(),.45),(a('over')+.05,bell(),.34),(a('over')+.4,slidewhistle(),.12),
(a('this')-.15,lowswoosh(),.2),(a('this'),hum(1.2),.16),(a('regulators')+.3,scribble(1.0),.13),(a('digital')-.1,blop(),.24),(a('commodity')-.3,dive(.3),.2),(a('commodity'),chimeimpact(),.4),(a('commodity')+.05,metal(),.24),(a('commodity')+.42,click(),.5),
(a('wall')-.2,rocket(1.4),.2),(a('wall'),kick(),.35),(a('wall')+.55,bigpop(),.22),
*[(a('seven')+i*.08,marimba(523*1.122**i),.24) for i in range(7)],(a('spot'),trickle(1.8),.2),(a('etfs'),gloop(.9),.2),(a('almost')-.1,ticks(1.0,16,2200),.18),(a('billion'),chaching(),.34),(a('billion')+.05,choir(1.2),.14),
(a('blackrock')-.3,tapestop(.45),.18),(a('blackrock'),deephit(),.38),(a('blackrock')+.35,tickclock(1.2),.13),(a('filed')-.7,heartbeat(),.24),(a('filed'),buzz(),.3),(a('filed')+.02,thud(),.3),
(a('goldman')-.22,whip(),.2),(a('goldman'),bigriser(1.9),.15),(a('holder')-.35,slidewhistle(),.14),(a('holder')+.05,ding(1568),.28),(a('holder')+.08,arp([523,659,784,1046],.09),.24),
(a('ripple')-.25,lowswoosh(),.22),(a('raised'),hum(1.6),.17),(a('five'),ticks(1.2,18,1900),.16),(a('five')+.2,flap(1.4),.2),(a('citadel'),blop(),.3),(a('citadel')+.05,coinseq(6),.2),(a('fortress'),kick(),.3),(a('fortress')+.05,chaching(),.2),
(a('stablecoin')-.6,glide(.8),.16),*[(a('stablecoin')-.4+i*.17,clink(1500+i*110),.14) for i in range(14)],(a('two',2)-.5,upriser(.55),.18),(a('two',2),shatter(),.2),(a('two',2),bigpop(),.34),
(a('every')-.25,tapestop(.5),.17),(a('every')+.1,tremrumble(1.0),.14),(a('every')+.2,icecrack(),.3),*[(a('hated')-.4+i*.24+.45,poof(),.18) for i in range(4)],(a('cheap'),ding(1175),.26),(a('cheap')+.02,pluck2(),.2),
(a('and',5),heartbeat(),.35),(a('most'),icecrack(),.34),(a('make')-1.0,bigriser(1.0),.24),(a('make'),shatter(),.34),(a('make'),boom(),.42),(a('make')+.05,rocket(1.6),.26),(a('make')+.15,crackles(1.7),.15),(a('comebacks'),chimeimpact(),.34),
(a('so')-.15,lowswoosh(),.2),(a('so'),drumroll(.7),.16),(a('bull'),clap(),.3),(a('bear',2),deephit(),.36),(a('tell'),taps(1.4),.2),(a('comments'),outro(),.3)]
seen={}
for t,s,g in C:
    k=len(s); n=seen.get(k,0); seen[k]=n+1
    if n>=2 and len(s)>int(.1*SR):  # repeats get another pitch each time
        f=(0.68,1.42,0.82,1.2,0.58,1.65)[(n-2)%6]; s=np.interp(np.arange(0,len(s)-1,f),np.arange(len(s)),s)
    add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
