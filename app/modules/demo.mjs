import 几何 from '../data/geometry-350.mjs';
const title='350MW超临界燃煤锅炉 · 仅几何规约';
document.querySelector('header').textContent='燃烧 CFD / '+title+' · 只读';
const reset=document.getElementById('reset'),status=document.getElementById('statusLine');reset.textContent='恢复350MW几何';reset.nextElementSibling;
document.querySelector('main small').textContent='导入仅供②查看，不改变①。仅使用允许展示的文件。';
new MutationObserver(()=>{if(status.textContent.startsWith('虚构样例 · '))status.textContent=status.textContent.replace('虚构样例',title)}).observe(status,{childList:true});
queueMicrotask(()=>document.querySelector('nav button').click());
export default {几何};