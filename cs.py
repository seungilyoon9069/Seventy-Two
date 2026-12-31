from PIL import Image,ImageDraw
import glob
F=sorted(glob.glob('/root/.claude/uploads/9576d2af-96c1-5c77-b6bb-5c3db134d4b3/*.webp'))
print(len(F));S=Image.new('RGB',(8*250,-(-len(F)//8)*265))
for i,f in enumerate(F):
    m=Image.open(f).convert('RGB');z=m.size;m.thumbnail((245,245));x,y=i%8*250,i//8*265;S.paste(m,(x,y+15));ImageDraw.Draw(S).text((x,y),f.split('/')[-1][:8]+str(z),fill='yellow')
S.save('shots/cs.png')
