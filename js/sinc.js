'use strict';
/* ================= RELOGIO DA BANDA: descobre quanto o relogio do outro esta adiantado e corrige o compasso aos poucos. Sem rede, para testar ================= */
class Relogio{constructor(){this.a=[];this.n=0}
 // t0: enviei (meu relogio), s: ele respondeu (relogio dele), t1: chegou (meu relogio). Tudo em milissegundos
 amostra(t0,s,t1){const rtt=t1-t0;if(!(rtt>=0&&rtt<3000))return;this.n++;this.a.push({rtt,o:s-(t0+t1)/2,t:t1});const v=t1-60000;this.a=this.a.filter(q=>q.t>v).slice(-24)}
 // as viagens mais rapidas sao as menos tortas: media das tres melhores
 get melhores(){return[...this.a].sort((x,y)=>x.rtt-y.rtt).slice(0,3)}
 get pronto(){return this.a.length>=3}
 get rtt(){const m=this.melhores;return m.length?m[0].rtt:180}
 get dif(){const m=this.melhores;return m.length?m.reduce((s,q)=>s+q.o,0)/m.length:0}
 // hora do relogio dele, no meu
 meu(p){return p-this.dif}}
/* e: quanto o meu compasso esta atrasado em relacao ao certo (segundos). Ate 8 ms ninguem percebe; ate 400 ms corrige um pouco por compasso; acima disso, pula */
const SINC={morto:.008,passo:.024,pulo:.4};
const corrige=e=>Math.abs(e)<SINC.morto?0:Math.abs(e)>SINC.pulo?e:Math.max(-SINC.passo,Math.min(SINC.passo,e*.6));
/* Contraponto: dois instrumentos diferentes, os dois com 85% ou mais, no mesmo compasso de defesa */
const CONTRA=.85;
function contraponto(L){const b=L.filter(q=>q.a>=CONTRA);return b.some((q,i)=>b.some((z,j)=>j>i&&z.ins!=q.ins))}
/* papeis: so valem na cripta, com duas pessoas ou mais, e cada papel com um dono */
const PAPEIS={escudo:{n:'Escudo',d:'O golpe que entra em você cai 20%; nos outros, 12%.'},batedor:{n:'Batedor',d:'O barulho de toda a banda chega só a 75% da distância.'},voz:{n:'Voz',d:'Todo ataque da banda fere 8% a mais.'},alento:{n:'Alento',d:'Resgate pede 50% das notas e levanta com metade da vida. Defender com 80% cura 2%.'}};
function papeisAtivos(L){const o={};if(L.length<2)return o;for(const q of L)if(PAPEIS[q.pp])o[q.pp]=o[q.pp]?-1:q.id;for(const k in o)if(o[k]===-1)delete o[k];return o}
// resgate: nota minima e quanto da vida volta
const resgateDe=al=>al?{min:.5,vida:.5}:{min:.7,vida:.3};
if(typeof module!='undefined')module.exports={Relogio,SINC,corrige,contraponto,CONTRA,PAPEIS,papeisAtivos,resgateDe};
