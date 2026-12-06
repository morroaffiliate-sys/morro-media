exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.26),(.1,swell(1.6),.16),(.3,ticks(1.2,6,1800),.14),(a('twentynine'),chimeimpact(),.26),(a('twentynine'),sparkle2(1.0),.14),
(a('today')-.3,whip(),.2),(a('seventyfour'),blop(),.22),(a('far'),upriser(1.0),.18),(a('high'),ding(1318),.2),
(a('if')-.3,flap(.6),.16),(a('if'),deephit(),.28),(a('stalls'),buzz(),.18),(a('fifty'),wahfall(.9),.22),(a('fifty')+.4,thud(),.3),
(a('if',2)-.3,whip(),.2),*[(a('institutions')-.2+i*.15,clink(1000+i*250),.14) for i in range(3)],(a('three',2),chaching(),.26),
(a('everything')-.4,flash(),.2),(a('lines'),rocket(1.2) if 'rocket' in dir() else upriser(1.2),.22),(a('eight'),boom(),.3),(a('eight')+.2,sparkle2(1.3),.16),
(a('last')-.3,tapestop(.5),.18),(a('lot'),taps(1.4),.16),(a('scenarios'),glide(.8),.14),(a('have')-.3,lowswoosh(),.18),*[(a('three',3)-.3+i*.18,click(),.2) for i in range(3)],(a('plan'),confirm(),.22),
(a('which')-.3,flap(.6),.16),(a('which'),bubbles(4,600),.16),(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
