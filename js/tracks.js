'use strict';
/* ================= TRILHA: toca as partituras de musicas/lista.js e os sons de cada lugar ================= */
const MELT=s=>s.split('|').map(b=>{let t=0;const o=[];for(const w of b.trim().split(/\s+/)){const m=w.match(/^(-?\d+|-)\.(\d+)$/);if(!m)continue;if(m[1]!='-')o.push([t,+m[1],+m[2]]);t+=+m[2]}return o});
Object.assign(MODE,{harm:[0,2,3,5,7,8,11],dom:[0,1,4,5,7,8,10]});
// batidas do baixo: tempo, duracao, forca, quinta
const BAIXO={marcha:[[0,1.4,1],[1.5,.5,.6],[2,1.2,.9],[3.5,.5,.6,1]],galope:[[0,.7,1],[.75,.25,.5],[1,.8,.75],[2,.7,.95],[2.75,.25,.5],[3,.45,.8,1],[3.5,.45,.65]],lento:[[0,3,1],[3,.9,.55,1]],passo:[[0,.9,1],[2,.9,.75],[3,.7,.5,1]],pulso:[[0,.45,1],[.5,.45,.55],[1,.45,.7],[1.5,.45,.55],[2,.45,.95],[2.5,.45,.55],[3,.45,.7,1],[3.5,.45,.7]]};
const inCid=()=>naCid(P.x>>4,P.y>>4,3);
const Trk={k:'',ctx:null,t:0,bus:null,bar:0,nx:0,n:0,amb:0,
 // o navegador so libera som depois do primeiro toque; vale em qualquer tela
 init(){for(const k in TEMAS)TEMAS[k].m=MELT(TEMAS[k].mel);for(const e of['pointerdown','keydown'])addEventListener(e,()=>{if(!Au.ctx||Au.ctx.state=='suspended'&&!document.hidden)Au.init()},true)},
 set(c,m){this.ctx=c?{c,m}:null;this.t=0},
 want(){const c=this.ctx;if(Cut.on)return Cut.peca||'cena-medo';if(this.fimT>Au.t)return this.fimk||'desperta';if(!running)return'intro';if(c)return c.c=='captura'?'captura':c.m&&(c.m.boss||c.m.reg||c.m.lid)?(c.m.final?'final':'chefe'):'combate';if(naVesp())return'dimensao';if(!P.sit&&mobs.some(q=>q.viu&&!q.dead&&q.st=='caca')){this.cz=Au.t+5}if(this.cz>Au.t&&!inCid())return'caca';if(P.sit&&P.sit.fire)return'fogueira';if(blood())return'lua';if(inDun(P.y>>4))return'cripta';if(window.noCamp&&noCamp())return'acampamento';if(window.pertoViz&&pertoViz(210))return'vila';const b=W.biome(P.x>>4,P.y>>4),k=(night()>.5?'noite-':'bioma-')+b+(!b&&night()<=.5&&WM.data.day%2==0?'b':'');return TEMAS[k]?k:night()>.5?'noite-0':'bioma-0'},
 // grau da escala do tema em nota MIDI
 g(T,d){const S=MODE[T.modo];return T.tom+S[((d%7)+7)%7]+12*Math.floor(d/7)},
 // perigo e cena trocam depressa; o resto espera a peca anterior calar. Nunca duas ao mesmo tempo
 rap:k=>['caca','combate','chefe','final','captura'].includes(k)||k.startsWith('cena-')||Cut.on,
 // some de vez: a abertura e dona do som
 para(){if(this.bus){const b=this.bus,t=Au.t;b.gain.cancelScheduledValues(t);b.gain.setTargetAtTime(0,t,.08);setTimeout(()=>b.disconnect(),900);this.bus=null}this.k='';this.desc=0;if(typeof Orq!='undefined')Orq.para()},
 /* depois de tocar inteira, a peca do lugar descansa e deixa so a natureza. Volta do comeco */
 descansa(){const t=Au.t;if(this.desc){if(t>this.desc){this.desc=0;this.cic=t;if(Orq.no){Orq.para();Orq.pos[this.k]=0;Orq.toca(this.k,this.bus)}}return}if(!/^(bioma|noite|vila|cripta|acamp)/.test(this.k)||!Orq.no||!Orq.dur||D)return;if(t-this.cic>Orq.dur*.985)this.desc=t+rnd(38,70)},
 troca(k){const c=Au.ctx,t=Au.t;if(this.bus){const b=this.bus;b.gain.cancelScheduledValues(t);b.gain.setValueAtTime(b.gain.value,t);b.gain.linearRampToValueAtTime(0,t+(this.rap(k)?.3:1.1));setTimeout(()=>b.disconnect(),2600)}this.desc=0;this.cic=t;const b=this.bus=c.createGain();b.gain.setValueAtTime(0,t);this.vo=(TEMAS[k].vol||1)*(NIVF[TEMAS[k].est]||1);b.gain.setValueAtTime(0,t+(this.rap(k)?.2:.9));b.gain.linearRampToValueAtTime(this.vo,t+(this.rap(k)?.6:2.2));b.connect(Au.mus);this.k=k;this.bar=0;this.nx=t+(this.rap(k)?.25:1);this.sg=1;this.mu=false},
 /* um compasso com estilo. A peca tem quatro secoes de oito compassos: apresenta, responde, cresce e respira;
    a melodia muda de forma em cada uma, entao so se repete igual depois de 32 compassos */
 estilo(T,t,i){const b=60/T.bpm,sec=Math.floor(i/8)%4,r=T.ac[(i+(sec==2?Math.floor(T.ac.length/2):0))%T.ac.length],ac=[r,r+2,r+4].map(d=>this.g(T,d)),o=this.bus,L=T.m.length,x={t,b,i,ac,o,f:T.f||1,sec,tom:T.tom};x.f*=NIV[T.est];Est[T.est](x);if(T.co)for(const m of[ac[0]>=54?ac[0]-12:ac[0]])Au.voz('voz',m,t,b*3.8,.05*T.co,o);if(T.tk&&i%2==0)Au.osc('sine',72,t,.6,.4*T.tk,o,40);
  const cala=T.est=='horror'?.45:T.est=='lofi'?.7:.9;if(i%4==0)this.sg=sec!=3&&Math.random()<(T.ds||1)*cala||i<4&&T.ds>.7;if(!this.sg)return t+b*4;const N=T.m[i%L],top=Math.max(...N.map(n=>n[1]),0),bot=Math.min(...N.map(n=>n[1]),9);for(const[s,d0,n]of N){let d=d0;if(sec==1)d=top+bot-d0;if(sec==2)d=d0+2;if(s%2==0){const c=[r,r+2,r+4].map(z=>z+7*Math.round((d-z)/7)).sort((a,z)=>Math.abs(a-d)-Math.abs(z-d))[0];if(Math.abs(c-d)<=1)d=c}const m=this.g(T,d)+(T.tom<54?12:0),z=t+s*b,V=sec%2&&T.v2||T.v;if(T.est=='rock'||T.est=='epico')Est.guita(m,z,n*b*.92,.13,o,0);if(T.est=='lofi')Est.tecla(m,z,n*b*1.2,.12,o);else Au.voz(V,m,z,n*b*.9,T.est=='rock'?.1:T.est=='epico'?.14:.18,o)}return t+b*4},
 // um compasso: chao harmonico, acompanhamento, melodia e percussao
 toca(T,t,i){if(T.est)return this.estilo(T,t,i);const b=60/T.bpm,r=T.ac[i%T.ac.length],ac=[r,r+2,r+4].map(d=>this.g(T,d)),o=this.bus,L=T.m.length;
  if(T.ch)for(const m of ac){const c=Au.ctx,g=c.createGain(),l=c.createBiquadFilter(),q=c.createOscillator();q.type='triangle';q.frequency.value=f0(m);l.type='lowpass';l.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045*T.ch,t+b);g.gain.setValueAtTime(.045*T.ch,t+b*3);g.gain.linearRampToValueAtTime(0,t+b*4.4);q.connect(l);l.connect(g);g.connect(o);q.start(t);q.stop(t+b*4.5)}
  // baixo marcado: corda grossa por cima, onda pura por baixo e um surdo de couro no mesmo golpe
  if(T.gr){const R0=ac[0]>=48?ac[0]-12:ac[0],qt=this.g(T,r+4)-ac[0];for(const[z,d,v,q]of BAIXO[T.bp||'marcha']){const m=R0+(q?qt:0);Au.voz('grave',m+12,t+z*b,d*b,.2*v*T.gr,o);Au.osc('sine',f0(m<34?m+12:m),t+z*b,d*b*1.5,.3*v*T.gr,o);if(T.tk&&v>.55)Au.osc('sine',118,t+z*b,.34,.42*v*T.tk,o,44)}}
  // coro grave sustentado
  if(T.co)for(const m of[ac[0]>=54?ac[0]-12:ac[0],this.g(T,r+4)-(ac[0]>=54?12:0)])Au.voz('voz',m,t,b*3.8,.05*T.co,o);
  if(T.tk){for(const[z,v]of[[2.5,.5],[3,.7],[3.5,.5],[3.75,.4]])if(i%4==3||z==3)Au.osc('sine',z==3.75?150:96,t+z*b,.3,.4*v*T.tk,o,46);if(i%8==0){Au.nz(t,1.6,.09*T.tk,'lowpass',420,o);Au.osc('sine',52,t,1.4,.34*T.tk,o,34)}}
  const bx=ac[0]-12<36?ac[0]:ac[0]-12;Au.pluck(bx,t,.22,1.8,o);if(T.bt>.5){Au.pluck(bx,t+b*1.5,.22,1,o);Au.pluck(bx+7,t+b*2.5,.2,1,o)}
  const st=T.bt>.5?.5:T.bpm>74?.5:1,pt=[0,1,2,1,0,2,1,2];for(let k=0;k*st<4;k++){if(hash2(i,k,T.tom)<.22)continue;const m=ac[pt[k%8]]+(T.ar=='grave'?0:12),v=.1*(k%2?.7:1);if(T.ar=='corda')Au.pluck(m,t+k*st*b,v*1.2,1.3,o);else Au.voz(T.ar,m,t+k*st*b,st*b*.8,v*.55,o)}
  // a melodia entra por frases de 4 compassos; no tempo forte, encosta na nota do acorde
  if(i%4==0)this.sg=i<4&&T.ds>.7||Math.random()<T.ds;if(this.sg)for(const[s,d,n]of T.m[i%L]){let q=d;if(s%2==0){const c=[r,r+2,r+4].map(z=>z+7*Math.round((d-z)/7)).sort((a,z)=>Math.abs(a-d)-Math.abs(z-d))[0];if(Math.abs(c-d)<=1)q=c}const B=T.v2&&i%L>=L/2,m=this.g(T,q)+(T.tom<54?12:0);Au.voz(B?T.v2:T.v,m,t+s*b,n*b*.9,B?.2:.18,o);if(B)Au.pluck(m+12,t+s*b,.16,1.4,o)}
  if(T.bt){const v=T.bt;Au.drum('bd',t,.5*v,o);if(v>.25)Au.drum('bd',t+b*2,.45*v,o);if(v>.5){Au.drum('sn',t+b,.4*v,o);Au.drum('sn',t+b*3,.42*v,o);for(let k=0;k<8;k++)Au.drum('hh',t+k*b/2,.28*v*(k%2?.6:1),o)}else if(v>.2)Au.drum('tm',t+b*3,.25*v,o)}
  return t+b*4},
 tick(dt){if(!Au.ctx||Au.ctx.state!='running')return;const mudo=R.on||!!UI.hv||this.vit>Au.t||typeof SUS!='undefined'&&SUS.cala>Au.t||this.desc>Au.t;if(typeof Aber!='undefined'&&Aber.on){if(this.k)this.para();return}this.descansa();this.t-=dt;
  if(this.t<0){this.t=Cut.on?.2:.5;const k=this.want();if(k!=this.k){const ja=!this.k||Cut.on||this.ctx||k=='intro'||k.startsWith('cena-')||this.k.startsWith('cena-')||['intro','combate','chefe','caca','final'].includes(this.k);if(ja||this.nk==k&&++this.n>3){this.n=0;this.nk=null;this.troca(k)}else if(this.nk!=k){this.nk=k;this.n=0}}else this.nk=null}
  if(!this.bus)return;const g=this.bus.gain;if(mudo!=this.mu){this.mu=mudo;g.cancelScheduledValues(Au.t);g.setTargetAtTime(mudo?0:this.vo,Au.t,mudo?(this.desc>Au.t?1.8:.08):.9)}
  if(mudo){this.nx=Au.t+.5;return}if(this.nx<Au.t-.3)this.nx=Au.t+.1;if(this.nx<Au.t+.4)this.nx=this.toca(TEMAS[this.k],this.nx,this.bar++);}};
