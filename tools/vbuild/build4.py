import re
s=open('/tmp/ltf/anim.html').read()
i_chart=s.index("// ---------- LTF chart");i_comp=s.index("// ---------- scene compositor");i_ch=s.index("function CH(t)")
base=s[:i_chart];ch=s[i_chart:i_ch];comp=s[i_comp:]
ch=re.sub(r"function chartView\(t\)\{.*?return\[lo,hi\]\}\n","",ch,count=1,flags=re.S)
ch=re.sub(r"const CND=\(\(\)=>\{.*?\}\)\(\);","",ch,count=1,flags=re.S)
base=re.sub(r"const A=\{.*?\};","",base,count=1)
base=re.sub(r"const SHK=\[.*?\];","",base,count=1,flags=re.S)
base=re.sub(r"const IM=\{\};for\(const k of \[[^\]]*\]\)","const IM={};for(const k of ['sui','ada','btc','binance','bnb','eth','usdt','usdc','sol','xrp','ledger','hype','okx','paxg','xaut','link','bybit','kraken','pepe','shib','doge','flag_ar','goldbar','metamask','phantom'])",base,count=1)
comp=re.sub(r"const SC=\[.*?\];","const SC=SCN;",comp,count=1,flags=re.S)
comp=comp.replace('x.save();SAFE();','x.save();SAFE();x.translate(CX,1000);x.scale(ZS,ZS);x.translate(-CX,-(1000-DY));',1)
assert 'x.scale(ZS,ZS)' in comp
icons=open('/tmp/vbuild/icons.js').read()
import sys
for v in sys.argv[1:]:
    js='const WD='+open(f'/tmp/v_{v}/words.json').read()+';\n'+open('/tmp/vbuild/xcommon.js').read()+open('/tmp/vbuild/mcommon.js').read()+open('/tmp/vbuild/m2common.js').read()+open(f'/tmp/vbuild/{v}.js').read()
    h_=base+ch+icons+js+'\n'+comp
    h_=h_.replace("TR[sc[0]]='soft'","TR[sc[0]]=(typeof TRK!=='undefined'&&TRK[i])||'soft'")
    open(f'/tmp/v_{v}/anim.html','w').write(h_);open(f'/tmp/v_{v}/anim_ig.html','w').write(h_.replace('SAFE(){x.translate(490.0,790.0)','SAFE(){x.translate(540.0,790.0)'))
    h=open(f'/tmp/v_{v}/anim.html').read();open(f'/tmp/v_{v}/chk.js','w').write(h[h.index('<script>')+8:h.rindex('</script>')])
