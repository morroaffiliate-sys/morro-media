exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,zap(),.2),(.5,shatter(),.38),(.5,boom(),.32),(.75,metal(),.2),(a('here')-.2,blop(),.14),(a('why'),blop(),.14),
(a('with')-.3,whip(),.2),(a('ten'),kick(),.3),(a('leverage'),glide(.8),.16),(a('control')-.3,clink(900),.16),(a('ten',2)-.3,coinseq(6),.18),
(a('so')-.3,flash(),.18),(a('drop')-.2,wahfall(1.4),.22),(a('under'),alarmblip(),.12),(a('margin'),buzz(),.26),(a('margin'),poof(),.2),
(a('exchange')-.3,lowswoosh(),.2),(a('closes'),click(),.3),(a('automatically'),shatter(),.24),(a('liquidation')-.1,thud(),.4),
(a('and')-.3,tapestop(.5),.2),(a('trap'),deephit(),.3),*[(a('forced')+i*.55,poof(),.16) for i in range(4)],(a('drops'),dive(.6),.16),
(a('chain')-.35,whip(),.2),*[(a('chain')-.2+i*.24,kick() if i%2 else boom(),.14) for i in range(6)],(a('crashes')-.2,dive(.8),.2),(a('fast'),zap(),.2),
(a('use')-.3,flap(.6),.16),(a('less'),confirm(),.2),(a('stop'),clink(1600),.2),(a('risk'),ding(1318),.2),
(a('have')-.35,lowswoosh(),.2),(a('liquidated',2),kick(),.3),(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
