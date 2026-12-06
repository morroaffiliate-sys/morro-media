import subprocess,sys,os
v,song=sys.argv[1],sys.argv[2]
d=f'/tmp/v_{v}';os.chdir(d);D=float(open('dur.txt').read())
r=[subprocess.Popen(['python3','/tmp/vbuild/render2.py',v,h,o,str(D)]) for h,o in (('anim.html','vid_tt.mp4'),('anim_ig.html','vid_ig.mp4'))]
subprocess.run(f"ffmpeg -v error -y -i voice_fast.wav -i sfx.wav -filter_complex '[1:a]volume=0.42[s];[0:a][s]amix=inputs=2:normalize=0,alimiter=limit=0.89,apad=whole_dur={D}' -t {D} vmix.wav",shell=True,check=True)
import re
out=subprocess.run(['python3','/tmp/mus/drop.py'],capture_output=True,text=True,cwd='/tmp/mus').stdout
dr=[l for l in out.splitlines() if l.startswith(song[:40])]
drop=float(re.search(r'drop=\s*([\d.]+)',dr[0]).group(1))
st=max(0,drop-6)
subprocess.run(['python3','automix.py',f'{d}/vmix.wav',song,str(st),str(D),f'{d}/mix.m4a'],cwd='/tmp/mus',check=True)
for p in r:p.wait()
for s in ('tt','ig'):
    subprocess.run(f"ffmpeg -v error -y -i vid_{s}.mp4 -i mix.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart morro_{v}_{s}.mp4",shell=True,check=True)
o=subprocess.run(['ffmpeg','-i',f'morro_{v}_tt.mp4','-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr
print(v,'done',re.search(r'max_volume: (-?[\d.]+)',o).group(1),'dB song',song[:20],'start',st)
