'use strict';
/* ================= ORQUESTRA: cordas, metais, coro e tambores grandes por cima do rock, e os temas de vitoria ================= */
Object.assign(Est,{
 // varias ondas desafinadas num filtro so. ab: brilho no ataque e no corpo
 massa(ms,t,d,v,o,{at=.08,so=.25,ab=[900,2400,1500],n=2,ty='sawtooth',vib=0}={}){const c=Au.ctx,g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.Q.value=.7;l.frequency.setValueAtTime(ab[0],t);l.frequency.linearRampToValueAtTime(ab[1],t+at*1.4);l.frequency.linearRampToValueAtTime(ab[2],t+Math.max(at*2,d));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,t+Math.max(at,d*.85));g.gain.linearRampToValueAtTime(0,t+d+so);l.connect(g);g.connect(o);g.connect(Au.rev);let lg=null;if(vib){const lf=c.createOscillator();lg=c.createGain();lf.frequency.value=5.3;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(vib,t+Math.min(d,.7));lf.connect(lg);lf.start(t);lf.stop(t+d+so)}for(const m of ms)for(let i=0;i<n;i++){const s=c.createOscillator();s.type=ty;s.frequency.value=f0(m);s.detune.value=(i-(n-1)/2)*9+(m%3)-1;if(lg)lg.connect(s.detune);s.connect(l);s.start(t);s.stop(t+d+so+.05)}},
 cordas(ms,t,d,v,o){this.massa(ms,t,d,v/Math.sqrt(ms.length),o,{at:.12,so:.3,vib:6,n:2})},
 arco(m,t,d,v,o){this.massa([m],t,d*.5,v,o,{at:.008,so:.07,ab:[2200,3600,900],n:1})},
 metal(ms,t,d,v,o){this.massa(ms,t,d,v/Math.sqrt(ms.length),o,{at:.045,so:.16,ab:[300,3000,1500],n:2,vib:5})},
 // coro em "ah": tres formantes em paralelo
 coral(ms,t,d,v,o){const c=Au.ctx,g=c.createGain(),e=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v/Math.sqrt(ms.length),t+Math.min(.22,d*.3));g.gain.setValueAtTime(v/Math.sqrt(ms.length),t+d*.85);g.gain.linearRampToValueAtTime(0,t+d+.35);for(const[f,q,p]of[[700,5,1],[1150,7,.6],[2700,9,.28]]){const b=c.createBiquadFilter(),k=c.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;k.gain.value=p*2.4;e.connect(b);b.connect(k);k.connect(g)}g.connect(o);g.connect(Au.rev);for(const m of ms)for(const z of[-9,8]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=f0(m);s.detune.value=z;s.connect(e);s.start(t);s.stop(t+d+.4)}},
 taiko(t,v,o,f=96){Au.osc('sine',f,t,.62,v,o,34);Au.osc('triangle',f*1.9,t,.14,v*.4,o,60);Au.nz(t,.09,v*.35,'lowpass',900,o);const g=Au.nz(t,.5,v*.12,'lowpass',240,o);g.connect(Au.rev)},
 // prato ao contrario: puxa o ouvido para o proximo golpe
 sobeP(t,d,v,o){const c=Au.ctx,s=c.createBufferSource(),g=c.createGain(),h=c.createBiquadFilter();s.buffer=Au.noise;s.loop=true;h.type='highpass';h.frequency.setValueAtTime(5200,t);h.frequency.linearRampToValueAtTime(2200,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d);g.gain.linearRampToValueAtTime(0,t+d+.04);s.connect(h);h.connect(g);g.connect(o);s.start(t);s.stop(t+d+.1)},
 /* rock com orquestra: o arco corre em colcheias, o coro segura o acorde, os metais respondem no fim da frase */
 epico(x){if(PF.nit=='leve'||UI.q<1&&!PF.part)return this.rock(x);const{t,b,i,ac,o,f}=x,q=i%4,sec=x.sec,up=m=>{while(m<55)m+=12;while(m>79)m-=12;return m},A=ac.map(up).sort((a,z)=>a-z),r=A[0];this.rock({...x,f:f*(sec==3?.5:.8)});
  const O=[[0,1,2,1,0,1,2,1],[0,0,2,0,1,0,2,0],[2,1,0,1,2,1,0,1]][(i>>2)%3];if(sec!=3||q>1)for(let k=0;k<8;k++)this.arco(A[O[k]]+(sec==2&&k%4==3?12:0),t+k*b/2,b/2,(k%2?.075:.11)*f,o);if(sec==2)for(let k=0;k<8;k++)this.arco(A[O[k]]-12,t+k*b/2+b/4,b/2,.05*f,o);
  this.coral(sec%2?[A[0],A[1],A[2]]:[A[0],A[2]],t,b*3.9,(sec==2?.17:.12)*f,o);this.cordas([this.bx(ac)+12,A[2]],t,b*3.9,.1*f,o);
  this.taiko(t,.75*f,o);if(sec!=3){this.taiko(t+b*2.5,.45*f,o,110);if(q==3)for(let k=0;k<6;k++)this.taiko(t+b*(2.5+k*.25),(.3+k*.07)*f,o,120-k*5)}
  if(q==3){this.metal([A[0],A[2]],t+b*2,b*.9,.16*f,o);this.metal([A[1],A[2]+(sec==2?5:0)],t+b*3,b*.9,.18*f,o)}if(q==0&&i)this.metal([this.bx(ac)+12,r],t,b*1.6,.16*f,o);
  if(i%8==7)this.sobeP(t+b*1.5,b*2.45,.16*f,o);if(!(i%8))Au.drum('cy',t,.9*f,o)}});
/* ================= VITORIA: a melodia menor da luta vira maior. Quanto maior o monstro, maior a festa =================
   acordes e notas em semitons a partir da tonica; tempo em batidas */
const VIT={
 1:{bpm:124,ac:[[0,1,-4],[1,1,-2],[2,4,0]],mel:[[0,.5,0],[.5,.5,3],[1,.5,2],[1.5,.5,5],[2,.75,7],[2.75,.25,9],[3,3,12]],cama:.75},
 2:{bpm:120,ac:[[0,2,-4],[2,2,-2],[4,2,-7],[6,1,-4],[7,1,-2],[8,4,0]],mel:[[0,.75,3],[.75,.25,3],[1,1,8],[2,.75,5],[2.75,.25,7],[3,1,10],[4,1,9],[5,1,12],[6,1,8],[7,1,10],[8,4,12]],cama:.9,coro:1},
 3:{bpm:112,ac:[[0,2,-4],[2,2,-2],[4,2,0],[6,2,-7],[8,2,-4],[10,2,-2],[12,5,0]],mel:[[0,.75,3],[.75,.25,3],[1,1,8],[2,.75,5],[2.75,.25,7],[3,1,10],[4,1.5,12],[5.5,.5,9],[6,1,7],[7,1,9],[8,.75,8],[8.75,.25,10],[9,1,12],[10,.75,10],[10.75,.25,12],[11,1,14],[12,5,16]],cama:1,coro:1,guita:1},
 4:{bpm:96,ac:[[0,4,-4],[4,4,-2],[8,4,0],[12,2,-7],[14,2,-2],[16,2,-4],[18,2,-2],[20,2,0],[22,2,-7],[24,2,-4],[26,2,-2],[28,8,0]],mel:[[0,2,0],[2,2,3],[4,2,2],[6,2,5],[8,3,7],[11,1,9],[12,2,5],[14,2,2],[16,.75,3],[16.75,.25,3],[17,1,8],[18,.75,5],[18.75,.25,7],[19,1,10],[20,1.5,12],[21.5,.5,9],[22,1,7],[23,1,9],[24,.75,8],[24.75,.25,10],[25,1,12],[26,.75,10],[26.75,.25,12],[27,1,14],[28,8,16]],cama:1,coro:1,guita:1,calmo:16}};
const TERC={0:[0,4,7],'-2':[0,4,7],'-4':[0,4,7],'-7':[0,4,7]},durV=g=>{const V=VIT[g];return V.ac.reduce((m,a)=>Math.max(m,a[0]+a[1]),0)*60/V.bpm};
const grauV=(L,q)=>L.some(u=>u.final)?4:L.some(u=>u.boss||u.reg)?3:L.some(u=>BST[u.k]&&(BST[u.k].r>1||BST[u.k].ev2))||L.length>1&&q>=80?2:1;
function vitoria(g,q=80,tom=50){if(!Au.ctx)return 0;const c=Au.ctx,V=VIT[g],b=60/V.bpm,t0=Au.t+.12,o=c.createGain();o.gain.value=[0,.95,.84,.74,.74][g];o.connect(Au.mus);const D0=durV(g);Trk.vit=t0+D0-.3;Trk.vitom=tom;
 for(const[z,d,r]of V.ac){const t=t0+z*b,m=tom+r,A=TERC[r].map(k=>m+k),quieto=z<(V.calmo||0),fim=z+d>=V.ac[V.ac.length-1][0]+d;Est.cordas([...A.map(k=>k+12)],t,d*b,.16*V.cama,o);Au.osc('sine',f0(m-12<33?m:m-12),t,d*b*1.1,.42,o);if(V.coro)Est.coral([A[0]+12,A[1]+12,A[2]+12],t,d*b,quieto?.14:.24,o);if(quieto)continue;Est.taiko(t,.9,o);if(d>1&&!fim)Est.taiko(t+b,.5,o,112);if(V.guita){Est.guita(m-12<38?m:m-12,t,d*b*.95,.15,o,0)}if(!fim)for(let k=0;k<d*2;k++)Est.arco(A[k%3]+24,t+k*b/2,b/2,.07,o)}
 for(const[z,d,n]of V.mel){const t=t0+z*b,quieto=z<(V.calmo||0),m=tom+12+n;if(quieto){Au.voz('sopro',m,t,d*b*.95,.22,o);continue}Est.metal([m],t,d*b*.92,.24,o);if(g>1)Est.metal([m-12],t,d*b*.92,.14,o);if(V.guita)Est.guita(m,t,d*b*.95,.1,o,0);if(q>=80)Au.voz('sino',m+12,t,d*b,.1,o)}
 const L=V.ac[V.ac.length-1],tf=t0+L[0]*b;Est.sobeP(tf-b*1.6,b*1.58,.2,o);Au.drum('cy',tf,1,o);for(let k=0;k<(g>2?6:3);k++)Est.taiko(tf-b+k*b/(g>2?6:3),.4+k*.08,o,120);if(g>2){Est.taiko(tf+b*2,.8,o);Est.taiko(tf+b*3,1,o,84);Au.drum('cy',tf+b*3,.8,o)}if(q>=90)[0,4,7,12,16].forEach((k,i)=>Au.voz('sino',tom+24+k,tf+b*(.5+i*.25),1.2,.13,o));
 setTimeout(()=>o.disconnect(),(D0+4)*1000);return D0}
if(typeof module!='undefined')module.exports={VIT};
