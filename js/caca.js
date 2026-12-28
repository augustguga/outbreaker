'use strict';
/* ================= A CACADA: quatro sentidos, quem ignora a luz, e a sensacao de ser presa =================
   Regra unica do jogo: cada caçador acha voce por UM sentido, e cada sentido tem um jeito de enganar. */
const SENTIDO={
 ouve:{n:'Audição',c:'#ffe9a8',v:'Ouviu você',s:'Pare, ande agachado, ou jogue uma pedra longe (R).',d:'Acha você pelo barulho: correr, quebrar coisas, tocar.'},
 faro:{n:'Faro',c:'#ff8a7a',v:'Sentiu seu cheiro',s:'Feche a ferida com bandagem, ou entre na água.',d:'Acha você pelo sangue e pela ferida.'},
 mente:{n:'Mente',c:'#d0a0ff',v:'Achou sua cabeça cansada',s:'Suba a lucidez: luz, tônico, ou uma música na fogueira.',d:'Acha você quando a lucidez está baixa.'},
 ve:{n:'Visão',c:'#a8d8ff',v:'Viu você',s:'Quebre a linha de visão e se esconda: moita, toco, água.',d:'Acha você se passar na frente dele, ou de tocha na mão.'}};
const SENTE={};
'murmurador carpideira oco costela lebre chapeu sapo golem verme fada lebrumbo sapabade cego gorge ramalude tripa espinhaco imitador bocaral cogumestre'.split(' ').forEach(k=>SENTE[k]='ouve');
'rastejante lira lobo devorador fagulim fagorro fagnarok marulho afogado enxame wendigo flayling bagre carpa lanternjaw aranha gotuba'.split(' ').forEach(k=>SENTE[k]='faro');
'medusa lumiaria lume tempestusa cronocoruja baritono velador hypnogoat vela shellwidow insone noiva semvoz'.split(' ').forEach(k=>SENTE[k]='mente');
const sentDe=k=>SENTIDO[SENTE[k]]?SENTE[k]:'ve';
if(typeof module!='undefined')module.exports={SENTIDO,SENTE,sentDe};
if(typeof document!='undefined'&&typeof furtivoTick=='function'){
if(PF.caca==null)PF.caca=typeof matchMedia=='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?1:2;
/* ---------- quem nao respeita luz comum ----------
   Criaturas comuns fogem de tocha, lampiao e fogueira. Epicas em plena caçada so param num Refúgio, numa casa ou na cidade. */
const epica=q=>!!(BST[q.k]&&BST[q.k].r>=2);
const refugio=()=>{if(!inDun(P.y>>4)&&LT.some(l=>l[4]==71&&Math.hypot(l[0]-P.x,l[1]-P.y)<86))return true;const c=inDun(P.y>>4)?null:campo();return!!(vale(c)&&c.n>=3&&Math.hypot(c.x-P.x,c.y-P.y)<c.r-10)};
const seguraDe=q=>q.ev||epica(q)&&q.viu?(P.safe&&!blood()||refugio()):protegido();
{const mA=mobAI;mobAI=function(q,dt){
  // epica que ja esta caçando atravessa a luz comum. So a perseguição muda: antes disso ela evita o fogo como as outras
  if(!q.ev&&q.viu&&q.st=='caca'&&epica(q)&&!inDun(q.y>>4)&&!(q.stun>0)&&!D&&!Cut.on&&!refugio()&&!P.safe&&(protegido()||clarao(q.x,q.y,6))){
   const dx=P.x-q.x,dy=P.y-q.y,dd=Math.hypot(dx,dy)||1,v=26+BST[q.k].m[3]*18;q.fol=(q.fol||0)+dt;grunhoTick(q,dt);if(!q.ig){q.ig=1;UI.toast(BST[q.k].n+' não tem medo desta luz. Só refúgio completo, torre ou casa seguram.','#ff9a8a')}
   if(P.hid||P.sub||q.fol>(JEITO[q.k]?JEITO[q.k][1]||6:8)&&dd>40||dd>300){q.ig=0;return desiste(q,14)}
   const a=Math.atan2(dy,dx);q.vx=Math.cos(a);q.vy=Math.sin(a);mv(q,q.vx*(v+30)*dt,q.vy*(v+30)*dt,'mob');return toca(q)}
  q.ig=0;return mA(q,dt)};
 const sA=startDuel;startDuel=function(m,o={}){if(o.pego&&!o.agua&&(P.sub||P.nado))return;if(o.pego&&m&&m.k=='velador'&&P.d.san>=50)return;if(o.pego&&m&&m.ev&&refugio())return;
  if(o.pego&&m&&!m.ev&&!m.boss&&epica(m)&&m.viu&&!(P.paz>tick)&&!P.safe&&!refugio()&&protegido()&&!inDun(P.y>>4)){m.escu=1;const r=sA(m,o);m.escu=0;return r}return sA(m,o)}}
/* ---------- o sentido em ação: quem percebe vem investigar; ver de perto ainda depende do jeito de cada um ---------- */
let SEN={t:0,fr:0};
function sentidos(dt){if((SEN.t-=dt)>0)return;SEN.t=.6;if(D||R.on&&!P.som||Cut.on||P.safe||P.sub||P.paz>tick||inDun(P.y>>4)||naCid(P.x>>4,P.y>>4,3)||vale(campo()))return;
 let n=0;for(const q of mobs)if(q.pq&&(q.st=='susp'||q.viu))n++;if(n>1)return;const ch=cheira(),san=P.d.san;
 for(const q of mobs){if(q.dead||q.ev||q.viu||q.stun>0||q.st=='susp'||q.nojo>tick||q.fg>tick||!BST[q.k])continue;q.pq=0;const J=JEITO[q.k];if(!J||!J[1])continue;const s=sentDe(q.k),d=Math.hypot(q.x-P.x,q.y-P.y);if(d<44)continue;let e=0;
  if(s=='ouve'&&P.som>70&&d<P.som*1.6)e=26;else if(s=='faro'&&ch>0&&d<ch*1.1)e=16;else if(s=='mente'&&san<50&&d<(56-san)*6)e=34;if(!e||Math.random()>.3)continue;
  q.pq=s;q.st='susp';q.alvo=[P.x+rnd(-e,e),P.y+rnd(-e,e)];q.tt=rnd(3.5,5.5);txt(q.x,q.y-MOBH(q.k)-4,'?',SENTIDO[s].c,1);grunhe(q,'duvida');if(++n>1)return}}
/* ---------- estar sendo caçado ----------
   n: 0 nada, 1 alguém segue sua pista, 2 caçado. f: 0 a 1, força na tela; sobe rápido e desce devagar */
const CAC={n:0,f:0,k:'',s:'ve',d:999,b:0,t:0,u:-99};
function quemCaca(){let b=null;const poe=(k,s,d,n)=>{if(!b||n>b.n||n==b.n&&d<b.d)b={k,s,d,n}};for(const q of mobs){if(q.dead||!BST[q.k])continue;const d=Math.hypot(q.x-P.x,q.y-P.y);if(d>420)continue;if(q.viu&&q.st=='caca')poe(q.k,q.ev||q.pq?sentDe(q.k):P.som>90&&sentDe(q.k)=='ouve'?'ouve':'ve',d,2);else if(q.ev&&q.rastro&&EVT)poe(q.k,sentDe(q.k),d,2);else if(q.pq&&q.st=='susp'&&d<240)poe(q.k,q.pq,d,1)}
 if(EVT&&EVT.k=='regente'&&EVT.x!=null&&EVT.mv)poe('regente','ve',Math.hypot(EVT.x-P.x,EVT.y-P.y),2);return b}
const elP=document.createElement('div');elP.id='presa';elP.hidden=true;$('#vig').after(elP);
function cacaTick(dt){sentidos(dt);const c=D||R.on||Cut.on?null:quemCaca();if(c){if(c.n==2&&CAC.n<2&&tick-CAC.u>12&&!c.vis){CAC.u=tick;const S=SENTIDO[c.s];UI.toast('Você está sendo caçado. '+S.s,S.c)}CAC.n=c.n;CAC.k=c.k;CAC.s=c.s;CAC.d=c.d}else CAC.n=0;
 const alvo=CAC.n==2?clamp(1.15-CAC.d/330,.32,1):0;CAC.f=D||Cut.on?0:alvo>CAC.f?Math.min(alvo,CAC.f+dt*1.6):Math.max(alvo,CAC.f-dt*.16);
 // o coração: quanto mais perto, mais rápido. Cala quando você toca, para não entrar no microfone
 if(CAC.f>.12&&PF.caca&&!R.on&&!D&&Au.ctx){if((CAC.b-=dt)<0){CAC.b=lerp(.86,.4,CAC.f);const v=(.2+CAC.f*.5)*(PF.caca>1?1:.55);Au.osc('sine',66,Au.t,.13,v,Au.sfx,40);Au.osc('sine',56,Au.t+CAC.b*.3,.15,v*.66,Au.sfx,36);CAC.p=1}}
 CAC.p=Math.max(0,(CAC.p||0)-dt*2.6);
 // a tela: uma camada de CSS, sem custo no desenho do jogo
 const o=PF.caca?Math.round(CAC.f*(PF.caca>1?.72+.28*CAC.p:.5)*50)/50:0;if(o!=CAC.o){CAC.o=o;elP.hidden=!o;elP.style.opacity=o}
 // o mundo fica longe, como debaixo d’água
 if(Amb.abafa){const f=P.sub?420:PF.caca&&CAC.f>.3?lerp(5200,900,CAC.f):20000;if(Math.abs(f-(Amb.abF||0))>40){Amb.abF=f;Amb.abafa.frequency.setTargetAtTime(f,Au.t,.35)}}}
{const l=Amb.liga;Amb.liga=function(){l.call(this);const c=Au.ctx,b=this.abafa=c.createBiquadFilter();b.type='lowpass';b.frequency.value=20000;this.out.disconnect();this.out.connect(b);b.connect(Au.lug)};
 // caçado, o coração de quase visto e o do Wendigo cedem a vez a um só
 const av=avisa;avisa=function(dt){if(CAC.f>.12){QV=lerp(QV,0,Math.min(1,dt*5));qvM=null;return}av(dt)};
 const fT=furtivoTick;furtivoTick=function(dt,b){fT(dt,b);cacaTick(dt)}}
/* ---------- a condição, com nome, motivo e saída ---------- */
ESTD.garra='...........|.#...#...#.|.#...#...#.|.##..##..##|.##..##..##|..#...#...#|..##..##..#|...#...#...|...#...##..|....#...#..|...........';
{const e=estados;estados=function(){const L=e(),S=SENTIDO[CAC.s]||SENTIDO.ve,n=CAC.n?CAC.n:CAC.f>.4&&PF.caca?2:0;if(n==2)L.unshift({k:'caca',i:'garra',c:'#ff3a4a',bad:1,n:'Sendo caçado',d:S.v+'. '+(CAC.k=='regente'?'O Rei Quieto':(BST[CAC.k]||{n:'Alguma coisa'}).n)+' vem atrás de você.',r:S.s+(BST[CAC.k]&&(BST[CAC.k].r>=2)?' Tocha e fogueira simples não seguram: só refúgio completo, torre de luz, casa fechada ou cidade.':' Ou corra para uma luz.'),f:clamp(1.2-CAC.d/330,.1,1)});else if(n==1)L.unshift({k:'pista',i:'olho',c:'#ffb45a',bad:1,n:'Alguém segue sua pista',d:S.v+'. Ainda não sabe onde você está.',r:S.s,f:clamp(1.2-CAC.d/240,.1,1)});
  if(P.fol0>tick)L.push({k:'manto',i:'folh',c:'#8fd06a',n:'Manto de folhas',d:'Parado, você some. Andando, só veem de perto. O cheiro também fica fraco.',r:'Correr arranca as folhas.',s:P.fol0-tick,f:clamp((P.fol0-tick)/150,0,1)});return L}}
/* ---------- O Velador: acha cabeças cansadas ---------- */
EVS.velador={n:2,l:3,d:70,p:.8,nome:'O Velador',c:'#d0a0ff',r:'Ele não vê e não ouve: procura cabeças cansadas. Deixe a lucidez acima de 50 com luz, tônico ou música, e ele passa reto.'};
EVF.velador=function(e,dt){const m=e.m;if(!m)return;const d=Math.hypot(m.x-P.x,m.y-P.y),s=P.d.san;if(e.t<9){m.al=0;m.viu=0;const a=Math.atan2(m.y-P.y,m.x-P.x)+.4;m.alvo=[P.x+Math.cos(a)*215,P.y+Math.sin(a)*180];m.rastro=0;return}
 // desvia de Osric. Sempre. Quem repara, repara
 const o=npcs.find(n=>n.k=='maestro');if(o&&Math.hypot(o.x-m.x,o.y-m.y)<170){const a=Math.atan2(m.y-o.y,m.x-o.x);m.alvo=[m.x+Math.cos(a)*120,m.y+Math.sin(a)*120];m.rastro=0;m.viu=0;m.al=0;if(!P.d.vdO){P.d.vdO=1;UI.toast('O Velador parou e deu a volta. Ele não chega perto de Osric.','#d0a0ff')}return}
 if((e.f=(e.f??1)-dt)<0){e.f=4.2;ondas.push({x:m.x,y:m.y-20,r:300,t0:tick,c:'#d0a0ff',al:.55});Au.voz('voz',s<50?50:45,Au.t,1.6,clamp(.34-d/1200,.06,.3),Au.rev);if(s<50){const z=clamp((s-10)*1.6,6,60);m.alvo=[P.x+rnd(-z,z),P.y+rnd(-z,z)];m.rastro=1;m.calma=0;if(!e.av){e.av=1;UI.toast('Ele achou a sua cabeça. Suba a lucidez.','#d0a0ff')}}else{const a=Math.random()*TAU,r=rnd(110,240);m.alvo=[P.x+Math.cos(a)*r,P.y+Math.sin(a)*r];m.rastro=0}}
 if(d<110&&s>18&&!P.safe&&!lit(P.x,P.y))P.d.san-=dt*2.2;m.al=d<30&&s<50?Math.min(1.2,(m.al||0)+dt*2):0;m.viu=d<34&&s<50?1:0;if(m.viu)m.st='caca';else if(m.st=='caca')m.st='';
 if(s>=50&&(e.ok=(e.ok||0)+dt)>16)return evFim(1,'O Velador foi procurar outra cabeça'),1;if(d<17&&s<50){startDuel(m,{pego:1});return 1}};
{const eI=evIni;evIni=function(k,net){const r=eI(k,net);if(r&&k=='velador'&&!net){const e=EVT,q=longe(250,e.a);if(q)e.m=evMob('velador',...q,evLvl());if(!e.m){EVT=null;evCard();return false}}return r};
 const eF=evFim;evFim=function(ok,msg){const e=EVT;eF(ok,msg);if(e&&e.k=='velador'&&e.m&&!(D&&D.ms.includes(e.m)))e.m.dead=true;if(e&&ok&&e.k=='regente'&&!e.net)setTimeout(()=>running&&!D&&UI.toast(pick(AVISOR),'#c08aff'),1800)};
 // cabeça cansada chama o Velador; ferida já chamava o Wendigo
 const so=sorteia;sorteia=function(){return EVD.ult!='velador'&&P.d.lvl>=3&&P.d.san<45&&Math.random()<.45?'velador':so()}}
// o Rei Quieto não vem matar: vem avisar. Cada visita deixa uma frase
const AVISOR=['O Rei Quieto, longe: “Volte. Aquele portão tranca pelo lado certo.”','O Rei Quieto, longe: “Pergunte a ele por que não toca.”','O Rei Quieto, longe: “Eu também tive um guia.”','O Rei Quieto, longe: “Você já o viu dormir?”','O Rei Quieto, longe: “Cinco relíquias. Cinco nomes. Leia os nomes.”'];
// refúgio e casa seguram os caçadores de evento
{const et=eventoTick;eventoTick=function(dt){et(dt);const e=EVT;if(!e||D)return;if(refugio()&&['wendigo','cego','velador'].includes(e.k)&&e.t>6){e.rf=(e.rf||0)+dt;if(e.m&&!e.m.dead){e.m.viu=0;e.m.al=0;e.m.st='';const a=Math.atan2(e.m.y-P.y,e.m.x-P.x);e.m.alvo=[P.x+Math.cos(a)*210,P.y+Math.sin(a)*180]}if(e.rf>7)evFim(1,'O refúgio segurou '+(e.k=='wendigo'?'o Wendigo':e.k=='cego'?'o Cego':'o Velador'))}else if(e.rf)e.rf=0}}
/* ---------- caderno: por qual sentido cada um acha voce ---------- */
{const p=UI.p_best;UI.p_best=function(e){p.call(this,e);if(this.lo)return;const ks=Object.keys(BST).filter(k=>P.d.best[k]),k=this.bk&&P.d.best[this.bk]?this.bk:ks[0],b=e.querySelector('.det .stats');if(!k||!b)return;const S=SENTIDO[sentDe(k)],d=document.createElement('div');d.className='sent';d.style.setProperty('--c',S.c);d.innerHTML=`<h4>Acha você por: ${S.n}</h4><p>${S.d}</p><p class="teal">${S.s}</p>${BST[k].r>=2&&!BST[k].ag?'<p class="dim">Caçando, não respeita tocha nem fogueira simples.</p>':''}`;b.before(d)}}
/* ---------- ajuste: quanto da caçada aparece ---------- */
{const pc=UI.p_cfg;UI.p_cfg=function(e){pc.call(UI,e);const s=[...e.querySelectorAll('.cfg section:last-child h4')].find(h=>h.textContent=='Sustos');if(!s)return;const b=document.createElement('div');b.innerHTML='<h4>Sensação de caçada</h4><div class="row">'+['Desligada','Suave','Completa'].map((n,i)=>`<button class="sm ${PF.caca==i?'on':''}" data-a="cac|${i}">${n}</button>`).join('')+'</div><small class="dim">'+['O aviso fica só nas condições.','Coração baixo e bordas leves, sem pulsar.','Coração, bordas que pulsam e o mundo abafado.'][PF.caca]+'</small>';s.parentNode.before(b)};UI.act.cac=k=>{PF.caca=clamp(+k|0,0,2);prefs();UI.re2()}}
window.Caca={CAC,refugio,quemCaca,elP,AVISOR};
}
