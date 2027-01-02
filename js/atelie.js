'use strict';
/* ================= O ATELIE NO JOGO =================
   Liga js/gente3c.js (corpos feitos na hora) aos retratos, rostos e cenas em 2D. O corpo em 3D e pedido por pessoa(), em js/m3d.js.
   Quadros: os mesmos nomes das folhas antigas (vista + movimento + numero), desenhados na primeira vez que alguem pede. */
const G3P={},GIROQ={d:.3,r:1.26,u:Math.PI-.3,p:.7};
function poseQ(I,n){const g=G3P[I]||(G3P[I]=GENTE3.grupos(I).reduce((a,o)=>Object.assign(a,o),{})),N=s=>+s[s.length-1];let m;
 if(n=='fala0'||n=='fala1'){const k=N(n),p=GENTE3.parado(k,I);return Object.assign(p,{h:k*.2,cab:.05*(1-2*k),mao:[[1.1,-10,.8],[.3,-4.6+k*1.6,5.2+k*.6]],cot:[null,[-1,-.5,-.4]],cur:[.5,.25]})}
 if(m=n.match(/^(danca|chora)(\d)$/))return g[m[1]][+m[2]*(m[1]=='danca'?2:1)%g[m[1]].length];if(m=n.match(/^(machado|picareta|martelo|viva)(\d)$/))return g[m[1]][+m[2]];if(m=n.match(/^(idle|run|agi|agw|sit)(\d)$/))return g[{idle:'parado',run:'corre',agi:'agacha',agw:'espreita',sit:'descansa'}[m[1]]][+m[2]];
 const S={up0:['pulo',0],fall0:['pulo',1],land0:['pulo',2],pick0:['pega',1],pick1:['pega',2],reach0:['aponta',0],hurt0:['ferido',0]}[n];if(S)return g[S[0]][S[1]];
 if(I=='d'){if(m=n.match(/^b(00|sn|hh|hs|tm|cy|cs)\d$/))return g.toca[['00','sn','hh','hs','tm','cy','cs'].indexOf(m[1])];if(m=n.match(/^c(00|sn|tm)\d$/))return g.toca_s[['00','sn','tm'].indexOf(m[1])]}
 else if(m=n.match(/^([ts])(\d)(\d)\d$/))return g[m[1]=='t'?'toca':'toca_s'][+m[3]*3+ +m[2]];return g.parado[0]}
const RETC=new Map();function retratoQ(s,I,n,ci){const k=s+I+n+ci;let r=RETC.get(k);if(r){RETC.delete(k);RETC.set(k,r);return r}const v=n[0],p={...poseQ(I,n.slice(1))};r=GENTE3.retrato(s,p,GIROQ[v]??.3,{ci});const c=mk(r.w,r.h);c.getContext('2d').putImageData(new ImageData(r.d,r.w,r.h),0,0);r={c,ix:[0,0,r.w,r.h,r.mx,r.my]};RETC.set(k,r);if(RETC.size>420)RETC.delete(RETC.keys().next().value);return r}
const corT=(I)=>{const T=typeof TBN!='undefined'&&TBN;return T&&T.i==I&&!T.id.endsWith('0')?T.cor:''};
{const fo=folhaG,qu=quadroG,VIV={},nov=k=>{const m=/^#([a-z]+|~[0-9a-z]{11,12})(\d)$/.exec(k);return m?m[1][0]=='~'&&GENTE3.vale(m[1])?regF(m[1]):GNA[m[1]]?ficha({k:m[1],c:+m[2]}):'':''};
 folhaG=function(k,i){const s=nov(k);if(!s)return fo(k,i);const id=s+i;return VIV[id]||(VIV[id]={ok:1,vivo:1,cb:[],s,i,foto:n=>retratoQ(s,i,n,corT(i)).c,get im(){return this.foto('didle0')},ix:new Proxy({},{get:(_,n)=>typeof n=='string'&&/^[drup][a-z0-9]+\d$/.test(n)?retratoQ(s,i,n,corT(i)).ix:undefined})})};
 quadroG=function(q,f,n){if(!f.vivo)return qu(q,f,n);const ci=corT(f.i),k='~'+f.s+f.i+n+ci;let c=GNCV.get(k);if(c){GNCV.delete(k);GNCV.set(k,c);return c}const r=retratoQ(f.s,f.i,n,ci).c;c=mk(r.width*4,r.height*4);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(r,0,0,c.width,c.height);if(GNCV.size>110)GNCV.delete(GNCV.keys().next().value);GNCV.set(k,c);return c};
 /* rosto: a cabeca de perto, feita no tamanho certo em vez de ampliar o boneco */
 const ROS=new Map(),fA=faceIn;faceIn=(e,k,i,h)=>{const s=k&&k[0]=='#'&&nov(k);if(!s)return fA(e,k,i,h);e.replaceChildren(rostoC(s,{u:14}))};
 window.rostoC=(s,o={})=>{const q=GENTE3.abre(s),id=s.slice(0,10)+s[11]+(o.u||'')+(o.ro?s[10]:'');let r=ROS.get(s+id);if(!r){const B=GENTE3.BASE[q.r],es=(B.es||1)*GENTE3.CORPOS[q.b].es*1.12,u=(o.u||15.5)*es*(B.al?1.16:1)*(q.r=='duende'?1.12:1);r=GENTE3.retrato(s,GENTE3.parado(0,null),.34,{D:112/u,W:u,H:u,cx:q.r=='lagarto'?1.2*es:0,cy:(26.6+4.6*(B.al||1)+(s[11]=='1'?1:0))*es+5-u/2});r=[new ImageData(r.d,r.w,r.h),Math.round(56-r.mx),Math.round(112-5*112/u-r.my)];ROS.set(s+id,r);if(ROS.size>260)ROS.delete(ROS.keys().next().value)}const c=mk(112,112);c.getContext('2d').putImageData(r[0],r[1],r[2]);c.style.cssText='position:absolute;width:100%;height:100%;top:0;left:0;transform:none;image-rendering:pixelated';return c}}
/* alguem qualquer da estrada */
const sorteiaF=(r=Math.random)=>{const n=k=>Math.floor(r()*k),f=n(2),ra=[0,0,1,2,3,4,5][n(7)];return'~'+[ra,f,n(5),n(4),f?1+n(7):n(8),n(7),n(6),r()<.5?0:n(f?5:7),n(10),n(4),r()<.4?1:0].join('')};
