'use strict';
/* ================= O SHOW: a luta com o DIRGEPIPE e uma cancao inteira. A forma esta em dread.js; aqui ficam arranjo, transformacao e palco ================= */
for(const k in CANC)for(const v of['','2']){const c=CANC[k];MELC['dp_'+k+v]={n:'O Último Fôlego',bpm:92,r:57+(c.tom||0),m:'menor',mel:v?c.m.map(vozB2):c.m,v:'voz',ch:c.ch}}
MELC.dread={n:'O Último Fôlego',bpm:92,r:57,m:'menor',mel:CANC.verso.m,v:'voz',ch:CANC.verso.ch};
const noShow=()=>!!(D&&D.m&&D.m.dread),showT=()=>D&&D.tr?tick-D.tr:-1,formaA=()=>D&&D.m&&D.m.esc?formaE(D.m.esc):FORMA,parteN=()=>{const b=R.now();return parteD(b?b.i+D.i0:D.bar||0,formaA())};
{const mo=monstro;monstro=function(m,id){const u=mo(m,id);if(m.esc)u.esc=m.esc;return u}}
function palcoD(){const s=DR&&DR.s;if(!s||!s.final||s.venc||D)return;const L=pessoasD().filter(p=>salaDe(p)!='salao'),vai=()=>{const[a,b]=munD(24,9);P.x=a;P.y=b;P.dir='r';cam.x=P.x;startDuel({id:'dread',k:'boss',boss:true,dread:1,seed:2,vz:1.6,lvl:Math.max(4,P.d.lvl)+1,x:P.x+110,y:P.y,name:NDP});if(D)UI.big(NDP)};
 const pr=()=>{if(P.d.dpc)return vai();P.d.dpc=1;Ten.para();Cut.play([{f:'ninho',t:'O banco do órgão ainda está quente. As teclas afundam sem ninguém tocar.'},{f:'regente',t:'Ele aprendeu a respirar pelos tubos. Agora quer o seu fôlego também.'}],vai)};
 if(D||R.on)return;
 // o solo e o ultimo trecho. Sem ele a cancao tem um buraco no meio
 if(!((P.d.dpt||{}).solo||{}).n||P.d.dpt.solo.q<50)return UI.dialog('O órgão','Falta um trecho: o solo. Aqui dentro ele espera você aprender.','Nada caça no salão. Ensaie com calma.',[['Aprender o solo',()=>{UI.close();ensaia('solo',()=>UI.toast('Agora você tem a música inteira. Toque o órgão quando quiser.','#8fe3c8'))}],['Ainda não',()=>UI.close()]],null);
 const ens=()=>UI.dialog('Ensaiar','Qual trecho?','O número é a sua média.',[...Object.keys(TRECHO).map(k=>[TRECHO[k].n+' · '+(((P.d.dpt||{})[k]||{}).q??'—'),()=>{UI.close();ensaia(k,()=>UI.toast('Está na mão.','#8fe3c8'))}]),['Voltar',()=>{UI.close();palcoD()}]],null);
 if(!L.length)return UI.dialog('O órgão','Tudo o que você treinou aqui embaixo, de uma vez.','Verso, subida, refrão e solo.',[['Tocar a música inteira',()=>{UI.close();pr()}],['Ensaiar um trecho',()=>{UI.close();ens()}],['Ainda não',()=>UI.close()]],null);
 if(L.length)return UI.dialog('O órgão',esc(L[0].s.n)+' ainda não chegou ao salão. Esta música foi escrita para dois.','Quem estiver perto entra junto na música.',[['Esperar',()=>UI.close()],['Tocar agora',()=>{UI.close();pr()}]],null);pr()}
/* a musica segura ele de pe: a vida nao passa do piso de cada parte. Assim a cancao sempre chega ao refrao final */
function segura(u,v){const c=parteN().chao*u.max;if(u.hp-v>=c)return v;if(!D.seg&&!D.cli&&!D.m.esc){D.seg=1;UI.toast('Ele só cai no refrão final. Leve a música até lá.','#8fe3ff')}return Math.max(0,u.hp-c)}
/* cordas iguais dividem a melodia: a segunda pessoa toca a terca de baixo */
const minhaVoz=()=>{const me=P.d.inst;if(me=='d')return'';const L=[Net.me,...allies().filter(a=>a.inst!='d').map(a=>a.id)].sort();return L.indexOf(Net.me)%2?'2':''};
{const cA=compasso,fA=fundo,bA=comeca,tA=termina,eA=acerta;
 compasso=function(i0){if(!noShow())return cA(i0);const i=i0+D.i0,pt=parteD(i,formaA()),C=chart('dp_'+pt.k+minhaVoz(),P.d.inst,Math.max(0,D.lv0+{intro:-1,verso:0,pre:.5,ref:1,queb:-1,solo:2,fim:1.5}[pt.k])),n=C[pt.i%C.length];let tp=pt.tp,lab='ATAQUE',col='#ffcf6b';
  if(tp=='T'){const q=vezD(pt.i,D.S.u.filter(u=>u.side=='h'&&!u.caiu).map(u=>u.id));if(q==Net.me){tp='A';lab='SEU SOLO';col='#ffe9a8'}else{const u=D.S.u.find(z=>z.id==q);return{notes:[],meta:{tp:'P',pt,q},label:q?'SOLO DE '+String(u?u.name:'').toUpperCase():'ELE TOCA',col:q?'#8fe3c8':'#ff5a9a'}}}
  if(tp=='P')return{notes:[],meta:{tp,pt},label:'OUÇA A PERGUNTA',col:'#5affd8'};if(tp=='S')return{notes:[],meta:{tp,pt},label:'IMÓVEL',col:'#5affd8'};
  if(tp=='D')return{notes:n.map(q=>({...q,0:q[0],1:q[1],2:q[2],red:1})),meta:{tp,pt},label:'DEFENDA',col:'#ff6a5a'};if(pt.k=='verso'||pt.k=='queb')lab='RESPONDA';if(pt.k=='ref')lab='REFRÃO';if(pt.k=='fim')lab='REFRÃO FINAL';return{notes:n,meta:{tp,pt},label:lab,col}};
 comeca=function(b){if(!noShow())return bA(b);const pt=b.meta.pt;D.bar=b.i+D.i0;if(!pt.i&&!(pt.volta&&pt.k=='fim'&&D.volta==pt.volta)){D.volta=pt.volta;UI.grade(pt.volta?'MAIS UMA VEZ':pt.nome.toUpperCase(),{intro:'#cbb8ff',verso:'#8fe3ff',pre:'#ffb45a',ref:'#ffe45c',queb:'#ff5a9a',solo:'#8fe3c8',fim:'#ffe45c'}[pt.k],'')}
  if(pt.k=='queb'&&!D.tr)vira2();if(!D.tr&&pt.n>4)D.tr=tick-9;D.cam=Math.max(D.cam||0,pt.k=='ref'?1:pt.k=='fim'?2:0);D.canta=b.meta.tp=='P'&&!b.meta.q?tick+16*b.st:0;
  const px=R.bars.find(q=>q.i==b.i+1);if(px&&px.meta&&px.meta.tp=='S'){Ten.inspira(Au.sfx,b.t+4*b.st,12*b.st,.5);D.puxa=tick}
  if(b.meta.tp=='P'){b.d0=0;b.gh=R.gh||0;return tela()}bA(b)};
 termina=function(b){if(!noShow())return tA(b);if(!D||D.fim)return;if(b.meta.tp=='P'){R.notes=R.notes.filter(n=>n.bar.i>b.i-3);R.bars=R.bars.filter(q=>q.i>b.i-3);return}const a=b.n?b.q/b.n:null,pt=b.meta.pt;tA(b);if(!D||D.fim)return;if(D.m.esc?provaE(b,a):(anotaP(pt.k,a),0))return;if(a!=null){const c=D.cam||0;D.cam=camadaD(c,a,pt.k=='ref'?1:pt.k=='fim'?2:0);if(Math.floor(D.cam)>Math.floor(c)&&PF.clarao)CLARAO={t:tick-.1,c:'#5affd8'}}};
 fundo=function(b){if(!noShow())return fA(b);banda17(b);return true}}
// quanto se acertou em cada trecho, e a luta curta: frase mal tocada custa vida, e ele cansa de esperar
function anotaP(k,a){if(a==null)return;const T=D.apt||(D.apt={}),q=k=='fim'?'ref':k;T[q]=T[q]||[0,0];T[q][0]+=a;T[q][1]++}
function provaE(b,a){anotaP(b.meta.pt.k,a);if(a!=null&&b.meta.tp=='A'&&a<.45){leva(foes()[0].at*.55*couro(eu()),foes()[0]);if(!D||D.fim)return 1}if(b.i+D.i0>=23){cai();return 1}return 0}
// o meio da luta: silencio, e ele cresce para dentro do chao
function vira2(){D.tr=tick;shake=14;grunhe({k:'boss',x:P.x+100,y:P.y},'grito',{perto:1,v:1.4});Ten.grito(Au.sfx,Au.t,2.4,.7);const[x,y]=posU('m0');for(let i=0;i<60;i++)parts.push({x:x+rnd(-40,40),y:y+rnd(-6,8),vx:rnd(-30,30),vy:rnd(-90,-20),c:pick(['#ff2a6a','#5affd8','#3a1420']),l:rnd(.5,1.6),g:70,z:2})}
/* ---------- arranjo: cinco camadas. Tocar bem acende, errar apaga ---------- */
function banda17(b){const pt=b.meta.pt,k=pt.k,tp=b.meta.tp,id='dp_'+k,S=MELO(id),n=S.mel.length,i=pt.i%n,t=b.t,s=b.st,B=s*4,ac=triad(id,i),o=Au.mus,g=P.d.inst!='d',L=D.cam||0,F=.46,r=Est.bx(ac),up=m=>{while(m<55)m+=12;while(m>77)m-=12;return m},A3=ac.map(up).sort((a,z)=>a-z),D0=(q,z,v)=>Au.drum(q,t+z*B,v*F*(g?1:.55),o),ref=k=='ref'||k=='fim',mel=songBars(id)[i];
 if(!g)for(let q=0;q<4;q++)Au.click(t+q*B,false);
 if(tp=='S'){// so o coracao, e um fio de corda esperando o erro
  for(const z of[0,2])Au.osc('sine',58,t+z*B,.2,.8,o,34),Au.osc('sine',50,t+z*B+.2,.2,.55,o,30);Est.cordas([A3[2]+12,A3[2]+13],t,B*3.6,.035,o);Est.sobeP(t+B*2,B*1.95,.24,o);return}
 orgao([r],t,B*3.8,k=='queb'?.2:.12,o);
 const canta=(v,x)=>{for(const[st,m,d]of mel)orgao(x?[m,m-12]:[m],t+st*s,d*s*.9,v,o,{so:.12})};
 if(k=='intro'){orgao(A3,t,B*3.8,.1+.03*pt.i,o,{at:B});Est.taiko(t,.7,o);if(pt.i>1){Est.taiko(t+B*2,.5,o,110);for(let q=0;q<8;q++)D0('hh',q/2,.4);Est.guita(r,t,B*3.8,.09,o,0)}if(pt.i>2){for(let q=0;q<4;q++)D0('tm',3+q/4,.8);Est.sobeP(t+B,B*2.9,.2,o)}for(const[st,m,d]of mel)Au.voz('voz',m,t+st*s,d*s*.9,.2,o);return}
 if(k=='queb'){for(const z of[0,2])Au.osc('sine',56,t+z*B,.26,.9,o,32);orgao([r+12,r+13],t,B*3.6,.09,o,{at:B,cai:-1});Au.nz(t+B*2,B*1.8,.12,'bandpass',800,o,3);if(tp=='P')canta(.3,1);else{for(const[st,m,d]of mel)Au.voz('sino',m,t+st*s,d*s,.22,o);if(L>=2)Est.cordas(A3,t,B*3.8,.1,o)}if(pt.i==3)Est.sobeP(t+B,B*2.9,.2,o);return}
 if(tp=='P'&&k!='solo'){// pergunta: a banda abre espaco e o orgao fala
  canta(.34,1);Est.taiko(t,.6,o);Est.taiko(t+B*2,.4,o,108);for(let q=0;q<4;q++)D0('hh',q+.5,.5);if(L>=2)for(let q=0;q<8;q++)Est.guita(r,t+q*B/2,B*.4,.06,o,1);return}
 if(k=='pre'){const c=(pt.i+1)/4;for(let q=0;q<4;q++)D0('bd',q,.8);const N=pt.i>0?16:8;for(let q=0;q<N;q++)D0('sn',q*4/N,(.22+.5*c*q/N)*(q%2?.8:1));for(let q=0;q<8;q++){Est.guita(r+(q>5?1:0),t+q*B/2,B*.42,.085,o,q%4!=0);Est.arco(A3[q%3]+(pt.i>0?12:0),t+q*B/2,B/2,.05+.03*c,o)}Est.coral(A3,t,B*3.8,.07+.08*c,o);if(L>=2)Est.metal([A3[0],A3[2]],t+B*2,B*1.8,.12*c,o);for(const[st,m,d]of mel)Au.voz('sopro',m,t+st*s,d*s*.9,.16,o);return}
 // verso, refrao e solos: a mesma base, cada vez mais cheia
 const G=[[0,.5,0],[.5,.25,1],[.75,.25,1],[1,.5,1],[1.5,.5,0],[2,.25,1],[2.25,.25,1],[2.5,.5,0],[3,.5,1],[3.5,.5,0]],H=[[0,1.4,0],[1.5,.5,0],[2,1,0],[3,.45,1],[3.5,.5,0]];
 for(const z of[0,1.5,2,3.5])Au.osc('triangle',f0(r),t+z*B,.6*B,.27,o);D0('bd',0,.85);D0('bd',2,.8);if(L>=1||ref){D0('bd',pt.i%2?1.5:.75,.6);D0('bd',2.5,.6);D0('sn',1,.8);D0('sn',3,.85);for(const[z,d,a]of ref?H:G)Est.guita(r+(pt.i%4==3&&z>=3?1:0),t+z*B,d*B*.94,a?.07:.095,o,a)}else D0('sn',2,.5);
 for(let q=0;q<8;q++)D0('hh',q/2,q%2?.32:.5);if(ref&&L>=2)for(let q=0;q<8;q++)D0('bd',q/2+.25,.4);if(L>=2||ref)for(let q=0;q<8;q++)Est.arco(A3[[0,1,2,1,0,2,1,2][q]],t+q*B/2,B/2,q%2?.045:.065,o);
 if(L>=3||ref){Est.coral(ref?A3:[A3[0],A3[2]],t,B*3.8,ref?.13:.075,o);Est.cordas([r+12,A3[2]],t,B*3.8,.06,o)}if(L>=3){Est.taiko(t,.5,o);Est.taiko(t+B*2.5,.32,o,110)}if(L>=4&&pt.i%2){Est.metal([A3[0],A3[2]],t+B*2,B*.9,.1,o);Est.metal([A3[1],A3[2]],t+B*3,B*.9,.12,o)}
 if(ref&&pt.i%4==0||k=='verso'&&!pt.i)Au.drum('cy',t,.42,o);if(ref&&pt.i%4==3||pt.fim){for(let q=0;q<4;q++)D0(q<2?'sn':'tm',3+q/4,.75);Est.sobeP(t+B*2,B*1.95,.12,o)}
 if(tp=='D')orgao([r+12,r+13],t+B*2,B*1.7,.12,o,{at:.3,cai:-2});
 if(tp=='P'){// solo dele, ou de quem toca ao seu lado
  if(b.meta.q)for(const[st,m,d]of mel)Est.guita(m,t+st*s,d*s*.9,.1,o,0);else for(const[st,m,d]of mel)for(let q=0;q<d/2;q++)orgao([m+[0,7,12,3][q%4]],t+(st+q*2)*s,s*1.7,.24,o,{at:.01,so:.06});return}
 for(const[st,m,d]of mel){Au.voz(ref?'sopro':S.v,m,t+st*s,d*s*.88,g?.2:.26,o);if(ref&&L>=2)Est.guita(m,t+st*s,d*s*.9,.05,o,0);if(k=='fim')Est.metal([m],t+st*s,d*s*.9,.07,o)}}
/* ---------- no palco ---------- */
function dreadPalco(x,X,Y,T,fl,an){const u=showT(),c=D.canta>tick&&!an.an?{an:'atk',q:.5+.12*Math.sin(tick*7)}:an,fx=fl?'white':'';if(u<0){const p=D.puxa&&tick-D.puxa<2.4?1+.12*Math.sin((tick-D.puxa)/2.4*Math.PI/2):1;mob(x,'dread',X,Y,T,{h:98*p,tint:fx?['#ffc0d8',.375]:null,...c});return}
 const k=clamp(u/2.4,0,1),e=k*k*(3-2*k),sq=1+Math.sin(u*16)*.05*(1-k);if(k<1){const a=x.globalAlpha;x.save();x.translate(X,Y);x.scale(1/sq,sq);x.globalAlpha=a*(1-e);mob(x,'dread',0,0,T,{h:98+e*30,al:a*(1-e),tint:['#ff2a6a',.25+.5*k]});mob(x,'dread2',0,0,T,{h:70+e*56,al:a*e});x.restore();return}mob(x,'dread2',X,Y,T,{h:126,tint:fx?['#ffc0d8',.375]:null,...c})}
{
 const dB=drawBattle;drawBattle=function(x,L,t){dB(x,L,t);if(!noShow())return;const u=showT(),b=R.now(),bp=b?((Au.t-b.t)/(b.st*4)%1+1)%1:0,pt=parteN(),up=u<0?.18:clamp(.18+u/3.4,0,1);
  // tubos que brotam do chao do salao, um por um, e respiram no tempo da musica
  for(let i=0;i<11;i++){const q=clamp(up*1.6-Math.abs(i-5)*.09,0,1);if(q<=0)continue;const X=ex()+(i-5)*23-6,Y=P.y-34-(i%2)*7,H=(112-Math.abs(i-5)*9)*q*(1+.035*(1-bp)*(u>0?1:0)+.02*Math.sin(t*1.7+i));L.push([Y-20,3,X,Y,()=>tuboD(x,X,Y,H,6.2-Math.abs(i-5)*.35,u>0?'#5a3a58':'#3f4a5c',(D.canta>tick?.34:.1)+.1*(1-bp)*(pt.k=='ref'||pt.k=='fim'?1:.3)),{r:0}])}}}
const ecoC=mk(1,1);
{const gT=golpesTela;golpesTela=function(x,w,h,t){if(noShow()&&CLARAO&&tick-CLARAO.t<.28)CLARAO=null;/* aqui o claro branco cansaria: o rastro ja marca o golpe */gT(x,w,h,t);if(!noShow())return;const leve=PF.nit=='leve',Q=PF.tremor?1:.3,pt=parteN(),b=R.now(),bp=b?((Au.t-b.t)/(b.st*4)%1+1)%1:0,am={intro:.15,verso:.35,pre:.55,ref:.7,queb:1.9,solo:1.1,fim:1}[pt.k];D.am=lerp(D.am||0,am,.02);const a=D.am*Q;x.setTransform(1,0,0,1,0,0);
  if(!leve){// a sala respira junto com o tempo; na quebra, as paredes derretem
   const N=36,sh=Math.ceil(h/N);x.globalAlpha=1;for(let i=0;i<N;i++){const y=i*sh,u=i/N,off=(Math.sin(u*7+t*1.15)+.5*Math.sin(u*17-t*.8))*a*h*.0065*(1.15-u*.6);if(Math.abs(off)>.6)x.drawImage(cv,0,y,w,sh,off,y,w,sh)}
   // rastro: o quadro anterior volta maior e mais fraco
   if(D.am>.6){const W2=Math.round(w/3),H2=Math.round(h/3);if(ecoC.width!=W2){ecoC.width=W2;ecoC.height=H2}else{const z=1.05+.02*Math.sin(t*.7);x.globalAlpha=clamp((D.am-.5)*.24,0,.34)*Q;x.globalCompositeOperation='lighten';x.drawImage(ecoC,w/2-w*z/2,h*.45-h*z*.45,w*z,h*z)}const e=ecoC.getContext('2d');e.globalAlpha=.5;e.drawImage(cv,0,0,W2,H2)}}
  // cor que gira devagar, uma volta a cada meio minuto. Nada pisca
  const cor=clamp((D.am-.3)*.22,0,.26);if(cor>.01){const g=x.createLinearGradient(0,0,w,h),q=t*12;g.addColorStop(0,`hsl(${(q+165)%360} 90% 55%)`);g.addColorStop(.5,`hsl(${(q+265)%360} 80% 40%)`);g.addColorStop(1,`hsl(${(q+330)%360} 90% 55%)`);x.globalCompositeOperation='soft-light';x.globalAlpha=cor*2.2;x.fillStyle=g;x.fillRect(0,0,w,h)}
  if(b&&b.meta.tp=='S'){x.globalCompositeOperation='source-over';x.globalAlpha=.5;x.fillStyle='#020608';x.fillRect(0,0,w,h)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
/* placar da cancao: em que parte estamos e quantas camadas a banda acendeu */
{const hB=furtHud;furtHud=function(h,w,H,t){hB(h,w,H,t);if(!noShow()||D.fim)return;const pt=parteN(),top=H-Math.min(H*.36,300)-14,Y=top-20,X=w*.06;h.save();h.textAlign='left';h.font='22px "Jersey 15",monospace';h.lineWidth=4;h.strokeStyle='#130b16';let a=X;formaA().forEach((p,i)=>{const L=p.b*7+4,on=i==pt.n;h.fillStyle='#130b16cc';h.fillRect(a,Y+4,L-3,9);h.fillStyle=i<pt.n?'#8a7ab0':on?'#ffe45c':'#3c3454';h.fillRect(a+1.5,Y+5.5,(L-6)*(on?(pt.i+1)/p.b:1),6);if(on){h.strokeText(p.n+(pt.volta?' ×'+(pt.volta+1):''),a,Y);h.fillStyle='#ffe9a8';h.fillText(p.n+(pt.volta?' ×'+(pt.volta+1):''),a,Y)}a+=L});
  const x0=w*.44;h.strokeText('Banda',x0,Y+12);h.fillStyle='#cbb8d0';h.fillText('Banda',x0,Y+12);for(let i=0;i<5;i++){const on=(D.cam||0)>=i;h.fillStyle='#130b16';h.fillRect(x0+56+i*17,Y+12-6-i*4,13,8+i*4);h.fillStyle=on?['#8fe3ff','#8fe3c8','#ffe45c','#ffb45a','#ff5a9a'][i]:'#3c3454';h.fillRect(x0+58+i*17,Y+12-4-i*4,9,4+i*4)}h.restore()}}
/* ---------- depois ---------- */
const TEOR=[['Pergunta e resposta','No verso, ele tocava e você repetia. É assim que músicos conversam: a mesma frase, outra voz.'],['Tensão e descanso','A subida terminava num acorde que pede para continuar. O refrão cai no acorde de casa, e por isso alivia.'],['Silêncio','O compasso imóvel não era vazio. Parar junto faz o golpe seguinte parecer maior.'],['Modulação','O refrão final é o mesmo, dois semitons acima. A mão muda pouco, a emoção muda muito.']];
const teoria=()=>TEOR.map(q=>`<p style="margin:8px 0"><b>${q[0]}.</b> ${q[1]}</p>`).join('');
{const eW=endWin;endWin=function(m,...r){if(!m.dread||m.esc)return eW(m,...r);const d=P.d,n=d.dpv=(d.dpv||0)+1;if(n<2)eW(m,...r);else{eW({...m,show:1},...r);give('ess',3);loot(makeGear(pick(['inst','manto','amuleto']),m.lvl+1,Math.random,d.inst,rint(1,3)))}evD({k:'venc'});step();const f=()=>{if(!P||D||Cut.on)return;if(R.on||UI.open)return setTimeout(f,1500);UI.dialog('O que você acabou de tocar',teoria(),'Fica guardado no Caderno, em Chefes.',[['Entendi',()=>UI.close()]],null)};if(n<2)setTimeout(f,14000)};
 const pB=UI.p_best;UI.p_best=function(e){pB.call(UI,e);if(this.lo!='3'||!(P.d.dpv||P.d.dpr))return;const b=e.querySelector('.pb');if(b)b.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:12px"><h3>DIRGEPIPE</h3><p>Mora embaixo de ${NCID}. Puxa o ar, grita e corre sem ver direito: só acha quem se mexe, quem erra a nota e quem está na frente.</p>${P.d.dpv?'<h3>A música que você venceu</h3>'+teoria():'<p class="dim">Vença para guardar aqui a música dele.</p>'}</div>`)}}
