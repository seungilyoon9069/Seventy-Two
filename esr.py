# 작은 그림 선명화 신경망(realesr)을 onnxruntime으로 돌린다. .pth는 안전하게 숫자만 꺼낸다
import zipfile,pickle,sys,numpy as np,onnx,onnxruntime as ort
from collections import OrderedDict
from onnx import helper as h,numpy_helper as nh,TensorProto as TP
from PIL import Image
def load(p):
    z=zipfile.ZipFile(p);pk=[n for n in z.namelist() if n.endswith('data.pkl')][0];base=pk[:-8]
    def rebuild(st,off,size,stride,*a):
        d=st[off:off+int(np.prod(size))];return d.reshape(size)
    class U(pickle.Unpickler):
        def find_class(s,m,n):
            if n=='_rebuild_tensor_v2':return rebuild
            if n=='OrderedDict':return OrderedDict
            if n in('FloatStorage','HalfStorage'):return {'FloatStorage':np.float32,'HalfStorage':np.float16}[n]
            if n=='_rebuild_parameter':return lambda d,*a:d
            raise ValueError(m+n)
        def persistent_load(s,i):return np.frombuffer(z.read(base+'data/'+i[2]),i[1])
    d=U(z.open(pk)).load();return d.get('params',d)
def net(p):
    d=load(p);ks=sorted({int(k.split('.')[1]) for k in d});N=[];I=[];x='x'
    for k in ks:
        w=d[f'body.{k}.weight'].astype(np.float32);o=f'o{k}'
        if w.ndim==4:
            I+=[nh.from_array(w.copy(),f'w{k}'),nh.from_array(d[f'body.{k}.bias'].astype(np.float32).copy(),f'b{k}')];N.append(h.make_node('Conv',[x,f'w{k}',f'b{k}'],[o],pads=[1]*4))
        else:I.append(nh.from_array(w.reshape(-1,1,1).copy(),f's{k}'));N.append(h.make_node('PRelu',[x,f's{k}'],[o]))
        x=o
    I.append(nh.from_array(np.array([1,1,4,4],np.float32),'sc'))
    N+=[h.make_node('DepthToSpace',[x],['ps'],blocksize=4,mode='CRD'),h.make_node('Resize',['x','','sc'],['up'],mode='nearest',nearest_mode='floor',coordinate_transformation_mode='asymmetric'),h.make_node('Add',['ps','up'],['y'])]
    g=h.make_graph(N,'g',[h.make_tensor_value_info('x',TP.FLOAT,[1,3,None,None])],[h.make_tensor_value_info('y',TP.FLOAT,None)],I)
    m=h.make_model(g,opset_imports=[h.make_opsetid('',17)]);m.ir_version=8;so=ort.SessionOptions();so.intra_op_num_threads=2;return ort.InferenceSession(m.SerializeToString(),so)
def run(s,im,T=224,P=12):
    a=np.asarray(im.convert('RGB'),np.float32)/255;H,W=a.shape[:2];o=np.zeros((H*4,W*4,3),np.uint8)
    for y in range(0,H,T):
        for x in range(0,W,T):
            y0,x0,y1,x1=max(0,y-P),max(0,x-P),min(H,y+T+P),min(W,x+T+P);r=s.run(None,{'x':a[y0:y1,x0:x1].transpose(2,0,1)[None]})[0][0].transpose(1,2,0)
            h_,w_=min(T,H-y)*4,min(T,W-x)*4;o[y*4:y*4+h_,x*4:x*4+w_]=(np.clip(r[(y-y0)*4:(y-y0)*4+h_,(x-x0)*4:(x-x0)*4+w_],0,1)*255+.5).astype(np.uint8)
    return Image.fromarray(o)
if __name__=='__main__':
    import time
    t=Image.open('wk/prin2.png').crop((1240,430,1540,620));R=[t.resize((900,570),Image.LANCZOS)]
    for n in('realesr-animevideov3','realesr-general-x4v3'):
        q=time.time();R.append(run(net(f'dl/esr/{n}.pth'),t).resize((900,570),Image.LANCZOS));print(n,round(time.time()-q,1),'초')
    o=Image.new('RGB',(900,1710));[o.paste(r,(0,570*i)) for i,r in enumerate(R)];o.save('shots/sr.png')
