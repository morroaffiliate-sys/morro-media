import json, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
d={p['id']:p for p in json.load(open('/home/claude/planner/posts.json'))}
OUT='/home/claude/morro-media/p'
def watermark(im, cx, cy, size, alpha=60):
    W,H=im.size
    layer=Image.new('RGBA',im.size,(0,0,0,0)); dr=ImageDraw.Draw(layer)
    f=ImageFont.truetype(F,size); txt='MORRO CRYPTO'
    sp=int(size*0.18)
    ws=[dr.textlength(c,font=f) for c in txt]; tw=sum(ws)+sp*(len(txt)-1)
    x=cx-tw/2
    for c,w in zip(txt,ws):
        dr.text((x,cy),c,font=f,fill=(255,255,255,alpha),anchor='lm'); x+=w+sp
    return Image.alpha_composite(im.convert('RGBA'),layer).convert('RGB')
def tt_safe(im):
    import numpy as np
    W,H=im.size; s=0.90
    sm=im.resize((int(W*s),int(H*s)),Image.LANCZOS)
    ox=int(0.45*W-0.495*W*s); oy=int(0.43*H-0.55*H*s)
    if oy<0: sm=sm.crop((0,-oy,sm.size[0],sm.size[1])); oy=0
    if ox<0: sm=sm.crop((-ox,0,sm.size[0],sm.size[1])); ox=0
    a=np.asarray(sm)
    pad=((oy,H-oy-a.shape[0]),(ox,W-ox-a.shape[1]),(0,0))
    base=Image.fromarray(np.pad(a,pad,mode='edge')).filter(ImageFilter.GaussianBlur(25))
    mask=Image.new('L',sm.size,0); md=ImageDraw.Draw(mask)
    md.rectangle([30,30,sm.size[0]-30,sm.size[1]-30],fill=255)
    mask=mask.filter(ImageFilter.GaussianBlur(15))
    base.paste(sm,(ox,oy),mask)
    return base
import sys
for pid in sys.argv[1:]:
    p=d[pid]
    for kind,key,dims in [('ig',pid,p['d']),('tt',pid+'_tt',p['tt'])]:
        im=Image.open(f'/home/claude/planner/s/{key}.jpg').convert('RGB'); y=0
        for i,(w,h) in enumerate(dims):
            sl=im.crop((0,y,w,y+h)); y+=h
            if kind=='tt':
                sl=tt_safe(sl); sl=watermark(sl,0.45*w,0.735*h,44)
            else:
                sl=watermark(sl,w/2,0.955*h,40)
            sl.save(f'{OUT}/{pid}/{kind}_{i+1:02d}.jpg',quality=92)
print('ok')
