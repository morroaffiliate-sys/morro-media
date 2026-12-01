# silence-based pause trimming: never cuts inside speech
import json,numpy as np,wave,subprocess
sr=44100
w=wave.open('main.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
a=json.load(open('main.json'))
c=a['characters'];s=a['character_start_times_seconds'];e=a['character_end_times_seconds']
words=[];cur='';st=None
for ch,t0,t1 in zip(c,s,e):
    if ch.isspace():
        if cur:words.append([st,cur]);cur=''
    else:
        if not cur:st=t0
        cur+=ch
if cur:words.append([st,cur])
words=[wd for wd in words if not(wd[1].startswith('[') or wd[1].endswith(']'))]
hop=int(.01*sr);n=len(x)//hop
rms=np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)+1e-9) for i in range(n)])
db=20*np.log10(rms/ (np.percentile(rms,99)+1e-9))
sil=db<-38
# runs of silence
runs=[];i=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]:j+=1
        runs.append((i,j));i=j
    else:i+=1
KEEP=.22
segs=[];pos=0;mp=[]
cut_from=0
out=[];cursor=0.0
for i0,j0 in runs:
    d=(j0-i0)*.01
    if d<=KEEP+.12 or i0==0 or j0>=n: continue
    a0=(i0*.01)+KEEP*.5; a1=(j0*.01)-KEEP*.5   # remove [a0,a1]
    out.append((cursor,a0));cursor=a1
out.append((cursor,len(x)/sr))
# leading/trailing silence trim
if runs and runs[0][0]==0: out[0]=(max(out[0][0],runs[0][1]*.01-.05),out[0][1])
y=[];m=[];p=0.0;fd=int(.015*sr)
for a0,a1 in out:
    sg=x[int(a0*sr):int(a1*sr)].copy()
    if len(sg)>2*fd: sg[:fd]*=np.linspace(0,1,fd);sg[-fd:]*=np.linspace(1,0,fd)
    m.append((a0,a1,p));y.append(sg);p+=len(sg)/sr
y=np.concatenate(y);TEMPO=1.12
def Mp(t):
    for a0,a1,q in m:
        if t<=a1:return (q+max(0,t-a0))/TEMPO
    return p/TEMPO
o=wave.open('cut.wav','w');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(np.clip(y,-32767,32767).astype(np.int16).tobytes());o.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','cut.wav','-af',f'atempo={TEMPO}','-ar','48000','voice_fast.wav'])
W=[(round(Mp(t),2),wd) for t,wd in words];json.dump(W,open('words.json','w'))
print(round(p/TEMPO,2));print(' '.join(f'{t}:{w}' for t,w in W))
