import sys
from PIL import Image
d=sys.argv[1];ts=[float(x) for x in sys.argv[2:]]
cols=7;rows=(len(ts)+cols-1)//cols
s=Image.new('RGB',(cols*270,rows*480))
for i,t in enumerate(ts): s.paste(Image.open(f'{d}/f_{t}.jpg').resize((270,480)),((i%cols)*270,(i//cols)*480))
s.save(f'{d}/check.png')
