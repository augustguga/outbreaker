'use strict';
/* ================= PALCOS: toda luta acontece num cenario pintado. ECHOMAW, DRUMHIDE e HYPNOGOAT tem show proprio (js/shows.js):
   corpo que se transforma, banda propria, poder e tela que entorta. A pista das notas nunca entorta ================= */
Object.assign(FRM,{"gorge":[332,269,186.0,251.0,84,47,19,314,258],"gorge2":[332,269,186.0,251.0,84,47,19,314,258],"flayling":[309,156,169.5,138.0,40,63,16,284,152],"flayling2":[441,390,239.0,372.0,96,77,47,415,385],"hypnogoat":[277,375,163.5,357.0,104,77,7,251,364],"hypnogoat2":[351,402,182.0,384.0,116,37,11,326,391]});
{
const VS={e:0,c:0,o:0};
for(const k in SHOW){const S=SHOW[k];BST[k]={n:S.n,r:2,b:S.b,show:1,h:{gorge:70,flayling:34,hypnogoat:84}[k],m:[2.6,.82,1.1,1,1.4],el:S.el,wk:fracoDe(S.el),rs:S.el,bh:'cacador',v:'grave',bpm:S.bpm,mo:S.m,mel:S.canc.verso.m.join('|'),d:S.poder};
 for(const p in S.canc){const C=S.canc[p];MELC[k+'_'+p]={n:S.peca,bpm:S.bpm,r:S.r+(C.tom||0),m:C.esc||S.m,mel:C.m,ch:C.ch,v:'sopro'}}
 MELC[k]={...MELC[k+'_verso'],get bpm(){return S.bpm*balancoS(S,(R.bi||0)+(D?D.i0||0:0),D&&D.tr)}}}
/* cenario de cada lugar: [arquivo, onde comeca o chao, cores do ar] */
const CEN={floresta:[.7,['#a8c8ff','#6a5a9a']],pantano:[.655,['#d8e07a','#5a7a2a']],ossario:[.64,['#ffe0a0','#b07ae0']],neve:[.6,['#ffffff','#a8d0ff']],carmesim:[.665,['#ff7a6a','#a01830']],fungos:[.65,['#7affe0','#c07aff']],cripta:[.635,['#ffb060','#8a7aa8']],cortume:[.62,['#ffb08a','#d8301a']],espiral:[.73,['#ff5a7a','#5affd8']]},IMF={};
const fundoIm=k=>IMF[k]||(IMF[k]=Object.assign(new Image(),{src:'assets/fundos/'+k+'.webp?'+VERS}));
const cenaDe=()=>{const S=meu();if(S)return S.fundo;if(naVesp())return'espiral';if(inDun(P.y>>4))return'cripta';return['floresta','floresta','pantano','ossario','neve',W.evil=='cor'?'fungos':'carmesim','fungos','ossario','floresta','fungos'][W.biome(P.x>>4,P.y>>4)]||'floresta'};
const noPalco=()=>!!D&&!D.m.dread;
const meu=()=>{const S=D&&D.m&&SHOW[D.m.k]||null;return S&&D.m.esc?showE(S,D.m.esc):S},parteA=()=>{const S=meu(),b=R.now();return parteS(S,b?b.i+D.i0:D.bar||0)},trP=()=>D&&D.tr?tick-D.tr:-1;
/* ---------- partitura para cada instrumento e nivel ---------- */
const CT={};
function carta(S,k,inst,lv){const id=S.k+'_'+k,q=id+inst+Math.round(lv*2);if(CT[q])return CT[q];const torto=S.torto&&k!='fim';return CT[q]=songBars(id).map((b,i)=>{const L=b.filter(n=>entraS(S,k,n[0],lv));
 if(inst=='d')return L.map(([s,,,g])=>[s,torto?(s==0?'bd':s==6||s==12?'sn':g>4?'tm':'hh'):s%8==0?'bd':s%8==4?'sn':g>4?'tm':'hh']);
 const I=INS[inst],op=I.o,mx=inst=='u'?(lv<6?3:7):(lv<4?3:5);if(inst!='g'&&lv>=9&&(k=='ref'||k=='fim')&&i%2==0){const c=chordOf(id,i,inst);if(c)return(torto?[0,6,12]:[0,8]).map(s=>[s,c])}
 const o=[];for(const[s,m0]of L){let B=null;for(const sh of[0,12,-12,24,-24]){const m=m0+sh;op.forEach((z,j)=>{const f=m-z;if(f<0||f>mx)return;const c=f+(sh?(lv<4?1:3)*Math.abs(sh)/12:0)+(inst=='u'&&!j?1:0);if(!B||c<B.c)B={c,str:op.length-j,f}})}if(B)o.push([s,B.str,B.f])}return o})}
const ROT={P:['ELE CANTA','#ff9ab0'],G:['ELE ENGOLIU: OUÇA AO CONTRÁRIO','#d8e07a'],E:['TOQUE AO CONTRÁRIO','#d8e07a'],C:['CORRA','#ff7a5a'],O:['OLHE E GUARDE','#5affd8'],M:['DE MEMÓRIA','#5affd8'],D:['DEFENDA','#ff6a5a']};
window.carta=carta;
{const cA=compasso,fA=fundo,bA=comeca,tA=termina,feA=fere,mA=marcaFase,tlA=tela;
 marcaFase=f=>{if(!meu())mA(f)};
 tela=function(){tlA();const S=meu(),e=$('#dls');if(S&&e)e.textContent=S.peca+' · '+S.poder};
 compasso=function(i0){const S=meu();if(!S)return cA(i0);const i=i0+D.i0,pt=parteS(S,i),C=carta(S,pt.k,P.d.inst,Math.max(0,D.lv0+({intro:-1,ref:1,fim:1.5,fuga:1}[pt.k]||0))),n=C[pt.i%C.length],q=pt.tp,r=ROT[q];
  if('PGO'.includes(q))return{notes:[],meta:{tp:'P',q,pt,gh:n},label:r[0],col:r[1]};
  if('DC'.includes(q))return{notes:n.map(z=>({...z,0:z[0],1:z[1],2:z[2],red:1})),meta:{tp:'D',q,pt},label:r[0],col:r[1]};
  return{notes:n,meta:{tp:'A',q,pt,oc:q=='M'?1:0},label:r?r[0]:pt.k=='ref'?'REFRÃO':pt.k=='fim'?'REFRÃO FINAL':'ATAQUE',col:r?r[1]:'#ffcf6b'}};
 comeca=function(b){const S=meu();if(!S)return bA(b);const{pt,q}=b.meta;D.bar=b.i+D.i0;if(!pt.i&&!(pt.volta&&pt.volta==D.volta)){D.volta=pt.volta;UI.grade(pt.volta?'MAIS UMA VEZ':pt.nome.toUpperCase(),S.cor[0],'')}
  if(pt.k=='queb'&&!D.tr)muda();D.cam=Math.max(D.cam||0,pt.k=='ref'?1:pt.k=='fim'?2:0);D.q=q;D.qt=tick;
  if(b.meta.tp=='P'){b.d0=0;b.gh=R.gh||0;D.canta=tick+16*b.st;return tela()}bA(b);if(q=='C')D.off.m0={t:tick,k:-1}};
 termina=function(b){const S=meu();if(!S)return tA(b);if(!D||D.fim)return;if(b.meta.tp=='P'){R.notes=R.notes.filter(n=>n.bar.i>b.i-3);R.bars=R.bars.filter(q=>q.i>b.i-3);return}const a=b.n?b.q/b.n:null,{pt,q}=b.meta;tA(b);if(!D||D.fim)return;if(D.m.esc&&provaE(b,a)||a==null)return;D.cam=camadaD(D.cam||0,a,pt.k=='ref'?1:pt.k=='fim'?2:0);const t=foes()[0];
  if(q=='E'||q=='M'){if(a>=.8){UI.grade(q=='E'?'DEVOLVIDO':'DE CABEÇA',S.cor[0],'golpe dobrado');fere('m0',t.max*.012,1);bate(t.el,'m0',1,1)}else if(a<.45){D.cam=0;UI.toast(q=='E'?'Ele engoliu a banda. Acerte para trazer de volta.':'Você se perdeu na espiral. A banda sumiu.',S.cor[0]);leva(t.at*.3,t)}}
  if(q=='C'){const m=D.mat||1;D.mat=matilha(m,a);D.at0=D.at0||t.at;t.at=D.at0*(1+.12*(D.mat-1));if(D.mat!=m)txt(P.x+90,P.y-70,D.mat>m?'mais um':'um a menos',D.mat>m?'#ff7a5a':'#8fe3a0',1)}};
 // a cancao sempre chega ao refrao final: cada parte tem um piso de vida
 fere=function(id,v,cr,tp){const S=meu();if(S&&D&&!D.fim&&S.k!=null){const u=foes().find(q=>q.id==id),p=parteA();if(!u||u.hp<=0)return;D.fase=2;v=Math.min(v*p.f,u.hp-p.chao*u.max);if(v<=0)return}return feA(id,v,cr,tp)};
 fundo=function(b){const S=meu();if(!S)return fA(b);({gorge:bGorge,flayling:bFlay,hypnogoat:bHypno})[S.k](b,ctxB(S,b));return true}}
{const mA=monstro;monstro=function(m,id){const u=mA(m,id);if(!m.boss&&!m.reg&&SHOW[m.k]){u.gdm=100;if(!u.gd)u.gd=100;if(m.esc){u.esc=m.esc;u.gdm=u.gd=0}}return u};
 const sA=startDuel;startDuel=function(m,o={}){if(m&&!m.boss&&!m.reg&&SHOW[m.k]&&!o.ms)o={...o,ms:[m]};fundoIm(m&&SHOW[m.k]?SHOW[m.k].fundo:'floresta');return sA(m,o)};
 const fcA=fecha;fecha=function(){if(D)soltaBus(D.bus);VS.e=VS.c=VS.o=0;return fcA()}}
function muda(){D.tr=tick;shake=14;grunhe({k:D.m.k,x:P.x+100,y:P.y},'grito',{perto:1,v:1.3});const[x,y]=posU('m0'),c=meu().cor;for(let i=0;i<70;i++)parts.push({x:x+rnd(-34,34),y:y-rnd(0,70),vx:rnd(-60,60),vy:rnd(-90,10),c:pick(c),l:rnd(.5,1.7),g:60,z:2})}
/* ---------- a banda de cada um. Tudo passa por uma saida propria: a barriga abafa, a valsa gira de um ouvido ao outro ---------- */
function saida(S){if(D.bus)return D.bus;const c=Au.ctx,i=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():c.createGain();i.type='lowpass';i.frequency.value=18000;g.gain.value={gorge:1.1,flayling:.9,hypnogoat:1.2}[S.k];i.connect(g);g.connect(p);p.connect(Au.mus);const b=D.bus={i,g,p,c};if(S.torto&&p.pan){const l=c.createOscillator(),k=c.createGain();l.frequency.value=.11;k.gain.value=.38;l.connect(k);k.connect(p.pan);l.start();b.l=l}return b}
function soltaBus(b){if(!b)return;setTimeout(()=>{if(b.l)b.l.stop();b.p.disconnect()},2500)}
function ctxB(S,b){const{pt,q}=b.meta,id=S.k+'_'+pt.k,i=pt.i%S.canc[pt.k].m.length,ac=triad(id,i),g=P.d.inst!='d',up=m=>{while(m<55)m+=12;while(m>77)m-=12;return m},B=b.st*4,o=saida(S).i,t=b.t;return{S,pt,q,k:pt.k,i,ac,g,o,t,s:b.st,B,L:D.cam||0,r:Est.bx(ac),A3:ac.map(up).sort((a,z)=>a-z),mel:songBars(id)[i],bat:(n,z,v)=>Au.drum(n,t+z*B,v*.46*(g?1:.5),o),ref:pt.k=='ref'||pt.k=='fim'}}
const conta4=(c)=>{if(!c.g)for(let q=0;q<4;q++)Au.click(c.t+q*c.B,false)};
/* ECHOMAW: tudo grave e lento. A tuba e a garganta; o tambor, o passo */
function bGorge(b,c){const{pt,q,k,i,ac,o,t,s,B,L,r,A3,mel,bat,ref}=c,F=saida(c.S).i.frequency,tuba=(v,d=0)=>{for(const[st,m,z]of mel){Est.metal([m+d],t+st*s,z*s*.92,v,o);Au.osc('sine',f0(m+d<40?m+d:m+d-12<28?m+d:m+d-12),t+st*s,z*s*.9,v*1.1,o)}},osso=(z,v)=>Au.voz('osso',76+((z*7)|0)%9,t+z*B,.1,v,o);conta4(c);
 Au.osc('sine',f0(r<33?r+12:r),t,B*1.7,.5,o,f0(r<33?r+12:r)*.94);Au.osc('sine',f0(r<33?r+12:r),t+B*2,B*1.7,.4,o,f0(r<33?r+12:r)*.94);Au.nz(t+B*2,B*1.9,.05,'lowpass',420,o);
 if(q=='G'){// desce pela garganta: a banda abafa e ele devolve virado
  F.cancelScheduledValues(t);F.setValueAtTime(9000,t);F.exponentialRampToValueAtTime(420,t+B*.5);F.setValueAtTime(520,t+B*3.2);F.exponentialRampToValueAtTime(18000,t+B*4);Au.osc('sine',210,t,.7,.7,Au.sfx,36);for(let n=0;n<14;n++)Au.osc('sine',90+hash2(n,i,4)*160,t+B*(.2+hash2(n,i,5)*3.4),.09,.16,Au.sfx,240+hash2(n,i,6)*300);for(const[st,m,z]of mel){Est.metal([m+12],t+st*s,z*s*.92,.42,o);Au.voz('grave',m+12,t+st*s,z*s*.9,.5,Au.mus)}Est.taiko(t,.8,Au.mus);return}
 if(k=='intro'){tuba(.2+.04*pt.i);Est.taiko(t,.9,o);if(pt.i>1){Est.taiko(t+B*2.5,.55,o,110);Est.coral([A3[0]-12,A3[2]-12],t,B*3.8,.16,o);for(const z of[1.5,3,3.5])osso(z,.12)}if(pt.i==3){for(let n=0;n<4;n++)Est.taiko(t+B*(3+n/4),.4+n*.12,o,112);Est.sobeP(t+B,B*2.9,.2,o)}return}
 if(q=='P'){for(const[st,m,z]of mel){Au.voz('voz',m+12,t+st*s,z*s*.95,.4,o);Est.metal([m],t+st*s,z*s*.9,.3,o)}for(const z of[0,2])Au.osc('sine',52,t+z*B,.3,.9,o,30);Est.cordas([A3[0],A3[0]+1],t,B*3.8,.07,o);return}
 if(q=='D'){for(const z of[0,1,2,3])Est.taiko(t+z*B,z?.6:.95,o,z%2?108:92);Est.metal([r+12,r+13],t,B*1.8,.24,o);Est.metal([r+12,r+13],t+B*2,B*1.8,.26,o);Est.arco(A3[0],t+B*3,B/2,.1,o);Est.arco(A3[0]+1,t+B*3.5,B/2,.12,o);return}
 if(k=='pre'){const u=(pt.i+1)/4;for(let n=0;n<8;n++){Est.taiko(t+n*B/2,(.25+.5*u*n/8),o,96+n*4);Est.arco(A3[n%3],t+n*B/2,B/2,.05+.05*u,o);Est.arco(A3[n%3]+12,t+n*B/2+B/4,B/2,.03+.04*u,o)}Est.coral(A3,t,B*3.8,.1+.12*u,o);tuba(.22);if(pt.i==3)Est.sobeP(t+B,B*2.95,.26,o);return}
 // verso, espelho e refrao
 Est.taiko(t,.95,o);Est.taiko(t+B*2.5,.55,o,110);bat('bd',0,.9);if(L>=1||ref){Est.guita(r,t,B*2.4,.12,o,0);Est.guita(r+(ref?0:1),t+B*2.5,B*1.4,.1,o,0);bat('sn',2,.95)}else bat('sn',2,.5);
 if(q=='E')for(const[st]of mel)Est.taiko(t+st*s,.5,o,124);if(L>=2||ref){for(let n=0;n<8;n++)bat('hh',n/2,n%2?.3:.5);bat('bd',1.75,.5);Est.cordas([r+12,A3[1],A3[2]],t,B*3.8,.13,o)}for(const z of[1.5,3.25])osso(z,.08);
 if(L>=3||ref)Est.coral(ref?A3:[A3[0]-12,A3[2]-12],t,B*3.8,ref?.24:.14,o);if(L>=4||k=='fim')for(let n=0;n<8;n++)Est.arco(A3[[0,1,2,1][n%4]],t+n*B/2,B/2,.075,o);
 if(ref){if(pt.i%4==0)Au.drum('cy',t,.6,o);for(const[st,m,z]of mel){Est.metal([m+12],t+st*s,z*s*.94,.3,o);Est.metal([m],t+st*s,z*s*.94,.2,o);if(k=='fim')Est.guita(m+12,t+st*s,z*s*.92,.09,o,0)}if(pt.i%4==3){for(let n=0;n<4;n++)Est.taiko(t+B*(3+n/4),.5+n*.12,o,120);Est.sobeP(t+B*2,B*1.95,.16,o)}}else tuba(q=='E'?.16:.24)}
/* DRUMHIDE: agudo, seco e rapido. Na corrida so restam ossos e um coracao */
function bFlay(b,c){const{pt,q,k,i,o,t,s,B,L,r,A3,mel,bat,ref}=c,A5=A3.map(m=>m+12),clique=(z,v,m=88)=>{Au.voz('osso',m,t+z*s,.06,v,o)};conta4(c);
 if(q=='C'){for(let n=0;n<16;n++)if(n%2==0||n>7&&hash2(n,pt.i,3)<.7)clique(n,.1+.1*(n%4==0)+n*.004,84+((n*5+pt.i)%7));for(const z of[0,.35,2,2.35])Au.osc('sine',z%1?50:58,t+z*B,.18,.8,o,32);for(const[st,m]of mel)Est.arco(m,t+st*s,s*2.5,.12,o);Est.cordas([r+12,r+13],t,B*3.6,.06,o);Est.sobeP(t+B*2,B*1.95,.16,o);return}
 if(q=='P'){Au.osc('sine',56,t,.4,.9,o,28);for(const[st,m,z]of mel){Au.voz('voz',m,t+st*s,z*s*.95,.4,o);Au.voz('voz',m+1,t+st*s,z*s*.95,.2,o)}Au.nz(t,B*3.6,.1,'bandpass',1900,o,4);return}
 const base=(f)=>{for(let n=0;n<16;n++)Est.arco(A3[[0,2,1,2,0,2,1,0][n%8]],t+n*s,s*1.5,(n%4?.05:.085)*f,o)};
 if(k=='intro'){for(let n=0;n<8;n++)clique(n*2,.16+(n%4==0)*.1,80+(n*3)%8);if(pt.i>0)base(.7+.2*pt.i);for(const[st,m,z]of mel)Est.arco(m,t+st*s,z*s*.7,.16,o);if(pt.i>1){for(const z of[0,1,2,3])bat('bd',z,.8)}if(pt.i==3){for(let n=0;n<8;n++)bat('sn',2+n/4,.35+n*.08);Est.sobeP(t,B*3.9,.2,o)}return}
 for(const z of[0,.5,1,1.5,2,2.5,3,3.5])Au.osc('triangle',f0(r),t+z*B,.4*B,.2,o);bat('bd',0,.85);bat('bd',2,.8);bat('bd',1.5,.55);bat('sn',1,.75);bat('sn',3,.8);for(let n=0;n<8;n++)bat('hh',n/2,n%2?.3:.48);
 if(k=='pre'){const u=(pt.i+1)/4;base(.8+u*.5);for(let n=0;n<(pt.i>1?16:8);n++)bat('sn',n*4/(pt.i>1?16:8),.2+.4*u*n/16);Est.coral(A3,t,B*3.8,.1+.1*u,o);for(const[st,m,z]of mel)Est.metal([m-12],t+st*s,z*s*.9,.13+.08*u,o);Est.guita(r,t,B*3.8,.08,o,0);return}
 if(q=='D'){Est.metal([A3[0],A3[0]+1],t,B*.8,.2,o);Est.metal([A3[0],A3[0]+1],t+B*2,B*.8,.22,o);Est.taiko(t,.7,o);Est.taiko(t+B*2,.7,o,108);base(1);return}
 base(ref?.75:1);if(L>=1||ref)for(const[z,d,a]of ref?[[0,1.4,0],[1.5,.5,0],[2,1.4,0],[3.5,.5,0]]:[[0,.5,1],[.5,.25,1],[.75,.25,1],[1,.5,1],[1.5,.5,1],[2,.5,1],[2.5,.25,1],[2.75,.25,1],[3,.5,1],[3.5,.5,1]])Est.guita(r,t+z*B,d*B*.94,a?.075:.09,o,a);
 if(L>=2||ref)Est.cordas([A3[0],A3[2]],t,B*3.8,.08,o);if(L>=3||ref)Est.coral(A3,t,B*3.8,ref?.16:.08,o);if(L>=4||k=='fim')for(let n=0;n<8;n++)bat('bd',n/2+.25,.38);if(ref||L>=4)Est.taiko(t,.55,o);
 if(pt.i%4==0)Au.drum('cy',t,ref?.5:.3,o);if(pt.i%4==3&&k!='fuga')for(let n=0;n<4;n++)bat(n<2?'sn':'tm',3+n/4,.7);
 for(const[st,m,z]of mel){if(ref){Est.cordas([m],t+st*s,z*s*.95,.17,o);Est.metal([m-12],t+st*s,z*s*.92,.14,o);if(k=='fim')Est.guita(m,t+st*s,z*s*.9,.07,o,0)}else Au.voz('sopro',m,t+st*s,z*s*.85,.2,o);
  // a matilha repete a frase um tempo depois
  if(k=='fuga'){Est.arco(m-12,t+(st+4)*s,z*s*.8,.13,o);if(L>=2)Est.arco(m,t+(st+8)*s,z*s*.8,.08,o)}}}
/* HYPNOGOAT: valsa em 6+6+4. Caixinha de musica em cima, corda que escorrega embaixo */
function bHypno(b,c){const{pt,q,k,i,ac,o,t,s,B,L,r,A3,mel,bat,ref}=c,PU=[0,6,12],cx=(v)=>[0,2,4,6,8,10,12,14].forEach((z,n)=>Au.voz('sino',A3[[0,1,2,0,1,2,1,2][n]]+12,t+z*s,s*2,v*(z%6?.7:1),o)),liso=(m,v,d=1)=>{const g=Au.osc('sine',f0(m),t,B*4,v,o,f0(m+d))};conta4(c);
 if(k=='fim'){saida(c.S).g.gain.setTargetAtTime(.95,t,.05);// o chao parou: quatro tempos iguais
  if(pt.i%4==0)Au.drum('cy',t,.55,o);bat('bd',0,.95);bat('bd',2,.9);bat('bd',1.5,.5);bat('sn',1,.9);bat('sn',3,.95);for(let n=0;n<8;n++){bat('hh',n/2,n%2?.35:.55);Est.arco(A3[[0,1,2,1][n%4]],t+n*B/2,B/2,.085,o)}for(const z of[0,1,2,3])Au.osc('triangle',f0(r),t+z*B,B*.9,.26,o);Est.guita(r,t,B*1.9,.11,o,0);Est.guita(r,t+B*2,B*1.9,.11,o,0);Est.coral(A3,t,B*3.8,.2,o);Est.taiko(t,.8,o);for(const[st,m,z]of mel){Est.metal([m],t+st*s,z*s*.94,.24,o);Est.cordas([m+12],t+st*s,z*s*.95,.12,o);Au.voz('sino',m+12,t+st*s,z*s,.1,o)}if(pt.i%4==3){for(let n=0;n<4;n++)bat('tm',3+n/4,.7);Est.sobeP(t+B*2,B*1.95,.14,o)}return}
 Au.osc('triangle',f0(r),t,s*5.4,.34,o);Au.osc('sine',f0(r),t,s*5.6,.3,o);
 if(q=='O'){// ele canta; a caixinha para para ouvir
  for(const[st,m,z]of mel){Au.voz('voz',m,t+st*s,z*s*.96,.42,o);Est.cordas([m],t+st*s,z*s*.96,.1,o);if(D.tr){Au.voz('voz',m+4,t+st*s,z*s*.9,.14,o);Au.voz('voz',m-5,t+st*s,z*s*.9,.14,o)}}Est.cordas([A3[0]-12],t,B*3.8,.09,o);for(const z of PU)Au.pluck(r+12,t+z*s,.2,1,o);return}
 if(q=='M'){for(const z of PU){Au.pluck(r+12,t+z*s,.24,1,o);Est.taiko(t+z*s,z?.3:.5,o,z?120:96)}liso(A3[0]-12,.1,1);Est.cordas([A3[2]+12],t,B*3.8,.04,o);return}
 cx(k=='intro'?.13:.1);for(const z of[6,12])for(const m of A3)Au.pluck(m,t+z*s,.13,.9,o);Est.taiko(t,.55,o);
 if(k=='intro'){for(const[st,m,z]of mel)Au.voz('sopro',m,t+st*s,z*s*.9,.2,o);if(pt.i>1)Est.cordas([A3[0],A3[2]],t,B*3.8,.1,o);if(pt.i==3)Est.sobeP(t+B,B*2.9,.16,o);return}
 if(k=='pre'){const u=(pt.i+1)/4;liso(A3[0],.1+.08*u,3);liso(A3[2],.08+.06*u,-3);for(let n=0;n<8;n++)Est.arco(A3[n%3]+(n%2?12:0),t+n*2*s,s*2,.06+.05*u,o);for(const z of PU)Est.taiko(t+z*s,.5+.3*u,o,100);Est.coral(A3,t,B*3.8,.1+.12*u,o);for(const[st,m,z]of mel)Est.metal([m-12],t+st*s,z*s*.9,.14+.08*u,o);if(q=='D')Est.cordas([A3[0]+12,A3[0]+13],t,B*3.8,.07,o);return}
 if(L>=1||ref){bat('bd',0,.85);bat('sn',1.5,.6);bat('sn',3,.7);Est.guita(r,t,s*5.6,.095,o,0);Est.guita(r,t+6*s,s*5.6,.075,o,1);Est.guita(r,t+12*s,s*3.6,.085,o,1)}if(L>=2||ref){for(let n=0;n<8;n++)bat('hh',n/2,n%3?.28:.48);Est.cordas([A3[0],A3[1]],t,B*3.8,.1,o)}
 if(L>=3||ref)Est.coral(ref?A3:[A3[0],A3[2]],t,B*3.8,ref?.2:.1,o);if(ref){Est.taiko(t+6*s,.4,o,110);Est.taiko(t+12*s,.5,o,116);if(pt.i%4==0)Au.drum('cy',t,.5,o)}if(q=='D'){Est.metal([A3[0],A3[0]+1],t+6*s,s*5,.16,o);Est.metal([A3[0],A3[0]+1],t+12*s,s*3.6,.2,o)}
 for(const[st,m,z]of mel){if(ref){Est.metal([m],t+st*s,z*s*.94,.22,o);Est.cordas([m+12],t+st*s,z*s*.95,.1,o)}else{Au.voz('sopro',m,t+st*s,z*s*.9,.22,o);Est.cordas([m],t+st*s,z*s*.92,.09,o)}}}
/* ---------- palco: cenario pintado, monstro vivo ---------- */
const eco=mk(1,1),ESP=(()=>{const c=mk(640,640),x=c.getContext('2d');x.translate(320,320);for(let b=0;b<4;b++){x.beginPath();for(let i=0;i<=260;i++){const a=i/260*TAU*2.2+b*TAU/4,r=6*Math.pow(1.0155,i)*1.0;x[i?'lineTo':'moveTo'](Math.cos(a)*r*.98,Math.sin(a)*r*.98)}for(let i=260;i>=0;i--){const a=i/260*TAU*2.2+b*TAU/4+.42,r=6*Math.pow(1.0155,i);x.lineTo(Math.cos(a)*r*.98,Math.sin(a)*r*.98)}x.fillStyle='#fff';x.fill()}return c})();
const tinge=(c,cor)=>{const o=mk(c.width,c.height),x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,c.width,c.height);return o},ESPV=tinge(ESP,'#ff2a4a'),ESPC=tinge(ESP,'#5affd8'),ESPN=tinge(ESP,'#ffe9d8');

function monstroNoPalco(x,S,X,Y,t,an,fl,s,w){const u=trP(),b=R.now(),bp=b?((Au.t-b.t)/(b.st*4)%1+1)%1:0,pul=b?Math.pow(1-bp,3):0,canta=D&&D.canta>tick&&!an.an,ti=fl?['#ffd8c8',.375]:null,K=S.k,k2=K+'2',des=(k,h,xx,yy,o={})=>mob(x,k,xx,yy,o.t??t,{h,tint:ti,...an,...o});
 if(canta)an={an:'atk',q:.46+.12*Math.sin(tick*5)};
 const corpo=(k,h,xx,yy,o)=>{if(K=='gorge'){const g=1+.03*pul;x.save();x.translate(xx,yy);x.scale(g,2-g);des(k,h,0,0,o);x.restore()}else if(K=='hypnogoat'){const pu=b?(Au.t-b.t)/b.st:t*4,fz=b?Math.sin((pu<6?pu/6:pu<12?(pu-6)/6:(pu-12)/4)*Math.PI):Math.sin(t*2),lado=b&&(pu>=6&&pu<12)?-1:1;x.save();x.translate(xx+fz*lado*5,yy-3-fz*3);x.rotate(fz*lado*.05);des(k,h,0,0,o);x.restore()}else des(k,h,xx,yy,o)};
 if(K=='flayling'){const n=D?D.mat||1:1,cor=D&&D.q=='C'&&b&&b.meta.q=='C',bx=u<0?0:Math.sin(t*1.7)*10;if(cor&&!an.an)an={an:'walk'};
  for(let i=1;i<n;i++){const a=i*1.9+t*(cor?1.4:.25),xx=X+Math.cos(a)*(34+i*5)+(cor?Math.sin(t*5+i*2)*24:0),yy=Y-4+Math.sin(a)*9;x.globalAlpha*=.92;mob(x,'flayling',xx,yy,t+i*.37,{h:30,...(cor?{an:'walk'}:{}),r:Math.cos(a+1.6)>0&&!cor})}
  if(u<0){const xx=X+(cor?Math.sin(t*4.4)*30-14:0);des('flayling',S.h[0],xx,Y+2,{an:an.an,q:an.q,t:t*(cor?1.6:1)});return}
  const k=clamp(u/2,0,1),e=k*k*(3-2*k);if(k<1){for(let i=0;i<5;i++){const a=i*TAU/5+u*6,d=(1-e)*46;x.globalAlpha=1-e;mob(x,'flayling',X+Math.cos(a)*d,Y-46*e+Math.sin(a)*d*.5,t*2+i,{h:44,an:'walk'})}x.globalAlpha=e}const pulo=Math.abs(Math.sin((b?bp:t)*Math.PI))*7;des('flayling2',S.h[1]*(.6+.4*e),X+bx+6,Y-pulo+4,{an:an.an=='walk'?'idle':an.an,q:an.q,t:t*(cor?3:1.4)});x.globalAlpha=1;return}
 if(u<0)return corpo(K,S.h[0],X,Y,{an:an.an,q:an.q});
 const k=clamp(u/2.4,0,1),e=k*k*(3-2*k),a0=x.globalAlpha;if(k<1){x.globalAlpha=a0*(1-e);corpo(K,S.h[0]+(S.h[1]-S.h[0])*e,X,Y,{al:a0*(1-e),tint:[S.cor[1],.375]});corpo(k2,S.h[0]+(S.h[1]-S.h[0])*e,X,Y,{al:a0*e});x.globalAlpha=a0}else corpo(k2,S.h[1],X,Y,{an:an.an,q:an.q})}
// fora da luta, a prova usa PALCO.solo para mostrar um monstro parado
{const ff=folhaFx;folhaFx=function(x,k,X,Y,l,u,al=1){return ff(x,k,X,Y,l,u,al*(noPalco()?.58:1))}}/* o clarao do golpe nao pode esconder o monstro */
const PALCO=window.PALCO={solo:null,desenha:null,gol:0};
const dW=draw;draw=function(){return noPalco()||PALCO.solo?cena18():dW()};
function cena18(){const w=cv.width,h=cv.height,x=cx,t=tick,S=meu()||(PALCO.solo?SHOW[PALCO.solo]:null)||SEM,H=hud.height,cn=PALCO.solo&&!D?S.fundo:cenaDe(),CE=CEN[cn],W2=hud.width,q=h/H,luta=!!D,topo=(H-Math.min(H*.36,300)-14)*q,chao=luta?topo-h*.03:h*.84,s=luta?h/205:h/170,cx0=luta?w*.3:w*.36,ox=cx0-P.x*s,oy=chao-(P.y+4)*s,base=()=>x.setTransform(s,0,0,s,ox+jx,oy+jy),jx=(Math.random()-.5)*shake*PF.tremor*s*.5,jy=(Math.random()-.5)*shake*PF.tremor*s*.5,sc0=SC,z0=cam.z;
 cam.x=P.x+(w/2-cx0)/s;cam.y=P.y+4-(chao-h/2)/s;cam.z=1;SC=s;const b=R.now(),pt=luta&&S.k?parteA():null,bp=b?((Au.t-b.t)/(b.st*4)%1+1)%1:0,pul=b?Math.pow(1-bp,2):0,leve=PF.nit=='leve',Q=PF.tremor?1:.35,forte=pt&&(pt.k=='ref'||pt.k=='fim'),tr=trP()>=0;
 const vai=(k,v,m=.05)=>VS[k]=lerp(VS[k],v,m);vai('e',luta&&D.q=='G'&&b&&b.meta.q=='G'?1:tr&&S.k=='gorge'?.24:0,.045);vai('c',luta&&b&&b.meta.q=='C'?1:0,.08);vai('o',luta&&b&&'OM'.includes(b.meta.q)?1:forte?.55:luta?.22:.12,.03);
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.imageSmoothingEnabled=true;x.fillStyle='#07050a';x.fillRect(0,0,w,h);
 {const im=fundoIm(cn),fr=CE[0],lin=chao-h*(luta?.05:.09),z=Math.max(w/1600*1.09,lin/(fr*900)*1.02),iw=1600*z,ih=900*z;if(im.complete&&im.naturalWidth){x.save();x.translate(w/2,lin);if(S.k=='hypnogoat'&&luta){const g=pt.k=='fim'?0:Math.sin(t*.55)*(tr?.05:.028)*Q;x.rotate(g);x.scale(1.06,1.06)}if(S.k=='gorge')x.scale(1+.006*pul,1+.012*Math.sin(t*1.1)+.01*pul);x.drawImage(im,-iw/2+Math.sin(t*.13)*w*.012,-fr*ih,iw,ih);x.restore();if(!inDun(P.y>>4)&&!S.k){const n=night();if(n<.6){x.globalCompositeOperation='soft-light';x.fillStyle=`rgba(255,226,180,${.5*(1-n)})`;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}if(blood()){x.globalCompositeOperation='multiply';x.fillStyle='#ff7a6a';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}}}
  const g=x.createLinearGradient(0,lin,0,h);g.addColorStop(0,'rgba(7,5,10,0)');g.addColorStop(1,'rgba(7,5,10,.94)');x.fillStyle=g;x.fillRect(0,lin,w,h-lin)}
 const mx=(P.x+(luta?128:88))*s+ox,my=chao-(S.h?S.h[tr?1:0]:60)*s*.55;
 if(S.k=='hypnogoat'){// a espiral abre atras da cabeca
  const R0=h*(.62+.3*VS.o),gx=mx,gy=chao-S.h[0]*s*.74,vel=pt&&pt.k=='fim'?.06:.5;x.save();x.translate(gx,gy);x.globalCompositeOperation='screen';x.rotate(t*vel);x.globalAlpha=(pt&&pt.k=='fim'?.1:.1+.34*VS.o)*(1+.25*pul);x.drawImage(ESPV,-R0,-R0,R0*2,R0*2);if(tr){x.rotate(-t*vel*2.3);x.globalAlpha*=.6;x.drawImage(ESPC,-R0*.8,-R0*.8,R0*1.6,R0*1.6)}x.restore()}
 if(S.k=='flayling'&&luta){// tendoes esticados do monstro ate as paredes; tremem com a batida
  x.save();x.lineCap='round';for(let i=0;i<11;i++){const a=-Math.PI*(.06+.088*i)+Math.sin(t*.3+i)*.03,l=w*.8,ex1=mx+Math.cos(a)*l,ey1=my+Math.sin(a)*l,am=(3+9*pul*(forte?1.5:1)+(tr?5:0))*q*Q;x.beginPath();for(let k=0;k<=18;k++){const u=k/18,o=Math.sin(u*Math.PI)*Math.sin(t*(26+i*3)+u*9)*am;x[k?'lineTo':'moveTo'](mx+(ex1-mx)*u-Math.sin(a)*o,my+(ey1-my)*u+Math.cos(a)*o)}x.globalAlpha=.16+.2*pul+(tr?.14:0);x.strokeStyle=i%3?'#a81e1a':'#e08a6a';x.lineWidth=(1+(i%3)*1.1)*q;x.stroke()}x.restore()}
 base();const sh=(X,r,al)=>{x.globalAlpha=al;x.drawImage(A.glow('#000000'),X-r,P.y+4-r*.3,r*2,r*.6);x.globalAlpha=1};
 if(luta){drawP(x,S,t,s,w,sh,base)}else{const X=P.x+88;sh(X,52,.8);monstroNoPalco(x,S,X,P.y+4,t,PALCO.gol>t?{an:'atk',q:1-(PALCO.gol-t)/1.1}:{},0)}
 if(luta)battleFx(x);x.setTransform(1,0,0,1,0,0);
 // faiscas e brilhos
 x.globalCompositeOperation='lighter';for(const p of parts)if(!p.s){const a=p.x*s+ox,c=p.y*s+oy,r=(p.z||1)*s*(p.z?2.2:1.4);x.globalAlpha=clamp(p.l*2,0,1)*(p.z?1:.75);x.drawImage(A.glow(p.c),a-r,c-r,r*2,r*2)}
 for(let i=0;i<22;i++){const X=(hash2(i,1,7)*w*1.1+Math.sin(t*.4+i)*30*q-t*8*q*hash2(i,3,7))%w,Y=chao-((hash2(i,2,7)*h+t*(10+16*hash2(i,4,7))*q)%(h*.8)),r=(3+hash2(i,5,7)*6)*q;x.globalAlpha=.3+.3*Math.sin(t*1.3+i*2);x.drawImage(A.glow(CE[1][i%2]),(X+w)%w-r,Y-r,r*2,r*2)}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(luta){if(S.k)psico(x,w,h,t,{S,mx,my,q,topo,chao,pul,forte,tr,leve,Q,pt,b});base();golpesLuz(x,t);x.setTransform(1,0,0,1,0,0);if(CLARAO&&S.k)CLARAO=null;golpesTela(x,w,h,t);
  const g=x.createLinearGradient(0,topo-h*.02,0,h);g.addColorStop(0,'rgba(7,5,10,0)');g.addColorStop(.2,'rgba(7,5,10,.72)');g.addColorStop(1,'rgba(7,5,10,.95)');x.fillStyle=g;x.fillRect(0,topo-h*.02,w,h)}
 {const g=x.createRadialGradient(w/2,h*.45,h*.42,w/2,h*.45,w*.66);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,w,h)}
 $('#vig').style.opacity=draw.o=0;const fear=1-P.d.san/100;if(luta&&fear>.4){x.fillStyle=`rgba(60,4,20,${(fear-.4)*.5})`;x.fillRect(0,0,w,h)}if(luta){const nn=near;near=null;overlay(NOMES,(a,b)=>[(a*s+ox)/q,(b*s+oy)/q],W2,H,true);near=nn}else hx.clearRect(0,0,W2,H);SC=sc0;cam.z=z0};
const SEM={cor:['#ffd27a','#a8692a']};let NOMES=[];
/* quem esta no palco. Show desenha o proprio monstro; os outros usam o desenho de sempre, com sombra que se mexe sozinha */
{const dB=drawBattle;drawBattle=function(x,L,t){const S=meu();if(!S)return dB(x,L,t);const n=L.length;dB(x,L,t);for(let i=L.length-1;i>=n;i--)if(L[i][5]&&L[i][5].r==17&&!L[i][5].name)L.splice(i,1);
 const u=foes()[0],ko=D.fx.find(f=>f.k=='ko'&&f.id==u.id),[X0,Y]=posU(u.id),X=X0+offX(u.id)*(S.k=='flayling'?1.5:1),al=ko?clamp((1.6-(tick-ko.t0))/.5,0,1):1;if(al>0&&(u.hp>0||ko))L.push([Y+3,3,X,Y,()=>{x.globalAlpha=al;monstroNoPalco(x,S,X,Y+4,t,gesto(u.id),D.flash[u.id]>tick);x.globalAlpha=1},{r:S.k=='flayling'&&trP()<0?28:42}])}}
function drawP(x,S,t,s,w,sh,base){const L=[];drawBattle(x,L,t);const b=R.on&&R.now(),beat=b?(Au.t-b.t)/(b.st*4):t*1.6,i=P.d.inst,kit=i=='d'&&R.on;L.push([P.y+4,3,P.x,P.y,()=>hero(x,P.x,P.y+4,{key:heroKey(P.d.look,i),dir:'r',t,id:'me',vx:0,vy:0,dist:0,st:P.hurt>0?'hurt':'play',act:P.hurt>0?1-P.hurt/.32:0,inst:i,beat,playing:R.on,kit}),{r:12}]);L.sort((a,b)=>a[0]-b[0]);
 for(const e of L)if(e[5].r)sh(e[2],e[5].r*1.35,.72);
 // a sombra dos monstros se alonga ate voce, com dedos
 for(const u of foes())if(u.hp>0){const[X,Y]=posU(u.id),pp=clamp(1-P.d.hp/stats().hp,0,1),l=30+58*pp+6*Math.sin(t*1.3);x.save();x.fillStyle='#050208';x.globalAlpha=.34+.2*pp;x.beginPath();x.moveTo(X,Y+2);for(let f=0;f<5;f++){const a=(f-2)*3.4,q=l*(1-.13*Math.abs(f-2))*(1+.06*Math.sin(t*2.6+f*1.7));x.quadraticCurveTo(X-q*.55,Y+4+a*.6,X-q,Y+5+a+Math.sin(t*2+f)*1.2);x.quadraticCurveTo(X-q*.6,Y+6+a*.7,X-l*.42,Y+5+a*.75)}x.lineTo(X,Y+9);x.fill();x.restore()}
 for(const e of L){e[4]();x.globalAlpha=1;x.globalCompositeOperation='source-over';base()}NOMES=L}
/* ---------- a tela sob efeito. A pista das notas fica em outra camada e nunca entorta ---------- */
function psico(x,w,h,t,o){const{S,mx,my,q,topo,chao,pul,forte,tr,leve,Q,pt,b}=o;x.save();
 if(S.k=='gorge'){// peristalse: a sala engole em ondas, e a boca fecha em volta de voce
  if(!leve){const N=30,sh=Math.ceil(topo/N),a=(.004+.016*VS.e+(tr?.006:0)+(forte?.003:0))*Q;for(let i=0;i<N;i++){const y=i*sh,d=1+a*Math.sin(i*.42-t*2.2);x.drawImage(cv,0,y,w,sh,w/2-w*d/2,y,w*d,sh+1)}
   if(VS.e>.04)for(let i=1;i<5;i++){const z=1-.085*i*VS.e;x.globalAlpha=.42*VS.e;x.drawImage(cv,0,0,w,topo,mx-mx*z,my-my*z,w*z,topo*z)}x.globalAlpha=1}
  const e=VS.e;if(e>.05){const D0=h*.27*e;x.fillStyle='#2a0508';for(const c of[0,1]){x.beginPath();x.moveTo(0,c?topo+4:0);for(let i=0;i<=24;i++){const X=i/24*w,cur=1-.45*Math.pow(1-Math.abs(i/12-1),1.2);x.lineTo(X,c?topo-D0*.55*cur+Math.sin(i*2+t)*4*q:D0*.62*cur+Math.sin(i*1.7+t)*5*q)}x.lineTo(w,c?topo+4:0);x.closePath();x.fill();for(let i=0;i<19;i++){const X=(i+.5)/19*w,cur=1-.45*Math.pow(1-Math.abs((i+.5)/9.5-1),1.2),y0=c?topo-D0*.52*cur:D0*.58*cur,l=D0*(.42+.26*hash2(i,c,5))*(c?-.8:1),r=w/19*.36;const g=x.createLinearGradient(0,y0,0,y0+l);g.addColorStop(0,'#6a4a2a');g.addColorStop(.5,'#d8c08a');g.addColorStop(1,'#fff0cc');x.fillStyle=g;x.beginPath();x.moveTo(X-r,y0);x.quadraticCurveTo(X-r*.5,y0+l*.7,X+r*.15,y0+l);x.quadraticCurveTo(X+r*.7,y0+l*.6,X+r,y0);x.closePath();x.fill();x.fillStyle='#2a0508'}}}
  const g=x.createRadialGradient(mx,my,h*.06,mx,my,w*.75);g.addColorStop(0,'rgba(255,200,90,0)');g.addColorStop(1,`rgba(90,140,20,${.12+.1*pul+.3*e})`);x.globalCompositeOperation='soft-light';x.fillStyle=g;x.fillRect(0,0,w,topo)}
 if(S.k=='flayling'){// rastro de lado, cortes na diagonal, e a corrida no escuro com vultos na frente
  if(!leve){const W3=Math.round(w/3),H3=Math.round(h/3);if(eco.width!=W3||eco.height!=H3){eco.width=W3;eco.height=H3}else{x.globalAlpha=(.12+.16*VS.c+(tr?.08:0)+(forte?.08:0))*Q;x.globalCompositeOperation='lighten';const d=w*(.012+.02*VS.c);x.drawImage(eco,d,0,w,h);x.drawImage(eco,-d*.6,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over'}const e=eco.getContext('2d');e.globalAlpha=.55;e.drawImage(cv,0,0,W3,H3);
   const c=(tr?.5:.15)+(forte?.5:0)+VS.c*.6,N=9,sh=Math.ceil(topo/N);for(let i=0;i<N;i++){const f=(hash2(i,Math.floor(t*3),9)-.5)*w*.018*c*pul*Q;if(Math.abs(f)>1)x.drawImage(cv,0,i*sh,w,sh*.6,f,i*sh,w,sh*.6)}}
  if(VS.c>.03){const hx1=P.x?w*.3:0,g=x.createRadialGradient(hx1,chao-h*.1,h*.1,hx1,chao-h*.1,h*.62);g.addColorStop(0,'rgba(8,0,2,0)');g.addColorStop(1,`rgba(8,0,2,${.86*VS.c})`);x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<2+(D.mat||1);i++){const u=(t*(.75+.13*i)+i*.37)%1,X=w*(1.25-u*1.6),k=folha('flayling');if(k.ok){x.globalAlpha=.94*VS.c*Math.sin(u*Math.PI);mob(x,'flayling',X,topo+h*(.02+.05*(i%2)),t*1.7+i,{h:h*(.3+.1*(i%3)),an:'walk',tint:['#120204',.875],al:x.globalAlpha})}}x.globalAlpha=1}
  x.globalCompositeOperation='soft-light';x.globalAlpha=.2+.25*pul*(forte?1:.4);x.fillStyle=S.cor[1];x.fillRect(0,0,w,topo)}
 if(S.k=='hypnogoat'){const reto=pt.k=='fim',a=reto?.06:VS.o,pu=b?(Au.t-b.t)/b.st:0,f=pu<6?pu/6:pu<12?(pu-6)/6:(pu-12)/4;
  if(!leve&&a>.08){// a sala dentro da sala, sempre um pouco mais virada
   const W3=Math.round(w/2),H3=Math.round(h/2);if(eco.width!=W3||eco.height!=H3){eco.width=W3;eco.height=H3}const e=eco.getContext('2d');e.globalAlpha=1;e.drawImage(cv,0,0,W3,H3);const gy=chao-S.h[0]*s0(h)*.74;for(let i=1;i<=3;i++){x.save();x.translate(mx,gy);x.rotate((.05+.05*Math.sin(t*.6))*i*Q*(i%2?1:-1));x.scale(1+.09*i*a,1+.09*i*a);x.globalAlpha=(.2-.04*i)*a*1.3;x.globalCompositeOperation='lighten';x.drawImage(eco,-mx,-gy,w,h);x.restore()}}
  const c=x.createLinearGradient(0,0,w,h),z=reto?200:t*14;c.addColorStop(0,`hsl(${(z+330)%360} 90% 50%)`);c.addColorStop(.5,`hsl(${(z+170)%360} 80% 42%)`);c.addColorStop(1,`hsl(${(z+290)%360} 90% 50%)`);x.globalCompositeOperation='soft-light';x.globalAlpha=(.18+.45*a)*Q;x.fillStyle=c;x.fillRect(0,0,w,topo);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  // pendulo: bate nos tres pulsos do compasso torto, e em quatro iguais no fim
  const px=w*.5,py=-h*.02,L0=h*.3,k=reto?pu/4:pu<6?0:pu<12?1:2,fz=reto?pu/4%1:f,an=(Math.floor(k)%2?-1:1)*Math.cos(fz*Math.PI)*.5;x.translate(px,py);x.rotate(an);x.strokeStyle='#caa860';x.lineWidth=2.4*q;x.beginPath();x.moveTo(0,0);x.lineTo(0,L0);x.stroke();x.drawImage(A.glow('#ffcf6b'),-26*q,L0-26*q,52*q,52*q);x.fillStyle='#8a5a20';x.beginPath();x.arc(0,L0,15*q,0,TAU);x.fill();x.fillStyle='#ffd87a';x.beginPath();x.arc(-1.5*q,L0-1.5*q,12*q,0,TAU);x.fill();x.save();x.translate(0,L0);x.rotate(t*2);x.drawImage(tinge0,-11*q,-11*q,22*q,22*q);x.restore()}
 x.restore();x.globalAlpha=1;x.globalCompositeOperation='source-over'}
const s0=h=>h/205,tinge0=tinge(ESP,'#5a2a10');
/* ---------- pista: frase que ele toca aparece vazada; na memoria, a espiral cobre a nota ---------- */
{const dA=R.draw;R.draw=function(x,w,h){dA.call(this,x,w,h);const S=meu();if(!S||!this.on)return;const t=Au.t-(Au.ctx.outputLatency||0)*.5,vl=this.inst=='u',g=this.inst!='d',H=Math.min(h*.36,300),top=h-H-14,L=w*.06,Rr=w*(g?.8:.94),nx=L+(Rr-L)*.17,pps=Math.max(170,(Rr-nx)/4.2),rows=vl?4:g?6:5,rh=(H-50)/rows,Y=i=>top+34+rh*(i+.5);x.save();x.beginPath();x.rect(L-10,top,Rr-L+20,H);x.clip();
  for(const b of this.bars){if(b.meta&&b.meta.gh)for(const n of b.meta.gh){const X=nx+(b.t+n[0]*b.st-t)*pps;if(X<L-20||X>Rr+20)continue;const i=g?vl?n[1]-1:n[1]-1:LANES.findIndex(l=>l.k==n[1]),y=Y(i),r=Math.min(15,rh*.5);x.globalAlpha=X<nx?.35:.9;x.setLineDash([4,3]);x.lineWidth=2.4;x.strokeStyle=b.col||'#fff';x.beginPath();x.arc(X,y,r,0,TAU);x.stroke();x.setLineDash([]);if(g){x.fillStyle=b.col;x.textAlign='center';x.font=`${Math.round(r*1.5)}px "Jersey 15",monospace`;x.fillText(n[2],X,y+r*.5)}}}
  for(const n of this.notes)if(n.bar.meta&&n.bar.meta.oc&&!n.hit){const X=nx+(n.t-t)*pps;if(X<L-40||X>Rr+40)continue;const y=top+34+(H-50)/2;x.globalAlpha=n.miss?.25:1;x.fillStyle='#200a1c';x.beginPath();x.arc(X,y,23,0,TAU);x.fill();x.save();x.beginPath();x.arc(X,y,22,0,TAU);x.clip();x.translate(X,y);x.rotate(tick*2.4);x.drawImage(ESPC,-34,-34,68,68);x.restore();x.lineWidth=2;x.strokeStyle='#5affd8';x.beginPath();x.arc(X,y,23,0,TAU);x.stroke()}
  x.restore();x.globalAlpha=1};
 const hA=furtHud;furtHud=function(x,w,H,t){const S=meu();if(!S)return hA(x,w,H,t);if(D.fim)return;const pt=parteA(),top=H-Math.min(H*.36,300)-14,Y=top-48,X=w*.06;x.save();x.textAlign='left';x.font='22px "Jersey 15",monospace';x.lineWidth=4;x.strokeStyle='#130b16';let a=X;S.forma.forEach((p,i)=>{const L=p.b*7+4,on=i==pt.n;x.fillStyle='#130b16cc';x.fillRect(a,Y+6,L-3,9);x.fillStyle=i<pt.n?S.cor[1]:on?S.cor[0]:'#3c3040';x.fillRect(a+1.5,Y+7.5,(L-6)*(on?(pt.i+1)/p.b:1),6);if(on){const n=p.n+(pt.volta?' ×'+(pt.volta+1):'');x.strokeText(n,a,Y);x.fillStyle='#fff0d8';x.fillText(n,a,Y)}a+=L});
  const x0=w*.44;x.strokeText('Banda',x0,Y+14);x.fillStyle='#e8d8c8';x.fillText('Banda',x0,Y+14);for(let i=0;i<5;i++){x.fillStyle='#130b16';x.fillRect(x0+56+i*17,Y+8-i*4,13,8+i*4);x.fillStyle=(D.cam||0)>=i?S.cor[0]:'#3c3040';x.fillRect(x0+58+i*17,Y+10-i*4,9,4+i*4)}x.restore()}}
/* ---------- depois da luta: o que a musica fez, e a pagina no Caderno ---------- */
const teorS=S=>S.teor.map(q=>`<p style="margin:8px 0"><b class="amb">${q[0]}.</b> ${q[1]}</p>`).join('');
{const eW=endWin;endWin=function(m,...r){eW(m,...r);const S=!m.boss&&!m.reg&&!m.esc&&SHOW[m.k];if(!S||PALCO.solo)return;const d=P.d;d.shv=d.shv||{};const n=d.shv[m.k]=(d.shv[m.k]||0)+1;loot(makeGear(pick(['inst','manto','amuleto']),m.lvl+1,Math.random,d.inst,rint(1,3)));if(n<2){const f=()=>{if(!P||D||Cut.on)return;if(R.on||UI.open)return setTimeout(f,1500);UI.dialog('O que você acabou de tocar',teorS(S),'Fica guardado no Caderno, na página dele.',[['Entendi',()=>UI.close()]],null)};setTimeout(f,6500)}};
 const pB=UI.p_best;UI.p_best=function(e){pB.call(UI,e);const S=SHOW[this.bk];if(this.lo||!S||!(P.d.shv||{})[this.bk])return;const b=e.querySelector('.det');if(b)b.insertAdjacentHTML('beforeend','<h4>A música que você venceu</h4>'+teorS(S))}}
}
