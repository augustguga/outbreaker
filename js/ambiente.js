'use strict';
/* ================= SOM AMBIENTE: camadas continuas (vento, folhas, rio, chuva, fogo, insetos, caverna) e sons soltos do lugar ================= */
const Amb={L:null,t:0,s:0,agua:0,raio:0,clar:0,
 // ruidos longos, para o ouvido nao perceber a repeticao
 ruido(tipo,seg){const c=Au.ctx,n=Math.floor(c.sampleRate*seg),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let q=0,p0=0,p1=0,p2=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(tipo=='marrom'){q=(q+.02*w)/1.02;d[i]=q*3.5}else if(tipo=='rosa'){p0=.997*p0+w*.029;p1=.985*p1+w*.032;p2=.95*p2+w*.048;d[i]=(p0+p1+p2+w*.05)*1.9}else d[i]=w}const f=Math.floor(c.sampleRate*.4);for(let i=0;i<f;i++){const u=i/f;d[i]=d[i]*u+d[n-f+i]*(1-u)}const o=c.createBuffer(1,n-f,c.sampleRate);o.getChannelData(0).set(d.subarray(0,n-f));return o},
 camada(buf,fs,out){const c=Au.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.loop=true;let no=s;const F=fs.map(([ty,f,q])=>{const b=c.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q||.7;no.connect(b);no=b;return b});g.gain.value=0;no.connect(g);g.connect(out||this.out);s.start(0,Math.random()*3);return{g:g.gain,F}},
 // respiro lento: soma um vai e vem ao volume ou ao filtro
 onda(par,hz,am){const o=Au.ctx.createOscillator(),g=Au.ctx.createGain();o.frequency.value=hz;g.gain.value=am;o.connect(g);g.connect(par);o.start()},
 liga(){const c=Au.ctx;this.out=c.createGain();this.out.connect(Au.lug);const m=this.ruido('marrom',9),r=this.ruido('rosa',7.3),b=this.ruido('branco',5.1);this.L={
  vento:this.camada(r,[['bandpass',380,.7],['lowpass',900]]),uivo:this.camada(r,[['bandpass',640,9]]),folhas:this.camada(b,[['highpass',2600],['lowpass',7200]]),
  rio:this.camada(r,[['bandpass',700,.5],['lowpass',1900]]),borbulha:this.camada(m,[['bandpass',330,1.6]]),
  chuva:this.camada(b,[['highpass',900],['lowpass',6400]]),pingo:this.camada(r,[['bandpass',1500,.9]]),
  fogo:this.camada(m,[['lowpass',240]]),caverna:this.camada(m,[['lowpass',130]])};
  this.onda(this.L.vento.F[0].frequency,.07,170);this.onda(this.L.vento.F[0].frequency,.19,90);this.onda(this.L.uivo.F[0].frequency,.05,210);this.onda(this.L.uivo.F[0].frequency,.13,90);this.onda(this.L.rio.F[0].frequency,.31,120);this.onda(this.L.rio.F[0].frequency,.83,60);
  // rajadas: o vento cresce e some junto nas folhas
  this.raj=0},
 poe(k,v,tc=.9){this.L[k].g.setTargetAtTime(v,Au.t,tc)},
 // agua mais proxima, em passos: varre em volta do heroi
 rioPerto(){const a=P.x>>4,b=P.y>>4;let d=99,n=0;for(let j=-12;j<=12;j+=1)for(let i=-12;i<=12;i+=1)if(W.g(a+i,b+j)==0){n++;const q=Math.hypot(i,j);if(q<d)d=q}return d>12?0:clamp(1.05-d/12,0,1)*clamp(.35+n/160,0,1)},
 trovao(v=1,longe=0){if(!Au.ctx)return;if(!this.out)this.liga();const t=Au.t+longe*1.4,o=this.out;if(longe<.4){Au.nz(t,.16,.7*v,'highpass',1800,o);Au.nz(t+.03,.4,.7*v,'bandpass',900,o,.5)}Au.nz(t+.05,2.8,1.5*v,'lowpass',longe<.4?260:130,o);Au.nz(t+.5,2.2,.9*v,'lowpass',90,o);Au.osc('sine',58,t+.05,2,.5*v,o,28)},
 // sons soltos: curtos, sorteados e so quando fazem sentido ali
 solto(b,n){const t=Au.t,o=this.out,rv=Au.rev,r=Math.random(),bl=blood(),fear=1-P.d.san/100;
  if(b<0){if(r<.34)for(let i=0;i<2;i++)Au.osc('sine',rnd(900,1500),t+i*.22,.16,.1,rv,rnd(500,700));else if(r<.42){for(let i=0;i<4;i++)Au.nz(t+i*.5,.12,.16,'bandpass',420,rv,4)}else if(r<.5)Au.voz('voz',pick([38,41,44]),t,2.4,.09,o);return}
  if(fear>.45&&r<.3){for(let i=0;i<5;i++)Au.nz(t+i*.13+Math.random()*.05,.09,.09,'bandpass',rnd(1800,3400),o,5);return}
  if(bl){if(r<.3)this.uiva(rnd(170,230),.16);else if(r<.45)Au.osc('sine',46,t,1,.35,o,34);return}
  if(n>.5){if(r<.10)this.uiva(rnd(260,340),.1);else if(r<.18&&[0,1,2,4].includes(b)){for(const i of[0,.34,.52])Au.osc('sine',rnd(330,350),t+i,.24,.09,rv,300)}else if(r<.23){for(let i=0;i<3;i++)Au.nz(t+i*.09,.05,.14,'lowpass',700,o)}else if(r<.27)Au.voz('voz',pick([50,53,56]),t,1.8,.05,o);return}
  if(rainA>.3)return;
  if((b==1||b==3||b==0)&&r<.2){const f=rnd(520,640);for(let i=0;i<rint(2,4);i++){Au.osc('sawtooth',f,t+i*.3,.17,.05,rv,f*.62);Au.nz(t+i*.3,.15,.05,'bandpass',1200,o,3)}}
  else if([0,6,9].includes(b)&&r<.4){const f=rnd(1700,2700);for(let i=0;i<3;i++)Au.osc('sine',f*(1-i*.09),t+i*.17,.12,.03,rv,f*(.8-i*.05))}
  else if(b==2&&r<.4)for(let i=0;i<rint(1,3);i++)Au.osc('sawtooth',rnd(85,120),t+i*.4,.28,.07,o,64);
  else if(b==7&&r<.35)Au.voz('vidro',pick([69,72,75,78]),t,1.2,.06,o);
  else if(b==5&&r<.5){Au.osc('sine',50,t,.6,.3,o,36);Au.nz(t+.1,.5,.1,'lowpass',300,o)}
  else if(b==4&&r<.25)this.uiva(rnd(300,380),.06)},
 // alguem respirando perto
 sopro(){if(!Au.ctx)return;if(!this.L)this.liga();const t=Au.t;for(const i of[0,1.5]){Au.nz(t+i,.7,.3,'bandpass',620,Au.rev,2);Au.nz(t+i+.75,.8,.36,'bandpass',380,Au.rev,2)}},
 uiva(f,v){const c=Au.ctx,t=Au.t,o=c.createOscillator(),q=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=900;o.type='triangle';q.type='sawtooth';for(const z of[o,q]){z.frequency.setValueAtTime(f*.72,t);z.frequency.linearRampToValueAtTime(f*1.18,t+.7);z.frequency.setValueAtTime(f*1.18,t+1.5);z.frequency.linearRampToValueAtTime(f*.8,t+2.8);z.connect(l);z.start(t);z.stop(t+3)}q.detune.value=8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.5);g.gain.setValueAtTime(v,t+1.6);g.gain.linearRampToValueAtTime(0,t+2.9);l.connect(g);g.connect(Au.rev);g.connect(this.out)},
 tick(dt){if(!Au.ctx||Au.ctx.state!='running')return;if(!this.L)this.liga();const jogo=running&&P&&W&&!Cut.on;this.t-=dt;this.s-=dt;this.raj=Math.max(0,(this.raj||0)-dt*.16);if(Math.random()<dt*.09)this.raj=rnd(.5,1);
  if(this.t<0){this.t=.3;if(!jogo){for(const k in this.L)this.poe(k,{vento:.16+this.raj*.12,uivo:.03,caverna:.1}[k]||0,1.4);if(Math.random()<.018)this.trovao(.35,.9);return}
   const dun=inDun(P.y>>4),b=dun?-1:W.biome(P.x>>4,P.y>>4),n=night(),casa=P.safe?.35:1,luta=D?.55:1,rit=R.on?.3:1,k=casa*luta*rit,alto=0;this.agua=dun?0:this.rioPerto();
   const vb=[.09,.13,.07,.22,.3,.12,.07,.17,.1,.07][Math.max(0,b)]||.09;
   this.poe('vento',(dun?.02:vb*(1+this.raj*1.3)+rainA*.1+alto*.3)*k);this.poe('uivo',(dun?0:[0,.02,0,.07,.11,.03,0,.05][b]||.004)*(.6+this.raj)*(1+n*.6)*k+alto*.03);
   this.poe('folhas',(dun||![0,1,6,9,2].includes(b)?0:.012+this.raj*.04)*k);
   this.poe('rio',this.agua*.34*k);this.poe('borbulha',this.agua*.5*k);
   this.poe('chuva',rainA*(dun?0:.17)*(P.safe?.4:1)*rit);this.poe('pingo',rainA*(dun?0:P.safe?.3:.1)*rit);
   let f=0;for(const l of LT)if(l[4]==24||l[4]==27)f=Math.max(f,1-Math.hypot(l[0]-P.x,l[1]-P.y)/130);f=clamp(f,0,1);this.f=f;this.poe('fogo',f*.5*rit);this.poe('caverna',dun?.5*rit:b==5?.2*k:n*.06*k)}
  if(!jogo)return;const q=R.on?0:1,t=Au.t;
  // estalos da fogueira e gotas
  if(this.f>0&&Math.random()<dt*9*this.f)Au.nz(t,rnd(.012,.04),rnd(.06,.24)*this.f*(q||.3),'bandpass',rnd(900,3600),this.out,2);
  if(this.agua>.45&&q&&Math.random()<dt*3.2*this.agua)Au.osc('sine',rnd(420,900),t,.07,.035,this.out,rnd(900,1500));
  // grilos e sapos em ondas
  const n=inDun(P.y>>4)?0:night();if(q&&n>.4&&rainA<.4&&!(window.Mesa&&Mesa.quieto)){const b=W.biome(P.x>>4,P.y>>4);if([0,1,2,6,9].includes(b)&&Math.random()<dt*1.5)for(let i=0;i<4;i++)Au.osc('sine',4100+b*140,t+i*.065,.035,.018,this.out)}
  // coracao quando a lucidez cai
  const fear=1-P.d.san/100;if(fear>.55&&q&&(this.co=(this.co||0)-dt)<0){this.co=1.25-fear*.5;Au.osc('sine',62,t,.16,.6*fear,Au.corpo||this.out,38);Au.osc('sine',54,t+.2,.2,.45*fear,Au.corpo||this.out,34)}
  // tempestade: clarao primeiro, trovao depois
  this.clar=Math.max(0,this.clar-dt*3.4);if(rainA>.45&&!inDun(P.y>>4)&&(this.raio-=dt)<0){const l=Math.random();if(this.raio<-.5||this.raio0){this.clar=(1-l*.7);if(!R.on)this.trovao(.75*(1-l*.55),l)}this.raio0=1;this.raio=rnd(7,22)}
  if(q&&!D&&this.s<0){this.s=rnd(2.2,6.5);this.solto(inDun(P.y>>4)?-1:W.biome(P.x>>4,P.y>>4),n)}}};

/* ---------- pares de olhos na beira da luz: somem quando voce chega perto ---------- */
function olhosEscuro(x,P2,s,n,t){if(n<.35||D||P.safe)return;for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++){const a=Math.floor(P.x/74)+i,b=Math.floor(P.y/64)+j,sd=Math.floor(t/9+hash2(a,b,31)*9);if(hash2(a,b,sd+500)>.2)continue;const X=a*74+hash2(a,b,sd+1)*60,Y=b*64+hash2(a,b,sd+2)*50,d=Math.hypot(X-P.x,Y-P.y);if(d<82||W.g(X>>4,Y>>4)==0||LT.some(l=>Math.hypot(l[0]-X,l[1]-Y)<l[2]))continue;const u=(t/9+hash2(a,b,31)*9)%1,al=clamp(Math.sin(u*Math.PI)*3,0,1)*clamp((d-82)/30,0,1)*(n-.3)*1.4;if(al<.03||(t*.7+hash2(a,b,7)*5)%3.4<.13)continue;const[c,e]=P2(X,Y),g=s*(1.1+hash2(a,b,sd+3)*1.1),cor=blood()||hash2(a,b,sd+4)<.6?'#ff3a2a':'#ffd35a',q=hash2(a,b,sd+5)<.22?3:2;for(let k=0;k<q;k++){const z=c+(k-(q-1)/2)*g*3.4,yy=e-(k==1&&q==3?g*2.2:0);x.globalAlpha=al*.8;x.drawImage(A.glow(cor),z-g*2.4,yy-g*2.4,g*4.8,g*4.8);x.globalAlpha=al;x.fillStyle='#fff0c8';x.fillRect(z-g*.3,yy-g*.6,g*.6,g*1.2)}}x.globalAlpha=1}
