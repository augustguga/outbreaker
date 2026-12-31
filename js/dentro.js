'use strict';
/* ================= POR DENTRO: casas mobiliadas pelo oficio de quem mora e criptas com relevo, manchas e objetos =================
   As pecas vem de assets/cidade.webp. mobilia e arruma so ocupam chao livre e conferem que ninguem fica sem caminho; testavel com: node testes/dentro.js */
const MOVD={174:'Sarcófago',175:'Jaula',176:'Crânios',177:'Braseiro',178:'Esqueleto',179:'Guarda-roupa',180:'Escrivaninha',181:'Cesto'};
// quantas casas de chao da para alcancar a partir de um ponto (objetos param, menos os que se abrem)
function alcanca(D,[x0,y0]){const v=new Uint8Array(D.W*D.H),q=[x0,y0];v[y0*D.W+x0]=1;let n=1;while(q.length){const y=q.pop(),x=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=Y*D.W+X;if(X<0||Y<0||X>=D.W||Y>=D.H||v[k])continue;const o=D.t[k];if(o!=0&&o!=32&&o!=22)continue;v[k]=1;n++;q.push(X,Y)}}return n}
/* cripta: tumbas e jaulas encostadas na parede do fundo, cranios nos cantos, braseiros roxos na sala do chefe */
function mobilia(D,r){if(D.mob||!D.salas||!D.salas.length||!D.lig||!D.lig.length||D.casa!=null)return D;for(const o of D.t)if(o>=125)return D;D.mob=1;const t=D.t,W2=D.W,at=(x,y)=>x<0||y<0||x>=W2||y>=D.H?99:t[y*W2+x],ini=[D.start[0],D.start[1]+1],n0=alcanca(D,ini),pos=[],poe=(x,y,o)=>{t[y*W2+x]=o;pos.push([x,y])};
 for(const s of D.salas){if(!s.f)continue;const[ox,oy,w,h]=s.f,[cx,cy]=s.c;if(s.b){for(const a of[-4,4])if(at(cx+a,cy-2)==23)t[(cy-2)*W2+cx+a]=177;for(const a of[-5,5])if(at(cx+a,oy)==0&&at(cx+a,oy-1)==99&&at(cx+a,oy+1)==0)poe(cx+a,oy,174);continue}
  let ult=-9;for(let x=ox;x<ox+w;x++){if(Math.abs(x-cx)<3||x-ult<3||at(x,oy)!=0||at(x,oy-1)!=99||at(x,oy+1)!=0)continue;const q=r();if(q<.5){poe(x,oy,q<.2?174:q<.34?175:q<.44?178:66);ult=x}}
  for(const x of[ox,ox+w-1]){const y=oy+h-1;if(Math.abs(x-cx)>2&&at(x,y)==0&&at(x,y+1)==99&&at(x==ox?x-1:x+1,y)==99&&r()<.5)poe(x,y,176)}}
 if(alcanca(D,ini)<n0-pos.length)for(const[x,y]of pos)t[y*W2+x]=0;return D}
/* casa: a mesa muda de lugar, a cadeira fica ao lado, e o oficio traz as suas pecas */
function arruma(D,k,r){if(D.arr||k=='pous'){D.arr=1;return D}D.arr=1;const t=D.t,W2=D.W,at=(x,y)=>t[y*W2+x],liv=(x,y)=>x>0&&y>1&&x<W2-1&&y<D.H-1&&at(x,y)==0,poe=(x,y,o)=>liv(x,y)&&(t[y*W2+x]=o,1),n0=()=>alcanca(D,D.start);
 for(let i=0;i<t.length;i++)if(t[i]==64||t[i]==59)t[i]=0;const[mx,my]=[[5,6],[4,5],[8,6]][Math.floor(r()*3)];poe(mx,my,64);poe(mx+(mx<7?-1:1),my,59);
 // na parede do fundo a peca do oficio troca de lugar com uma estante ou barril: nada fica amontoado
 const topo=[];for(let x=1;x<W2-1;x++)if(at(x,2)==65||at(x,2)==66)topo.push(x);const pt=o=>{const i=Math.floor(r()*topo.length);if(topo.length)t[2*W2+topo.splice(i,1)[0]]=o};
 ({cura:()=>{pt(65);pt(181);poe(11,6,180)},ofi:()=>{poe(10,5,26);pt(26);pt(173)},merc:()=>{pt(173);pt(65);poe(9,5,181);poe(11,5,173)},arena:()=>{pt(180);pt(23)}}[k]||(()=>{pt(179);if(r()<.6)pt(180)}))();return D}
if(typeof module!='undefined')module.exports={MOVD,alcanca,mobilia,arruma};
if(typeof document!='undefined'){
for(const k in MOVD)OBJ[k]={s:1,mudo:1,n:MOVD[k]};OBJ[177].l=[104,'#a860ff'];OBJ[176].l=[30,'#ffb060'];LY[177]=-20;LY[176]=-6;
{const sp=()=>Object.assign(SP,{174:[['k_sarcofago'],[27]],175:[['k_jaula'],[46]],176:[['k_cranios'],[14]],177:[['k_braseiro'],[28]],178:[['k_esqueleto'],[24]],179:[['k_guarda'],[34]],180:[['k_livros'],[25]],181:[['k_feira'],[22]]});if(ATLAS.k_arena)sp();else IMG.cidadeP=sp}
{const d0=World.prototype.dungeon;World.prototype.dungeon=function(a,b){const D=d0.call(this,a,b);if(D.casa!=null)return D.arr?D:arruma(D,PRED[D.casa][0],pvR((WM.seed>>>0)+D.casa*131+9));return D.mob||typeof D.mob=='number'?D:mobilia(D,RNG((D.seed||1)*11+5))}}
const casaXY=(i,j)=>naCasa(i*16+8,j*16+8),criptaXY=(i,j)=>{const D=W.dungeon(...W.slotAt(i,j));return D&&D.mob?D:null};
/* ---------- que arte cada coisa usa la dentro ---------- */
const TAPT=(()=>{const c=mk(120,60),x=c.getContext('2d');x.scale(4,4);x.fillStyle='rgba(10,4,10,.5)';x.fillRect(1,3,28,11);x.fillStyle='#6a2030';x.fillRect(1,1,28,11);x.fillStyle='#8a3040';x.fillRect(2.4,2.4,25.2,8.2);x.strokeStyle='#d8a860';x.lineWidth=.7;x.strokeRect(3.4,3.2,23.2,6.6);x.fillStyle='#d8a860';for(let i=0;i<9;i++){x.fillRect(.2,1.4+i*1.2,1,.6);x.fillRect(28.8,1.4+i*1.2,1,.6)}for(let i=0;i<4;i++){x.save();x.translate(7.5+i*5,6.5);x.rotate(Math.PI/4);x.fillRect(-1,-1,2,2);x.restore()}return c})();ATLAS.d_porta=[0,0,120,60,TAPT];
window.arteD=function(i,j,o){if(!ATLAS.k_arena)return null;const c=casaXY(i,j);if(c>=0){const k=PRED[c][0],h=hash2(i,j,17);switch(o){case 24:return['k_lareira',38,''];case 23:return['k_candelabro',29,''];case 25:return['k_cama',25,''];case 59:return['k_cadeira',23,''];case 26:return['k_luthier',27,''];case 37:return['k_vaso',19,''];case 31:return['d_porta',12,''];case 64:return k=='pous'&&(j-W.slotOrigin(CAS0+c,0)[1])==3?null:['k_mesa',26,''];case 65:return k=='cura'?['k_ervas',42,'']:k=='merc'?['k_prateleira',29,'']:h<.3?['k_livros',26,'']:['k_estante',35,'']}return null}
 if((o==23||o==14)&&criptaXY(i,j)){if(o==23)return['k_candelabro',30,''];const h=hash2(i,j,19);return h<.4?['k_coluna',33,'']:h<.62?['k_gargula',36,'']:null}return null};
/* ---------- parede de casa: viga, reboco, rodape, janelas ---------- */
const reb=(q,s,v)=>{q.fillStyle='#3a2416';q.fillRect(0,0,16.2,9);q.fillStyle='#6a4426';q.fillRect(0,0,16.2,3);q.fillStyle='#4e3019';q.fillRect(0,3,16.2,5);q.fillStyle='rgba(255,220,170,.16)';q.fillRect(0,3,16.2,.8);q.fillStyle='#120a08';q.fillRect(0,8,16.2,1.2);q.fillStyle='#c9b18a';q.fillRect(0,9.2,16.2,16);const g=q.createLinearGradient(0,9,0,26);g.addColorStop(0,'rgba(30,12,10,.5)');g.addColorStop(.4,'rgba(30,12,10,.08)');g.addColorStop(1,'rgba(30,12,10,.3)');q.fillStyle=g;q.fillRect(0,9.2,16.2,16);q.strokeStyle='rgba(90,60,40,.45)';q.lineWidth=.5;for(let k=0;k<2;k++){const a=2+hash2(v,k,3)*11,b=11+hash2(v,k,4)*8;q.beginPath();q.moveTo(a,b);q.lineTo(a+1.6,b+1.8);q.lineTo(a+1.1,b+3.6);q.stroke()}q.fillStyle='#120a08';q.fillRect(0,24.2,16.2,6);q.fillStyle='#5a3a22';q.fillRect(0,25,16.2,4.2);q.fillStyle='rgba(255,220,170,.2)';q.fillRect(0,25,16.2,.7)};
window.muroD=function(i,j,s){const c=casaXY(i,j);if(c<0)return null;const[ox]=W.slotOrigin(CAS0+c,0),a=i-ox,viga=a%4==0,bx=W.o(i,j+1),jan=!viga&&a%4==2&&![24,65,179].includes(bx)&&ATLAS.k_janela,qd=!jan&&!viga&&a%8==5&&bx==0,v=(a*7)%5,k='md'+(viga?1:0)+(jan?1:0)+(qd?1:0)+v+Math.round(s*4);let t=A.c.get(k);if(t)return t;t=mk(16*s,30*s);const q=t.getContext('2d');q.scale(s,s);q.imageSmoothingQuality='high';reb(q,s,v);
 if(viga){q.fillStyle='#120a08';q.fillRect(5.6,8.6,5,16.6);q.fillStyle='#5e3c22';q.fillRect(6.3,8.6,3.6,16.6);q.fillStyle='rgba(255,220,170,.22)';q.fillRect(6.3,8.6,.7,16.6)}
 if(jan){const z=ATLAS.k_janela;q.drawImage(IMG.cidade,z[0],z[1],z[2],z[3],2.2,9.4,11.6,14.6)}
 if(qd){q.fillStyle='#120a08';q.fillRect(3,11,10,9);q.fillStyle='#b8862e';q.fillRect(3.7,11.7,8.6,7.6);q.fillStyle=['#2c4a5a','#4a2c4a','#3a4a2c'][v%3];q.fillRect(4.8,12.8,6.4,5.4);q.fillStyle='#e8d8a8';q.beginPath();q.arc(9,14.4,1,0,TAU);q.fill();q.fillStyle='#1a2420';q.beginPath();q.moveTo(4.8,18.2);q.lineTo(7,15.4);q.lineTo(9,18.2);q.fill()}A.c.set(k,t);return t};
/* borda das paredes laterais e do fundo: sem ela a sala parecia flutuar no preto */
const chaoL=(i,j)=>{const o=W.o(i,j),q=OBJ[o];return!(q&&q.w)};
window.bordaD=function(x,i,j){const c=casaXY(i,j)>=0,cor=!c&&typeof corMuro=='function'&&corMuro(),A1=c?'#6a4426':cor?tom(cor,.8):'#4c4862',A2=c?'#3a2416':cor?tom(cor,.45):'#2a283c',X=i*16,Y=j*16;if(chaoL(i+1,j)){x.fillStyle=A2;x.fillRect(X+10,Y-14,6.1,30.1);x.fillStyle=A1;x.fillRect(X+12,Y-14,3,30.1);x.fillStyle='rgba(255,235,210,.12)';x.fillRect(X+12,Y-14,.8,30.1)}if(chaoL(i-1,j)){x.fillStyle=A2;x.fillRect(X-.1,Y-14,6.1,30.1);x.fillStyle=A1;x.fillRect(X+1,Y-14,3,30.1);x.fillStyle='rgba(255,235,210,.12)';x.fillRect(X+3.2,Y-14,.8,30.1)}
 if(chaoL(i,j-1)){x.fillStyle=A2;x.fillRect(X-.1,Y-14,16.2,7);x.fillStyle=A1;x.fillRect(X-.1,Y-14,16.2,4);x.fillStyle='rgba(255,235,210,.2)';x.fillRect(X-.1,Y-14,16.2,.9);if(!c&&hash2(i,j,3)<.5){x.fillStyle=A2;x.fillRect(X+4+hash2(i,j,4)*7,Y-14,.8,4)}}};
/* ---------- o que fica assado no chao ---------- */
const TAPC=[['#6a2432','#d8a860','#3a1420'],['#28465a','#d8c890','#142430'],['#3a4a2a','#e0c070','#1c2616'],['#553066','#e0b880','#281430']];
window.assaD=function(x,cx0,cy0,w){if(!inDun(cy0*16+8))return;const g0=w.slotAt(cx0*16+1,cy0*16+1),D=w.dungeon(...g0);if(!D)return;const[ox,oy]=w.slotOrigin(...g0),casa=D.casa!=null;if(!casa&&!D.mob)return;const X0=cx0*16,Y0=cy0*16,ch=(i,j)=>{const o=w.o(i,j);return!(OBJ[o]&&OBJ[o].w)};x.save();x.scale(CR,CR);x.translate(-X0*16,-Y0*16);
 if(casa){const tv=PRED[D.casa][0]=='pous',C=TAPC[Math.floor(hash2(D.casa,WM.seed%997,5)*4)],px=(ox+D.W/2)*16,py=(oy+(tv?6.4:5.2))*16,a=tv?64:46,b=tv?30:24;x.fillStyle='rgba(10,4,8,.35)';x.beginPath();x.roundRect(px-a,py-b+2,a*2,b*2,3);x.fill();x.fillStyle=C[2];x.beginPath();x.roundRect(px-a,py-b,a*2,b*2,3);x.fill();x.fillStyle=C[0];x.fillRect(px-a+2,py-b+2,a*2-4,b*2-4);x.strokeStyle=C[1];x.lineWidth=1;x.strokeRect(px-a+5,py-b+5,a*2-10,b*2-10);x.globalAlpha=.6;x.strokeRect(px-a+8,py-b+8,a*2-16,b*2-16);x.globalAlpha=1;x.fillStyle=C[1];for(let k=0;k<b*2/3;k++){x.fillRect(px-a-2,py-b+1+k*3,2,1.2);x.fillRect(px+a,py-b+1+k*3,2,1.2)}
  for(let k=-2;k<3;k++){x.save();x.translate(px+k*a*.34,py);x.rotate(Math.PI/4);const z=k?4:7;x.globalAlpha=.8;x.strokeRect(-z,-z,z*2,z*2);x.fillStyle=k%2?C[2]:C[1];x.fillRect(-z*.45,-z*.45,z*.9,z*.9);x.restore()}x.globalAlpha=.10;x.fillStyle='#000';for(let k=0;k<b*2;k+=1.5)x.fillRect(px-a+2,py-b+k,a*2-4,.5);x.globalAlpha=1}
 else{for(let j=Y0-1;j<Y0+17;j++)for(let i=X0-1;i<X0+17;i++){if(!ch(i,j))continue;const h=hash2(i,j,401),X=i*16,Y=j*16,u=hash2(i,j,402),v=hash2(i,j,403);// laje clara ou escura
   if(h<.3){x.fillStyle=h<.15?'rgba(170,160,200,.09)':'rgba(4,2,10,.22)';x.fillRect(X,Y,16,16)}
   if(h>.93&&MASM.naturalWidth);else if(h>.93){// rachadura (o piso pintado ja traz as dele)
    x.strokeStyle='rgba(6,3,12,.75)';x.lineWidth=.8;x.beginPath();let a=X+2+u*6,b=Y+2;x.moveTo(a,b);for(let k=0;k<4;k++){a+=(hash2(i+k,j,5)-.35)*7;b+=4;x.lineTo(a,b)}x.stroke()}
   else if(h>.87){// musgo
    for(let k=0;k<7;k++){x.fillStyle=['rgba(70,110,70,.5)','rgba(50,90,74,.5)','rgba(96,130,76,.4)'][k%3];x.beginPath();x.ellipse(X+hash2(i,j+k,6)*15,Y+hash2(i+k,j,7)*15,1+u*2.2,.8+v*1.4,0,0,TAU);x.fill()}}
   else if(h>.845){// poca
    x.fillStyle='rgba(12,18,34,.7)';x.beginPath();x.ellipse(X+8,Y+8,7+u*5,3.6+v*2.4,0,0,TAU);x.fill();x.strokeStyle='rgba(150,190,220,.28)';x.lineWidth=.7;x.beginPath();x.ellipse(X+7,Y+7,5+u*4,2.4+v*1.6,0,3.3,5.6);x.stroke()}
   else if(h>.835){// sangue antigo
    x.fillStyle='rgba(84,14,22,.6)';x.beginPath();x.ellipse(X+8,Y+8,5+u*4,3+v*2,u,0,TAU);x.fill();for(let k=0;k<6;k++)x.fillRect(X+8+(hash2(i,k,8)-.5)*26,Y+8+(hash2(j,k,9)-.5)*16,1.2,1)}
   else if(h>.8){x.fillStyle='rgba(120,112,140,.6)';for(let k=0;k<4;k++)x.fillRect(X+hash2(i,k,10)*14,Y+hash2(j,k,11)*14,1.6,1.1)}}
  // sala do chefe: circulo riscado no chao
  const[bx,by]=[(ox+D.boss[0])*16+8,(oy+D.boss[1])*16+20];x.strokeStyle='rgba(168,96,255,.5)';x.lineWidth=1.6;x.beginPath();x.ellipse(bx,by,58,34,0,0,TAU);x.stroke();x.lineWidth=.9;x.beginPath();x.ellipse(bx,by,50,29,0,0,TAU);x.stroke();x.beginPath();for(let k=0;k<8;k++){const a=k*3*TAU/7-Math.PI/2;x[k?'lineTo':'moveTo'](bx+Math.cos(a)*50,by+Math.sin(a)*29)}x.stroke();for(let k=0;k<14;k++){const a=k*TAU/14;x.fillStyle='rgba(200,150,255,.6)';x.fillRect(bx+Math.cos(a)*54-1,by+Math.sin(a)*31.5-1,2,1.6)}}
 // sombra das paredes sobre o chao
 for(let j=Y0-1;j<Y0+17;j++)for(let i=X0-1;i<X0+17;i++){if(!ch(i,j))continue;const X=i*16,Y=j*16;for(let k=0;k<4;k++){x.fillStyle='rgba(4,2,8,.13)';if(!ch(i,j-1))x.fillRect(X,Y,16,9-k*2.2);if(!ch(i-1,j))x.fillRect(X,Y,6-k*1.5,16);if(!ch(i+1,j))x.fillRect(X+10+k*1.5,Y,6-k*1.5,16)}}
 x.restore()};
}
