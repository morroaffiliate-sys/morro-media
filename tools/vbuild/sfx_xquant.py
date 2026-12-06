exec(open('/tmp/vbuild/sfxhead.py').read())
C=[(0,zap(),.22),(.1,deephit(),.35),(.6,beam(1.2),.18),(.9,alarmblip(),.12),(a('steal'),thud(),.3),
(a('nsa')-.3,whip(),.2),(a('nsa'),metal(),.24),(a('warned'),alarmblip(),.14),(a('ai'),blop(),.2),(a('quantum'),sparkle2(1.0),.16),(a('encryption')-.1,icecrack(),.3),(a('crypto')-.15,flash(),.2),(a('crypto'),dive(.9),.24),(a('crashed'),boom(),.4),
(a('here')-.3,lowswoosh(),.2),(a('wallet'),clink(1200),.2),(a('private'),chimeimpact(),.22),(a('powerful')-.2,swell(1.4),.16),(a('work')-.2,ticks(1.6,14,3000),.16),(a('theory'),glide(.8),.14),
(a('but')-.25,tapestop(.5),.2),(a('exist'),buzz(),.24),(a('us')-.2,whip(),.18),(a('us'),choir(1.2),.12),(a('no'),confirm(),.26),
(a('ripple')-.3,lowswoosh(),.2),(a('speeding'),upriser(1.2),.2),(a('plans'),ding(1568),.22),
(a('so')-.25,flash(),.18),(a('panic'),kick(),.3),(a('sell'),buzz(),.2),(a('never')-.3,whip(),.2),(a('never'),deephit(),.34),*[(a('never')-.2+i*.16,click(),.12) for i in range(12) if i%2==0],(a('promise'),zap(),.18),(a('danger')-.15,thud(),.4),(a('danger'),tremrumble(.8),.2),
(a('follow')-.25,chimeimpact(),.2),(a('follow'),outro(),.28)]
exec(open('/tmp/vbuild/sfxtail.py').read())
