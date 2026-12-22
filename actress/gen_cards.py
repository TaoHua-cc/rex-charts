import json,io,os,sys,urllib.request
try:
 from PIL import Image,ImageDraw,ImageFont
except ImportError:
 os.system(sys.executable+' -m pip install -q pillow')
 from PIL import Image,ImageDraw,ImageFont
base=os.path.dirname(os.path.abspath(__file__))
cards=json.load(open(os.path.join(base,'cards.json')))
font=None
for root,_,files in os.walk('/usr/share/fonts'):
 for f in files:
  if 'NotoSansCJK' in f or 'NotoSansSC' in f: font=os.path.join(root,f)
def F(sz):
 return ImageFont.truetype(font,sz) if font else ImageFont.load_default()
for c in cards:
 try:
  raw=urllib.request.urlopen(urllib.request.Request(c['avatar'],headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read()
  av=Image.open(io.BytesIO(raw)).convert('RGB')
  W,H=400,600; img=Image.new('RGB',(W,H),(20,16,31)); d=ImageDraw.Draw(img)
  av=av.resize((W,int(av.height*W/av.width)))
  img.paste(av.crop((0,0,W,380)),(0,0))
  d.rounded_rectangle([16,16,96,58],20,fill=(245,197,66)); d.text((56,37),'#'+str(c['rank']),font=F(26),fill=(35,26,5),anchor='mm')
  d.rounded_rectangle([16,330,130,364],17,fill=(229,72,124)); d.text((73,347),'女优信息',font=F(20),fill=(255,255,255),anchor='mm')
  d.text((24,392),c['name'],font=F(40),fill=(255,255,255))
  lines=[]
  if c['power']: lines.append('战力 '+str(c['power'])+' 分')
  spec=' · '.join(x for x in [(str(c['height'])+'cm') if c['height'] else '',(c['cup']+' 罩杯') if c['cup'] else '',('B'+str(c['bust'])+' W'+str(c['waist'])+' · H'+str(c['hip'])) if c['bust'] else ''] if x)
  if spec: lines.append(spec)
  if c['age']: lines.append(str(c['age'])+' 岁 · 女优战力榜 #'+str(c['rank']))
  y=452
  for ln in lines: d.text((24,y),ln,font=F(24),fill=(255,217,122)); y+=40
  img.save(os.path.join(base,'card-%d.jpg'%c['rank']),quality=85)
  print('card',c['rank'],c['name'])
 except Exception as e: print('card fail',c.get('rank'),e)