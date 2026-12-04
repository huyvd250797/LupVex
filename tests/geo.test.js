import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseCoordinates,measure} from '../src/geo.js';
test('tọa độ: chấp nhận WGS84, loại phạm vi sai và địa danh',()=>{assert.deepEqual(parseCoordinates('10.77, 106.70'),[10.77,106.7]);assert.equal(parseCoordinates('Biên Hòa'),null);assert.throws(()=>parseCoordinates('91,106'));assert.throws(()=>parseCoordinates('10,181'));});
test('khoảng cách geodesic 1 độ trên xích đạo khoảng 111.195 km',()=>{assert.ok(Math.abs(measure([[0,0],[0,1]],'distance').meters-111195.08)<2);});
test('diện tích và thứ tự tọa độ GeoJSON, chu vi khép kín',()=>{const r=measure([[0,0],[0,1],[1,1],[1,0]],'area');assert.ok(Math.abs(r.squareMeters-12363718145)<10000);assert.ok(r.meters>444000&&r.meters<445000);assert.deepEqual(r.feature.geometry.coordinates[0][1],[1,0]);assert.deepEqual(r.feature.geometry.coordinates[0][0],r.feature.geometry.coordinates[0].at(-1));});
test('vùng tự giao và vùng thẳng hàng không được xuất như diện tích hợp lệ',()=>{assert.throws(()=>measure([[0,0],[1,1],[0,1],[1,0]],'area'));assert.throws(()=>measure([[0,0],[0,1],[0,2]],'area'));});
test('chưa đủ điểm không trả kết quả giả',()=>{assert.equal(measure([],'distance'),null);assert.equal(measure([[10,106],[11,107]],'area'),null);});
