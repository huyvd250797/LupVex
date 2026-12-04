import {normalize} from './admin-data.js';
const officialHosts=new Set(['vanban.chinhphu.vn','chinhphu.vn','datafiles.chinhphu.vn','quyhoach.xaydung.gov.vn','congbao.chinhphu.vn']);
export const STAGES={approval:'Phê duyệt quy hoạch',adjustment:'Phê duyệt điều chỉnh',implementation:'Kế hoạch thực hiện',orientation:'Chủ trương điều chỉnh'};
export const LEVELS={provincial:'Quy hoạch tỉnh / thành',urban:'Quy hoạch chung đô thị'};
export function officialURL(value){try{const u=new URL(value);return u.protocol==='https:'&&officialHosts.has(u.hostname)&&!u.username&&!u.password;}catch{return false;}}
export function validatePlanning(data,provinceCodes){
 if(!data?.meta||!Array.isArray(data.records)||!Array.isArray(data.relations)||!data.records.length)throw Error('Danh mục quy hoạch thiếu dữ liệu.');
 const ids=new Set();
 for(const r of data.records){
  if(!r.id||ids.has(r.id)||!r.title||!r.number||!provinceCodes.has(r.provinceCode))throw Error('Hồ sơ thiếu định danh hoặc sai địa phương.');ids.add(r.id);
  if(!officialURL(r.sourceUrl)||!Array.isArray(r.attachments)||!r.attachments.some(a=>a.role==='decision'))throw Error('Hồ sơ thiếu nguồn chính thống hoặc văn bản gốc.');
  for(const a of r.attachments)if(!officialURL(a.url))throw Error('Tài liệu có đường dẫn ngoài nguồn đã cho phép.');
  if(!STAGES[r.documentStage]||!LEVELS[r.planningLevel]||r.planningGeometry!==null)throw Error('Phân loại quy hoạch không hợp lệ.');
  for(const d of [r.issuedDate,r.sourceRetrievedAt])if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||Number.isNaN(Date.parse(d)))throw Error('Ngày hồ sơ không hợp lệ.');
  if(r.effectiveDate&&(!r.effectiveEvidence||!officialURL(r.effectiveEvidence.url)))throw Error('Ngày hiệu lực thiếu căn cứ.');
  if(r.scopeBasis!=='issuance-boundary'||r.legalReviewStatus!=='not-fully-reviewed')throw Error('Không được tự khẳng định phạm vi hoặc hiệu lực hiện nay.');
 }
 for(const rel of data.relations)if(!ids.has(rel.from)||!ids.has(rel.to)||!['related','implementation'].includes(rel.relation))throw Error('Quan hệ hồ sơ thiếu đích hoặc chưa được xác minh.');
 if(data.meta.recordCount!==data.records.length||data.meta.planningGISCount!==0)throw Error('Thống kê độ phủ không khớp.');
 const coverage=[...new Set(data.records.map(r=>r.provinceCode))].sort();
 if(JSON.stringify(coverage)!==JSON.stringify([...data.meta.coveredProvinceCodes].sort()))throw Error('Độ phủ địa phương không khớp hồ sơ.');
 return data;
}
export function planningSearch(data,{query='',province='',level='all',stage='all',year='',effective='all',sort='newest'}={}){
 const words=normalize(query).split(' ').filter(Boolean);
 const result=data.records.filter(r=>(!province||r.provinceCode===province)&&(level==='all'||r.planningLevel===level)&&(stage==='all'||r.documentStage===stage)&&(!year||r.issuedDate.startsWith(year))&&(effective==='all'||(effective==='known'?!!r.effectiveDate:!r.effectiveDate))&&words.every(w=>normalize([r.number,r.title,r.sourceArea,r.issuer,r.signer,r.issuedDate].join(' ')).includes(w)));
 return result.sort((a,b)=>sort==='oldest'?a.issuedDate.localeCompare(b.issuedDate)||a.id.localeCompare(b.id):b.issuedDate.localeCompare(a.issuedDate)||a.id.localeCompare(b.id));
}
export function planningCoverage(data,provinces){return provinces.map(p=>({...p,documentCount:data.records.filter(r=>r.provinceCode===p.code).length,geometryCount:data.records.filter(r=>r.provinceCode===p.code&&r.planningGeometry).length}));}
export function relatedPlanning(data,id){return data.relations.filter(r=>r.from===id||r.to===id).map(r=>({...r,record:data.records.find(x=>x.id===(r.from===id?r.to:r.from))}));}
