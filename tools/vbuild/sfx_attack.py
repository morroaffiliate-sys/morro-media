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
C=[(.0,bigriser(.45),.2),(.42,boom(),.42),(.42,metal(),.3),(a('china'),thud(),.34),(a('destroy')-.2,beam(1.0),.2),(a('destroy'),zap(),.22),
(a('lets')-.2,whip(),.22),(a('play'),click(),.4),(a('governments')-.1,flap(.7),.16),*[(a('seize')+i*.17,clink(1700+i*250),.16) for i in range(2)],(a('seize')+.4,taps(1.4),.22),(a('soil'),thud(),.4),
(a('overnight')-.2,lowswoosh(),.2),(a('overnight'),ticks(2.2,11,2100),.17),(a('percent'),ding(1175),.24),(a('not')-.05,buzz(),.34),(a('enough'),wahfall(.9),.2),
(a('so')-.1,revcym(.6),.18),(a('plug'),coinseq(6),.2),(a('more'),bubbles(10,380),.18),(a('cross')-.3,upriser(1.4),.24),(a('fifty'),boom(),.4),(a('fifty'),alarmblip(),.18),(a('percent',2),tremrumble(.8),.2),
(a('now')-.2,whip(),.2),(a('block'),metal(),.24),(a('rewrite')+.1,shatter(),.3),(a('blocks'),scribble(1.0),.16),(a('spend'),blop(),.26),(a('twice'),blop(),.3),(a('twice')+.15,ding(1568),.2),
(a('but')-.2,lowswoosh(),.2),(a('steal'),upriser(.7),.14),(a('no')-.18,deephit(),.46),(a('print'),slot(1.2),.16),(a('no',2)-.18,deephit(),.46),
(a('network')-.3,sparkle2(1.3),.18),(a('fight'),clap(),.3),(a('change'),click(),.46),(a('change')+.15,confirm(),.26),(a('algorithm'),glide(1.0),.2),
(a('machines',2),dive(.8),.18),(a('expensive'),crackles(1.4),.18),(a('scrap'),icecrack(),.3),(a('scrap')+.05,bombdrop(.9),.16),
(a('but',2)-.2,tapestop(.55),.22),(a('twist'),chimeimpact(),.34),(a('both',2)-.1,flap(.6),.14),(a('both',2)+.25,trickle(1.8),.2),(a('reportedly'),ticks(1.3,16,2600),.15),(a('coins'),chaching(),.28),
(a('would')-.1,revcym(.6),.2),(a('would')+.1,crackles(2.0),.26),(a('burning'),poof(),.34),(a('burning')+.1,wobble(1.2),.14),
(a('so',2)-.3,glide(.6),.18),(a('kill'),heartbeat(),.38),(a('yes'),kick(),.4),(a('never'),choir(1.2),.16),(a('comments')-.5,bubbles(6,640),.18),(a('comments'),outro(),.3)]
for t,s,g in C: add(s,max(0,t-0.15),g)
mix=np.tanh(mix*1.0)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',len(C))
