import sys; from PIL import Image
a=[Image.open(x) for x in sys.argv[2:]]; c=Image.new('RGB',(max(i.width for i in a),sum(i.height for i in a))); y=0
for i in a: c.paste(i,(0,y)); y+=i.height
c.save(sys.argv[1],quality=88)
