import json,base64,urllib.request,subprocess
key=open('/tmp/bn/.key').read().strip()
text=open('script.txt').read().strip()
req=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/dsigZNN9uZvzbZVKvb6a/with-timestamps?output_format=mp3_44100_128',
  data=json.dumps({'text':text,'model_id':'eleven_v3'}).encode(),headers={'xi-api-key':key,'Content-Type':'application/json'})
r=json.load(urllib.request.urlopen(req,timeout=300))
open('main.mp3','wb').write(base64.b64decode(r['audio_base64']));json.dump(r['alignment'],open('main.json','w'))
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','main.mp3','-ac','1','-ar','44100','-sample_fmt','s16','main.wav'])
print('ok')
