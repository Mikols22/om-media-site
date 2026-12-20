# usage: rwsheet.py START COUNT  -> /tmp/rw/sheet-START.jpg + /tmp/rw/meta-START.json
import json,glob,re,os,sys,hashlib,subprocess
from PIL import Image,ImageDraw,ImageFont
os.makedirs("/tmp/rw",exist_ok=True)
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
BASE='https://f005.backblazeb2.com/file/om-media-site-assets'
def targets():
    out=[]
    for f in glob.glob('project-selections/*.json'):
        s=json.load(open(f)); slug=f[19:-5]
        shs=s.get('shoots') or [dict(s,id=s.get('shootId','main'))]
        ims=[i for sh in shs for i in sh.get('images',[])]
        if not ims or not all(re.search(r'— photo \d+$',i.get('alt','')) for i in ims): continue
        d=max([x.get('date') or '' for x in shs]+[s.get('date') or ''])
        out.append((d,slug))
    out.sort(reverse=True); return [x[1] for x in out]
T=os.environ["SLUGS"].split(",") if os.environ.get("SLUGS") else targets()
if len(sys.argv)<2: print(len(T)); sys.exit()
st,n=int(sys.argv[1]),int(sys.argv[2]); ch=T[st:st+n]
rows=[];meta=[]
for slug in ch:
    s=json.load(open(f'project-selections/{slug}.json'))
    src=open(f'src/content/projects/{slug}.ts').read(); pre=re.search(r'const PREFIX = "([^"]+)"',src).group(1)
    files=re.findall(r'image\("([^"]+)",\s*"([^"]+)"',src)
    rows.append((slug,[f'{BASE}/{pre}/{a}/{b}' for a,b in files]))
    cl=s.get('client'); cl=(cl.get('name','')+(' / '+cl['company'] if cl.get('company') else '')) if isinstance(cl,dict) else ''
    shs=s.get('shoots') or [s]
    meta.append({"slug":slug,"title":s['title'],"type":s.get('type'),"loc":s.get('locality'),"client":cl,"ind":s.get('industries'),"dates":[x.get('date') for x in shs],"n":len(files),"desc":s.get('description')})
def get(u):
    p='/tmp/rw/t'+hashlib.md5(u.encode()).hexdigest()+'.jpg'
    if not os.path.exists(p):
        subprocess.run(['curl','-sf','-o',p+'.r',u])
        try: im=Image.open(p+'.r'); im.draft('RGB',(400,280)); im=im.convert('RGB'); im.thumbnail((190,127)); im.save(p)
        except Exception: return None
        finally:
            if os.path.exists(p+'.r'): os.remove(p+'.r')
    return p
with ThreadPoolExecutor(12) as ex: list(ex.map(get,[u for _,us in rows for u in us]))
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
W=190;H=127;mx=max(len(us) for _,us in rows)
sh=Image.new('RGB',(min(mx,14)*(W+3)+4,sum(((len(us)-1)//14+1)*(H+3)+18 for _,us in rows)),(20,20,20)); dr=ImageDraw.Draw(sh); y=0
for k,(slug,us) in enumerate(rows):
    dr.text((4,y),f'[{k}] {slug}',fill=(255,220,0),font=font); y+=17
    for j,u in enumerate(us):
        x=4+(j%14)*(W+3); yy=y+(j//14)*(H+3); p=get(u)
        if p: sh.paste(Image.open(p),(x,yy))
        dr.text((x+3,yy+2),str(j+1),fill=(255,60,60),font=font)
    y+=((len(us)-1)//14+1)*(H+3)+1
sh.save(f'/tmp/rw/sheet-{st:04d}.jpg',quality=80)
json.dump(meta,open(f'/tmp/rw/meta-{st:04d}.json','w'))
for m in meta: print(json.dumps(m,ensure_ascii=False))
