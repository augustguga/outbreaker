'use strict';
/* ================= COVAS: as casas de ECHOMAW, DRUMHIDE e HYPNOGOAT, a parte sem tela, som nem rede. Teste: node testes/covas.js
   goela: ele ouve pelo chao. Carne faz barulho, osso nao. Enquanto puxa o ar, fica surdo
   cortume: a matilha teme fogo. Leve a brasa de um braseiro a outro; quando rosnarem no escuro, vire para o som
   espiral: o caminho e uma melodia. Subiu, porta da direita; desceu, porta da esquerda; repetiu, porta do meio. E nunca encare o bode ================= */
/* objetos: 150 a 152 portas no mundo, 153 nervo, 154 bolsa (cela), 155 estomago, 156 braseiro, 157 gancho (cela), 158 ninho, 159 concha, 160 espelho (cela), 161 trono, 162 grade de osso, 163 cortina de couro, 164 veu, 165 dente, 166 pele pendurada, 167 olho de pedra */
const COVA={
 goela:{slot:[997,0],k:'gorge',n:'ECHOMAW',porta:150,bio:[2],chao:6,W:52,H:62,ini:[25,6],sai:[25,2],fim:155,cela:154,celas:[[21,44],[29,44]],pc:[[21,41],[29,41]],final:[25,53],sai2:[20,58],trava:162,
  G:{final:[[25,46],[26,46]]},alvo:[[7,38],[44,38],[25,16]],
  S:{boca:[20,2,12,7],papo:[10,13,32,12],pulmaoO:[2,28,14,13],pulmaoL:[36,28,14,13],bucho:[18,29,16,12],bolsaO:[20,42,4,4],bolsaL:[28,42,4,4],estomago:[17,50,18,11]},
  L:[[24,9,4,4],[5,25,3,3],[44,25,3,3],[24,25,4,4],[16,33,2,3],[34,33,2,3],[25,41,2,9]]},
 cortume:{slot:[996,0],k:'flayling',n:'DRUMHIDE',porta:151,bio:[3],chao:7,W:56,H:60,ini:[28,54],sai:[28,56],fim:158,cela:157,celas:[[21,47],[35,47]],pc:[[21,44],[35,44]],final:[27,5],sai2:[20,11],trava:163,
  G:{final:[[27,14],[28,14]]},alvo:[[28,36],[8,36],[8,20],[47,36],[47,20],[28,20]],fogo0:[28,52],
  S:{ante:[22,50,12,8],tanque:[16,30,24,14],oeste1:[4,30,10,12],oeste2:[4,15,10,12],leste1:[42,30,10,12],leste2:[42,15,10,12],varal:[18,16,20,11],ganchoO:[20,45,4,4],ganchoL:[33,45,4,4],ninho:[17,2,22,12]},
  L:[[26,44,4,6],[14,35,2,3],[40,35,2,3],[8,27,3,3],[45,27,3,3],[14,20,4,3],[38,20,4,3],[27,27,2,3],[27,14,2,2]]},
 espiral:{slot:[995,0],k:'hypnogoat',n:'HYPNOGOAT',porta:152,bio:[1,6],chao:9,W:48,H:58,ini:[23,50],sai:[23,53],fim:161,cela:160,celas:[[11,37],[36,37]],pc:[[13,37],[34,37]],final:[23,6],sai2:[17,12],trava:164,
  G:{final:[[23,16],[24,16]]},alvo:[[23,28]],
  S:{ante:[17,47,14,8],roda:[14,21,20,19],arcoE:[10,28,4,4],arcoD:[34,28,4,4],arcoM:[22,18,4,3],celaE:[10,35,3,4],celaD:[35,35,3,4],trono:[14,3,20,12]},
  L:[[22,40,4,7],[23,15,2,3]]}};
const MOVS=[2,2,3],TOTM=MOVS.reduce((a,b)=>a+b,0); // quantas portas cada frase da concha pede
const TAMB={calmo:15,puxa:5.5,fundo:.5,aviso:1.35,fecha:5,raio:44,brasa:15,arde:n=>n>1?66:105,cerco:7.5,vira:2.1,olho:6.5,pisca:13,puxo:54};
function plantaC(id){const C=COVA[id],{W,H,S}=C,t=new Uint8Array(W*H).fill(99),set=(x,y,v)=>{if(x>=0&&y>=0&&x<W&&y<H)t[y*W+x]=v},sala=([a,b,w,h])=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(a+i,b+j,0)},livre=(x,y,v)=>{if(!t[y*W+x])set(x,y,v)};
 for(const k in S)sala(S[k]);C.L.forEach(sala);
 // cantos roidos: as salas nao sao caixas
 for(const k in S){const[a,b,w,h]=S[k];if(w>9&&h>9)for(const[x,y,p,q]of[[a,b,1,1],[a+w-1,b,-1,1],[a,b+h-1,1,-1],[a+w-1,b+h-1,-1,-1]])for(const[i,j]of[[0,0],[1,0],[0,1]])set(x+i*p,y+j*q,99)}
 C.L.forEach(sala);
 if(id=='espiral'){const[a,b,w,h]=S.roda;for(let y=b;y<b+h;y++)for(let x=a;x<a+w;x++)if(Math.hypot((x-a-w/2+.5)/(w/2),(y-b-h/2+.5)/(h/2))>1.03)set(x,y,99);sala([13,29,3,3]);sala([32,29,3,3]);sala([22,20,4,3]);sala([22,38,4,3]);sala([14,36,4,2]);sala([30,36,4,2])}
 // os nichos ficam abertos: sao refugio, nao prisao
 for(const[x,y]of C.pc)set(x,y,0);for(const[x,y]of C.G.final)set(x,y,C.trava);set(...C.sai,31);set(...C.final,C.fim);
 C.alvo.forEach(([x,y])=>set(x,y,{goela:153,cortume:156,espiral:159}[id]));if(C.fogo0)set(...C.fogo0,156);
 const luz={goela:[],cortume:[],espiral:[[19,49],[28,49],[17,5],[30,5]]}[id];for(const[x,y]of luz)livre(x,y,23);
 const enf={goela:[[22,4,165],[29,4,165],[23,9,165],[28,9,165],[13,15,165],[38,15,165],[12,22,165],[39,22,165],[4,31,165],[13,30,165],[38,30,165],[47,31,165],[20,31,165],[31,31,165],[19,52,165],[32,52,165],[18,57,165],[33,57,165]],
  cortume:[[20,32,166],[24,33,166],[33,33,166],[36,32,166],[19,41,166],[37,41,166],[6,32,166],[11,39,166],[5,24,166],[12,17,166],[44,39,166],[50,32,166],[50,24,166],[44,17,166],[21,18,166],[24,24,166],[33,18,166],[35,24,166],[20,4,166],[36,4,166]],
  espiral:[[18,24,167],[29,24,167],[17,33,167],[30,33,167],[18,51,167],[29,51,167],[16,7,167],[31,7,167]]}[id];for(const[x,y,o]of enf)livre(x,y,o);
 return{t,W,H,start:C.ini,boss:C.final,spawns:[],salas:[],lig:[],rondas:[],cordas:[],tat:1,seed:3,cova:id}}
const salaC=(id,x,y)=>{for(const k in COVA[id].S){const[a,b,w,h]=COVA[id].S[k];if(x>=a&&x<a+w&&y>=b&&y<b+h)return k}return''};
// caminho de osso na goela: anda sem som. Liga as salas, mas nunca chega ao nervo
const ossoC=(x,y)=>{const h=(x*7+y*13)%11;if(y>=13&&y<25&&(y==19||x==25&&y>19)&&h)return true;if(y>=25&&y<30&&(x==6||x==45||x==25))return true;if(y>=29&&y<41&&x>17&&x<34&&(y==34||x==25)&&h)return true;if(y>=30&&y<36&&(x==6||x==45))return true;return(y==34)&&(x>5&&x<18||x>33&&x<46)};
const h33=(a,b)=>{let h=(a^b*0x9E3779B1)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;return(h^h>>>16)>>>0};
/* ---------- cada casa ensina a cancao do bicho dela. id da casa: [trecho de cada etapa], ult o trecho que se aprende no fim, sem perigo ---------- */
const AULA={goela:{L:['verso','pre','ref'],ult:'queb',v:.8,rot:'barulho'},cortume:{L:['verso','pre','ref'],ult:'fuga',v:.6,rot:'fora do tempo'},espiral:{L:['verso','pre','ref'],ult:'queb',v:.75,rot:'vertigem'}};
const SEMPRE=1e6,PARES=[[0,5],[1,2],[3,4]],parF=i=>{const p=PARES.find(q=>q.includes(i));return p[0]==i?p[1]:p[0]},trF=i=>AULA.cortume.L[PARES.findIndex(q=>q.includes(i))];
const sabeK=s=>AULA[s.id].L.filter((k,i)=>s.id=='goela'?s.feito[i]:s.id=='cortume'?PARES[i].every(q=>s.feito[q]>=SEMPRE):s.tr>i);
/* passadas de um trecho. modo por compasso: A le e toca, G so ouve, M toca de memoria. mapa: que compasso da cancao */
function passosC(id,k){const v=AULA[id].v,le={v,lento:1,modo:'AAAA',mapa:[0,1,2,3]};
 if(id=='goela')return[le,{v:1,...({verso:{modo:'AGMAAGMA',mapa:[0,1,2,3,4,5,6,7]},pre:{modo:'AAGMAAGM',mapa:[0,1,2,3,0,1,2,3]},ref:{modo:'GMGMGMGM',mapa:[0,0,1,1,2,2,3,3]},queb:{modo:'GMGM',mapa:[0,1,2,3]}}[k])}];
 if(id=='cortume')return[le,{v:.8,modo:'AAAA',mapa:[0,1,2,3]},{v:1,modo:'AAAA',mapa:[0,1,2,3]}];
 return[le,k=='queb'?{v:1,modo:'GMGM',mapa:[0,1,2,3]}:{v:1,modo:'AAAAAAAA',mapa:k=='pre'?[0,1,2,3,0,1,2,3]:[0,1,2,3,4,5,6,7],mente:1}]}
// o relogio mente: de quanto o clique sai do lugar, em passos. A pista e a musica continuam certas
const menteC=i=>i<2?0:[1.2,-1.6,2.2,-1,1.8,-2.4][(i-2)%6];
const voltaC=s=>{const C=COVA[s.id],a=C.alvo[s.ult];return s.id!='espiral'&&a?[a[0],a[1]+1]:s.id=='espiral'?[23,44]:C.ini};
const velasC=n=>n>1?6:5;
const novoC=(id,seed,n=1)=>({id,n:0,seed:seed>>>0,velas:velasC(n),cap:0,lut:'',bat:0,paz:0,rui:0,ult:-1,tr:0,t:0,fora:0,final:0,venc:0,feito:{},fr:0,pa:0,er:0});
/* a frase da concha: notas em graus da escala. Cada passo sobe, desce ou repete */
function fraseC(s,fr=s.fr){const q=MOVS[Math.min(fr,MOVS.length-1)],o=[];let g=2+h33(s.seed+s.er*31,fr*9+1)%3;o.push(g);for(let i=0;i<q;i++){let m=[-1,1,0,1,-1][h33(s.seed+s.er*31,fr*9+i+2)%5];if(i&&m==0&&o[i]==o[i-1])m=1;const p=m*(2+h33(s.seed,fr*9+i+20)%3);let v=g+p;if(v<0||v>9)v=g-p;g=v;o.push(g)}return o}
const portaC=(s,i=s.pa)=>{const f=fraseC(s),d=f[i+1]-f[i];return d>0?'d':d<0?'e':'m'};
const feitasC=s=>MOVS.slice(0,s.fr).reduce((a,b)=>a+b,0)+s.pa;
/* tudo que muda a visita passa por aqui, na mesma ordem para todo mundo. now: segundos da visita */
function aplicaC(s,e){s=JSON.parse(JSON.stringify(s));s.n++;const k=e.k,C=COVA[s.id];
 if(k=='nervo'&&s.id=='goela'&&e.i>=0&&e.i<3){s.feito[e.i]=1;s.ult=e.i;if(Object.keys(s.feito).length>2)s.final=1}
 // dois braseiros por trecho: o primeiro lento, o par no tempo. Com os dois acesos, o fogo nao apaga mais
 if(k=='fogo'&&s.id=='cortume'&&!s.final&&e.i>=0&&e.i<C.alvo.length&&!(s.feito[e.i]>=SEMPRE)){const p=parF(e.i);s.ult=e.i;if((s.feito[p]||0)>s.t)s.feito[e.i]=s.feito[p]=SEMPRE;else s.feito[e.i]=+(s.t+TAMB.arde(e.g)).toFixed(1);if(C.alvo.every((_,i)=>s.feito[i]>=SEMPRE))s.final=1}
 if(k=='trecho'&&s.id=='espiral'&&e.i==s.tr&&s.tr<=s.fr)s.tr++;
 if(k=='porta'&&s.id=='espiral'&&!s.final&&s.tr>s.fr&&e.f==feitasC(s)&&e.r==s.er){if(portaC(s)==e.p){s.pa++;if(s.pa>=MOVS[s.fr]){s.pa=0;s.fr++;if(s.fr>=MOVS.length){s.final=1;s.fr=MOVS.length-1;s.pa=MOVS[s.fr]}}}else{s.er++;s.pa=0;if(s.fr>0)s.fr--;s.err=s.n}}
 // ser pego nao custa nada: quem decide e a luta. paz: ate quando o bicho fica longe
 if(k=='pego'&&!s.lut&&!s.venc)s.lut=e.id;
 if(k=='bati'&&s.lut==e.id){s.lut='';s.bat++;s.paz=s.t+40}
 if(k=='perd'&&s.lut==e.id){s.lut='';s.velas--;s.cap++;s.paz=s.t+12;if(s.velas<=0)s.fora=1}
 if(k=='saiu'&&s.lut==e.id)s.lut='';
 if(k=='ruido')s.rui++;
 if(k=='caiu'&&!s.venc){s.velas--;s.cap++;if(s.velas<=0)s.fora=1}
 if(k=='venc'){s.venc=1;s.final=1;s.lut=''}
 return s}
const melhorC=(a,ia,b,ib)=>!a||b.n>a.n||b.n==a.n&&ib<ia;
/* ---------- a barriga: o que ele ouve e para onde cava. m: {x,y,v,f,t}; fontes: [{x,y,s}] em pixels; s e a forca do som ---------- */
const soaC=(som,osso,puxa)=>puxa?0:osso?(som>140?som*.5:som>90?som*.35:0):som;
function cavaC(m,fontes,dt,puxa){m={...m};m.t+=dt;if(m.f=='fecha'){if(m.t>=TAMB.fecha){m.f='anda';m.t=0;m.v=.1}return m}if(m.f=='morde'){if(m.t>=.28){m.f='fecha';m.t=0}return m}
 let b=null;for(const q of fontes)if(q.s>20&&(!b||q.s-Math.hypot(q.x-m.x,q.y-m.y)*.12>b.p))b={...q,p:q.s-Math.hypot(q.x-m.x,q.y-m.y)*.12};
 // com a boca abrindo ele ainda segue quem faz barulho: correr nao salva, calar o passo salva
 if(m.f=='aviso'){if(b){const dx=b.x-m.x,dy=b.y-m.y,d=Math.hypot(dx,dy);if(d>4){const k=Math.min(1,86*dt/d);m.x+=dx*k;m.y+=dy*k}}if(m.t>=TAMB.aviso){m.f='morde';m.t=0}return m}
 if(b){m.v=Math.min(1,m.v+b.s/190*.165*dt);m.ax=b.x;m.ay=b.y}else m.v=Math.max(0,m.v-(puxa?.03:.075)*dt);
 if(m.ax!=null&&!puxa){const dx=m.ax-m.x,dy=m.ay-m.y,d=Math.hypot(dx,dy),sp=14+92*m.v;if(d>5){const k=Math.min(1,sp*dt/d);m.x+=dx*k;m.y+=dy*k}else if(!b)m.ax=null;if(d<13&&m.v>.34&&b){m.f='aviso';m.t=0}}return m}
/* ---------- a matilha: medo que cresce no escuro. c: {m medo, r rosnado, a angulo, q quantas mordidas}. luz 0 escuro, 1 brasa na mao, 2 fogo; vira: olhando para o som ---------- */
function cercoC(c,dt,{luz,vira,toca,ang}){c={...c,ev:''};if(luz>1){c.m=Math.max(0,c.m-dt*.6);c.r=0;c.q=Math.max(0,c.q-dt*.03);return c}
 if(c.r>0){if(vira){c.r=0;c.m=.42;c.ev='recuou';return c}if(toca){c.r+=dt*.9;if(c.r>=TAMB.vira){c.r=0;c.m=.42;c.ev='recuou'}return c}c.r-=dt;if(c.r<=0){c.r=0;c.m=.5;c.q++;c.ev=c.q>=2?'levou':'mordeu'}return c}
 c.m=toca?Math.max(0,c.m-dt*.05):Math.min(1,c.m+dt/TAMB.cerco*(luz?.42:1));if(c.m>=1&&!toca){c.r=TAMB.vira;c.a=ang;c.ev='rosna'}return c}
// a direcao do corpo aponta para o angulo? tolera 60 graus para cada lado
const DIRA={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2};const olhaC=(dir,ang)=>Math.cos((DIRA[dir]||0)-ang)>.5;
if(typeof module!='undefined')module.exports={COVA,MOVS,TOTM,TAMB,plantaC,salaC,ossoC,velasC,novoC,fraseC,portaC,feitasC,aplicaC,melhorC,soaC,cavaC,cercoC,olhaC,DIRA,AULA,SEMPRE,PARES,parF,trF,sabeK,passosC,menteC,voltaC};
