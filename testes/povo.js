// a cidade: moradores sempre diferentes, papeis completos e nenhum texto quebrado
const{t,fim}=require('./base'),V=require('../js/povo.js'),{CASOS,gerPovo,pvTx,falasV}=V;
const nomes=new Set(),todos=[];for(let s=1;s<=400;s++){const L=gerPovo(s*977);t('onze '+s,L.length==11&&new Set(L.map(q=>q.pn)).size==11);t('rostos '+s,new Set(L.map(q=>q.k.slice(0,-1))).size==11);t('lacos '+s,L.every(q=>q.la.length>=2&&q.la.every(l=>L.find(z=>z.id==l[0]).la.some(w=>w[0]==q.id))));nomes.add(L.map(q=>q.n).join());todos.push(L)}
t('nenhuma cidade repete',nomes.size==400);t('mesma semente, mesma gente',JSON.stringify(gerPovo(5))==JSON.stringify(gerPovo(5)));
const ok=(s,q)=>typeof s=='string'&&s.length>3&&!/[{}|]|undefined|  /.test(s);
for(const[k,C]of Object.entries(CASOS)){t(k+' tem 3 etapas ou mais',C.et.length>=3);const u=C.et[C.et.length-1];t(k+' termina em escolha',u.fin&&u.fin.length>=2);t(k+' tem consequencia se ignorar',C.perde&&(C.perde.ef.morre||C.perde.ef.parte));for(const ga of'mf')for(const gb of'mf'){const E={a:{pn:'Ana',g:ga},b:{pn:'Rui',g:gb},x:{pn:'X',g:ga}};const L=[C.ab,C.perde.t,...C.tm,...C.et.flatMap(e=>[e.ob,e.tx||e.ob,e.pd||e.ob,...(e.vt||[]),...(e.d?falasV(e.d):[]).flatMap(f=>[f.t,...(f.r||[]).flatMap(r=>[r[0],r[1]||r[0]])]),...(e.fin||[]).flatMap(f=>[f.b,f.t,f.ef.tum||'ok ok'])])];for(const s of L)t(k+' texto: '+s.slice(0,30),ok(pvTx(s,E)))}
 for(const e of C.et)t(k+' etapa valida',(e.q&&'ab'.includes(e.q)&&e.d)||((e.ac||e.lu||e.fu)&&e.r&&e.tx))
 for(const e of C.et)for(const f of e.d?falasV(e.d):[{t:e.tx}])t(k+' caixa curta: '+f.t.slice(0,24),f.t.length<=300);
 if(C.et.some(e=>e.it&&!e.pd))t(k+' pedido falado',false)}
const CV=Object.values(CASOS),toca=CV.filter(C=>C.et.some(e=>e.mu||(e.fin||[]).some(f=>f.mu))).length;t('metade das historias usa o instrumento ('+toca+')',toca>=7);t('fuga, vigilia e luta aparecem',['fu','vi','lu'].every(x=>CV.filter(C=>C.et.some(e=>e[x])).length>=2));t('nenhuma fala cita o guia antigo',!/Ivo|dia do silêncio/.test(JSON.stringify([CASOS,V.PVS])));
for(const j in V.PVF)for(const f of V.PVF[j])for(const s of f)t('fala',ok(pvTx(s,{x:{pn:'X',g:'f'}})));
fim('povo');
