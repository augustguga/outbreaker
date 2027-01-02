/* segundo plano: monta o corpo escolhido sem travar o jogo */
importScripts('gente3.js'+location.search,'gente3c.js'+location.search);
onmessage=e=>{const{id,s,I,q,ci}=e.data;let r=null,er='';try{r=GENTE3.empacota(s,I,q,ci)}catch(x){er=x.message}const T=[];if(r){for(const g of r.g)T.push(g.i.buffer,g.uv.buffer,g.t.buffer,g.p.buffer,g.n.buffer);for(const m of r.mats)T.push(m.t.buffer)}postMessage({id,r,er},T)};
