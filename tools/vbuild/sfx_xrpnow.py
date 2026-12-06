exec(open('/tmp/vbuild/sfxlib.py').read())
WD=json.load(open('words.json'))
def a(w,n=1):
    k=0
    for tt,ww in WD:
        if ''.join(c for c in ww.lower() if c.isalnum())==w:
            k+=1
            if k==n:return tt
    raise Exception(w)
C=[(0,lowswoosh(),.3),(0.1,dive(1.1) if 'dive' in dir() else wahfall(1.1),.3),(1.15,boom(),.45),(1.15,shatter(),.3),
(a('the')-.2,tapestop(.5),.2),(a('the')+.1,tickclock(1.0),.16),(a('november'),deephit(),.3),(a('longs')-.2,whip(),.2),*[(a('longs')+.45+i*.11,poof(),.12) for i in range(0,8,2)],(a('panic'),alarmblip(),.16),(a('panic'),tremrumble(.8),.2),
(a('then')-.2,lowswoosh(),.2),(a('buyers'),upriser(1.0),.2),(a('seventythree'),confirm(),.26),(a('but')-.15,flap(.6),.16),(a('bounce'),blop(),.22),(a('bounce')+.35,blop(),.16),(a('reversal')+.1,buzz(),.24),
(a('zone')-.3,flash(),.2),(a('zone'),chimeimpact(),.22),(a('get'),glide(.9),.18),(a('bulls'),ding(1568),.2),(a('get',2),wahfall(1.0),.2),(a('rejected'),thud(),.36),
(a('bitcoin')-.3,swell(1.4),.16),(a('bitcoin'),clink(900),.22),(a('dont')-.3,whip(),.2),(a('guess'),zap(),.2),(a('guess')+.4,buzz(),.18),(a('wait')-.2,flap(.6),.16),(a('wait'),ticks(1.2,10,2600),.16),(a('prove')+.2,confirm(),.24),
(a('bull')-.6,lowswoosh(),.2),(a('bull'),kick(),.34),(a('bear'),deephit(),.3),(a('tell'),bubbles(6,520),.18),(a('follow')-.25,sparkle(1.0) if 'sparkle' in dir() else chimeimpact(),.2),(a('follow'),outro(),.28)]
for t,s,g in C: add(s,max(0,t-0.3),g)
mix=np.tanh(mix)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('sfx ok',len(C))
