'use strict';
/* ================= NATUREZA: cada lugar tem o seu som, gravado (musicas/natureza, feito por ferramentas/som/natureza.py) =================
   cenarioN decide, sem som, quanto de cada camada toca; testavel com: node testes/natureza.js
   Tudo que tem nota (coruja, lobo, sapo, sino) canta no tom da musica que esta tocando. Sem os arquivos, vale o sintetizador de js/ambiente.js */
const ESCN={dor:[0,2,3,5,7,9,10],fri:[0,1,3,5,7,8,10],eol:[0,2,3,5,7,8,10],mix:[0,2,4,5,7,9,10],lid:[0,2,4,6,7,9,11],jon:[0,2,4,5,7,9,11],hij:[0,1,4,5,7,8,10]};
// tom e modo de cada peca da trilha
const TOMP={intro:[0,'fri'],fogueira:[2,'jon'],cidade:[2,'dor'],'cidade-2':[7,'dor'],'cidade-noite':[9,'eol'],vila:[2,'dor'],'bioma-0':[9,'dor'],'bioma-0b':[2,'mix'],'bioma-1':[4,'fri'],'bioma-2':[0,'dor'],'bioma-3':[2,'hij'],'bioma-4':[4,'eol'],'bioma-5':[0,'fri'],'bioma-6':[2,'lid'],'bioma-7':[6,'eol'],'bioma-9':[2,'mix'],'noite-0':[7,'eol'],'noite-1':[4,'fri'],'noite-2':[0,'fri'],'noite-3':[2,'hij'],'noite-4':[4,'eol'],'noite-5':[0,'fri'],'noite-6':[2,'fri'],'noite-7':[6,'eol'],'noite-9':[2,'eol'],acampamento:[2,'jon'],noite:[2,'dor'],cripta:[11,'fri'],lua:[2,'eol'],caca:[2,'fri'],dimensao:[2,'dor'],desperta:[2,'mix'],'cena-medo':[2,'fri'],'cena-queda':[7,'fri'],'cena-sonho':[2,'dor'],'cena-lar':[7,'mix'],'cena-fim':[2,'eol']};
/* e: {b bioma, n noite 0..1, ch chuva, agua, mar, fogo, casa, lar, cid, gruta, vesp, raj, arv 0..1, luta, toca, lua, quieto, so (a musica descansa)} */
function cenarioN(e){const o={vento:0,gelo:0,folhas:0,rio:0,margem:0,chuva:0,teto:0,fogo:0,grilos:0,manha:0,brejo:0,moscas:0,gruta:0},d=1-e.n,sec=Math.max(0,1-e.ch*1.6),r=e.raj||0,arv=e.arv??.5;
 if(e.vesp)Object.assign(o,{gruta:.35,gelo:.3});
 else if(e.gruta)o.gruta=1;
 else if(e.lar)Object.assign(o,{teto:e.ch*.75,vento:.12+.1*r,grilos:e.n*.1*sec});
 else{const V=[.42,.5,.24,.8,.45,.35,.25,.55,0,.3],F=[.55,.18,.2,0,0,0,.35,0,0,.5];
  o.vento=(V[e.b]??.4)*(.75+.7*r)+e.ch*.15;o.folhas=(F[e.b]??0)*(.35+.65*arv)*(.6+.9*r);o.gelo=[0,.06,0,.22,.9,.1,0,.4,0,0][e.b]*(.7+.5*r);
  o.manha=[.85,.16,.22,0,.05,0,.3,0,0,.8][e.b]*d*sec;o.grilos=[.75,.32,.5,.06,0,0,.55,.04,0,.5][e.b]*Math.max(0,e.n-.15)/.85*sec;
  if(e.b==2){o.brejo=(.4+.25*e.n)*(.5+.5*sec);o.moscas=.3*d*sec}if(e.b==5){o.gruta=.45;o.moscas=.3}
  if(e.cid){o.vento*=.6;o.manha*=.6;o.grilos*=.55}
  o.chuva=e.ch*.95;if(e.lua){o.grilos=o.manha=o.brejo=o.moscas=0;o.gelo+=.35}
  if(e.casa){for(const k in o)o[k]*=.28;o.teto=e.ch*.8}
  const m=e.mar||0;o.rio=(e.agua||0)*(1-m)*.85*(e.casa?.3:1);o.margem=(e.agua||0)*m*.9*(e.casa?.3:1)}
 // no acampamento o mundo baixa a voz: menos vento, mais grilo e fogo
 if(e.camp&&!e.lua){for(const q of['vento','folhas','gelo','rio','margem','moscas','brejo','gruta'])o[q]*=.45;o.grilos=Math.min(1,o.grilos*1.25+(e.b==4||e.b==5?0:.25*e.n*sec))}
 if(e.quieto)o.grilos=o.manha=o.brejo=o.moscas=0;
 o.fogo=(e.fogo||0)*.9;const k=(e.luta?.45:1)*(e.toca?.22:1)*(e.so?1.25:1);for(const q in o)o[q]=Math.min(1.3,o[q]*k);return o}
// quem pode soar sozinho ali: [nome, peso, volume, distancia 0..1, velocidade]
function soltosN(e){const n=e.n>.45,L=[];if(e.gruta)return[['gota',5,.5,.6,.9],['cascalho',1,.25,.8,.7],['range2',1,.22,.9,.55]];if(e.vesp)return[['nota',3,.3,.8,1],['coruja',1,.14,.95,.5]];
 if(e.lar)return[['range2',3,.2,.4,.7],['madeira',1,.14,.6,.8],...(n?[['coruja',1,.12,.95,1]]:[])];
 if(e.cid)return n?[['cao',2,.28,.85,.95],['coruja',2,.22,.7,1],['range2',1,.14,.6,.8]]:[['galinha',3,.3,.55,1],['martelo',3,.24,.65,1],['ovelha',1,.22,.7,1],['cao',1,.18,.8,1],['passaro',2,.22,.4,1]];
 const T=[n?[['coruja',4,.34,.5,1],['graveto',2,.3,.6,1],['mato',2,.3,.65,.9],['lobo',1,.22,.95,1]]:[['passaro',6,.34,.35,1],['corvo',1,.2,.8,1],['mato',2,.22,.6,1]],
  [['range2',3,.26,.6,.62],['graveto',3,.34,.6,.8],['corvo',n?0:3,.26,.7,.86],['coruja',n?3:0,.32,.6,.84],['folha',1,.24,.7,.8]],
  [['sapo',5,.34,.4,.72],['gota',2,.3,.4,.7],['agua',1,.24,.7,.7],['coruja',n?1:0,.2,.8,.9]],
  [['corvo',n?1:4,.3,.6,.9],['seco',2,.26,.5,.8],['range2',2,.2,.7,.5],['lobo',n?2:0,.2,.95,.94]],
  [['lobo',n?3:1,.26,.92,1],['gelo',2,.24,.6,.6],['graveto',1,.22,.7,.7]],
  [['lama',4,.34,.4,.55],['range2',1,.16,.8,.42],['corvo',1,.2,.8,.6]],
  [['nota',4,.24,.5,1],['sapo',2,.2,.6,1.1],['mato',1,.2,.6,1.1],['coruja',n?2:0,.24,.7,1.1]],
  [['nota',4,.26,.6,1],['gelo',2,.2,.6,1.2],['seco',1,.2,.6,1]],[],
  [['passaro',5,.32,.35,1],['nota',2,.2,.6,1],['mato',1,.18,.6,1]]][e.b]||[];return T.filter(q=>q[1]>0&&!(e.ch>.35&&['passaro','coruja','corvo','sapo'].includes(q[0])))}
// de que e feito o chao: tipo do terreno -> [gravacao, volume, velocidade]
const CHAON={0:['agua',.7,1],1:['grama',1,1],2:['folha',.95,.95],3:['lama',1.1,1],4:['cascalho',.85,1],5:['neve',.95,1],6:['lama',1,.72],7:['madeira',.9,1],8:['pedra',.9,1],9:['grama',.9,1.08],10:['cascalho',.75,1.22],11:['madeira',.9,.94],12:['grama',.95,1.04],13:['terra',1,.92]};
// planta -> [gravacao, volume, velocidade]
const PLAN={v_tuft:['mato',.7,1.1],v_hosta:['mato',.85,.9],v_fern:['mato',1,.95],v_fiddle:['mato',.8,1],v_reeds:['junco',1.15,.95],v_thorn:['seco',.9,1],v_frost:['seco',.8,1.3],v_bells:['mato',.6,1.15],v_daisy:['mato',.45,1.25],v_poppy:['mato',.45,1.2],v_tent:['lama',.5,.7],o_bones:['cascalho',.6,1.35],v_log:['range2',.35,1.1]};
if(typeof module!='undefined')module.exports={cenarioN,soltosN,CHAON,PLAN,TOMP,ESCN};
if(typeof document!='undefined'){
/* que tom esta soando agora: a luta tem o da cancao, a vitoria tem o dela, o resto tem o da peca */
window.tomA=function(){try{if(Trk.vit>Au.t&&Trk.vitom!=null)return{r:Trk.vitom%12,S:ESCN.eol};if(D&&D.song){const M=MELO(D.song);if(M&&M.r&&MODE[M.m])return{r:M.r%12,S:MODE[M.m]}}}catch(e){}const q=TOMP[Trk.k]||TOMP.intro;return{r:q[0],S:ESCN[q[1]]}};
/* leva uma nota para a nota do acorde da casa mais proxima: devolve a velocidade da gravacao */
window.afinaN=function(m,mx=3){const{r,S}=tomA();let b=99;for(const g of[S[0],S[2],S[4]])for(let o=-1;o<=1;o++){const d=((r+g-m)%12+12)%12+12*o;if(Math.abs(d)<Math.abs(b))b=d}return Math.abs(b)<=mx?Math.pow(2,b/12):1};
const Nat=window.Nat={L:{},bi:null,off:0,pe:0,falta:new Set(),
 bus(){if(this.o)return this.o;if(!Amb.out)Amb.liga();const c=Au.ctx,o=this.o=c.createGain(),h=c.createBiquadFilter(),l=c.createBiquadFilter();h.type='highpass';h.frequency.value=48;l.type='lowpass';l.frequency.value=8200;l.Q.value=.3;o.gain.value=1.55;o.connect(h);h.connect(l);l.connect(Amb.out);this.rv=c.createGain();this.rv.gain.value=Au.vol.amb;this.rv.connect(Au.rev);return o},
 async traz(k){const r=await fetch('musicas/natureza/'+k+'.mp3?'+VERS);if(!r.ok)throw 0;const a=await r.arrayBuffer();return new Promise((s,n)=>Au.ctx.decodeAudioData(a,s,n))},
 async banco(){if(this.ped||PF.nit=='leve')return;this.ped=1;try{const b=await this.traz('bichos'),d=b.getChannelData(0),f=b.sampleRate;let m=0,i0=.1*f|0;for(let i=.02*f|0;i<.28*f;i++){const v=Math.abs(d[i]);if(v>m){m=v;i0=i}}this.off=i0/f-.1;this.bi=b}catch(e){setTimeout(()=>this.ped=0,20000)}},
 // camada continua: baixa quando precisa, entra devagar, sai da memoria se ficar muito tempo calada
 camada(k,v,tc=1.4,pan){const L=this.L;let q=L[k];if(!q){if(v<.01||PF.nit=='leve'||this.falta.has(k))return;q=L[k]={v:0,u:Au.t};this.traz(k).then(b=>{const c=Au.ctx,s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;s.buffer=b;s.loop=true;s.loopStart=.3;s.loopEnd=.3+LACO[k];g.gain.value=0;s.connect(g);if(p){g.connect(p);p.connect(this.bus())}else g.connect(this.bus());s.start(0,.3+Math.random()*LACO[k]);q.s=s;q.g=g;q.p=p;q.g.gain.setTargetAtTime(q.v,Au.t,1.2)},()=>{delete L[k];this.falta.add(k);setTimeout(()=>this.falta.delete(k),30000)})}
  if(v>.01)q.u=Au.t;if(q.g&&Math.abs(q.v-v)>.004)q.g.gain.setTargetAtTime(v,Au.t,v<q.v&&tc>.6?tc*.8:tc);q.v=v;if(q.p&&pan!=null)q.p.pan.setTargetAtTime(pan,Au.t,.5);if(q.s&&Au.t-q.u>90){q.s.stop();q.g.disconnect();delete L[k]}},
 pronta(k){const q=this.L[k];return!!(q&&q.g)},
 /* um som so. d: distancia (0 perto, 1 longe): some o agudo e cresce a sala */
 bicho(k,{v=.5,pan=0,d=0,rate=1,t=Au.t,out,i}={}){if(!this.bi||!Au.ctx)return 0;if(k=='nota'){const{r,S}=tomA(),m=74+((r-2+18)%12-6)+S[pick([0,2,4,6])];Au.voz('vidro',m,t,1.6,v*.5,out||this.bus());return 1.6}const A=AMO4[k];if(!A)return 0;let j=i??Math.floor(Math.random()*A.length);if(i==null&&A.length>1&&j==this['u_'+k])j=(j+1)%A.length;this['u_'+k]=j;const q=A[j],c=Au.ctx,s=c.createBufferSource(),g=c.createGain(),l=c.createBiquadFilter(),p=c.createStereoPanner?c.createStereoPanner():null,r=rate*(q[2]?Math.pow(2,0)*afinaN(q[2]+12*Math.log2(rate)):rnd(.94,1.06));
  s.buffer=this.bi;s.playbackRate.value=r;l.type='lowpass';l.frequency.value=lerp(12000,1500,Math.sqrt(d));g.gain.value=v*(1-.35*d);s.connect(l);l.connect(g);let u=g;if(p){p.pan.value=clamp(pan,-1,1);g.connect(p);u=p}u.connect(out||this.bus());if(d>.05){const w=c.createGain();w.gain.value=d*.9;u.connect(w);w.connect(this.rv||Au.rev)}s.start(t,Math.max(0,q[0]+this.off),q[1]);s.onended=()=>{u.disconnect()};return q[1]/r},
 /* passos: o chao, a pressa, a chuva */
 passo(g){if(!this.bi||PF.nit=='leve')return false;const q=CHAON[g]||CHAON[1],ag=agachado(),cor=P.dash>.2||Math.hypot(P.rvx||0,P.rvy||0)>62;this.pe=!this.pe;const v=q[1]*(ag?.16:cor?.62:.36),pan=this.pe?.16:-.16;this.bicho(q[0],{v:v*rnd(.85,1.1),pan,rate:q[2]*(cor?1.05:.97),out:Au.sfx});
  if((g==7||g==11)&&Math.random()<.09)this.bicho('range',{v:v*.7,pan,rate:rnd(.8,1),out:Au.sfx});if(rainA>.35&&!inDun(P.y>>4)&&g!=0&&!P.safe)this.bicho('agua',{v:v*.32,pan,rate:rnd(1.1,1.4),out:Au.sfx});return true},
 /* o que voce atravessa encosta em voce: a planta balanca, solta folha e faz barulho */
 plantas(x,y,r=8){const o=[];for(let j=(y-10)>>8;j<=(y+10)>>8;j++)for(let i=(x-10)>>8;i<=(x+10)>>8;i++){const c=W.chunk(i,j);for(const d of decor(c,i,j)){if(d[5]||!PLAN[d[2]]||Math.abs(d[0]-x)>r||Math.abs(d[1]-y-2)>r*.62)continue;if(d[6]!=null){const q=c.o[d[6]];if(q&&q!=7)continue}o.push(d)}}return o},
 mato(dt){if(this.mt=(this.mt||0)-dt,this.mt>0||D||R.on||inDun(P.y>>4))return;this.mt=.05;
  if(P.mv&&!(P.z>0)&&!P.sub&&!P.hid){const sp=Math.hypot(P.rvx||0,P.rvy||0),ag=agachado(),k=ag?.22:clamp(sp/95,.35,1.35);let m=null;for(const d of this.plantas(P.x,P.y)){if(tick-(d.q||-9)<.8)continue;d.q=tick;d.qf=(ag?.4:1)*Math.sign((P.rvx||.1));if(!m||d[3]>m[3])m=d}
   const b=W.o(P.x>>4,P.y>>4),bk=b==7&&(P.x>>4)+','+(P.y>>4);if(bk&&bk!=this.bk){m=m||[0,0,'v_fern',17]}this.bk=bk;
   if(m&&Au.ctx){const q=PLAN[m[2]];this.bicho(q[0],{v:q[1]*k*.55*clamp(m[3]/12,.7,1.35),pan:rnd(-.25,.25),rate:q[2]*rnd(.92,1.1),out:Au.sfx});if(!ag&&sp>60&&m[0])for(let i=0;i<2;i++)parts.push({x:m[0]+rnd(-4,4),y:m[1]-rnd(3,9),vx:(P.rvx||0)*.18+rnd(-9,9),vy:rnd(-16,-4),c:stepCol(),l:.6,g:26})}}
  // quem se mexe perto de voce tambem mexe no mato: da para ouvir de que lado vem
  if((this.mb=(this.mb||0)-.05)<0){this.mb=.3;let n=0;for(const m of mobs){if(m.dead||n>1)continue;const w=Math.hypot(m.x-(m.nx0??m.x),m.y-(m.ny0??m.y));m.nx0=m.x;m.ny0=m.y;const d=Math.hypot(m.x-P.x,m.y-P.y);if(w<4||d>210||d<14)continue;const L=this.plantas(m.x,m.y,11).filter(q=>tick-(q.q||-9)>.8);if(!L.length)continue;for(const q of L){q.q=tick;q.qf=Math.sign(m.x-P.x)||1}n++;const q=PLAN[L[0][2]];if(this.bi)somEm(m.x,m.y,g=>this.bicho(q[0],{v:q[1]*.8,rate:q[2]*.88,out:g}),900,1)}}},
 // agua e arvores em volta, e de que lado
 volta(){const a=P.x>>4,b=P.y>>4;let d=99,n=0,px=0,ar=0;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){if(W.g(a+i,b+j)==0){n++;const q=Math.hypot(i,j);if(q<d){d=q;px=i}}if(Math.abs(i)<8&&Math.abs(j)<8){const o=W.o(a+i,b+j);if(o==1||o==10)ar++}}this.ag=d>12?0:clamp(1.05-d/12,0,1)*clamp(.45+n/200,0,1);this.mar=clamp((n-90)/160,0,1);this.pa=clamp(px/9,-.8,.8)*(d>1.5?1:0);this.arv=clamp(ar/26,0,1)},
 estado(){const dun=inDun(P.y>>4),v=dun&&naVesp(),lar=dun&&naCasa()>=0;return{b:dun?0:Math.max(0,W.biome(P.x>>4,P.y>>4)),n:night(),ch:dun&&!lar?0:rainA,gruta:dun&&!v&&!lar,vesp:!!v,lar,casa:!!P.safe&&!naCid(P.x>>4,P.y>>4)&&!dun,cid:!dun&&!!(window.pertoViz&&pertoViz(190)),raj:Amb.raj,agua:dun?0:this.ag,mar:this.mar,arv:this.arv,fogo:Amb.f||0,luta:!!D,toca:R.on||!!UI.hv,lua:!dun&&blood(),quieto:!!(window.Mesa&&Mesa.quieto),so:Trk.desc>Au.t,camp:!!(window.noCamp&&noCamp())}}};
/* ---------- o ambiente do jogo passa a sair daqui ---------- */
const SINT={vento:'vento',gelo:'uivo',folhas:'folhas',rio:'rio',chuva:'chuva',teto:'pingo',fogo:'fogo',gruta:'caverna'},SG={vento:.3,gelo:.1,folhas:.05,rio:.34,chuva:.17,teto:.3,fogo:.5,gruta:.5};
Amb.tick=function(dt){if(!Au.ctx||Au.ctx.state!='running')return;if(!this.L)this.liga();Nat.bus();Nat.banco();const jogo=running&&P&&W&&!Cut.on,ab=typeof Aber!='undefined'&&Aber.on;this.t-=dt;this.s-=dt;this.raj=Math.max(0,(this.raj||0)-dt*.16);if(Math.random()<dt*.09)this.raj=rnd(.5,1);
 if(this.t<0){this.t=.3;Nat.rv.gain.value=Au.vol.amb;let o;if(!jogo)o=cenarioN({b:4,n:1,ch:0,raj:this.raj,fogo:ab||Cut.on?0:.3,luta:0,toca:0});
  else{if((this.vt=(this.vt||0)-.3)<0){this.vt=.6;if(!inDun(P.y>>4))Nat.volta()}let f=0,fx=0;for(const l of LT)if(l[4]==24||l[4]==27){const q=1-Math.hypot(l[0]-P.x,l[1]-P.y)/130;if(q>f){f=q;fx=l[0]-P.x}}this.f=clamp(f,0,1);this.fx=clamp(fx/110,-.7,.7);this.agua=inDun(P.y>>4)?0:Nat.ag;this.e=Nat.estado();o=cenarioN(this.e)}
  if(!jogo){for(const k in o)o[k]*=ab?0:Cut.on?.18:.42}
  const rap=jogo&&(this.e.quieto||this.e.toca||this.e.luta)||ab;for(const k in o)Nat.camada(k,o[k],rap?.45:1.4,k=='rio'||k=='margem'?Nat.pa:k=='fogo'?this.fx:undefined);
  for(const k in SINT)this.poe(SINT[k],Nat.pronta(k)?0:o[k]*SG[k],1.2);this.poe('borbulha',Nat.pronta('rio')?0:(o.rio||0)*.4)}
 if(!jogo)return;const q=R.on?0:1,t=Au.t;Nat.mato(dt);
 if(!Nat.pronta('fogo')&&this.f>0&&Math.random()<dt*9*this.f)Au.nz(t,rnd(.012,.04),rnd(.06,.24)*this.f*(q||.3),'bandpass',rnd(900,3600),this.out,2);
 const fear=1-P.d.san/100;if(fear>.55&&q&&(this.co=(this.co||0)-dt)<0){this.co=1.25-fear*.5;Au.osc('sine',62,t,.16,.6*fear,Au.corpo||this.out,38);Au.osc('sine',54,t+.2,.2,.45*fear,Au.corpo||this.out,34)}
 this.clar=Math.max(0,this.clar-dt*3.4);if(rainA>.45&&!inDun(P.y>>4)&&(this.raio-=dt)<0){const l=Math.random();if(this.raio<-.5||this.raio0){this.clar=1-l*.7;if(!R.on)this.trovao(.75*(1-l*.55),l)}this.raio0=1;this.raio=rnd(9,26)}
 // galo ao nascer do dia, sino ao anoitecer
 const n=night();if(q&&!D&&this.n0!=null&&this.e&&this.e.cid){if(this.n0>.5&&n<=.5)Nat.bicho('galo',{v:.34,d:.55,pan:-.4});if(this.n0<.5&&n>=.5)for(let i=0;i<3;i++)Nat.bicho('sino',{v:.3,d:.5,t:t+i*2.1,rate:.5})}this.n0=n;
 if(q&&!D&&this.s<0){this.s=rnd(3.2,8.5)*(Trk.desc>t?.7:1.25);this.solto(inDun(P.y>>4)?-1:W.biome(P.x>>4,P.y>>4),n)}};
{const v0=Amb.solto;Amb.solto=function(b,n){const fear=1-P.d.san/100,e=this.e;if(!Nat.bi||!e)return v0.call(this,b,n);if(fear>.45&&Math.random()<.22)return v0.call(this,b,n);if(e.lua){if(Math.random()<.3)this.uiva(rnd(170,230),.16);return}
  const L=soltosN(e);let s=0;L.forEach(q=>s+=q[1]);let r=Math.random()*s,q=L[0];if(!q)return;for(const z of L)if((r-=z[1])<0){q=z;break}const pan=rnd(.25,.85)*(Math.random()<.5?-1:1),k=e.so?1.2:.95;
  if(q[0]=='martelo'){const c=rint(3,5);for(let i=0;i<c;i++)Nat.bicho('martelo',{v:q[2]*(i%2?.7:1)*k,d:q[3],pan,t:Au.t+i*.42,rate:q[4],i:0});return}
  Nat.bicho(q[0],{v:q[2]*k,d:q[3],pan,rate:q[4]});if(q[0]=='sapo'&&Math.random()<.6)Nat.bicho('sapo',{v:q[2]*.6*k,d:.7,pan:-pan,t:Au.t+rnd(.6,1.2),rate:q[4]*.84})}}
{const u=Amb.uiva;Amb.uiva=function(f,v){if(!Nat.bi)return u.call(this,f,v);Nat.bicho('lobo',{v:Math.min(.6,v*2.6),d:.8,pan:rnd(-.7,.7),rate:f<240?.62:f<300?.9:1})};
 const T=Amb.trovao;Amb.trovao=function(v=1,l=0){if(!Au.ctx||!Nat.bi)return T.call(this,v,l);Nat.bicho('trovao',{v:v*(1.1-.55*l),d:l*.7,pan:rnd(-.6,.6),t:Au.t+l*1.4,rate:rnd(.78,1.02)});if(l<.3)Au.nz(Au.t,.12,.3*v,'highpass',2000,this.out)}}
/* o zumbido do medo: antes soava sempre na mesma nota, por baixo de tudo. Agora so aparece com medo, e no tom da musica */
{const m0=Au.mood;Au.mood=function(n,fear,duel,b){m0.call(this,n,fear,duel,b);if(!this.dr)return;if(!this.semR){this.semR=1;try{this.drlp.disconnect(this.rev)}catch(e){}}const t=this.t,{r}=tomA();if(this.trd!=r){this.trd=r;const z=28+((r-4)%12+12)%12-(((r-4)%12+12)%12>7?12:0);[z,z+7,z+12.05,z+13].forEach((m,i)=>this.dr[i][0].frequency.setTargetAtTime(f0(m),t,.8))}this.amb.gain.setTargetAtTime(duel||D||Cut.on||fear<.3?0:(fear-.3)*.42*this.vol.amb,t,.8)}}
/* agua, queda e o que nao deve soar junto com a fanfarra: js/sons.js pergunta aqui primeiro. Devolve verdadeiro se ja resolveu */
Nat.fx=function(n,A){if(['win','capt'].includes(n)&&Trk.vit>A.t)return true;if(!this.bi||PF.nit=='leve')return false;if(n=='splash'){this.bicho('agua',{v:.7,out:A.sfx});return true}if(n=='land'&&running&&P&&W&&!D){const q=CHAON[W.g(P.x>>4,P.y>>4)]||CHAON[1];this.bicho(q[0],{v:.8,rate:q[2]*.86,out:A.sfx});return true}return false}}
