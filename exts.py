from sheet import *;import cv2,json
from PIL import ImageFilter
CUT={"honda":(0,133,797,686),"toyota":(0,133,797,686),"renault":(40,240,760,566),"koenigsegg":(32,228,768,610),"benz":(20,217,796,603),"bugatti":(16,174,796,612)}
BOT={"fiat":12,"honda":26,"toyota":26,"audi":12,"aston":18,"pagani":10,"bmw":14,"renault":10,"koenigsegg":10,"benz":10,"bugatti":14,"kia":34,"porsche2":8,"rimac":4,"genesis":4,"bentley":3,"hyundai":3}
W={"honda":600,"toyota":600,"aston":700,"pagani":690,"bugatti":760}
out={};S=Image.new("RGB",(1640,1560),(120,170,110))
for j,b in enumerate(B):
  c=cell(b,0)
  if b=="lambo":
    h=cell("lambo",1).crop((334,8,378,54)).resize((41,43),Image.LANCZOS);m=Image.new("L",(41,43),0);ImageDraw.Draw(m).polygon([(3,4),(20,0),(38,4),(38,22),(31,35),(20,42),(10,35),(3,22)],fill=255);m=m.filter(ImageFilter.GaussianBlur(.6))
    p=np.array(c);p[304:353,243:285]=p[304:353,236:237];c=Image.fromarray(p);c.paste(h,(243,307),m)
  a=np.array(c);w=(a.min(2)>=(244 if b not in("benz","tesla","renault","bmw") else 249)).astype(np.uint8)
  n,l=cv2.connectedComponents(w,connectivity=4);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0)
  al=~np.isin(l,list(e));
  n,l,st,_=cv2.connectedComponentsWithStats(al.astype(np.uint8));k=st[1:,4].argmax()+1;al=l==k
  al=cv2.erode(al.astype(np.uint8),np.ones((3,3),np.uint8),borderValue=1).astype(float) if b in("honda","toyota") else cv2.erode(al.astype(np.uint8),np.ones((3,3),np.uint8)).astype(float)
  al=cv2.GaussianBlur(al,(3,3),0);im=Image.fromarray(np.dstack([a,(al*255).astype(np.uint8)]).astype(np.uint8))
  if b in CUT:x0,y0,x1,y1=CUT[b]
  else:x0,y0,x1,y1=0,0,800,800
  im=im.crop((x0,y0,x1,y1));im=im.crop(im.getchannel("A").point(lambda v:255 if v>100 else 0).getbbox())
  bw,bh=im.size;r=1.5;q=im.resize((round(bw*r),round(bh*r)),Image.LANCZOS);rgb=q.convert("RGB").filter(ImageFilter.UnsharpMask(1.6,60,2));rgb.putalpha(q.getchannel("A"))
  rgb.save(f"st/demon/assets/dealer-{b}-v1.webp",quality=82,method=6)
  out[b]=dict(w=W.get(b,788),ab=round((bh-BOT.get(b,0))*r));t=q.resize((320,round(320*bh/bw)));S.paste(t,((j%5)*328,(j//5)*300+5),t);print(b,bw,bh,round(out[b]["w"]*bh/bw),end="; ")
S.save("ext.png");json.dump(out,open("ext.json","w"))
