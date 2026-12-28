'use strict';
/* ================= TEMAS DOS MONSTROS: oito compassos num modo antigo. Sem som, para testar: node testes/temas.js =================
   A apresenta | A volta mudado | B vira, com frase propria | A resolve em casa.
   TEMAM[k]: [modo, tonica, B1, B2, familia]. familia: a forma adulta canta o tema da jovem, mais grave e mais lento.
   A nota que da nome ao modo aparece sempre: dorico 5, frigio 1, mixo 6, eolio (menor) 5. */
const TEMAM={
 murmurador:['menor',57,'5.4 4.4 5.8','3.4 2.4 4.8'],rastejante:['frigio',57,'3.4 3.4 4.4 3.4','1.4 1.4 3.8'],carpideira:['menor',62,'7.6 6.2 5.8','4.6 5.2 4.8'],enxame:['dorico',62,'5.2 7.2 5.2 4.2 5.4 7.4','3.2 5.2 3.2 2.2 4.8'],
 oco:['dorico',57,'5.8 7.8','6.4 5.4 4.8'],afogado:['menor',57,'5.8 3.8','4.12 2.4'],costela:['frigio',64,'1.4 5.4 1.4 5.4','4.4 3.4 1.8'],geada:['dorico',62,'7.4 5.4 7.8','6.4 5.4 4.8'],
 lebre:['mixo',62,'6.4 6.4 4.4 6.4','5.4 4.4 6.8'],lume:['dorico',62,'7.4 5.4 4.8','3.4 5.4 4.8'],medusa:['dorico',57,'9.4 7.4 5.4 3.4','6.8 4.8'],chapeu:['mixo',62,'4.4 6.4 4.8','5.4 3.4 1.8'],
 sapo:['dorico',50,'3.8 5.8','4.4 3.4 1.8'],lira:['menor',57,'5.4 0.4 5.4 0.4','6.4 5.4 4.8'],vibora:['frigio',64,'5.2 4.2 5.4 7.4 5.4','4.4 3.4 1.8'],escorpiao:['frigio',57,'5.4 5.4 3.8','4.2 3.2 1.4 4.8'],
 golem:['mixo',52,'6.8 4.8','5.8 1.8'],lobo:['menor',62,'7.4 5.4 7.8','6.4 4.4 5.8'],coruja:['mixo',57,'0.4 6.4 0.4 6.4','5.4 4.4 1.8'],aranha:['frigio',57,'5.4 1.4 5.4 4.4','3.4 4.4 1.8'],
 olho:['frigio',62,'4.4 5.4 7.8','5.4 4.4 1.8'],devorador:['frigio',52,'3.4 3.4 5.4 4.4','1.4 3.4 1.8'],verme:['menor',52,'5.8 4.4 3.4','4.8 1.8'],unicornio:['mixo',62,'6.4 5.4 4.4 6.4','8.4 6.4 4.8'],
 fada:['mixo',62,'6.2 4.2 6.4 5.4 4.4','8.2 6.2 4.4 6.8'],morcego:['frigio',64,'7.4 5.4 4.4 5.4','8.4 7.4 5.8'],noiva:['menor',57,'7.4 5.4 4.4 5.4','8.4 7.4 4.8'],arauto:['frigio',57,'5.4 5.4 7.8','4.4 4.4 1.8'],
 semvoz:['frigio',57,'5.6 4.2 1.8','3.4 1.4 4.8'],bocaral:['frigio',62,'5.2 7.2 5.4 4.2 5.2 1.4','3.2 3.2 5.4 4.8'],pausa:['dorico',57,'5.4 -.4 7.4 -.4','6.4 -.4 4.8'],
 fagulim:['menor',62,'5.4 7.4 5.4 4.4','6.4 4.4 1.8'],fagorro:['frigio',57,'5.4 7.4 8.4 7.4','5.4 4.4 1.8','fagulim'],fagnarok:['frigio',52,'8.4 7.4 5.4 7.4','5.4 8.4 4.8','fagulim'],
 brotim:['dorico',62,'5.4 7.4 5.4 3.4','6.4 5.4 4.8'],ramalude:['dorico',57,'7.4 5.4 3.4 5.4','6.4 4.4 1.8','brotim'],carvalira:['menor',52,'5.4 7.4 9.8','8.4 6.4 4.8','brotim'],
 gotuba:['dorico',62,'5.4 7.4 5.8','6.4 4.4 1.8'],marulho:['dorico',57,'5.4 7.4 8.4 7.4','6.4 3.4 4.8','gotuba'],baritono:['dorico',50,'5.8 7.4 9.4','8.4 6.4 4.8','gotuba'],
 lebrumbo:['menor',57,'5.4 5.4 7.4 5.4','4.4 6.4 1.8','lebre'],lumiaria:['dorico',57,'9.4 7.4 5.4 7.4','6.4 8.4 4.8','lume'],cogumestre:['dorico',52,'3.4 5.4 7.8','6.4 5.4 1.8','chapeu'],
 invernal:['menor',57,'5.4 7.4 9.8','8.4 7.4 4.8','lobo'],cronocoruja:['menor',57,'0.4 5.4 0.4 8.4','7.4 5.4 1.8','coruja'],vitralha:['frigio',57,'7.2 5.2 7.4 8.4 5.4','4.4 7.4 1.8','vibora'],
 sapabade:['dorico',45,'5.8 7.8','6.4 3.4 1.8','sapo'],tempestusa:['dorico',52,'9.4 8.4 7.4 5.4','6.8 8.8','medusa'],quartzarca:['menor',50,'5.8 9.8','8.8 4.8','golem'],
 imitador:['frigio',57,'5.4 7.4 5.4 4.4','1.4 4.4 1.8'],gatuno:['dorico',62,'5.2 3.2 5.4 7.4 5.4','4.2 2.2 3.4 1.8'],
 carpa:['dorico',62,'5.4 3.4 5.4 7.4','6.4 4.4 1.8'],lenho:['dorico',57,'3.4 5.4 7.4 5.4','4.4 6.4 1.8'],bagre:['dorico',52,'5.8 3.4 5.4','6.4 4.4 1.8'],espinhaco:['frigio',64,'3.4 1.4 5.4 1.4','4.4 7.4 1.8'],
 vidrada:['menor',62,'9.4 7.4 5.4 7.4','8.4 6.4 4.8'],tripa:['frigio',57,'1.4 5.4 1.4 7.4','5.4 3.4 1.8'],vela:['dorico',57,'7.4 5.4 3.4 5.4','6.8 4.8'],relicario:['menor',57,'5.6 3.2 5.8','4.6 6.2 1.8'],serafim:['mixo',62,'9.4 7.4 6.4 4.4','5.4 6.4 8.8']};
const DIMC={dorico:5,menor:1,frigio:4,mixo:2,maior:6,harm:1,dom:2};
// acorde de cada compasso: o que melhor abraca as notas longas e os tempos fortes, sem o acorde diminuto, e preferindo andar
function acordesT(mel,modo){const ch=[];mel.forEach((b,i)=>{let t=0;const N=[];for(const w of b.split(' ')){const[g,d]=w.split('.');if(g!='-')N.push([t,((+g%7)+7)%7,+d]);t+=+d}if(i==0||i==mel.length-1)return ch.push(0);const pt=q=>N.reduce((a,[t,g,d])=>a+([0,2,4].some(z=>(q+z)%7==g)?d*(t%8==0?2.2:t%4==0?1:.5):0),0)-(ch[i-1]==q?1.6:0)+(q==0?.4:0);ch.push([0,1,2,3,4,5,6].filter(q=>q!=(DIMC[modo]??9)).map(q=>[pt(q),q]).sort((a,z)=>z[0]-a[0])[0][1])});return ch}
/* as tres fases da luta: inteiro, ferido, desesperado. A forma e a mesma; muda a densidade */
function temaM(k,mel,fase=0){const F=FRS,X=TEMAM[k],A=F.le(X&&X[4]?BST[X[4]].mel.split('|')[0]:mel[0]),B=F.le(mel[1]||mel[0]),V=X?[F.le(X[2]),F.le(X[3])]:[F.sobe(F.vira(A),2),F.volta(B)];
 // a segunda vez termina aberta, uma nota acima de casa; a ultima fecha
 const abre=n=>{const o=n.map(q=>[...q]);let i=o.length-1;while(i>0&&o[i][0]==null)i--;if(o[i][0]!=null)o[i][0]=o[i][0]>=5?6:1;return o},muda=n=>{const o=n.map(q=>[...q]),i=o.findIndex((q,j)=>j&&q[0]!=null);if(i>0)o[i][0]=lim9(o[i][0]+1);return o};
 let L=[A,B,muda(A),abre(B),V[0],V[1],A,F.cad(B)];
 if(fase==1)L=[F.orna(A),B,F.sobe(A,2),abre(F.orna(B)),V[0],F.orna(V[1]),F.orna(A),F.cad(B)];
 if(fase==2)L=[F.pedal(A),F.orna(B),F.sobe(F.pedal(A),2),abre(F.pedal(B)),F.pedal(V[0]),F.orna(V[1]),F.pedal(F.sobe(A,4)),F.cad(F.orna(B))];
 return L.map(F.esc)}
if(typeof module!='undefined'){const f=require('./forma.js');globalThis.FRS=globalThis.FRS||f.FRS;globalThis.lim9=globalThis.lim9||(g=>g<0?g+7:g>9?g-7:g);module.exports={TEMAM,temaM,acordesT,DIMC}}
