import numpy as np, wave
import sys,json
SR=44100; DUR=float(sys.argv[1]); rng=np.random.default_rng(7)
mix=np.zeros(int(SR*DUR))
def T(d): return np.arange(int(d*SR))/SR
def add(sig,t,g): i=int(t*SR); sig=sig[:len(mix)-i]; mix[i:i+len(sig)]+=sig*g
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def hp(x,k): return x-lp(x,k)
def verb(x,mixr=.3,d=(0.031,0.037,0.041,0.043),fb=.6,tail=1.2):
    y=np.concatenate([x,np.zeros(int(tail*SR))]); out=y.copy()*0
    for dl in d:
        n=int(dl*SR); buf=y.copy()
        for i in range(n,len(buf)): buf[i]+=buf[i-n]*fb
        out+=buf
    return y*(1-mixr)+lp(out/len(d),3)*mixr
def adsr(n,a=.005,r=.3): e=np.ones(n);na=max(1,int(a*SR));e[:na]=np.linspace(0,1,na);nr=min(n,int(r*SR));e[-nr:]*=np.linspace(1,0,nr)**2;return e
def sweep(f0,f1,d,shape='exp'):
    t=T(d); f=f0*(f1/f0)**(t/d) if shape=='exp' else f0+(f1-f0)*t/d; return 2*np.pi*np.cumsum(f)/SR
def saw(ph): return 2*((ph/(2*np.pi))%1)-1
# ---- library
def boom(): t=T(1.6); return verb(np.sin(sweep(90,28,1.6))*np.exp(-t*2.2)*1.2+lp(rng.standard_normal(len(t)),30)*np.exp(-t*6),.25)
def metal(): t=T(1.2); s=sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(523,5),(1187,7),(1733,9),(2411,11),(3301,14)]); return verb(s*.5+np.sin(2*np.pi*60*t)*np.exp(-t*8),.35)
def clink(f=2400): t=T(.6); s=sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*(10+m*6)) for m in (1,2.76,5.4)); return s*.5
def swell(d=2.3,f=220): t=T(d); s=sum(saw(2*np.pi*f*r*t)*.2 for r in (1,1.5,2.01)); return lp(s,20)*(t/d)**2*adsr(len(t),.01,.15)
def poof(): t=T(.9); n=lp(rng.standard_normal(len(t)),25); return verb(n*np.exp(-t*6)*2+np.sin(sweep(180,40,.9))*np.exp(-t*7),.3)
def bubbles(n=7,base=500):
    out=np.zeros(int(1.0*SR))
    for i in range(n): t=T(.12); s=np.sin(sweep(base*(1.12**i),base*(1.12**i)*2.2,.12))*np.exp(-t*30); j=int(i*.08*SR); out[j:j+len(s)]+=s*.6
    return out
def arp(notes,step=.11,wave_='pluck'):
    out=np.zeros(int((len(notes)*step+.6)*SR))
    for i,f in enumerate(notes):
        t=T(.5); s=(saw(2*np.pi*f*t)*.3+np.sin(2*np.pi*f*t)*.7)*np.exp(-t*9); s=lp(s,4); j=int(i*step*SR); out[j:j+len(s)]+=s
    return verb(out,.25,tail=.6)
def revcym(d=.7): t=T(d); n=hp(rng.standard_normal(len(t)),4); return n*(t/d)**3*.9
def blop(): t=T(.35); return np.sin(sweep(160,520,.35))*np.exp(-t*12)*.9
def marimba(f): t=T(.5); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*4*t)*np.exp(-t*30))*np.exp(-t*12)
def liquid():
    t=T(.8); n=rng.standard_normal(len(t)); out=np.zeros_like(n); a=0.0
    for i in range(len(n)): k=0.01+0.25*(i/len(n)); a+= k*(n[i]-a); out[i]=a
    return out*np.sin(np.pi*t/.8)**2*3
def chaching(): t=T(1.0); bell=sum(np.sin(2*np.pi*f*t)*np.exp(-t*4) for f in (1318,1568,2093))*.35; click=rng.standard_normal(len(t))*np.exp(-t*80)*.8; return verb(bell+click,.3)
def slot(d=2.2):
    out=np.zeros(int(d*SR)); tt=0;k=0
    while tt<d-.04: t=T(.035); s=np.sin(2*np.pi*(1100+k*30)*t)*np.exp(-t*60); i=int(tt*SR); out[i:i+len(s)]+=s*.7; k+=1; tt+=0.16*(1-tt/d)+0.035
    return out
def chimeimpact(): t=T(2.0); hit=np.sin(sweep(120,35,2.0))*np.exp(-t*3)*1.3; ch=sum(np.sin(2*np.pi*f*t)*np.exp(-t*1.6) for f in (659,831,988,1319))*.25; return verb(hit+ch+lp(rng.standard_normal(len(t)),3)*np.exp(-t*25)*.5,.35)
def whip(): t=T(.35); n=rng.standard_normal(len(t)); return hp(n,3)*np.exp(-((t-.12)/.05)**2)*1.6
def upriser(d=1.5): t=T(d); ph=sweep(220,880,d); s=(saw(ph)*.4+saw(ph*1.26)*.3+saw(ph*1.5)*.3); return lp(s,6)*(t/d)**1.5*adsr(len(t),.01,.05)
def coinseq(n=6):
    out=np.zeros(int(1.8*SR))
    for i in range(n): s=clink(1800+i*220)*.7; j=int(i*.22*SR); out[j:j+len(s)]+=s
    return out
def wahfall(d=1.3): t=T(d); ph=sweep(700,110,d); s=saw(ph)*.5+saw(ph*1.01)*.5; return lp(s,10)*adsr(len(t),.01,.6)*(1+.5*np.sin(2*np.pi*5*t))/1.5
def icecrack():
    t=T(.7); s=rng.standard_normal(len(t))*np.exp(-t*40)*1.2
    for k in range(9): i=int(rng.uniform(0,.15)*SR); s[i:i+250]+=hp(rng.standard_normal(250),2)*1.5
    s+=sum(np.sin(2*np.pi*f*t)*np.exp(-t*20) for f in (3100,4400,5200))*.25
    return verb(s,.2,tail=.4)
def thud(): t=T(.5); return np.sin(sweep(120,45,.5))*np.exp(-t*10)*1.2
def tapestop(d=.6): t=T(d); f=300*(1-t/d)**2+20; ph=2*np.pi*np.cumsum(f)/SR; return saw(ph)*.5*(1-t/d)
def glide(d=1.4): t=T(d); return np.sin(sweep(520,130,d))*adsr(len(t),.05,.5)*.7+np.sin(2*np.pi*55*t)*.3*adsr(len(t),.2,.5)
def choir(d=1.8): t=T(d); s=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*5.5*t)*0.4)*.18 for f in (261.6,329.6,392,523.3,659.3)); return verb(s*adsr(len(t),.08,.8),.35)
def sparkle2(d=1.3,lo=1800,hi=4200,n=16):
    out=np.zeros(int(d*SR))
    for k in range(n): t=T(.2); s=np.sin(2*np.pi*rng.uniform(lo,hi)*t)*np.exp(-t*30); i=int(rng.uniform(0,d-.2)*SR); out[i:i+len(s)]+=s*.45
    return out
def flash(): t=T(.4); return hp(rng.standard_normal(len(t)),2)*np.exp(-t*14)*1.2+np.sin(2*np.pi*3000*t)*np.exp(-t*40)*.3
def scribble(d=1.2):
    out=np.zeros(int(d*SR))
    for k in range(10): t=T(.03); s=hp(rng.standard_normal(len(t)),2)*np.exp(-t*90); i=int(k*d/10*SR); out[i:i+len(s)]+=s*.6
    return out
def hum(d=2.4): t=T(d); return np.sin(sweep(110,330,d))*.4*adsr(len(t),.3,.4)+np.sin(sweep(220,660,d))*.15*adsr(len(t),.3,.4)
def bombdrop(d=1.6): t=T(d); w0=np.sin(sweep(2400,300,d*.7))*.35; wh=np.zeros(len(t)); wh[:len(w0)]=w0; rum=lp(rng.standard_normal(len(t)),60)*np.clip((t-d*.65)/.05,0,1)*np.exp(-np.clip(t-d*.65,0,9)*2.5)*4; return verb(wh+rum,.3)
def deephit(): t=T(.8); return np.sin(sweep(70,40,.8))*np.exp(-t*6)*1.3
def wobble(d=2.4): t=T(d); return saw(2*np.pi*55*t)*(.5+.5*np.sin(2*np.pi*3*t))*.25*adsr(len(t),.2,.5)
def ding(f=1760): t=T(1.2); return verb((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*3)*.6,.3)
def lowswoosh(): t=T(.6); return lp(rng.standard_normal(len(t)),40)*np.sin(np.pi*t/.6)**2*3+np.sin(sweep(80,40,.6))*.4
def pluck2(): return arp([392,523.3],step=.18)
def confirm(): return arp([659.3,987.8],step=.12)
def bigriser(d=1.9): t=T(d); ph=sweep(110,1400,d); s=saw(ph)*.5+saw(ph*1.007)*.5; n=hp(rng.standard_normal(len(t)),3)*(t/d)**2*.4; return (lp(s,5)*.6+n)*(t/d)**2
def dive(d=.5): t=T(d); ph=sweep(1200,60,d); return (saw(ph)*.4+np.sin(ph)*.6)*adsr(len(t),.005,.25)
def tremrumble(d=.75): t=T(d); return lp(rng.standard_normal(len(t)),80)*4*(.5+.5*np.sin(2*np.pi*14*t))*(t/d)
def bigpop(): t=T(1.4); return verb(lp(rng.standard_normal(len(t)),8)*np.exp(-t*9)*2+np.sin(sweep(300,50,.5))[:len(t)] if False else np.concatenate([np.sin(sweep(300,50,.5))*np.exp(-T(.5)*6),np.zeros(len(t)-int(.5*SR))])+lp(rng.standard_normal(len(t)),8)*np.exp(-t*9)*2,.4)
def rocket(d=1.5):
    t=T(d); n=rng.standard_normal(len(t)); out=np.zeros_like(n); a=0.0
    for i in range(len(n)): k=0.02+0.3*(i/len(n)); a+=k*(n[i]-a); out[i]=a
    return out*3*adsr(len(t),.05,.4)+np.sin(2*np.pi*45*t)*.4*adsr(len(t),.05,.4)
def crackles(d=1.8):
    out=np.zeros(int((d+1)*SR))
    for f in range(7):
        st=f*.26; t=T(.6); boomlet=np.sin(sweep(200,60,.3))[:len(t)] if False else None
        pop_=lp(rng.standard_normal(int(.15*SR)),4)*np.exp(-T(.15)*25)*1.5; i=int(st*SR); out[i:i+len(pop_)]+=pop_
        for k in range(12): s=hp(rng.standard_normal(200),2)*.6; j=i+int(rng.uniform(.05,.5)*SR); out[j:j+200]+=s
    return verb(out,.3,tail=.5)
def kick(): t=T(.5); return np.sin(sweep(150,45,.15))[:len(t)] if False else np.concatenate([np.sin(sweep(150,45,.15)),np.sin(2*np.pi*45*T(.35))*np.exp(-T(.35)*8)])*1.1
def clap(): t=T(.4); return verb(hp(rng.standard_normal(len(t)),2)*(np.exp(-t*30)+np.exp(-np.clip(t-.012,0,9)*30)*(t>.012)+np.exp(-np.clip(t-.025,0,9)*20)*(t>.025)),.35,tail=.5)
def trickle(d=2.0):
    out=np.zeros(int(d*SR))
    for k in range(14): s=clink(rng.uniform(2600,3800))*.35; i=int(k*d/14*SR); out[i:i+len(s)]+=s[:len(out)-i]
    return out
def outro(): t=T(1.4); return verb(sum(np.sin(2*np.pi*f*t)*np.exp(-t*2.5) for f in (523.3,659.3,784))*.3+np.sin(2*np.pi*65*t)*np.exp(-t*3)*.5,.4)

def ticks(d,rate=14,f=2200):
    out=np.zeros(int(d*SR));n=int(d*rate)
    for k in range(n): t=T(.03); s=np.sin(2*np.pi*f*t)*np.exp(-t*120); i=int(k/rate*SR); out[i:i+len(s)]+=s*.5
    return out
def tickclock(d=1.0): return ticks(d,22,3200)
def alarmblip(): t=T(.9); f=np.where((t*6).astype(int)%2==0,880,660); return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25*adsr(len(t),.01,.2)
def buzz(): t=T(.35); return lp(saw(2*np.pi*110*t)+saw(2*np.pi*116*t),3)*.4*adsr(len(t),.005,.1)
def zap(): t=T(.6); ph=sweep(3000,80,.6); s=np.sign(np.sin(ph))*.3+rng.standard_normal(len(t))*.3*(rng.random(len(t))>.7); return s*adsr(len(t),.002,.3)
def taps(d=1.4): 
    out=np.zeros(int(d*SR))
    for k in range(9): t=T(.05); s=lp(rng.standard_normal(len(t)),3)*np.exp(-t*80); i=int((k*.15+rng.uniform(0,.05))*SR); out[i:i+len(s)]+=s*.5
    return out
def click(): t=T(.08); return hp(rng.standard_normal(len(t)),2)*np.exp(-t*150)
def flap(d=1.0): t=T(d); return lp(rng.standard_normal(len(t)),15)*(0.5+0.5*np.sin(2*np.pi*7*t))**2*2*adsr(len(t),.05,.4)
def heartbeat():
    out=np.zeros(int(1.4*SR))
    for st,g in ((0,1),(.22,.7),(.8,1),(1.02,.7)): t=T(.2); s=np.sin(2*np.pi*55*t)*np.exp(-t*25)*g; i=int(st*SR); out[i:i+len(s)]+=s[:len(out)-i]
    return out
def shatter(): 
    t=T(1.0); s=hp(rng.standard_normal(len(t)),2)*np.exp(-t*9)*.8
    for k in range(14): c=clink(rng.uniform(2500,5200))*.3; i=int(rng.uniform(0,.5)*SR); s[i:i+len(c)]+=c[:len(s)-i]
    return verb(s,.25,tail=.5)
def beam(d=1.2): t=T(d); return (np.sin(2*np.pi*1200*t+3*np.sin(2*np.pi*30*t))*.2+hp(rng.standard_normal(len(t)),2)*.1)*adsr(len(t),.1,.4)
