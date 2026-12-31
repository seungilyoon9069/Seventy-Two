from PIL import Image
b=Image.new('RGB',(1800,1500),(96,92,110))
for i in range(1,11):
    a=Image.open(f'st/demon/assets/folk8-n-ff{i}-v2.webp').convert('RGBA');a=a.crop((600,0,min(a.width,1500),300));b.paste(a,((i-1)%2*900,(i-1)//2*300),a)
b.save('shots/v2.png')
