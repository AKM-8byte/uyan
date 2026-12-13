# python pafta.py cikti.jpg genislik sutun resim...
import sys; from PIL import Image
o,g,s,*f=sys.argv[1:]; g=int(g); s=int(s); im=[Image.open(x).convert('RGB') for x in f]; im=[i.resize((g,round(i.height*g/i.width))) for i in im]; h=max(i.height for i in im); c=Image.new('RGB',(g*min(s,len(im)),h*((len(im)+s-1)//s)))
for k,i in enumerate(im): c.paste(i,(k%s*g,k//s*h))
c.save(o,quality=88)
