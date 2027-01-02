'use strict';
/* ================= LUGARES PARA A CAMERA =================
   Um lugar e um pedaco de mundo de verdade (World), gerado por semente, com gente, fogo, hora e clima. Nao salva nada e nao entra na rede.
   Serve ao menu (acampamento sorteado) e as cenas da historia. Quem desenha e M3.visita, em js/m3d.js. */
const LUGAR={
 // acha um pedaco aberto e seco do bioma pedido
 faz(o={}){const seed=o.seed??(Math.random()*1e9|0),meta={seed,edits:{},tier:0,gen:3},w=new World(meta),wm={id:'cena',seed,edits:{},data:{time:o.hora??.75,day:o.dia??2,tier:0,npcs:[],rescued:[],bosses:0,pur:{},gen:3}},r=RNG(seed%1e6+7),c={W:w,WM:wm,t:0,chuva:o.chuva||0,clima:o.clima,etapa:o.etapa||0,gente:[],fotos:[],P:{x:8,y:8,id:'cena',name:'',dir:'d',rvx:0,rvy:0,dist:0,st:'idle',inv:0,seen:new Set,d:{look:{k:'mul',c:0},inst:'g',inv:{},bar:[],buffs:{},lvl:1,hp:1,san:100,cr:{},spawn:[0,0],built:{},les:{},rel:{},dom:{},gear:{},les2:{}}}};
  let b=null,X0=0,Y0=3;const need=o.raio||8,ok=(x,y)=>{let n=0;for(let j=-need;j<=need;j+=2)for(let i=-need;i<=need;i+=2)if(w.g(x+i,y+j)==0)n++;return n};
  M3.comV(c,()=>{for(let i=0;i<(o.b==null?1:2600);i++){const a=r()*TAU,d=40+Math.sqrt(r())*900,x=o.b==null?0:Math.round(Math.cos(a)*d),y=o.b==null?3:Math.round(Math.sin(a)*d);if(o.b!=null&&(w.biome(x,y)!=o.b||w.biome(x+9,y)!=o.b||w.biome(x,y-9)!=o.b))continue;const n=ok(x,y);if(!b||n<b){b=n||.01;X0=x;Y0=y;if(!n)break}}});
  c.cx=X0;c.cy=Y0;c.P.x=X0*16+8;c.P.y=Y0*16+8;c.x=X0+.5;c.z=Y0+.5;c.r=r;return c},
 // mexe direto no pedaco de mundo descartavel
 poe(c,x,y,o,g){const q=c.W.chunk(x>>4,y>>4),i=(y&15)*16+(x&15);q.o[i]=o;if(g!=null)q.g[i]=g;c.sujo=1},
 limpa(c,r,f){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.hypot(i,j)<=r&&(!f||f(i,j)))this.poe(c,c.cx+i,c.cy+j,0)},
 // senta a gente em volta do fogo
 roda(c,L,R=1.75,a0=0){R=1.75;c.assentos=c.assentos||[];L.forEach((q,i)=>{const a=q.a??a0+i/L.length*TAU;if(q.faz=='descansa'||q.faz=='toca_s'){c.assentos.push(a);q={...q,faz:q.faz=='toca_s'?'toca_b':'banco'}}c.gente.push({...q,x:c.x+Math.cos(a)*R,z:c.z+Math.sin(a)*R,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),y:q.faz=='descansa'||q.faz=='toca_s'?.0:0})})},
 acampa(c,n){const P0=(i,j,o)=>this.poe(c,c.cx+i,c.cy+j,o);this.limpa(c,n>2?7:5);P0(0,0,24);P0(-3,-3,191);if(n>1){P0(3,-3,191);P0(-4,0,23)}if(n>2){P0(4,-1,23);P0(0,-5,23);P0(5,-4,191);P0(-5,-4,26);P0(-6,2,36)}if(n>3){P0(-6,-2,27);P0(6,1,50);P0(-2,-6,191);P0(2,-7,191)}c.etapa=n}};
/* ---------- menu: toda vez um acampamento diferente ---------- */
const MENU3={on:0,c:null,u:0,
 sorteia(o={}){const r=Math.random,pe=(L)=>L[Math.floor(r()*L.length)],b=o.b??pe([0,0,1,1,4,9,6,2]),et=o.et??pe([1,1,2,2,3,4]),hora=o.hora??pe([.57,.6,.66,.74,.8,.86,.9,.95]),chuva=o.chuva??(b!=4&&et>1&&r()<.22?1:0),c=LUGAR.faz({b,hora,chuva,clima:chuva?'chuva':'',dia:2,seed:o.seed});LUGAR.acampa(c,et);
  const n=o.n??Math.min(4,1+Math.floor(r()*(et>1?4:2.4))),an=[2.75,.38,3.75,5.65],gt=[];for(let i=0;i<n;i++)gt.push({look:{k:sorteiaF(r),c:0},inst:pe(['g','a','u','a','g']),faz:i==0||r()<.3?'toca_s':'descansa',a:an[i]});LUGAR.roda(c,gt,1.9);
  // de vez em quando, alguma coisa olha da beira da mata
  const B=['vulto','wendigo','espreita','figura','coruja','oco'].filter(k=>FRM[k]),k=o.k||pe(B.length?B:Object.keys(FRM)),T0=o.ja?0:9+r()*14,pz=pe([-1,1]);c.fotos.push({x:0,z:0,mx:t=>{const q=Math.floor((t-T0)/34);return c.x+(q%2?-1:1)*pz*(4.6+(q*7%3)*.7)},mz:()=>c.z-8.6,some:t=>t<T0||(t-T0)%34>7.5,d:(x,t)=>{const u=(t-T0)%34;x.globalAlpha=Math.min(1,u/1.6,(7.5-u)/1.1);mob(x,k,0,4,t,{mv:0})}});
  const a1=(r()-.5)*.5,hh=1.25+r()*.5;c.cam=t=>{const a=a1+.20*Math.sin(t*.055),d=5.9+.35*Math.sin(t*.09);return{x:c.x+Math.sin(a)*d,y:hh+.12*Math.sin(t*.13),z:c.z+Math.cos(a)*d,ax:c.x,ay:.95,az:c.z,fov:48,sobe:-.045}};const vao=(x,z)=>z>c.z+1.1&&Math.abs(x-c.x)<2.2+(z-c.z)*.38;c.limpo=(x,z)=>vao(x,z);c.raso=(x,z)=>Math.hypot(x-c.x,z-c.z)<1.7?.06:vao(x,z)?.3:1;
  c.luz=(q,t)=>{const f=.9+.08*Math.sin(t*11+Math.sin(t*7))+.05*Math.sin(t*23);q.lp(1,c.x+.3,q.altT(c.x,c.z)+1.15,c.z+.9,'#ff9a48',26*f,11);q.lp(2,c.x+Math.sin(a1)*4.4,q.altT(c.x,c.z)+2.2,c.z+4.4,'#a8b4d0',13,9);};c.b=b;c.et=et;return c},
 abre(){if(this.on||!M3.quer||running||(window.MENUT||{}).no)return;this.on=1;this.t0=performance.now();M3.carrega().then(()=>{if(!this.on||!M3.ok||running)return;if(!this.c)this.c=this.sorteia(window.MENUT||{});document.body.classList.add('menu3');const g=M3.K.gl;g.style.transition='opacity 1.1s';g.style.opacity='0';this.w=0}).catch(()=>{})},
 passo(){if(!this.on||!this.c||!M3.ok)return 0;const n=performance.now();if(n-this.u<28)return 1;const dt=Math.min(.06,(n-this.u)/1000);this.u=n;const c=this.c;c.t=(n-this.t0)/1000;M3.visita(c,dt);/* aparelho fraco: baixa a nitidez ja no menu */this.fp=lerp(this.fp??.03,dt,.05);if(c.t-(this.fq||0)>4){this.fq=c.t;if(this.fp>.052&&M3.q>0&&M3.auto!==0){M3.q--;M3.tm=1;c.sujo=1;this.fp=.03}}if(!this.w){this.w=1;requestAnimationFrame(()=>M3.K.gl.style.opacity='1')}return 1},
 fecha(){if(!this.on)return;this.on=0;this.c=null;document.body.classList.remove('menu3');M3.visitaFim&&M3.visitaFim();document.documentElement.style.setProperty('--sangue','0');if(M3.K.gl)M3.K.gl.style.transition=''}};
{const t0=UI.title;UI.title=t=>{if(MENU3.on&&MENU3.passo())return;if(PALC.on)return;return t0&&t0(t)};
 const s=scr;scr=function(h){/data-palco/.test(h)?MENU3.fecha():/Carregando/.test(h)&&!MENU3.on||(PALC.fecha(),MENU3.abre());return s(h)};
 const e=enter;enter=function(...a){MENU3.fecha();return e.apply(this,a)}}
