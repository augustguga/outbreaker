'use strict';
/* ================= VOZES: cada monstro tem um grunhido so dele, montado em camadas =================
   d duracao base em segundos; p frase: [inicio, tamanho, volume, altura no comeco, altura no fim]; c camadas; e o que e feito com o som pronto
   camadas: gl garganta [altura, rouquidao, vogal1, vogal2, vogal1 no fim, ar]; bi segunda voz que briga com a primeira [altura, razao, caos]; fr estertor lento [pulsos por segundo, ressonancia]
            es estalos [por segundo, ressonancia, irregular]; so sopro [freq, aperto, freq no fim]; vi vidro [freq, tremor, razoes]; si sino [freq, ao contrario]; mo molhado [bolhas por segundo, freq]
            en enxame [freq, asas]; me metal raspando [freq, aspereza]; co corda [nota Hz, vezes]; su peso [freq]; ma madeira rangendo [freq, passos por segundo]; la lamento humano [freq, vibrato, vogal1, vogal2]
   efeitos: rev ao contrario; tr tremor [Hz, fundo]; an anel [Hz, quanto]; ga gagueira [pedaco em s, vezes]; ec eco colado [s, volume]; dr sujeira extra; lp teto de agudo
   Tudo e conta: nenhuma gravacao de ninguem. Teste: node testes/vozes.js */
const F1=[[0,1,1,1,1]],F2=[[0,.42,.8,1,1.1],[.5,.5,1,1.1,.8]],F3=[[0,.22,.7,1,1],[.3,.22,.85,1.06,1],[.6,.4,1,1.15,.7]];
const VOZ={
 // florestas
 murmurador:{d:1.1,p:[[0,.3,.6,1,1.12],[.36,.18,.5,1.2,1.1],[.6,.4,1,1.05,.72]],c:[['la',118,3,520,1080,.8],['so',2300,1.4,1500,.7],['la',121.5,3.4,480,1500,.4]],e:{rev:1,lp:4200}},
 rastejante:{d:.9,p:F1,c:[['es',38,1500,.8,1],['fr',17,340,.8],['so',700,2,380,.3]],e:{dr:1.5}},
 carpideira:{d:1.9,p:[[0,.14,.5,1.1,1.3],[.17,.12,.6,1.2,1.35],[.33,.67,1,1.5,.7]],c:[['la',330,6.5,760,1250,1],['bi',330,1.06,.12,.35],['so',3100,1.2,1800,.25]],e:{ec:[.13,.3]}},
 enxame:{d:1.2,p:[[0,1,1,.8,1.35]],c:[['en',148,16,1],['es',70,3800,1,.3]],e:{tr:[21,.55]}},
 oco:{d:1.5,p:[[0,.68,1,.7,1.7],[.72,.28,.5,1,.5]],c:[['so',620,9,980,1],['gl',96,.7,420,900,700,1.2,.6],['si',310,1,.2]],e:{ec:[.21,.35]}},
 lebre:{d:.62,p:[[0,.16,1,1,1],[.22,.16,.9,1,1],[.44,.16,1,1.05,1],[.62,.38,.9,3,2.2]],c:[['ma',420,60,1],['gl',210,.5,900,2100,1400,.4,.55],['es',24,900,.1,.6]],e:{}},
 chapeu:{d:1.3,p:[[0,.3,.4,.6,.8],[.3,.7,1,1,1.9]],c:[['so',480,14,1500,1],['bi',262,1.41,.4,.6],['gl',131,.6,350,700,1100,1,.4]],e:{tr:[13,.35]}},
 brotim:{d:.7,p:F3,c:[['ma',700,34,1],['co',370,3,.6],['gl',260,.35,1200,2600,900,.5,.3]],e:{lp:6500}},
 ramalude:{d:1.3,p:F2,c:[['co',82,5,.9],['ma',240,19,1],['gl',74,.9,300,760,420,.5,.5]],e:{an:[37,.4]}},
 carvalira:{d:2,p:[[0,1,1,1.2,.7]],c:[['ma',95,8,1.2],['su',36,.8],['co',55,2,.5],['la',61,2,300,620,.4]],e:{lp:2600,dr:1.2}},
 lebrumbo:{d:1.3,p:[[0,.1,1,1.4,.7],[.17,.1,1,1.4,.7],[.34,.1,1,1.4,.7],[.5,.5,1,1.1,.75]],c:[['gl',64,.95,260,820,520,.6,1],['su',52,.9],['ma',180,14,.3]],e:{dr:2}},
 coruja:{d:1,p:[[0,.1,.7,1,1],[.25,.1,.7,1,1],[.5,.1,.7,1,1],[.72,.28,1,1.9,2.6]],c:[['es',9,2600,0,1],['vi',610,9,[1,1.5,2.76],.5],['gl',290,.6,1100,2700,700,.8,.5]],e:{}},
 lume:{d:1.6,p:[[0,1,1,1,1.25]],c:[['si',523,1,.9],['si',554,1,.6],['la',262,4,400,2300,.4]],e:{tr:[5,.5]}},
 lumiaria:{d:1.8,p:F2,c:[['la',392,5,350,2100,.8],['si',784,0,.35],['la',415,5.6,350,2300,.7]],e:{rev:1,ec:[.17,.4]}},
 medusa:{d:2,p:[[0,1,1,.85,1.12]],c:[['vi',232,3,[1,2.11,3.4,4.9],.8],['mo',9,520,.5],['la',116,2.2,700,1200,.3]],e:{tr:[3.3,.7]}},
 cogumestre:{d:1.9,p:[[0,.45,.7,1,.94],[.5,.5,1,1.33,.9]],c:[['la',87,3,500,850,1],['la',92,3.6,560,1000,.8],['la',130,4,420,900,.6],['so',900,2,500,.4]],e:{lp:3200}},
 tempestusa:{d:2.1,p:[[0,.3,.4,1,1.1],[.3,.7,1,1.4,.6]],c:[['me',1700,.9,.8],['su',41,.9],['vi',174,6,[1,1.89,3.1],.6],['es',45,5200,1,.5]],e:{dr:1.6}},
 // pantano
 afogado:{d:1.4,p:F2,c:[['gl',84,.8,330,640,520,.7,.9],['mo',22,260,1],['fr',24,300,.5]],e:{lp:1900}},
 sapo:{d:1.6,p:[[0,1,1,1,.96]],c:[['gl',58,.25,280,2300,430,.2,1],['bi',58,8.02,.02,.4],['su',58,.5]],e:{tr:[7,.3]}},
 lira:{d:.9,p:F3,c:[['co',196,8,.9],['mo',30,700,.7],['so',1900,3,900,.5]],e:{an:[91,.5]}},
 gotuba:{d:1,p:[[0,.55,.35,1.5,1.7],[.58,.42,1,.5,.35]],c:[['si',880,0,.25],['gl',120,.95,500,1300,900,.8,1],['mo',35,420,.7]],e:{dr:1.8}},
 marulho:{d:1.5,p:F1,c:[['so',420,1.1,1300,1],['mo',16,900,.6],['bi',142,1.27,.3,.6]],e:{tr:[2.6,.6]}},
 baritono:{d:2.2,p:[[0,.5,.8,1,.9],[.52,.48,1,.88,.62]],c:[['la',49,2.4,380,620,1],['bi',49,1.5,.05,.5],['su',33,1],['so',240,2,160,.4]],e:{lp:1500,dr:1.3}},
 sapabade:{d:1.9,p:[[0,.2,.7,1,1],[.26,.2,.7,.94,.94],[.52,.48,1,.89,.8]],c:[['gl',73,.4,300,540,260,.3,1],['la',73.6,1.8,280,2400,.6],['si',110,0,.3]],e:{lp:2800,ec:[.24,.35]}},
 // ossos e neve
 costela:{d:1,p:[[0,.12,1,1,1],[.25,.12,.8,1,1],[.5,.12,1,1,1],[.7,.3,.9,1,.8]],c:[['es',52,860,.15,1],['fr',30,480,.7],['gl',112,.9,420,980,300,.9,.5]],e:{lp:3800}},
 fagulim:{d:.75,p:[[0,.3,1,1.4,.8],[.38,.22,.8,1.6,1],[.65,.35,1,1.3,.6]],c:[['gl',168,.85,700,1700,480,.7,1],['es',90,4300,1,.4]],e:{dr:1.7}},
 fagorro:{d:1.3,p:F1,c:[['gl',92,1,430,1150,620,.5,1],['fr',28,480,.7],['es',60,3300,1,.3]],e:{dr:2.2}},
 fagnarok:{d:2.1,p:[[0,.3,.5,.8,.9],[.3,.7,1,1,.6]],c:[['gl',51,1,360,900,560,.6,1],['gl',76,.9,520,1300,380,.5,.6],['bi',51,2.52,.3,.5],['es',95,3900,1,.9]],e:{dr:1.9}},
 geada:{d:1.8,p:[[0,1,1,1.3,.9]],c:[['so',3600,5,2100,1],['vi',1180,11,[1,1.34,1.79],.45],['so',500,1,300,.3]],e:{tr:[6,.35]}},
 lobo:{d:1.8,p:[[0,.2,.7,.55,.5],[.24,.76,1,.8,1.35]],c:[['la',246,3.5,480,900,1],['la',251,4.4,460,950,.6],['gl',123,.8,520,1200,420,.6,.35]],e:{ec:[.3,.3]}},
 cronocoruja:{d:1.6,p:[[0,.07,1,1,1],[.17,.07,1,1,1],[.34,.07,1,1,1],[.51,.07,1,1,1],[.62,.38,1,.7,1.8]],c:[['me',3100,.2,.5],['si',196,1,.7],['es',11,4100,0,.8],['bi',392,1.19,.2,.4]],e:{}},
 invernal:{d:1.9,p:F2,c:[['la',146,2,650,1100,.9],['la',207,3,420,2000,.9],['bi',73,1.41,.35,.5],['so',2700,3,3300,.4]],e:{an:[19,.5]}},
 // cristal
 vibora:{d:1.1,p:[[0,1,1,1,1.5]],c:[['so',5200,3,6900,1],['vi',1480,24,[1,1.21],.5],['es',34,6100,.2,.6]],e:{}},
 escorpiao:{d:1.2,p:F3,c:[['si',440,0,.8],['es',26,3000,.05,1],['me',1320,.8,.5]],e:{an:[443,.35]}},
 golem:{d:1.5,p:[[0,.22,1,1,1],[.3,.22,.8,.9,.9],[.6,.4,1,1,.7]],c:[['me',340,1,1],['es',22,720,1,1],['su',44,.6],['ma',300,9,.6]],e:{lp:3600,dr:1.4}},
 vitralha:{d:1.6,p:[[0,.3,.8,1,1.2],[.3,.3,.8,1.35,1.1],[.62,.38,1,1.7,.8]],c:[['vi',415,14,[1,1.5,2.23,3.7],.8],['gl',138,.7,800,2300,1100,.6,.5],['es',40,5000,1,.5]],e:{ga:[.07,3]}},
 quartzarca:{d:2.3,p:[[0,1,1,1.1,.75]],c:[['si',131,0,1],['me',520,1,.5],['su',33,.5],['la',98,1.5,340,2300,.5]],e:{lp:4200}},
 // carmesim e fungos
 aranha:{d:1,p:F3,c:[['es',64,2100,.5,1],['so',4100,2.4,2600,.6],['fr',42,900,.6]],e:{ga:[.045,4]}},
 olho:{d:1.4,p:[[0,1,1,.8,1.25]],c:[['bi',173,1.03,.02,.8],['mo',12,340,.8],['la',86,9,250,3000,.4]],e:{an:[61,.6]}},
 devorador:{d:1.3,p:[[0,.12,.8,1,1],[.17,.12,.8,1,1],[.38,.62,1,1.2,.55]],c:[['gl',69,1,600,1050,950,1.1,1],['mo',42,380,.9],['so',1100,1.2,600,.5]],e:{dr:2.4}},
 verme:{d:1.8,p:[[0,1,1,.7,.95]],c:[['su',29,1],['fr',13,190,1],['me',380,.7,.5],['mo',18,180,.6]],e:{lp:1200,dr:1.6}},
 morcego:{d:.7,p:[[0,.2,1,1.3,.8],[.25,.2,1,1.4,.9],[.5,.5,1,1.6,.6]],c:[['vi',2250,33,[1,1.09],.8],['gl',480,.6,2300,3600,1800,.7,.6]],e:{ga:[.03,3]}},
 noiva:{d:2,p:[[0,.25,.45,1,1.06],[.3,.7,1,1.12,.79]],c:[['la',311,5,820,1300,.9],['la',293,4.2,780,1200,.7],['so',2000,1.5,3800,.4],['fr',21,1700,.3]],e:{rev:1}},
 arauto:{d:2,p:[[0,.22,.8,1,1],[.26,.74,1,1.5,1.42]],c:[['bi',196,1.5,.08,1],['gl',98,.75,900,2300,1300,.6,.8],['me',1560,.5,.5]],e:{dr:1.7,ec:[.19,.35]}},
 // sagrado
 unicornio:{d:1.4,p:[[0,.62,1,1.6,1],[.72,.28,.8,.6,.4]],c:[['gl',330,.8,1300,3000,800,.8,1],['si',932,1,.5],['so',3500,1.5,2400,.4]],e:{tr:[17,.6]}},
 fada:{d:.9,p:F3,c:[['si',1244,0,.6],['la',622,11,900,3000,.8],['vi',1318,7,[1,1.5],.4]],e:{ga:[.06,2],rev:1}},
 // dimensao e eventos
 semvoz:{d:1.5,p:[[0,.1,1,1,1],[.18,.1,1,1,1],[.4,.6,.8,1,.8]],c:[['so',1700,2.2,520,1],['fr',14,1500,1],['mo',11,300,.5]],e:{ga:[.05,5]}},
 bocaral:{d:1.5,p:F3,c:[['la',165,5,900,1500,.7],['la',196,6,350,2200,.7],['la',233,4,600,1000,.7],['gl',82,.9,700,1300,400,.8,.7]],e:{dr:1.6}},
 pausa:{d:1.6,p:[[0,.06,1,1,1],[.72,.28,1,1,.5]],c:[['si',147,1,1],['su',44,1],['so',6000,6,6400,.4]],e:{rev:1}},
 wendigo:{d:2.1,p:[[0,.16,.6,.8,.8],[.22,.78,1,1,2.1]],c:[['la',185,2,850,1400,.8],['gl',93,1,900,2000,1300,1,1],['bi',370,1.07,.5,.6],['fr',26,1200,.4]],e:{dr:2.3}},
 cego:{d:1.2,p:[[0,.1,1,1,1],[.14,.1,.7,1,1],[.45,.1,1,1,1],[.59,.1,.7,1,1],[.72,.28,.8,.8,.6]],c:[['es',30,1900,0,1],['so',1300,1.6,2100,.6],['fr',15,520,.8]],e:{}},
 imitador:{d:1.3,p:F2,c:[['co',147,4,1],['la',147,5,500,1700,.8],['gl',73,.9,800,1600,400,.6,.5]],e:{ga:[.09,3],rev:1}},
 gorge:{d:2.4,p:[[0,.35,.7,.8,.75],[.4,.6,1,1,.5]],c:[['gl',38,1,240,520,430,.7,1],['mo',14,150,1],['su',27,1],['fr',11,210,.7]],e:{lp:1700,dr:2}},
 flayling:{d:.95,p:[[0,.2,.8,1.5,1.7],[.24,.2,.8,1.7,1.4],[.48,.52,1,2,.7]],c:[['gl',145,1,850,1900,1250,1,1],['es',30,2800,.4,.6],['so',2600,1.3,1500,.6]],e:{dr:2.2}},
 hypnogoat:{d:2.2,p:[[0,.5,.8,1,1.06],[.52,.48,1,1.5,.94]],c:[['gl',68,.55,520,1500,300,.3,1],['bi',68,2.02,.15,.7],['si',204,1,.6],['la',136,7,450,1900,.6]],e:{tr:[4.6,.75]}},
 // chefes
 dread:{d:2.3,p:[[0,.3,.5,.6,.9],[.3,.7,1,1,.7]],c:[['so',260,8,520,1],['bi',65,1.06,.1,.8],['so',780,12,1240,.6],['gl',43,1,340,800,600,1.2,.8]],e:{dr:1.8}},
 b0:{d:2,p:F2,c:[['gl',47,1,400,860,700,.6,1],['me',300,1,.6],['su',35,1]],e:{dr:2.4}},
 b1:{d:2.1,p:F1,c:[['la',110,3,300,2600,.9],['si',220,1,.8],['gl',55,.8,300,2000,520,.5,.8]],e:{ec:[.15,.4],dr:1.4}},
 b2:{d:1.9,p:F3,c:[['bi',82,1.33,.6,1],['es',44,1700,.4,.7],['gl',41,1,650,1400,900,.8,.9]],e:{dr:2.5}},
 b3:{d:2.3,p:[[0,1,1,.6,1.15]],c:[['co',41,6,1],['ma',150,16,.8],['gl',49,.9,450,1000,300,.4,.9],['su',33,.8]],e:{an:[24,.5]}},
 b4:{d:2,p:F2,c:[['vi',208,8,[1,2.4,3.1,5.2],.9],['gl',52,.9,700,1800,1200,.9,.6],['so',2500,1,5000,.9]],e:{dr:1.5}},
 b5:{d:2.4,p:[[0,.4,.7,1.2,1],[.45,.55,1,.9,.45]],c:[['mo',26,210,1],['gl',36,1,300,1200,520,1,1],['la',72,1.7,620,980,.7],['su',28,1]],e:{lp:2200,dr:2.2}},
 reg:{d:2.4,p:[[0,.2,.7,1,1],[.22,.2,.8,1.19,1.19],[.44,.56,1,1.5,.75]],c:[['la',98,3.5,560,900,1],['la',116.5,4,500,1000,.8],['la',147,4.4,420,1200,.8],['gl',49,1,500,1000,800,.6,.9],['si',98,1,.6]],e:{dr:1.8}}};
/* ---------- as contas ---------- */
{const PI2=Math.PI*2,res=(x,sr,f,Q)=>DSP.bi(x,sr,'bp',Math.min(f,sr*.42),Q);
 // liga as camadas: A volume no tempo, F altura no tempo (1 = altura da receita)
 const CAM={
  gl(o,sr,A,F,r,[f,ro,f1,f2,f1b,ar,v=1]){const L=o.length,x=new Float32Array(L);let ph=0,alt=0,am=1,ji=1,ru=0;for(let i=0;i<L;i++){ph+=f*F[i]*ji/sr;if(ph>=1){ph-=1;alt^=1;ji=1+(r()-.5)*.34*ro;am=1-(alt?.6*ro:0)-r()*.3*ro}ru+=(r()*2-1-ru)*.5;x[i]=((ph<.5?Math.sin(Math.PI*ph/.5):-.4*Math.sin(Math.PI*(ph-.5)/.5))*am+ru*ar*.8*(ph<.5?1:.25))*A[i]}
   for(const[a,b,Q,g]of[[f1,f1b,5,1],[f2,f2*(f1b>f1?1.2:.85),8,.7],[3100,2700,5,.35]]){let y1=0,y2=0,x1=0,x2=0,B,A1,A2;for(let i=0;i<L;i++){if(i%64==0){const w=PI2*(a+(b-a)*i/L)/sr,s=Math.sin(w)/(2*Q),z=1+s;B=s/z;A1=-2*Math.cos(w)/z;A2=(1-s)/z}const q=B*x[i]-B*x2-A1*y1-A2*y2;x2=x1;x1=x[i];y2=y1;y1=q;o[i]+=q*g*3.4*v}}for(let i=0;i<L;i++)o[i]+=x[i]*.18*v},
  la(o,sr,A,F,r,[f,vb,f1,f2,v=1]){const L=o.length,x=new Float32Array(L);let ph=0,d=0,q=r()*6;for(let i=0;i<L;i++){if(i%256==0)d+=((r()-.5)*.03-d)*.2;ph+=f*F[i]*(1+Math.sin(PI2*vb*i/sr+q)*.02+d)/sr;ph%=1;x[i]=(1-2*ph+(r()-.5)*.22)*A[i]*.6}const a=res(Float32Array.from(x),sr,f1,6),b=res(Float32Array.from(x),sr,f2,9),c=res(x,sr,2900,7);for(let i=0;i<L;i++)o[i]+=(a[i]*3+b[i]*2.2+c[i]*.9)*v},
  bi(o,sr,A,F,r,[f,ra,ca,v=1]){const L=o.length;let a=0,b=0,z=.37;for(let i=0;i<L;i++){if(i%90==0)z=3.86*z*(1-z);a+=f*F[i]/sr;b+=f*ra*F[i]*(1+(z-.6)*ca*.5)/sr;o[i]+=Math.sin(PI2*b+2.6*Math.sin(PI2*a))*Math.tanh(1.6*Math.sin(PI2*a+z*ca))*A[i]*.7*v}},
  fr(o,sr,A,F,r,[ra,f,v=1]){const L=o.length,x=new Float32Array(L);for(let t=0;t<L;){const n=Math.floor(sr*.004);for(let i=0;i<n&&t+i<L;i++)x[t+i]+=(r()*2-1)*(1-i/n)*A[t]*(.5+r()*.5);t+=Math.floor(sr/(ra*F[Math.min(L-1,t)])*(.6+r()*.8))+1}const y=Float32Array.from(x);res(x,sr,f,7);res(y,sr,f*2.6,9);for(let i=0;i<L;i++)o[i]+=(x[i]*9+y[i]*6)*v},
  es(o,sr,A,F,r,[ra,f,ir,v=1]){const L=o.length;for(let t=0;t<L;){const g=f*(1+(r()-.5)*.5),a=A[t]*(.4+r()*.6)*v,N=Math.floor(sr*.03);if(a>.02)for(let i=0;i<N&&t+i<L;i++)o[t+i]+=(Math.sin(PI2*g*i/sr)*.7+(r()*2-1)*.6*Math.exp(-i/(sr*.001)))*Math.exp(-i/(sr*.0045))*a*1.5;t+=Math.floor(sr/ra*(1+(r()*2-1)*.9*ir))+30}},
  so(o,sr,A,F,r,[f,Q,fb,v=1]){const L=o.length;let y1=0,y2=0,x1=0,x2=0,B,a1,a2;for(let i=0;i<L;i++){if(i%64==0){const w=PI2*Math.min(sr*.44,(f+(fb-f)*i/L)*(1+.12*Math.sin(i/sr*9)))/sr,s=Math.sin(w)/(2*Q),z=1+s;B=s/z;a1=-2*Math.cos(w)/z;a2=(1-s)/z}const x=(r()*2-1)*A[i],q=B*(x-x2)-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=q;o[i]+=q*2.2*Math.sqrt(Q)*v}},
  vi(o,sr,A,F,r,[f,tr,R,v=1]){const L=o.length;R.forEach((k,n)=>{let p=r();const q=r()*6;for(let i=0;i<L;i++){p+=Math.min(sr*.45,f*k*F[i]*(1+.012*Math.sin(PI2*tr*i/sr+q)))/sr;const g=.55+.45*Math.sin(PI2*tr*(1+n*.13)*i/sr+q);o[i]+=Math.sin(PI2*p+.7*Math.sin(PI2*p*2))*A[i]*g*v*.6/(1+n*.5)}})},
  si(o,sr,A,F,r,[f,re,v=1]){const L=o.length;[[.5,.5],[1,1],[1.19,.7],[1.5,.4],[2,.6],[2.74,.35],[3.76,.2]].forEach(([k,g])=>{const h=f*k;if(h>sr*.45)return;let p=r();for(let i=0;i<L;i++){p+=h*(1+(F[i]-1)*.12)/sr;const u=(re?L-i:i)/sr;o[i]+=Math.sin(PI2*p)*g*Math.exp(-u*(1.1+k*.7))*Math.max(A[i],.25*(re?A[i]:1))*v*.75}})},
  mo(o,sr,A,F,r,[ra,f,v=1]){const L=o.length;for(let t=0;t<L;){const N=Math.floor(sr*(.02+r()*.05)),g=f*(.6+r()*1.3),a=A[t]*(.4+r()*.7)*v;let p=0;for(let i=0;i<N&&t+i<L;i++){const u=i/N;p+=g*(1+u*1.4)/sr;o[t+i]+=Math.sin(PI2*p)*Math.sin(Math.PI*u)*a*1.2}t+=Math.floor(sr/ra*(.4+r()*1.2))+20}},
  en(o,sr,A,F,r,[f,n,v=1]){const L=o.length;for(let k=0;k<n;k++){let p=r(),d=0,h=f*(.8+r()*.5);const q=r()*6,w=.6+r()*2.5;for(let i=0;i<L;i++){if(i%200==0)d+=(r()-.5)*.03-d*.05;p+=h*F[i]*(1+d)/sr;p%=1;o[i]+=(2*p-1)*A[i]*(.5+.5*Math.sin(PI2*w*i/sr+q))*v*.9/Math.sqrt(n)}}},
  me(o,sr,A,F,r,[f,as,v=1]){const L=o.length,x=new Float32Array(L);let s=0,alvo=.02,e=0;for(let i=0;i<L;i++){s+=1/sr;if(s>alvo){s=0;alvo=.004+r()*.03*as+.002;e=.4+r()*.6}e*=.9985;x[i]=(r()*2-1)*e*A[i]}for(const[k,g]of[[1,1],[1.47,.8],[2.09,.7],[2.93,.55],[4.1,.4]]){if(f*k>sr*.44)continue;const y=res(Float32Array.from(x),sr,f*k,28);for(let i=0;i<L;i++)o[i]+=y[i]*g*7*v}},
  co(o,sr,A,F,r,[f,n,v=1]){const L=o.length,S=DSP.corda(sr,f,Math.min(2.2,L/sr+.2),{r,brilho:.8,pal:.08});for(let k=0;k<n;k++){const t=Math.floor(L*(k+r()*.4)/n*.9);let q=0;const g=(.6+r()*.4)*v*1.5,d=.92+r()*.16;for(let i=t;i<L&&q<S.length-2;i++){const a=q|0;o[i]+=(S[a]+(S[a+1]-S[a])*(q-a))*g*Math.max(.15,A[i]);q+=F[i]*d*(1-.25*(i-t)/L)}}},
  su(o,sr,A,F,r,[f,v=1]){let p=0;for(let i=0;i<o.length;i++){p+=f*F[i]/sr;o[i]+=Math.tanh(1.7*Math.sin(PI2*p))*A[i]*v*.8}},
  ma(o,sr,A,F,r,[f,ra,v=1]){const L=o.length,x=new Float32Array(L);for(let t=0;t<L;){x[t]=A[t]*(.5+r()*.5);t+=Math.floor(sr/(ra*F[Math.min(L-1,t)]*(1+Math.sin(t/L*7)*.5))*(.85+r()*.3))+8}for(const[k,g]of[[1,1],[2.32,.8],[4.25,.5],[6.6,.3]]){if(f*k>sr*.44)continue;const y=res(Float32Array.from(x),sr,f*k,16);for(let i=0;i<L;i++)o[i]+=y[i]*g*34*v}}};
 /* E: contorno do estado (ver EST_G); a frase da especie e espremida ou esticada por ele */
 DSP.bicho=function(sr,V,E,r,curto){const P0=curto?[V.p[V.p.length-1]].map(q=>[0,1,1,q[3],q[4]]):V.p,pre=E[7]||0,dur=Math.max(.24,Math.min(3,V.d*E[2]/.72)),L=Math.floor(sr*(pre+dur+.16)),A=new Float32Array(L),F=new Float32Array(L).fill(1);
  for(let i=0;i<L;i++){const u=(i/sr-pre)/dur;if(u<0){F[i]=E[0]*P0[0][3];continue}const g=E[0]+(E[1]-E[0])*Math.min(1,u);for(const[a,w,v,x,y]of P0){const q=(u-a)/w;if(q>=0&&q<1.1){const e=q<.12?q/.12:q<.62?1:Math.max(0,1-(q-.62)/.48);if(e*v>=A[i]){A[i]=e*v;F[i]=(x+(y-x)*Math.min(1,q))*g}}}if(!A[i])F[i]=i?F[i-1]:1}
  const o=new Float32Array(L);for(const[k,...p]of V.c)CAM[k](o,sr,A,F,r,p);
  // o ar que entra antes do bote
  if(pre){let s=0;for(let i=0;i<pre*sr;i++){const u=i/(pre*sr);s+=(r()*2-1-s)*(.15+.5*u);o[i]+=s*Math.sin(Math.PI*u)*u*1.4}}
  const e=V.e||{},cor=new Float32Array(L);cor.set(o);if(e.rev){const a=Math.floor(pre*sr);for(let i=a;i<L;i++)o[i]=cor[L-1-(i-a)]*.8+cor[i]*.35}
  if(e.an)for(let i=0;i<L;i++)o[i]=o[i]*(1-e.an[1])+o[i]*Math.sin(PI2*e.an[0]*i/sr)*e.an[1]*1.6;if(e.tr)for(let i=0;i<L;i++)o[i]*=1-e.tr[1]*(.5-.5*Math.cos(PI2*e.tr[0]*i/sr));
  if(e.ga){const n=Math.floor(e.ga[0]*sr),a=Math.floor((pre+dur*.45)*sr);for(let k=1;k<=e.ga[1];k++)for(let i=0;i<n&&a+k*n+i<L;i++)o[a+k*n+i]=o[a+i]*Math.min(1,i/60,(n-i)/60)*(1-k*.1)}
  if(e.ec){const n=Math.floor(e.ec[0]*sr);for(let i=n;i<L;i++)o[i]+=o[i-n]*e.ec[1]}
  if(e.lp)DSP.bi(o,sr,'lp',e.lp*(E[5]>.7?1.35:1),.7);let m=1e-9;for(const v of o)m=Math.max(m,Math.abs(v));const k=(1+E[5]*1.6)*(e.dr||1);for(let i=0;i<L;i++)o[i]=Math.tanh(o[i]/m*k*1.3);
  DSP.bi(o,sr,'hp',32,.7);let s=0,n=0;for(const v of o)if(Math.abs(v)>.02){s+=v*v;n++}const g=.24/Math.sqrt(s/Math.max(1,n));for(let i=0;i<L;i++)o[i]=Math.tanh(o[i]*g)*.95;return DSP.fim(o,sr,.07)}}
if(typeof module!='undefined')module.exports={VOZ,DSP};
/* ---------- no jogo: quem fala com qual voz, e onde no espaco ---------- */
if(typeof GRB!='undefined'){
 const VOZA={boss:'dread',regente:'reg',gatuno:'imitador',dread2:'dread'};
 var vozDe=q=>{if(q.dread)return'dread';if(q.reg||q.k=='reg')return'reg';if(q.boss)return'b'+((q.seed||0)%6);return VOZ[q.k]?q.k:VOZA[q.k]||'imitador'};
 gargBuf=function(k,st,q){const id=k+st+q;let b=GRB.get(id);if(b){GRB.delete(id);GRB.set(id,b);return b}const sr=24000,d=DSP.bicho(sr,VOZ[k],EST_G[st],DSP.rng(strSeed(id)%2147483000+1),st=='dor'||st=='golpe');b=Au.ctx.createBuffer(1,d.length,sr);b.copyToChannel(d,0);if(GRB.size>120)GRB.delete(GRB.keys().next().value);GRB.set(id,b);return b};
 /* a conta da voz roda em segundo plano (vozw.js). Sem isso o jogo congelava um instante a cada monstro novo. Se o navegador nao deixar, volta a fazer aqui mesmo */
 let VW=null;const VP=new Map();try{VW=new Worker('js/vozw.js?'+VERS);VW.onmessage=e=>{const{id,d}=e.data,f=VP.get(id)||[];VP.delete(id);if(!d||!Au.ctx)return;const b=Au.ctx.createBuffer(1,d.length,24000);b.copyToChannel(d,0);if(GRB.size>120)GRB.delete(GRB.keys().next().value);GRB.set(id,b);f.forEach(q=>q())};VW.onerror=()=>{VW=null;const f=[...VP.keys()];VP.clear();preparaVoz.f.clear();f.length=0}}catch(e){VW=null}
 const pedeVoz=(k,st,q,f)=>{const id=k+st+q;if(GRB.has(id)){f&&f();return}if(!VW){gargBuf(k,st,q);f&&f();return}const L=VP.get(id);if(L){f&&L.push(f);return}VP.set(id,f?[f]:[]);VW.postMessage({id,sr:24000,V:VOZ[k],E:EST_G[st],s:strSeed(id)%2147483000+1,c:st=='dor'||st=='golpe'})};
 /* as vozes de quem esta por perto sao preparadas antes, uma por vez, para o jogo nao engasgar no susto */
 const FILA=[];var preparaVoz=k=>{if(!VOZ[k]||preparaVoz.f.has(k))return;preparaVoz.f.add(k);if(preparaVoz.f.size>16)preparaVoz.f.delete(preparaVoz.f.values().next().value);for(const st of['viu','sopro','caca','ronda','grito','dor'])FILA.push([k,st])};preparaVoz.f=new Set();
 setInterval(()=>{if(!Au.ctx||typeof P=='undefined'||!P)return;for(const m of mobs)if(!m.dead&&BST[m.k]&&Math.hypot(m.x-P.x,m.y-P.y)<360)preparaVoz(vozDe(m));const f=FILA.shift();if(f)pedeVoz(f[0],f[1],0)},160);
 grunhe=function(q,st,o={}){if(!Au.ctx||Au.ctx.state!='running'||gVoz>6)return false;const E=EST_G[st];if(!E)return false;const k=vozDe(q),O=o.perto?{g:1,lp:7000}:ouvido(q.x,q.y);if(O.g<.03)return false;const c=Au.ctx,t=Au.t+(o.at||0),v0=GRB.has(k+st+1)&&Math.random()<.5?1:GRB.has(k+st+0)&&Math.random()<.75?0:Math.random()<.5?0:1,falta=VW&&!GRB.has(k+st+v0);if(falta){if(o.dep)return false;const h=Au.t;pedeVoz(k,st,v0,()=>{if(Au.t-h<.5)grunhe(q,st,{...o,at:Math.max(0,(o.at||0)-(Au.t-h)),dep:1})});return true}const b=gargBuf(k,st,v0),s=c.createBufferSource(),g=c.createGain(),lp=c.createBiquadFilter(),rv=c.createGain();s.buffer=b;s.playbackRate.value=rnd(.94,1.06)*(q.mut?.86:1);g.gain.value=E[3]*O.g*(o.v||1)*1.9;lp.type='lowpass';lp.frequency.value=O.lp*1.25;s.connect(lp);lp.connect(g);
  const sai=o.perto?espaco(P.x+70,P.y-20,Au.sfx):espaco(q.x,q.y,Au.sfx);g.connect(sai);rv.gain.value=(inDun(P.y>>4)?.75:.3)+(O.d||0)/500;g.connect(rv);rv.connect(Au.rev);
  // o corpo: no bote, um golpe grave que se sente
  if(E[6]>.5&&O.g>.2){const f=clamp(16+MOBH(BST[q.k]?q.k:'gorge')*-.1+42,30,56);Au.osc('sine',f*1.5,t+E[7],E[2]*1.1,E[6]*.5*O.g*(o.v||1),g,f*.7)}
  gVoz++;s.start(t);setTimeout(()=>{gVoz--;g.disconnect();sai.disconnect();rv.disconnect()},(b.duration/s.playbackRate.value+(o.at||0)+.6)*1000);return true};
 /* bestiario: ouvir a voz de quem voce ja encontrou */
 const pV=UI.p_best;UI.p_best=function(e){pV.call(UI,e);if(this.lo)return;const h=e.querySelector('.det h3');if(!h)return;const k=this.bk&&P.d.best[this.bk]?this.bk:Object.keys(BST).filter(k=>P.d.best[k])[0];if(!k||!VOZ[k])return;h.insertAdjacentHTML('beforeend',` <button class="sm" data-a="voz|${k}" style="margin-left:10px">Ouvir a voz</button>`)};
 UI.act.voz=k=>{const L=['ronda','viu','sopro'],i=UI.vz=((UI.vz??-1)+1)%3;grunhe({k,x:P.x,y:P.y},L[i],{perto:1,v:1.1})}}
