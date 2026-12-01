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
C=[(a('xrp'),deephit(),.4),(a('down'),wahfall(1.3),.24),(a('seventy'),thud(),.42),(a('and')-.3,revcym(.5),.2),(a('and'),chimeimpact(),.36),(a('exactly'),beam(1.4),.14),
(a('the')-.2,whip(),.22),(a('war'),metal(),.28),(a('war')+.4,zap(),.16),(a('over'),shatter(),.34),(a('regulators'),scribble(1.4),.2),(a('commodity'),confirm(),.3),(a('commodity'),boom(),.26),
(a('wall')-.25,lowswoosh(),.2),(a('wall'),kick(),.4),(a('seven'),coinseq(6),.2),(a('etfs'),bubbles(8,420),.24),(a('two')-.35,ticks(.9,16,2200),.18),(a('billion'),chaching(),.3),
(a('blackrock')-.3,flash(),.2),(a('blackrock'),deephit(),.38),(a('blackrock')+.3,tickclock(1.4),.14),(a('filed'),clap(),.3),
(a('goldman')-.25,whip(),.2),(a('biggest')-.6,upriser(1.0),.22),(a('holder'),bigpop(),.34),
(a('ripple')-.3,blop(),.3),(a('five')-.25,ticks(1.2,18,1900),.16),(a('citadel'),marimba(784),.36),(a('fortress'),marimba(1046),.36),(a('citadel')+.2,trickle(1.6),.14),(a('stablecoin')-.3,glide(1.0),.18),(a('stablecoin')+.55,ding(1568),.26),(a('passed')-.3,arp([523.3,659.3,784,1046.5],.09),.24),(a('two',2),chimeimpact(),.3),
(a('every')-.3,tapestop(.6),.2),(a('every'),tremrumble(1.2),.16),*[(a('hated')-.2+i*.16,blop(),.16) for i in range(3)],(a('cheap'),clap(),.24),(a('most')-.2,heartbeat(),.3),(a('comebacks')-1.6,bigriser(1.6),.22),(a('comebacks'),rocket(1.5),.22),(a('comebacks'),boom(),.3),(a('comebacks')+.15,crackles(1.8),.16),
(a('so')-.3,lowswoosh(),.2),(a('bull'),kick(),.34),(a('bear',2),thud(),.36),(a('comments')-.5,bubbles(8,600),.18),
(a('comment')-.3,flap(.7),.14),(a('top'),taps(1.4),.24),(a('ten')+.75,dive(.5) [::-1].copy(),.18),(a('ten')-.2,sparkle2(1.3),.18),(a('coins'),coinseq(5),.14),(a('cycle'),outro(),.34)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
