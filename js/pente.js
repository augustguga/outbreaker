'use strict';
/* ================= PENTE: andar, pular e nadar sem enroscar =================
   Arvore e pedra sao redondas, parede e reta: o corpo escorrega em vez de travar na quina do quadrado.
   Agua funda: insistir andando entra nadando; pular cai nadando; Espaco nadando da um impulso para sair; Espaco mergulhado sobe. */
{const RAIO={1:4.2,2:4.2,10:4.4,118:5,3:5.6,4:6,5:6,6:5,9:6,11:0,14:6,15:5,24:5,67:7,119:3,120:0,121:5,122:6,58:4,60:5,177:4,178:4,45:4.2,46:4.2},PR=4.3;
 const forma=(tx,ty,ar)=>{const g=W.g(tx,ty);if(g==0&&!W.shallow(tx,ty)&&!ar&&!P.nado&&!P.sub&&!(P.agT>.16)){const o=OBJ[W.o(tx,ty)];return o&&o.s&&!o.door?1:3}const id=W.o(tx,ty);if(!id)return 0;const q=OBJ[id];if(!q||q.door||!q.s||ar&&q.hop)return 0;if(RAIO[id]!=null)return RAIO[id]?2:0;return q.w||q.cid||q.des||q.enter?1:4};
 // empurra o corpo para fora do que for solido. Devolve 1 se encostou, 2 se encostou so em agua
 const solta=(e,ar)=>{let t=0;for(let k=0;k<3;k++){let m=0;const cx=e.x>>4,cy=e.y>>4;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const tx=cx+i,ty=cy+j,f=forma(tx,ty,ar);if(!f)continue;
   if(f==2){const r=RAIO[W.o(tx,ty)]+PR,dx=e.x-(tx*16+8),dy=e.y-(ty*16+8),d=Math.hypot(dx,dy);if(d<r){const u=d||1;e.x=tx*16+8+(d?dx/u:1)*r;e.y=ty*16+8+(d?dy/u:0)*r;m=1;t|=1}continue}
   const h=f==4?6.4:8,X=tx*16+8,Y=ty*16+8,nx=clamp(e.x,X-h,X+h),ny=clamp(e.y,Y-h,Y+h),dx=e.x-nx,dy=e.y-ny,d=Math.hypot(dx,dy);
   if(d>=PR)continue;if(d>.001){e.x=nx+dx/d*PR;e.y=ny+dy/d*PR}else{/* dentro da caixa: sai pelo lado mais perto que esteja livre */const L=[[X-h-PR-e.x,0,-1,0],[X+h+PR-e.x,0,1,0],[0,Y-h-PR-e.y,0,-1],[0,Y+h+PR-e.y,0,1]].filter(q=>!forma(tx+q[2],ty+q[3],ar)).sort((a,b)=>Math.abs(a[0]+a[1])-Math.abs(b[0]+b[1]))[0];if(!L)continue;e.x+=L[0];e.y+=L[1]}m=1;t|=f==3?2:1}
  if(!m)break}return t};
 const preso=e=>{for(const[a,b]of[[0,0]]){const f=forma((e.x+a)>>4,(e.y+b)>>4,0);if(f&&f!=2)return 1}return 0};
 // so conta como dentro quando o pe cairia no meio do tronco ou da parede; encostar de leve so escorrega
 window.dentroP=(x,y)=>{const f=forma(x>>4,y>>4,0);return f==1||f==4||f==2&&Math.hypot((x%16+16)%16-8,(y%16+16)%16-8)<RAIO[W.o(x>>4,y>>4)]*.7};
 const mv0=mv;mv=function(e,dx,dy,who){if(e!==P||who&&who!='jump')return mv0(e,dx,dy,who);const ar=who=='jump',L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L/2.5)),s0=preso(e);let t=0;for(let i=0;i<n;i++){const ox=e.x,oy=e.y;e.x+=dx/n;e.y+=dy/n;t|=solta(e,ar);if(!s0&&!ar&&preso(e)){e.x=ox;e.y=oy;t|=1;break}}P.enc=t;return!!(t&1)};
 const fundo2=()=>W.g(P.x>>4,P.y>>4)==0&&!W.shallow(P.x>>4,P.y>>4),agua=(x,y)=>W.g(x>>4,y>>4)==0,splashao=()=>{Au.fx('splash');Au.nz(Au.t,.5,.3,'lowpass',620);for(let i=0;i<3;i++)splash(P.x+rnd(-7,7),P.y+rnd(-4,4));barulho(P.x,P.y,90,{meu:1})};
 const m0=moveMe;moveMe=function(dt,b){const ar0=P.z>0,nd0=P.nado||P.sub;
  m0(dt,b);
  if(inDun(P.y>>4)||D)return;
  // insistiu contra a agua funda por um instante: entra nadando
  const quer=Math.hypot(P.vx||0,P.vy||0)>12&&!b;P.agT=quer&&!P.nado&&!P.sub&&(P.enc&2)?(P.agT||0)+dt:P.agT>.16&&quer&&agua(P.x,P.y)?P.agT:0;
  if(!P.nado&&!P.sub&&!(P.z>0)&&!P.hid&&fundo2()){P.nado=1;P.agT=0;P.vz=0;P.sit=null;if(ar0||!nd0)splashao();if(P.toc&&!temR(P.d,'lanterna'))apaga('A água apagou a tocha')}
  // nunca fica preso: se acabou dentro de algo solido, volta ao ultimo chao bom
  if(!(P.z>0)){if(preso(P)&&!P.nado&&!P.sub&&!P.sit){if((P.prt=(P.prt||0)+dt)>.25&&P.bom){P.x=P.bom[0];P.y=P.bom[1];P.prt=0}}else{P.prt=0;if(!P.sit)P.bom=[P.x,P.y]}}
  if(!Number.isFinite(P.x+P.y)){[P.x,P.y]=P.bom||[P.d.spawn[0]*16+8,P.d.spawn[1]*16+8];P.vx=P.vy=0}};
 const j0=jump;jump=function(){if(P.sub&&!D&&!R.on)return esconde();if(P.nado&&!D&&!R.on){if(P.z>0||P.pn>tick)return;P.pn=tick+.7;P.nado=0;P.vz=112;P.z=.01;P.jx=P.x;P.jy=P.y;P.sq=-.5;splashao();return}j0()}}
