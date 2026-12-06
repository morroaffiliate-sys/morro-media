exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.24),(.1,flap(.8),.18),(.4,scribble(1.2) if 'scribble' in dir() else ticks(1.2,8,2000),.16),(a('script'),deephit(),.3),
(a('first')-.3,whip(),.18),(a('denial'),kick(),.28),(a('dip'),blop(),.2),
(a('then')-.3,flash(),.2),(a('panic'),alarmblip(),.16),(a('collapse'),dive(.9),.22),(a('news')-.4,flap(1.2),.16),
(a('then',2)-.3,tapestop(.5),.2),(a('capitulation'),boom(),.34),*[(a('people')-.2+i*.2,taps(1.4),.06) for i in range(1)],(a('sell'),coinseq(5),.14),(a('never'),thud(),.3),
(a('then',3)-.3,lowswoosh(),.18),(a('silence')-.2,hum(2.0) if 'hum' in dir() else swell(2.0),.08),
(a('in')-.3,whip(),.18),*[(a('cycles')-.3+i*.3,wahfall(.8),.16) for i in range(3)],(a('recovered')-.4,upriser(1.0),.18),(a('recovered')+.3,ding(1318),.2),
(a('that')-.3,flash(),.16),(a('guarantee'),thud(),.3),(a('question')-.3,swell(1.4),.14),(a('still'),confirm(),.22),
(a('which')-.35,whip(),.18),*[(a('which')-.3+i*.12,blop(),.14) for i in range(4)],(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
