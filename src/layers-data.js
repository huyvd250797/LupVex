export const DEFAULT_ORDER=['focus','administrative'];
export const DEFAULT_OPACITY={base:100,administrative:100,focus:100};
export function clampOpacity(value){const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(100,Math.round(n))):100;}
export function restoreLayerSettings(raw,ids=DEFAULT_ORDER){
 let data;try{data=typeof raw==='string'?JSON.parse(raw):raw;}catch{data=null;}
 const saved=Array.isArray(data?.order)?data.order:[];
 const order=[...new Set(saved.filter(id=>ids.includes(id))),...ids.filter(id=>!saved.includes(id))];
 const opacity=Object.fromEntries(['base',...ids].map(id=>[id,clampOpacity(data?.opacity?.[id]??100)]));
 return {order,opacity,baseVisible:data?.baseVisible!==false,boundaryVisible:data?.boundaryVisible!==false};
}
export function moveLayer(order,id,direction){const next=[...order],i=next.indexOf(id),j=i+direction;if(i<0||j<0||j>=next.length||![-1,1].includes(direction))return next;[next[i],next[j]]=[next[j],next[i]];return next;}
export function validBounds(bounds){return Array.isArray(bounds)&&bounds.length===4&&bounds.every(Number.isFinite)&&bounds[0]>=-180&&bounds[2]<=180&&bounds[1]>=-85.05112878&&bounds[3]<=85.05112878&&bounds[0]<bounds[2]&&bounds[1]<bounds[3];}
export function officialGISURL(value){try{const u=new URL(value);return u.protocol==='https:'&&u.hostname.endsWith('.gov.vn')&&!u.username&&!u.password;}catch{return false;}}
export function approvedWMS(r){return r?.integrationStatus==='approved'&&r.technicalVerified===true&&r.permissionVerified===true&&r.type==='wms'&&r.crs==='EPSG:3857'&&r.version==='1.1.1'&&validBounds(r.bounds)&&officialGISURL(r.url)&&officialGISURL(r.sourceUrl)&&officialGISURL(r.permissionEvidenceUrl)&&officialGISURL(r.legendUrl)&&typeof r.layerName==='string'&&/^[\w:.,-]+$/.test(r.layerName)&&typeof r.attribution==='string'&&r.attribution.length>0&&!!r.sourceDate&&/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedAt||'');}
export function validateLayerRegistry(data){
 if(data?.schemaVersion!==1||!Array.isArray(data.planning))throw Error('Danh mục lớp không hợp lệ.');
 const ids=new Set(['base','administrative','focus']);
 for(const r of data.planning){if(!r.id||!/^[a-z0-9-]+$/.test(r.id)||ids.has(r.id)||!r.title||!officialGISURL(r.sourceUrl))throw Error('Lớp thiếu định danh hoặc nguồn chính thống.');ids.add(r.id);if(!['restricted','unverified','approved'].includes(r.integrationStatus))throw Error('Trạng thái lớp không hợp lệ.');if(r.integrationStatus==='approved'&&!approvedWMS(r))throw Error('Lớp chưa đủ bằng chứng kỹ thuật hoặc quyền sử dụng.');}
 return data;
}
export function layerViewStatus({visible,opacity=100,loading=false,error=false,bounds=null,zoom=6,minZoom=3,maxZoom=19,viewBounds}){
 if(error)return 'Lỗi tải · có thể thử lại';if(!visible)return 'Đang tắt';if(loading)return 'Đang tải…';if(opacity===0)return 'Độ hiển thị 0%';
 if(zoom<minZoom||zoom>maxZoom)return `Hiển thị ở zoom ${minZoom}–${maxZoom}`;
 if(bounds&&viewBounds&&(bounds[2]<viewBounds[0]||bounds[0]>viewBounds[2]||bounds[3]<viewBounds[1]||bounds[1]>viewBounds[3]))return 'Ngoài phạm vi lớp';
 return 'Đang bật';
}
