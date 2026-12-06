exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,lowswoosh(),.26),(.1,glide(1.2),.14),(a('thousand')-.3,chaching(),.26),*[(a('bottom')-.4+i*.15,blop(),.18) for i in range(3)],
(a('fifteen')-.3,whip(),.2),(a('fifteen'),kick(),.3),(a('seventy'),clink(1500),.18),(a('fifty')-.6,slot(1.0),.16),(a('fifty'),bigpop() if 'bigpop' in dir() else boom(),.3),(a('fifty')+.1,trickle(1.2),.14),
(a('eighteen')-.3,whip(),.2),(a('eighteen'),kick(),.3),(a('thirtytwo'),clink(1300),.18),(a('thirteen')-.6,ticks(1.0,10,2400),.14),(a('thirteen'),chaching(),.24),
(a('twentytwo')-.35,flash(),.2),(a('twentytwo'),kick(),.3),(a('fifteen',2),clink(1100),.18),(a('three')-.6,ticks(1.0,8,2000),.14),(a('three'),ding(1046),.2),(a('crash'),thud(),.3),
(a('catch')-.3,tapestop(.5),.2),(a('catch'),deephit(),.3),*[(a('bottoms')-.5+i*.25,thud(),.2) for i in range(3)],(a('finished'),metal(),.2),
(a('nobody')-.3,lowswoosh(),.18),(a('bell'),clink(700),.2),(a('bell')+.1,buzz(),.14),(a('past'),glide(.9),.12),
(a('best')-.4,swell(1.6),.16),(a('best'),heartbeat(),.3),(a('good'),chimeimpact(),.22),(a('follow')-.25,sparkle2(1.0),.14),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
