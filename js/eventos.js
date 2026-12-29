'use strict';
/* ================= EVENTOS DE TENSAO: o diretor sorteia, avisa a regra e cobra. Quem sobrevive ganha experiencia =================
   n: 1 so de noite, 0 so de dia, 2 sempre. l: nivel minimo. d: duracao. p: peso no sorteio */
let EVT=null;const EVD={t:75,ult:'',cu:0};
const EVS={
 wendigo:{n:1,l:2,d:75,p:1.3,nome:'Wendigo',c:'#ff6a6a',r:'Ele fareja sangue. Estanque a ferida (bandagem), entre no mato agachado e prenda o ar com Espaço quando ele chegar perto. Água esconde o cheiro.'},
 cego:{n:2,l:2,d:70,p:1,nome:'O Cego',c:'#e8dcc0',r:'Ele não vê nada e ouve tudo. Ande agachado (Shift) e jogue pedras longe (R) para mandá-lo embora.'},
 sopro:{n:1,l:1,d:36,p:1,nome:'O Sopro',c:'#9ad0ff',r:'O vento apaga tochas. Quando ele crescer, agache para proteger a chama.'},
 procissao:{n:1,l:3,d:46,p:1,nome:'Procissão',c:'#c9b4ff',r:'As Carpideiras estão passando. Apague a tocha (F) e não corra até a última ir embora.'},
 nevoa:{n:2,l:1,d:60,p:.9,nome:'Névoa',c:'#cfd8e6',r:'Ninguém enxerga longe. Nem você, nem eles. Ande devagar e escute.'},
 horda:{n:1,l:4,d:48,p:.8,nome:'Horda',c:'#ff8a5a',r:'Um bando inteiro vem de um lado só. Saia da frente ou se esconda no mato.'},
 imitador:{n:2,l:2,d:80,p:.9,nome:'Alguém toca ao longe',c:'#ffcf6b',r:'Pode ser um sobrevivente. Ouça o fim da frase: gente termina na nota de repouso, o Imitador erra a última.'},
 regente:{n:1,l:3,d:44,p:1,nome:'O Rei Quieto',c:'#c08aff',r:'Ande enquanto o metrônomo bate agudo. Quando o sino grave tocar, pare. Ele só avança se você se mexer na hora errada.'},
 chuva:{n:2,l:1,d:60,p:.8,nome:'Chuva Negra',c:'#8aa8c8',r:'Ela lava seu cheiro e abafa seus passos, mas a tocha queima mais rápido. Boa hora para se mover.'},
 caixa:{n:2,l:1,d:90,p:1,nome:'Caixa caída',c:'#8fe3c8',r:'Uma caixa de suprimentos toca um sino sem parar. Chegue antes do que ela está chamando. Siga a seta.'},
 eclipse:{n:0,l:3,d:50,p:.8,nome:'Eclipse',c:'#ff9a6a',r:'A noite chegou fora de hora. Acenda uma luz agora.'}};
const evAl=()=>EVT?clamp(Math.min(EVT.t/4,(EVT.d-EVT.t)/4),0,1):0;
const longe=(r,a=Math.random()*TAU)=>{for(let i=0;i<24;i++){const x=P.x+Math.cos(a+i*.5)*r,y=P.y+Math.sin(a+i*.5)*r*.8;if(!W.solid(x>>4,y>>4)&&W.g(x>>4,y>>4)&&!naCid(x>>4,y>>4,3))return[x,y]}return null};
const evMob=(k,x,y,l,o={})=>{if(W.solid(x>>4,y>>4)||!W.g(x>>4,y>>4))return null;const m={id:uid(),k,x,y,hx:x,hy:y,lvl:Math.max(1,l),t:0,vx:0,vy:0,ev:1,al:0,...o};mobs.push(m);return m};
const evLvl=()=>Math.max(1,Math.min(P.d.lvl+1,W.level(P.x>>4,P.y>>4)+2));
const podeEv=()=>running&&!EVT&&!D&&!R.on&&!UI.open&&!Cut.on&&!P.sit&&!P.safe&&!inDun(P.y>>4)&&!naCid(P.x>>4,P.y>>4,5)&&P.d.step>=3&&!blood();
function sorteia(){const n=night()>.5?1:0,L=[];for(const k in EVS){const e=EVS[k];if(k=='regente'&&(WM.data.fim||WM.data.rei)||k==EVD.ult||e.n!=2&&e.n!=n||P.d.lvl<e.l)continue;L.push([k,e.p*(k=='wendigo'&&(P.d.sang>0||P.d.hp<stats().hp*.5)?3.5:1)])}let v=Math.random()*L.reduce((s,q)=>s+q[1],0);for(const[k,w]of L)if((v-=w)<0)return k}
function evIni(k,net){const E=EVS[k];if(!E||EVT||D)return false;const e=EVT={k,t:0,d:E.d,net:net?1:0,a:net?net.a:Math.random()*TAU,real:net?net.r:Math.random()<.5};EVD.ult=k;
 if(!net){let q;if(k=='wendigo'){q=longe(270,e.a);if(q)e.m=evMob('wendigo',...q,evLvl()+1)}
  if(k=='cego'){q=longe(210,e.a);if(q)e.m=evMob('cego',...q,evLvl())}
  if(k=='imitador'||k=='caixa'){q=longe(k=='caixa'?330:250,e.a);if(q){e.x=q[0];e.y=q[1]}}
  if(k=='regente'){q=longe(240,e.a);if(q){e.x=q[0];e.y=q[1]}}
  if((k=='wendigo'||k=='cego')&&!e.m||['imitador','caixa','regente'].includes(k)&&e.x==null){EVT=null;return false}
  if(k=='procissao'){const c=Math.cos(e.a),s=Math.sin(e.a);e.m=[];for(let i=0;i<6;i++){const m=evMob('carpideira',P.x-c*(230+i*30)-s*80,P.y-s*(200+i*26)+c*80,evLvl()-1,{rx:c,ry:s});if(m)e.m.push(m)}if(e.m.length<3){e.m.forEach(m=>m.dead=true);EVT=null;return false}}
  if(k=='horda'){e.av=9}
  Net.send('ev',{k,a:+e.a.toFixed(2),r:e.real?1:0,x:Math.round(P.x),y:Math.round(P.y),ex:e.x&&Math.round(e.x),ey:e.y&&Math.round(e.y)})}
 else if(net.ex!=null){e.x=+net.ex;e.y=+net.ey}
 if(k=='regente'&&net){const q=longe(240);if(q){e.x=q[0];e.y=q[1]}}
 UI.big(E.nome);Au.fx('scare');shake=5;if(k=='wendigo')setTimeout(()=>Amb.uiva&&Au.ctx&&Amb.L&&Amb.uiva(150,.3),700);evCard();return true}
Net.on('ev',(d,p)=>{if(!running||!EVS[d.k]||EVT||D||P.safe||inDun(P.y>>4)||Math.hypot(d.x-P.x,d.y-P.y)>520)return;evIni(d.k,{a:+d.a||0,r:!!d.r,ex:d.ex,ey:d.ey})});
Net.on('evx',d=>{if(EVT&&EVT.k==d.k&&EVT.net)evFim(1)});
function evCard(){const e=$('#evt');if(!e)return;if(!EVT){e.hidden=true;return}const E=EVS[EVT.k];e.hidden=false;e.style.setProperty('--c',E.c);e.innerHTML=`<b>${E.nome}</b><span>${E.r}</span><i><u></u></i>`}
function evFim(ok,msg){const e=EVT;if(!e)return;EVT=null;EVD.t=night()>.5?rnd(80,140):rnd(130,230);const L=[].concat(e.m||[]);for(const m of L)if(m&&!m.dead&&!(D&&D.ms.includes(m))){if(e.k=='wendigo'||e.k=='cego'||e.k=='procissao'){m.dead=true;burst(m.x,m.y-16,'#5a4464',24)}else m.ev=0}evCard();if(!e.net)Net.send('evx',{k:e.k});
 if(ok){const s=P.d.stats;s.ev=(s.ev||0)+1;P.d.evs=P.d.evs||{};P.d.evs[e.k]=(P.d.evs[e.k]||0)+1;const x=14+P.d.lvl*5;addXp(x);UI.toast((msg||'Você sobreviveu a: '+EVS[e.k].nome)+'. +'+x+' de experiência','#8fe3c8');Au.fx('open');step()}}
/* ---------- por quadro ---------- */
function eventoTick(dt){if(!EVT){sinoEv(dt);if(podeEv()&&(EVD.t-=dt)<0){const pr=EVD.prox&&night()>.5&&P.d.lvl>=EVS[EVD.prox].l?EVD.prox:0,k=EVD.fix||pr||sorteia();EVD.fix=0;if(!k||!evIni(k))EVD.t=20;else if(pr)EVD.prox=0}return}
 const e=EVT,E=EVS[e.k];if(D||R.on||Cut.on)return;e.t+=dt;const u=$('#evt u');if(u)u.style.width=clamp(1-e.t/e.d,0,1)*100+'%';if(P.safe&&!['nevoa','chuva','eclipse','sopro'].includes(e.k)&&e.t>4&&!e.net)return evFim(1,'Paredes, porta e telhado seguraram: '+E.nome);if(inDun(P.y>>4)||naCid(P.x>>4,P.y>>4))return evFim(0);
 if(e.m&&!Array.isArray(e.m)&&e.m.dead)return evFim(0);
 const F=EVF[e.k];if(F&&F(e,dt)===1)return;if(EVT==e&&e.t>=e.d)evFim(e.k!='imitador'&&e.k!='caixa',e.k=='wendigo'?'O Wendigo perdeu o rastro':e.k=='horda'?'A horda passou':0)}
const EVF={
 wendigo(e,dt){const m=e.m;if(!m)return;const d=Math.hypot(m.x-P.x,m.y-P.y);/* primeiro ele so ronda, longe: da tempo de ler e se esconder */if(e.t<13){m.al=0;m.viu=0;const a=Math.atan2(m.y-P.y,m.x-P.x)+.5;m.alvo=[P.x+Math.cos(a)*235,P.y+Math.sin(a)*195];m.rastro=0;return}if((e.f=(e.f||2.5)-dt)<0){e.f=3.4;const L=[P,...Net.list()].map(p=>({p,s:p==P?(P.wet?0:P.d.sang>0?1:P.d.hp<stats().hp*.5?.6:0)*(1-psd('cheiro'))*(rainA>.4?.5:1):p.s.sg||0})).sort((a,b)=>b.s-a.s)[0];
   Au.nz(Au.t,.5,clamp(.45-d/900,.08,.4),'bandpass',520,Au.rev,3);if(L.s>.05&&Math.random()<L.s+.25){{const z=L.p==P&&some()?rnd(26,60):8,a=Math.random()*TAU;m.alvo=[L.p.x+Math.cos(a)*z,L.p.y+Math.sin(a)*z]}m.rastro=1;if(L.p==P&&!e.av){e.av=1;UI.toast('Ele sentiu o seu sangue. Esconda-se.','#ff6a6a')}}else{const a=Math.atan2(m.y-P.y,m.x-P.x)+rnd(-1.5,1.5),r=rnd(60,200);m.alvo=[P.x+Math.cos(a)*r,P.y+Math.sin(a)*r];m.rastro=0}}
  if(d<120&&!PF.caca&&(e.b=(e.b||0)-dt)<0){e.b=clamp(d/110,.35,1.1);Au.osc('sine',58,Au.t,.18,.6,Au.sfx,36)}if(d<66&&!P.fol&&some())m.al=Math.min(1.2,(m.al||0)+dt*.28);if(some()&&!(P.d.sang>0)&&!m.viu&&(e.hid=(e.hid||0)+dt)>20)return evFim(1,'O Wendigo perdeu o rastro'),1;if(d<66&&P.fol)m.al=Math.max(0,(m.al||0)-dt*.9)},
 cego(e,dt){const m=e.m;if(!m)return;const d=Math.hypot(m.x-P.x,m.y-P.y);if(e.t<7)m.al=0;if((e.f=(e.f||1)-dt)<0){e.f=clamp(d/120,.5,1.6);Au.osc('square',1700,Au.t,.02,clamp(.2-d/1800,.03,.16),Au.rev)}},
 sopro(e,dt){const g=e.t%12;if(g>5&&!e.g){e.g=1;Au.nz(Au.t,5,.5,'bandpass',520);Au.nz(Au.t+2.4,2.4,.7,'bandpass',900);UI.toast('O vento está crescendo. Proteja a chama!','#9ad0ff')}if(g>8.2&&e.g==1){e.g=2;Amb.raj=1;shake=4;if(P.toc){if(agachado())txt(P.x,P.y-40,'a chama resistiu','#8fe3a0');else apaga('O Sopro apagou a tocha')}}if(g<4)e.g=0;if(e.g)for(let i=0;i<2;i++)parts.push({x:cam.x-VW/2+rnd(0,VW),y:cam.y+rnd(-VH/2,VH/2),vx:rnd(220,360),vy:rnd(-14,14),c:'#a8c4dc',l:.5,g:0})},
 procissao(e,dt){const L=e.m||[];if(!L.length)return;let p=0;for(const m of L){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<230)p=1;if(!e.viu&&d<(P.toc?165:P.som>80?130:P.mv&&!agachado()?70:some()?0:24)){e.viu=1;UI.toast('Uma delas virou o rosto.','#ff7a6b');Au.fx('scare');for(const q of L){q.ev=0;q.al=1.2;q.viu=1;q.st='caca'}}}if((e.c=(e.c||0)-dt)<0){e.c=2.6;Au.voz('voz',50+[0,1,-2,3][Math.floor(e.t/2.6)%4],Au.t,2.6,.12,Au.rev)}},
 horda(e,dt){if(e.av>0){e.av-=dt;if((e.c=(e.c||0)-dt)<0){e.c=.5;Au.osc('sine',50,Au.t,.3,clamp(.6-e.av*.05,.1,.6),Au.sfx,34);shake=Math.max(shake,2)}if(e.av<=0&&!e.net){const c=Math.cos(e.a),s=Math.sin(e.a),n=4+Math.min(4,P.d.lvl>>2),b=W.biome(P.x>>4,P.y>>4);e.m=[];for(let i=0;i<n;i++){const w=(i-(n-1)/2)*42,m=evMob(pickMob(b,1,1),P.x-c*250-s*w+rnd(-20,20),P.y-s*220+c*w,evLvl()-1,{rx:c,ry:s});if(m)e.m.push(m)}}}},
 imitador(e,dt){if(e.x==null)return;const d=Math.hypot(e.x-P.x,e.y-P.y);if((e.c=(e.c||0)-dt)<0){e.c=6;const v=clamp(.5-d/900,.08,.42),r=57;[[0,0],[.45,3],[.9,7],[1.8,5],[2.25,3],[2.7,2],[3.6,e.real?0:1]].forEach(([t,n],i)=>Au.pluck(r+n,Au.t+t,v*(i==6?1.2:1),i==6?2.4:1.2,Au.rev))}
  if(d<40&&!e.net){Net.send('evx',{k:e.k});if(e.real){const g=pick([['bandagem',2],['tocha',3],['isca',2],['pocao',1]]);evFim(1,'Era gente');UI.dialog('Um sobrevivente','Ele para de tocar e respira. “Achei que você fosse um deles.”','Deixa '+g[1]+' × '+ITEM[g[0]].toLowerCase()+' com você e some na mata.',[['Boa sorte',()=>UI.close()]],heroPic('$v121',190,{nb:1}));give(...g)}
   else{EVT=null;EVD.t=rnd(90,150);evCard();Au.fx('scare');shake=9;const m=evMob('imitador',e.x,e.y,evLvl(),{ev:0,al:1.2,viu:1,st:'caca',stun:.7});if(!m)return 1;UI.big('O Imitador')}return 1}},
 regente(e,dt){if(e.x==null)return;const s=60/92,c=Math.floor(e.t/s),fase=Math.floor(c/6)%2,q=c%6;if(c!=e.c){e.c=c;fase?q%2==0&&Au.voz('sino',45,Au.t,1,.5,Au.sfx):Au.click(Au.t,q==0);if(q==0){e.fa=fase;UI.big(fase?'PARE':'ANDE');const b=$('#evt b');if(b)b.textContent='O Rei Quieto: '+(fase?'PARE':'ANDE')}}const g=e.t/s-Math.floor(c/6)*6;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;if(fase&&g>.9&&P.mv){const v=170;e.x+=dx/d*v*dt;e.y+=dy/d*v*dt;e.mv=1;if(!e.er){e.er=1;Au.fx('bad');shake=5}}else{e.mv=0;if(!fase)e.er=0;if(!fase&&!P.mv&&g>2.2){e.x+=dx/d*46*dt;e.y+=dy/d*46*dt;e.mv=1}}
  if(d<18&&P.inv<=0){const m={id:'reg',k:'reg',reg:true,lvl:P.d.lvl+2,x:e.x,y:e.y,name:'O Rei Quieto'};evFim(0);startDuel(m,{pego:1});return 1}},
 chuva(){},
 caixa(e,dt){if(e.x==null)return;const d=Math.hypot(e.x-P.x,e.y-P.y);if((e.c=(e.c||0)-dt)<0){e.c=1.2;Au.voz('sino',72+(Math.floor(e.t)%2)*3,Au.t,.8,clamp(.4-d/900,.04,.34),Au.sfx);if((e.n=(e.n||0)+1)%4==0&&!e.net)barulho(e.x,e.y,260,{isca:1,al:.4})}if(!e.net&&e.t>3&&!e.sp){e.sp=1;const n=1+(P.d.lvl>4?1:0);for(let i=0;i<n;i++){const m=mkMob(pickMob(W.biome(e.x>>4,e.y>>4),1,1),e.x+rnd(-110,110),e.y+rnd(-90,90),evLvl()-1);if(m)mobs.push(m)}}
  if(d<20){for(const g of[['tocha',2],[pick(['bandagem','isca','pocao']),2],[pick(['caixinha','fumaca','tonico']),1]])give(...g);P.d.coins+=10+P.d.lvl*3;burst(e.x,e.y-8,'#ffcf6b',26);Au.fx('win');evFim(1,'Você pegou os suprimentos');return 1}},
 eclipse(e,dt){}};
// conduz os monstros de evento; devolve verdadeiro quando ja andou com eles
const mandaEv=(q,dt,go,dd,dx,dy,sp)=>{const e=EVT;if(!e)return q.ev=0,false;if(e.k=='procissao'||e.k=='horda'){if(!q.rx)return false;if(e.k=='horda'){ve(q,dt,dd,dx,dy,P);if(q.viu){q.ev=0;return false}}go(Math.atan2(q.ry,q.rx)+Math.sin(tick*1.4+q.hx)*.16,e.k=='horda'?84:30);if(dd>420&&dx*q.rx+dy*q.ry<0)q.dead=true;return true}
 const viu=ve(q,dt,dd,dx,dy,P);if(q.st=='caca'&&viu){go(Math.atan2(dy,dx),e.k=='wendigo'?103:98);return true}const a=q.alvo;if(a&&Math.hypot(a[0]-q.x,a[1]-q.y)>9)go(Math.atan2(a[1]-q.y,a[0]-q.x),q.rastro?74:e.k=='cego'?(q.st=='susp'?88:34):46);else{q.vx*=.1;q.vy*=.1;if(e.k=='cego'&&(q.tt=(q.tt||0)-dt)<0){q.tt=rnd(1.5,3);q.st='';const z=Math.atan2(q.y-P.y,q.x-P.x)+rnd(-1,1),r=rnd(62,160);q.alvo=[P.x+Math.cos(z)*r,P.y+Math.sin(z)*r]}}return true};
/* ---------- desenho ---------- */
function evEnt(ent,x,t){const e=EVT;if(!e||e.x==null)return;if(e.k=='regente')ent(e.x,e.y,()=>mob(x,'regente',e.x,e.y+4,t,{h:62,r:P.x>e.x,mv:e.mv}),{r:12});
 if(e.k=='imitador')ent(e.x,e.y,()=>hero(x,e.x,e.y+4,{key:'$v121',dir:'d',t,id:'imi',vx:0,vy:0,dist:0,st:'play',inst:'a',playing:true,beat:t*1.4}),{r:9});
 if(e.k=='caixa')ent(e.x,e.y,()=>{const X=e.x,Y=e.y;pg(x,[[X-10,Y+4],[X-10,Y-10],[X+10,Y-10],[X+10,Y+4]],'#7a5230');pg(x,[[X-10,Y-10],[X-7,Y-15],[X+13,Y-15],[X+10,Y-10]],'#a8743f');x.strokeStyle='#3a2416';x.lineWidth=1;for(const a of[-4,3]){x.beginPath();x.moveTo(X+a,Y-10);x.lineTo(X+a,Y+4);x.stroke()}ov(x,X,Y-17,3,3,'#ffcf6b');x.globalCompositeOperation='lighter';x.globalAlpha=.5+.3*Math.sin(t*6);x.drawImage(A.glow('#8fe3c8'),X-24,Y-34,48,48);x.globalAlpha=1;x.globalCompositeOperation='source-over'},{r:12})}
function evTela(x,w,h,t){const e=EVT,a=evAl();if(!e||a<.01)return;if(e.k=='nevoa'){const gl=A.glow('#a8b0c4'),W0=w*1.5,H0=h*1.5;for(let i=0;i<26;i++){const r=h*(.3+.34*hash2(i,1,71)),X=((hash2(i,2,71)*W0+t*(14+hash2(i,3,71)*30)-cam.x*SC*.9)%W0+W0)%W0-w*.25,Y=((hash2(i,4,71)*H0-cam.y*SC*.9)%H0+H0)%H0-h*.25,d=Math.hypot(X-w/2,Y-h/2)/h;x.globalAlpha=a*.5*clamp(d*2.2,.12,1);x.drawImage(gl,X-r,Y-r*.7,r*2,r*1.4)}x.globalAlpha=a*.8;const g=x.createRadialGradient(w/2,h/2,h*.16,w/2,h/2,h*.7);g.addColorStop(0,'rgba(150,158,180,0)');g.addColorStop(1,'rgba(150,158,180,.86)');x.fillStyle=g;x.fillRect(0,0,w,h)}
 if(e.k=='chuva'){x.globalAlpha=a*.28;x.fillStyle='#0a1018';x.fillRect(0,0,w,h)}
 if(e.k=='wendigo'&&e.m){const d=Math.hypot(e.m.x-P.x,e.m.y-P.y),v=clamp(1-d/170,0,1);if(v>0){const g=x.createRadialGradient(w/2,h/2,h*.25,w/2,h/2,h*.78);g.addColorStop(0,'rgba(120,0,10,0)');g.addColorStop(1,'rgba(120,0,10,.8)');x.globalAlpha=v*(.6+.4*Math.sin(t*7));x.fillStyle=g;x.fillRect(0,0,w,h)}}x.globalAlpha=1}
