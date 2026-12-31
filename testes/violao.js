// violao de mentira: corda dedilhada (Karplus-Strong), corpo, dedo/palheta, microfone de notebook e ruido de quarto
(function(g){
g.VIO={
 rng(s){return()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296)},
 corda(sr,m,{v=1,dur=1.8,mole=.5,pos=.18,des=0,sem=7}={}){const f=440*2**((m+des/100-69)/12),r=this.rng(sem*97+m*31+5),N=sr/f,NI=Math.floor(N),fr=N-NI-.5,n=Math.floor(dur*sr),o=new Float32Array(n),dl=new Float32Array(NI+2);let l=0;for(let i=0;i<NI;i++){const w=r()*2-1;l+=(w-l)*(1-mole*.85);dl[i]=l}const p=Math.max(1,Math.round(NI*pos)),ex=dl.slice();for(let i=0;i<NI;i++)dl[i]=ex[i]-ex[(i-p+NI)%NI];let k=0,ap=0,ax=0;const g=Math.pow(.001,1/(f*(m<50?3.2:m<60?2.4:1.6))),fr2=fr<0?fr+1:fr,C=(1-fr2)/(1+fr2);
  const L=fr<0?NI-1:NI;for(let i=0;i<n;i++){const a=dl[k],b=dl[(k+1)%L],s=(a*.5+b*.5)*g,y=C*s+ax-C*ap;ax=s;ap=y;dl[k]=y;o[i]=a*v;k=(k+1)%L}
  for(let i=0;i<Math.min(n,sr*.004);i++)o[i]*=i/(sr*.004);return o},
 bq(x,sr,ty,f,Q=.7,G=0){const w=2*Math.PI*f/sr,s=Math.sin(w),c=Math.cos(w),al=s/2/Q,A=10**(G/40);let b0,b1,b2,a0,a1,a2;if(ty=='hp'){b0=(1+c)/2;b1=-(1+c);b2=b0;a0=1+al;a1=-2*c;a2=1-al}else if(ty=='lp'){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+al;a1=-2*c;a2=1-al}else{b0=1+al*A;b1=-2*c;b2=1-al*A;a0=1+al/A;a1=-2*c;a2=1-al/A}let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=x[i],y=(b0*v+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}return x},
 // cena: lista [t, [midis], forca] -> sinal do microfone. nivel = rms aproximado do toque; ru = rms do ruido
 cena(sr,L,dur,{nivel=.03,ru=.0015,mole=.55,nb=1,sem=3,hum=1,des=0}={}){const n=Math.floor(dur*sr),o=new Float32Array(n),r=this.rng(sem);const st={};
  for(const[t,ms,v]of L){ms.forEach((m,j)=>{const a=Math.floor((t+j*.012)*sr),k=m<45?0:m<50?1:m<55?2:m<59?3:m<64?4:5;if(st[k]){const[b,d,L0]=st[k];const q=a-b;for(let i=q;i<L0.length&&b+i<n;i++){const fd=Math.max(0,1-(i-q)/(sr*.02));o[b+i]-=L0[i]*(1-fd)}}const c=this.corda(sr,m,{v:(v||1),mole,sem:sem+j+a%97,dur:2.2,des});for(let i=0;i<c.length&&a+i<n;i++)if(a+i>=0)o[a+i]+=c[i];st[k]=[a,0,c]})}
  this.bq(o,sr,'pk',110,3,7);this.bq(o,sr,'pk',210,3,5);this.bq(o,sr,'lp',5200);if(nb){this.bq(o,sr,'hp',170);this.bq(o,sr,'hp',120)}
  let s=0,c=0;for(const[t]of L){const a=Math.floor((t+.01)*sr);let e=0;for(let i=a;i<a+sr*.1&&i<n;i++)e+=o[i]*o[i];s+=Math.sqrt(e/(sr*.1));c++}const g=c?nivel/(s/c):1;
  let p=0,q=0;for(let i=0;i<n;i++){const w=r()*2-1;p+=(w-p)*.03;q+=(p-q)*.01;o[i]=o[i]*g+ru*(w*.55+p*7+(hum?Math.sin(i/sr*377)*.35:0))}return o}
}})(typeof window!='undefined'?window:globalThis);
if(typeof module!='undefined')module.exports=globalThis.VIO;
