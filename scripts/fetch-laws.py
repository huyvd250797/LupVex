from html.parser import HTMLParser
from pathlib import Path
import urllib.request,json,re,concurrent.futures,time,hashlib,gzip
root=Path(__file__).parent
hub='https://xaydungchinhsach.chinhphu.vn/toan-van-34-nghi-quyet-cua-ubtvqh-ve-sap-xep-cac-don-vi-hanh-chinh-cap-xa-119250616215143373.htm'
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.text=[]
 def handle_starttag(self,t,a):
  if t=='a':
   h=dict(a).get('href','')
   if 'nghi-quyet-so-' in h and 'nq-ubtvqh15' in h:self.links.append(h)
 def handle_data(self,d):self.text.append(d)
def fetch(u):
 with urllib.request.urlopen(u,timeout=35) as r:d=r.read()
 return gzip.decompress(d) if d.startswith(b'\x1f\x8b') else d
p=Parser();p.feed(fetch(hub).decode());links={}
for u in p.links:
 m=re.search(r'nghi-quyet-so-(\d+)-nq',u)
 if m and 1654<=int(m[1])<=1687:
  if u.startswith('/'):u='https://xaydungchinhsach.chinhphu.vn'+u
  links[m[1]]=u
print('Legal links',len(links),flush=True)
def get(item):
 n,u=item
 try:
  d=fetch(u);(root/f'law-{n}.html').write_bytes(d);p=Parser();p.feed(d.decode());text=' '.join(p.text);(root/f'law-{n}.txt').write_text(text);return n,{'url':u,'sha256':hashlib.sha256(d).hexdigest(),'retrieved':'2026-12-04'}
 except Exception as e:print(n,type(e).__name__,flush=True);return n,{'url':u,'error':type(e).__name__}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:result=dict(pool.map(get,sorted(links.items())))
(root/'laws.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('Downloaded',sum('sha256' in r for r in result.values()),flush=True)
