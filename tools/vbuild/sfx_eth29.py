exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.26),(.4,swell(1.5),.16),(.6,beam(1.0),.12),(a('twentynine'),chimeimpact(),.26),(a('play'),flap(.6),.14),
(a('right')-.3,whip(),.2),(a('right'),wahfall(1.2),.2),(a('thirteen'),thud(),.32),
(a('still')-.3,lowswoosh(),.2),(a('stablecoins')-.1,clink(1300),.18),(a('stablecoins')+.15,clink(1600),.16),(a('tokenized'),blop(),.18),(a('tokenized')+.2,blop(),.14),(a('decentralized'),sparkle2(1.0),.14),
(a('but')-.25,tapestop(.5),.2),*[(a('competition')-.2+i*.12,zap(),.1) for i in range(0,4,2)],(a('real'),deephit(),.32),
(a('bear')-.3,whip(),.18),(a('nine'),wahfall(.8),.2),(a('base'),upriser(.9),.16),(a('five'),ding(1175),.2),(a('bull'),bigriser(1.0) if 'bigriser' in dir() else upriser(1.0),.2),(a('ten'),boom(),.3),(a('ten')+.2,sparkle2(1.2),.14),
(a('i')-.3,flash(),.16),(a('hold'),coinseq(4),.16),(a('week'),buzz(),.18),(a('cycle'),confirm(),.22),
(a('these')-.3,lowswoosh(),.18),(a('only'),heartbeat(),.36),(a('pain'),tremrumble(.8),.18),
(a('bull',2)-.5,lowswoosh(),.2),(a('bull',2),kick(),.32),(a('bear',2),deephit(),.3),(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
