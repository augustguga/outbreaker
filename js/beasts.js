'use strict';
/* ---------- pincel das cenas e dos objetos: formas com contorno ---------- */

const bg=(x,y0,y1,c)=>{const g=x.createLinearGradient(-4,y0,4,y1);g.addColorStop(0,shade(c,1.25));g.addColorStop(.55,c);g.addColorStop(1,shade(c,.58));return g};
const pg=(x,p,c,ol=1)=>{let a=1e9,b=-1e9;for(const q of p){const y=q[q.length-1];a=Math.min(a,y);b=Math.max(b,y)}poly(x,p,typeof c=='string'&&c[0]=='#'?bg(x,a,b,c):c,ol)};
const ov=(x,a,b,rx,ry,c,ol=1,r=0)=>{x.beginPath();x.ellipse(a,b,rx,ry,r,0,TAU);if(ol){x.lineWidth=1.3;x.strokeStyle=INK;x.stroke()}x.fillStyle=c[0]=='#'?bg(x,b-ry,b+ry,c):c;x.fill()};
const li=(x,p,c,w=1,ol=0)=>{x.lineCap='round';x.lineJoin='round';for(const[q,l]of ol?[[INK,w+1.3],[c,w]]:[[c,w]]){x.strokeStyle=q;x.lineWidth=l;x.beginPath();p.forEach((v,i)=>i?(v.length>2?x.quadraticCurveTo(v[0],v[1],v[2],v[3]):x.lineTo(v[0],v[1])):x.moveTo(v[0],v[1]));x.stroke()}};
const eye=(x,a,b,r=1.1,c='#ffe9a8')=>{x.fillStyle=INK;x.beginPath();x.arc(a,b,r+.7,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,TAU);x.fill();x.fillStyle='#ffffff';x.fillRect(a-r*.6,b-r*.6,r*.6,r*.6)};
const gl=(x,a,b,r,c,al=.6)=>{const g=x.globalAlpha;x.globalCompositeOperation='lighter';x.globalAlpha=g*al;x.drawImage(A.glow(c),a-r,b-r,r*2,r*2);x.globalCompositeOperation='source-over';x.globalAlpha=g};
const MOBH=k=>(BST[k]||{}).h||MH[k]||34;
