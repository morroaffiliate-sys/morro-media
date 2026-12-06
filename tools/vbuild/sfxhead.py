exec(open('/tmp/vbuild/sfxlib.py').read())
WD=json.load(open('words.json'))
def a(w,n=1):
    k=0
    for tt,ww in WD:
        if ''.join(c for c in ww.lower() if c.isalnum())==w:
            k+=1
            if k==n:return tt
    raise Exception(w)
