import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cosine,recommend,catalog} from './ranking.mjs';
test('empty history starts with the most reviewed item',()=>assert.equal(recommend([])[0].id,'mix'));
test('audio history moves percussion ahead of web templates',()=>assert.equal(recommend([{id:'mix'}])[0].id,'beats'));
test('seen items are excluded',()=>assert.ok(!recommend([{id:'node'}]).some(p=>p.id==='node')));
test('a recent save outweighs an old page view',()=>assert.equal(recommend([{id:'mix',days:28},{id:'node',saved:true}])[0].id,'data'));
test('invalid and empty vectors have no similarity',()=>{assert.equal(cosine([0],[1]),0);assert.equal(cosine([1,2],[1]),0)});
test('no unseen items produces no duplicates',()=>assert.deepEqual(recommend(catalog),[]));
