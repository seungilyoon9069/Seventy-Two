import kgwalk as K
from PIL import Image
o=Image.new('RGB',(6*320,2*300),(120,124,130))
for r,k in enumerate(['WEST','EAST']):
    F=K.frames(k)
    for c,i in enumerate([0,3,6,8,11,14]):
        im=Image.fromarray(F[i]).crop((190,380,350,530)).resize((320,300));o.paste(im,(c*320,r*300),im)
o.save('shots/kgz.png')
