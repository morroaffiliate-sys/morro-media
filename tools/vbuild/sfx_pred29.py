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
C=[(.0,boom(),.34),(.06,whip(),.24),(a('screenshot')+.3,shutter(),.55),(a('predictions')-.1,bigriser(1.4),.2),(a('twenty'),ticks(.8,18,2400),.2),(a('nine'),chimeimpact(),.34),
(a('bitcoin')-.2,lowswoosh(),.22),(a('under'),ticks(.8,14,2000),.16),(a('target'),rocket(1.5),.34),(a('two'),upriser(.7),.16),(a('thousand',2),boom(),.42),(a('thousand',2)+.05,chaching(),.3),(a('thousand',2)+.3,crackles(1.2),.18),
(a('ethereum')-.15,sparkle2(1.2),.22),(a('seventeen'),beam(1.0),.14),(a('ten')-.5,hum(.9),.18),(a('ten'),shatter(),.2),(a('ten'),deephit(),.32),(a('eleven'),ding(1568),.24),(a('eleven')+.3,arp([523,659,784,988,1175,1319],.09),.22),
(a('sui')-.1,dive(.45),.14),(a('sui')+.25,splash(),.34),(a('cents')-.5,blop(),.26),(a('see'),liquid(),.22),(a('see'),bubbles(10,320),.2),(a('ten',2),choir(1.2),.17),(a('ten',2),kick(),.34),(a('fifteen'),coinseq(6),.22),
(a('hyperliquid')-.2,gloop(.8),.34),(a('hyperliquid')+.35,splash(),.18),(a('bear'),wahfall(1.0),.2),(a('still'),bigriser(1.2),.17),(a('hundred',3),gloop(.5),.3),(a('hundred',3),confirm(),.28),(a('this',2)-.1,whip(),.2),(a('this',2),liquid(),.22),(a('this',2)+.3,gloop(1.0),.24),(a('number')+.12,poof(),.2),(a('number')+.15,clink(2200),.24),
(a('and')-.1,flap(.7),.22),(a('and')+.05,drumroll(1.0),.22),(a('and')+.35,bubbles(7,500),.14),(a('xrp')+.55,honk(),.5),(a('xrp')+.6,trickle(1.0),.12),(a('sorry'),glide(.7),.16),
(a('not')-.1,slidewhistle(),.18),(a('not')+.72,pop_(),.55),(a('not',2)-.1,blop(),.24),(a('not',2)+.8,pop_(),.55),(a('five')-.55,drumroll(.55),.26),(a('five'),chimeimpact(),.36),(a('five')+.02,honk(),.3),(a('five',2),chaching(),.24),
(a('low')-.35,tapestop(.4),.14),(a('low')-.2,clap(),.26),(a('low'),pluck2(),.2),(a('high'),ding(1175),.22),(a('tell'),taps(1.4),.2),(a('comments'),outro(),.3)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
