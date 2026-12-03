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
C=[(.0,dive(.6),.2),(.2,wahfall(1.0),.2),(.5,boom(),.42),(a('half')+.15,shatter(),.38),(a('half')+.15,metal(),.2),(a('value'),glide(.8),.18),
(a('so')-.2,whip(),.22),(a('so'),bubbles(5,420),.2),(a('bottom')-.3,kick(),.36),(a('i')-.1,tapestop(.5),.2),(a('think'),buzz(),.28),(a('think'),icecrack(),.34),(a('think')+.15,bombdrop(1.1),.18),
(a('yes'),confirm(),.24),(a('yes')+.22,ding(1175),.18),(a('yes')+.44,ding(1568),.18),(a('price')-.2,lowswoosh(),.2),(a('below'),glide(1.0),.2),(a('average'),clink(),.22),
(a('leveraged')-.2,taps(1.4),.2),(a('wiped'),shatter(),.36),(a('wiped'),zap(),.2),(a('wiped')+.1,crackles(1.2),.14),(a('everyone'),heartbeat(),.4),(a('scared'),tremrumble(1.0),.2),
(a('but')-.2,flap(.6),.16),(a('history'),tickclock(1.1),.16),(a('eighteen')-.2,wahfall(1.4),.2),(a('eighty'),thud(),.46),(a('two',2)-.2,dive(1.2),.18),(a('seventy'),thud(),.4),(a('this',2)-.1,upriser(.8),.16),(a('fifty'),clap(),.26),(a('fifty')+.35,scribble(.7),.18),
(a('and')-.1,whip(),.2),(a('etfs'),deephit(),.34),(a('worst'),alarmblip(),.13),(a('six')-.3,ticks(1.3,16,2000),.18),(a('six'),coinseq(6),.2),(a('walked'),chaching(),.28),
(a('so',3)-.2,revcym(.7),.2),(a('take'),click(),.4),(a('stay'),deephit(),.4),(a('fifty',2)-.1,beam(1.0),.16),(a('taken'),chimeimpact(),.3),
(a('and',2)-.2,hum(1.8),.2),(a('swan')-.2,flap(1.2),.24),(a('shock'),flash(),.26),(a('shock')+.1,choir(1.2),.1),(a('see')-.1,bigriser(.9),.18),(a('forty'),boom(),.36),(a('forty'),bigpop(),.22),
(a('agree')-.2,lowswoosh(),.2),(a('agree'),marimba(784),.3),(a('wrong')-.5,marimba(1046),.3),(a('comments')-.5,bubbles(6,640),.18),(a('comments'),outro(),.3)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
