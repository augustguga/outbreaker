'use strict';
/* ================= CHEFES: cada um muda uma regra da musica. Sem tela e sem rede, para poder testar =================
   S no desenho do compasso e a vez do chefe. faz recebe as notas da frase e devolve as notas do compasso especial;
   vel muda o andamento daquele compasso; fim diz o que acontece conforme o acerto (a) e os toques fora de hora (fora). */
const CHEFES=[
 {n:'Duas Batidas',lab:'SÓ NAS DUAS',col:'#c08aff',pad:'AADASA',regra:'O olho pendurado bate duas vezes. Toque só com ele: nota fora de hora dói.',
  faz:c=>{const f=c.frase(c.i);return pega(f,[0,8])},fim:(a,fora)=>({fere:fora*.12,quebra:a>=.99&&!fora})},
 {n:'Cânone',lab:'REPITA A FRASE',col:'#ffb45a',pad:'AASADA',regra:'Os rostos devolvem o seu último compasso. Toque a mesma frase de novo.',
  faz:c=>copia(c.frase(c.i-1)),fim:a=>({quebra:a>=.9,para:a>=.9?1:0})},
 {n:'Fôlego',lab:'INSPIRE',col:'#8fd8ff',pad:'AADASF',regra:'O peito dele respira: um compasso lento, outro rápido. Acompanhe o fôlego dele.',vel:i=>[1,1,.84,1.14][((i%4)+4)%4],
  faz:c=>copia(c.frase(c.i)),fim:a=>({cura:a>=.85?.05:0,quebra:a>=.95})},
 {n:'Véu',lab:'DE MEMÓRIA',col:'#f0d8ff',pad:'AASDAA',regra:'O véu cobre as notas. É a frase que você acabou de tocar: repita de memória.',oculta:1,
  faz:c=>copia(c.frase(c.i-1)),fim:a=>({quebra:a>=.8,para:a>=.95?1:0})},
 {n:'Espelho',lab:'DE TRÁS PARA A FRENTE',col:'#fff0a8',pad:'AASADA',regra:'O serafim vira a frase ao contrário: a última nota vem primeiro.',
  faz:c=>espelho(c.frase(c.i-1)),fim:a=>({quebra:a>=.9})},
 {n:'Contratempo',lab:'NO CONTRATEMPO',col:'#ffe45c',pad:'AADASF',regra:'O salto dele empurra tudo para o meio do tempo. Toque no "e", não no número.',
  faz:c=>desloca(c.frase(c.i),2),fim:a=>({quebra:a>=.85})}];
const REGENTE={n:'Fermata',lab:'SILÊNCIO',col:'#c08aff',pad:'AADASF',regra:'Quando ele ergue o cetro, pare. Qualquer som nesse compasso dói.',
 faz:()=>[],fim:(a,fora)=>({fere:Math.min(1,fora*.3),quebra:!fora,cura:fora?0:.03})};
// o confronto final passa por todas as regras, uma de cada vez
const FINAL={n:'Última Partitura',lab:'',col:'#ffd89a',pad:'AASADSAF',regra:'Ele conhece todas as regras. Cada vez, uma delas volta.',final:1};
const copia=n=>n.map(q=>[...q]),pega=(n,ps)=>ps.map(p=>{const q=n.find(z=>z[0]>=p)||n[n.length-1]||[0,'bd'];return[p,...q.slice(1)]});
const espelho=n=>{const t=n.map(q=>q[0]);return n.map((q,k)=>[t[k],...n[n.length-1-k].slice(1)])};
const desloca=(n,d)=>n.filter(q=>q[0]+d<16).map(q=>[q[0]+d,...q.slice(1)]);
const chefeDe=m=>m.dread?DREADR:m.boss?m.final?FINAL:CHEFES[(m.seed||0)%6]:m.reg?m.final?FINAL:REGENTE:typeof PODER!='undefined'&&PODER[m.k]||null;
// qual regra vale neste compasso do final
const regraFinal=i=>[...CHEFES,REGENTE][Math.floor(((i%56)+56)%56/3)%7];
const velDe=(m,i)=>{if(m.raro)return velDe({...m,raro:0},i)*(1+.06*m.raro);if(m.dread)return parteD(i).k=='fim'?1.06:1;const c=chefeDe(m);return c&&c.vel?c.vel(i):1};
// c: {i, frase(i)}; devolve o compasso especial
function especial(m,c){let k=chefeDe(m);if(!k)return null;if(k.final)k=regraFinal(c.i);return{notas:k.faz(c),regra:k,oculta:k.oculta?1:0,vi:k.vi||0}}
if(typeof module!='undefined')module.exports={CHEFES,REGENTE,FINAL,chefeDe,regraFinal,velDe,especial,espelho,desloca,pega,copia};
