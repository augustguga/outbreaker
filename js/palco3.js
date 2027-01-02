'use strict';
/* ================= A BEIRA DO LAGO =================
   Lugar da escolha e da criacao de personagem. E um pedaco do mundo de verdade (World), sempre o mesmo: clareira na margem, lago na frente da mata.
   Quem desenha e M3.visita, igual ao jogo: mesmas arvores, mesma agua, mesmo mato ao vento. Quem chama e PALC, em js/forja.js. */
const PALCO3=()=>{const S={seed:1313,x:-225,y:-11,hora:.86,...(window.SALA||{})},c=LUGAR.faz({seed:S.seed,hora:S.hora}),{sin,cos,PI,max,min,abs}=Math;
 c.qual=['parado','toca','viva'];c.cx=S.x;c.cy=S.y;c.x=S.x+.5;c.z=S.y+.5;c.P.x=S.x*16+8;c.P.y=S.y*16+8;
 const P0=(i,j,o,g)=>LUGAR.poe(c,c.cx+i,c.cy+j,o,g);
 /* o lago: cavado no terreno do jogo, com margem torta. Atras dele a mata se abre e deixa ver o ceu */
 const on=a=>.9*sin(a*.7+1)+.5*sin(a*1.9+2),lago=(i,j)=>j<=-4+on(i)*.5-.02*i*i*.5&&j>-19+on(i+5)&&abs(i+1)<15+on(j)*1.3-max(0,-13-j)*.6;
 for(let j=-50;j<=13;j++)for(let i=-22;i<=22;i++){const X=c.cx+i,Y=c.cy+j;if(lago(i,j))P0(i,j,0,0);else{if(c.W.g(X,Y)==0)P0(i,j,c.W.o(X,Y),S.g||1);if(j>=-5&&j<3&&abs(i)<6.5||j>=3&&abs(i)<3.8+j*.3||j<-17&&abs(i+j*.13)<5.2)P0(i,j,0)}}
 c.relevo=(x,y,v,a)=>{const i=x-c.cx,j=y-c.cy,d=Math.hypot(i*.7,min(0,j)*.9+max(0,j-1)*.55);return a?a==4?max(v,-1.6):v:min(v,.34+max(0,d-4.5)*.20)};
 P0(0,1,24);P0(-6,-1,23);P0(6,-2,23);P0(-4,2,191);P0(4,2,191);c.etapa=0;
 const meio=(x,z)=>abs(x-c.x)<5.2&&z>c.z-3.6&&z<c.z+.2||abs(x-c.x)<4.2&&z>c.z+2.1;c.limpo=(x,z)=>meio(x,z);
 c.semMato=(x,y)=>{const i=x-c.cx,j=y-c.cy;return abs(i)<4&&j>1};
 c.raso=(x,z)=>{const d=Math.hypot(x-c.x,(z-c.z)*1.1);return z>c.z+2&&abs(x-c.x)<5.5?.16:d<4.6&&z>c.z-2?.34:1};
 c.sol=[S.v!=null?S.v*.05:.13,S.alt||.155,-.98];
 c.luz=(q,t)=>{M3.expo=S.ex||1.75;q.FOG.density*=.62;q.LZ.h.intensity*=1.35;q.LZ.s.intensity*=1.5;/* rosto aceso: contra a lua ele sumia */for(const p of c.PG||[])if(p.mats)for(const m of p.mats)if(m.emissiveMap){m.emissive.set('#8d6c58');m.emissiveIntensity=.95}const f=.9+.08*sin(t*11+sin(t*7))+.05*sin(t*23),g=c.gira;q.lp(1,c.x+.5,q.altT(c.x,c.z)+1.1,c.z+(g?1.4:1.9),'#ff9a48',(PALC.o&&PALC.o.parado?4:g?12:30)*f,13);q.lp(2,c.x+(g?-1.6:0),q.altT(c.x,c.z)+2.0,c.z+5.6,'#ffdcba',g?36:95,20)};
 return c};
