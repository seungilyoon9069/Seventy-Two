from PIL import Image
a=[Image.open(f'v-{n}.png').convert('RGB').resize((390,664)) for n in('oldP','newP','dayP','shopP','carP')];b=[Image.open(f'v-{n}.png').convert('RGB') for n in('oldC','newC','shopC','newL')]
S=Image.new('RGB',(1980,664+560+560))
for i,q in enumerate(a):S.paste(q,(i*396,0))
for i,q in enumerate(b):S.paste(q.resize((985,554 if q.width/q.height<2 else 450)),(i%2*990,670+i//2*558))
S.save('osheet.png')
