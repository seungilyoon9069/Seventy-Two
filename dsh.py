from PIL import Image
for a in(0,1):
  S=Image.new('RGB',(7*285,3*617))
  for i in range(3):
    for f in range(7):
      S.paste(Image.open(f'shots/d/{a*3+i+1}{f+1}.png').resize((285,617)),(f*285,i*617))
  S.save(f'shots/d/sheet{a}.png')
