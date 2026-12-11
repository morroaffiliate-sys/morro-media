import json,sys,os,shutil,re
sys.path.insert(0,'/tmp/vb3')
from specs import S
OF=0.3
norm=lambda w:''.join(c for c in w.lower() if c.isalnum())
def words(id):return json.load(open(f'/tmp/v_{id}/words.json'))
def find(W,ref,cur,n=1):
    toks=[norm(x) for x in ref.split()]
    k=0
    for i in range(cur,len(W)-len(toks)+1):
        if all(norm(W[i+j][1])==toks[j] for j in range(len(toks))):
            k+=1
            if k==n:return i
    raise Exception(f'not found {ref} n={n} after {cur}: '+' '.join(w[1] for w in W[cur:cur+12]))
def parse_ts(L):
    out=[]
    for e in L:
        if isinstance(e,int) and not isinstance(e,bool) and out and isinstance(out[-1],str):out[-1]=(out[-1],e)
        else:out.append(e)
    return out
def resolve(id,verbose=False):
    W=words(id);spec=S[id];beats=[];cur=0
    for b in spec['beats']:
        if len(b)==4:ref,n,ty,p=b[0],b[1],b[2],dict(b[3])
        else:ref,ty,p=b;n=1;p=dict(p)
        if ref is None:i=0;s=0.0
        else:
            i=find(W,ref,cur,n);s=W[i][0]+OF-.3
        cur=i
        ts=[];c2=i
        for r in parse_ts(p.get('ts',[])):
            if r is None or isinstance(r,float):ts.append(None);continue
            rr,nn=(r if isinstance(r,tuple) else (r,1))
            j=find(W,rr,c2,nn);ts.append(round(W[j][0]+OF-.12,3));c2=j
        p['ts']=ts
        if 'from_' in p:p['from']=p.pop('from_')
        p.pop('ts2',None)
        beats.append(dict(s=round(max(0,s),3),ty=ty,p=p,ctx=' '.join(w[1] for w in W[i:i+4])))
    for k in range(len(beats)):beats[k]['e']=beats[k+1]['s'] if k+1<len(beats) else 99
    if verbose:
        for b in beats:print(f"  {b['s']:6.2f} {b['ty']:7} {b['ctx']} | ts={b['p']['ts']}")
    return beats,W
if __name__=='__main__':
    ids=sys.argv[1:] or list(S)
    for id in ids:
        if not os.path.exists(f'/tmp/v_{id}/words.json'):print(id,'no words yet');continue
        try:
            b,W=resolve(id,True);print(id,'OK',round(W[-1][0],1))
        except Exception as e:print(id,'ERR',e)
