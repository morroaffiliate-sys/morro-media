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
C=[(.0,bombdrop(.65),.3),(.42,boom(),.42),(.42,thud(),.4),(a('cardano'),icecrack(),.24),(a('dead')-.4,upriser(.45),.2),(a('dead')-.05,shatter(),.38),(a('dead'),chimeimpact(),.22),
(a('down')-.3,whip(),.2),(a('down')-.1,wahfall(1.6),.24),(a('ninety'),ticks(1.1,14,1900),.16),(a('high'),thud(),.4),
(a('compare')-.1,lowswoosh(),.2),(a('solana'),blop(),.3),(a('one')-.2,click(),.34),(a('thirteen'),clink(1900),.22),*[(a('thirteen')+i*.2,marimba(520+i*90),.14) for i in range(2)],(a('solana',2)-.1,sparkle2(1.3),.2),(a('solana',2),bubbles(12,640),.2),(a('three')-.7,upriser(.8),.16),(a('three'),kick(),.4),
(a('nine')-.2,taps(1.4),.24),(a('crowd')-.2,glide(1.4),.22),(a('crowd')+.3,trickle(1.5),.14),
(a('but')-.2,revcym(.7),.2),(a('holders'),hum(1.6),.16),(a('network'),heartbeat(),.4),(a('running'),confirm(),.22),
(a('more')-.2,whip(),.2),(a('half'),slot(1.0),.12),(a('staked'),metal(),.24),(a('and',3),coinseq(6),.18),(a('five',2),chaching(),.32),
(a('dead',2)-.3,tapestop(.6),.22),(a('dead',2),deephit(),.36),(a('that')-.15,shatter(),.3),(a('that'),ding(1568),.26),
(a('so')-.2,lowswoosh(),.2),(a('real'),tickclock(1.0),.16),(a('works'),confirm(),.24),(a('whether',2)-.1,flash(),.2),(a('use'),buzz(),.2),(a('use'),deephit(),.28),
(a('sleeping')-.2,flap(.7),.14),(a('sleeping'),choir(1.3),.14),(a('ghost'),wobble(1.2),.22),(a('comments')-.5,bubbles(6,640),.18),(a('comments'),outro(),.3)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
