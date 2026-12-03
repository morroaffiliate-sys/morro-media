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

C=[(.32,splash(),.36),(.32,thud(),.3),(.0,drumroll(.9),.2),(.05,whip(),.22),(a('army')-.1,clap(),.2),*[(a('army')+i*.2,thud(),.14) for i in range(4)],
(a('hate')-.28,slidewhistle(),.13),(a('hate'),splash(),.38),(a('hate'),thud(),.34),(a('hate')+.28,blop(),.4),(a('hate')+.3,splash(),.2),(a('video'),pop_(),.34),(a('video')+.25,poof(),.26),
(a('yes')-.15,lowswoosh(),.22),(a('price'),wahfall(1.3),.2),(a('but'),ticks(2.4,12,900),.2),(a('market'),buzz(),.26),(a('everything'),dive(.8),.22),(a('down',2),boom(),.34),
(a('thats')-.2,whip(),.2),(a('not',1),confirm(),.12),(a('problem')+.2,scribble(.8),.12),(a('problem',2)-.2,beam(1.2),.16),(a('coin'),heartbeat(),.3),(a('itself')-.4,revcym(.4),.2),(a('itself'),shatter(),.34),(a('itself'),deephit(),.4),
(a('all')-.2,metal(),.18),(a('all'),ticks(1.1,22,2400),.18),*[(a('all')+i*.36,click(),.4) for i in range(12)],(a('billion'),chaching(),.3),(a('billion')+.05,coinseq(6),.22),(a('billion')+.9,trickle(2.0),.22),(a('one',2)-.15,ding(1568),.2),
(a('mining')-.2,blop(),.28),(a('mining')+.05,metal(),.2),(a('staking')-.2,marimba(520),.3),(a('staking')+.05,buzz(),.22),(a('just')-.1,upriser(.7),.18),(a('printed'),chimeimpact(),.34),(a('printed'),clap(),.3),
(a('ripple')-.2,lowswoosh(),.22),(a('holds'),liquid(),.22),(a('thirty'),bigpop(),.24),(a('unlocks')-.1,scribble(.6),.2),(a('unlocks'),tremrumble(1.2),.24),(a('unlocks')+.4,splash(),.34),(a('unlocks')+.5,gloop(1.8),.26),*[(a('month')-.6+i*.12,flap(.18),.2) for i in range(8)],(a('month'),deephit(),.3),
(a('ripple',2)-.2,whip(),.2),(a('stablecoin'),ding(1175),.24),(a('stablecoin')+.1,glide(1.2),.15),(a('payments'),arp([523,659,784],.09),.2),(a('why'),bigriser(1.1),.18),(a('need')-.25,thud(),.5),(a('need')-.25,zap(),.18),(a('need'),slidewhistle()[::-1].copy(),.18),(a('need')+.48,splash(),.36),(a('need')+.55,bubbles(9,420),.18),
(a('real')-.2,hum(1.0),.16),(a('crypto'),sparkle2(1.0),.14),(a('built')+.35,shatter(),.26),(a('built')+.4,metal(),.2),(a('banks'),buzz(),.2),
(a('ripple',3)-.2,boom(),.3),*[(a('ripple',3)-.2+i*(a('us')-a('ripple',3)+.2)/8,marimba(330*1.122**i),.3) for i in range(8)],(a('us'),flash(),.18),(a('trust'),zap(),.14),(a('bank'),choir(1.4),.18),(a('bank'),kick(),.34),
(a('love')-.5,blop(),.2),*[(a('love')-.1+i*.18,pluck2(),.13) for i in range(2)],(a('love')+.5,bubbles(6,900),.12),(a('but',2),tapestop(.5),.2),(a('never'),beam(.9),.18),(a('touch'),metal(),.3),(a('touch')+.03,dive(.5),.2),
(a('and',4)-.15,lowswoosh(),.2),(a('list')-.35,rocket(.7),.12),*[(a('list')-.1+i*.14,clink(1800+i*160),.2) for i in range(5)],(a('from'),upriser(.9),.14),(a('foundation'),wobble(1.4),.18),(a('decentralized'),alarmblip(),.2),(a('yeah'),wahfall(.9),.13),(a('sure'),thud(),.4),(a('sure')+.02,honk(),.28),
(a('great')-.2,whip(),.2),(a('company'),confirm(),.28),(a('company')+.2,clink(1200),.2),(a('great',2),tickclock(.8),.14),(a('coin',2),deephit(),.38),(a('coin',2)+.05,ding(880),.18),
(a('bull')-.1,clap(),.28),(a('bear',2),kick(),.4),(a('fight')-.5,drumroll(.55),.24),(a('fight')+.12,boom(),.46),(a('fight')+.12,shatter(),.2),(a('out'),taps(1.4),.18),(a('comments'),outro(),.3)]
seen={}
for t,s,g in C:
    k=len(s); n=seen.get(k,0); seen[k]=n+1
    if n>=2 and len(s)>int(.1*SR):  # repeats get another pitch each time
        f=(0.68,1.42,0.82,1.2,0.58,1.65)[(n-2)%6]; s=np.interp(np.arange(0,len(s)-1,f),np.arange(len(s)),s)
    add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
