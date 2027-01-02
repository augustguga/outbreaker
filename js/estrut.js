'use strict';
/* ================= O QUE SOBROU: castelos, cemiterios, capelas, vilas queimadas, torres de vigia e circulos de pedra =================
   Um lugar por casa de 96 passos, tirado da semente: quem joga junto ve o mesmo. A planta e um desenho de letras, virada para um dos quatro lados e comida pelo tempo.
   Por que existem: o mundo acabou e estas pessoas tentaram resistir. Cada lugar conta como. O que voce ganha: bau, historia e um braseiro.
   O que muda: aceso, o braseiro fica. Vira luz segura para sempre naquele ponto do mapa, e nada nasce por perto.
   Mundos que ja existiam: nada aparece onde alguem ja pisou ou construiu (WM.data.estN e estB).
   As contas puras ficam no topo; teste: node testes/estrut.js */
const RE=96,PLANTA={
castelo:{n:['O Castelo sem Rei','A Fortaleza Muda','O Paço de Cinza'],b:[0,1,3,4,5,7],p:3,m:`
ttt#######ttt#######ttt
tTt.......tTt.......tTt
ttt.......ttt.......ttt
#....p...........p....#
#.....................#
#..#######...#######..#
#..#.....#...#.....#..#
#..#..c..#.b.#..c..#..#
#..#.....#...#.....#..#
#..##.####...####.##..#
#.....................#
#....p.....s.....p....#
#.....................#
#..n.n..........k.....#
#.....................#
#....p...........p....#
ttt.................ttt
tTt.................tTt
ttt#######.A.#######ttt`},
cemiterio:{n:['O Campo dos Sem Nome','O Cemitério Alto','A Última Fila'],b:[0,1,2,3,4,5,6,7,9],p:4,m:`
iiiiiii...iiiiiii
i,x,x,x,,,x,x,+,i
i,,,,,,,,,,,,,,,i
i,+,x,x,,,x,o,x,i
i,,,,,,,,,,,,,,,i
i,x,o,,ttt,,x,x,i
i,,,,,,tMt,,,,,,i
i,x,x,,,c,,,+,x,i
i,,,,,,,,,,,,,,,i
i,+,x,x,,b,x,x,x,i
i,,,,,,,,,,,,,y,i
i,y,x,x,,,o,x,+,i
iiiiiii...iiiiiii`},
capela:{n:['A Capela de Cera','Nossa Senhora do Vento','A Capela sem Teto'],b:[0,1,2,4,9],p:3,m:`
###########
#c...a...c#
#....b....#
#.p.....p.#
#.........#
#.nn...nn.#
#.........#
#.nn...nn.#
#.p.....p.#
#.nn...nn.#
#.........#
####.A.####
ttt........
tTt.,,,,,,,
ttt,,,x,+,x`},
vila:{n:['Vila do Portão Aberto','Os Quatro Telhados','Beira-Cinza'],b:[0,1,2,3,9],p:3,m:`
wwwwww ,,,,, wwwwww
w====w ,,,,, w====w
w=h==w ,,,,, w==h=w
w===cw ,,,,, w====w
ww=www ,,,,, www=ww
 ,,,,,,,,,,,,,,,,,
 ,,k,,,,,O,,,,,f,,
 ,,,,,,,,,,,,,,,,,
ww=www ,,b,, www=ww
w====w ,,,,, w=c==w
w=h==w ,,+,, w==h=w
wwwwww ,,,,, wwwwww`},
torre:{n:['A Vigia Cega','A Torre do Último Turno','O Posto do Norte'],b:[0,1,2,3,4,5,6,7,9],p:3,m:`
 ,,,,,,
,ttt,,,
,tTt,c,
,ttt,,,
,,,,b,,
 ,z,,k,`},
circulo:{n:['O Círculo que Escuta','As Nove Irmãs','A Roda de Pedra'],b:[1,2,4,6,7,9],p:2,m:`
   ,,m,,
 m,,,,,,m
 ,,,,,,,,,
,,,,,,,,,,
m,,,,,,,,,m
,,,,ab,,,,,
,,,,,c,,,,
m,,,,,,,,m
 ,,,,,,,,
  ,m,,m,`}};
const LETRA={'#':[11,210],t:[11,212],T:[11,211],A:[11,213],'.':[11,0],',':[-1,0],c:[11,12],b:[11,226],p:[11,14],s:[11,222],x:[-1,15],'+':[-1,215],i:[-1,216],M:[11,214],o:[-1,225],w:[-1,220],h:[7,221],'=':[7,0],k:[-1,217],f:[-1,219],n:[11,223],a:[11,224],y:[-1,2],z:[-1,8],m:[-1,228],O:[-1,43]};
for(const k in PLANTA){const q=PLANTA[k];q.l=q.m.slice(1).split('\n');q.h=q.l.length;q.w=Math.max(...q.l.map(s=>s.length));q.r=Math.ceil(Math.hypot(q.w,q.h)/2)}
/* um mundo de lugares. h2: hash; bio(x,y); seco(x,y): 1 se e terra firme; livre(x,y,r): longe de cripta, marco, portal e estrada */
class Sobras{
 constructor(seed,h2,bio,seco,livre){this.s=(seed>>>0)%99991;this.h=h2;this.bio=bio;this.seco=seco;this.livre=livre;this.c=new Map();this.no=new Set();this.u=null}
 sitio(i,j){const k=i+','+j;let q=this.c.get(k);if(q!==undefined)return q;q=null;const s=this.s;if(!this.no.has(k)&&this.h(i,j,s+2101)<.66){const b0=this.bio(i*RE+48,j*RE+48);
   for(let n=0;n<6&&!q;n++){const x=i*RE+20+Math.floor(this.h(i,j,s+2110+n)*56),y=j*RE+20+Math.floor(this.h(i,j,s+2120+n)*56),b=this.bio(x,y);const L=Object.keys(PLANTA).filter(t=>PLANTA[t].b.includes(b));let tot=0;for(const t of L)tot+=PLANTA[t].p;let v=this.h(i,j,s+2130+n)*tot,t=L[0];for(const z of L){if((v-=PLANTA[z].p)<0){t=z;break}}if(!t)continue;const P0=PLANTA[t];if(Math.hypot(x,y)<62+P0.r||!this.livre(x,y,P0.r))continue;let ok=1;for(let a=0;a<12&&ok;a++)for(const r of[.55,1])if(!this.seco(Math.round(x+Math.cos(a/12*6.2832)*P0.r*r),Math.round(y+Math.sin(a/12*6.2832)*P0.r*r))){ok=0;break}if(!ok||!this.seco(x,y))continue;
    q={k,i,j,x,y,t,b,g:Math.floor(this.h(i,j,s+2140)*4),n:P0.n[Math.floor(this.h(i,j,s+2150)*P0.n.length)],v:Math.floor(this.h(i,j,s+2160)*3),r:P0.r}}}
  if(this.c.size>3000)this.c.clear();this.c.set(k,q);return q}
 perto(x,y){return this.sitio(Math.floor(x/RE),Math.floor(y/RE))}
 /* letra da planta neste passo, ja girada; '' fora dela */
 letra(q,x,y){const P0=PLANTA[q.t],g=q.g&1,w=g?P0.h:P0.w,h=g?P0.w:P0.h;let a=x-q.x+(w>>1),b=y-q.y+(h>>1);if(a<0||b<0||a>=w||b>=h)return'';const[i,j]=q.g==0?[a,b]:q.g==1?[b,P0.h-1-a]:q.g==2?[P0.w-1-a,P0.h-1-b]:[P0.w-1-b,a];const c=(P0.l[j]||'')[i];return!c||c==' '?'':c}
 /* [chao ou -1, objeto] ou null. O tempo derruba parte dos muros, sem nunca tocar em torre, portao ou bau */
 em(x,y){const q=this.perto(x,y);if(!q)return null;const d=Math.max(Math.abs(x-q.x),Math.abs(y-q.y));if(d>q.r+3)return null;const c=this.letra(q,x,y);if(!c)return Math.hypot(x-q.x,y-q.y)<q.r*.8+2?[-1,0]:null;let[g,o]=LETRA[c];const r=this.h(x,y,this.s+2171);if(o==210)o=r<.10?0:r<.17?3:o;else if(o==220)o=r<.16?0:o;else if(o==216)o=r<.14?0:o;else if(o==14&&r<.3)o=3;else if(o==223&&r<.35)o=0;else if(o==15&&r<.12)o=215;if(g==11&&!o&&r>.86)g=-1;return[g,o]}}
if(typeof module!='undefined')module.exports={Sobras,PLANTA,LETRA,RE};
if(typeof document!='undefined'&&typeof World=='function'){
Object.assign(OBJ,{210:{s:1,w:1,n:'Muralha'},211:{s:1,n:'Torre',mudo:1},212:{s:1,w:1,mudo:1,n:'Ruína'},213:{n:'Portão',mudo:1},214:{s:1,mudo:1,n:'Mausoléu'},215:{s:1,n:'Cruz',hp:3,d:{pedra:[1,2]}},216:{s:1,n:'Grade',mudo:1},217:{s:1,n:'Carroça quebrada',hp:3,d:{madeira:[3,6],fibra:[1,3],prego:[0,2]}},218:{s:1,des:1,n:'Placa'},219:{s:1,mudo:1,n:'Forca'},220:{s:1,w:1,n:'Parede queimada',hp:2,d:{carvao:[1,3]}},221:{s:1,mudo:1,n:'Chaminé'},222:{s:1,mudo:1,n:'Estátua partida'},223:{s:1,hop:1,n:'Banco',hp:1,d:{madeira:[1,2]}},224:{s:1,des:1,n:'Altar',l:[50,'#ffcf8a']},225:{des:1,n:'Cova aberta'},226:{s:1,des:1,n:'Braseiro apagado'},227:{s:1,mudo:1,n:'Braseiro',l:[150,'#ff9a45']},228:{s:1,mudo:1,n:'Pedra em pé'},229:{mudo:1,n:'Cova vazia'}});
Object.assign(VERBV,{218:'Ler a placa',224:'Ver o altar',225:'Revirar a cova',226:'Acender o braseiro'});
for(const k in LETRA){const o=LETRA[k][1];if(o>209&&!SP[o]&&SP[14])SP[o]=SP[14]}
/* ---------- no mundo ---------- */
const LIMA=b=>b==2?.4:b==3||b==7?.27:.325;
World.prototype.liga2=function(no,bl){const W0=this,f=(x,y)=>fbm(x/24,y/24,W0.seed+900);if(!this.reg)return;const cv=Object.values((WM&&WM.data.cvp)||{}),cid=WM&&WM.data.cid;
 this.est=new Sobras(this.seed,hash2,(x,y)=>W0.biome(x,y),(x,y)=>f(x,y)>LIMA(W0.biome(x,y))+.012,(x,y,r)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const e=W0.entrance(Math.floor(x/RC)+i,Math.floor(y/RC)+j);if(Math.hypot(e[0]-x,e[1]-y)<r+8)return 0}const gi=Math.round(x/RGT),gj=Math.round(y/RGT);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const c=W0.reg.centro(gi+i,gj+j);if(Math.hypot(c[0]-x,c[1]-y)<r+14)return 0}for(const q of cv)if(Math.hypot(q[0]-x,q[1]-y)<r+16)return 0;if(cid&&Math.hypot(cid[0]-x,cid[1]-y)<r+30)return 0;for(let a=0;a<8;a++)if(W0.reg.trilha(Math.round(x+Math.cos(a*.785)*r*.7),Math.round(y+Math.sin(a*.785)*r*.7))<3)return 0;return 1});
 for(const k of no||[])this.est.no.add(k);this.estB=new Set(bl||[]);this.bei=new Map();this.ch.clear()};
/* beira da estrada: placa, carroca e ossada, de tempos em tempos */
World.prototype.beira=function(x,y){const gi=Math.round(x/RGT),gj=Math.round(y/RGT),k=gi+','+gj;let M=this.bei.get(k);if(!M){M=new Map();const R=this.reg,s=this.seed;for(let j=gj-1;j<=gj+1;j++)for(let i=gi-1;i<=gi+1;i++)for(const[p,q]of[[1,0],[0,1]]){if(R.h(i*3+p,j*3+q,R.s+1531)<.32)continue;const[ax,ay]=R.centro(i,j),[bx,by]=R.centro(i+p,j+q),vx=bx-ax,vy=by-ay,l=Math.hypot(vx,vy);for(let n=0,u=26;u<l-22;u+=24+R.h(i*7+n,j*5+p,s+2201)*16,n++){const on=(Math.sin(u/17+R.h(i,j,R.s+1532)*6)*5+Math.sin(u/41)*7)*Math.min(1,u/18,(l-u)/18),la=R.h(i*7+n,j*5+p,s+2202)<.5?-1:1,z=on+la*3.1,X=Math.round(ax+vx*u/l-vy/l*z),Y=Math.round(ay+vy*u/l+vx/l*z),r=R.h(i*7+n,j*5+p,s+2203);M.set(X*65537+Y,n%3==0?218:r<.5?217:r<.7?8:r<.82?215:0)}}if(this.bei.size>60)this.bei.clear();this.bei.set(k,M)}return M.get(x*65537+y)};
{const b0=World.prototype.base;World.prototype.base=function(x,y){if(!this.est||inDun(y))return b0.call(this,x,y);const q=this.est.em(x,y);if(q&&!this.estB.has((x>>4)+','+(y>>4))){if(q[0]<0){const t=b0.call(this,x,y);return[t[0]||1,q[1]]}return q}const t=b0.call(this,x,y);/* a mata recua: o lugar se ve chegando */if(t[1]&&t[1]<47&&[1,2,10,45,46].includes(t[1])){const z=this.est.perto(x,y);if(z&&!this.estB.has((x>>4)+','+(y>>4))&&Math.hypot(x-z.x,y-z.y)<z.r+9&&hash2(x,y,this.seed%99991+2181)>.16)return[t[0],0]}if(!t[0]||t[1]==13||t[1]==200||t[1]==201)return t;const o=this.beira(x,y);return o&&!this.estB.has((x>>4)+','+(y>>4))?[t[0],o]:t}}
/* mundo antigo: guarda uma vez so o que ja foi pisado ou construido */
function migraEst(){const m=WM.data;if(!W.reg)return;if(!m.est){if(!Net.host())return;W.liga2([],[]);const no=new Set(),bl=new Set();for(const k in wmE())if(/^-?\d+,-?\d+$/.test(k)){const c=k.split(',').map(Number);if(!inDun(c[1]*16))bl.add(k)}const V=[...P.seen,...bl];for(const k of V){const[a,b]=k.split(',').map(Number);if(inDun(b*16))continue;const q=W.est.perto(a*16+8,b*16+8);if(q&&Math.hypot(q.x-a*16-8,q.y-b*16-8)<q.r+14)no.add(q.k)}m.est=1;m.estN=[...no];m.estB=[...bl];Net.send('meta',m)}W.liga2(m.estN,m.estB);M3.sujo=2;M3.chs=1}
window.migraEst=()=>migraEst();const wmE=()=>W.edits||{};
{const e0=enter;enter=async function(ch,wm){const r=await e0(ch,wm);if(W&&P)try{migraEst()}catch(e){console.error(e)}return r};
 Net.on('meta',(f=>function(d,p){f&&f(d,p);if(WM&&!Net.host()&&d.est&&!WM.data.est){WM.data.est=d.est;WM.data.estN=d.estN;WM.data.estB=d.estB;if(W)migraEst()}})(Net.h.meta))}
/* ---------- descobrir, historia e guardas ---------- */
const HIST={castelo:['Trancaram o portão por dentro. As marcas de unha também são de dentro.','A mesa do salão tem doze pratos. Onze estão limpos.','O estandarte ainda está de pé. Alguém voltou para arrumar.'],cemiterio:['As últimas covas não têm nome. Têm só a data, e é sempre a mesma.','Alguém plantou flores aqui faz pouco tempo.','Três covas estão abertas. A terra foi empurrada de baixo para cima.'],capela:['As velas foram apagadas com os dedos, uma por uma.','Os bancos estão todos virados para a porta.','No chão, alguém riscou os dias. Parou no quarenta e um.'],vila:['Queimaram as próprias casas. As portas estavam pregadas por fora.','O balde ainda está no poço, cheio.','Uma criança desenhou a família na parede. Desenhou um a mais.'],torre:['O sino da vigia foi cortado de propósito.','O diário acaba assim: ele aprendeu a imitar a minha mulher.','Há comida para dois. Só um voltou a subir.'],circulo:['As pedras estão mornas do lado de dentro.','São nove. Você conta de novo e são dez.','Aqui dentro o vento para.']};
const GUARD={castelo:['costela','golem','arauto','oco'],cemiterio:['costela','carpideira','murmurador'],capela:['carpideira','murmurador','velador'],vila:['oco','lobo','devorador','fagulim'],torre:['coruja','murmurador','oco'],circulo:['murmurador','lume','fada']};
const EST={t:0,q:null};window.EST=EST;const estAqui=()=>W&&W.est&&!inDun(P.y>>4)?W.est.perto(P.x>>4,P.y>>4):null,braseiroDe=q=>{for(let j=-q.r;j<=q.r;j++)for(let i=-q.r;i<=q.r;i++){const o=W.o(q.x+i,q.y+j);if(o==226||o==227)return[q.x+i,q.y+j,o]}return null};
function estTick(dt){if((EST.t-=dt)>0)return;EST.t=.7;if(D||Cut.on)return;const q=estAqui(),d=P.d;if(!q||Math.hypot(P.x/16-q.x,P.y/16-q.y)>q.r+4||W.estB.has((q.x>>4)+','+(q.y>>4))){EST.q=null;return}if(EST.q==q.k)return;EST.q=q.k;d.est??={};const K0=WM.id+':'+q.k,novo=!d.est[K0];UI.big(q.n);if(novo){d.est[K0]=[q.x,q.y,q.t];addXp(25);Au.fx('lvl');setTimeout(()=>running&&UI.toast(HIST[q.t][q.v],'#efe2c8'),1600);save()}
 const b=braseiroDe(q);if(b&&b[2]==227)return;if(d.estg&&d.estg[q.k]==WM.data.day||protegido())return;d.estg??={};d.estg[q.k]=WM.data.day;const L=GUARD[q.t].filter(k=>BST[k]),n=q.t=='castelo'?3:2,lv=Math.max(1,Math.min(W.level(q.x,q.y),d.lvl+1));let f=0;for(let t=0;t<40&&f<n;t++){const a=Math.random()*TAU,r=Math.random()*q.r*.7,x=(q.x+Math.cos(a)*r)*16,y=(q.y+Math.sin(a)*r)*16;if(Math.hypot(x-P.x,y-P.y)<110||W.solid(x>>4,y>>4,'mob'))continue;const m=mkMob(pick(L),x,y,lv);if(m){mobs.push(m);f++}}}
/* ---------- o que da para fazer ---------- */
function acendeB(x,y){const d=P.d;if(!((d.inv.madeira||0)>=3))return UI.toast('Falta lenha: 3 de madeira acendem o braseiro.','#ffb45a');d.inv.madeira-=3;W.set(x,y,null,227);M3.sujo=1;P.act={k:'pick',t:0,d:.6};Au.fx('build');d.san=Math.min(100,d.san+30);d.bra=(d.bra||0)+1;addXp(40);const q=estAqui();UI.big('Braseiro aceso');UI.toast((q?q.n:'Este lugar')+' tem luz de novo. Nada mais nasce aqui, e quem viaja vai ver o fogo.','#ffcf6b');save();UI.hud()}
function cova(x,y){P.act={k:'pick',t:0,d:.8};Au.fx('chop');natMexe(x,y,.06);const r=Math.random(),d=P.d;W.set(x,y,null,229);M3.sujo=1;d.san=Math.max(8,d.san-6);setTimeout(()=>{if(!running||D)return;if(r<.34){const m=mkMob(BST.costela?'costela':'murmurador',x*16+8,y*16+8,Math.min(W.level(x,y),d.lvl+1));if(m){m.viu=1;m.st='caca';mobs.push(m);Au.fx('scare');shake=5;UI.toast('O dono ainda estava em casa.','#ff8a7a')}}else if(r<.8){give('osso',1+Math.floor(Math.random()*3));const c=4+Math.floor(Math.random()*(10+d.lvl));d.coins+=c;UI.pop('+'+c+' moedas','#ffcf6b');UI.hud()}else UI.toast('Vazia. E o caixão está arranhado por dentro.','#cbb8ff')},700)}
function altarE(x,y){const d=P.d,q=estAqui(),k=x+','+y,ja=d.alt&&d.alt[k]==WM.data.day;UI.dialog('O altar','Cera, pó e moedas velhas. '+(q?HIST[q.t][q.v]:''),ja?'Você já deixou algo hoje.':'Quem deixa uma moeda sai com a cabeça mais leve.',[...(ja?[]:[['Deixar 5 moedas',()=>{UI.close();if(d.coins<5)return UI.toast('Faltam moedas.','#ffb45a');d.coins-=5;(d.alt??={})[k]=WM.data.day;d.san=100;Au.fx('heal');UI.toast('Por um instante, o lugar inteiro fica quieto. Sua lucidez voltou.','#8fe3c8');UI.hud()},'pri']]),['Sair',()=>UI.close()]])}
const RUMOS=['leste','sudeste','sul','sudoeste','oeste','noroeste','norte','nordeste'];
function placaE(x,y){const L=[],d=P.d;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const q=W.est.sitio(Math.floor(x/RE)+i,Math.floor(y/RE)+j);if(q)L.push({n:q.n,x:q.x,y:q.y,q})}const gi=Math.round(x/RGT),gj=Math.round(y/RGT);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const[a,b]=W.reg.centro(gi+i,gj+j),X=Math.round(a),Y=Math.round(b);if((gi+i||gj+j)&&W.marco(X,Y))L.push({n:marcoN(X,Y),x:X,y:Y})}
 L.forEach(q=>q.d=Math.hypot(q.x-x,q.y-y));L.sort((a,b)=>a.d-b.d);L.length=Math.min(3,L.length);d.plc??={};for(const q of L)if(q.q)d.plc[WM.id+':'+q.q.k]=[q.x,q.y];Au.fx('ui');UI.dialog('Placa de estrada',L.map(q=>`<b>${q.n}</b><br>${Math.round(q.d)} passos a ${RUMOS[((Math.round(Math.atan2(q.y-y,q.x-x)/(Math.PI/4))%8)+8)%8]}`).join('<br><br>')||'A tinta apagou.',pick(['Alguém riscou por cima: não volte.','A madeira foi mordida.','No verso, um nome de mulher.','As letras de baixo foram raspadas com faca.']),[['Anotar no mapa',()=>{UI.close();UI.toast('Lugares anotados no mapa.','#ffd27a');save()},'pri']])}
{const u=usaDes;usaDes=function(x,y,o){return o==218?placaE(x,y):o==224?altarE(x,y):o==225?cova(x,y):o==226?acendeB(x,y):u(x,y,o)};
 const f=furtivoTick;furtivoTick=function(dt,b){f(dt,b);estTick(dt)};
 /* braseiro segura a luz como um lampiao, e nada nasce em volta */
 const c0=clarao;clarao=function(x,y,folga=0){const r=c0(x,y,folga);if(r)return r;for(const l of LT)if(l[4]==227&&Math.hypot(l[0]-x,l[1]-y)<92+folga)return[l[0],l[1],92+folga,1];return null};
 const s0=spawn;spawn=function(){const n=mobs.length;s0();if(mobs.length>n&&W.est)for(let i=mobs.length-1;i>=n;i--){const m=mobs[i],q=W.est.perto(m.x>>4,m.y>>4);if(q&&Math.hypot(q.x-m.x/16,q.y-m.y/16)<q.r+8){const b=braseiroDe(q);if(b&&b[2]==227)mobs.splice(i,1)}}};
 const m0=window.marcosV;window.marcosV=()=>{const o=m0?m0():[],d=P.d,pre=WM.id+':',IC={castelo:'torreM',cemiterio:'cruzM',capela:'cruzM',vila:'casaM',torre:'torreM',circulo:'pedraM'};for(const k in d.est||{})if(k.startsWith(pre)){const q=d.est[k],s=W.est&&W.est.sitio(...k.slice(pre.length).split(',').map(Number));if(!s||s.x!=q[0])continue;const b=W.edits[(q[0]>>4)+','+(q[1]>>4)]?braseiroDe(s):null,ac=b&&b[2]==227;o.push({k:IC[q[2]],x:q[0],y:q[1],n:s.n,s:ac?'O braseiro está aceso. Lugar seguro.':HIST[s.t][s.v],g:1,ok:0})}for(const k in d.plc||{})if(k.startsWith(pre)&&!(d.est||{})[k])o.push({k:'duvida',x:d.plc[k][0],y:d.plc[k][1],n:(W.est&&W.est.sitio(...k.slice(pre.length).split(',').map(Number))||{n:'Um nome numa placa'}).n,s:'Você leu este nome numa placa. Ainda não foi até lá.',g:1});return o}}
const cf=(c,f)=>[c,f];Object.assign(CTI,{torreM:cf('#5a5a6a',x=>{x.fillRect(-5,-4,10,11);for(const a of[-6,-1.7,2.6])x.fillRect(a,-8,3.4,4)}),cruzM:cf('#4a4a5a',x=>{x.fillRect(-1.6,-8,3.2,16);x.fillRect(-5.5,-4.5,11,3.2)}),casaM:cf('#6a3a24',x=>{x.beginPath();x.moveTo(-8,0);x.lineTo(0,-8);x.lineTo(8,0);x.fill();x.fillRect(-5.5,0,11,7)}),pedraM:cf('#4a6a6a',x=>{for(const a of[-7,-2,3])x.fillRect(a,-6+Math.abs(a+2)*.4,4,12)})});
}
