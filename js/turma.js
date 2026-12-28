'use strict';
/* ================= BANDA: instrumentos gravados tocando ao vivo com voce, e melodias com forma completa ================= */
const Turma={b:null,off:0,ped:0,
 async carrega(){if(this.ped||!Au.ctx)return;this.ped=1;try{const a=await(await fetch('musicas/banda.mp3?v=1')).arrayBuffer(),b=await new Promise((s,n)=>Au.ctx.decodeAudioData(a,s,n)),d=b.getChannelData(0),f=b.sampleRate;let m=0,i0=.2*f|0;for(let i=.1*f|0;i<.45*f;i++){const v=Math.abs(d[i]);if(v>m){m=v;i0=i}}this.off=i0/f-.2;this.b=b}catch(e){this.ped=0}},
 toca(k,m,t,d,v,out,o={}){if(!this.b)return false;const L=AMO[k];let q=L[0];for(const z of L)if(Math.abs(z[0]-m)<Math.abs(q[0]-m))q=z;const c=Au.ctx,s=c.createBufferSource(),g=c.createGain(),r=Math.pow(2,(m-q[0])/12);t=Math.max(c.currentTime,t);s.buffer=this.b;s.playbackRate.value=r;const D=Math.min(d+(o.rel??.18),(q[2]-.03)/r);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.at??.004));g.gain.setValueAtTime(v,Math.max(t+.01,t+D-(o.rel??.18)));g.gain.linearRampToValueAtTime(0,t+D);let u=g;if(o.pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=o.pan;g.connect(p);u=p}s.connect(g);u.connect(out||Au.mus);if(o.rev!==0){const w=c.createGain();w.gain.value=o.rev??.35;u.connect(w);w.connect(Au.rev)}s.start(t,q[1]+this.off,D*r+.02);return true},
 bate(k,m,t,v,out,o={}){const q=AMO[k].find(z=>z[0]==m);return this.toca(k,m,t,q?q[2]:.4,v,out,{rev:.2,rel:.05,...o})}};
{const i=Au.init;Au.init=function(){i.call(this);Turma.carrega()}}
/* ---------- forma: apresenta, responde, contrasta e conclui. Quatro compassos viram dezesseis ----------
   A  a melodia, terminando em suspenso | A' de novo, agora fechando | B a mesma ideia levada para outros graus | A'' volta e conclui */
function desenvolve(S){const oito=S.mel.length==8;if(S.mel.length!=4&&!oito)return S;const P=b=>b.split(' ').map(q=>{const[g,d]=q.split('.');return[g=='-'?null:+g,+d]}),J=b=>b.map(q=>(q[0]==null?'-':q[0])+'.'+q[1]).join(' '),T8=S.mel.map(P),m=oito?[T8[0],T8[1],T8[2],T8[7]]:T8,C8=S.mel.map((_,i)=>S.ch[i%S.ch.length]),c=oito?[C8[0],C8[1],C8[2],C8[7]]:C8,fr=['frigio','dom'].includes(S.m),V=fr?1:4;
 const leva=(b,k)=>{let n=b.map(([g,d])=>[g==null?null:g+k,d]),x=n.filter(q=>q[0]!=null).map(q=>q[0]);if(Math.max(...x)>8)n=n.map(([g,d])=>[g==null?null:g-7,d]);x=n.filter(q=>q[0]!=null).map(q=>q[0]);if(Math.min(...x)<0)n=n.map(([g,d])=>[g==null?null:g<0?g+7:g,d]);return n};
 // quebra uma nota longa com a vizinha de cima
 const passa=b=>{const i=b.findIndex(q=>q[0]!=null&&q[1]>=4),n=b.map(q=>[...q]);if(i<0)return n;const[g,d]=n[i];n.splice(i,1,[g,d/2],[Math.min(8,g+1),d/2]);return n};
 const fim=(b,g)=>{const n=b.map(q=>[...q]);let i=n.length-1;while(i>0&&n[i][0]==null)i--;n[i][0]=g;return n};
 const ult=m[3].filter(q=>q[0]!=null).pop()[0],alto=ult>=6?1:0,ab=fim(m[3],alto?8:1),cs=[0,2,4].some(z=>(c[3]+z)%7==1)?c[3]:V;
 const mel=[...(oito?T8:[m[0],m[1],m[2],ab,m[0],passa(m[1]),m[2],fim(m[3],alto?7:0)]),leva(m[0],3),leva(m[1],3),leva(m[0],fr?1:4),fim(leva(m[2],0),V==1?1:4), m[0],m[1],passa(m[2]),fim(m[3],alto?7:0)].map(J),q=k=>(k+7)%7;
 return{...S,mel,ch:[...(oito?C8:[c[0],c[1],c[2],cs,c[0],c[1],c[2],c[3]]),q(c[0]+3),q(c[1]+3),q(c[0]+(fr?1:4)),V, c[0],c[1],c[2],c[3]]}}
{const M=MELO;MELO=function(id){if(typeof id=='string'&&id.endsWith('~~'))return MELC[id]||(MELC[id]=desenvolve(M(id.slice(0,-2))));return M(id)}}
const inteira=id=>[4,8].includes(MELO(id).mel.length)?id+'~~':id;
/* ---------- a turma que acompanha: cresce a cada parte ---------- */
const GUIA={corda:['bandolim',0,.16],sopro:['flauta',0,.13],voz:['oohs',0,.17],sino:['dulcimer',0,.17],vidro:['dulcimer',0,.15],osso:['bandolim',0,.15],grave:['rabeca',0,.12]};
// tocando pelo microfone, a guia quase some: senao a caixa de som acertaria as notas por voce
const mudaG=i=>In.src=='mic'&&i!='d'&&i!='p'?.3:1;
const turma=(id,inst,o={})=>b=>{const S=MELO(id),n=S.mel.length,i=(b.i%n+n)%n,t=b.t,s=b.st,tri=triad(id,i),pa=o.pa??Math.floor(i/4)%4,B=Turma,out=o.out||Au.mus,raiz=tri[0]-(tri[0]>52?24:12),quinta=raiz+(tri[2]-tri[0]),lento=S.bpm<62,esc=['frigio','dom'].includes(S.m),bat=inst=='d',f=(o.f||1)*1.45;
 B.toca('contra',raiz<28?raiz+12:raiz,t,s*6.5,.5*f,out);B.toca('contra',quinta<28?quinta+12:quinta,t+8*s,s*6,.4*f,out);
 const pt=lento?[0,null,1,null,2,null,1,null]:[0,2,1,2,0,2,1,2];pt.forEach((q,k)=>{if(q!=null)B.toca('nylon',tri[q],t+k*2*s,s*4,(k%4?.15:.21)*f*(bat?1.35:1),out,{pan:-.3})});
 if(pa>0&&!lento)for(const k of[4,12])for(const q of tri)B.toca('bandolim',q+12,t+k*s+.012*(q-tri[0])/7,s*1.4,.06*f,out,{pan:.35,rel:.06});
 if(pa==1||pa==3)for(const q of[tri[0],tri[2]])B.toca('acordeao',q,t,s*15,.055*f,out,{at:.18,rel:.25,pan:.2});
 if(pa==2||esc&&pa>0)for(const q of tri)B.toca('oohs',q,t,Math.min(2.2,s*15),.07*f,out,{at:.25,rel:.3});
 if(pa==3){const g=songBars(id)[i].filter(q=>q[2]>=4),M=MODE[S.m];for(const[st,,d,k]of g){const z=k-2;B.toca('rabeca',S.r+M[(z%7+7)%7]+12*Math.floor(z/7),t+st*s,d*s*.95,.075*f,out,{at:.06,rel:.12,pan:-.2})}}
 if(!bat){B.bate('bumbo',43,t,.4*f,out);if(pa>0){B.bate('bumbo',45,t+6*s,.16*f,out);B.bate('bumbo',43,t+8*s,.32*f,out);B.bate('bumbo',47,t+14*s,.13*f,out)}if(pa>0&&!lento)for(const k of[4,12])B.bate('bateria',54,t+k*s,.13*f,out,{pan:.3});if(pa==3&&!lento)for(const k of[2,6,10,14])B.bate('vassoura',42,t+k*s,.07*f,out,{pan:.3})}else for(let k=0;k<4;k++)Au.click(t+k*4*s,false);
 const G=GUIA[S.v]||GUIA.corda,gv=G[2]*(bat||inst=='p'?1.9:.8)*(o.guia??1)*f*(mudaG(inst));for(const[st,m,d]of songBars(id)[i])B.toca(G[0],m+G[1],t+st*s,d*s*.92,gv,out,{at:['flauta','rabeca','oohs'].includes(G[0])?.04:.004,pan:.08});return true};
{const a=songBack;songBack=function(id,inst,o={}){const velho=a(id,inst,o);return b=>!o.foe&&Turma.b?turma(id,inst)(b):velho(b)}}
/* tocar uma cancao agora e tocar a melodia inteira */
{const a=playSong;playSong=function(id,o={}){if(o.bars==2||o.oculta)return a(id,o);const k=inteira(id);return a(k,{...o,bars:MELO(k).mel.length})}}
/* ---------- lo-fi de verdade: fita, poeira, bateria atrasada e acordes com setima e nona ---------- */
const Fita={in:null,no(){if(this.in)return this.in;const c=Au.ctx,g=c.createGain(),w=c.createWaveShaper(),l=c.createBiquadFilter(),d=c.createDelay(.05),o=c.createOscillator(),og=c.createGain(),u=new Float32Array(513);for(let i=0;i<513;i++)u[i]=Math.tanh((i/256-1)*1.9)/1.15;w.curve=u;l.type='lowpass';l.frequency.value=3100;d.delayTime.value=.014;o.frequency.value=.55;og.gain.value=.0011;o.connect(og);og.connect(d.delayTime);o.start();const p=this.bomba=c.createGain();g.connect(w);w.connect(l);l.connect(d);d.connect(p);const V=c.createGain();V.gain.value=1.35;V.connect(Au.mus);p.connect(V);const S=this.seco=c.createGain();S.connect(V);return this.in=g}};
const lofi=id=>b=>{if(!Turma.b)return false;const c=Au.ctx,F=Fita.no(),S=MELO(id),n=S.mel.length,i=(b.i%n+n)%n,t=b.t,s=b.st,B=Turma,M=MODE[S.m],g0=S.ch[i%S.ch.length],nt=k=>S.r-12+M[(g0+k)%7]+12*Math.floor((g0+k)/7),ac=[0,2,4,6,8].map(nt),sw=s*.62;
 const po=(q,v)=>{Fita.bomba.gain.setTargetAtTime(.55,q,.008);Fita.bomba.gain.setTargetAtTime(1,q+.07,.11);B.bate('bateria',36,q,v,Fita.seco,{rev:.05})};
 po(t+.02,.55);if(i%2)po(t+5*s+sw,.3);else po(t+6*s+sw,.34);po(t+10*s,.45);
 for(const k of[4,12]){B.bate('bateria',40,t+k*s+.035,.24,F,{rev:.25});B.bate('vassoura',38,t+k*s+.05,.2,F)}
 for(let k=0;k<8;k++)B.bate('vassoura',42,t+k*2*s+(k%2?sw*.55:0)+Math.random()*.012,(k%2?.07:.13)*(.8+Math.random()*.4),F,{pan:.2,rev:.05});
 const go=i%2?[[0,6],[7,3.4],[12,3.6]]:[[0,7],[6+.6,3],[10,5]];for(const[q,d]of go)ac.forEach((m,j)=>B.toca('rhodes',m,t+q*s+j*.018,d*s,.1*(q?.75:1),F,{at:.006,rel:.25,pan:-.12}));
 const rz=ac[0]-24<28?ac[0]-12:ac[0]-24;B.toca('contra',rz,t+.01,s*5,.55,F,{rev:0});B.toca('contra',rz,t+6*s+sw,s*2,.32,F,{rev:0});B.toca('contra',rz+(ac[2]-ac[0]),t+10*s,s*4,.42,F,{rev:0});
 for(const[st,m,d]of songBars(id)[i])B.toca('nylon',m,t+st*s+.01,d*s,.1*mudaG(P.d.inst),F,{pan:.15});
 for(let k=0;k<11;k++)Au.nz(t+Math.random()*s*16,.006+Math.random()*.01,.02+.05*Math.random()**3,'highpass',2600,Au.mus);for(let k=0;k<2;k++)if(Math.random()<.6)Au.nz(t+Math.random()*s*16,.05,.05,'bandpass',700,Au.mus);return true};
