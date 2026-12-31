import json,numpy as np,cv2
from PIL import Image
D=json.load(open('dept.json'))
def g(n):
    w,h=D[n]['wh'];v=np.array(Image.open(f'dp/{n}x4.png').convert('RGB').resize((w,h),1)).astype('f4')
    A=np.zeros((h,w),bool)
    for s in D[n]['s']:A[s[1]:s[3],s[0]:s[2]]=1
    v[~A]=v[~A]*.7+np.float32([0,255,120])*.3;v=v.clip(0,255).astype('u1').copy()
    for x in range(0,w,50):cv2.line(v,(x,0),(x,h),(255,0,255) if x%100==0 else (0,120,255),1)
    for y in range(0,h,50):cv2.line(v,(0,y),(w,y),(255,0,255) if y%100==0 else (0,120,255),1)
    for y in range(0,h,200):
        for x in range(0,w,100):cv2.putText(v,str(x),(x+2,y+12),0,.42,(0,0,0),3);cv2.putText(v,str(x),(x+2,y+12),0,.42,(255,255,0),1)
    for x in range(0,w,300):
        for y in range(50,h,50):cv2.putText(v,str(y),(x+2,y-3),0,.42,(0,0,0),3);cv2.putText(v,str(y),(x+2,y-3),0,.42,(120,255,255),1)
    Image.fromarray(v).save(f'shots/g_{n}.png')
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(2) as p:p.map(g,D)
