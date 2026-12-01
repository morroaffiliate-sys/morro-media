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
C=[(a('xrp'),deephit(),.4),*[(a('army')+i*.28,kick(),.22) for i in range(3)],(a('hate'),zap(),.26),(a('hate'),buzz(),.24),
(a('yes')-.3,whip(),.2),(a('down'),wahfall(1.3),.22),(a('bear'),thud(),.4),(a('everything'),dive(.6),.2),(a('thats'),tapestop(.6),.18),(a('problem',2),heartbeat(),.3),(a('coin'),chimeimpact(),.34),(a('coin')-.5,beam(1.0),.12),
(a('all')-.3,lowswoosh(),.2),(a('all'),metal(),.26),(a('hundred')-.3,ticks(1.3,16,2100),.17),(a('created'),tremrumble(1.4),.14),(a('created')+.2,trickle(2.0),.12),(a('mining'),buzz(),.22),(a('staking'),icecrack(),.24),(a('printed'),bigpop(),.36),(a('printed')+.1,coinseq(6),.16),
(a('ripple')-.3,whip(),.2),(a('ripple'),kick(),.36),(a('thirty')-.3,tickclock(1.2),.15),(a('unlocks'),glide(1.2),.2),(a('unlocks')+.1,metal(),.18),(a('every'),alarmblip(),.16),
(a('ripple',2)-.3,flash(),.18),(a('ripple',2),thud(),.36),(a('stablecoin'),ding(1318),.26),(a('payments'),confirm(),.24),(a('why'),wobble(1.2),.18),(a('need'),shatter(),.36),
(a('heres')-.3,revcym(.5),.18),(a('heres'),deephit(),.38),(a('crypto'),marimba(659),.3),(a('banks'),buzz(),.24),(a('ripple',3)-.3,glide(1.0),.16),(a('ripple',3)+.25,boom(),.32),(a('national'),clap(),.26),
(a('banks',2)-.3,lowswoosh(),.18),(a('banks',2),arp([392,523.3,659.3],.12),.24),(a('love'),sparkle2(1.0),.2),(a('touch'),icecrack(),.26),
(a('network')-.3,whip(),.18),(a('network'),sparkle2(1.2,1400,3000),.16),(a('validator'),hum(1.4),.12),(a('ripple',5),bombdrop(1.0),.22),(a('decentralized')-.3,revcym(.5),.18),(a('sure'),thud(),.38),(a('sure')+.1,shatter(),.22),
(a('great')-.25,lowswoosh(),.18),(a('company'),choir(1.6),.24),(a('coin',2),dive(.6),.22),
(a('bull')-.25,flap(.6),.14),(a('bull'),kick(),.3),(a('bear',2),deephit(),.32),(a('comments')-.5,bubbles(8,600),.18),
(a('top'),taps(1.4),.24),(a('ten')+.75,flash(),.2),(a('ten')-.2,sparkle2(1.3),.18),(a('coins'),chaching(),.22),(a('cycle'),outro(),.34)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
