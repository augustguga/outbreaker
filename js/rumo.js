'use strict';
/* ================= RUMO: o monstro contorna o que esta no caminho, e alguns so observam =================
   caminhoB e conta pura (teste: node testes/rumo.js). O resto liga o caminho em mv, por onde todo monstro anda:
   assim cacada, investigacao e cerco desviam de arvore, pedra e agua sem mexer em cada jeito. */
/* busca em largura numa janela em volta de quem anda. solido(x,y) em ladrilhos. Devolve ladrilhos ate o alvo, ou ate o ponto alcancavel mais perto dele */
function caminhoB(solido,sx,sy,gx,gy,R=26){const N=R*2+1,V=new Int32Array(N*N).fill(-1),F=new Int32Array(N*N),S=new Int8Array(N*N),ox=sx-R,oy=sy-R,so=(a,b)=>{const k=b*N+a;return(S[k]||(S[k]=solido(ox+a,oy+b)?2:1))==2},ga=gx-ox,gb=gy-oy;let i=0,f=1,m=1e9,mk=R*N+R;F[0]=mk;V[mk]=mk;
 while(i<f){const k=F[i++],a=k%N,b=(k-a)/N,h=Math.hypot(a-ga,b-gb);if(h<m){m=h;mk=k;if(!h)break}for(let d=0;d<8;d++){const u=[1,-1,0,0,1,1,-1,-1][d],v=[0,0,1,-1,1,-1,1,-1][d],x=a+u,y=b+v;if(x<0||y<0||x>=N||y>=N)continue;const q=y*N+x;if(V[q]>=0||so(x,y)||d>3&&(so(a+u,b)||so(a,b+v)))continue;V[q]=k;F[f++]=q}}
 const L=[];for(let k=mk;V[k]!=k;k=V[k])L.unshift([ox+k%N,oy+(k-k%N)/N]);return{L,falta:m}}
if(typeof module!='undefined')module.exports={caminhoB};
if(typeof document!='undefined'&&typeof mobAI=='function'){
/* linha livre para um corpo de bicho, em pixels */
const livreM=(x,y,X,Y)=>{const d=Math.hypot(X-x,Y-y),n=Math.ceil(d/6);for(let i=1;i<=n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(W.solid((a-5)>>4,(b-3)>>4,'mob')||W.solid((a+4)>>4,(b-3)>>4,'mob')||W.solid((a-5)>>4,(b+4)>>4,'mob')||W.solid((a+4)>>4,(b+4)>>4,'mob'))return 0}return 1};
/* proximo ponto do caminho; null quando a linha reta serve */
function proximoM(q,x,y){const c=q.cmn,gx=x>>4,gy=y>>4;if(c&&c.reto>tick)return null;if(!c||c.t<tick-.55&&(Math.hypot(c.gx-gx,c.gy-gy)>1.5||c.t<tick-2.5)){if(livreM(q.x,q.y,x,y)){q.cmn={t:tick,gx,gy,L:[],reto:tick+.22};return null}const r=caminhoB((a,b)=>W.solid(a,b,'mob'),q.x>>4,q.y>>4,gx,gy);q.cmn={t:tick+Math.random()*.15,gx,gy,L:r.L,i:0,falta:r.falta}}
 const k=q.cmn,L=k.L;if(!L||!L.length)return null;while(k.i<L.length&&Math.hypot(L[k.i][0]*16+8-q.x,L[k.i][1]*16+8-q.y)<5)k.i++;/* corta caminho: mira o ponto mais longe que ve */for(let n=Math.min(L.length-1,k.i+4);n>k.i;n--)if(livreM(q.x,q.y,L[n][0]*16+8,L[n][1]*16+8)){k.i=n;break}if(k.i>=L.length){q.cmn=null;return null}return[L[k.i][0]*16+8,L[k.i][1]*16+8]}
{const mv0=mv;mv=function(e,dx,dy,who){if(who!='mob'||!e||!e.k||e.k2||D||e.siege&&P.safe)return mv0(e,dx,dy,who);const l=Math.hypot(dx,dy);if(l<1e-4)return mv0(e,dx,dy,who);
  /* nasceu ou foi empurrado para dentro de algo: sai pelo meio do ladrilho livre, senao ficaria preso ali para sempre */
  if(!livreM(e.x,e.y,e.x+.01,e.y)){let X=(e.x>>4)*16+8,Y=(e.y>>4)*16+8;if(W.solid(e.x>>4,e.y>>4,'mob')){let m=1e9;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const a=(e.x>>4)+i,b=(e.y>>4)+j,d=Math.hypot(a*16+8-e.x,b*16+8-e.y);if(d<m&&!W.solid(a,b,'mob')){m=d;X=a*16+8;Y=b*16+8}}}const d=Math.hypot(X-e.x,Y-e.y)||1,k=Math.min(1,Math.max(l,.6)/d);e.x+=(X-e.x)*k;e.y+=(Y-e.y)*k;return true}
  let g=null,lim=.35;if(e.viu&&e.st=='caca')g=perto(e);else if((e.st=='susp'||e.st=='busca')&&e.alvo)g={x:e.alvo[0],y:e.alvo[1]};else{g=P;lim=.93}
  const a=g.x-e.x,b=g.y-e.y,d=Math.hypot(a,b);if(d<14||d>400||lim>.9&&d>230||(dx*a+dy*b)/(l*d)<lim)return mv0(e,dx,dy,who);
  const w=proximoM(e,g.x,g.y);if(!w)return mv0(e,dx,dy,who);const X=w[0]-e.x,Y=w[1]-e.y,D0=Math.hypot(X,Y)||1;e.vx=X/D0;e.vy=Y/D0;return mv0(e,X/D0*Math.min(l,D0),Y/D0*Math.min(l,D0),who)}}
/* ---------- quem nao tem como chegar desiste, em vez de ficar empurrando a parede ---------- */
{const mA=mobAI;mobAI=function(q,dt){if(q.viu&&q.st=='caca'&&!D&&!q.ev&&!q.siege){if(!q.pz||Math.hypot(q.pz.x-q.x,q.pz.y-q.y)>12)q.pz={x:q.x,y:q.y,t:tick};else if(tick-q.pz.t>4&&Math.hypot(q.x-P.x,q.y-P.y)>34&&!P.hid){q.pz=null;q.cmn=null;desiste(q,7);q.fg=tick+2.5}}else q.pz=null;return mA(q,dt)}}
/* ================= ESPREITA =================
   Os donos das casas nao nascem mais no sorteio comum. Eles aparecem: um so, inteiro, parado ao lado de um tronco, olhando. Sem grito e sem aviso.
   Por que: a mente dele procura mente cansada. Quanto menor a sua lucidez, mais ele vem; encarar custa lucidez.
   Voce olha; quando desvia, ele nao esta mais ali. Ou esta mais perto. As vezes so vai embora: por isso da medo.
   Luz de acampamento, casa e duelo encerram. */
const ESPIA={t:50,q:null,n:0};window.ESPIA=ESPIA;
const TRONCO=new Set([1,2,10,45,46,118]),quemEsp=b=>Object.keys(SHOW).filter(k=>BST[k]&&SHOW[k].b.includes(b));
{const p0=pickMob;pickMob=function(b,n,h){for(let i=0;i<12;i++){const k=p0(b,n,h);if(!(BST[k]&&BST[k].show))return k}return b==5?'rastejante':'murmurador'}}
/* arvore grande no meio tapa a vista; a que esta colada nele nao conta */
const tapado=(x,y)=>{const c=M3.on&&M3.naTela?M3.K.cam().position:0,x0=c?c.x*16:P.x,y0=c?c.z*16:P.y,d=Math.hypot(x-x0,y-y0)||1,ux=(x-x0)/d,uy=(y-y0)/d,a0=Math.min(x0,x)-24>>4,a1=Math.max(x0,x)+24>>4,b0=Math.min(y0,y)-24>>4,b1=Math.max(y0,y)+24>>4;/* a copa e fina, o tronco nao: vale a largura dele */for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const o=W.o(a,b);if(!o)continue;const t=TRONCO.has(o);if(!t&&!(OBJ[o]&&OBJ[o].w))continue;const X=a*16+8-x0,Y=b*16+8-y0,l=X*ux+Y*uy;if(l<10||l>d-4)continue;if(Math.abs(X*uy-Y*ux)<(o==45||o==46||o==118?17:t?11:9))return 1}return 0};
/* onde ele cai na tela: -1 a 1 na largura, ou null fora dela */
const naVista=(x,y)=>{if(M3.on&&M3.naTela){const r=M3.naTela(x,y,1.6);return r[2]&&r[0]>innerWidth*.03&&r[0]<innerWidth*.97?r[0]/innerWidth*2-1:null}return encarando({x,y},260)?0:null};
const vendoE=q=>naVista(q.x,q.y)!=null&&!tapado(q.x,q.y);
/* lugar ao lado de um tronco, a r ladrilhos, com vista para voce. canto: prefere a beira da tela */
function posteE(r0,r1,canto,longeDe){const L=[],a=P.x>>4,b=P.y>>4,R=Math.ceil(r1)+1;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d<r0||d>r1||!TRONCO.has(W.o(a+i,b+j)))continue;const ux=i/d,uy=j/d;for(const s of[-1,1]){const lg=W.o(a+i,b+j)>40?23:16,x=(a+i)*16+8-uy*s*lg+ux*9,y=(b+j)*16+8+ux*s*lg+uy*9,tx=x>>4,ty=y>>4;if(W.solid(tx,ty,'mob')||!W.g(tx,ty)||lit(x,y)||naCid(tx,ty,4)||longeDe&&Math.hypot(x-longeDe.x,y-longeDe.y)<46)continue;if(tapado(x,y))continue;const v=naVista(x,y);L.push([(v==null?1.1:canto?Math.abs(Math.abs(v)-.62):Math.abs(v))+Math.random()*.35,x,y])}}L.sort((p,q)=>p[0]-q[0]);return L[0]?[L[0][1],L[0][2]]:null}
const podeE=()=>!D&&!R.on&&!Cut.on&&!UI.open&&!inDun(P.y>>4)&&!P.safe&&!P.sub&&!protegido()&&!P.sit&&!(P.paz>tick)&&!EVT&&!blood();
const someE=()=>{const q=ESPIA.q;if(q)q.dead=true;ESPIA.q=null};
function surgeE(k0){const b=W.biome(P.x>>4,P.y>>4),k=k0||pick(quemEsp(b));if(!k)return 0;const s=posteE(6.5,9.5,1);if(!s)return 0;const q=mkMob(k,s[0],s[1],Math.min(W.level(P.x>>4,P.y>>4),P.d.lvl+2));if(!q)return 0;Object.assign(q,{ap:1,inf:0,mut:0,hx:q.x,hy:q.y});mobs.push(q);Object.assign(ESPIA,{q,n:0,v:0,lim:rnd(1.5,3),fora:0,tv:0,max:2+Math.floor(Math.random()*3)});return 1}
function espiaTick(dt){const E=ESPIA,q=E.q;
 if(!q){if((E.t-=dt)>0)return;E.t=rnd(16,30);if(P.d.lvl<2||!podeE())return;const san=P.d.san/100,c=WM.data.day,ja=P.d.espd==c;if(ja&&(san>.4||P.d.esp2==c))return;if(Math.random()>.07+.2*night()+(1-san)*.5)return;if(surgeE()){if(ja)P.d.esp2=c;P.d.espd=c}return}
 if(q.dead||!mobs.includes(q)){E.q=null;E.t=120;return}
 if(!q.ap){/* ja virou cacada: quando acaba, ele some de vez */if(!q.viu&&!q.st&&!D){q.ap=1;E.fim=1}else return}
 const ve3=vendoE(q),dd=Math.hypot(q.x-P.x,q.y-P.y);if(E.fim||!podeE()){E.fim=1;if(!ve3||dd>170||(E.tf=(E.tf||0)+dt)>6){E.fim=0;E.tf=0;E.t=150;someE()}return}
 if(ve3){E.fora=0;E.v+=dt;E.tv+=dt;P.d.san=Math.max(18,P.d.san-dt*1.1);if(dd<74&&E.v>.25){/* chegou perto demais: ou ele vem, ou ja nao esta */if(P.d.lvl>=3&&P.d.san<60)return atacaE(q);E.fim=1;q.fg=tick+5}return}
 E.fora+=dt;if(E.v<E.lim){/* ainda nao foi notado: muda de arvore ate cair na sua vista */if(E.fora>13){E.fora=0;if(++E.n>4){E.fim=1;return}const s=posteE(6.5,9.5,1,q);if(s){q.x=q.hx=s[0];q.y=q.hy=s[1]}}return}
 if(E.fora<.45)return;E.n++;E.v=0;E.fora=0;E.lim=rnd(.9,2.2);
 if(E.n>=E.max){const esc=!P.toc&&night()>.5,f=P.d.lvl<3?0:.25+(1-P.d.san/100)*.6+(esc?.2:0);if(Math.random()<f)return atacaE(q);E.fim=1;return}
 const r=Math.max(4.2,8.4-E.n*1.6),s=posteE(r-1.4,r+1.2,1,q);if(s&&naVista(...s)==null||s&&Math.random()<.5){q.x=q.hx=s[0];q.y=q.hy=s[1]}else E.fim=Math.random()<.4?1:0}
function atacaE(q){q.ap=0;q.nojo=0;BDO.ch=tick+14;acordaM(q);q.fol=-3}
{const mA=mobAI;mobAI=function(q,dt){if(!q.ap)return mA(q,dt);if(q.viu){q.ap=0;return mA(q,dt)}q.st='';q.alvo=null;if(q.fg>tick&&!D){const a=Math.atan2(q.y-P.y,q.x-P.x);q.vx=Math.cos(a);q.vy=Math.sin(a);mv(q,q.vx*74*dt,q.vy*74*dt,'mob');return}q.vx=q.vy=0}
 const fT=furtivoTick;furtivoTick=function(dt,b){fT(dt,b);espiaTick(dt)};
 const e=enter;enter=async function(...a){ESPIA.q=null;ESPIA.t=50;ESPIA.fim=0;return e.apply(this,a)}}
}
