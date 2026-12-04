import area from '@turf/area';
import length from '@turf/length';
import kinks from '@turf/kinks';
import {polygon, lineString} from '@turf/helpers';
export function parseCoordinates(text) {
  const m=text.trim().match(/^([-+]?\d+(?:\.\d+)?)\s*[,;]\s*([-+]?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const lat=Number(m[1]),lng=Number(m[2]);
  if(Math.abs(lat)>90||Math.abs(lng)>180) throw Error('Vĩ độ phải từ -90 đến 90, kinh độ từ -180 đến 180.');
  return [lat,lng];
}
export function measure(points,mode) {
  if(points.length<(mode==='area'?3:2)) return null;
  const coords=points.map(([lat,lng])=>[lng,lat]);
  const feature=mode==='area'?polygon([[...coords,coords[0]]]):lineString(coords);
  if(mode==='area'&&kinks(feature).features.length) throw Error('Các cạnh đang cắt nhau. Hoàn tác điểm để vẽ một vùng không tự giao.');
  const meters=length(mode==='area'?lineString([...coords,coords[0]]):feature,{units:'meters'});
  const squareMeters=mode==='area'?area(feature):null;
  if(mode==='area'&&squareMeters<0.01) throw Error('Vùng đo chưa có diện tích. Hãy chọn các điểm không thẳng hàng.');
  return {feature,meters,squareMeters};
}
export function formatLength(m){return m>=1000?`${(m/1000).toLocaleString('vi-VN',{maximumFractionDigits:2})} km`:`${m.toLocaleString('vi-VN',{maximumFractionDigits:1})} m`;}
export function formatArea(m){return m>=10000?`${(m/10000).toLocaleString('vi-VN',{maximumFractionDigits:3})} ha`:`${m.toLocaleString('vi-VN',{maximumFractionDigits:1})} m²`;}
