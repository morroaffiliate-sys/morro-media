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
C=[(.12,lowswoosh(),.3),(.45,thud(),.55),(.45,metal(),.26),(a('that'),tickclock(1.2),.18),(a('quantum'),ticks(2.1,9,2400),.18),(a('crack')-.5,upriser(.65),.2),(a('crack')+.15,shatter(),.4),(a('crack')+.15,boom(),.3),
(a('estimate')-.25,whip(),.22),(a('google'),confirm(),.26),(a('block')-.3,clink(),.24),(a('block'),ticks(1.1,12,1800),.16),(a('ten'),ding(1568),.24),
(a('so')-.2,lowswoosh(),.24),(a('thief'),zap(),.22),(a('while'),heartbeat(),.34),(a('waiting')-.3,glide(.8),.18),(a('waiting')+.2,thud(),.4),
(a('catch')-.35,tapestop(.55),.24),(a('catch'),deephit(),.4),(a('half')-.5,sparkle2(1.3),.18),(a('half'),slot(1.0),.14),(a('todays'),blop(),.28),(a('thousand'),ding(1175),.22),(a('but')-.1,flash(),.24),(a('nine',2),chimeimpact(),.26),(a('falling')-.1,wahfall(1.2),.22),
(a('around',2)-.3,whip(),.2),(a('around',2),bubbles(9,520),.2),(a('six')-.2,coinseq(6),.18),(a('public'),alarmblip(),.12),(a('including')-.2,revcym(.7),.2),(a('satoshi'),boom(),.34),(a('satoshi')+.1,trickle(1.4),.14),
(a('developers')-.2,flap(.6),.18),(a('radical'),clink(1900),.22),(a('move'),tickclock(1.2),.16),(a('move')+.5,confirm(),.2),(a('frozen')-.2,icecrack(),.4),(a('forever'),choir(1.4),.14),
*[(a('people')+i*.14,blop(),.15) for i in range(2)],(a('people')+.35,taps(1.4),.2),(a('furious'),buzz(),.34),(a('furious'),tremrumble(.9),.2),
(a('so',2)-.2,flap(.6),.16),(a('freeze')-.15,icecrack(),.26),(a('hacker')-.2,zap(),.2),(a('hacker'),kick(),.36),(a('comments')-.5,bubbles(6,640),.18),(a('comments'),outro(),.3)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
