'use strict';
/* ================= PODERES: ate tres em fila. Os de classe e de chefe estao aqui; os das melodias de monstro nascem em js/poder.js. Sem tela, para poder testar =================
   tp: o que faz; at: atributo que aumenta a forca; f: forca base (dano em compassos, cura em fracao da vida);
   custo: quanto da barra gasta (a barra vai ate 100); chefe: quem solta */
if(typeof module!='undefined')Object.assign(globalThis,require('./regras.js'));
const SOLOS={
 quebra:{n:'Quebra-osso',r:0,tp:'dano',at:'pot',el:'F',custo:90,f:3.4,quebra:1,cls:'guerreiro',d:'Dano alto e quebra a guarda.'},
 alento:{n:'Alento',r:0,tp:'cura',at:'res',el:'L',custo:80,f:.26,dano:1,limpa:1,cls:'curandeiro',d:'Cura a banda e fecha feridas.'},
 muralha:{n:'Muralha',r:0,tp:'escudo',at:'def',el:'L',custo:80,f:.7,pro:3,dano:1.2,cls:'paladino',d:'Protege a banda por 3 ataques do monstro.'},
 degola:{n:'Degola',r:0,tp:'veneno',at:'pre',el:'S',custo:80,f:.03,ven:3,dano:2,cls:'assassino',d:'Golpe e sangria por 3 compassos.'},
 crescendo:{n:'Crescendo',r:0,tp:'banda',at:'rit',el:'R',custo:80,f:.35,bnd:5,dano:1.4,cls:'bardo',d:'Aumenta o dano da banda por 5 compassos.'},
 raiz:{n:'Raiz',r:0,tp:'veneno',at:'res',el:'N',custo:75,f:.028,ven:5,dano:1,limpa:1,cls:'druida',d:'Veneno por 5 compassos e limpa suas feridas.'},
 badalada:{n:'Badalada Muda',r:2,tp:'paralisia',at:'en',el:'S',custo:95,f:2,dano:1,area:1,chefe:0,d:'Paralisa todos os monstros em volta por 2 compassos.'},
 cera:{n:'Cera Derretida',r:1,tp:'veneno',at:'res',el:'F',custo:85,f:.034,ven:6,dano:1.2,area:1,chefe:1,d:'Queima todos os monstros por 6 compassos.'},
 fole:{n:'Fole do Avô',r:1,tp:'cura',at:'en',el:'L',custo:90,f:.38,dano:0,san:1,chefe:2,d:'Cura forte e devolve toda a lucidez.'},
 veu:{n:'Véu da Noiva',r:2,tp:'escudo',at:'vel',el:'L',custo:85,f:1,pro:2,dano:.8,chefe:3,d:'Os próximos 2 ataques atravessam você.'},
 serafim:{n:'Seis Asas',r:3,tp:'cura',at:'res',el:'L',custo:100,f:.6,dano:1,limpa:1,pro:1,chefe:4,d:'A maior cura, mais um ataque de proteção.'},
 trovoada:{n:'Trovoada',r:2,tp:'dano',at:'pot',el:'R',custo:100,f:3.6,quebra:1,area:1,chefe:5,d:'Dano alto em todos e quebra a guarda.'},
 fermata:{n:'Fermata',r:3,tp:'paralisia',at:'en',el:'S',custo:100,f:3,dano:2,area:1,chefe:'reg',d:'O tempo para: 3 compassos de paralisia para todos.'},
 voz:{n:'Primeira Voz',r:4,tp:'dano',at:'pot',el:'L',custo:100,f:5,quebra:1,area:1,cura:.2,chefe:'final',d:'A canção que fez o mundo. Fere todos e cura você.'}};
/* peso em compassos e a melodia que se treina na fogueira para cada um */
{const PZ=[6,8,10,12,12],ML={quebra:'investida',alento:'balsamo',muralha:'egide',degola:'veneno',crescendo:'refrao',raiz:'orvalhar',badalada:'b0',cera:'b1',fole:'b2',veu:'b3',serafim:'b4',trovoada:'b5',fermata:'reg',voz:'insone'};for(const k in SOLOS){const s=SOLOS[k];s.pz=PZ[s.r];s.mel=ML[k];if(s.chefe!=null)s.dono=1}}
const SOLO_TP={dano:'Dano',cura:'Cura',escudo:'Proteção',veneno:'Veneno',banda:'Banda',paralisia:'Paralisia'},SOLO_IC={dano:'✦',cura:'✚',escudo:'⛨',veneno:'☣',banda:'♫',paralisia:'✳'};
/* chance de cada raridade cair do proprio chefe; cada tentativa sem sorte soma GARANTIA, ate cair.
   Separado disso, todo chefe tem CLASSE de chance de soltar um Solo de classe que saiu do sorteio. */
const DROP={chance:[1,.35,.25,.12,1],garantia:.08,classe:.15,max:5};
const vagasSolo=l=>vagasP(l);
const soloDe=m=>Object.keys(SOLOS).find(k=>SOLOS[k].chefe===(m.final?'final':m.reg?'reg':m.boss?(m.seed||0)%6:-1));
const chanceSolo=(d,k)=>Math.min(1,DROP.chance[SOLOS[k].r]+((d.azar||{})[k]||0)*DROP.garantia);
// d.solo guarda {nivel, copias}; repetido vira copia
function ganhaCopia(d,k){d.solo=d.solo||{};const q=d.solo[k];if(q){q.c++;return'copia'}d.solo[k]={n:1,c:0};return'novo'}
function sorteiaSolos(d,m,rng=Math.random){const L=[],k=soloDe(m);d.azar=d.azar||{};if(k){if(rng()<chanceSolo(d,k)){L.push(k);d.azar[k]=0}else d.azar[k]=(d.azar[k]||0)+1}if(rng()<DROP.classe){const C=Object.keys(SOLOS).filter(z=>SOLOS[z].cls);L.push(C[Math.floor(rng()*C.length)])}return L}
const custoFusao=n=>n;// copias para sair do nivel n
function fundeSolo(d,k){const q=(d.solo||{})[k];if(!q||q.n>=DROP.max||q.c<custoFusao(q.n))return false;q.c-=custoFusao(q.n);q.n++;return true}
// copia que sobra vira essencia do elemento
function desfazSolo(d,k){const q=(d.solo||{})[k];if(!q||q.c<1)return 0;q.c--;const e='ess',n=3+SOLOS[k].r*2;d.inv[e]=(d.inv[e]||0)+n;return n}
// forca final: atributo do Solo, nivel de fusao e o que a arvore da
const forcaSolo=(u,k,n=1)=>{const s=SOLOS[k];return s.f*(1+.012*Math.max(0,u.a[s.at]-8))*(1+.15*(n-1))*(1+(u.ps.solop||0))};
// equipa sem repetir, sem passar das vagas e com um so poder de chefe
function equipaSolo(d,i,k){const v=vagasSolo(d.lvl),L=d.solos=(d.solos||[]).slice(0,VAGASP);if(i<0||i>=v||!(d.solo||{})[k]||!SOLOS[k])return false;const j=L.indexOf(k);if(j>=0)L[j]=L[i]||null;else if(SOLOS[k].dono){const c=L.findIndex((z,q)=>q!=i&&z&&SOLOS[z]&&SOLOS[z].dono);if(c>=0)L[c]=null}L[i]=k;while(L.length<VAGASP)L.push(null);return true}
const solosAtivos=d=>(d.solos||[]).slice(0,vagasSolo(d.lvl)).filter(k=>k&&SOLOS[k]&&(d.solo||{})[k]);
// escolha automatica: cura se faltar vida, quebra se houver guarda, paralisa bando, senao segue a ordem
function escolheSolo(L,c){if(!L.length)return null;const A=t=>L.find(k=>SOLOS[k].tp==t);if(c.vida<.45&&A('cura'))return A('cura');if(c.vida<.45&&!c.pro&&A('escudo'))return A('escudo');const q=L.find(k=>SOLOS[k].quebra);if(c.guarda>0&&q)return q;if(c.alvos>1&&!c.par&&A('paralisia'))return A('paralisia');const ok=L.filter(k=>!(SOLOS[k].tp=='cura'&&c.vida>.85)&&!(SOLOS[k].tp=='veneno'&&c.ven>1)&&!(SOLOS[k].tp=='banda'&&c.bnd>1));return ok.length?ok[c.vez%ok.length]:L[c.vez%L.length]}
if(typeof module!='undefined')module.exports={SOLOS,DROP,vagasSolo,soloDe,chanceSolo,ganhaCopia,sorteiaSolos,fundeSolo,desfazSolo,forcaSolo,equipaSolo,solosAtivos,escolheSolo,custoFusao};
