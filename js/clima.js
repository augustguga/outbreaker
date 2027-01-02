'use strict';
/* ================= CLIMA E MEMORIA DA TERRA =================
   Cada bioma tem o seu tempo. Ele sai do dia e da hora do mundo: quem joga junto ve a mesma coisa no mesmo lugar.
   Chega com aviso, muda o que voce ve, ouve e gasta, e vai embora. A terra tambem guarda o que voce fez nela (WM.data.nat) */
const HORAS=6,CLIT={0:[['chuva',.16],['temporal',.09],['vento',.12]],1:[['neblina',.24],['chuva',.1],['temporal',.08]],2:[['neblina',.26],['chuva',.13],['temporal',.08]],3:[['areia',.3],['vento',.1]],4:[['nevasca',.32],['vento',.1]],5:[['sangue',.3],['neblina',.1]],6:[['esporos',.3],['chuva',.14]],7:[['areia',.26]],9:[['dourada',.26],['chuva',.12]]};
const CLIN={chuva:{n:'Chuva',i:'nuvem',c:'#9ac8f0',av:'O ar pesou. Vem chuva.',d:'Abafa seus passos e o seu cheiro. Apaga tocha sem abrigo.',r:'Fique embaixo de uma árvore ou perto do fogo para a tocha não apagar.'},
 temporal:{n:'Temporal',i:'nuvem',c:'#8ab0ff',av:'O céu fechou. Vem temporal.',d:'Raio, vento e muita água. Ninguém ouve você, e a tocha não dura sem abrigo.',r:'Procure uma copa ou um fogo. Entre um clarão e outro, é a melhor hora para se mover.'},
 vento:{n:'Ventania',i:'sopro',c:'#cfd8c8',av:'O vento virou.',d:'Abafa seus passos.',r:'Bom momento para passar perto de quem caça pelo som.'},
 neblina:{n:'Neblina',i:'sopro',c:'#c8d0e0',av:'A neblina está subindo do chão.',d:'Esconde você. E esconde o que está lá fora.',r:'Ande devagar e escute.'},
 areia:{n:'Tempestade de areia',i:'sopro',c:'#e8c890',av:'O horizonte sumiu. Vem areia.',d:'Você anda mais devagar, mas ninguém vê nem ouve você direito.',r:'Espere atrás de um fogo ou aproveite para atravessar.'},
 nevasca:{n:'Nevasca',i:'floco',c:'#dff0ff',av:'O vento parou. Na Serra isso é aviso.',d:'Anda mais devagar, apaga a tocha e o frio tira sua lucidez. Cobre suas pegadas.',r:'Procure fogo.'},
 sangue:{n:'Chuva de sangue',i:'nuvem',c:'#ff6a6a',av:'O céu ficou cor de carne.',d:'Mancha a cabeça: a lucidez cai aos poucos. Abafa seus passos.',r:'Fique perto do fogo ou saia do Carmesim.'},
 esporos:{n:'Noite de esporos',i:'floco',c:'#8af0e0',av:'Os cogumelos se abriram todos de uma vez.',d:'A luz dos esporos acalma: sua lucidez sobe.',r:'Aproveite.'},
 dourada:{n:'Garoa dourada',i:'nuvem',c:'#ffe0a0',av:'A luz ficou parada no ar.',d:'Fecha feridas devagar.',r:'Aproveite.'}};
/* o sorteio: dia, pedaco do dia e bioma. As duas primeiras partes do primeiro dia sao sempre limpas */
function climaEm(dia,h,b,s,hash=hash2){const T=CLIT[b];if(!T||dia<=1&&h<2)return'';const noite=h>=3;let r=hash(dia*HORAS+h,b,(s%99991)+1601);for(const[k,p]of T){const q=p*(k=='neblina'&&noite?1.35:k=='esporos'?noite?1.9:0:k=='dourada'?noite?0:1.4:1);if(r<q)return k;r-=q}return''}
const CLI={k:'',a:0,p:'',av:0,t:0,to:0};
// quem esta abrigado: casa, fogo perto ou copa de arvore logo acima
const abrigo=()=>P.safe||!!nearFire(P.x,P.y,70)||[[0,0],[1,0],[-1,0],[0,1],[1,1],[-1,1],[0,2]].some(([i,j])=>[1,2,10,45,46].includes(W.o((P.x>>4)+i,(P.y>>4)+j)));
const climaV=()=>CLI.a>.3&&(CLI.k=='nevasca'||CLI.k=='areia')&&!P.safe&&!inDun(P.y>>4)?1-.14*CLI.a:1;
function climaTick(dt){const m=WM.data,dun=inDun(P.y>>4);if((CLI.t-=dt)<0){CLI.t=.5;const u=m.time*HORAS,h=Math.floor(u),b=dun?-1:W.biome(P.x>>4,P.y>>4),s=W.seed;CLI.q=dun?'':climaEm(m.day,h,b,s);const p=h+1<HORAS?climaEm(m.day,h+1,b,s):climaEm(m.day+1,0,b,s),falta=(h+1-u)*DAY/HORAS;
   if(!dun&&p&&p!=CLI.q&&falta<16&&CLI.p!=p+h&&!D&&!R.on&&!Cut.on){CLI.p=p+h;CLI.av=tick+16;UI.toast(CLIN[p].av,CLIN[p].c);Au.nz(Au.t,3.4,.3,'bandpass',420);Amb.raj=1}}
 const q=CLI.q||'';if(q!=CLI.k){CLI.a=Math.max(0,CLI.a-dt/5);if(CLI.a<=0){CLI.k=q;CLI.to=0}}else if(q)CLI.a=Math.min(1,CLI.a+dt/9);
 if(!CLI.k||CLI.a<.5||dun||D||R.on){CLI.to=Math.max(0,CLI.to-dt);return}const d=P.d,ab=abrigo();
 if(!ab){if(CLI.k=='nevasca'&&d.san>25)d.san-=dt*.9*CLI.a;if(CLI.k=='sangue'&&d.san>25)d.san-=dt*.5*CLI.a}
 if(CLI.k=='esporos')d.san=Math.min(100,d.san+dt*.7);if(CLI.k=='dourada')d.hp=Math.min(stats().hp,d.hp+dt*.6);
 if(P.toc&&!ab&&(CLI.k=='chuva'||CLI.k=='temporal'||CLI.k=='nevasca'||CLI.k=='sangue')&&!temR(d,'lanterna')){const o=CLI.to;CLI.to+=dt;if(o<7&&CLI.to>=7)UI.toast('A tocha está cedendo. Procure uma árvore ou um fogo.','#ffb45a');if(CLI.to>(CLI.k=='temporal'?12:18)){CLI.to=0;apaga(CLI.k=='nevasca'?'O vento levou a chama':'A chuva apagou a tocha')}}else CLI.to=Math.max(0,CLI.to-dt*2)}
/* ---------- a memoria da terra: cortar e matar demais num lugar cala os bichos e chama coisa pior; em paz, a mata volta ---------- */
const natK=(x,y)=>Math.floor(x/48)+','+Math.floor(y/48),natV=(x=P.x>>4,y=P.y>>4)=>{const m=WM&&WM.data.nat;return m&&m[natK(x,y)]||0};
function natMexe(x,y,v){const m=WM.data.nat??={},k=natK(x,y),a=m[k]||0,b=clamp(a+v,0,1);if(b<.02)delete m[k];else m[k]=Math.round(b*1000)/1000;if(a<.55&&b>=.55)UI.toast('A mata ficou quieta. Nenhum pássaro. Alguma coisa reparou em você.','#c9b4ff')}
// toda manha: a terra descansa, e parte do que foi cortado brota de novo, longe de quem mora ali
function natDia(){const m=WM.data.nat||{};for(const k in m){m[k]=Math.round((m[k]-.16)*1000)/1000;if(m[k]<.02)delete m[k]}
 const T=[1,2,7,10,11,9],L=[];for(const k in W.edits){if(!/^-?\d+,-?\d+$/.test(k))continue;const[cx,cy]=k.split(',').map(Number),e=W.edits[k];if(inDun(cy*16))continue;let mora=0,c=[];for(const i in e){const q=e[i];if(!q)continue;if(q[1]>0&&!T.includes(q[1])||q[2]||q[0]!=null)mora=1;else if(q[1]===0&&q[0]==null)c.push(+i)}if(mora||!c.length||Math.hypot(cx*16+8-(P.x>>4),cy*16+8-(P.y>>4))<30)continue;const v=natV(cx*16+8,cy*16+8);
  for(const i of c){const x=cx*16+(i&15),y=cy*16+(i>>4),o=W.base(x,y)[1];if(T.includes(o)&&Math.random()<.34*(1-v))L.push([x,y,o])}}
 for(const[x,y,o]of L.slice(0,60))W.set(x,y,null,o);return L.length}
{const fT=furtivoTick;furtivoTick=function(dt,b){fT(dt,b);if(!P||!WM)return;climaTick(dt);const k=CLI.a>.4?CLI.k:'';if(k=='areia'||k=='nevasca')P.som*=.55;else if(k=='vento'||k=='temporal')P.som*=k=='vento'?.7:.6;if(CLI.dia==null||CLI.mu!=WM.id){CLI.dia=WM.data.day;CLI.mu=WM.id}else if(WM.data.day>CLI.dia){CLI.dia=WM.data.day;if(Net.host())natDia()}};
 const e0=expo;expo=function(){const v=e0(),k=CLI.a>.4&&!inDun(P.y>>4)?CLI.k:'';return v*(k=='neblina'?.6:k=='areia'||k=='nevasca'?.65:1)};
 const c0=chop;chop=function(x,y,o,tr){const a=W.o(x,y);c0(x,y,o,tr);if(a==o&&W.o(x,y)!=o&&!inDun(y))natMexe(x,y,o==1||o==10||o==2?.035:.012)};
 const w0=endWin;endWin=function(m,...a){if(!inDun(P.y>>4)&&m&&!m.boss&&!m.cova)natMexe(P.x>>4,P.y>>4,.06);return w0(m,...a)};
 const s0=spawn;spawn=function(){s0();if(!inDun(P.y>>4)&&night()>.4&&natV()>.55&&Math.random()<.5)s0()};
 const E0=estados;estados=function(){const L=E0(),k=CLI.k;if(k&&CLI.a>.4&&!inDun(P.y>>4)){const C=CLIN[k];L.push({k:'clima',i:C.i,c:C.c,bad:k=='nevasca'||k=='sangue'?1:0,n:C.n,d:C.d,r:C.r})}if(natV()>.55&&!inDun(P.y>>4))L.push({k:'terra',i:'folh',c:'#b08a70',bad:1,n:'Terra ferida',d:'Você cortou e matou demais aqui. Os bichos sumiram, e à noite vem mais coisa.',r:'Saia e deixe a mata em paz por uns dias. Ela volta.'});return L};
 const C0=cenarioN;cenarioN=function(e){const o=C0(e);if(!running||e.gruta||e.vesp||e.lar)return o;const k=CLI.k,a=CLI.a*(e.casa?.3:1)*(e.camp?.6:1)*(e.toca?.25:1)*(e.luta?.5:1),s=(q,v)=>o[q]=Math.min(1.3,Math.max(o[q],v*a));if(k=='vento'||k=='temporal'){s('vento',1);s('folhas',.7)}if(k=='areia'){s('vento',1.2);s('gelo',.35)}if(k=='nevasca'){s('vento',1);s('gelo',1.2)}if(k=='neblina'){o.vento*=1-.6*a;o.folhas*=1-.7*a}
  // antes do tempo virar, e na terra ferida, os bichos se calam
  if(CLI.av>tick||k=='areia'||k=='nevasca'||natV()>.55)o.grilos=o.manha=0;return o};
 const S0=soltosN;soltosN=function(e){const L=S0(e);return running&&(CLI.av>tick||natV()>.55)&&!e.gruta&&!e.lar?L.filter(q=>['graveto','mato','range2','gota','gelo','seco','lobo'].includes(q[0])):L}}
Object.assign(ESTD,{nuvem:'...........|....###....|..##o###...|.#oo######.|.#########.|###########|...........|..#..#..#..|.#..#..#...|..#..#..#..|...........',
 sopro:'...........|.....###...|....#...#..|........#..|.#######...|...........|#########..|.........#.|......#..#.|.......##..|...........',
 floco:'.....#.....|..#.###.#..|...#.#.#...|.#..###..#.|..#######..|.#..###..#.|...#.#.#...|..#.###.#..|.....#.....|...........|...........'});
/* ---------- o tempo na tela ---------- */
{const v0=evTela;evTela=function(x,w,h,t){v0(x,w,h,t);const a=CLI.a,k=CLI.k;if(a<.02||!k||inDun(P.y>>4))return;const s=SC,cX=cam.x*s*.9,cY=cam.y*s*.9,md=(v,m)=>(v%m+m)%m;x.save();x.setTransform(1,0,0,1,0,0);
  if(k=='neblina'){const gl=A.glow('#aab4c8'),W0=w*1.6,H0=h*1.6;for(let i=0;i<20;i++){const r=h*(.34+.34*hash2(i,1,81)),X=md(hash2(i,2,81)*W0+t*(9+hash2(i,3,81)*20)-cX,W0)-w*.3,Y=md(hash2(i,4,81)*H0-cY,H0)-h*.3,d=Math.hypot(X-w/2,(Y-h/2)*1.2)/h;x.globalAlpha=a*.6*clamp(d*1.7-.2,0,1);x.drawImage(gl,X-r*1.5,Y-r*.7,r*3,r*1.4)}}
  if(k=='areia'||k=='nevasca'){const nv=k=='nevasca',gr=x.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,h*.95);gr.addColorStop(0,nv?'rgba(210,226,245,.10)':'rgba(190,140,80,.14)');gr.addColorStop(1,nv?'rgba(214,228,246,.62)':'rgba(176,124,66,.66)');x.globalAlpha=a;x.fillStyle=gr;x.fillRect(0,0,w,h);x.strokeStyle=nv?'#ffffff':'#f0d09a';x.lineCap='round';for(const[n,v,l,e,al]of[[90,1500,46,1.4,.34],[46,2300,90,2.2,.22]]){x.lineWidth=e;x.globalAlpha=a*al*(.75+.25*Math.sin(t*1.7));x.beginPath();for(let i=0;i<n;i++){const W0=w+240,X=md(hash2(i,n,82)*W0-t*v*(.8+hash2(i,2,82)*.5)-cX,W0)-120,Y=md(hash2(i,3,82)*h+(nv?t*190:t*40)+Math.sin(t*2+i)*16-cY,h);x.moveTo(X,Y);x.lineTo(X+l,Y-l*(nv?.2:.06))}x.stroke()}}
  if(k=='esporos'||k=='dourada'){x.globalCompositeOperation='lighter';const gl=A.glow(k=='esporos'?'#6af0e0':'#ffd890');for(let i=0;i<46;i++){const X=md(hash2(i,1,83)*(w+80)+Math.sin(t*.5+i)*40-cX,w+80)-40,Y=md(hash2(i,2,83)*(h+80)+(k=='esporos'?-1:1)*t*(14+hash2(i,3,83)*22)-cY,h+80)-40,r=s*(1.2+hash2(i,4,83)*2.4);x.globalAlpha=a*(.35+.45*Math.sin(t*1.4+i*2)**2);x.drawImage(gl,X-r,Y-r,r*2,r*2)}}
  if(k=='sangue'){x.globalAlpha=a*.16;x.fillStyle='#8a0a18';x.fillRect(0,0,w,h)}x.restore()}}
