// um grunhido por monstro, e nenhum parecido com outro: node testes/vozes.js
const{t,fim}=require('./base');global.DSP=require('../js/dsp.js').DSP;const{VOZ}=require('../js/vozes.js'),{JEITO}=require('../js/jeitos.js');const sr=24000,K=Object.keys(VOZ);
const E={viu:[1.05,1.9,.7,.85,.8,.8,.7,.22],ronda:[.92,.8,.8,.24,.7,.15,.25,0],golpe:[1.6,.5,.55,.95,1.1,.9,.9,0],morte:[1.2,.34,1.7,.85,1.2,.5,.8,0]};
for(const k in JEITO)t('voz de '+k,!!VOZ[k]);t('receitas todas diferentes',new Set(K.map(k=>JSON.stringify(VOZ[k]))).size==K.length);
// retrato: energia em 14 faixas (em dB) e desenho do volume em 12 pedacos
const FX=[45,70,110,170,260,400,620,950,1450,2200,3300,4800,6800,9500];
const ret=d=>{const f=FX.map(q=>{const x=DSP.bi(Float32Array.from(d),sr,'bp',q,2);let e=0;for(const v of x)e+=v*v;return 10*Math.log10(e/d.length+1e-7)}),n=12,v=[];for(let i=0;i<n;i++){let e=0;const a=Math.floor(d.length*i/n),b=Math.floor(d.length*(i+1)/n);for(let j=a;j<b;j++)e+=d[j]*d[j];v.push(Math.sqrt(e/(b-a))*60)}return{f,v,s:d.length/sr*4}};
const R={};let pior=0,tot=0;for(const k of K){for(const st in E){const a=process.hrtime.bigint(),d=DSP.bicho(sr,VOZ[k],E[st],DSP.rng(77),st=='golpe'),ms=Number(process.hrtime.bigint()-a)/1e6;pior=Math.max(pior,ms);tot+=ms;let p=0,s=0,e=0;for(const v of d){if(!(Math.abs(v)<=1))p=9;p=Math.max(p,Math.abs(v));s+=v;e+=v*v}t(k+' '+st+' limpo (pico '+p.toFixed(2)+')',p<=1&&p>.25);t(k+' '+st+' tem corpo',Math.sqrt(e/d.length)>.05);t(k+' '+st+' centrado',Math.abs(s/d.length)<.03);t(k+' '+st+' termina quieto',Math.abs(d[d.length-1])<.02);if(st=='viu')R[k]=ret(d)}}
const L=[];for(let i=0;i<K.length;i++)for(let j=0;j<i;j++){const a=R[K[i]],b=R[K[j]];let s=(a.s-b.s)**2;a.f.forEach((v,q)=>s+=((v-b.f[q])*.5)**2);a.v.forEach((v,q)=>s+=((v-b.v[q])*.4)**2);L.push([Math.sqrt(s),K[i],K[j]])}L.sort((a,b)=>a[0]-b[0]);
if(process.argv[2])console.log(L.slice(0,14).map(q=>q[0].toFixed(1)+' '+q[1]+'/'+q[2]).join('\n'),'media',(L.reduce((a,q)=>a+q[0],0)/L.length).toFixed(1),'ms pior',pior.toFixed(0),'media',(tot/K.length/4).toFixed(0));
t('nenhum par parecido demais ('+L[0].slice(0,3).join(' ')+')',L[0][0]>4.5);t('mais de 60 vozes',K.length>=60);fim('vozes');
