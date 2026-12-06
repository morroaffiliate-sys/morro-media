exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.26),(.2,clap(),.2) if 'clap' in dir() else (.2,blop(),.2),(.5,upriser(1.2),.18),(a('winner'),chimeimpact(),.26),(a('winner')+.1,sparkle2(1.0),.14),(a('cycle'),blop(),.16),
(a('it')-.3,whip(),.2),(a('fiftyfive'),thud(),.3),(a('ninety')-.6,upriser(1.0),.16),(a('ninety'),wahfall(1.0),.22),
(a('sui',2)-.3,lowswoosh(),.2),*[(a('built')-.3+i*.12,blop(),.14) for i in range(3)],(a('meta'),clink(1400),.18),(a('speed')-.3,zap(),.2),(a('speed'),whip(),.22),
(a('but')-.25,tapestop(.5),.2),(a('young'),pluck(880) if 'pluck' in dir() else blop(),.18),(a('volatile'),wobble(1.0) if 'wobble' in dir() else tremrumble(.8),.22),(a('rivals'),deephit(),.3),
(a('bear')-.35,flash(),.18),(a('twentyfive'),wahfall(.8),.2),(a('three'),ding(1175),.2),(a('bull'),upriser(1.0),.18),(a('eight'),boom(),.3),(a('eight')+.2,sparkle2(1.2),.14),
(a('i')-.3,flap(.6),.14),(a('buying'),coinseq(4),.16),(a('spot'),clink(1600),.18),(a('lose'),glide(.8),.14),
(a('these')-.3,lowswoosh(),.18),(a('reward'),ding(1568),.18),(a('risk'),deephit(),.3),
(a('would')-.4,whip(),.2),(a('would'),kick(),.3),(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
