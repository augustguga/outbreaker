'use strict';
/* ================= SONS: cada efeito refeito em camadas (material, corpo e sala), afinado no tom da peca que esta tocando (tomA, em js/natureza.js) =================
   Nada se repete igual: altura, forca e lado mudam a cada vez. Se faltar um nome aqui, vale o som antigo de js/audio.js */
{const DOR=[0,2,3,5,7,9,10],nt=(g,b=62)=>{const q=window.tomA?tomA():{r:2,S:DOR};return b+((q.r-2+18)%12-6)+q.S[(g%7+7)%7]+12*Math.floor(g/7)},v1=(a=.16)=>1+(Math.random()*2-1)*a;
 // o banco gravado pode ainda nao ter chegado: a corda sintetica cobre
 const toca=(k,m,t,d,v,o,x)=>typeof Orq2!='undefined'&&(Orq2.b||Turma.b)?Orq2.toca(k,m,t,d,v,o,x):Au.pluck(m,t,v*1.4,d,o),
  S={
  // materiais
  chop:(A,t,o)=>{const f=v1();A.nz(t,.035,.5,'bandpass',1500*f,o,1.2);A.nz(t+.004,.11,.42,'bandpass',420*f,o,2.4);A.osc('triangle',178*f,t,.09,.34,o,88);if(Math.random()<.5)A.nz(t+.07,.06,.12,'highpass',2600,o)},
  stone:(A,t,o)=>{const f=v1();A.nz(t,.02,.5,'highpass',3200,o);A.voz('osso',rnd(84,90),t,.05,.2,o);A.nz(t+.01,.12,.3,'bandpass',760*f,o,1.4);A.osc('sine',120*f,t,.08,.26,o,62);for(let i=0;i<rint(1,3);i++)A.nz(t+rnd(.08,.24),.025,.1,'bandpass',rnd(1800,3800),o,3)},
  build:(A,t,o)=>{for(const z of[0,.11]){A.nz(t+z,.05,.34,'bandpass',900*v1(),o,1.6);A.osc('triangle',140*v1(),t+z,.11,.4,o,74)}A.nz(t+.2,.16,.09,'lowpass',500,o)},
  door:(A,t,o)=>{const c=A.ctx,s=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter();s.type='sawtooth';s.frequency.setValueAtTime(64,t);s.frequency.linearRampToValueAtTime(112*v1(),t+.34);b.type='bandpass';b.frequency.value=780;b.Q.value=7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34,t+.06);g.gain.linearRampToValueAtTime(0,t+.4);s.connect(b);b.connect(g);g.connect(o);s.start(t);s.stop(t+.45);A.nz(t+.38,.09,.4,'lowpass',420,o);A.osc('sine',92,t+.38,.14,.4,o,48)},
  pick:(A,t,o)=>{A.nz(t,.05,.1,'bandpass',2200*v1(),o,1.4);toca('nylon',nt(pick([4,5,7])),t+.01,.5,.24,o,{rev:.2});toca('nylon',nt(pick([8,9,11])),t+.07,.5,.2,o,{rev:.2})},
  coin:(A,t,o)=>{for(let i=0;i<3;i++)A.voz('sino',nt(11+pick([0,2,3,5])),t+i*.045*v1(.4),.16,.11,o)},
  // passos: calcanhar e ponta, cada um de um lado
  step:(A,t,o)=>{const f=v1(.25);A.nz(t,.05,.055,'lowpass',520*f,o);A.nz(t+.02,.07,.05*v1(.4),'highpass',2900*f,o);if(Math.random()<.3)A.nz(t+.05,.05,.03,'highpass',4600,o)},
  snow:(A,t,o)=>{for(let i=0;i<4;i++)A.nz(t+i*.018,.035,.05*v1(.5),'bandpass',rnd(1700,3600),o,1.2);A.nz(t,.08,.05,'lowpass',480,o)},
  mud:(A,t,o)=>{A.nz(t,.1,.11,'lowpass',360*v1(),o);A.osc('sine',rnd(110,150),t+.03,.07,.07,o,rnd(210,280));A.nz(t+.09,.06,.05,'bandpass',900,o,3)},
  wood:(A,t,o)=>{const f=v1();A.osc('triangle',132*f,t,.07,.13,o,86);A.nz(t,.03,.05,'bandpass',780*f,o,2);if(Math.random()<.12)A.nz(t+.06,.16,.05,'bandpass',540,o,9)},
  tap:(A,t,o)=>{A.nz(t,.02,.09,'bandpass',2100*v1(),o,1.6);A.osc('sine',190*v1(),t,.03,.07,o,110);A.nz(t+.055,.02,.045,'bandpass',2700,o,2)},
  splash:(A,t,o)=>{A.nz(t,.18,.14,'bandpass',760*v1(),o,.9);A.nz(t+.04,.12,.08,'highpass',2300,o);for(let i=0;i<3;i++)A.osc('sine',rnd(380,760),t+.05+i*.05,.06,.035,o,rnd(800,1400))},
  hop:(A,t,o)=>{A.nz(t,.12,.09,'bandpass',620*v1(),o,1);A.osc('sine',150,t,.1,.09,o,230)},
  land:(A,t,o)=>{A.nz(t,.09,.2,'lowpass',420*v1(),o);A.osc('sine',104,t,.1,.26,o,50);A.nz(t+.02,.07,.05,'highpass',2500,o)},
  // luta e corpo
  hit:(A,t,o)=>{A.nz(t,.03,.34,'bandpass',1700*v1(),o,1);A.nz(t+.01,.1,.26,'lowpass',700,o);A.osc('sine',126,t,.1,.3,o,56)},
  hurt:(A,t,o)=>{A.nz(t,.05,.42,'lowpass',1200,o);A.osc('sine',118,t,.2,.6,o,42);A.osc('sawtooth',172*v1(),t+.02,.2,.16,o,74);A.nz(t+.1,.22,.13,'bandpass',640,o,1.4)},
  crit:(A,t,o)=>{A.nz(t,.02,.6,'highpass',2600,o);A.nz(t,.3,.42,'lowpass',1500,o);A.osc('sine',92,t,.42,.75,o,32);A.voz('sino',nt(2,50),t+.01,.7,.2,o)},
  ko:(A,t,o)=>{A.osc('sine',150,t,.7,.6,o,30);A.nz(t,.35,.3,'lowpass',620,o);A.nz(t+.34,.18,.24,'lowpass',300,o);A.voz('voz',nt(0,38),t,.9,.16,o)},
  shield:(A,t,o)=>{A.nz(t,.05,.24,'bandpass',2400,o,3);for(const g of[0,4])A.voz('sino',nt(g,62),t,.5,.17,o)},
  scare:(A,t,o)=>{for(const m of[62,63,68,69])toca('cordas',m,t,1.5,.2,o,{at:.01,rel:.5,rev:.7});A.osc('sine',58,t,.9,.8,o,28);A.nz(t,.5,.22,'bandpass',900,o,2)},
  roar:(A,t,o)=>{toca('trompa',43,t,.9,.4,o,{at:.01,rev:.6});toca('trompa',44,t,.9,.3,o,{at:.01,rev:.6});A.osc('sine',66,t,.6,.7,o,34);A.nz(t,.4,.22,'bandpass',420,o)},
  die:(A,t,o)=>{[4,3,1,0].forEach((g,i)=>toca('cello',nt(g,38),t+i*.52,1.1,.36,o,{at:.05,rel:.4,rev:.8}));A.osc('sine',70,t+1.6,1.6,.5,o,28);A.voz('sino',nt(0,50),t+1.56,2.4,.26,o)},
  // avisos: sempre dentro do modo, para somar com a trilha
  ui:(A,t,o)=>{A.nz(t,.018,.11,'bandpass',1500,o,2.4);A.osc('triangle',294,t,.04,.09,o)},
  bad:(A,t,o)=>{A.osc('triangle',123,t,.13,.26,o,98);A.nz(t,.05,.14,'lowpass',480,o)},
  open:(A,t,o)=>{A.nz(t,.05,.16,'bandpass',900,o,3);[0,2,4,7].forEach((g,i)=>toca('harpa',nt(g),t+.03+i*.07,1.2,.2,o,{rev:.5}))},
  heal:(A,t,o)=>{[0,4,5,7].forEach((g,i)=>toca('harpa',nt(g,62),t+i*.09,1.4,.19,o,{rev:.6}));toca('oohs',nt(4,50),t,1.1,.1,o,{at:.2,rel:.4,rev:.7})},
  perf:(A,t,o)=>{[4,7,9].forEach((g,i)=>A.voz('sino',nt(g,74),t+i*.045,.4,.12,o))},
  lvl:(A,t,o)=>{[0,4,7,8,11].forEach((g,i)=>toca('dulcimer',nt(g,62),t+i*.1,1.2,.28,o,{rev:.5}));for(const g of[0,4])toca('trompa',nt(g,50),t+.4,1.4,.2,o,{at:.04,rev:.5});A.voz('sino',nt(0,62),t+.42,1.4,.2,o)},
  win:(A,t,o)=>{[0,2,4,7].forEach((g,i)=>toca('nylon',nt(g,50),t+i*.09,1.6,.34,o,{rev:.4}));toca('flauta',nt(4,62),t+.36,.8,.14,o,{at:.03,rev:.5})},
  capt:(A,t,o)=>{[0,4,7,9,11,14].forEach((g,i)=>toca('harpa',nt(g,50),t+i*.08,1.6,.24,o,{rev:.7}))},
  react:(A,t,o)=>{toca('bandolim',nt(4),t,.4,.24,o);toca('bandolim',nt(7),t+.08,.6,.24,o)}};
 const f0=Au.fx;Au.fx=function(n){if(this.ctx&&window.Nat&&Nat.fx(n,this))return;if(!this.ctx||PF.nit=='leve'||!S[n])return f0.call(this,n);const c=this.corpo&&['ui','bad','lvl','win','open','coin','perf','heal','pick'].includes(n)?this.corpo:this.sfx;
  // passo: um pouco para cada lado, mais baixo agachado
  if(['step','snow','mud','wood','tap'].includes(n)&&this.ctx.createStereoPanner){this.pe=!this.pe;const p=this.ctx.createStereoPanner(),g=this.ctx.createGain();p.pan.value=this.pe?.22:-.22;g.gain.value=typeof agachado=='function'&&P&&agachado()?.45:P&&P.dash>.2?1.9:1.25;p.connect(g);g.connect(c);S[n](this,this.t,p);setTimeout(()=>g.disconnect(),900);return}
  S[n](this,this.t,c)};
 Au.SONS=Object.keys(S)}
