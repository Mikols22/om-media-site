import json,sys,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
bad=0
for line in open(sys.argv[1]):
    line=line.strip()
    if not line: continue
    r=json.loads(line); p=f"project-selections/{r['slug']}.json"; s=json.load(open(p))
    if 'shoots' in s and s['shoots']: seq=[i for sh in s['shoots'] for i in sh.get('images',[])+sh.get('floorPlans',[])]
    else: seq=s.get('images',[])+s.get('floorPlans',[])
    if len(seq)!=len(r['a']): print('COUNT MISMATCH',r['slug'],len(seq),len(r['a'])); bad+=1; continue
    for im,a in zip(seq,r['a']): im['alt']=a
    s['description']=r['d']; s['intro']=r['i']
    if r.get('t'): s['title']=r['t']
    json.dump(s,open(p,'w'),indent=2,ensure_ascii=False)
print('bad',bad)
