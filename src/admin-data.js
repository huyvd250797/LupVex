export function normalize(value=''){
 return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/\b(tp|thanh pho|tinh|phuong|xa|dac khu|quan|huyen|thi tran)\b/g,' ').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
}
export function buildAdminIndex(data){
 const provinces=new Map(data.provinces.map(p=>[p.code,p]));
 const communes=new Map(data.communes.map(c=>[c.code,c]));
 const records=[];
 for(const p of data.provinces){
  records.push({id:`p-${p.code}`,kind:'province',era:'current',name:p.name,provinceCode:p.code,province:p.name,code:p.code,targetCode:p.code,source:p.source,effectiveFrom:p.effectiveFrom});
  for(const a of p.formerNames||[])records.push({id:`pa-${p.code}-${a}`,kind:'province',era:'old',name:a,provinceCode:p.code,province:p.name,targetCode:p.code,scope:'Đối chiếu đơn vị cấp tỉnh; không chuyển đổi địa chỉ từng số nhà.',source:'province-merger'});
 }
 for(const c of data.communes){const p=provinces.get(c.provinceCode);records.push({id:`c-${c.code}`,kind:'commune',era:'current',name:c.name,provinceCode:c.provinceCode,province:p.name,code:c.code,targetCode:c.code,source:'compiled',resolution:c.resolution});}
 data.mappings.forEach((r,i)=>{const c=communes.get(r.targetCode),p=provinces.get(r.provinceCode);if(!c||!p)return;records.push({id:`m-${i}`,kind:'commune',era:'old',name:r.name,alias:r.alias,district:r.district,oldProvince:r.oldProvince,code:r.oldCode,provinceCode:r.provinceCode,province:p.name,targetCode:c.code,targetName:c.name,scope:r.scope,source:'compiled',resolution:c.resolution});});
 return {records:records.map(r=>({...r,search:normalize([r.name,r.alias,r.district,r.oldProvince,r.province,r.code,r.targetName].filter(Boolean).join(' ')),nameSearch:normalize(r.name)})),provinces,communes};
}
export function searchAdmin(index,{query='',province='',kind='all',era='all',limit=30,offset=0}={}){
 const q=normalize(query),words=q.split(' ').filter(Boolean);
 const hits=index.records.filter(r=>(!province||r.provinceCode===province)&&(kind==='all'||r.kind===kind)&&(era==='all'||r.era===era)&&words.every(w=>r.search.includes(w)));
 hits.sort((a,b)=>{
  const score=r=>(q&&r.code===query.trim()?1000:0)+(q&&r.nameSearch===q?100:0)+(r.era==='current'?10:0)+(r.kind==='province'?1:0);
  return score(b)-score(a)||a.name.localeCompare(b.name,'vi')||a.province.localeCompare(b.province,'vi');
 });
 return {total:hits.length,items:hits.slice(offset,offset+limit)};
}
export function mappingsFor(data,record){
 return data.mappings.filter(r=>record.kind==='province'?r.provinceCode===record.provinceCode:record.era==='old'?((record.code&&r.oldCode===record.code)||(!record.code&&r.name===record.name&&r.oldProvince===record.oldProvince&&r.district===record.district)):r.targetCode===record.targetCode);
}
