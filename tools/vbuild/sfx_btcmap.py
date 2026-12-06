exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.3),(.15,deephit(),.35),(.6,flap(1.0),.16),(.8,ticks(1.4,8,2200),.16),
(a('base')-.3,whip(),.2),(a('fortyeight'),ding(1046),.2),(a('broke')-.15,shatter(),.38),(a('broke'),boom(),.3),(a('broke')+.1,dive(.9),.22),(a('fortythree'),thud(),.4),(a('faster'),zap(),.18),
(a('next')-.3,lowswoosh(),.2),(a('thirtyeight'),chimeimpact(),.22),(a('door')-.1,tapestop(.6),.18),(a('door')+.2,metal(),.2),
(a('and')-.25,flash(),.18),(a('max'),heartbeat(),.4),(a('twentyfour')-.1,deephit(),.4),(a('twentyfour'),choir(1.4),.12),
(a('does')-.25,whip(),.18),(a('does'),blop(),.18),(a('no'),kick(),.36),(a('but'),flap(.6),.14),*[(a('know')+i*.22,clink(1700+i*300),.16) for i in range(3)],
(a('thats')-.25,lowswoosh(),.2),*[(a('buy')-.2+i*.15,blop(),.16) for i in range(4)],*[(a('steps')+i*.25,chaching() if i==3 else pluck(660+i*120) if 'pluck' in dir() else clink(),.16) for i in range(4)],(a('once')-.2,buzz(),.22),
(a('plan')-.3,whip(),.2),(a('plan'),confirm(),.22),(a('panic'),poof(),.2),(a('where')-.3,flap(.6),.16),(a('where'),bubbles(4,600),.16),(a('tell'),bubbles(6,520),.16),(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
