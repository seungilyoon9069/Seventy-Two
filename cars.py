from PIL import Image
import numpy as np,cv2
U="/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/"
S={"red":("ad3b614d",2048/1932,[(852,975),(868,935),(945,900),(955,860),(1000,830),(1100,795),(1145,780),(1235,825),(1252,900),(1235,945),(1190,965),(1130,985),(1055,1040),(1010,1062),(900,1045),(855,1010)]),
"white":("ad3b614d",2048/1932,[(405,790),(415,745),(500,710),(507,670),(560,640),(650,617),(700,602),(785,640),(802,700),(790,745),(740,775),(690,790),(605,835),(560,862),(450,840),(408,815)]),
"dark":("ad3b614d",2048/1932,[(1298,1210),(1315,1160),(1395,1120),(1400,1075),(1450,1050),(1540,1000),(1640,1005),(1715,1060),(1725,1110),(1700,1165),(1650,1180),(1530,1240),(1490,1295),(1420,1300),(1310,1255)]),
"suv":("3e774eca",1.504,[(668,650),(675,615),(715,600),(722,570),(770,535),(825,508),(890,535),(903,580),(888,625),(850,640),(800,670),(785,700),(750,703),(680,680)])}
for n,(f,s,p) in S.items():
  im=cv2.imread(U+f+"-image.webp");P=(np.array(p)*s).astype(int);x0,y0=P.min(0)-24;x1,y1=P.max(0)+24
  c=im[y0:y1,x0:x1];m=np.full(c.shape[:2],cv2.GC_BGD,np.uint8);o=np.zeros_like(m);cv2.fillPoly(o,[P-[x0,y0]],1)
  m[cv2.dilate(o,np.ones((9,9)))>0]=cv2.GC_PR_BGD;m[o>0]=cv2.GC_PR_FGD;m[cv2.erode(o,np.ones((45,45)))>0]=cv2.GC_FGD
  cv2.grabCut(c,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
  a=((m==1)|(m==3)).astype(np.uint8);a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((13,13)))
  l=cv2.connectedComponentsWithStats(a);a=(l[1]==1+l[2][1:,4].argmax()).astype(np.uint8)*255
  a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3))),(3,3),0)
  Image.fromarray(np.dstack([c[:,:,::-1],a])).save(f"pcar-{n}.png")
W=Image.new("RGB",(1100,800),(60,170,90))
for i,n in enumerate(S):
  q=Image.open(f"pcar-{n}.png");W.paste(q,(10+(i%2)*540,10+(i//2)*400),q)
W.save("pcars.png")
