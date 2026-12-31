'use strict';
/* ================= OUVIDO: acha o toque, a nota, o acorde e a peca da bateria =================
   Conta pura, sem tela nem navegador: testes/ouvido.js roda isto com violoes de mentira.
   O ataque sai da MUDANCA do som em cada faixa, medida contra o barulho do quarto, e nao do volume. Por isso o dedo
   macio, o ventilador e o microfone fraco funcionam sem ajuste. A nota e tentada varias vezes, da mais cedo a mais
   segura: se ja bate com a pedida, vale na hora; para dizer que esta errada, espera ouvir direito. */
const FFTc={};const BATJ=2.2,BATR=1.7,PIS=.3;
const K1=.8,K2=7,K3=3;// um toque de verdade sobe em 3 faixas ou mais, bem acima do barulho do quarto (acertado com 16 cenas de violao)
function fftO(re,im){const n=re.length;let T=FFTc[n];if(!T){T=FFTc[n]={c:new Float32Array(n/2),s:new Float32Array(n/2),r:new Uint32Array(n)};for(let i=0;i<n/2;i++){T.c[i]=Math.cos(2*Math.PI*i/n);T.s[i]=-Math.sin(2*Math.PI*i/n)}const b=Math.log2(n);for(let i=0;i<n;i++){let q=0;for(let k=0;k<b;k++)if(i>>k&1)q|=1<<b-1-k;T.r[i]=q}}
 for(let i=0;i<n;i++){const j=T.r[i];if(i<j){let q=re[i];re[i]=re[j];re[j]=q;q=im[i];im[i]=im[j];im[j]=q}}
 for(let l=2;l<=n;l<<=1){const h=l>>1,p=n/l;for(let k=0;k<h;k++){const c=T.c[k*p],s=T.s[k*p];for(let i=k;i<n;i+=l){const u=i+h,a=re[u]*c-im[u]*s,b=re[u]*s+im[u]*c;re[u]=re[i]-a;im[u]=im[i]-b;re[i]+=a;im[i]+=b}}}}
class Ouvido{
 constructor(sr,o={}){this.sr=sr;this.bat=!!o.bat;this.N=1024;this.H=256;this.R=new Float32Array(1<<17);this.M=this.R.length-1;this.n=0;this.t0=0;this.prox=this.N;
  const N=this.N;this.w=new Float32Array(N);for(let i=0;i<N;i++)this.w[i]=.5-.5*Math.cos(2*Math.PI*i/N);
  // faixas: 1/4 de oitava de 90 Hz a 7 kHz. Cada faixa guarda o proprio barulho de fundo
  this.fx=[];for(let f=90;f<Math.min(7000,sr*.45);f*=2**.25){const a=Math.max(1,Math.round(f*N/sr)),b=Math.max(a+1,Math.round(f*2**.25*N/sr));if(!this.fx.length||a>this.fx[this.fx.length-1][0])this.fx.push([a,b])}
  const B=this.B=this.fx.length;this.ru=new Float32Array(B).fill(1);this.h=[];this.fl=[];this.su=[];this.ul=-9;this.q=0;this.re=new Float32Array(N);this.im=new Float32Array(N);this.min=o.min||0;this.niv=0;this.rec=[]}
 // amostras novas; t = hora da ultima. Devolve os toques achados
 poe(x,t){const R=this.R,M=this.M;for(let i=0;i<x.length;i++)R[this.n+i&M]=x[i];this.n+=x.length;this.t0=t-this.n/this.sr;const out=[];while(this.prox<=this.n){const e=this.passo(this.prox);if(e!=null)out.push(e);this.prox+=this.H}return out}
 hora(i){return this.t0+i/this.sr}
 idx(t){return Math.round((t-this.t0)*this.sr)}
 pega(a,b){a=Math.max(0,this.n-this.R.length,a);b=Math.min(this.n,b);const o=new Float32Array(Math.max(0,b-a));for(let i=0;i<o.length;i++)o[i]=this.R[a+i&this.M];return o}
 rms(a,b){let s=0;a=Math.max(0,a);b=Math.min(b,this.n);for(let i=a;i<b;i++){const v=this.R[i&this.M];s+=v*v}return Math.sqrt(s/Math.max(1,b-a))}
 passo(e){const N=this.N,R=this.R,M=this.M,re=this.re,im=this.im,a=e-N;for(let i=0;i<N;i++){re[i]=R[a+i&M]*this.w[i];im[i]=0}fftO(re,im);const B=this.B,L=new Float32Array(B),P=new Float32Array(B);this.q++;
  for(let k=0;k<B;k++){const[i0,i1]=this.fx[k];let s=0;for(let i=i0;i<i1;i++)s+=re[i]*re[i]+im[i]*im[i];const m=Math.sqrt(s/(i1-i0))/N*4;P[k]=m;
   // o fundo desce rapido e sobe devagar: um toque longo nao vira barulho
   const r=this.ru;r[k]=this.q<4?m+1e-7:m<r[k]?r[k]+(m-r[k])*.12:r[k]*1.0022+1e-9;if(this.piso)r[k]=Math.max(r[k],this.piso[k]*.8);L[k]=Math.log2(1+m/(r[k]*3+2e-6))}
  const h=this.h;let f=0,su=0;if(h.length>=3){const p=h[h.length-3],p2=h[h.length-2];for(let k=0;k<B;k++){const q=Math.max(p[k],k?p[k-1]:0,k<B-1?p[k+1]:0),d=L[k]-q;if(d>.12)f+=Math.min(d,2.5);if(d>K1&&P[k]>this.ru[k]*K2)su++;else if(this.bat&&d>.45&&P[k]>this.ru[k]*K2)su++}f/=B}
  h.push(L);if(h.length>8)h.shift();const F=this.fl;F.push(f);if(F.length>48)F.shift();const U=this.su;U.push(su);if(U.length>4)U.shift();this.niv=this.rms(e-512,e);
  // pico do fluxo, um passo (5 ms) depois
  const c=F.length-2;if(c<3)return null;const v=F[c];if(v<F[c-1]||v<F[c+1]||v<F[c-2])return null;let md=0;const S=F.slice(0,c-1).sort((a,b)=>a-b);md=S[S.length>>1]||0;const alto=S[S.length*.85|0]||0;
  if(Math.max(...U)<(this.bat?2:K3))return null;if(v<Math.max(.075,md*2.2+.05,alto*.9))return null;
  // hora exata: onde a energia do chiado do ataque mais cresce
  const fim=e-this.H-(N>>1)+520,ini=fim-1500,b=48;let mx=0,at=-1;const E=[];for(let i=ini;i+b<=Math.min(fim+260,e);i+=b){let s=0;for(let j=i;j<i+b;j++){const d=R[j&M]-R[j-1&M];s+=d*d}E.push(Math.sqrt(s/b))}
  for(let i=5;i<E.length;i++){let an=0;for(let j=i-5;j<i-1;j++)an=Math.max(an,E[j]);const g=E[i]-an;if(g>mx){mx=g;at=i}}if(at<0)return null;
  // na bateria o proprio som do prato treme: so conta o que salta de verdade
  if(this.bat){let an=1e-9;for(let j=Math.max(0,at-8);j<at-2;j++)an+=E[j]/6;const c2=this.rms(ini+at*b,ini+at*b+400),c1=this.rms(ini+at*b-600,ini+at*b-150)+1e-9;if(E[at]/an<BATJ&&c2/c1<BATR){if(Math.max(...U)<4)return null;at=Math.round((e-this.H-(N>>1)+150-ini)/b)}}
  let z=at;while(z>2&&E[z-1]>E[at]*.35&&at-z<8)z--;const s=ini+z*b,t=this.hora(s);
  if(t-this.ul<(this.bat?.055:.07))return null;
  // tem que ter ficado mais alto que antes, em alguma faixa, e passar da sensibilidade
  const de=this.rms(s+48,Math.min(this.n,s+1100));if(de<this.min)return null;this.ul=t;return{t,s,f:v,nv:de}}
 /* ---- altura: YIN com o que ja chegou depois do toque ---- */
 altura(a,b,gmin=60,gmax=1350){const x=this.pega(a,b),sr=this.sr;return alturaYin(x,sr,gmin,gmax)}
 // forca de uma frequencia (Goertzel)
 mag(x,f){const n=x.length,w=2*Math.PI*f/this.sr,c=2*Math.cos(w);let a=0,b=0;for(let i=0;i<n;i++){const v=x[i]*(.5-.5*Math.cos(2*Math.PI*i/n))+c*a-b;b=a;a=v}return Math.sqrt(Math.max(0,a*a+b*b-c*a*b))/n}
 /* ---- acorde: quanto ha de cada uma das 12 notas ---- */
 croma(a,b,des=0){const x=this.pega(a,b),N=8192,re=new Float32Array(N),im=new Float32Array(N),n=Math.min(x.length,N);for(let i=0;i<n;i++)re[i]=x[x.length-n+i]*(.5-.5*Math.cos(2*Math.PI*i/n));fftO(re,im);const bw=this.sr/N,F=new Float32Array(N/2);let top=0;for(let i=Math.floor(70/bw);i<1150/bw;i++){F[i]=Math.hypot(re[i],im[i]);top=Math.max(top,F[i])}
  const pk=[],c=new Float32Array(12);for(let i=Math.floor(75/bw);i<1100/bw;i++){if(F[i]<top*.02||F[i]<F[i-1]||F[i]<F[i+1])continue;const l=Math.log(F[i-1]+1e-12),m=Math.log(F[i]+1e-12),r=Math.log(F[i+1]+1e-12),p=(l-r)/(2*(l-2*m+r)||1),f=(i+p)*bw,q=69+12*Math.log2(f/440)-des,k=Math.round(q);if(Math.abs(q-k)>.42)continue;pk.push([f,F[i],(k%12+12)%12])}
  for(const p of pk){let w=1;for(const q of pk)if(q[0]<p[0]*.4)for(const h of[3,5,6,7,9,10])if(Math.abs(p[0]/q[0]/h-1)<.013&&q[1]>p[1]*.35)w=.2;c[p[2]]+=p[1]*w/(1+p[0]/500)}const mx=Math.max(...c)||1;return{chroma:[...c].map(v=>v/mx)}}
 /* ---- timbre: retrato do som em 18 faixas, sem o volume ---- */
 timbre(s,ms=40){const n=Math.round(this.sr*ms/1000),x=this.pega(s,s+n),N=2048,re=new Float32Array(N),im=new Float32Array(N);for(let i=0;i<x.length&&i<N;i++)re[i]=x[i]*(i<48?i/48:1)*(.5+.5*Math.cos(Math.PI*i/n));fftO(re,im);
  // tira o que ainda soava da batida anterior
  const y=this.pega(s-n-96,s-96),r2=new Float32Array(N),i2=new Float32Array(N);for(let i=0;i<y.length&&i<N;i++)r2[i]=y[i]*(i<48?i/48:1)*(.5+.5*Math.cos(Math.PI*i/n));fftO(r2,i2);const v=[];for(let k=0;k<18;k++){const a=Math.max(1,Math.round(45*2**(k*.42)*N/this.sr)),b=Math.max(a+1,Math.round(45*2**((k+1)*.42)*N/this.sr));let q=0,q2=0;for(let i=a;i<b&&i<N/2;i++){q+=re[i]*re[i]+im[i]*im[i];q2+=r2[i]*r2[i]+i2[i]*i2[i]}q=Math.max(q-q2*.8,q*.03);v.push(Math.log10(q+1e-12))}const m=v.reduce((a,b)=>a+b,0)/v.length;
  // e quanto sobra depois da batida: prato fica, chimbal some
  const pr=(a,b)=>{let l=0,h=0;for(let i=Math.max(1,a*n|0);i<b*n&&i<x.length;i++){const d=x[i]-x[i-1];l+=x[i]*x[i];h+=d*d}return[Math.log10(l+1e-12),Math.log10(h+1e-12)]},A=pr(0,.35),Z=pr(.65,1);
  return[...v.map(q=>+(q-m).toFixed(3)),+(Z[0]-A[0]).toFixed(3),+((Z[1]-A[1])*1.5).toFixed(3)]}}
function alturaYin(x,sr,gmin=60,gmax=1350){const n=x.length,lo=Math.floor(sr/gmax),hi=Math.min(Math.floor(sr/gmin),Math.floor(n*.56));if(hi<=lo+4)return null;const W=n-hi,st=W>900?2:1,d=new Float32Array(hi+2);let run=0,e=0;for(let i=0;i<n;i+=2)e+=x[i]*x[i];if(e<1e-12)return null;
 for(let t=1;t<=hi;t++){let s=0;for(let i=0;i<W;i+=st){const q=x[i]-x[i+t];s+=q*q}run+=s;d[t]=s*t/(run||1)}d[0]=1;d[hi+1]=9;let g=-1,bv=9;for(let t=lo;t<hi;t++){if(d[t]<.14){while(t<hi-1&&d[t+1]<d[t])t++;g=t;bv=d[t];break}if(d[t]<bv){bv=d[t];g=t}}
 if(g<0||bv>.42||g>=hi-1)return null;const a=d[g-1],b=d[g],c=d[g+1],p=(a-c)/(2*(a-2*b+c)||1),f=sr/(g+Math.max(-1,Math.min(1,p)));return{midi:69+12*Math.log2(f/440),f,cl:1-bv}}
/* ---------- perfis: o que o jogo aprendeu do seu instrumento ---------- */
const distT=(a,b,s)=>{let q=0;for(let i=0;i<a.length;i++){const d=(a[i]-b[i])/(s?s[i]:1);q+=d*d}return Math.sqrt(q/a.length)};
function aprendeT(L){const n=L[0].length,m=Array(n).fill(0),s=Array(n).fill(0);for(const v of L)v.forEach((q,i)=>m[i]+=q/L.length);for(const v of L)v.forEach((q,i)=>s[i]+=(q-m[i])**2/L.length);return{m:m.map(q=>+q.toFixed(3)),s:s.map(q=>+Math.max(PIS,Math.sqrt(q)).toFixed(3)),n:L.length}}
// peca mais parecida; r = quanto ela ganha da segunda
function pecaT(v,bat){const L=Object.keys(bat||{}).map(k=>[k,distT(v,bat[k].m,bat[k].s)]).sort((a,b)=>a[1]-b[1]);return L.length?{k:L[0][0],d:L[0][1],r:L[1]?L[1][1]-L[0][1]:9}:null}
if(typeof module!='undefined')module.exports={Ouvido,alturaYin,aprendeT,distT,pecaT,fftO};
