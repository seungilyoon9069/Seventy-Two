import re
p='st/demon/index.html';t=open(p).read()
i=t.index('const PXE=new Map();');j=t.index('function pxEllipse(',i);t=t[:i]+t[j:]
i=t.index(' if(rx>BLOCK*3&&rx<170');j=t.index(' c.fillStyle=col;',i);t=t[:i]+t[j:]
open(p,'w').write(t)
