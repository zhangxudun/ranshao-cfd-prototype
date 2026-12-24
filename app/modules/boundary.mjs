const groups=['问题','几何','边界','求解模型'];
function populated(x){if(x==null)return false;if(typeof x==='object')return Object.values(x).some(populated);return typeof x!=='string'||x.trim().length>0}
export function parseSpec(text){const j=JSON.parse(text);if(!j||Array.isArray(j)||typeof j!=='object'||!groups.some(k=>typeof j[k]==='object'&&populated(j[k])))throw Error('未找到有效规约参数');return j}
export function flatten(j){const rows=[];function visit(v,p){if(v&&typeof v==='object'&&Object.keys(v).length){for(const [k,x] of Object.entries(v))visit(x,p.concat(k));return}const unit=p.at(-1)?.match(/_(kg_s|m_s|Pa|m|K|%|J_kg|W_K|W|kg_m3|m2K_W|J_kgK|J_kmol|1_s)$/)?.[1]||'—';rows.push([p[0],p.join(' › '),typeof v==='string'?v:JSON.stringify(v),unit])}visit(j,[]);return rows}
