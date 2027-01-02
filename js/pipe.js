'use strict';
/* ================= FOLEGO: a voz de orgao do DIRGEPIPE, sons no lugar certo e o desenho dos tubos. A casa dele esta em covil.js ================= */
Object.assign(OBJ,{130:{s:1,des:1,n:'DIRGEPIPE',l:[70,'#5affd8']},140:{s:1,des:1,mudo:1,n:'Tubos velhos'}});LY[130]=-26;
const agora=()=>performance.now()/1000,NDP='DIRGEPIPE';
// orgao: a mesma onda com harmonicos de tubo, um pouco de ar na boca
function orgao(ms,t,d,v,o,{at=.05,so=.22,cai=0}={}){const c=Au.ctx;if(!c)return;if(orgao.c!=c){orgao.c=c;const r=new Float32Array(17),i=new Float32Array(17);[[1,1],[2,.75],[3,.42],[4,.5],[6,.24],[8,.3],[12,.1],[16,.07]].forEach(([k,p])=>i[k]=p);orgao.w=c.createPeriodicWave(r,i)}const g=c.createGain(),V=v/Math.sqrt(ms.length);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(V,t+at);g.gain.setValueAtTime(V,t+Math.max(at,d));g.gain.linearRampToValueAtTime(0,t+d+so);g.connect(o);if(o==Au.mus||o==Au.sfx){const z=c.createGain();z.gain.value=.6;g.connect(z);z.connect(Au.rev)}for(const m of ms)for(const e of[-4,5]){const s=c.createOscillator();s.setPeriodicWave(orgao.w);s.frequency.setValueAtTime(f0(m)/2,t);if(cai)s.frequency.linearRampToValueAtTime(f0(m+cai)/2,t+d+so);s.detune.value=e+(m%3);s.connect(g);s.start(t);s.stop(t+d+so+.05)}Au.nz(t,.07,v*.3,'bandpass',f0(ms[0])*3,g,1.4)}
// poe um som num ponto do lugar: direcao na orelha, abafado pela parede
function somEm(x,y,f,ms=3000,v=1){if(!Au.ctx||Au.ctx.state!='running')return;const c=Au.ctx,O=ouvido(x,y),g=c.createGain(),l=c.createBiquadFilter(),e=espaco(x,y,Au.sfx),z=c.createGain();g.gain.value=Math.max(.05,O.g)*v;l.type='lowpass';l.frequency.value=O.lp;z.gain.value=.7+O.d/400;g.connect(l);l.connect(e);l.connect(z);z.connect(Au.rev);f(g);setTimeout(()=>{e.disconnect();z.disconnect()},ms+3200)}
const Ten={para(){},
 acorde(ms,d,v=.34){orgao(ms,Au.t,d,v,Au.sfx,{at:.09,so:.9})},
 batida(n){for(let i=0;i<n;i++){Au.osc('sine',58,Au.t+i*.85,.15,.42,Au.sfx,37);Au.osc('sine',50,Au.t+i*.85+.18,.16,.3,Au.sfx,33)}},
 // o ar indo para dentro dele: chiado que sobe, couro esticando, tudo em volta afina
 inspira(o,t,d,v=1){const c=Au.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=Au.noise;s.loop=true;b.type='bandpass';b.Q.value=2.2;b.frequency.setValueAtTime(240,t);b.frequency.exponentialRampToValueAtTime(2600,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.95*v,t+d*.92);g.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(g);g.connect(o);s.start(t);s.stop(t+d+.05);for(let i=0;i<9;i++){const u=i/9;Au.nz(t+d*u,.05,.22*v*(1+u),'bandpass',300+i*70,o,9);Au.osc('sawtooth',70+i*9,t+d*u,.07,.09*v,o,58+i*9)}orgao([38,39],t+d*.35,d*.6,.12*v,o,{at:d*.5,so:.05,cai:5})},
 // grito de orgao: todos os tubos de uma vez, meio tom fora, dobrando para cima e quebrando
 grito(o,t,d,v=1){orgao([38,50,51,57,63,69],t,d*.82,.62*v,o,{at:.05,so:d*.18,cai:-3});orgao([74,75,81],t+.12,d*.6,.26*v,o,{at:d*.25,so:d*.3,cai:4});Au.nz(t,d*.9,.36*v,'bandpass',1500,o,.7);Au.osc('sawtooth',98,t,d*.9,.34*v,o,41);Au.osc('sine',52,t,d*.8,.8*v,o,30);for(let i=0;i<d*9;i++)Au.nz(t+i/9,.03,.2*v,'bandpass',700+(i%3)*400,o,4)},
 // perseguicao: patas e tubos batendo, do lugar onde ele esta
 corre(m,d,dt){if(!Au.ctx)return;if(m.par){if((this.fa=(this.fa||0)-dt)<0){this.fa=.6;somEm(m.x,m.y,g=>{Au.nz(Au.t,.34,.7,'bandpass',820,g,1.6);Au.nz(Au.t+.36,.2,.5,'bandpass',1300,g,1.6)},900,1.7)}return}if((this.ps=(this.ps||0)-dt)<0){this.ps=.135;this.pn=(this.pn||0)+1;const k=this.pn;somEm(m.x,m.y,g=>{Au.osc('sine',k%2?92:78,Au.t,.13,1,g,38);Au.nz(Au.t,.05,.5,'lowpass',1200,g);if(k%3==0)Au.nz(Au.t,.09,.3,'bandpass',2300,g,9);if(k%5==0)orgao([45+k%4*3],Au.t,.12,.3,g,{at:.01,so:.12,cai:-6})},600,1.9)}},
 solta(k){const a=Math.random()*TAU,r=rnd(130,250),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=Au.t;somEm(x,y,g=>{
  if(k=='metal'){const n=rint(3,7);for(let i=0;i<n;i++){const f=rnd(260,900);Au.osc('sawtooth',f,t+i*.17,.2,.1,g,f*rnd(.8,1.3));Au.nz(t+i*.17,.16,.24,'bandpass',f*2.2,g,14)}}
  if(k=='longe')for(let i=0;i<5;i++){Au.osc('sine',72,t+i*.62,.16,.9,g,34);Au.nz(t+i*.62,.05,.25,'lowpass',500,g)}
  if(k=='gota')for(const z of[0,.13])Au.osc('sine',1500,t+z,.05,.22,g,820);
  if(k=='tubo')orgao([pick([38,39,43,45,46])],t,rnd(.9,2.2),.4,g,{at:.5,so:.8,cai:rnd(-1,.4)});
  if(k=='ar')Au.nz(t,1.5,.5,'bandpass',rnd(500,900),g,1.2);
  if(k=='madeira')for(let i=0;i<rint(5,11);i++)Au.nz(t+i*rnd(.05,.09),.025,.5,'bandpass',rnd(500,900),g,12)},2600,1.5)},
};
/* a casa por fora e por dentro: pecas em 3D antigo (ferramentas/ps1/casa.js), em tres momentos da respiracao: vazio, meio, cheio */
const PCASA={porta:[0,0,200,160,100,152],garg1:[0,161,67,123,34,119],garg2:[0,285,63,103,30,98],coluna:[0,389,57,116,31,112]},CASAI=new Image();CASAI.src='assets/casa.webp?'+(typeof VERS=='undefined'?'':VERS);
const folegoC=(t,f=0)=>Math.round(1+.99*Math.sin(t*1.15+f));
let CASAE=null;// a mesma folha na penumbra, para o que fica atras do monstro
const casaEsc=()=>{if(!CASAE){CASAE=mk(CASAI.naturalWidth,CASAI.naturalHeight);const c=CASAE.getContext('2d');c.drawImage(CASAI,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(14,5,16,.56)';c.fillRect(0,0,CASAE.width,CASAE.height)}return CASAE};
function pecaC(x,n,X,Y,h,ar=1,esc=0){if(!CASAI.complete||!CASAI.naturalWidth)return 0;const q=PCASA[n],z=h/q[5],s=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;x.drawImage(esc?casaEsc():CASAI,q[0]+ar*q[2],q[1],q[2],q[3],X-q[4]*z,Y-q[5]*z,q[2]*z,q[3]*z);x.imageSmoothingEnabled=s;return h}
// uma garganta que brota do chao. luz: o folego aceso na boca
function gargD(x,X,Y,H,n,ar,luz=0,esc=0){pecaC(x,n,X,Y,H,ar,esc);if(luz>0){const r=H*.17;x.globalCompositeOperation='lighter';x.globalAlpha=luz;x.drawImage(A.glow('#5affd8'),X-r*1.4,Y-H-r,r*2.8,r*2.8);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
function confessionario(x,X,Y){pg(x,[[X-10,Y+1],[X-10,Y-34],[X,Y-42],[X+10,Y-34],[X+10,Y+1]],'#2c1a18');pg(x,[[X-7.4,Y-1],[X-7.4,Y-32],[X+7.4,Y-32],[X+7.4,Y-1]],'#4a2c22');for(let k=0;k<6;k++){x.fillStyle='#120a0c';x.fillRect(X-5.4,Y-29+k*3.1,10.8,1.7)}x.fillStyle='#b8862e';x.fillRect(X-.7,Y-39.6,1.4,5);x.fillRect(X-2.2,Y-38.2,4.4,1.3);}
{const dA=desDraw;desDraw=function(x,o,i,j,t){if(o!=130&&o!=140)return dA(x,o,i,j,t);const X=i*16+8,Y=j*16+15;x.lineCap=x.lineJoin='round';
 if(o==140){pecaC(x,'coluna',X,Y,44,folegoC(t,i));return}
 if(o==130){pecaC(x,'porta',X,Y+4,70,folegoC(t));luzV(x,X,Y-20,'#5affd8',.2+.2*(.5+.5*Math.sin(t*1.15)),30);return}}}
