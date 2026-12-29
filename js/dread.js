'use strict';
/* ================= O ULTIMO FOLEGO: a forma da musica do DIRGEPIPE e a mochila das casas, sem tela nem som. Teste: node testes/dread.js ================= */
/* ---------- a luta e uma cancao. Cada parte: nome, compassos, desenho, forca do ataque e ate onde a vida pode cair ----------
   A ataque, P o monstro pergunta (ninguem toca), D defesa, S imovel, T solo de um de cada vez */
const FORMA=[
 {k:'intro',n:'Intro',b:4,pad:'AAAA',f:.7,chao:.93},
 {k:'verso',n:'Verso',b:8,pad:'PAPAPADA',f:1,chao:.76},
 {k:'pre',n:'Subida',b:4,pad:'AADS',f:1.1,chao:.68},
 {k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:.46},
 {k:'queb',n:'Quebra',b:4,pad:'PAPA',f:.8,chao:.42},
 {k:'verso',n:'Verso',b:4,pad:'PAPA',f:1.1,chao:.36},
 {k:'solo',n:'Solos',b:8,pad:'TTTTTTTT',f:1.35,chao:.22},
 {k:'pre',n:'Subida',b:4,pad:'ADAS',f:1.2,chao:.18},
 {k:'fim',n:'Refrão final',b:8,pad:'AAAAAADA',f:2,chao:0}];
const TOTF=FORMA.reduce((a,q)=>a+q.b,0);
// em que parte a musica esta no compasso i; depois do fim, o refrao final repete cada vez mais forte
function parteD(i,F=FORMA){const T=F.reduce((a,q)=>a+q.b,0),U=F[F.length-1].b;let z=Math.max(0,i),n=0,v=0;if(z>=T){v=Math.floor((z-T)/U)+1;z=T-U+(z-T)%U}for(;n<F.length-1&&z>=F[n].b;n++)z-=F[n].b;const p=F[n];return{n,k:p.k,nome:p.n,i:z,tp:p.pad[z%p.pad.length],f:p.f*(1+v*.25),chao:p.chao,volta:v,fim:z==p.b-1}}
const clamp0=(v,a,b)=>v<a?a:v>b?b:v;
/* melodias em grau.duracao; dois tons acima no refrao final */
const CANC={intro:{m:['0.8 -.8','0.8 1.8','0.8 -.8','4.8 1.8'],ch:[0,0,5,4]},
 verso:{m:['0.4 0.4 3.4 2.4','0.4 0.4 3.4 2.4','4.4 3.4 2.4 1.4','4.4 3.4 2.4 1.4','2.4 4.4 5.4 4.4','2.4 4.4 5.4 4.4','4.2 4.2 2.4 1.4 -.4','2.4 1.4 0.8'],ch:[0,0,5,5,3,3,4,0]},
 pre:{m:['3.4 4.4 5.4 4.4','4.4 5.4 6.4 5.4','4.2 4.2 5.2 5.2 6.4 4.4','4.8 8.8'],ch:[3,5,4,4]},
 ref:{m:['7.4 7.4 4.4 5.4','4.4 2.4 4.8','5.4 5.4 2.4 3.4','2.4 1.4 0.8','7.4 7.4 9.4 8.4','7.4 5.4 4.8','5.4 4.4 2.4 4.4','1.4 2.4 0.8'],ch:[0,5,2,6,0,5,3,4]},
 queb:{m:['0.8 1.8','0.8 1.8','4.8 3.8','4.8 3.8'],ch:[0,1,0,1]},
 solo:{m:['4.4 5.4 7.4 5.4','7.4 5.4 4.4 2.4','9.4 8.4 7.4 5.4','4.4 5.4 7.8','7.4 4.4 5.4 2.4','4.4 2.4 3.4 0.4','0.4 2.4 4.4 7.4','9.4 8.4 7.8'],ch:[0,5,3,4,0,5,3,4]}};
CANC.fim={...CANC.ref,tom:2};
/* a segunda corda do mesmo tipo toca uma terca abaixo: juntas formam o acorde */
const vozB2=b=>b.split(' ').map(w=>{const[g,d]=w.split('.');return(g=='-'?'-':Math.max(0,+g-2))+'.'+d}).join(' ');
// quem toca neste compasso de solo: dois compassos para cada um; sozinho, o monstro divide o palco
const vezD=(i,ids)=>{const L=ids.length>1?[...ids].sort():[ids[0],''];return L[Math.floor(i/2)%L.length]};
// camadas do arranjo (0 a 4): sobem com compassos bons, caem com ruins
const camadaD=(c,a,min=0)=>clamp0(c+(a>=.85?.7:a>=.65?.35:a>=.45?-.15:-.8),min,4);
const DREADR={n:'Fôlego',lab:'IMÓVEL',col:'#5affd8',pad:'AADASF',regra:'Ele puxou o ar. Neste compasso, nem uma nota.',faz:()=>[],fim:(a,fora)=>({fere:Math.min(1,fora*.3),quebra:!fora,cura:fora?0:.05})};
/* mochila da porta: quatro escolhas, cada uma com um limite */
const LEVA={tocha:2,pedra:6,bandagem:2,pocao:1,tonico:2,isca:1,caixinha:1,fumaca:1},VAGAS=4;
function separa(inv,esc){const d={},g={};for(const k in LEVA){const n=inv[k]||0,f=esc.includes(k)?Math.min(n,LEVA[k]):0;d[k]=f;if(n>f)g[k]=n-f}return{fica:d,guarda:g}}
if(typeof module!='undefined')module.exports={FORMA,TOTF,parteD,CANC,vozB2,vezD,camadaD,LEVA,VAGAS,separa,DREADR};
