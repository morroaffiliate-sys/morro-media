import sys,json,os
sys.path.insert(0,'/tmp/vb3')
from make import resolve
n,DUR=sys.argv[1],float(sys.argv[2]); os.chdir(f'/tmp/vb3/{n}'); sys.argv=[sys.argv[0],str(DUR)]
exec(open('/tmp/vbuild/sfxlib.py').read())
import random
beats,W=resolve(n); random.seed(hash(n)%1000)
used={}
def pick(pool):
    random.shuffle(pool)
    pool.sort(key=lambda k:used.get(k,0))
    k=pool[0]; used[k]=used.get(k,0)+1; return k
F={'boom':boom,'deephit':deephit,'thud':thud,'bigpop':bigpop,'chimeimpact':chimeimpact,'kick':kick,'clap':clap,
 'whip':whip,'lowswoosh':lowswoosh,'flap':lambda:flap(.6),'tapestop':lambda:tapestop(.5),'glide':lambda:glide(.8),'revcym':lambda:revcym(.6),
 'sparkle':lambda:sparkle2(1.0),'blop':blop,'clink':lambda:clink(1800),'ding':lambda:ding(1318),'confirm':confirm,'pluck':pluck2,'marimba':lambda:marimba(660),'click':click,
 'up1':lambda:upriser(1.2),'up2':lambda:rocket(1.2),'up3':lambda:bigriser(1.4),'dn1':lambda:dive(.8),'dn2':lambda:wahfall(1.2),'dn3':lambda:bombdrop(1.2),
 'ice':icecrack,'shatter':shatter,'metal':metal,'alarm':alarmblip,'buzz':buzz,'zap':zap,'coins':lambda:coinseq(6),'cash':chaching,'bubbles':lambda:bubbles(6,520),
 'poof':poof,'flash':flash,'heart':heartbeat,'tick':lambda:tickclock(1.0),'beam':lambda:beam(1.0),'slot':lambda:slot(1.4),'trem':tremrumble,'hum':lambda:hum(2.0)}
C=[]
def cue(t,k,g):C.append((max(0,t-.3),F[k](),g))
WH=['whip','lowswoosh','flap','tapestop','glide','revcym']
HIT=['boom','deephit','thud','bigpop','kick','clap']
UI=['ding','confirm','pluck','marimba','click','blop','clink']
for i,b in enumerate(beats):
    s,ty,p=b['s'],b['ty'],b['p'];ts=[x for x in p.get('ts',[]) if x]
    if i==0:
        cue(0,'zap',.22);cue(.15,'deephit',.4);cue(.15,'flash',.22);cue(.3,'trem',.2)
    else:cue(s,pick(WH[:]),.2)
    if ty=='slam' and i>0:cue(s+.12,pick(HIT[:]),.32)
    if ty=='slam':[cue(x,pick(UI[:]),.16) for x in ts[:1]]
    if ty=='count':
        d=p.get('d',1.4);cue(s+.1,'tick',.12);cue(s+.1+d,'cash' if p.get('money') else pick(['ding','confirm','bigpop']),.22)
    if ty in('logo','coins'):cue(s+.05,pick(['sparkle','beam','slot']),.16);[cue(x,pick(UI[:]),.15) for x in ts[:2]]
    if ty=='coins':cue(s+.2,'coins',.18)
    if ty=='chart':
        dr=p.get('dir','up');cue(s+.1,pick(['up1','up2','up3']) if dr in('up','pump') else pick(['dn1','dn2','dn3']),.2)
        if dr=='crash':cue(s+.9,'boom',.3)
    if ty in('list','bars','rr','levels'):[cue(x,pick(UI[:]),.17) for x in ts]
    if ty=='list' and not ts:cue(s+.3,'confirm',.17)
    if ty=='date':cue(s+.1,'flap',.18);[cue(x,'click',.18) for x in ts[:1]]
    if ty=='crack':h=ts[0] if ts else s+.8;cue(h,pick(['ice','shatter']),.3);cue(h+.35,'poof',.2)
    if ty=='lock':cue(s+.1,'metal',.2);[cue(x,'click',.25) for x in ts[:1] if p.get('open')]
    if ty=='warn':cue(s+.05,'alarm',.16);cue(s+.4,'buzz',.18)
    if ty=='animal':cue(s+.2,'trem',.22);cue(s+.3,pick(HIT[:]),.3)
    if ty=='gauge':cue(s+.2,'glide',.16);cue(s+1.3,'ding',.16)
    if ty=='vs':cue(ts[0]+.35 if ts else s+.9,'clap',.26)
    if ty=='drive':cue(s+.1,'metal',.18);[cue(x,'thud',.25) for x in ts[:1] if p.get('bin')]
    if ty=='person':[cue(x,'deephit' if p.get('bars') else 'blop',.25) for x in ts[:1]];cue(s+.2,'heart',.14)
    if ty=='drain':cue(s+.4,'dn2',.18)
    if ty=='cta':cue(ts[0] if ts else s+1,'bubbles',.16)
    if ty=='follow':cue(s+.1,'chimeimpact',.2);cue(s+.2,'outro',.28) if False else None
fl=[b for b in beats if b['ty']=='follow']
if fl:C.append((max(0,fl[0]['s']-.1),outro(),.28))
for t,sg,g in C: add(sg,t,g)
mix=np.tanh(mix)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('sfx ok',len(C))
