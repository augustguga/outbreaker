'use strict';
/* ================= ESTILOS: rock, horror, medieval e lo-fi. Cada um arranja o mesmo compasso do seu jeito =================
   x: {t inicio, b tempo em segundos, i compasso, ac acorde (3 notas MIDI), o saida, f forca, sec secao, mel [[tempo,dur,nota]]} */
const Est={
 // guitarra suja: duas ondas, quinta e distorcao, com abafado curto ou nota aberta
 guita(m,t,d,v,o,ab){const c=Au.ctx;if(!this.sh||this.shc!=c){const cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cv[i]=Math.tanh(x*9)*.8}const w=this.sh=c.createWaveShaper(),l=c.createBiquadFilter(),h=c.createBiquadFilter();this.shc=c;w.curve=cv;h.type='highpass';h.frequency.value=90;l.type='lowpass';l.frequency.value=3400;l.Q.value=.9;const cx=c.createBiquadFilter(),mx=c.createBiquadFilter();cx.type='peaking';cx.frequency.value=130;cx.gain.value=5;cx.Q.value=1.1;mx.type='peaking';mx.frequency.value=520;mx.gain.value=-5;mx.Q.value=.9;w.connect(h);h.connect(cx);cx.connect(mx);mx.connect(l);this.sai=l}if(this.saiO!=o){try{this.sai.disconnect()}catch(e){}this.sai.connect(o);this.saiO=o}const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);if(ab)g.gain.exponentialRampToValueAtTime(.001,t+Math.min(d,.16));else{g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d)}for(const[q,e]of[[0,-6],[0,7],[7,3]]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=f0(m+q);s.detune.value=e;s.connect(g);s.start(t);s.stop(t+d+.05)}g.connect(this.sh);Au.nz(t,.018,v*.5,'bandpass',2100,this.sh,.8)},
 // tecla macia de lo-fi: seno com leve tremor
 tecla(m,t,d,v,o){const c=Au.ctx,g=c.createGain(),l=c.createBiquadFilter(),lf=c.createOscillator(),lg=c.createGain();l.type='lowpass';l.frequency.value=1500;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);lf.frequency.value=4.6;lg.gain.value=4;lf.connect(lg);for(const[r,p]of[[1,1],[2,.22],[4,.06]]){const s=c.createOscillator(),k=c.createGain();s.frequency.value=f0(m)*r;lg.connect(s.detune);k.gain.value=p;s.connect(k);k.connect(l);s.start(t);s.stop(t+d+.05)}l.connect(g);g.connect(o);lf.start(t);lf.stop(t+d+.05)},
 bx:a=>{const m=a[0]>=48?a[0]-12:a[0];return m<34?m+12:m},
 rock(x){const{t,b,i,ac,o,f}=x,r=this.bx(ac),q=i%4,seco=x.sec==3,D=(k,z,v)=>Au.drum(k,t+z*b,v*f,o);
  const G=[[0,.5,0],[.5,.25,1],[.75,.25,1],[1,.5,1],[1.5,.5,0],[2,.25,1],[2.25,.25,1],[2.5,.5,0],[3,.5,1],[3.5,.5,0]],H=[[0,1.5,0],[1.5,.5,1],[2,1,0],[3,.5,1],[3.5,.5,1]];
  for(const[z,d,a]of(x.sec%2?H:G))if(!seco||z<2)this.guita(r+(q==3&&z>=3?(z>3?3:1):0)+(r<40?0:0),t+z*b,d*b*.94,a?.16*f:.2*f,o,a);
  for(const z of[0,1.5,2,3.5])Au.osc('triangle',f0(r),t+z*b,.6*b,.6*f,o);
  if(seco){D('bd',0,.7);D('hh',1,.4);D('hh',2,.4);D('hh',3,.4);return}
  const K=[[0,1.5,2],[0,.75,2,2.5],[0,1.5,2.25,2.5],[0,.5,2,2.5]][q];for(const z of K)D('bd',z,.8);D('sn',1,.75);D('sn',3,.8);for(let k=0;k<8;k++)D('hh',k/2,k%2?.3:.5);if(x.sec==2)for(let k=0;k<8;k++)D('bd',k/2+.25,.4);if(!(i%8))D('cy',0,.7);if(i%8==7)for(let k=0;k<4;k++)D(k<2?'sn':'tm',3+k/4,.6)},
 medieval(x){const{t,b,i,ac,o,f}=x,r=this.bx(ac);
  // bordao de gaita, alaude dedilhado, tamborim e pifano
  if(!(i%2))for(const m of[x.tom,x.tom+7])Au.voz('grave',(m>=48?m:m+12),t,b*7.4,.055*f,o);
  const P=[[0,1,2,1,0,2],[0,2,1,2,1,0],[2,1,0,1,2,1]][(i+x.sec)%3];P.forEach((k,j)=>Au.pluck(ac[k]+(j==3?12:0),t+j*b*4/6,.15*f*(j%3?.7:1),1.1,o));Au.pluck(r,t,.24*f,1.6,o);Au.pluck(r+7,t+b*2,.17*f,1.4,o);
  if(x.sec!=3){for(const[z,v]of[[[0,.5],[1.33,.22],[2,.4],[2.66,.18],[3.33,.26]],[[0,.5],[.66,.2],[1.33,.3],[2.66,.4]],[[0,.4],[1,.24],[2,.42],[3,.2],[3.33,.2],[3.66,.3]]][(i*5>>1)%3])Au.osc('sine',z?150:110,t+z*b,.22,v*f*.7,o,52);for(const z of x.sec?[.66,2,3.33]:[2])Au.nz(t+z*b,.06,.1*f,'highpass',5200,o)}},
 lofi(x){const{t,b,i,ac,o,f}=x,r=this.bx(ac),sw=.62,s7=ac[2]+3+(i%2);
  for(const[j,m]of[ac[0],ac[1],ac[2],s7].entries())this.tecla(m+(m<52?12:0),t+j*.014,b*2.6,.075*f,o);if(i%4>1)for(const m of[ac[1],s7])this.tecla(m+12,t+b*(2+sw),b*1.3,.05*f,o);
  Au.osc('sine',f0(r),t,b*1.5,.42*f,o);Au.osc('sine',f0(r+(i%2?7:0)),t+b*(2+sw),b,.3*f,o);
  Au.nz(t,b*4,.012,'bandpass',2400,o,.4);for(let k=0;k<5;k++)if(hash2(i,k,91)<.6)Au.nz(t+hash2(i,k,92)*b*4,.008,.07,'highpass',3000,o);
  if(x.sec==3)return;const D=(z,fr,d,v)=>Au.osc('sine',fr,t+z*b,d,v*f,o,44),S=z=>Au.nz(t+z*b+.012,.13,.16*f,'bandpass',1700,o,.8);D(0,118,.2,.5);D(2+(i%2?sw:.5),112,.18,.36);S(1);S(3);if(i%4==3)S(3.75);for(let k=0;k<4;k++){Au.nz(t+k*b,.03,.05*f,'highpass',7000,o);if(hash2(i,k,17)<.7)Au.nz(t+(k+sw)*b,.025,.034*f,'highpass',7600,o)}},
 horror(x){const{t,b,i,ac,o,f}=x,r=this.bx(ac);
  // chao que range: duas notas a um semitom, subindo e sumindo
  const c=Au.ctx,g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.Q.value=5;l.frequency.setValueAtTime(180,t);l.frequency.linearRampToValueAtTime(x.sec==2?1100:560,t+b*3);l.frequency.linearRampToValueAtTime(160,t+b*4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.1*f,t+b*2.6);g.gain.linearRampToValueAtTime(0,t+b*4.1);for(const m of[r+12,r+13,r+18]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=f0(m);s.detune.value=hash2(i,m,3)*18-9;s.connect(l);s.start(t);s.stop(t+b*4.2)}l.connect(g);g.connect(o);
  if(x.sec!=3)for(const[z,v]of[[0,.6],[.42,.36]])Au.osc('sine',56,t+z*b,.3,v*f,o,36);
  const h=hash2(i,5,23);if(h<.34)Au.pluck(ac[1]+13,t+b*(1+h*4),.16*f,2.4,o);else if(h<.5)for(let k=0;k<6;k++)Au.nz(t+b*2+k*.07,.04,.05*f,'bandpass',900+k*260,o,9);else if(h<.62)Au.voz('voz',r+25,t+b*2,b*1.8,.05*f,o);
  if(i%8==7){Au.nz(t+b*2,b*2,.12*f,'bandpass',700,o,3);Au.osc('sine',44,t+b*3.9,1.2,.6*f,o,30)}}};
// nivel de cada estilo, medido com o som pronto, para nenhum gritar mais que o outro
const NIVF={epico:1.15,rock:.85,medieval:1.3,lofi:1.2,horror:1.25};
const NIV={epico:.55,rock:.5,medieval:1.7,lofi:1.5,horror:1.25};
// estilo da luta: comeca pela cara do bicho, vira guerra quando ele se fere e rock no desespero
const EST_VOZ={sino:'horror',vidro:'horror',voz:'horror',grave:'horror',corda:'medieval',sopro:'medieval',osso:'medieval'};
const estiloLuta=(u,fase)=>u.final?['horror','epico','epico'][fase]:u.boss||u.reg?['medieval','epico','epico'][fase]:[EST_VOZ[(BST[u.k]||{}).v]||'horror','medieval','rock'][fase];
