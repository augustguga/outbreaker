'use strict';
/* ================= TRILHA: toca as partituras de musicas/lista.js e os sons de cada lugar ================= */
const MELT=s=>s.split('|').map(b=>{let t=0;const o=[];for(const w of b.trim().split(/\s+/)){const m=w.match(/^(-?\d+|-)\.(\d+)$/);if(!m)continue;if(m[1]!='-')o.push([t,+m[1],+m[2]]);t+=+m[2]}return o});
const Trk={k:'',ctx:null,t:0,bus:null,bar:0,nx:0,n:0,amb:0,
 // o navegador so libera som depois do primeiro toque; vale em qualquer tela
 init(){for(const k in TEMAS)TEMAS[k].m=MELT(TEMAS[k].mel);for(const e of['pointerdown','keydown'])addEventListener(e,()=>{if(!Au.ctx||Au.ctx.state=='suspended'&&!document.hidden)Au.init()},true)},
 set(c,m){this.ctx=c?{c,m}:null;this.t=0},
 want(){const c=this.ctx;if(!running||Cut.on)return'intro';if(c)return c.c=='captura'?'captura':c.m&&(c.m.boss||c.m.reg||c.m.lid)?'chefe':'combate';if(P.sit&&P.sit.fire)return'fogueira';if(blood())return'lua';if(inDun(P.y>>4))return'cripta';if(naCid(P.x>>4,P.y>>4,3))return'cidade';if(night()>.5)return'noite';if(npcs.filter(n=>Math.hypot(n.x-P.x,n.y-P.y)<190).length>1)return'vila';const b='bioma-'+W.biome(P.x>>4,P.y>>4);return TEMAS[b]?b:'bioma-0'},
 // grau da escala do tema em nota MIDI
 g(T,d){const S=MODE[T.modo];return T.tom+S[((d%7)+7)%7]+12*Math.floor(d/7)},
 troca(k){const c=Au.ctx,t=Au.t;if(this.bus){const b=this.bus;b.gain.cancelScheduledValues(t);b.gain.setValueAtTime(b.gain.value,t);b.gain.linearRampToValueAtTime(0,t+1.6);setTimeout(()=>b.disconnect(),4000)}const b=this.bus=c.createGain();b.gain.setValueAtTime(0,t);b.gain.linearRampToValueAtTime(TEMAS[k].vol||1,t+1.2);b.connect(Au.mus);this.k=k;this.bar=0;this.nx=t+.25;this.sg=1},
 // um compasso: chao harmonico, acompanhamento, melodia e percussao
 toca(T,t,i){const b=60/T.bpm,r=T.ac[i%T.ac.length],ac=[r,r+2,r+4].map(d=>this.g(T,d)),o=this.bus,L=T.m.length;
  if(T.ch)for(const m of ac){const c=Au.ctx,g=c.createGain(),l=c.createBiquadFilter(),q=c.createOscillator();q.type='triangle';q.frequency.value=f0(m);l.type='lowpass';l.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045*T.ch,t+b);g.gain.setValueAtTime(.045*T.ch,t+b*3);g.gain.linearRampToValueAtTime(0,t+b*4.4);q.connect(l);l.connect(g);g.connect(o);q.start(t);q.stop(t+b*4.5)}
  if(T.gr){for(const[z,d,v]of[[0,1.3,1],[1.5,.45,.7],[2,.9,.9],[3,.45,.6],[3.5,.45,.75]])Au.voz('grave',ac[0]+(z==3?7:0),t+z*b,d*b,.24*v*T.gr,o);Au.osc('sine',f0(ac[0]-12),t,b*2.2,.3*T.gr,o)}
  const bx=ac[0]-12<36?ac[0]:ac[0]-12;Au.pluck(bx,t,.3,1.8,o);if(T.bt>.5){Au.pluck(bx,t+b*1.5,.22,1,o);Au.pluck(bx+7,t+b*2.5,.2,1,o)}
  const st=T.bt>.5?.5:T.bpm>74?.5:1,pt=[0,1,2,1,0,2,1,2];for(let k=0;k*st<4;k++){if(hash2(i,k,T.tom)<.22)continue;const m=ac[pt[k%8]]+(T.ar=='grave'?0:12),v=.1*(k%2?.7:1);if(T.ar=='corda')Au.pluck(m,t+k*st*b,v*1.2,1.3,o);else Au.voz(T.ar,m,t+k*st*b,st*b*.8,v*.55,o)}
  // a melodia entra por frases de 4 compassos; no tempo forte, encosta na nota do acorde
  if(i%4==0)this.sg=i<4&&T.ds>.7||Math.random()<T.ds;if(this.sg)for(const[s,d,n]of T.m[i%L]){let q=d;if(s%2==0){const c=[r,r+2,r+4].map(z=>z+7*Math.round((d-z)/7)).sort((a,z)=>Math.abs(a-d)-Math.abs(z-d))[0];if(Math.abs(c-d)<=1)q=c}const B=T.v2&&i%L>=L/2,m=this.g(T,q)+(T.tom<54?12:0);Au.voz(B?T.v2:T.v,m,t+s*b,n*b*.9,B?.2:.18,o);if(B)Au.pluck(m+12,t+s*b,.16,1.4,o)}
  if(T.bt){const v=T.bt;Au.drum('bd',t,.5*v,o);if(v>.25)Au.drum('bd',t+b*2,.45*v,o);if(v>.5){Au.drum('sn',t+b,.4*v,o);Au.drum('sn',t+b*3,.42*v,o);for(let k=0;k<8;k++)Au.drum('hh',t+k*b/2,.28*v*(k%2?.6:1),o)}else if(v>.2)Au.drum('tm',t+b*3,.25*v,o)}
  return t+b*4},
 // sons do lugar: curtos, sorteados e so quando fazem sentido ali
 lugar(){const t=Au.t,o=Au.amb.fx||(Au.amb.fx=(()=>{const g=Au.ctx.createGain();g.gain.value=.5;g.connect(Au.sfx);g.connect(Au.rev);return g})()),b=inDun(P.y>>4)?-1:W.biome(P.x>>4,P.y>>4),n=night(),r=Math.random(),ag=[-3,0,3].some(i=>W.g((P.x>>4)+i,(P.y>>4)+i)==0);
  if(b<0){if(r<.4)Au.osc('sine',rnd(900,1500),t,.16,.07,o,rnd(500,700));else if(r<.5)Au.nz(t,1.4,.05,'bandpass',300,o,3);return}
  if(LT.some(l=>l[4]==24&&Math.hypot(l[0]-P.x,l[1]-P.y)<90))for(let i=0;i<4;i++)Au.nz(t+Math.random(),.025,rnd(.05,.16),'bandpass',rnd(1200,3800),o,2);
  if(ag&&r<.6)Au.nz(t,.9,.05,'bandpass',rnd(420,900),o,1.4);
  if(n>.5&&[0,1,2,6].includes(b)){if(r<.55)for(let i=0;i<5;i++)Au.osc('sine',4300+b*160,t+i*.07,.04,.022,o)}
  else if(n<.4&&rainA<.3){if([0,6,9].includes(b)&&r<.3){const f=rnd(1800,3000);for(let i=0;i<3;i++)Au.osc('sine',f*(1+i*.12),t+i*.13,.09,.035,o,f*(1.2+i*.1))}else if(b==2&&r<.35)Au.osc('sawtooth',rnd(90,130),t,.3,.05,o,70);else if((b==3||b==4)&&r<.4)Au.nz(t,2,.06,'bandpass',rnd(300,600),o,1);else if(b==7&&r<.3)Au.voz('vidro',pick([78,81,85]),t,.8,.05,o);else if(b==5&&r<.4)Au.osc('sine',52,t,.5,.12,o,38)}},
 tick(dt){if(!Au.ctx||Au.ctx.state!='running')return;const mudo=R.on;this.t-=dt;
  if(this.t<0){this.t=.7;const k=this.want();if(k!=this.k){const ja=!this.k||this.ctx||k=='intro'||['intro','combate','chefe','captura'].includes(this.k);if(ja||this.nk==k&&++this.n>3){this.n=0;this.nk=null;this.troca(k)}else if(this.nk!=k){this.nk=k;this.n=0}}else this.nk=null}
  if(!this.bus)return;const g=this.bus.gain;if(mudo!=this.mu){this.mu=mudo;g.cancelScheduledValues(Au.t);g.setTargetAtTime(mudo?0:1,Au.t,mudo?.08:.5)}
  if(mudo){this.nx=Au.t+.5;return}if(this.nx<Au.t-.3)this.nx=Au.t+.1;if(this.nx<Au.t+.4)this.nx=this.toca(TEMAS[this.k],this.nx,this.bar++);
  if(running&&!D&&(this.amb-=dt)<0){this.amb=rnd(.9,2.4);this.lugar()}}};
