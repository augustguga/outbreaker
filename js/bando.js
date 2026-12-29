'use strict';
/* ================= BANDO: a cabeça dos monstros da superfície =================
   Chamam ajuda, cercam em vez de correr em fila, vao para onde voce esta indo, desconfiam de truque repetido e guardam o caminho dos portais.
   As contas puras ficam no topo; teste: node testes/bando.js */
/* para onde vai quem nao e o primeiro da perseguicao: corta a frente, um de cada lado. i: 1, 2, 3...; alvo: porta que voce quer alcancar, se houver */
function corteB(p,q,i,porta){const v=Math.hypot(p.vx,p.vy),d=Math.hypot(p.x-q.x,p.y-q.y),lado=i%2?1:-1;if(porta&&i==1)return[porta.x,porta.y];if(v<14){const a=Math.atan2(q.y-p.y,q.x-p.x)+lado*1.3;return[p.x+Math.cos(a)*Math.min(54,d*.6),p.y+Math.sin(a)*Math.min(54,d*.6)]}// ponto de encontro: onde os dois chegam juntos; se ele e mais lento, tres segundos a frente
 let t=3;for(let k=.1;k<3;k+=.1)if(Math.hypot(p.x+p.vx*k-q.x,p.y+p.vy*k-q.y)<=92*k){t=k;break}const l=i?t<3?10:42:0,ux=p.vx/v,uy=p.vy/v;return[p.x+p.vx*t-uy*lado*l,p.y+p.vy*t+ux*lado*l]}
// quantos atendem ao chamado, e quantos guardam um portal
const ajudaB=l=>l<3?0:l<6?1:l<10?2:3,guardaB=l=>l<3?0:l<5?1:l<9?2:3;
// onde ficam os guardas: na linha entre voce e o portal, abertos em leque
function postosB(p,g,n,d=350){const a=Math.atan2(g.y-p.y,g.x-p.x),D0=Math.hypot(g.x-p.x,g.y-p.y),r=Math.min(d,D0-120),o=[];for(let i=0;i<n;i++){const z=(i-(n-1)/2)*96;o.push([p.x+Math.cos(a)*r-Math.sin(a)*z,p.y+Math.sin(a)*r+Math.cos(a)*z,a])}return o}
if(typeof module!='undefined')module.exports={corteB,ajudaB,guardaB,postosB};
if(typeof document!='undefined'){
const BDO={gua:{},t:0,esc:{},ch:0};window.BDO=BDO;
const fora=q=>!inDun(q.y>>4)&&!q.ev&&!q.boss&&!q.siege&&BST[q.k],velP=()=>({x:P.x,y:P.y,vx:P.mv?P.rvx||0:0,vy:P.mv?P.rvy||0:0});
const portaPerto=(x,y,r)=>{const q=covasDe();let b=null;for(const k in q){if(!COVA[k])continue;const X=q[k][0]*16+8,Y=q[k][1]*16+22,d=Math.hypot(X-x,Y-y);if(d<r&&(!b||d<b.d))b={k,x:X,y:Y,d}}return b};
/* viu voce: chama quem estiver perto */
function avistou(q){if(BDO.ch>tick)return;const n=ajudaB(P.d.lvl),S=BST[q.k];if(!n||!['bando','cacador','terr'].includes(S.bh))return;const L=mobs.filter(m=>m!=q&&!m.dead&&fora(m)&&!m.viu&&!m.cham&&!(m.nojo>tick)&&!(m.stun>0)&&(m.k==q.k||['bando','cacador'].includes(BST[m.k].bh))&&Math.hypot(m.x-q.x,m.y-q.y)<270).sort((a,b)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(b.x-q.x,b.y-q.y)).slice(0,n);if(!L.length)return;BDO.ch=tick+14;L.forEach((m,i)=>m.cham=tick+.7+i*.6);ondas.push({x:q.x,y:q.y,r:270,t0:tick,c:'#ff8a5a',al:.5});grunhe(q,'grito',{v:1.1});if(!P.d.bdo){P.d.bdo=1;UI.toast('Ele chamou os outros. Suma antes que cheguem.','#ff9a8a')}}
/* perdeu voce: nao vai para onde voce estava, vai para onde voce ia */
function perdeuB(q){const v=velP(),a=[P.x+clamp(v.vx,-120,120)*1.3,P.y+clamp(v.vy,-120,120)*1.3];q.st='busca';q.alvo=a;q.tt=rnd(5,8);q.bch=0}
{const aA=acordaM;acordaM=function(q,s){const v=q.viu;aA(q,s);if(!v&&q.viu&&fora(q))avistou(q)};const mA=mobAI;mobAI=function(q,dt){
  if(!fora(q)||q.dead||D||Cut.on)return mA(q,dt);
  if(q.cham&&q.cham<tick){q.cham=0;if(!q.viu&&!protegido()&&!P.hid&&Math.hypot(q.x-P.x,q.y-P.y)<330)acordaM(q)}
  // guarda de portal: anda de um lado para o outro no caminho, e enxerga
  if(q.gp&&!q.viu&&!q.st&&!(q.stun>0)&&!(q.fg>tick)&&!clarao(q.x,q.y,6)){grunhoTick(q,dt);const v=26+BST[q.k].m[3]*18;patrulha(q,dt,(a,s)=>{q.vx=Math.cos(a);q.vy=Math.sin(a);const ox=q.x,oy=q.y;mv(q,q.vx*s*dt,q.vy*s*dt,'mob');if(Math.hypot(q.x-ox,q.y-oy)<s*dt*.3&&(q.tvb=(q.tvb||0)+dt)>.5){q.tvb=0;q.ri=((q.ri|0)+1)%q.rota.length}},v);const dx=P.x-q.x,dy=P.y-q.y;if(ve(q,dt,Math.hypot(dx,dy)||1,dx,dy)&&q.viu)avistou(q);return toca(q)}
  const v0=q.viu;
  // cerco: o mais perto corre atras; os outros cortam o caminho
  if(v0&&q.st=='caca'&&P.d.lvl>=3&&!(q.stun>0)&&!P.hid&&!P.sub&&!protegido()&&perto(q)==P&&!(JEITO[q.k]&&CACA[JEITO[q.k][0]])){const dd=Math.hypot(q.x-P.x,q.y-P.y);{const vv=velP(),fr=Math.hypot(vv.vx,vv.vy)>20&&(q.x-P.x)*vv.vx+(q.y-P.y)*vv.vy>0;if(dd>(fr?30:62)&&dd<290&&(q.fol||0)<(JEITO[q.k]?JEITO[q.k][1]||6:8)&&!clarao(q.x,q.y,6)){let i=0;for(const m of mobs)if(m!=q&&!m.dead&&m.viu&&m.st=='caca'&&Math.hypot(m.x-P.x,m.y-P.y)<dd)i++;if((i||fr)&&i<4){const pt=portaPerto(P.x,P.y,420),[a,b]=corteB(velP(),q,i,pt),r=Math.atan2(b-q.y,a-q.x),s=(26+BST[q.k].m[3]*18+34+Math.min(q.lvl,14)*.9)*1.06;if(Math.hypot(a-q.x,b-q.y)>14){grunhoTick(q,dt);q.fol=(q.fol||0)+dt*.8;q.vx=Math.cos(r);q.vy=Math.sin(r);const ox=q.x,oy=q.y;mv(q,q.vx*s*dt,q.vy*s*dt,'mob');if(Math.hypot(q.x-ox,q.y-oy)>s*dt*.3)return toca(q)}}}}}
  // procurando: confere o esconderijo mais perto de onde perdeu voce
  if(q.st=='busca'&&!v0&&q.alvo&&!q.bch&&P.d.lvl>=2){q.bch=1;let b=null;const X=q.alvo[0]>>4,Y=q.alvo[1]>>4;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(ABRIGO[W.o(X+i,Y+j)]){const d=Math.hypot(i,j);if(!b||d<b.d)b={d,x:(X+i)*16+8,y:(Y+j)*16+16}}if(b)q.alvo=[b.x,b.y]}
  const r=mA(q,dt);if(!v0&&q.viu&&q.st=='caca')avistou(q);else if(v0&&!q.viu&&q.st=='busca')perdeuB(q);return r};
 // a mesma pedra tres vezes nao engana: ele olha para quem jogou
 const bA=barulho;barulho=function(x,y,r,o={}){bA(x,y,r,o);if(r!=150||o.meu||o.net||o.isca||P.d.lvl<3)return;for(const q of mobs)if(!q.dead&&fora(q)&&q.st=='susp'&&q.alvo&&Math.hypot(q.alvo[0]-x,q.alvo[1]-y)<16){q.pd3=(q.pdt>tick?q.pd3:0)+1;q.pdt=tick+45;if(q.pd3>2){q.alvo=[P.x+rnd(-26,26),P.y+rnd(-26,26)];q.tt=6;txt(q.x,q.y-MOBH(q.k)-4,'!?','#ffb45a',1);if(!P.d.pd3){P.d.pd3=1;UI.toast('Ele já conhece esse truque. Olhou de onde veio a pedra.','#ffb45a')}}}};
 // o mesmo esconderijo muitas vezes, com alguem procurando por perto: ele lembra
 const eA=esconde;esconde=function(){const h0=P.hid;eA();if(h0||!P.hid||inDun(P.y>>4))return;const k=P.hid.x+','+P.hid.y,e=BDO.esc[k]=BDO.esc[k]&&BDO.esc[k].t>tick?BDO.esc[k]:{n:0};e.n++;e.t=tick+240;if(e.n>2&&P.d.lvl>=2){const m=mobs.find(m=>!m.dead&&fora(m)&&['busca','susp','caca'].includes(m.st)&&Math.hypot(m.x-P.x,m.y-P.y)<220);if(m){m.st='busca';m.alvo=[P.x,P.y];m.tt=9;m.bch=1;m.rv3=1;UI.toast('Você já usou este lugar demais. Ele lembra.','#ffb45a')}}};
 const xA=escTick;escTick=function(dt){xA(dt);if(P.hid&&!inDun(P.y>>4))for(const m of mobs)if(m.rv3&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<32){m.rv3=0;m.viu=1;m.al=1.1;m.st='caca';P.hid.visto=true;grunhe(m,'viu')}};
 /* guardas: perto de um portal cujo cristal voce ainda nao tem, alguem fecha o caminho */
 const fA=furtivoTick;furtivoTick=function(dt,b){fA(dt,b);if((BDO.t-=dt)>0)return;BDO.t=1.1;if(D||R.on||Cut.on||inDun(P.y>>4)||P.safe||protegido()||naCid(P.x>>4,P.y>>4,14)||EVT&&EVT.k=='procissao')return;const n=guardaB(P.d.lvl);if(!n)return;const g=portaPerto(P.x,P.y,1000);if(!g||g.d<300||(P.d.cr||{})[g.k]||BDO.gua[g.k]>tick||mobs.length>12)return;let f=0;for(const[x,y,a]of postosB(P,g,n)){const tx=x>>4,ty=y>>4;if(W.solid(tx,ty)||W.g(tx,ty)==0||lit(x,y)||naCid(tx,ty,6))continue;const m=mkMob(pickMob(W.biome(tx,ty),night()),x,y,W.level(tx,ty));if(!m||BST[m.k].r>1||['leva','finge','alarme','deriva'].includes((JEITO[m.k]||[])[0]))continue;m.gp=1;m.rota=[[x-Math.sin(a)*58,y+Math.cos(a)*58],[x+Math.sin(a)*58,y-Math.cos(a)*58]];mobs.push(m);f++}
  if(f){BDO.gua[g.k]=tick+190;if(!P.d.gdp){P.d.gdp=1;UI.toast('Alguma coisa anda de um lado para o outro no caminho do portal. Dê a volta, jogue uma pedra longe ou passe agachado.','#ffb45a')}}else BDO.gua[g.k]=tick+12}}
}
