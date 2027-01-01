'use strict';
/* ================= MUNDO VIVO: a luz afasta, o acampamento protege e cada monstro tem um jeito =================
   Regra geral: ninguem ataca so por ter visto voce. Cada jeito tem um gatilho, e da para aprender. */
const LUZ={fogo:122,lampiao:78,tocha:62,medo:2.2,paz:28,longe:250};
let trilha=[],brasas=[];
/* ---------- acampamento: quanto mais completo, mais seguro ---------- */
const CAMPO=[[52,'panela',69],[191,'saco de dormir',25],[27,'bigorna',26,50,51,53,70],[54,'baú',55,56],[59,'banco'],[57,'estacas'],[61,'palco'],[23,'lampião'],[20,'parede',21,36,62]],CAMPN=['','Fogueira','Acampamento','Refúgio'];
const campC={};
/* perto de um fogo, ao ar livre: a trilha e o ambiente mudam (js/tracks.js e js/natureza.js) */
window.noCamp=()=>!inDun(P.y>>4)&&!!nearFire(P.x,P.y,120);
function campo(x=P.x,y=P.y){const f=nearFire(x,y,150);if(!f)return null;const k=(f[0]>>4)+','+(f[1]>>4);let c=campC[k];if(!c||c.t<tick){const L=new Set;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const o=W.o((f[0]>>4)+i,(f[1]>>4)+j);if(!o)continue;for(const q of CAMPO)if(q[0]==o||q.includes(o,2))L.add(q[1])}c=campC[k]={t:tick+2,x:f[0],y:f[1],L:[...L],n:Math.min(3,nivelAc(L.size)+(P.d.cls=='paladino'?1:0))};c.r=LUZ.fogo+(c.n-1)*18+(campT[k]>tick?26:0)}return c}
// na Lua de Sangue so um refugio completo segura; a fogueira simples nao
const vale=c=>c&&(!blood()||c.n>=3);
/* ---------- a luz que alcanca um ponto: [x,y,raio,forca] da mais forte, ou null ---------- */
function clarao(x,y,folga=0){let b=null,m=1e9;for(const l of LT){const fg=l[4]==24,to=l[4]==900;if(!fg&&!to&&!(l[2]>60&&[23,71].includes(l[4])))continue;let r=fg?LUZ.fogo:to?LUZ.tocha*(1+psd('luzr')):l[4]==71?96:LUZ.lampiao;if(fg){const c=campo(l[0],l[1]);if(!vale(c))continue;if(c)r=c.r}else if(blood()&&l[4]!=71)r*=.45;r+=folga;const d=Math.hypot(l[0]-x,l[1]-y);if(d<r&&d-r<m){m=d-r;b=[l[0],l[1],r,fg?2:1]}}return b}
const protegido=()=>P.safe&&!blood()||!inDun(P.y>>4)&&!!clarao(P.x,P.y,-14);
/* ---------- ajudantes ---------- */
const DV={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const encarando=(q,al=170)=>{const d=DV[P.dir]||DV.d,x=q.x-P.x,y=q.y-P.y,l=Math.hypot(x,y)||1;return l<al&&(x*d[0]+y*d[1])/l>.6};
function acordaM(q,s){if(q.viu)return;q.viu=1;q.al=1.2;q.st='caca';q.fol=0;q.gz=1.6;Au.fx('crit');grunhe(q,'viu',{v:1});txt(q.x,q.y-MOBH(q.k)-4,s||'!','#ff5a4a',1);if(q.gua)alarme(q)}
function desiste(q,t=18){q.viu=0;q.al=0;q.st='';q.alvo=null;q.nojo=tick+t;q.fol=0;q.jt=0;q.tt=0}
function diz(q,s,c='#cbb8ff',cada=4){if(q.dz>tick)return;q.dz=tick+cada;if(Math.hypot(q.x-P.x,q.y-P.y)<210)txt(q.x,q.y-MOBH(q.k)-3,s,c,1)}
const puxao=(x,y,v,dt)=>{if(D||R.on||P.z>0||P.act)return;const a=Math.atan2(y-P.y,x-P.x);mv(P,Math.cos(a)*v*dt,Math.sin(a)*v*dt)};
/* ---------- os jeitos. Devolvem 1 se cuidaram do movimento, 'ataca' para comecar a cacar, 0 para vagar normal ----------
   c: dx,dy,dd ate o jogador; go(angulo,vel); v velocidade de passeio; al: jogador pode ser notado; ol: jogador esta olhando */
const olhaP=(q,c)=>{q.vx=c.dx/c.dd*.12;q.vy=c.dy/c.dd*.12;return 1},para=q=>{q.vx=q.vy=0;return 1};
const JT={
 chama(q,c,dt){if(!c.al||c.dd>230)return 0;if(c.dd<44)return'ataca';if(c.ol&&c.dd<150){c.go(Math.atan2(-c.dy,-c.dx),c.v*1.5);return 1}diz(q,pick(['psiu','ei...',P.name||'você','aqui','vem ver']),'#b99af5',5);if(c.dd>118)c.go(Math.atan2(c.dy,c.dx),c.v);else if(c.dd<92)c.go(Math.atan2(-c.dy,-c.dx),c.v);else c.go(Math.atan2(c.dy,c.dx)+Math.PI/2,c.v*.6);return 1},
 rastro(q,c,dt){if(!trilha.length||c.dd>260)return 0;let b=q.ri;if(b==null||!trilha.some(t=>t.i==b)){let m=60;b=null;for(const t of trilha){const d=Math.hypot(t.x-q.x,t.y-q.y);if(d<m){m=d;b=t.i}}q.ri=b;if(b==null)return 0}if(c.al&&c.dd<26)return'ataca';const t=trilha.find(t=>t.i==b),d=Math.hypot(t.x-q.x,t.y-q.y);if(d<8){const n=trilha.find(t=>t.i==b+1);if(!n)return para(q);q.ri=b+1}else c.go(Math.atan2(t.y-q.y,t.x-q.x),c.v*1.35);return 1},
 chora(q,c,dt){diz(q,'...','#8fc8ff',6);if(c.al&&c.dd<130&&P.som>40&&(q.jt=(q.jt||0)+dt*(P.som>90?2:1))>1.1){q.jt=0;txt(q.x,q.y-40,'GRITO','#ff5a4a',1);barulho(q.x,q.y,250);shake=5;Au.fx('scare');return'ataca'}if(!(P.som>40))q.jt=Math.max(0,(q.jt||0)-dt);if(c.dd<60&&!D)P.d.san=Math.max(8,P.d.san-dt*2);return para(q)},
 nuvem(q,c,dt){if(c.al&&c.dd<120&&!P.mv&&!c.es){if((q.jt=(q.jt||0)+dt)>2.6)return'ataca';c.go(Math.atan2(c.dy,c.dx)+Math.sin(tick*5+q.hx)*1.1,c.v*(.6+q.jt*.4));return 1}q.jt=0;const a=tick*.9+q.hx,X=q.hx+Math.cos(a)*42,Y=q.hy+Math.sin(a*1.3)*28;c.go(Math.atan2(Y-q.y,X-q.x),c.v*1.2);return 1},
 carga(q,c,dt){if(q.cg>0){q.cg-=dt;const x=q.x,y=q.y;mv(q,Math.cos(q.ca)*c.v*4.6*dt,Math.sin(q.ca)*c.v*4.6*dt,'mob');q.vx=Math.cos(q.ca);q.vy=Math.sin(q.ca);if(Math.random()<dt*20)burst(q.x,q.y,'#b8a48a',2,20);if(Math.hypot(q.x-x,q.y-y)<c.v*dt)q.cg=0;if(q.cg<=0){q.stun=1.6;q.nojo=tick+5}if(c.dd<17&&c.al)return'ataca';return 1}if(c.al&&c.dd<112&&Math.hypot(P.x-q.hx,P.y-q.hy)<170){olhaP(q,c);q.jt=(q.jt||0)+dt;if(Math.floor(q.jt*2)!=q.jb){q.jb=Math.floor(q.jt*2);Au.osc('sine',90,Au.t,.18,.3,Au.sfx,42);burst(q.x,q.y,'#b8a48a',4,16)}if(q.jt>1.6){q.jt=0;q.cg=1.15;q.ca=Math.atan2(c.dy,c.dx);grunhe(q,'viu')}return 1}q.jt=0;return 0},
 agua(q,c,dt){const mo=perAgua(q.x,q.y,4);if(!mo&&Math.hypot(q.x-q.hx,q.y-q.hy)>40){c.go(Math.atan2(q.hy-q.y,q.hx-q.x),c.v*1.2);return 1}if(c.al&&c.dd<70&&perAgua(P.x,P.y,3))return'ataca';return 0},
 passo(q,c,dt){const u=(tick*1.5)%1<.5;if(!u)return para(q);if(c.al&&c.dd<125&&!c.es){if(c.dd<60)return'ataca';c.go(Math.atan2(c.dy,c.dx),c.v*1.5);return 1}return 0},
 deriva(q,c,dt){const a=q.va??=Math.floor(hash2(WM.data.day,3,7)*8)/8*TAU;c.go(a+Math.sin(tick*.6+q.hx)*.35,c.v*1.1);if(c.dd<52&&!c.lz&&!D){if((q.jt=(q.jt||0)+dt)>1.2){q.jt=0;P.d.hp=Math.max(1,P.d.hp-2);txt(P.x,P.y-34,'frio','#a4e0ff');UI.hud()}}return 1},
 alarme(q,c,dt){if(c.al&&c.dd<92&&!c.es){c.go(Math.atan2(-c.dy,-c.dx),c.v*2.4);if((q.jt=(q.jt||0)-dt)<0){q.jt=1.6;barulho(P.x,P.y,150);txt(q.x,q.y-24,'tum tum','#ffd27a',1);Au.osc('sine',130,Au.t,.12,.3,Au.sfx,60);Au.osc('sine',130,Au.t+.18,.12,.3,Au.sfx,60)}return 1}return 0},
 leva(q,c,dt){if(c.dd<118){const o=mobs.filter(m=>m!=q&&!m.dead&&BST[m.k]&&Math.hypot(m.x-q.x,m.y-q.y)<320&&!['leva','finge','alarme'].includes((JEITO[m.k]||[])[0])).sort((a,b)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(b.x-q.x,b.y-q.y))[0],a=o?Math.atan2(o.y-q.y,o.x-q.x):Math.atan2(-c.dy,-c.dx);c.go(a+Math.sin(tick*2)*.5,c.dd<60?c.v*2.1:c.v*1.1);if(Math.random()<dt*5)parts.push({x:q.x+rnd(-6,6),y:q.y-14,vx:rnd(-5,5),vy:-8,c:'#fff0a8',l:1.4,g:0,z:1.5});return 1}return 0},
 lenta(q,c,dt){if(c.al&&c.dd<175&&!c.es)return'ataca';return 0},
 mina(q,c,dt){if(c.al&&c.dd<27&&(P.som>20||q.k=='gotuba')){if(q.k=='gotuba')return'ataca';if(!(q.jt>tick)){q.jt=tick+9;txt(q.x,q.y-30,'AAAH','#ff5a4a',1);Au.fx('scare');shake=5;barulho(q.x,q.y,260)}}return para(q)},
 silencio(q,c,dt){if(c.al&&c.dd<P.som*1.5&&P.som>24){if((q.jt=(q.jt||0)+dt)>.7)return'ataca';diz(q,'shh','#ffe9a8',2)}else q.jt=Math.max(0,(q.jt||0)-dt*.5);return para(q)},
 sangue(q,c,dt){const s=P.d.sang>0||P.d.hp<stats().hp*.4;if(s&&c.al&&c.dd<230)return'ataca';return 0},
 bote(q,c,dt){if(q.cg>0){q.cg-=dt;c.go(q.ca,c.v*4.4);if(c.dd<16&&c.al)return'ataca';if(q.cg<=0)q.nojo=tick+7;return 1}if(c.al&&c.dd<52){q.cg=.42;q.ca=Math.atan2(c.dy,c.dx);Au.nz(Au.t,.18,.3,'highpass',2600);return 1}if(Math.hypot(q.hx-q.x,q.hy-q.y)>14){c.go(Math.atan2(q.hy-q.y,q.hx-q.x),c.v);return 1}return para(q)},
 cerca(q,c,dt){if(c.al&&c.dd<150&&!c.es){q.rc=Math.max(20,(q.rc||104)-dt*11);const lado=q.hx%2>1?1:-1,a=Math.atan2(-c.dy,-c.dx)+lado*.75,X=P.x+Math.cos(a)*q.rc,Y=P.y+Math.sin(a)*q.rc;c.go(Math.atan2(Y-q.y,X-q.x),c.v*2.1);if(q.rc<=24)return'ataca';return 1}q.rc=104;return 0},
 sono(q,c,dt){q.jt=Math.max(0,(q.jt||0)-dt*.12);if(P.act&&P.act.k=='swing'&&c.dd<130&&!q.jb){q.jb=1;q.jt+=.4;txt(q.x,q.y-MOBH(q.k),q.jt>.8?'...?':'crec','#d8d0e8',1)}if(!P.act)q.jb=0;if(P.som>100&&c.dd<90)q.jt+=dt*.3;if(q.jt>1.15&&c.al){q.jt=0;return'ataca'}return para(q)},
 alcateia(q,c,dt){const n=mobs.filter(m=>m!=q&&m.k==q.k&&!m.dead&&Math.hypot(m.x-q.x,m.y-q.y)<190).length;if(!c.al||c.dd>160)return 0;if(!n){if(c.dd<120){c.go(Math.atan2(-c.dy,-c.dx),c.v*1.9);return 1}return 0}if(!c.ol&&c.dd<92)return'ataca';const l=q.hx%2>1?1:-1,k=c.dd<100?-.5:.3;c.go(Math.atan2(c.dy,c.dx)+l*(Math.PI/2-k),c.v*1.6);return 1},
 pisca(q,c,dt){const iv=q.k=='invernal',u=iv?(tick*.8)%6:(tick*1.4)%4,ab=iv?u<4.6:u>=3;if(Math.floor(u)!=q.jb){q.jb=Math.floor(u);if(c.dd<150&&!iv){Au.osc('triangle',q.jb==3?900:560,Au.t,.05,.14,Au.sfx);txt(q.x,q.y-MOBH(q.k),''+(q.jb+1),q.jb==3?'#ff8a6b':'#cbb8ff')}}if(ab&&c.al&&c.dd<128&&(P.mv||iv&&!c.es)){if((q.jt=(q.jt||0)+dt)>.42){q.jt=0;return'ataca'}}else if(!ab)q.jt=0;return olhaP(q,c.dd<200?c:{dx:1,dy:0,dd:1})},
 teia(q,c,dt){const d=Math.hypot(P.x-q.hx,P.y-q.hy);if(d<66&&c.al){if(P.mv)puxao(q.hx,q.hy,17,dt);diz(q,'presa','#e8d8e8',4);if(c.dd<44||d<26)return'ataca';c.go(Math.atan2(c.dy,c.dx),c.v*.9);return 1}if(Math.hypot(q.x-q.hx,q.y-q.hy)>30){c.go(Math.atan2(q.hy-q.y,q.hx-q.x),c.v);return 1}return 0},
 encara(q,c,dt){if(!c.al||c.dd>165)return 0;if(c.ol){q.jc=(q.jc||0)+dt;q.jt=0;if(q.jc>1.8){q.jc=0;q.nojo=tick+20;q.fg=tick+4;txt(q.x,q.y-MOBH(q.k),'...!','#8fe3c8',1)}return olhaP(q,c)}q.jt=(q.jt||0)+dt;if(q.jt>6){q.jt=0;txt(q.x,q.y-MOBH(q.k),'ALI!','#ff5a4a',1);Au.fx('scare');barulho(P.x,P.y,210);if(q.k=='arauto')return'ataca';q.nojo=tick+16}if(c.dd>110)c.go(Math.atan2(c.dy,c.dx),c.v);else if(c.dd<74)c.go(Math.atan2(-c.dy,-c.dx),c.v);else olhaP(q,c);return 1},
 fareja(q,c,dt){if(!c.al||c.dd>190)return 0;if(c.dd<30&&!c.es)return'ataca';q.jt=(q.jt||0)-dt;if(q.jt<0){q.jt=3.4;q.fa=[P.x,P.y];diz(q,'snif','#ffcf9a',2)}if(q.jt>2.5||!q.fa)return para(q);const d=Math.hypot(q.fa[0]-q.x,q.fa[1]-q.y);if(d<8)return para(q);c.go(Math.atan2(q.fa[1]-q.y,q.fa[0]-q.x),c.v*2.2);return 1},
 vibra(q,c,dt){if(c.al&&c.dd<190&&P.som>30){if(c.dd<32)return'ataca';c.go(Math.atan2(c.dy,c.dx),c.v*(1+P.som/110));if((q.jt=(q.jt||0)-dt)<0){q.jt=.18;burst(q.x,q.y+2,'#7a6450',3,18);if(c.dd<110)shake=Math.max(shake,1.4)}return 1}if(c.dd<150&&(q.jt=(q.jt||0)-dt)<0){q.jt=2.2;burst(q.x,q.y,'#7a6450',2,10)}return para(q)},
 corrida(q,c,dt){if(!c.al||c.dd>150)return 0;if(P.som>90&&(q.jt=(q.jt||0)+dt)>.5){q.jt=0;return'ataca'}if(!(P.som>90))q.jt=0;return olhaP(q,c)},
 conta(q,c,dt){if(!c.al||c.dd>140){q.jt=0;return 0}if(P.som>40&&!(q.jc>tick)){q.jc=tick+1.7;q.jt=(q.jt||0)+1;q.jz=tick+9;txt(q.x,q.y-MOBH(q.k),['um','dois','TRÊS'][q.jt-1]||'!',q.jt>2?'#ff5a4a':'#ffe9a8',1);Au.osc('triangle',500+q.jt*160,Au.t,.25,.2,Au.sfx);if(q.jt>2){q.jt=0;return'ataca'}}if(q.jz<tick)q.jt=0;const a=tick*.7+q.hx;c.go(Math.atan2(P.y+Math.sin(a)*82-q.y,P.x+Math.cos(a)*92-q.x),c.v*1.1);return 1},
 mergulho(q,c,dt){if(q.cg>0){q.cg-=dt;c.go(q.ca,c.v*3.6);if(c.dd<17&&c.al)return'ataca';if(q.cg<=0)q.jt=rnd(1.3,2.4);return 1}if(c.al&&c.dd<175&&!c.es){q.jt=(q.jt??1.2)-dt;if(q.jt<0){q.cg=1.15;q.ca=Math.atan2(c.dy,c.dx);Au.nz(Au.t,.5,.2,'bandpass',900);return 1}if(c.dd<90)c.go(Math.atan2(-c.dy,-c.dx),c.v*1.3);else olhaP(q,c);return 1}return 0},
 estatua(q,c,dt){if(!c.al||c.dd>210||c.es)return q.k=='carvalira'?para(q):0;if(c.ol)return para(q);if(c.dd<22)return'ataca';c.go(Math.atan2(c.dy,c.dx),c.v*(q.k=='noiva'?2.1:1.4));if((q.jt=(q.jt||0)-dt)<0){q.jt=.9;Au.osc('sine',62,Au.t,.2,.2,Au.sfx,40)}return 1},
 respeito(q,c,dt){if(!c.al||c.dd>170||c.es)return 0;if(c.dd>74){c.go(Math.atan2(c.dy,c.dx),c.v*1.4);q.jt=0;return 1}olhaP(q,c);if(P.som>90)return'ataca';if(!P.mv&&c.ol){q.jt=(q.jt||0)+dt;diz(q,'...','#ffb45a',2);if(q.jt>3.4){q.jt=0;q.nojo=tick+45;q.fg=tick+5;txt(q.x,q.y-MOBH(q.k),'respeito','#ffcf6b',1);addXp(12)}}return 1},
 finge(q,c,dt){if(c.al&&c.dd<38){q.fg=tick+3;txt(q.x,q.y-24,'!','#a8f08a')}return para(q)},
 puxa(q,c,dt){const r=q.k=='baritono'?140:82,on=q.k=='baritono'?(tick*.5+q.hx)%2<1.2:1;if(c.al&&c.dd<r&&!c.lz){if(on){puxao(q.x,q.y,q.k=='baritono'?30:20,dt);diz(q,q.k=='baritono'?'OOOOH':'vem','#8fc8ff',3)}if(c.dd<30)return'ataca';return olhaP(q,c)}return q.k=='ramalude'?para(q):0},
 rege(q,c,dt){if(c.dd<240)for(const m of mobs)if(m!=q&&!m.dead&&!m.viu&&!m.ev&&BST[m.k]&&BST[m.k].r<2){const d=Math.hypot(m.x-q.x,m.y-q.y);if(d<200&&d>46&&!(m.nojo>tick)){m.hx=q.x+Math.cos(m.lvl+m.hx)*36;m.hy=q.y+Math.sin(m.lvl+m.hx)*28}}if(c.dd<48&&!D)P.d.san=Math.max(8,P.d.san-dt*3);if(Math.random()<dt*3)parts.push({x:q.x+rnd(-20,20),y:q.y-10,vx:rnd(-4,4),vy:-7,c:'#c8a8f0',l:2,g:0,z:1.3});return para(q)},
 relogio(q,c,dt){if(c.al&&c.dd<150&&!c.es){q.jt=(q.jt||0)+dt*1.15;const n=Math.floor(q.jt);if(n!=q.jb){q.jb=n;Au.osc('triangle',n%2?620:780,Au.t,.05,.16,Au.sfx);txt(q.x,q.y-MOBH(q.k),''+n,n>8?'#ff8a6b':'#ffe9a8')}if(q.jt>=12){q.jt=0;return'ataca'}return olhaP(q,c)}q.jt=Math.max(0,(q.jt||0)-dt*2);return 0},
 hesita(q,c,dt){if(c.al&&c.dd<120&&!c.es&&(q.jt=(q.jt||0)+dt)>1.4){q.jt=0;return'ataca'}if(!(c.dd<120))q.jt=0;else return olhaP(q,c);return 0},
 hipnose(q,c,dt){if(!c.al||c.dd>185||c.es){q.hp=0;return 0}olhaP(q,c);if(c.ol){q.hp=Math.min(1,(q.hp||0)+dt*.5);puxao(q.x,q.y,16+q.hp*30,dt);HIP=Math.max(HIP,q.hp);if(Math.random()<dt*4)parts.push({x:P.x+rnd(-10,10),y:P.y-26,vx:0,vy:-6,c:pick(['#ff5adf','#6affe0','#ffe95a']),l:.8,g:0,z:1.6})}else q.hp=Math.max(0,(q.hp||0)-dt*1.2);if(c.dd<30)return'ataca';return 1},
 ronda(q,c,dt){const a=tick*.5+q.hx,X=q.hx+Math.cos(a)*78,Y=q.hy+Math.sin(a)*52;c.go(Math.atan2(Y-q.y,X-q.x),c.v*1.7);if((q.jt=(q.jt||0)-dt)<0){q.jt=.45;brasas.push({x:q.x,y:q.y,t:tick+6});if(brasas.length>60)brasas.shift()}if(c.al&&c.dd<34)return'ataca';return 1}};
let HIP=0;
/* ---------- como cada um persegue depois de decidir ---------- */
const CACA={
 passo:(q,c)=>(tick*1.5)%1<.5?1.7:0,estatua:(q,c)=>c.ol?0:1.5,lenta:()=>.42,hesita:(q)=>(tick*.36+q.hx)%2<1.25?1.15:0,pisca:(q)=>q.k=='invernal'?1:((tick*1.4)%4<3?1.15:.2),
 vibra:()=>P.som>30?1.25:.12,agua:q=>perAgua(q.x,q.y,5)?1.05:-1,bote:()=>1.5,relogio:()=>1.2,teia:q=>Math.hypot(q.x-q.hx,q.y-q.hy)>120?-1:1,puxa:()=>.7};
function perAgua(x,y,r){const a=x>>4,b=y>>4;for(let j=-r;j<=r;j+=2)for(let i=-r;i<=r;i+=2)if(W.g(a+i,b+j)==0)return true;return false}
/* ---------- a nova cabeca ---------- */
{const antes=mobAI,rumo=(q,dt)=>(a,s)=>{q.vx=Math.cos(a);q.vy=Math.sin(a);const ox=q.x,oy=q.y;mv(q,q.vx*s*dt,q.vy*s*dt,'mob');if(Math.hypot(q.x-ox,q.y-oy)<s*dt*.3){q.trv=(q.trv||0)+dt;if(q.trv>.3){q.dv=(Math.random()<.5?-1:1)*rnd(.9,1.8);q.dvt=tick+rnd(.4,.9);q.trv=0}}};
 mobAI=function(q,dt){const S=BST[q.k],J=JEITO[q.k];if(!S)return;const dun=inDun(q.y>>4);
  if(q.stun>0||D||Cut.on||q.ev||dun||q.siege&&P.safe&&blood())return antes(q,dt);
  const J0=perto(q),dx=J0.x-q.x,dy=J0.y-q.y,dd=Math.hypot(dx,dy)||1,v=26+S.m[3]*18,g0=rumo(q,dt),go=(a,s)=>g0(q.dvt>tick?a+q.dv:a,s);
  // 1. luz: quem esta dentro sai correndo e esquece o que queria
  const l=clarao(q.x,q.y,6);if(l&&!(S.lua&&l[3]<2)){q.medo=(q.medo||0)+dt;q.t=.4;if(!q.lz0){q.lz0=1;grunhe(q,'sopro');if(dd<190)txt(q.x,q.y-MOBH(q.k),pick(['ssss','grrh','hhh']),'#ffcf8a')}q.cg=0;if(q.medo>.8)desiste(q,LUZ.paz);const a=Math.atan2(q.y-l[1],q.x-l[0]);q.hx+=Math.cos(a)*30*dt;q.hy+=Math.sin(a)*30*dt;grunhoTick(q,dt);return go(a,v*2.3)}q.lz0=0;q.medo=Math.max(0,(q.medo||0)-dt*.4);
  // 2. foge por um tempo (assustado, convencido ou satisfeito)
  if(q.fg>tick){grunhoTick(q,dt);return go(Math.atan2(-dy,-dx),v*1.8)}
  const sg=J0==P?protegido()||P.paz>tick:J0.s.sf,es=J0==P?!!some():!!J0.s.es;
  // 3. cacando: cansa, perde quem se esconde e para na beira da luz
  if(q.viu&&q.st=='caca'){grunhoTick(q,dt);q.fol=(q.fol||0)+dt;const F=(J?J[1]||6:8)*(blood()?1.6:1);if(sg){q.bei=(q.bei||0)+dt;if(q.bei>3.2){q.bei=0;desiste(q,LUZ.paz);q.fg=tick+4;return}return dd<96?go(Math.atan2(-dy,-dx),v):go(Math.atan2(dy,dx)+Math.PI/2*(q.hx%2>1?1:-1),v*.8)}q.bei=0;
   if(q.fol>F&&dd>40||dd>300){desiste(q,14);txt(q.x,q.y-MOBH(q.k),'...','#cbb8ff');return}
   if(P.hid||es&&dd>40)return antes(q,dt);const f=J&&CACA[J[0]]?CACA[J[0]](q,{ol:encarando(q),dd}):1;if(f<0)return desiste(q,12);if(!f){q.vx=dx/dd*.1;q.vy=dy/dd*.1;return toca(q)}go(Math.atan2(dy,dx)+Math.sin(tick*2+q.hx)*(dd>70?.28:0),(v+28+Math.min(q.lvl,14)*.8)*f*(blood()?1.12:1));return toca(q)}
  if(J&&!J[1]&&q.st){q.st='';q.alvo=null}
  // 4. investiga barulho e come isca como antes
  if(q.st=='susp'||q.st=='busca'||!(q.farto>0)&&iscas.some(i=>i.tp=='isca'&&Math.hypot(i.x-q.x,i.y-q.y)<190)){if(sg&&dd<150){q.st='';q.alvo=null;return}const a=q.al;antes(q,dt);if(q.viu&&J&&JT[J[0]]&&dd>50){q.viu=0;q.al=Math.min(a,.7);q.st='susp'}return}
  // 5. o jeito dele
  if(J&&JT[J[0]]&&!(q.nojo>tick)){const c={dx,dy,dd,go,v,es,lz:sg,al:!sg&&!(J0==P&&P.inv>0),ol:J0==P&&encarando(q)},r=JT[J[0]](q,c,dt);if(r=='ataca'){acordaM(q);return toca(q)}if(r){grunhoTick(q,dt);return c.al?toca(q):0}}
  // 6. passeia
  grunhoTick(q,dt);q.t-=dt;if(q.t<0){q.t=rnd(1.6,4.5);const an=Math.hypot(q.x-q.hx,q.y-q.hy)>90?Math.atan2(q.hy-q.y,q.hx-q.x):Math.random()*TAU,st=Math.random()<.45;q.wx=st?0:Math.cos(an);q.wy=st?0:Math.sin(an)}q.vx=q.wx||0;q.vy=q.wy||0;if(clarao(q.x+q.vx*20,q.y+q.vy*20,18)){q.wx=-q.vx;q.wy=-q.vy;q.vx=q.vy=0;return}mv(q,q.vx*v*.5*dt,q.vy*v*.5*dt,'mob');if(!sg&&!(q.nojo>tick))toca(q)}}
// ninguem encosta em quem esta na luz do fogo, nem logo depois de uma luta
{const a=startDuel;startDuel=function(m,o={}){if(o.pego&&!m.ev&&!m.boss&&!m.escu&&!inDun(P.y>>4)&&(protegido()||P.paz>tick))return;return a(m,o)}}
// nada nasce perto do fogo
{const a=spawn;spawn=function(){if(!inDun(P.y>>4)){if(P.paz>tick)return;const c=campo();if(vale(c))return;const n=mobs.length;a();for(let i=mobs.length-1;i>=n;i--)if(clarao(mobs[i].x,mobs[i].y,70))mobs.splice(i,1);return}a()}}
/* ---------- por quadro ---------- */
function vivoTick(dt){if(D){vivoTick.d=1;return}if(vivoTick.d){vivoTick.d=0;P.paz=tick+45;for(const m of mobs)if(!m.ev)desiste(m,10)}
 if(!inDun(P.y>>4)){const u=trilha[trilha.length-1];if(!u||Math.hypot(u.x-P.x,u.y-P.y)>9){trilha.push({x:P.x,y:P.y,i:(u?u.i:0)+1});if(trilha.length>90)trilha.shift()}}
 HIP=Math.max(0,HIP-dt*.8);brasas=brasas.filter(b=>b.t>tick);for(const b of brasas)if(Math.hypot(b.x-P.x,b.y-P.y)<9&&!(P.qb>tick)&&!(P.z>0)){P.qb=tick+1.4;P.d.hp=Math.max(1,P.d.hp-3);txt(P.x,P.y-32,'-3','#ff8a3d');Au.nz(Au.t,.2,.2,'highpass',1800);UI.hud()}
 // aviso de entrada no acampamento
 const c=inDun(P.y>>4)?null:campo(),on=vale(c)&&Math.hypot(c.x-P.x,c.y-P.y)<c.r-10?c.n:0;if(on!=P.cmp){if(on&&!P.cmp&&!(P.cmt>tick)){P.cmt=tick+40;UI.toast(CAMPN[on]+(on>2?': nem os grandes caçadores entram.':': a luz segura as criaturas comuns.'),'#ffcf6b')}if(!on&&P.cmp&&night()>.35&&!P.toc&&!(P.cmu>tick)){P.cmu=tick+60;UI.toast('Você saiu da luz do acampamento.','#b99af5')}P.cmp=on}}
function brasaFx(x){for(const b of brasas){const u=Math.max(0,(b.t-tick)/6);x.globalAlpha=u;x.fillStyle='#3a1208';x.beginPath();x.ellipse(b.x,b.y+2,5,2.4,0,0,TAU);x.fill();x.fillStyle='#ff7a2a';x.beginPath();x.ellipse(b.x,b.y+2,2.8+Math.sin(tick*8+b.x)*.6,1.3,0,0,TAU);x.fill()}x.globalAlpha=1}
{const a=furtivoTick;furtivoTick=function(dt,b){a(dt,b);vivoTick(dt);viajTick(dt)}}
{const a=wildFx;wildFx=function(x){brasaFx(x);a(x)}}
// a sensacao de ser puxado pelo HYPNOGOAT: espirais nas bordas da tela
{const a=overlay;overlay=function(...r){a(...r);hipFx()}}
function hipFx(){if(HIP<.05||D)return;const w=hud.width,h=hud.height;hx.save();hx.setTransform(1,0,0,1,0,0);hx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){hx.strokeStyle=['#ff2ad0','#2affd8','#ffd82a'][k];hx.globalAlpha=HIP*.13;hx.lineWidth=h*.018;hx.beginPath();for(let i=0;i<90;i++){const a=i*.28+tick*(1.6+k*.4)+k*2.1,r=h*(.28+i*.011);const X=w/2+Math.cos(a)*r*1.35,Y=h/2+Math.sin(a)*r;i?hx.lineTo(X,Y):hx.moveTo(X,Y)}hx.stroke()}hx.restore()}
