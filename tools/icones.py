# Décline le rendu du dragon en icônes Android (adaptative + classique)
import os
from PIL import Image,ImageDraw
R=os.path.join(os.path.dirname(__file__),'..');im=Image.open(R+'/test/out/icone-braisillon.png').convert('RGB')
for d,a,b in[('mdpi',48,108),('hdpi',72,162),('xhdpi',96,216),('xxhdpi',144,324),('xxxhdpi',192,432)]:
    p=f'{R}/android/res/mipmap-{d}/';w=im.width;im.resize((b,b),Image.LANCZOS).save(p+'ic_bg.png',optimize=True);Image.new('RGBA',(b,b),(0,0,0,0)).save(p+'ic_fg.png',optimize=True)
    c=im.crop((w//6,w//6,w-w//6,w-w//6)).resize((a*4,a*4),Image.LANCZOS);m=Image.new('L',(a*4,a*4),0);ImageDraw.Draw(m).ellipse((2,2,a*4-3,a*4-3),fill=255);o=Image.new('RGBA',(a*4,a*4),(0,0,0,0));o.paste(c,(0,0),m);o.resize((a,a),Image.LANCZOS).save(p+'ic_launcher.png',optimize=True)
