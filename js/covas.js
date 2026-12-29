'use strict';
/* ================= AS CINCO CASAS, a parte sem tela, som nem rede. Teste: node testes/covas.js
   Cada visita sorteia de 10 a 12 salas, montadas com pecas feitas a mao. Atravesse sem ser visto, leia as cinco runas, ou toque a musica inteira.
   Cada dono acha voce de UM jeito: orgao ouve, goela fareja, cortume ve movimento, espiral sente o olhar, asas segue a luz ================= */
const COVA={
 orgao:{slot:[998,0],k:'dread',n:'DIRGEPIPE',porta:130,bio:null,chao:8,cor:'#5affd8',nota:50,sent:'som',dono:1,vel:[44,64,106]},
 goela:{slot:[997,0],k:'gorge',n:'ECHOMAW',porta:150,bio:[2],chao:6,cor:'#d8e07a',nota:53,sent:'cheiro',dono:1,vel:[40,60,103]},
 cortume:{slot:[996,0],k:'flayling',n:'DRUMHIDE',porta:151,bio:[3],chao:7,cor:'#ff7a4a',nota:57,sent:'movimento',dono:3,vel:[42,62,101]},
 espiral:{slot:[995,0],k:'hypnogoat',n:'HYPNOGOAT',porta:152,bio:[1,6],chao:9,cor:'#ff5a9a',nota:60,sent:'olhar',dono:1,vel:[38,56,104]},
 asas:{slot:[994,0],k:'carniptera',n:'CARNIPTERA',porta:153,bio:null,chao:7,cor:'#ffb04a',nota:62,sent:'luz',dono:1,vel:[50,70,109]}};
const CASAS5=Object.keys(COVA),RUNK=['verso','pre','ref','queb','fim'],RUNN={verso:'Verso',pre:'Subida',ref:'Refrão',queb:'Quebra',fim:'Final'};
/* que runa cobre cada parte da musica. A introducao fica sempre a mostra */
const runaDe=k=>({fuga:'queb',solo:'queb',cerco:'queb',noite:'queb',cace:'verso',pre2:'pre'})[k]||(k=='intro'?'':k);
const OB={runa:182,arm:183,cx:184,mesa:185,cort:186,poca:187,alto:188,vela:189,sai:31};
/* ---------- as pecas. 11 por 9. A linha 4 e a coluna 5 ficam livres: por ali passam as portas
   # parede  C caixa (tapa a vista se voce estiver agachado)  A armario  M mesa  V cortina  P poca  O coisa alta  L vela ou luz  R lugar da runa */
const SALAS_P=[
 ['A..C...C..A','..C.....C..','.C...V...C.','....C.C....','...........','....C.C....','.C...V...C.','..C.....C..','L....R....L'],
 ['##..O.O..##','#A.......A#','...C...C...','..O.....O..','...........','..O.....O..','...C...C...','#M.......R#','##..L....##'],
 ['L.A.....A.L','...O...O...','.C.......C.','VVV.....VVV','...........','...O...O...','.C..C.C..C.','...........','M..R......M'],
 ['.A...##..R.','.....##....'.replace('##','..'),'.CC.....CC.','...........','.....V.....','...........','.OO.....OO.','...........','L.M.....A.L'],
 ['###.....###','#A.......A#','#..C...C..#','...........','..V.....V..','...........','#..C...C..#','#R.......M#','###..L..###'],
 ['A.O..L..O.A','...........','O.C.....C.O','...........','...........','O.C.....C.O','...........','..M..R..M..','O.........O'],
 ['L.A.....A.L','..OO...OO..','...........','.C.C...C.C.','...........','.C.C...C.C.','...........','.OOO...OOO.','R.........M'],
 ['.A.......A.','.V.......V.','.VVV...VVV.','...........','C.........C','...........','.VVV...VVV.','.V.......V.','LR.......ML'],
 ['####...####','A..........','.C.PP.PP.C.','...PP.PP...','...........','...PP.PP...','.C.PP.PP.C.','..........M','####.R.####'],
 ['A..#...#..A','...#...#...','.L.......L.','...........','...........','C.C.....C.C','...#...#...','M..#...#..R','...#...#...'],
 ['.O..A.A..O.','...........','CC..O.O..CC','...........','...........','CC..O.O..CC','...........','.O.......O.','M...L..R..M'],
 ['##.......##','#.A.....A.#','....CCC....'.replace('CCC','C.C'),'...........','...........','.C.......C.','....C.C....','#.M..R..M.#','##..L....##'],
 ['A....O....R'.replace('O','.'),'.OO.....OO.','.O.......O.','...........','...........','.O.......O.','.OO.....OO.','.....V.....','A..L...L..M'],
 ['L..C.A..C..'.replace('.A.','A..'),'...........','PP.O...O.PP','PP.......PP','...........','PP.......PP','PP.O...O.PP','...........','M..C.R..C.A'],
 ['#A.......A#','#....V....#','...CC.CC...','...........','...........','...CC.CC...','#....V....#','#R.......M#','#..L...L..#'],
 ['..A..L..A..','C.........C','.C.O...O.C.','...........','V.........V','...........','.C.O...O.C.','C.........C','M....R....M']];
const ENTRA=['###.....###','##.......##','#L.......L#','#.........#','...........','#.........#','#.........#','#L.......L#','###.....###'];
const LP=11,AP=9,PX=15,PY=13,COLS=4,LINS=4;
const h33=(a,b)=>{let h=(a^b*0x9E3779B1)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;return(h^h>>>16)>>>0};
const sorteC=s=>{let n=0;return()=>h33(s>>>0,++n*7+3)/4294967296};
/* a planta de uma visita. faltam: runas que ainda nao foram lidas */
function plantaC(id,seed=1,faltam=RUNK){const C=COVA[id],r=sorteC(seed),W=2+COLS*PX,H=3+LINS*PY,t=new Uint8Array(W*H).fill(99),ini=1+Math.floor(r()*2),K=(i,j)=>j*COLS+i,S=new Map(),viz=(i,j)=>[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<LINS),N=10+Math.floor(r()*3);
 S.set(K(ini,LINS-1),{i:ini,j:LINS-1,lig:new Set()});const liga=(a,b)=>{S.get(a).lig.add(b);S.get(b).lig.add(a)};
 // cresce a partir da entrada, preferindo salas com poucas portas
 while(S.size<N){const ab=[...S.values()].filter(q=>viz(q.i,q.j).some(([a,b])=>!S.has(K(a,b)))).sort((a,b)=>a.lig.size-b.lig.size),q=ab[Math.floor(r()*r()*ab.length)],L=viz(q.i,q.j).filter(([a,b])=>!S.has(K(a,b))),[a,b]=L[Math.floor(r()*L.length)];S.set(K(a,b),{i:a,j:b,lig:new Set()});liga(K(q.i,q.j),K(a,b))}
 // nenhuma sala com uma porta so, se houver vizinha para ligar; e uns atalhos a mais
 for(const[k,q]of S)if(q.lig.size<2){const L=viz(q.i,q.j).map(([a,b])=>K(a,b)).filter(z=>S.has(z)&&!q.lig.has(z));if(L.length)liga(k,L[Math.floor(r()*L.length)])}
 for(const[k,q]of S)for(const[a,b]of viz(q.i,q.j)){const z=K(a,b);if(S.has(z)&&!q.lig.has(z)&&r()<.2)liga(k,z)}
 const ks=[...S.keys()],idx=new Map(ks.map((k,n)=>[k,n])),salas=ks.map((k,n)=>{const q=S.get(k),x=2+q.i*PX+1,y=3+q.j*PY;return{n,i:q.i,j:q.j,x,y,w:LP,h:AP,cx:x+5,cy:y+4,lig:[...q.lig].map(z=>idx.get(z)),ante:!n}}),set=(x,y,v)=>{t[y*W+x]=v},at=(x,y)=>t[y*W+x];
 const ord=SALAS_P.map((_,n)=>n).sort((a,b)=>h33(seed,a+90)-h33(seed,b+90)),esc=[],cand=[],velas=[],luz=[];
 for(const s of salas){const P0=s.ante?ENTRA:SALAS_P[ord[(s.n-1)%ord.length]],es=!s.ante&&r()<.5;s.p=s.ante?-1:ord[(s.n-1)%ord.length];for(let j=0;j<AP;j++)for(let i=0;i<LP;i++){const c=P0[j][es?LP-1-i:i],x=s.x+i,y=s.y+j;let v=0;if(c=='#')v=99;else if(c=='C')v=OB.cx;else if(c=='A')v=OB.arm;else if(c=='M')v=OB.mesa;else if(c=='V')v=OB.cort;else if(c=='P')v=OB.poca;else if(c=='O')v=OB.alto;else if(c=='L')v=id=='asas'&&!s.ante?OB.vela:190;set(x,y,v);if(c=='R')cand.push({x,y,s:s.n});if(v==OB.arm||v==OB.mesa)esc.push({x,y,o:v,s:s.n});if(c=='L')(s.ante?luz:velas).push({x,y,s:s.n})}}
 // corredores: retos, com cortina em alguns
 for(const s of salas)for(const z of s.lig){if(z<s.n)continue;const q=salas[z],cv=r()<.4;if(q.j==s.j){const a=s.x<q.x?s:q;for(let x=a.x+LP;x<a.x+PX;x++)for(let y=a.cy-1;y<=a.cy+1;y++)if(at(x,y)==99)set(x,y,0);if(cv)for(let y=a.cy-1;y<=a.cy+1;y++)set(a.x+LP+1,y,OB.cort)}else{const a=s.y<q.y?s:q;for(let y=a.y+AP;y<a.y+PY;y++)for(let x=a.cx-1;x<=a.cx+1;x++)if(at(x,y)==99)set(x,y,0);if(cv)for(let x=a.cx-1;x<=a.cx+1;x++)set(x,a.y+AP+1,OB.cort)}}
 const E=salas[0];set(E.cx,E.y+AP,OB.sai);
 // runas: em salas diferentes, longe da entrada e longe umas das outras
 const dE=distC(salas,0),L=cand.filter(c=>dE[c.s]>1).sort((a,b)=>h33(seed,a.s+300)-h33(seed,b.s+300)),usa=[];while(usa.length<5&&L.length){let b=0,v=-1;L.forEach((c,n)=>{const d=usa.length?Math.min(...usa.map(u=>distC(salas,u.s)[c.s])):dE[c.s];if(d>v){v=d;b=n}});usa.push(L.splice(b,1)[0])}for(const c of cand)if(usa.length<5&&!usa.includes(c)&&c.s)usa.push(c);
 const q=RUNK.map((k,n)=>[k,h33(seed,n+500)]).sort((a,b)=>a[1]-b[1]).map(z=>z[0]),runas=usa.map((c,n)=>({k:q[n],x:c.x,y:c.y,s:c.s})).filter(u=>faltam.includes(u.k));for(const u of runas)set(u.x,u.y,OB.runa);
 const D={t,W,H,start:[E.cx,E.y+6],ini:[E.cx,E.y+6],boss:[E.cx,E.cy],spawns:[],salasC:salas,salas:[],lig:[],rondas:[],cordas:[],tat:1,seed,cova:id,esc,runas,velas,luz,ini0:E};
 return D}
function distC(S,a){const d=S.map(()=>99),q=[a];d[a]=0;for(const k of q)for(const z of S[k].lig)if(d[z]==99){d[z]=d[k]+1;q.push(z)}return d}
const salaC=(D,x,y)=>{for(const s of D.salasC)if(x>=s.x-2&&x<s.x+LP+2&&y>=s.y-2&&y<s.y+AP+2)return s.n;return-1};
/* ---------- andar e ver ---------- */
const PASSA=new Set([0,OB.cort,OB.poca]),passaC=(D,x,y)=>x>=0&&y>=0&&x<D.W&&y<D.H&&PASSA.has(D.t[y*D.W+x]);
const TAPA=new Set([99,OB.cort,OB.alto,OB.arm]);
/* ha linha de visao entre a e b (pixels)? agachado, uma caixa ao lado de b esconde */
function visC(D,ax,ay,bx,by,ag){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/6);for(let i=1;i<n;i++){const u=i/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u,o=D.t[(y>>4)*D.W+(x>>4)];if(TAPA.has(o))return false;if(ag&&(o==OB.cx||o==OB.mesa)&&Math.hypot(bx-x,by-y)<30)return false}return true}
function rotaC(D,a,b){const W=D.W,v=new Int32Array(W*D.H).fill(-1),A0=a[1]*W+a[0],B0=b[1]*W+b[0],q=[A0];v[A0]=A0;let melhor=A0,md=1e9;for(let i=0;i<q.length;i++){const c=q[i];const x=c%W,y=c/W|0,d=Math.hypot(x-b[0],y-b[1]);if(d<md){md=d;melhor=c}if(c==B0)break;for(const[p,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+r)*W+x+p;if(v[n]<0&&passaC(D,x+p,y+r)){v[n]=c;q.push(n)}}}const o=[];for(let c=v[B0]<0?melhor:B0;;c=v[c]){o.push([c%W,c/W|0]);if(v[c]==c)break}return o.reverse()}
const retoC=(D,ax,ay,bx,by)=>{const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/6);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;for(const[p,q]of[[-6,-4],[6,-4],[-6,4],[6,4]])if(!passaC(D,(x+p)>>4,(y+q)>>4))return false}return true};
/* ---------- o que o dono percebe. p: {x,y,mv,som,ag,dir,hid,toc,suor,sang,limo}. Devolve quanto sobe a suspeita por segundo e com que erro ele sabe o lugar ---------- */
const DIRA={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2},olhaC=(dir,ang)=>Math.cos((DIRA[dir]||0)-ang)>.62;
const cheiroC=p=>(46+150*(p.suor||0)+(p.sang?110:0)+(p.carne?50:0)+(p.le?80:0))*(p.limo?.14:1);
function senteC(id,D,m,p,cic){const d=Math.hypot(p.x-m.x,p.y-m.y);if(p.ante)return{g:0,e:0,d};if(p.hid)return{g:id=='goela'&&p.sang&&d<40?.5:0,e:0,d};const v=d<270&&visC(D,m.x,m.y-4,p.x,p.y-4,p.ag);let g=0,e=0;const bx=p.ag?.45:1;
 if(id=='orgao'){const R=Math.max(p.som||0,p.le?74:0)*(cic&&cic.puxa?2.6:1.45);if(d<R){g+=1.15*(1-d/R)+.2;e=20}if(v&&d<52*(p.ag?.7:1))g+=.9*(1-d/64)*bx}
 else if(id=='goela'){const R=cheiroC(p);if(d<R){g+=.75*(1-d/R)+.12;e=26}if(v&&d<56*(p.ag?.7:1))g+=1*(1-d/70)*bx}
 else if(id=='cortume'){if(p.mv&&v&&d<(p.ag?104:185))g+=(p.ag?.5:1.4)*(1-d/(p.ag?115:200))+.1;if(v&&d<15)g+=.6}
 else if(id=='espiral'){const a=Math.atan2(m.y-p.y,m.x-p.x);if(v&&d<235&&olhaC(p.dir,a))g+=.55+.7*(1-d/235);else if(v&&d<44)g+=.7*(1-d/56)*bx}
 else if(id=='asas'){if(p.toc&&(d<84||v)&&d<240)g+=.8*(1-d/270)+.1;else if(v&&d<34)g+=.7*bx}
 return{g,e,d,v}}
/* ---------- a cabeca do dono ----------
   ronda anda de sala em sala, perto de voce mas nao em cima; desc para e escuta; proc vai ate onde achou que era; aviso 1,5 s antes da corrida; caca; longe some por um tempo */
const TMC={aviso:1.5,perde:3.2,longe:[25,40],proc:[7,11],puxa:3.6,calmo:13,fim:20,leitura:8,longoT:[1.2,2.6]};
const cicloC=t=>{const c=TMC.calmo+TMC.puxa,u=t%c;return{puxa:u>TMC.calmo,u:u>TMC.calmo?(u-TMC.calmo)/TMC.puxa:u/TMC.calmo}};
const donosC=(id,D)=>{const S=D.salasC,d=distC(S,0),L=[...S].filter(s=>!s.ante).sort((a,b)=>d[b.n]-d[a.n]),o=[];for(let i=0;i<COVA[id].dono;i++){const s=L[i%L.length];o.push({n:i,x:s.cx*16+8,y:s.cy*16+8,f:'ronda',t:0,al:0,sa:s.n,esp:1,vx:1,vy:0,rt:null,rr:0})}return o};
function andaC(D,m,ax,ay,v,dt){m.rr-=dt;const tx=ax>>4,ty=ay>>4;if(!m.rt||m.rr<0||m.ox!=tx||m.oy!=ty){m.rr=.4;m.ox=tx;m.oy=ty;m.rt=rotaC(D,[m.x>>4,m.y>>4],[tx,ty])}
 const R=m.rt;while(R.length>1&&(R[0][0]==(m.x>>4)&&R[0][1]==(m.y>>4)))R.shift();if(!R.length)return true;let k=0;for(let i=Math.min(6,R.length-1);i>0;i--)if(retoC(D,m.x,m.y,R[i][0]*16+8,R[i][1]*16+8)){k=i;break}let gx=R[k][0]*16+8,gy=R[k][1]*16+8;if(k==R.length-1&&passaC(D,tx,ty)&&retoC(D,m.x,m.y,ax,ay)){gx=ax;gy=ay}const dx=gx-m.x,dy=gy-m.y,d=Math.hypot(dx,dy);if(d<3&&k==R.length-1)return true;const q=Math.min(1,v*dt/(d||1));m.x+=dx*q;m.y+=dy*q;if(d>.5){m.vx=dx/d;m.vy=dy/d}m.mv=1;return false}
/* um passo do dono. x: {id,D,ps,runas,sons:[{x,y,r}],velas:[{x,y}],iscas:[{x,y}],fumo:[{x,y,r}],usos:{'x,y':n},rastro,t,fim}; devolve eventos */
// durante a corrida, o que mantem ele atras de voce: e o mesmo sentido de sempre. Calar, congelar, apagar a luz ou virar o rosto tambem salvam
const segueC=(id,m,q,d,v,cic)=>id=='orgao'?d<(q.som||0)*1.6||v&&d<84:id=='goela'?d<cheiroC(q)*1.3||v&&d<110:id=='cortume'?v&&d<240&&!!q.mv||d<17:id=='asas'?!!q.toc&&(v||d<84)&&d<280||v&&d<44:v&&(d<120||olhaC(q.dir,Math.atan2(m.y-q.y,m.x-q.x)))&&d<260;
function mentesC(M,x,dt,rnd=Math.random){const ev=[],{id,D}=x,S=D.salasC,vr=COVA[id].vel,k=1+.035*(x.runas||0),cic=id=='orgao'?cicloC(x.t):null,vivos=x.ps.filter(p=>!p.lut);
 for(const m of M){m.t+=dt;m.mv=0;const f0=m.f,vai=(f,o={})=>{m.f=f;m.t=0;m.rt=null;Object.assign(m,o)};
  if(!vivos.length){continue}
  let b=null;for(const p of vivos){const s=senteC(id,D,m,p,cic),fu=(x.fumo||[]).some(f=>Math.hypot(f.x-p.x,f.y-p.y)<f.r)?.05:1;s.g*=fu;s.p=p;if(!b||s.g>b.g||s.g==b.g&&s.d<b.d)b=s}
  const p=b.p,perto=b.d;
  if(x.fim){if(m.f!='fim')vai('fim');if(!p.ante||x.fim>1){andaC(D,m,p.x,p.y,(x.fim>1?150:118),dt);if(perto<22)ev.push({k:'pegou',id:p.id,m})}continue}
  if(m.f=='longe'){m.al=0;const a=S[m.sa]||S[0];andaC(D,m,a.cx*16+8,a.cy*16+8,vr[1]*1.25,dt);if(m.t>m.dur)vai('ronda',{sa:m.sa,esp:0})}
  else if(m.f=='tonto'){if(m.t>m.dur)vai('proc',{ax:m.x,ay:m.y,dur:4})}
  else{
   m.al=Math.max(0,Math.min(1.2,m.al+(b.g>0?b.g*.8:-(m.f=='caca'?.3:.24))*dt));const er=b.e||0,la=()=>[p.x+(rnd()-.5)*2*er,p.y+(rnd()-.5)*2*er];
   if(b.g>0&&m.f!='caca'&&m.f!='aviso'){if(!m.mem||m.memt<0){m.mem=la();m.memt=.5}}m.memt=(m.memt||0)-dt;
   if(m.f!='caca'&&m.f!='aviso'&&m.al>=1){vai('aviso');m.pr=p.id;ev.push({k:'viu',id:p.id,m});for(const q of M)if(q!=m&&q.f!='longe'){q.f='flanco';q.t=-TMC.aviso;q.rt=null;q.pr=p.id}}
   else if(m.f=='aviso'){if(m.t>TMC.aviso)vai('caca',{pd:0});m.vx=(p.x-m.x)/(perto||1);m.vy=(p.y-m.y)/(perto||1)}
   else if(m.f=='caca'||m.f=='flanco'){const q=vivos.find(z=>z.id==m.pr)||p,d=Math.hypot(q.x-m.x,q.y-m.y),v=visC(D,m.x,m.y-4,q.x,q.y-4,0);const tem=!q.ante&&(q.hid?q.visto:segueC(id,m,q,d,v,cic));if(tem){m.pd=0;m.lx=q.x;m.ly=q.y}else m.pd=(m.pd||0)+dt;
    if(q.ante&&d<140){vai('longe',{dur:12,sa:longeC(D,q,rnd)});ev.push({k:'desiste',m})}
    else if(m.f=='flanco'&&m.t<0){}
    else{let ax=m.lx??q.x,ay=m.ly??q.y;if(m.f=='flanco'&&d>130){const s=S[salaC(D,q.x>>4,q.y>>4)];if(s){const z=S[s.lig[m.n%s.lig.length]];if(z&&m.t<4.5){ax=z.cx*16+8;ay=z.cy*16+8}}}
     const ch=andaC(D,m,ax,ay,vr[2]*k*(q.hid?.9:1),dt);if(d<20&&!q.ante&&(!q.hid||q.visto)&&q.inv<=0)ev.push({k:'pegou',id:q.id,m});
     if(m.pd>TMC.perde||ch&&!tem&&m.pd>.6){if(m.f=='caca')ev.push({k:'perdeu',m});vai('proc',{ax:m.lx??m.x,ay:m.ly??m.y,dur:TMC.proc[0]+rnd()*(TMC.proc[1]-TMC.proc[0]),cz:1,al:.45})}}}
   else{// ronda, desc, proc
    const som=(x.sons||[]).filter(o=>Math.hypot(o.x-m.x,o.y-m.y)<o.r*(id=='orgao'?1.7:1)).pop(),is=(x.iscas||[]).find(i=>Math.hypot(i.x-m.x,i.y-m.y)<230&&(id=='goela'||id=='cortume'||i.tp=='caixinha')),ve=id=='asas'&&b.g<=0?(x.velas||[]).filter(v=>Math.hypot(v.x-m.x,v.y-m.y)<330).sort((a,c)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(c.x-m.x,c.y-m.y))[0]:null;
    if(som&&m.som!=som.id){m.som=som.id;vai('proc',{ax:som.x,ay:som.y,dur:6})}
    else if(is&&b.g<.5){if(Math.hypot(is.x-m.x,is.y-m.y)>16)andaC(D,m,is.x,is.y,vr[1],dt);else m.come=1;m.f='isca';if(b.d<20&&!p.hid&&!p.ante)m.al=1;continue}
    else if(ve){m.f='vela';const d=Math.hypot(ve.x-m.x,ve.y-m.y);if(d>26)andaC(D,m,ve.x,ve.y+10,vr[1]*1.15,dt);else{m.vt=(m.vt||0)+dt;m.vx=Math.cos(x.t*3);if(m.vt>7){m.vt=0;ev.push({k:'apaga',x:ve.x,y:ve.y,m});vai('proc',{ax:m.x,ay:m.y,dur:4})}}}
    else if(m.mem&&m.al>.38&&(m.f=='ronda'||m.f=='isca'||m.f=='vela')){vai('desc',{ax:m.mem[0],ay:m.mem[1]});ev.push({k:'desconfia',m,id:p.id})}
    else if(m.f=='isca'||m.f=='vela')vai('ronda',{sa:-1,esp:0});
    if(m.f=='desc'){m.vx=(m.ax-m.x)/60;m.vy=(m.ay-m.y)/60;if(m.t>1.1)vai('proc',{ax:m.ax,ay:m.ay,dur:TMC.proc[0]+rnd()*4})}
    if(m.f=='proc'){if(b.g>0&&m.mem&&m.memt>.45){m.ax=m.mem[0];m.ay=m.mem[1];m.ck=0}const ch=m.ck||andaC(D,m,m.ax,m.ay,vr[1]*k,dt);if(ch){m.ck=(m.ck||0)+dt;
      // procura: revista o esconderijo que voce ja gastou, e anda pelos cantos da sala
      const h=p.hid&&!p.ante?p:null,u=h&&(x.usos||{})[h.hk]||0;if(h&&perto<100&&(u>=3||h.visto)){if(perto>21)andaC(D,m,h.x,h.y,vr[1],dt);else{m.ab=(m.ab||0)+dt;if(m.ab-dt<=0)ev.push({k:'revista',id:p.id,m});if(m.ab>1.4){m.ab=0;ev.push({k:'pegou',id:p.id,m})}}}
      else{m.ab=0;if(m.ck>1.6){const s=S[salaC(D,m.x>>4,m.y>>4)]||S[1];m.ck=0;m.ax=(s.x+1+rnd()*(LP-2))*16;m.ay=(s.y+1+rnd()*(AP-2))*16;if(!passaC(D,m.ax>>4,m.ay>>4)){m.ax=s.cx*16+8;m.ay=s.cy*16+8}m.rt=null}}}
     if(m.t>(m.dur||8)&&!(m.ab>0)){m.ck=0;m.mem=null;if(m.cz){m.cz=0;vai('longe',{dur:TMC.longe[0]+rnd()*(TMC.longe[1]-TMC.longe[0]),sa:longeC(D,p,rnd)});ev.push({k:'desiste',m})}else vai('ronda',{sa:-1,esp:0})}}
    if(m.f=='ronda'){// o rastro de suor: quem fareja segue
     if(id=='goela'&&x.rastro&&(m.rf=(m.rf||0)-dt)<0){m.rf=.5;let z=null;for(const q of x.rastro)if(q.f>.25&&x.t-q.t<22&&q.t>(m.rq||-1)&&Math.hypot(q.x-m.x,q.y-m.y)<84&&(!z||q.t>z.t))z=q;if(z){m.rq=z.t;vai('proc',{ax:z.x,ay:z.y,dur:3.4})}}
     if(m.f=='ronda'){if(m.sa<0||!S[m.sa]||m.esp<0)Object.assign(m,{sa:proxC(D,m,p,x.runas||0,rnd,M),esp:TMC.longoT[0]+rnd()*TMC.longoT[1]});const s=S[m.sa];if(andaC(D,m,s.cx*16+8+((m.n*23)%30),s.cy*16+8,vr[0]*k,dt)){m.esp-=dt}}}
    if(perto<13&&!p.hid&&!p.ante&&p.inv<=0&&m.f!='longe'&&(b.v||b.g>0))m.al=1.1}}
  if(m.f!=f0)ev.push({k:'fase',m,de:f0})}
 return ev}
// para onde ele some: a sala mais longe de voce
const longeC=(D,p,rnd)=>{const S=D.salasC,a=Math.max(0,salaC(D,p.x>>4,p.y>>4)),d=distC(S,a),L=S.filter(s=>!s.ante).sort((q,z)=>d[z.n]-d[q.n]);return L[Math.floor(rnd()*Math.min(3,L.length))].n};
// a proxima sala da ronda: no comeco a duas portas de voce, depois de tres runas a uma
function proxC(D,m,p,run,rnd,M){const S=D.salasC,a=Math.max(0,salaC(D,p.x>>4,p.y>>4)),d=distC(S,a),q0=salaC(D,m.x>>4,m.y>>4),al=(run>2?1:2)+(M.length>1&&m.n?1:0),L=S.filter(s=>!s.ante&&s.n!=q0&&!M.some(z=>z!=m&&z.sa==s.n)).map(s=>[s.n,Math.abs(d[s.n]-al)+rnd()*2.2+(d[s.n]==0?1.4-run*.25:0)]).sort((a,b)=>a[1]-b[1]);return L.length?L[0][0]:1}
/* ---------- a visita: todos aplicam os mesmos eventos na mesma ordem ---------- */
const novoC=(id,seed,lidas=[],n=1)=>({id,n:0,seed:seed>>>0,ger:0,lidas:[...lidas],lut:'',pg:0,venc:0,fim:0,fimt:0,t:0,qt:n});
function aplicaC(s,e){s=JSON.parse(JSON.stringify(s));s.n++;const k=e.k;
 if(k=='runa'&&RUNK.includes(e.p)&&!s.lidas.includes(e.p)&&!s.venc){s.lidas.push(e.p);if(s.lidas.length>4&&!s.fim){s.fim=1;s.fimt=s.t}}
 if(k=='fim'&&!s.fim&&!s.venc){s.fim=1;s.fimt=s.t}
 if(k=='pego'&&!s.lut&&!s.venc){s.lut=e.id;s.pg++}
 if(k=='saiu'&&s.lut==e.id)s.lut='';
 if(k=='perd'){s.lut='';s.fora=1}
 if(k=='venc'){s.venc=1;s.fim=0;s.lut=''}
 return s}
const melhorC=(a,ia,b,ib)=>!a||b.n>a.n||b.n==a.n&&ib<ia;
/* ---------- cristais ---------- */
const cristais=d=>CASAS5.filter(k=>(d.cr||{})[k]),nCr=d=>cristais(d).length;
// quem ja venceu uma casa antes desta versao ganha o cristal dela
function migraCr(d){d.cr=d.cr||{};const v=d.cvv||{};for(const k of['goela','cortume','espiral'])if(v[k]>0)d.cr[k]=1;if(d.dpv>0)d.cr.orgao=1;return d}
if(typeof module!='undefined')module.exports={COVA,CASAS5,RUNK,RUNN,runaDe,OB,SALAS_P,plantaC,distC,salaC,passaC,visC,rotaC,senteC,cheiroC,olhaC,TMC,cicloC,donosC,andaC,mentesC,novoC,aplicaC,melhorC,cristais,nCr,migraCr,h33,LP,AP,PX,PY};
