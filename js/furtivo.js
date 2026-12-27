'use strict';
/* ================= ESCONDER-SE: visao, barulho, cheiro, luz, pedra, isca, fumaca e a cabeca dos monstros ================= */
const MATO=[7,11,46],agachado=()=>!!(keys.ShiftLeft||keys.ShiftRight)&&!P.z;
const noMato=()=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(MATO.includes(W.o((P.x>>4)+i,(P.y>>4)+j))){if(Math.hypot(((P.x>>4)+i)*16+8-P.x,((P.y>>4)+j)*16+8-P.y)<19)return true}return false};
let iscas=[],fumos=[],pedras=[],ondas=[],SOM=0;
const psd=k=>((P.ps0&&P.ps0[k])||0);
/* ---------- barulho: todo som no mundo passa por aqui ---------- */
function barulho(x,y,r,o={}){if(!running||r<8)return;ondas.push({x,y,r,t0:tick,c:o.c||'#ffe9a8',al:o.al??.5});if(ondas.length>14)ondas.shift();for(const q of mobs){if(q.dead||q.k=='gatuno'||q.stun>0||BST[q.k]==null)continue;const d=Math.hypot(q.x-x,q.y-y),R0=r*(q.k=='cego'?2.4:q.k=='sapo'||q.k=='sapabade'?1.5:1);if(d>R0)continue;if(q.st=='caca'&&!o.isca)continue;q.st='susp';q.alvo=[x+rnd(-10,10),y+rnd(-10,10)];q.tt=o.isca?rnd(6,9):rnd(3.5,6);if(o.meu)q.al=Math.min(.9,(q.al||0)+.3*(1-d/R0))}if(!o.net&&Net.list().length)Net.send('som',{x:Math.round(x),y:Math.round(y),r:Math.round(r),i:o.isca?1:0})}
Net.on('som',(d,p)=>{if(running&&Math.hypot(d.x-P.x,d.y-P.y)<700)barulho(+d.x||0,+d.y||0,clamp(+d.r||0,0,400),{net:1,isca:d.i,al:.25})});
/* ---------- luz ---------- */
const naLuz=(x=P.x,y=P.y)=>!!P.safe||lit(x,y)||inDun(y>>4)&&P.toc;
const alcTocha=()=>112*(1+psd('luzr'));
function tocha(q){if(P.toc&&q!==1){P.toc=0;Au.fx('snow');UI.hud();return}const d=P.d;if(!(d.tcf>0)){if(!(d.inv.tocha>0))return UI.toast('Sem tochas. Crie com 1 madeira e 1 fibra (C).','#ffb45a');d.inv.tocha--;d.tcf=150*(1+psd('luz'))}P.toc=1;Au.nz(Au.t,.5,.3,'lowpass',900);burst(P.x+5,P.y-22,'#ffb45a',14,40);UI.hud()}
function apaga(msg){if(P.toc){P.toc=0;Au.nz(Au.t,.6,.4,'highpass',1400);UI.toast(msg,'#cbb8ff');UI.hud()}}
// o escuro cobra: aviso, respiracao, ataque
function escuro(dt){const n=inDun(P.y>>4)?.8:night(),fora=n>.45&&!naLuz()&&!D&&!R.on&&!Cut.on;if(!fora){P.esc=Math.max(0,(P.esc||0)-dt*2.5);return}const o=P.esc||0,L=14*(1+psd('escuro'));// quem esta bem escondido o escuro tambem nao acha; na procissao ele espera
 const k0=some()||EVT&&EVT.k=='procissao'?0:agachado()?.6:1;P.esc=o+dt*(blood()||muted()?1.7:1)*k0;const p=k=>o<L*k&&P.esc>=L*k;if(p(.35))UI.toast('Está escuro demais. Acenda uma tocha (F).','#cbb8ff');if(p(.65)){Au.fx('scare');UI.toast('Algo respira perto de você.','#ff9a8a');Amb.sopro()}if(P.esc>=L){P.esc=L*.4;const k=pick(['murmurador','rastejante','carpideira','costela'].filter(k=>BST[k])),a=Math.random()*TAU,m=mkMob(k,P.x+Math.cos(a)*74,P.y+Math.sin(a)*60,W.level(P.x>>4,P.y>>4));if(m){m.st='caca';m.al=1.1;m.viu=1;m.esc=1;mobs.push(m);Au.fx('scare');shake=6;UI.toast('O escuro mandou alguém.','#ff7a6b')}}}
/* ---------- quem consegue ver voce ---------- */
// quanto da distancia de visao voce entrega agora (0 a 1.7)
function expo(){const F=BAL.furt,n=inDun(P.y>>4)?.8:night(),lz=P.toc||n>.3&&lit(P.x,P.y);let v=lerp(F.ver,F.escuro,n);if(lz&&n>.3)v=lerp(F.ver,F.luz,n);if(agachado()){v*=F.agacha;if(P.mato)v*=F.mato}if(P.fol)v*=.35;if(fumos.some(f=>Math.hypot(f.x-P.x,f.y-P.y)<f.r))v*=.12;if(P.wet)v*=.9;if(EVT&&EVT.k=='nevoa')v*=.6;if(rainA>.4)v*=.85;return v*(1-psd('furt'))*(blood()?1.35:1)}
const some=()=>agachado()&&P.mato&&!P.mv||P.fol&&agachado(); // quieto no mato: praticamente invisivel
const cheira=()=>P.flr>tick?0:(P.d.sang>0?BAL.furt.cheiro:P.d.hp<stats().hp*.35?BAL.furt.cheiro*.45:0)*(P.wet?.15:1)*(rainA>.4?.5:1)*(1-psd('cheiro'));
// o que cada pessoa da banda entrega para os monstros: visao, som, cheiro, escondido, protegido
const sinal=p=>p==P?{x:P.x,y:P.y,xp:P.xp,som:P.som,ch:cheira(),es:some(),ok:P.inv>0||P.safe&&!blood()}:{x:p.x,y:p.y,xp:+p.s.xp||0,som:+p.s.sm||0,ch:(+p.s.sg||0)*BAL.furt.cheiro,es:!!p.s.es,ok:!!p.s.sf||!!p.s.du};
const perto=q=>{let b=P,v=-1;for(const p of[P,...Net.list()]){const s=sinal(p),d=Math.hypot(p.x-q.x,p.y-q.y);if(s.ok&&p!=P)continue;const n=(s.ok?0:Math.max(s.xp-d,s.som-d,s.ch-d,-d)+1e4)+(q.tg==(p.id||0)?40:0);if(n>v){v=n;b=p}}q.tg=b.id||0;return b};
function ve(q,dt,dd,dx,dy,p=P){const F=BAL.furt,S=BST[q.k],Z=sinal(p);if(Z.ok){q.al=Math.max(0,(q.al||0)-dt*.6);return!!q.viu&&q.al>.3}let g=0;if(q.k!='cego'){let r=Z.xp*(S.bh=='noite'?1.15:1);const n=Math.hypot(q.vx||0,q.vy||0);if(n>.1&&(q.vx*dx+q.vy*dy)/(dd*n)<-.15)r*=F.costas;if(dd<r)g+=(.3+1.2*(1-dd/r))*F.olho*(Z.es&&dd>26?.12:1)}if(Z.som>8){const R0=Z.som*(q.k=='cego'?2.6:1);if(dd<R0)g+=.55*(1-dd/R0)*(q.k=='cego'?3.2:1)}const c=Z.ch;if(c&&dd<c&&['cacador','bando'].includes(S.bh)&&!(p==P&&P.fol&&Z.es)){if(!Z.es||(q.al||0)<.6)g+=.22;if(q.st!='caca'&&!(q.tt>1)){q.st='susp';q.alvo=[p.x+rnd(-26,26),p.y+rnd(-26,26)];q.tt=4}}
 q.al=clamp((q.al||0)+(g>0?g:-F.cai*(q.st=='caca'?.55:1))*dt,0,1.25);if(q.al>=1){if(!q.viu){q.viu=1;q.st='caca';Au.fx('crit');vozB(q,.3);txt(q.x,q.y-MOBH(q.k)-4,'!','#ff5a4a',1);}}else if(q.al<.35&&q.viu){q.viu=0;if(q.st=='caca'){q.st='busca';q.tt=rnd(5,8);q.alvo=[p.x,p.y];txt(q.x,q.y-MOBH(q.k)-4,'?','#ffe9a8',1)}}return!!q.viu}
/* ---------- a cabeca do monstro ---------- */
function mobAI(q,dt){const S=BST[q.k];if(!S)return;const lu=blood(),dun=inDun(q.y>>4),n=dun?.8:night();q.t-=dt;q.cd2=(q.cd2||0)-dt;if(q.stun>0){q.stun-=dt;q.vx=q.vy=0;return}if(D||Cut.on)return;
 // corre atras do mais proximo da banda, mas so enxerga este jogador
 const J=q.ev?P:perto(q),dx=J.x-q.x,dy=J.y-q.y,dd=Math.hypot(dx,dy)||1;const sp0=26+S.m[3]*18,go=(a,s)=>{q.vx=Math.cos(a);q.vy=Math.sin(a);const ox=q.x,oy=q.y;mv(q,q.vx*s*dt,q.vy*s*dt,'mob');if(Math.hypot(q.x-ox,q.y-oy)<s*dt*.3){q.trv=(q.trv||0)+dt;if(q.trv>.35){q.desv=(Math.random()<.5?-1:1)*rnd(.8,1.7);q.dt2=rnd(.4,.9);q.trv=0}}};
 if(q.dt2>0){q.dt2-=dt;return go(Math.atan2(q.vy,q.vx)+q.desv*dt*3,sp0*1.2)}
 if(q.siege&&P.safe&&lu)return siege(q,dt,dx,dy,sp0);if(q.ev&&mandaEv(q,dt,go,dd,dx,dy,sp0))return toca(q);
 const viu=ve(q,dt,dd,dx,dy,J),vel=(sp0+30+Math.min(q.lvl,14)*.9)*(lu||q.inf?1.12:1)*lerp(1,1.14,n),lz=!lu&&!dun&&!q.ev&&lit(J.x,J.y);
 // isca de carne fisga quem ainda nao viu voce
 if(!viu&&!(q.farto>0)){const c=iscas.find(i=>i.tp=='isca'&&Math.hypot(i.x-q.x,i.y-q.y)<190);if(c){const d=Math.hypot(c.x-q.x,c.y-q.y);if(d>12)return go(Math.atan2(c.y-q.y,c.x-q.x),sp0*1.15);q.vx=q.vy=0;q.come=(q.come||0)+dt;c.t-=dt*1.4;if(Math.random()<dt*3)burst(c.x,c.y-3,'#c23a50',2,20);if(q.come>9){q.come=0;q.farto=40}return}}if(q.farto>0)q.farto-=dt;
 if(viu&&q.st=='caca'){// luz segura o monstro na beirada, ate ele perder o medo
  if(lz&&n>.35&&!q.esc){const f=LT.some(l=>l[4]==24&&Math.hypot(l[0]-J.x,l[1]-J.y)<l[2]*.8),B=f?88:66;if(dd<B+10){q.cor=(q.cor||0)+dt;if(f||q.cor<(P.toc?9:14)){if(dd<B)go(Math.atan2(-dy,-dx),sp0*.9);else go(Math.atan2(dy,dx)+Math.PI/2*(q.hx%2>1?1:-1),sp0*.75);if(q.cd2<0){q.cd2=rnd(2.5,5);vozB(q,.2)}return}}}
  go(Math.atan2(dy,dx)+Math.sin(tick*2+q.hx)*(dd>70?.3:0),vel);return toca(q)}
 if(q.st=='susp'||q.st=='busca'){const[a,b]=q.alvo||[q.x,q.y],d=Math.hypot(a-q.x,b-q.y);if(d>10&&!(q.chg>0)){go(Math.atan2(b-q.y,a-q.x),sp0*(q.st=='busca'?1.35:1.1));q.tm=(q.tm||0)+dt;if(q.tm>9){q.tm=0;q.st=''}return toca(q)}q.tm=0;q.tt-=dt;q.chg=.1;// olha em volta
  if(q.t<0){q.t=rnd(.7,1.4);const an=Math.random()*TAU;q.vx=Math.cos(an)*.12;q.vy=Math.sin(an)*.12;if(q.st=='busca')q.alvo=[q.alvo[0]+rnd(-46,46),q.alvo[1]+rnd(-40,40)]}q.chg=0;if(q.tt<0){q.st='';q.alvo=null}return toca(q)}
 // presa: um monstro come o outro
 if(['cacador','bando'].includes(S.bh)&&!(q.farto>0)){const pr=mobs.find(m=>!m.dead&&BST[m.k]&&BST[m.k].bh=='presa'&&!m.ev&&Math.hypot(m.x-q.x,m.y-q.y)<120);if(pr){go(Math.atan2(pr.y-q.y,pr.x-q.x),sp0*1.4);if(Math.hypot(pr.x-q.x,pr.y-q.y)<13){pr.dead=true;q.farto=45;burst(pr.x,pr.y-6,'#c23a50',16);barulho(pr.x,pr.y,90)}return}}
 if(!lu&&!q.ev&&lit(q.x,q.y)&&n>.3)return go(Math.atan2(-dy,-dx),sp0*.7);
 if(q.t<0){q.t=rnd(1.4,4);const an=Math.hypot(q.x-q.hx,q.y-q.hy)>90?Math.atan2(q.hy-q.y,q.hx-q.x):Math.random()*TAU,st=Math.random()<.4;q.vx=st?0:Math.cos(an);q.vy=st?0:Math.sin(an)}mv(q,q.vx*sp0*.5*dt,q.vy*sp0*.5*dt,'mob');
 const o=OBJ[W.o(q.x>>4,q.y>>4)];if(o&&o.trap&&!(q.trp>tick)){q.trp=tick+6;q.stun=6;P.d.trp=(P.d.trp||0)+1;step();q.al=0;q.viu=0;q.st='';Au.fx('hurt');burst(q.x,q.y,'#efe4c8',8);UI.toast(S.n+' caiu no estrepe','#8fe3c8')}
 toca(q)}
function toca(q){if(Math.hypot(P.x-q.x,P.y-q.y)<15&&P.inv<=0&&!D&&!R.on&&P.z<14&&!P.safe&&fd<.2&&!(some()&&!q.viu))startDuel(q,{pego:1})}
/* ---------- emboscada ---------- */
function achaAlvo(){let b=null;for(const m of mobs){if(m.dead||!BST[m.k]||m.viu&&!(m.stun>0))continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<48&&(!b||d<b.d))b={m,d}}return b?b.m:null}
/* ---------- pedra, isca, caixinha, fumaca ---------- */
const alvoR=(r)=>{const Z=SC*cam.z,dx=(mouse.x-innerWidth/2)*RQ/Z+cam.x-P.x,dy=(mouse.y-innerHeight/2)*RQ/Z+cam.y-P.y,l=Math.hypot(dx,dy)||1,k=Math.min(1,r/l);return[P.x+dx*k,P.y+dy*k]};
function jogaPedra(){if(D||R.on||P.act||P.pdt>tick)return;const d=P.d;if(!(d.inv.pedra>0))return UI.toast('Sem pedras. Quebre rochas ou pegue cascalho no chão.','#ffb45a');d.inv.pedra--;d.pdj=(d.pdj||0)+1;step();P.pdt=tick+.7;const[x,y]=alvoR(170*(1+psd('pedra')));P.dir=Math.abs(x-P.x)>Math.abs(y-P.y)?(x>P.x?'r':'l'):y>P.y?'d':'u';P.act={k:'pick',t:0,d:.35};pedras.push({a:P.x,b:P.y-14,x,y,t0:tick,d:.55});Au.fx('hop');Net.send('pdr',{a:Math.round(P.x),b:Math.round(P.y),x:Math.round(x),y:Math.round(y)});UI.hud()}
Net.on('pdr',d=>{if(running&&!D)pedras.push({a:+d.a,b:+d.b-14,x:+d.x,y:+d.y,t0:tick,d:.55,net:1})});
function solta(k){const d=P.d;if(!(d.inv[k]>0))return;d.inv[k]--;const T={isca:45,caixinha:28}[k]*(1+psd('isca')),i={id:uid(),tp:k,x:P.x+({l:-14,r:14}[P.dir]||0),y:P.y+({u:-10,d:12}[P.dir]||4),t:T};iscas.push(i);if(k=='isca'){d.isc=(d.isc||0)+1;step()}Net.send('isc',{...i,x:Math.round(i.x),y:Math.round(i.y)});P.act={k:'build',t:0,d:.4,tool:0,tier:1};Au.fx('build');UI.toast(k=='isca'?'Isca no chão. Quem sentir o cheiro vem comer.':'A caixinha toca por meio minuto. Saia de perto.','#ffe9a8');UI.hud()}
Net.on('isc',d=>{if(running&&['isca','caixinha'].includes(d.tp))iscas.push({id:d.id,tp:d.tp,x:+d.x,y:+d.y,t:clamp(+d.t||0,0,120),net:1})});
function fumo(x,y,net){fumos.push({x,y,r:62,t:7});Au.nz(Au.t,1.2,.35,'lowpass',700);for(const q of mobs)if(Math.hypot(q.x-x,q.y-y)<120){q.al=0;q.viu=0;q.st='busca';q.alvo=[x,y];q.tt=4}if(!net)Net.send('fum',{x:Math.round(x),y:Math.round(y)})}Net.on('fum',d=>running&&fumo(+d.x,+d.y,1));
/* ---------- por quadro ---------- */
function furtivoTick(dt,busy){const d=P.d;P.mato=noMato();if((P.psT=(P.psT||0)-dt)<0){P.psT=1.5;P.ps0=stats().u.ps}P.xp=expo();
 // passos
 const sp=Math.hypot(P.rvx||0,P.rvy||0);P.som=!P.mv||P.z>0?0:agachado()?0:(P.dash>.4?150:sp>60?BAL.furt.corre:BAL.furt.anda)*(1-psd('passo'))*(rainA>.4?.6:1)*(P.wet?1.25:1);if(R.on&&!D&&!naCid(P.x>>4,P.y>>4)){P.som=P.sit&&P.sit.fire?0:190;if(P.som&&(P.sn=(P.sn||0)-dt)<0){P.sn=2.5;barulho(P.x,P.y,200,{meu:1})}}
 if(P.som>30&&(P.ond=(P.ond||0)-dt)<0){P.ond=.62;ondas.push({x:P.x,y:P.y+3,r:P.som*.42,t0:tick,c:'#ffffff',al:.11})}
 // folego preso: segure Espaco agachado
 const q=agachado()&&keys.Space&&!busy&&!(P.semF>0)&&!P.mv;P.fmx=7*(1+psd('folego'));P.fle??=P.fmx;if(P.semF>0)P.semF-=dt;if(q){if(!P.fol)Au.nz(Au.t,.4,.16,'bandpass',900);P.fol=1;P.fle-=dt;if(P.fle<=0){P.fle=0;P.fol=0;P.semF=3;Au.nz(Au.t,.7,.4,'bandpass',700);barulho(P.x,P.y,90,{meu:1});UI.toast('Você soltou o ar. Alto demais.','#ff9a8a')}}else{if(P.fol)Au.nz(Au.t,.35,.12,'bandpass',600);P.fol=0;P.fle=Math.min(P.fmx,P.fle+dt*1.2)}
 // ferida aberta
 if(d.sang>0&&!D){d.sang-=dt;if(P.d.hp>stats().hp*.12)P.d.hp-=dt*.35;if((P.gt=(P.gt||0)-dt)<0){P.gt=P.mv?.7:1.6;prints.push({x:P.x+rnd(-3,3),y:P.y+4,a:0,t:14,c:'#a8182a'});parts.push({x:P.x,y:P.y-8,vx:rnd(-6,6),vy:-4,c:'#c8203a',l:.4,g:120})}if(d.sang<=0){d.sang=0;UI.toast('A ferida fechou sozinha','#8fe3c8')}if(P.sit&&P.sit.fire)d.sang-=dt*6}
 // tocha
 if(P.toc){d.tcf-=dt*(rainA>.4&&!P.under&&!P.safe?1.8:1)*(night()<.2&&!inDun(P.y>>4)?.6:1);if(P.wet&&P.deep>.8&&W.g(P.x>>4,P.y>>4)==0&&!W.shallow(P.x>>4,P.y>>4))apaga('A água apagou a tocha');if(d.tcf<12&&!P.tav){P.tav=1;UI.toast('A tocha está no fim','#ffb45a')}if(d.tcf>20)P.tav=0;if(d.tcf<=0){d.tcf=0;P.toc=0;if(d.inv.tocha>0&&(night()>.3||inDun(P.y>>4)))tocha(1);else UI.toast('A tocha acabou','#ff9a8a')}}
 escuro(dt);
 for(const i of iscas){i.t-=dt;if(i.tp=='caixinha'){if((i.n=(i.n||0)-dt)<0){i.n=.34;i.k=((i.k||0)+1)%16;const d0=Math.hypot(i.x-P.x,i.y-P.y),v=clamp(1-d0/420,0,1)*.3;if(v>.02)Au.voz('sino',74+[0,3,7,8,7,3,2,0,-1,2,5,7,5,3,2,-1][i.k],Au.t,.5,v,Au.sfx);if(i.k%6==0&&!i.net)barulho(i.x,i.y,230,{isca:1,al:.35})}}}iscas=iscas.filter(i=>i.t>0);
 for(const f of fumos)f.t-=dt;fumos=fumos.filter(f=>f.t>0);
 for(const p of pedras)if(!p.ok&&tick-p.t0>=p.d){p.ok=1;Au.fx('stone');burst(p.x,p.y,'#a89f94',8,40);if(!p.net)barulho(p.x,p.y,150,{al:.6});const m=mobs.find(m=>!m.dead&&Math.hypot(m.x-p.x,m.y-p.y)<13);if(m&&!p.net){m.stun=1.2;m.st='caca';m.al=1.1;m.viu=1;txt(m.x,m.y-MOBH(m.k),'acertou','#ff9a8a')}}pedras=pedras.filter(p=>tick-p.t0<3);ondas=ondas.filter(o=>tick-o.t0<.8);
 alvoM=D||R.on||UI.open||!agachado()?null:achaAlvo()}
let alvoM=null;
function embosca(){const m=alvoM;if(!m)return false;P.dir=m.x<P.x?'l':'r';P.d.emb=(P.d.emb||0)+1;startDuel(m,{emb:1});step();return true}
/* ---------- desenho ---------- */
function furtChao(x,t){for(const o of ondas){const u=(t-o.t0)/.8;if(u<0||u>1)continue;x.globalAlpha=(1-u)*o.al;x.strokeStyle=o.c;x.lineWidth=1.4;x.beginPath();x.ellipse(o.x,o.y,o.r*u,o.r*u*.62,0,0,TAU);x.stroke()}x.globalAlpha=1;
 for(const i of iscas){x.save();x.translate(i.x,i.y);if(i.tp=='isca'){ov(x,0,1,6,2.4,'#5a0c16');ov(x,-1,-2,5,3.4,'#a83a44');ov(x,2,-3,2.6,2,'#e07a72',0);x.strokeStyle='#e8d8c0';x.lineWidth=1.4;x.beginPath();x.moveTo(3,-3);x.lineTo(7,-6);x.stroke()}else{pg(x,[[-5,1],[-5,-6],[5,-6],[5,1]],'#7a4a2e');pg(x,[[-5,-6],[-6,-11],[4,-12],[5,-6]],'#a8703f');x.fillStyle='#ffcf6b';x.fillRect(-2,-4,4,2);x.globalCompositeOperation='lighter';x.globalAlpha=.5+.3*Math.sin(t*6);x.drawImage(A.glow('#ffcf6b'),-12,-18,24,24);x.globalAlpha=1;x.globalCompositeOperation='source-over'}x.restore()}
 for(const p of pedras){const u=(t-p.t0)/p.d;if(u>1){if(u<3){x.globalAlpha=1;ov(x,p.x,p.y,2,1.6,'#8a8494')}continue}const X=lerp(p.a,p.x,u),Y=lerp(p.b,p.y,u)-Math.sin(u*Math.PI)*34;ov(x,X,Y,2.2,2,'#a8a2b4')}}
function furtAr(x,t){for(const f of fumos){const al=clamp(f.t/2,0,1);for(let i=0;i<9;i++){const a=i*.7+t*.2,r=f.r*(.25+.6*hash2(i,3,3));x.globalAlpha=al*.55;x.drawImage(A.glow('#8a84a0'),f.x+Math.cos(a)*r-34,f.y-10+Math.sin(a)*r*.6-34,68,68)}}x.globalAlpha=1}
// chama na mao de quem carrega tocha
function chama(x,X,Y,dir,t){const s=dir=='l'?-1:1,a=X+s*6.4,b=Y-15;li(x,[[a-s*.8,b+7],[a+s*.6,b-1]],'#6a4426',1.5,1);for(const[c,h,w]of[['#d8481c',9,3.4],['#ff9a2a',6.6,2.4],['#fff0a8',3.8,1.3]]){const k=Math.sin(t*13)*1.1;x.fillStyle=c;x.beginPath();x.moveTo(a+s*.6-w,b-1);x.quadraticCurveTo(a+s*.6-w*1.2,b-h*.5,a+s*.6+k,b-h-1);x.quadraticCurveTo(a+s*.6+w*1.2,b-h*.5,a+s*.6+w,b-1);x.fill()}x.globalCompositeOperation='lighter';x.globalAlpha=.55;x.drawImage(A.glow('#ff9a3a'),a-20,b-24,40,40);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
/* medidor: olho, som, cheiro e folego. Fica acima da barra rapida */
function furtHud(h,w,H,t){if(D||UI.open||Cut.on)return;const X=w/2,Y=H-104;let a=0,c=0;for(const m of mobs)if(!m.dead&&BST[m.k]){a=Math.max(a,m.al||0);if(m.st=='caca'&&m.viu)c++}const esc=some()||fumos.some(f=>Math.hypot(f.x-P.x,f.y-P.y)<f.r),st=c?['CAÇADO','#ff4a3a']:a>.5?['QUASE VISTO','#ffb45a']:a>.12?['ALGUÉM OUVIU','#ffe9a8']:esc?['ESCONDIDO','#8fe3a0']:agachado()?['EM SILÊNCIO','#a8c8d8']:null,al=st?1:.35;h.save();h.globalAlpha=al;const o=c?1:clamp(a,0,1),op=esc?2.4:9;h.lineWidth=3;h.strokeStyle='#130b16';h.fillStyle=st?st[1]:'#cbb8ff';h.beginPath();h.moveTo(X-20,Y);h.quadraticCurveTo(X,Y-op*1.7,X+20,Y);h.quadraticCurveTo(X,Y+op*1.7,X-20,Y);h.stroke();h.fill();if(!esc){h.fillStyle='#130b16';h.beginPath();h.arc(X,Y,5.4+(c?Math.sin(t*12):0),0,TAU);h.fill()}h.textAlign='center';h.font='17px "Jersey 15",monospace';if(st){h.lineWidth=4;h.strokeStyle='#130b16';h.strokeText(st[0],X,Y+22);h.fillStyle=st[1];h.fillText(st[0],X,Y+22)}
 const s=clamp(P.som/150,0,1);for(let i=0;i<4;i++){h.globalAlpha=al*(s>i/4+.02?.95:.18);h.strokeStyle='#ffe9a8';h.lineWidth=2.4;for(const q of[-1,1]){h.beginPath();h.arc(X+q*18,Y,9+i*5,q>0?-.6:Math.PI-.6,q>0?.6:Math.PI+.6);h.stroke()}}
 if(P.fle<P.fmx-.05){h.globalAlpha=1;h.fillStyle='#130b16';h.fillRect(X-42,Y+30,84,7);h.fillStyle=P.semF>0?'#ff6a5a':'#8fd8ff';h.fillRect(X-41,Y+31,82*P.fle/P.fmx,5)}if(P.d.sang>0){h.globalAlpha=.7+.3*Math.sin(t*5);h.fillStyle='#ff5a6a';h.strokeStyle='#130b16';h.lineWidth=4;const v='sangrando · bandagem ('+(P.d.inv.bandagem||0)+')';h.strokeText(v,X,Y-24);h.fillText(v,X,Y-24)}h.restore()}
