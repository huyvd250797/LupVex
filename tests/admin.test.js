import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {normalize,buildAdminIndex,searchAdmin,mappingsFor} from '../src/admin-data.js';
const data=JSON.parse(fs.readFileSync(new URL('../public/data/administrative.json',import.meta.url)));
const index=buildAdminIndex(data);
test('nguồn dữ liệu đủ 34/3321/10618, mã có số 0 đầu và quan hệ không mồ côi',()=>{
 assert.equal(data.provinces.length,34);assert.equal(data.communes.length,3321);assert.equal(data.mappings.length,10618);
 assert.equal(index.communes.size,3321);
 for(const c of data.communes){assert.match(c.code,/^\d{5}$/);assert.ok(index.provinces.has(c.provinceCode));}
 for(const m of data.mappings){assert.ok(index.communes.has(m.targetCode));assert.equal(index.communes.get(m.targetCode).provinceCode,m.provinceCode);}
 for(const p of data.provinces)assert.equal(data.communes.filter(c=>c.provinceCode===p.code).length,p.communeCount);
 assert.equal(data.provinces.reduce((n,p)=>n+p.formerNames.length,0),63);
});
test('Bình Dương cũ đối chiếu TP.HCM, không dùng vị trí giả',()=>{const r=searchAdmin(index,{query:'binh duong',kind:'province',era:'old'});assert.equal(r.total,1);assert.equal(r.items[0].provinceCode,'79');assert.equal('lat' in r.items[0],false);});
test('Bến Nghé đối chiếu Sài Gòn theo nghị quyết 1685, giữ tỉnh/huyện cũ',()=>{const r=searchAdmin(index,{query:'ben nghe',era:'old',province:'79'});assert.ok(r.total>=1);assert.ok(r.items.some(x=>x.targetName==='Phường Sài Gòn'));assert.ok(r.items.some(x=>x.district==='Quận 1'));});
test('Cống Vị chia một phần: giữ nhiều đích, không tự chọn một địa chỉ',()=>{const result=searchAdmin(index,{query:'cong vi',era:'old',province:'01'});const targetNames=new Set(result.items.map(r=>r.targetName));assert.ok(targetNames.has('Phường Giảng Võ'));assert.ok(targetNames.has('Phường Ngọc Hà'));assert.ok(result.items.some(r=>/một phần/.test(r.scope)));assert.ok(mappingsFor(data,result.items[0]).length>=2);});
test('tìm không dấu/mã số, lọc cấp/mốc, không mất kết quả trùng tên ở nhiều tỉnh',()=>{
 assert.equal(normalize('Đắk Lắk'),'dak lak');assert.equal(searchAdmin(index,{query:'00004',era:'current'}).items[0].name,'Phường Ba Đình');
 const all=searchAdmin(index,{query:'an binh',kind:'commune',era:'current',limit:100});assert.ok(all.total>1);assert.ok(new Set(all.items.map(x=>x.provinceCode)).size>1);
 const filtered=searchAdmin(index,{query:'an binh',kind:'commune',era:'current',province:all.items[0].provinceCode});assert.ok(filtered.total);assert.ok(filtered.items.every(x=>x.provinceCode===all.items[0].provinceCode));
});
test('phân trang không lặp kết quả; tìm rỗng có hướng xử lý',()=>{const a=searchAdmin(index,{limit:20}),b=searchAdmin(index,{offset:20,limit:20});assert.equal(a.items.length,20);assert.ok(!a.items.some(x=>b.items.some(y=>x.id===y.id)));assert.equal(searchAdmin(index,{query:'zzzzzz-not-a-real-place-zzzz'}).total,0);});
test('thay đổi loại đơn vị năm 2026 có ngày và nguồn riêng, không đổi mã',()=>{for(const [code,date] of [['75','2026-04-30'],['22','2026-09-01'],['24','2026-09-20']]){const p=index.provinces.get(code);assert.ok(p.name.startsWith('Thành phố'));assert.equal(p.effectiveFrom,date);assert.match(p.sourceUrl,/chinhphu\.vn/);}});
test('ranh tỉnh OCHA liên kết đủ mã tỉnh, polygon đóng và tọa độ hợp lệ',()=>{
 const geo=JSON.parse(fs.readFileSync(new URL('../public/data/provinces.geojson',import.meta.url)));assert.equal(geo.features.length,34);assert.equal(new Set(geo.features.map(f=>f.properties.provinceCode)).size,34);
 for(const f of geo.features){assert.ok(index.provinces.has(f.properties.provinceCode));assert.equal(f.properties.validOn,'2025-09-25');const polygons=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const poly of polygons)for(const ring of poly){assert.ok(ring.length>=4);assert.deepEqual(ring[0],ring.at(-1));for(const [lng,lat] of ring){assert.ok(Number.isFinite(lng)&&lng>=-180&&lng<=180);assert.ok(Number.isFinite(lat)&&lat>=-90&&lat<=90);}}}
});
