import json,subprocess,os,sys
sys.path.insert(0,'/tmp/vb3')
from specs import S
P='/home/claude/page';d=json.load(open(f'{P}/posts.json'))
TITLE={'pizza':'10,000 BTC for 2 pizzas','quadriga':'QuadrigaCX: the dead password','satoshi':"Satoshi's 1.1M BTC",'mtgox':'Mt. Gox: 850,000 BTC gone','ftx':'FTX: $8 billion gone','bybit':'Bybit: $1.5B hack','ironkey':'IronKey: 2 guesses left','bug184':'184 billion BTC bug','ronin':'Ronin: $625M game hack','landfill':'8,000 BTC in the trash',
'onepct':'The 1% rule','rr':'Lose 7/10, still profit','revenge':'Revenge trading','fomo':'FOMO: you bought the top','flip':'Resistance becomes support','rsi':'RSI divergence','dca':'DCA explained','funding':'Funding rate','feargreed':'Fear & Greed index','structure':'Market structure break',
'solbull':'Solana: bull case','solbear':'Solana: bear case','adabull':'Cardano: bull case','adabear':'Cardano: bear case','dogebull':'Dogecoin: bull case','dogebear':'Dogecoin: bear case','bnbbull':'BNB: bull case','bnbbear':'BNB: bear case','linkbull':'Chainlink: bull case','linkbear':'Chainlink: bear case'}
ids=[k for k in S if os.path.exists(f'/tmp/vb3/{k}/morro_{k}.mp4')]
have={e['id'] for e in d}
for k in ids:
    v=f'v/c_{k}.mp4';t=f'v/c_{k}_thumb.jpg'
    subprocess.run(f"ffmpeg -v error -y -i /tmp/vb3/{k}/morro_{k}.mp4 -vf scale=540:960 -c:v libx264 -preset veryfast -crf 33 -c:a aac -b:a 80k -movflags +faststart {P}/{v}",shell=True,check=True)
    subprocess.run(f"ffmpeg -v error -y -i /tmp/vb3/{k}/thumb.jpg -vf scale=540:960 -q:v 4 {P}/{t}",shell=True,check=True)
    sp=S[k];cap=sp['cap']+'\n\nNot financial advice. Do your own research.\n#NFA #DYOR '+sp['tags']
    e=dict(id='C'+k.upper(),sec='Videos',title=TITLE[k],when='Nicht eingeplant – wartet auf dein Go',n=0,d=[],video=v,thumb=t,cap=cap,x=sp['x']+'\n\nNot financial advice.')
    d=[x for x in d if x['id']!=e['id']]
    i=next((j for j,x in enumerate(d) if x.get('sec')=='Videos'),0);d.insert(i+ids.index(k),e)
json.dump(d,open(f'{P}/posts.json','w'),ensure_ascii=False)
print(len(ids),'entries')
