import sys
from PIL import Image
o,c,w,*f=sys.argv[1:];c=int(c);w=int(w)
I=[]
for p in f:
    i=Image.open(p).convert('RGB');I.append(i.resize((w,round(i.height*w/i.width)),Image.LANCZOS))
h=max(i.height for i in I);r=-(-len(I)//c);S=Image.new('RGB',(c*w,r*h))
for k,i in enumerate(I):S.paste(i,((k%c)*w,(k//c)*h))
S.save(o)
