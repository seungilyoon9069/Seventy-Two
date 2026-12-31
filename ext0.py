from PIL import Image
U='/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/'
A=Image.open(U+'65156536-image.jpg').convert('RGB');B=Image.open(U+'43763802-image.jpg').convert('RGB')
E={'duksu':(A,1,0),'ddp':(A,3,0),'station':(A,1,1),'tower':(A,3,1),'cable':(A,1,2),'police':(B,1,0),'fire':(B,3,0),'army':(B,1,1),'museum':(B,3,1),'art':(B,1,2),'cath':(B,3,2)}
S=Image.new('RGB',(2000,1500))
for i,(k,(I,c,r)) in enumerate(E.items()):S.paste(I.crop((c*500,r*500,c*500+500,r*500+500)),(i%4*500,i//4*500))
S.save('shots/ext0.png')
