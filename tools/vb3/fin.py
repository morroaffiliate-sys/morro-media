import subprocess,sys,os,re,glob
sys.path.insert(0,'/tmp/vb3')
from specs import S
n=sys.argv[1];d=f'/tmp/vb3/{n}';os.chdir(d)
song=[os.path.basename(f) for f in glob.glob('/tmp/mus/*.mp3') if S[n]['song'].lower() in f.lower()][0]
subprocess.run(['python3','/tmp/vb3/render.py',n],check=True)
D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','video.mp4'],capture_output=True,text=True).stdout)
subprocess.run(['python3','/tmp/vb3/sfx.py',n,str(D)],check=True)
subprocess.run(f"ffmpeg -v error -y -i voice_fast.wav -i sfx.wav -filter_complex '[0:a]adelay=300|300[v];[1:a]adelay=450|450,volume=0.42[s];[v][s]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.89' -t {D} -ar 48000 vmix.wav",shell=True,check=True)
out=open('/tmp/vb3/drops.txt').read()
drop=float(re.search(r'drop=\s*([\d.]+)',[l for l in out.splitlines() if l.startswith(song[:40])][0]).group(1))
subprocess.run(['python3','automix.py',f'{d}/vmix.wav',song,str(max(0,drop-6)),str(D),f'{d}/mix.m4a'],cwd='/tmp/mus',check=True)
subprocess.run(f"ffmpeg -v error -y -i video.mp4 -i mix.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart morro_{n}.mp4",shell=True,check=True)
o=subprocess.run(['ffmpeg','-i',f'morro_{n}.mp4','-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr
print(n,'done',song[:20],re.search(r'max_volume: (-?[\d.]+)',o).group(1),flush=True)
