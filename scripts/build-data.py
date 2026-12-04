"""Build the bundled catalogue from pinned upstream files and OCHA GeoJSON.
Requires Python 3 + shapely==2.1.2. Does not invent missing names/codes/geometry.
See DATA-SOURCES.md for downloads, commit and attribution.
"""
import argparse,json,hashlib,re,collections,shutil,sys,unicodedata
from pathlib import Path
from shapely.geometry import shape,mapping
parser=argparse.ArgumentParser();parser.add_argument('--upstream-dir',required=True);parser.add_argument('--hdx-dir',required=True);parser.add_argument('--output',default='public/data');args=parser.parse_args()
u=Path(args.upstream_dir);h=Path(args.hdx_dir);out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
def read(p):return json.loads(p.read_text())
def write(p,d):p.write_text(json.dumps(d,ensure_ascii=False,separators=(',',':'))+'\n')
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
provinces=read(u/'data/tinh.json')['dong'];communes=read(u/'data/xa.json')['dong'];relations=read(u/'data/xa-cu-moi.json')['dong'];laws=read(h/'laws.json')
assert len(provinces)==34 and len(communes)==3321 and len(relations)==10618
assert len({x['ma_tinh'] for x in provinces})==34 and len({x['ma_xa'] for x in communes})==3321
# Independent expected province codes/names from QD 19/2025/QD-TTg (not from OSM).
expected={'01':'Hà Nội','04':'Cao Bằng','08':'Tuyên Quang','11':'Điện Biên','12':'Lai Châu','14':'Sơn La','15':'Lào Cai','19':'Thái Nguyên','20':'Lạng Sơn','22':'Quảng Ninh','24':'Bắc Ninh','25':'Phú Thọ','31':'Hải Phòng','33':'Hưng Yên','37':'Ninh Bình','38':'Thanh Hóa','40':'Nghệ An','42':'Hà Tĩnh','44':'Quảng Trị','46':'Huế','48':'Đà Nẵng','51':'Quảng Ngãi','52':'Gia Lai','56':'Khánh Hòa','66':'Đắk Lắk','68':'Lâm Đồng','75':'Đồng Nai','79':'Hồ Chí Minh','80':'Tây Ninh','82':'Đồng Tháp','86':'Vĩnh Long','91':'An Giang','92':'Cần Thơ','96':'Cà Mau'}
for p in provinces:assert p['ten'].replace('TP. ','')==expected[p['ma_tinh']]
province_law='https://vanban.chinhphu.vn/?classid=0&docid=213930&pageid=27160'
cat_url='https://xaydungchinhsach.chinhphu.vn/bang-danh-muc-va-ma-so-cua-34-tinh-thanh-moi-cac-don-vi-hanh-chinh-cap-xa-moi-11925070418263625.htm'
hub='https://xaydungchinhsach.chinhphu.vn/toan-van-34-nghi-quyet-cua-ubtvqh-ve-sap-xep-cac-don-vi-hanh-chinh-cap-xa-119250616215143373.htm'
updates={
'75':('2026-04-30','30/2026/QH16','https://chinhphu.vn/?classid=1&docid=218009&pageid=27160'),
'22':('2026-09-01','36/2026/QH16','https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-36-2026-qh16-thanh-lap-thanh-pho-quang-ninh-tu-1-9-2026-119260903082603583.htm'),
'24':('2026-09-20','39/2026/QH16','https://vanban.chinhphu.vn/?classid=1&docid=219328&pageid=27160')}
aliases=collections.defaultdict(set)
for r in relations:
 if r['tinh_cu']:aliases[r['ma_tinh']].add(r['tinh_cu'])
assert sum(map(len,aliases.values()))==63
province_rows=[]
for p in provinces:
 code=p['ma_tinh'];effective,document,url=updates.get(code,('2025-07-01','19/2025/QĐ-TTg',cat_url))
 name=p['ten_day_du'];assert (name.startswith('Thành phố'))==(code in {'01','22','24','31','46','48','75','79','92'})
 province_rows.append({'code':code,'name':name,'shortName':p['ten'],'communeCount':p['so_don_vi_cap_xa'],'formerNames':sorted(aliases[code]),'document':document,'effectiveFrom':effective,'sourceUrl':url,'source':'government'})
commune_rows=[]
for c in communes:
 m=re.search(r'(\d+)/NQ',c['nghi_quyet']);law=laws.get(m[1],{}) if m else {}
 assert c['ma_tinh'] in expected and re.fullmatch(r'\d{5}',c['ma_xa'])
 commune_rows.append({'code':c['ma_xa'],'name':c['ten'],'kind':c['loai'],'provinceCode':c['ma_tinh'],'resolution':c['nghi_quyet'],'resolutionUrl':law.get('url') if 'sha256' in law else None,'sourceUrl':c['url']})
codes={c['code'] for c in commune_rows};counts=collections.Counter(c['provinceCode'] for c in commune_rows)
for p in province_rows:assert p['communeCount']==counts[p['code']]
map_rows=[]
for r in relations:
 assert r['ma_xa_moi'] in codes
 map_rows.append({'oldCode':r['ma_xa_cu'] or None,'name':r['ten_xa_cu'],'alias':r['ten_danh_muc_cu'] or None,'district':r['quan_huyen_cu'] or None,'oldProvince':r['tinh_cu'] or None,'targetCode':r['ma_xa_moi'],'provinceCode':r['ma_tinh'],'scope':r['pham_vi'] or None})
meta={'schemaVersion':1,'release':'1.1.0','referenceDate':'2026-09-20','retrievedAt':'2026-12-04','upstreamBuilt':'2026-11-02','compiledSource':'https://diachiviet.com/du-lieu-mo/','compiledLicense':'CC BY 4.0','upstreamCommit':'17bc7dd44aa71b1aff671664c6ccb2bd21ed5e32','provinceCatalogueUrl':cat_url,'provinceMergerUrl':province_law,'communeLawHub':hub,'boundarySource':'https://data.humdata.org/dataset/cod-ab-vnm','boundaryValidOn':'2025-09-25','boundaryReviewed':'2026-09-30','boundaryLicense':'CC BY-IGO 3.0','counts':{'provinces':34,'communes':3321,'mappings':10618,'formerProvinces':63},'limitations':['Danh mục xã và quan hệ cũ/mới là dữ liệu tổng hợp, chưa kiểm chứng toàn bộ từng dòng.','Không xác định địa chỉ từng số nhà với địa danh bị chia.','Không khẳng định bao phủ mọi thay đổi sau 20/09/2026.','Hình học OCHA mốc 25/09/2025; không phải bản đồ địa chính.','Không có polygon cấp xã trong phiên bản này.'],'sha256':{n:digest(u/'data'/f'{n}.json') for n in ['tinh','xa','xa-cu-moi']}}
write(out/'administrative.json',{'meta':meta,'provinces':province_rows,'communes':commune_rows,'mappings':map_rows})
geo=read(h/'vnm_admin1.geojson');assert len(geo['features'])==34
features=[];bycode={p['code']:p for p in province_rows}
for f in geo['features']:
 code=f['properties']['adm1_pcode'].removeprefix('VN');assert code in bycode
 geom=shape(f['geometry']);assert not geom.is_empty
 # Simplified reference display, ~110m angular tolerance; never used as a cadastral outline.
 simplified=geom.simplify(0.001,preserve_topology=True);assert not simplified.is_empty
 if not simplified.is_valid:raise ValueError('Invalid boundary geometry '+code)
 features.append({'type':'Feature','properties':{'provinceCode':code,'name':bycode[code]['name'],'sourceName':f['properties']['adm1_name1'],'validOn':'2025-09-25','source':'OCHA/HDX COD-AB v02','simplificationDegrees':0.001},'geometry':mapping(simplified)})
assert len({f['properties']['provinceCode'] for f in features})==34
write(out/'provinces.geojson',{'type':'FeatureCollection','features':features})
write(out/'provenance.json',{'meta':meta,'communeResolutions':laws,'geometryOriginalSHA256':digest(h/'vnm_admin1.geojson'),'geometryTransform':'Shapely 2.1.2 simplify(0.001, preserve_topology=True), per feature; current labels joined by official province code, not geometric modification of administrative status.'})
licenses=out.parent/'licenses';licenses.mkdir(exist_ok=True)
shutil.copyfile(u/'LICENSE',licenses/'administrative-CC-BY-4.0.txt');shutil.copyfile(u/'NOTICE',licenses/'administrative-NOTICE.txt')
(licenses/'OCHA-CC-BY-IGO.txt').write_text('Source: OCHA Regional Office for Asia and the Pacific / HDX, Viet Nam COD-AB v02.\nDataset: https://data.humdata.org/dataset/cod-ab-vnm\nLicense: Creative Commons Attribution 3.0 IGO\nhttps://creativecommons.org/licenses/by/3.0/igo/legalcode\nChanges by LUPVEX: simplified display geometries, retained province codes, labels joined to administrative catalogue.\nNo endorsement by OCHA or the United Nations is implied.\nThe designations and boundaries shown do not imply any opinion by the United Nations concerning legal status or delimitation of frontiers or boundaries.\n')
print('Built:',len(province_rows),'provinces;',len(commune_rows),'communes;',len(map_rows),'old-to-new relations; 34 source polygons')
print('Sizes:',{p.name:p.stat().st_size for p in out.iterdir()})
