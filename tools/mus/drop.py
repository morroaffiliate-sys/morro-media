import subprocess,numpy as np,glob,sys
def load(f,sr=11025,lp=None):
    af=['-af',f'lowpass=f={lp}'] if lp else []
    raw=subprocess.run(['ffmpeg','-v','quiet','-i',f,*af,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32)
for f in sorted(glob.glob('*.mp3')):
    sr=11025; x=load(f); b=load(f,lp=150)
    h=int(sr*0.25); n=len(x)//h
    e=np.sqrt(np.array([np.mean(x[i*h:(i+1)*h]**2) for i in range(n)])+1e-9)
    eb=np.sqrt(np.array([np.mean(b[i*h:(i+1)*h]**2) for i in range(n)])+1e-9)
    E=0.5*e/e.max()+0.5*eb/eb.max()
    best=None
    for i in range(16,n-16):
        pre=E[i-16:i].mean(); post=E[i:i+16].mean()
        s=(post-pre)*post
        if best is None or s>best[0]: best=(s,i)
    t=best[1]*0.25
    print(f"{f[:45]:45s} dur={len(x)/sr:6.1f}s drop={t:6.1f}s  pre={E[best[1]-16:best[1]].mean():.2f} post={E[best[1]:best[1]+16].mean():.2f}")
