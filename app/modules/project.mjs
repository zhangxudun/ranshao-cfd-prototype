import {parseSpec,flatten} from './boundary.mjs';
export function project(text){
 const raw=parseSpec(text),g=raw.几何??{},issues=[],ports=[];
 const w=g.炉膛宽度_m,d=g.炉膛深度_m,p=g.侧视轮廓_yz_m,ok=Number.isFinite;
 if(![w,d].every(x=>ok(x)&&x>0))issues.push('炉膛宽深缺失或无效');
 if(!Array.isArray(p)||p.length<3||!p.every(r=>Array.isArray(r)&&r.length===2&&r.every(ok)))issues.push('侧视轮廓需至少三个有效坐标对');
 const shell=issues.length?null:{width:w,depth:d,yz:p};
 for(const kind of ['燃烧器','燃尽风','侧燃尽风']){
 const list=g[kind];if(!Array.isArray(list)){issues.push(kind+'列表缺失或无效');continue}
 list.forEach((item,i)=>{const path=['几何',kind,i];
 if(!item||!['前墙','后墙'].includes(item.墙)||![item.x_m,item.z_m].every(ok)||Math.abs(item.x_m)>w/2){issues.push(path.join(' › ')+'：检查墙面和坐标');return}
 ports.push({kind,path,item});});}
 return {raw,rows:flatten(raw),shell,ports,issues};
}
