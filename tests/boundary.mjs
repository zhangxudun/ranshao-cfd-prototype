import assert from 'node:assert/strict';
import {parseSpec,flatten} from '../app/modules/boundary.mjs';
for(const s of ['{','null','[]','{}','{"问题":{}}','{"边界":[null," "]}'])assert.throws(()=>parseSpec(s));
const rows=flatten(parseSpec('{"边界":{"表压_Pa":-80,"输入":[0,false]},"考核":[]}'));
assert.deepEqual(rows.map(r=>r[2]),['-80','0','false','[]']);
assert.equal(rows[0][3],'Pa');
