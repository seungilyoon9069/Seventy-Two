from PIL import Image
for t in 'ei':
  S=Image.new('RGB',(2000,1800))
  for i in range(25):
    try:S.paste(Image.open(f'shots/{t}{i}.png').convert('RGB').resize((400,360)),(i%5*400,i//5*360))
    except Exception as e:print(i,e)
  S.save(f'shots/{t}.png')
