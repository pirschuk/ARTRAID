import sys,os
from PIL import Image,ImageDraw
sid=sys.argv[1]
parts=[f'{sid}_m_cat_1',f'{sid}_m_cat_2',f'{sid}_m_prod_1',f'{sid}_m_prod_2',f'{sid}_d_cat_1',f'{sid}_d_prod_1']
ims=[]
for p in parts:
  f=f'shots/{p}.jpg'
  if not os.path.exists(f): continue
  im=Image.open(f).convert('RGB')
  h=560 if '_m_' in p else 420
  im=im.resize((int(im.width*h/im.height),h))
  ims.append((p,im))
if not ims: sys.exit()
W=sum(i.width for _,i in ims)+10*len(ims); H=580
sh=Image.new('RGB',(W,H),'white');x=0;d=ImageDraw.Draw(sh)
for p,i in ims: sh.paste(i,(x,18)); d.text((x+2,2),p,fill='black'); x+=i.width+10
sh.save(f'sheets/{sid}.jpg',quality=70)
print(sid,sh.size)
