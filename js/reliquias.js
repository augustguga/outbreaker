'use strict';
/* ================= RELIQUIAS-CHAVE e as regras da Dimensao. Sem tela e sem rede, para poder testar ================= */
const RELIQ={
 lanterna:{n:'Lanterna do Faroleiro',c:'#ffb45a',ic:'tocha',d:'A tocha dura o dobro, e chuva ou água não apagam.'},
 sino:{n:'Sino Mudo',c:'#c08aff',ic:'caixinha',d:'Todo barulho que você faz chega só a 60% da distância.'},
 agua:{n:'Véu d’Água',c:'#8fd8ff',ic:'tecido',d:'Você anda por cima de rios e lagos.'},
 diapasao:{n:'Diapasão-Chave',c:'#ffe08a',ic:'barra_ferro',d:'Selos pedem 35% das notas em vez de 50%, e uma seta mostra o baú mais perto.'},
 raiz:{n:'Coração de Raiz',c:'#8ff0a8',ic:'resina',d:'Feridas fecham três vezes mais rápido e a lucidez cai 40% mais devagar.'}};
const ORDR=Object.keys(RELIQ),temR=(d,k)=>!!(d&&d.rel&&d.rel[k]),nRel=d=>ORDR.filter(k=>temR(d,k)).length;
// cada chefe de cripta entrega a proxima que falta; a semente escolhe qual
function proxR(d,seed=0){const f=ORDR.filter(k=>!temR(d,k));return f.length?f[seed%f.length]:null}
// quem ja venceu chefes antes desta versao recebe as que mereceu
function relAntigas(d){const o={};ORDR.slice(0,Math.min(5,(d.stats&&d.stats.boss)||0)).forEach(k=>o[k]=1);return o}
/* a respiracao de Vesper: 7,2 s cantando, 1,4 s de aviso, 2,6 s escutando. Mover-se na escuta chama todo mundo */
const SOPRO={ciclo:11.2,canta:7.2,aviso:8.6};
const sopro=s=>{const u=((s%SOPRO.ciclo)+SOPRO.ciclo)%SOPRO.ciclo;return u<SOPRO.canta?{f:'canta',k:u/SOPRO.canta}:u<SOPRO.aviso?{f:'aviso',k:(u-SOPRO.canta)/(SOPRO.aviso-SOPRO.canta)}:{f:'ouve',k:(u-SOPRO.aviso)/(SOPRO.ciclo-SOPRO.aviso)}};
// tres selos: frase a vista, frase de memoria, ou afinar duas cordas espalhadas pela cripta antes
const SELOS=['vista','memoria','cordas'],seloDe=s=>SELOS[s%3],notaSelo=d=>temR(d,'diapasao')?.35:.5;
const nivelVesp=tier=>9+(tier||0)*3;
/* cripta tatica: esconderijos, cordas do selo e rondas. D ja vem com salas e ligacoes; so ocupa chao livre */
function tatica(D,r){if(D.tat)return D;D.tat=1;const at=(x,y)=>D.t[y*D.W+x],poe=(x,y,o)=>{if(at(x,y)!==0)return false;D.t[y*D.W+x]=o;return true},L=D.salas.filter(s=>!s.b&&s.d>0);
 for(const s of L){const[ox,oy,w,h]=s.f;let n=0;for(const[a,b]of[[1,1],[w-2,h-2],[w-2,1],[1,h-2]])if(n<2&&r()<.7&&poe(ox+a,oy+b,66))n++}
 D.selo=seloDe(D.seed);D.cordas=[];if(D.selo=='cordas'){const C=[...L].sort((a,b)=>b.d-a.d);for(const s of C){if(D.cordas.length>1)break;for(const[a,b]of[[3,-3],[-2,-3],[3,3],[-2,3]])if(poe(s.c[0]+a,s.c[1]+b,125)){D.cordas.push([s.c[0]+a,s.c[1]+b]);break}}if(!D.cordas.length)D.selo='vista'}
 const G=D.lig.filter(([a,b])=>![a,b].some(q=>D.salas.some(s=>(s.b||!s.d)&&s.c[0]==q[0]&&s.c[1]==q[1])));D.rondas=[];for(let i=0;i<3&&G.length;i++){const[a,b]=G.splice(r.int(0,G.length-1),1)[0],sx=Math.sign(b[0]-a[0]),sy=Math.sign(b[1]-a[1]);D.rondas.push([[a[0]+sx*2,a[1]+sy*2],[b[0]-sx*2,b[1]-sy*2]])}return D}
/* a Dimensao: ilhas ligadas por caminhos largos no vazio; tres Cordas de Vesper e o trono */
function dimensao(ruido){const W=60,H=60,t=new Uint8Array(W*H).fill(99),ini=[30,53],T=[30,12],C=[[10,30],[50,27],[30,26]],set=(x,y,v)=>{if(x>1&&y>1&&x<W-2&&y<H-2)t[y*W+x]=v};
 const disco=(a,b,q)=>{for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(Math.hypot(i,j)<=q+ruido(a+i,b+j,1)*1.4-.6)set(a+i,b+j,0)};
 const liga=([a,b],[c,d],s)=>{const n=Math.ceil(Math.hypot(c-a,d-b));for(let i=0;i<=n;i++){const u=i/n,k=Math.sin(u*Math.PI*2+s)*3.2*Math.sin(u*Math.PI);disco(Math.round(a+(c-a)*u+k),Math.round(b+(d-b)*u-k*.4),2)}};
 disco(...ini,5);disco(...T,9);C.forEach(c=>disco(...c,5));const M=[30,41];disco(...M,4);liga(ini,M,1);C.forEach((c,i)=>liga(M,c,i));C.forEach((c,i)=>liga(c,T,i+2));liga(C[0],C[2],4);liga(C[2],C[1],5);
 const livre=(x,y,z=3)=>[ini,T,...C].every(c=>Math.hypot(c[0]-x,c[1]-y)>z);
 // so enfeita onde ha espaco dos quatro lados, para nunca fechar caminho
 for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){if(!livre(x,y))continue;let c=1;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(t[(y+j)*W+x+i]!==0)c=0;if(!c)continue;const h=ruido(x,y,2);if(h<.045)set(x,y,42);else if(h<.075)set(x,y,14);else if(h<.1)set(x,y,15);else if(h>.982)set(x,y,120)}
 set(ini[0],ini[1]+3,31);set(T[0],T[1]-2,128);C.forEach(c=>set(c[0],c[1]-1,127));
 const spawns=[['semvoz',22,38],['pausa',37,37],['bocaral',12,24],['semvoz',47,20],['pausa',24,18],['bocaral',30,20],['semvoz',38,15],['pausa',18,30]].map(([k,x,y])=>{let b=[M[0],M[1]],v=99;for(let j=3;j<H-3;j++)for(let i=3;i<W-3;i++)if(t[j*W+i]===0){const q=Math.hypot(i-x,j-y);if(q<v){v=q;b=[i,j]}}return[k,...b]});
 return{t,W,H,start:ini,boss:T,cordas:C.map(c=>[c[0],c[1]-1]),spawns,seed:1,tat:1,dim:1}}
if(typeof module!='undefined')module.exports={RELIQ,ORDR,temR,nRel,proxR,relAntigas,SOPRO,sopro,SELOS,seloDe,notaSelo,nivelVesp,tatica,dimensao};
