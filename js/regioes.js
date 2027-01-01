'use strict';
/* ================= REGIOES: onde cada bioma fica, nos mundos novos (gen 3) =================
   O mundo e uma colcha de regioes grandes, cada uma com um centro, um marco e vizinhas que fazem sentido: a neve encosta na mata fria,
   o pantano no lado umido, o deserto no lado quente. O Carmesim aparece como mancha em cima das outras. Tudo sai da semente.
   Recebe fbm, vnoise e hash2 de fora: assim o teste roda sem o jogo */
const RGT=136,RGP=236; // lado de uma regiao e distancia entre as manchas, em passos
class Regioes{
 constructor(seed,h2,fb,vn){this.s=seed>>>0;this.h=h2;this.f=fb;this.v=vn;const a=h2(5,11,this.s)*Math.PI*2,m=h2(6,11,this.s)<.5?1:-1;this.c=Math.cos(a);this.n=Math.sin(a);this.m=m;this.cs=new Map();this.ct=new Map();this.ps=new Map();this.k=null;this.perto()}
 centro(i,j){const k=(i+2048)*4096+j+2048;let c=this.ct.get(k);if(c)return c;c=this.centro0(i,j);if(this.ct.size>8000)this.ct.clear();this.ct.set(k,c);return c}
 centro0(i,j){if(!i&&!j)return[0,0];const s=this.s;return[i*RGT+(this.h(i,j,s+1501)-.5)*RGT*.5,j*RGT+(this.h(i,j,s+1502)-.5)*RGT*.5]}
 // frio e umidade de um lugar, sem contar o ruido
 clima(x,y){return[x*this.c+y*this.n,(-x*this.n+y*this.c)*this.m]}
 // as 24 regioes em volta da Clareira tem cota: todo mundo encontra de tudo sem andar uma vida
 perto(){const L=[];for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){if(!i&&!j)continue;const[x,y]=this.centro(i,j),[t,u]=this.clima(x,y);L.push({k:i+','+j,t:t+(this.h(i,j,this.s+1503)-.5)*30,u:u+(this.h(i,j,this.s+1504)-.5)*30})}
  L.sort((a,b)=>b.t-a.t);const por=(l,bs)=>l.sort((a,b)=>b.u-a.u).forEach((q,i)=>this.cs.set(q.k,bs[i]));L.slice(0,4).forEach(q=>this.cs.set(q.k,4));L.slice(4,9).forEach(q=>this.cs.set(q.k,1));por(L.slice(9,16),[2,6,6,0,9,9,0]);por(L.slice(16),[2,2,2,3,3,3,7,7]);this.cs.set('0,0',0)}
 bio(i,j){const k=i+','+j;let b=this.cs.get(k);if(b!==undefined)return b;const[x,y]=this.centro(i,j),[t,u]=this.clima(x,y),s=this.s,T=Math.sin(t/(RGT*1.35))+(this.h(i,j,s+1503)-.5)*.3,U=Math.sin(u/(RGT*1.35))+(this.h(i,j,s+1504)-.5)*.5;
  b=T>.66?4:T>.28?1:T>-.34?(U>.62?6:U>.34?2:U<-.45?9:0):(U>.12?2:U>-.42?3:7);if(this.cs.size>6000){this.cs.clear();this.perto()}this.cs.set(k,b);return b}
 mancha(a,b){const k=a+','+b;let p=this.ps.get(k);if(p!==undefined)return p;const s=this.s,x=a*RGP+RGP/2+(this.h(a,b,s+1511)-.5)*RGP*.6,y=b*RGP+RGP/2+(this.h(a,b,s+1512)-.5)*RGP*.6;p=this.h(a,b,s+1513)<.66&&Math.hypot(x,y)>112?[x,y,36+this.h(a,b,s+1514)*28]:null;if(this.ps.size>3000)this.ps.clear();this.ps.set(k,p);return p}
 /* de um passo: bioma, o vizinho mais perto, quanto falta para a divisa (0 na divisa, 1 bem dentro) e a regiao */
 em(x,y){const q=this.k;if(q&&q.x==x&&q.y==y)return q;const s=this.s,d=Math.hypot(x,y),f=this.f,w=Math.min(1,d/60),X=x+((f(x/58,y/58,s+1521)-.5)*128+(this.v(x/7,y/7,s+1523)-.5)*7)*w,Y=y+((f(x/58+40,y/58-17,s+1522)-.5)*128+(this.v(x/7+9,y/7,s+1524)-.5)*7)*w;
  const gi=Math.round(X/RGT),gj=Math.round(Y/RGT);let m=1e9,i0=0,j0=0;const C=[];for(let j=gj-1;j<=gj+1;j++)for(let i=gi-1;i<=gi+1;i++){const[a,b]=this.centro(i,j),e=Math.hypot(a-X,b-Y);C.push([e,i,j]);if(e<m){m=e;i0=i;j0=j}}
  let b=this.bio(i0,j0),b2=b,m2=1e9;for(const[e,i,j]of C)if(e<m2){const o=this.bio(i,j);if(o!=b){m2=e;b2=o}}let e=Math.min(1,(m2-m)/2/13),man=0;
  const pa=Math.floor(x/RGP),pb=Math.floor(y/RGP);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const p=this.mancha(pa+i,pb+j);if(!p)continue;const r=p[2]*(.42+1.15*f(x/25,y/25,s+1525)),z=Math.hypot(p[0]-x,p[1]-y);if(z<r){b2=b;b=5;e=Math.min(1,(r-z)/9);man=1}else if(z<r+10&&!man){const u=(z-r)/10;if(u<e){e=u;b2=5}}}
  if(d<26){b=b2=0;e=1}
  return this.k={x,y,b,b2,e,i:i0,j:j0}}
 // trilha velha que liga os marcos vizinhos: distancia ate o meio dela
 trilha(x,y){const gi=Math.round(x/RGT),gj=Math.round(y/RGT);let r=99;const T=(i,j,p,q)=>{const[ax,ay]=this.centro(i,j),[bx,by]=this.centro(i+p,j+q),vx=bx-ax,vy=by-ay,l=Math.hypot(vx,vy),u=((x-ax)*vx+(y-ay)*vy)/l;if(u<(i||j?0:20)||u>l-(i+p||j+q?0:20))return;const pe=((x-ax)*-vy+(y-ay)*vx)/l;if(pe>15||pe<-15||this.h(i*3+p,j*3+q,this.s+1531)<.32)return;const on=(Math.sin(u/17+this.h(i,j,this.s+1532)*6)*5+Math.sin(u/41)*7)*Math.min(1,u/18,(l-u)/18),z=Math.abs(pe-on);if(z<r)r=z};
  for(let j=gj-1;j<=gj+1;j++)for(let i=gi-1;i<=gi+1;i++){T(i,j,1,0);T(i,j,0,1)}return r}
 // o centro mais perto, se ele tem marco
 marco(x,y){const gi=Math.round(x/RGT),gj=Math.round(y/RGT);for(let j=gj-1;j<=gj+1;j++)for(let i=gi-1;i<=gi+1;i++){if(!i&&!j)continue;const[a,b]=this.centro(i,j),p=Math.round(a),q=Math.round(b);if(Math.abs(p-x)<=10&&Math.abs(q-y)<=10)return{x:p,y:q,k:i+','+j,i,j}}return null}}
if(typeof module!='undefined')module.exports={Regioes,RGT,RGP};
