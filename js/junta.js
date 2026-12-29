'use strict';
/* ================= JUNTA: um lugar para cada coisa =================
   Converte saves e mundos antigos sem perder nada, e cuida do mural de trabalhos. */
const JUNTA={o69:'o52',o70:'o27',g7:'madeira',g11:'pedra',r1:'madeira',r2:'pedra',o20:'madeira',o21:'pedra',o22:'madeira',o62:'barra_ferro',o36:'madeira',o25:'o191',o64:'madeira',o65:'madeira',o37:'fibra',o39:'tecido',o66:'madeira',o38:'barra_cobre',o58:'madeira',o55:'o54',o56:'o54',o26:'madeira',o50:'o27',o51:'o27',o53:'madeira',o28:'cristal',o68:'madeira',o71:'barra_ferro',essF:'ess',essG:'ess',essR:'ess',essS:'ess',essL:'ess',essN:'ess'},JOBJ={69:52,70:50};
// quantos materiais cada peca antiga devolve
const JUNTAN={o20:2,o21:2,o22:5,o62:4,o64:6,o65:8,o37:3,o39:3,o66:7,o38:8,o58:4,o26:10,o53:12,o28:6,o68:2,o71:4};
function juntaInv(o){if(!o||typeof o!='object')return o;for(const k in JUNTA)if(o[k]!=null){const n=+o[k]||0;if(n>0)o[JUNTA[k]]=(o[JUNTA[k]]||0)+n*(JUNTAN[k]||1);delete o[k]}return o}
function juntaMundo(E){for(const k in E||{}){const e=E[k];if(!e||typeof e!='object')continue;if(k[1]==':'){if(e.items)juntaInv(e.items)}else for(const i in e)if(e[i]&&JOBJ[e[i][1]])e[i][1]=JOBJ[e[i][1]]}return E}
function juntaSave(d){juntaInv(d.inv);if(d.grave)juntaInv(d.grave.l);if(d.known){for(const k in JUNTA)if(d.known[k]){d.known[JUNTA[k]]=1;delete d.known[k]}}
 for(const k in JOBJ)if(d.built&&d.built[k]){d.built[JOBJ[k]]=(d.built[JOBJ[k]]||0)+d.built[k];delete d.built[k]}
 if(d.bar){const v={};d.bar=d.bar.map(k=>{k=JUNTA[k]||k;if(k&&(v[k]||!isPlace(k)&&!isUse(k)))return null;if(k)v[k]=1;return k})}
 if(d.tools&&d.tools.martelo){d.tools.faca=Math.max(d.tools.faca||0,d.tools.martelo);delete d.tools.martelo}if(!(d.v>=9)){delete d.ped;d.v=9}}
/* ---------- mural: tres trabalhos por dia, nos acampamentos de sobreviventes ---------- */
const FEITO={boss:'derrote o chefe de uma cripta nova',vein:'toque $ cristais ressonantes',perfect:'acerte $ notas perfeitas'};
function muralDe(dia,sem,d,quem=[]){const r=RNG(dia*131+(sem%9973)*7+3),L=d.lvl,k=r.pick(['baga','cogumelo','couro','corda','resina','osso','ferro','cobre','tecido']),n=k=='tecido'||k=='corda'?2:r.int(3,6),m=r.pick(Object.keys(BST).filter(k=>BST[k].r==0&&!BST[k].lua&&!BST[k].ev&&BST[k].b.some(b=>b<5))),nk=r.int(2,4),f=r.pick(d.stats&&d.stats.boss>=6?['vein','perfect']:['boss','vein','perfect']),nf={boss:1,vein:r.int(2,4),perfect:r.int(50,110)}[f];
 return[{k:'item',m:k,n,r:18+Math.round((VAL[k]||2)*n*2.2)+L*2,q:quem.length?r.pick(quem):''},r()<.5?{k:'kill',n:nk+1,r:26+L*9,p:0}:{k:'kill',m,n:nk,r:32+L*11,p:0},{k:f,n:nf,r:(f=='boss'?60:38)+L*12,p:0,e:2}]}
const trabTx=c=>c.k=='item'?`Traga ${c.n} × ${ITEM[c.m].toLowerCase()}`:c.k=='kill'?`Vença ${c.n} × ${c.m?(BST[c.m]||{n:'criatura'}).n:'qualquer monstro'}`:(t=>t[0].toUpperCase()+t.slice(1))(FEITO[c.k].replace('$',c.n));
const trabP=c=>c.k=='item'?Math.min(c.n,P.d.inv[c.m]||0):Math.min(c.n,c.p||0);
function pagaTrab(c){const d=P.d;c.f=1;d.coins+=c.r;d.done=(d.done||0)+1;addXp(30+d.lvl*12);if(c.e)give('ess',c.e);if(d.done%3==0)loot(makeGear(['inst','manto','amuleto'][d.done%9/3|0],d.lvl+1,Math.random,d.inst,2));Au.fx('win');UI.toast('Trabalho feito: +'+c.r+' moedas','#ffcf6b');save()}
const trabs=()=>{const d=P.d,m=d.mur;return m&&m.w==WM.id&&m.d==WM.data.day?m.j:[]};
function prog(k,m,n=1){const d=P.d;let u=0;const c=d.con;if(c&&c.k==k&&(!c.m||c.m==m)){c.p+=n;u=1;if(c.p>=c.n){d.con=null;c.e=2;pagaTrab(c)}}for(const c of trabs())if(!c.f&&c.k==k&&(!c.m||c.m==m)){c.p=(c.p||0)+n;u=1;if(c.p>=c.n)pagaTrab(c)}if(u)UI.hud()}
function murTxt(){const c=P.d.con,L=trabs(),a=L.find(c=>!c.f);if(c)return trabTx(c)+` (${trabP(c)}/${c.n})`;if(a)return trabTx(a)+` (${trabP(a)}/${a.n})`+(a.k=='item'&&trabP(a)>=a.n?'. Entregue no mural':'');return L.length?'Tudo feito no mural. Volte amanhã':'Procure um acampamento de sobreviventes: há trabalho no mural'}
Object.assign(OBJ,{170:{s:1,cid:1,n:'Mural de trabalhos'}});VERBV[170]='Ler o mural';
{const uC=usaCid;usaCid=function(x,y,o){if(o!=170)return uC(x,y,o);const d=P.d;if(!trabs().length)d.mur={w:WM.id,d:WM.data.day,j:muralDe(WM.data.day,WM.seed,d)};UI.show('mural');UI.hud()};
 const cD=cidDraw;cidDraw=function(x,o,i,j,t){if(o!=170)return cD(x,o,i,j,t);const X=i*16+8,Y=j*16+14;ov(x,X,Y,19,4,'rgba(12,6,20,.35)',0);
  for(const q of[-15,15])pg(x,[[X+q-1.8,Y],[X+q-1.8,Y-34],[X+q+1.8,Y-34],[X+q+1.8,Y]],'#6a4630');pg(x,[[X-18,Y-9],[X-18,Y-30],[X+18,Y-30],[X+18,Y-9]],'#a5743e');x.strokeStyle='#6a4630';x.lineWidth=.6;for(const y of[16,23]){x.beginPath();x.moveTo(X-17,Y-y);x.lineTo(X+17,Y-y);x.stroke()}
  pg(x,[[X-21,Y-30],[X,Y-40],[X+21,Y-30],[X+18,Y-28],[X,Y-36],[X-18,Y-28]],'#7a3a44');const L=trabs();for(let k=0;k<3;k++){const a=X-12+k*12,f=L[k]&&L[k].f;x.save();x.translate(a,Y-20+(k%2)*2);x.rotate([-.08,.05,-.03][k]);x.globalAlpha*=f?.35:1;x.fillStyle='#f0e2c0';x.fillRect(-4.4,-6,8.8,11);x.fillStyle='#8a6a4a';for(let z=0;z<3;z++)x.fillRect(-3,-2.6+z*2.4,z==2?3.6:6,.8);x.fillStyle='#c8283e';x.beginPath();x.arc(0,-5,1.1,0,TAU);x.fill();x.restore()}}}
Object.assign(UI,{p_mural(e){const D=P.d,L=trabs(),cx=(c,i)=>{const p=trabP(c),q=0,pr=c.k=='item'&&!c.f;return`<div class="box row" ${c.f?'style="opacity:.55"':''}><div class="sp"><h3>${esc(trabTx(c))}</h3><div class="dim">${q?'Pedido de '+esc(q.pn)+'. ':''}${c.f?'Feito.':`Paga ${c.r} moedas${c.e?' e '+c.e+' essências':''}.`}</div><div class="meter"><i style="width:${c.f?100:p/c.n*100}%"></i></div></div><span class="amb">${c.f?'✓':p+'/'+c.n}</span>${pr?`<button class="pri" data-a="murE|${i}" ${p>=c.n?'':'disabled'}>Entregar</button>`:''}</div>`};
 this.frame(e,'Mural de trabalhos',`<p>Três trabalhos por dia. O que é caça ou façanha conta sozinho e paga na hora; o que é entrega se faz aqui.</p><div class="list" style="max-height:none">${L.map(cx).join('')}${D.con?'<h4>Contrato antigo</h4>'+cx(D.con,-1):''}</div>`,`<span class="dim">${D.done||0} trabalho${D.done==1?'':'s'} feito${D.done==1?'':'s'}</span>`)}});
UI.act.murE=i=>{const c=trabs()[+i];if(!c||c.f||c.k!='item'||(P.d.inv[c.m]||0)<c.n)return;P.d.inv[c.m]-=c.n;pagaTrab(c);UI.hud();UI.re()};
const naVila=()=>false,pertoVila=()=>false;
/* ---------- sino: avisa do ladrao e do evento. Com Oda na vila, avisa antes e diz o nome ---------- */
function tocaSino(x,y,n=2){const p=clamp(1.1-Math.hypot(x-P.x,y-P.y)/1100,.25,1);for(let i=0;i<n;i++)setTimeout(()=>running&&Au.ctx&&Au.voz('sino',50,Au.t,2,.5*p,Au.sfx),i*700)}
let sinoC={t:0,p:null};
function sinoPerto(){if(sinoC.t>tick&&sinoC.t<tick+6)return sinoC.p;sinoC={t:tick+3,p:null};let b=1e9;for(let j=-26;j<=26;j++)for(let i=-26;i<=26;i++){const x=(P.x>>4)+i,y=(P.y>>4)+j;if(W.o(x,y)==38){const q=i*i+j*j;if(q<b){b=q;sinoC.p=[x*16+8,y*16+8]}}}return sinoC.p}
function sinoEv(dt){if(!podeEv()||EVD.fix||EVD.t>26||EVD.t<=0)return;const od=pertoVila('sineira',900);if(EVD.t>(od?25:10))return;const s=od?[P.x,P.y-60]:sinoPerto();if(!s)return;const pr=EVD.prox&&night()>.5&&P.d.lvl>=EVS[EVD.prox].l?EVD.prox:0,k=pr||sorteia();if(!k)return;EVD.fix=k;if(pr)EVD.prox=0;tocaSino(...s,3);UI.toast(od?'O sino de Oda: vem aí '+EVS[k].nome:'O sino tocou. Alguma coisa vem vindo.','#ffe0a0')}
{const m=migrate;migrate=function(){m();EVD.fix=0;sinoC={t:0,p:null};if(WM&&WM.data.stash)WM.data.stash.forEach(juntaInv)};}
