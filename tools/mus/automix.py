import subprocess,sys,re
def mean(f,extra=[]):
    o=subprocess.run(['ffmpeg',*extra,'-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'mean_volume: (-?[\d.]+)',o).group(1))
voice,song,start,dur,out=sys.argv[1:6];start=float(start);dur=float(dur)
vm=mean(voice);sm=mean(song,['-ss',str(start),'-t',str(dur)])
g=10**(((vm-8.5)-sm)/20)
subprocess.run(['bash','mix2.sh',voice,song,str(start),str(dur),out,f'{g:.3f}'],check=True)
print(out,round(vm,1),round(sm,1),round(g,3))
