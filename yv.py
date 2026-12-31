from PIL import Image
import glob,sys
J=sys.argv[1]+'/';c=130
for d in['SOUTH','EAST','NW']:
    f=sorted(glob.glob(J+d+'/*.png'));S=Image.new('RGB',(12*c,4*c),(110,120,150))
    for i,p in enumerate(f[:48]):q=Image.open(p).convert('RGBA').resize((c,c),1);S.paste(q,(i%12*c,i//12*c),q)
    S.save('shots/yd-'+d+'.png')
S=Image.new('RGB',(8*240,480),(110,120,150))
for i,n in enumerate(['SOUTH','SW','WEST','NW','NORTH','NE','EAST','SE']):
    q=Image.open(J+'idles/IDLE_'+n+'.png').convert('RGBA');a=q.resize((240,240*q.height//q.width),1);a.thumbnail((240,474));S.paste(a,(i*240,0),a);print(n,q.size,q.getbbox(),Image.open(sorted(glob.glob(J+n+'/*.png'))[0]).getbbox())
S.save('shots/yd-idle.png')
