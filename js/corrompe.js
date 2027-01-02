'use strict';
/* ================= CAPA VIVA: a mata verde com a silhueta de Vesper. O relampago revela a corrupcao por um instante =================
   assets/capa-verde.webp e assets/capa-sangue.webp sao o mesmo desenho, com o mesmo enquadramento. O logo troca junto (assets/ui/logo*.webp) */
const RAIO={prox:4,t0:-9,n:0,dur:1.5,
 // 0 = verde, 1 = corrompido. Um corte seco, uma falha curta e a volta devagar. Sem piscar rapido, por causa de quem tem sensibilidade a luz
 k(){return 0},k0(t){const u=t-this.t0;if(u<0||u>this.dur)return 0;if(!this.forte())return Math.sin(u/this.dur*Math.PI);return u<.34?1:u<.44?.25:u<.95?1:1-(u-.95)/(this.dur-.95)},
 forte:()=>!!PF.clarao&&!matchMedia('(prefers-reduced-motion:reduce)').matches,
 luz(){return 0},luz0(t){const u=t-this.t0;return !this.forte()||u<0||u>.3?0:Math.pow(1-u/.3,2)},
 /* a entrada e calma: logo parado, sem relampago e sem a troca para a versao corrompida */passo(){return 0},passo0(t){if(t<this.t0)this.t0=-9;if(this.t00===undefined){this.t00=t;this.prox=t+4}if(t>this.prox){this.t0=t;this.n++;this.sd=Math.random()*999|0;this.prox=t+9+Math.random()*7;try{Au.ctx&&Au.ctx.state=='running'&&Amb.trovao(.8,.25)}catch(e){}}const k=this.k(t);if(k!==this.u){this.u=k;document.documentElement.style.setProperty('--sangue',k.toFixed(3))}return k}};
const CAPV=new Image(),CAPS=new Image();/* as duas pinturas da capa deram lugar ao acampamento em 3D (js/m3cena.js) */
// o raio desce em galhos, diferente a cada vez
function riscoCapa(x,w,h,sd,al){if(al<=0)return;const ramo=(a,b,c,l,e,n)=>{x.lineWidth=e;x.beginPath();x.moveTo(a,b);for(let i=0;i<n;i++){a+=Math.cos(c)*l+(hash2(i,sd+n,7)-.5)*l*1.5;b+=Math.sin(c)*l;x.lineTo(a,b);if(e>1.5&&hash2(i,sd,9)>.72){const A=a,B=b;x.stroke();ramo(A,B,c+(hash2(i,sd,11)-.5)*1.7,l*.62,e*.45,7);x.lineWidth=e;x.beginPath();x.moveTo(A,B)}}x.stroke()};
 x.save();x.globalAlpha=al;x.lineJoin='miter';x.strokeStyle='#fff3d8';const a=w*(hash2(sd,1,3)>.5?.13+hash2(sd,2,3)*.14:.73+hash2(sd,2,3)*.14);ramo(a,-10,1.57+(w/2-a)/w*.5,h*.052,Math.max(3,h*.006),13);x.restore()}
{const velha=capa;capa=function(x,w,h,t){if(!CAPV.naturalWidth||!CAPS.naturalWidth){RAIO.passo(t);return velha(x,w,h,t)}
 const k=RAIO.passo(t),iw=CAPV.naturalWidth,ih=CAPV.naturalHeight,mov=PF.tremor&&RAIO.forte(),z=Math.max(w/iw,h/ih)*(1.03+(mov?Math.sin(t*.09)*.014:0)),W=iw*z,H=ih*z,ox=(w-W)/2,oy=(h-H)*.5;
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(CAPV,ox,oy,W,H);if(k>0){x.globalAlpha=k;x.drawImage(CAPS,ox,oy,W,H)}
 // polen na luz da clareira; na corrupcao ele vira cinza e cai
 const n=PF.part?44:14;for(let i=0;i<n;i++){const u=(t*(.02+hash2(i,3,61)*.03)+hash2(i,4,61))%1,a=.5+(hash2(i,1,61)-.5)*.62+Math.sin(t*.5+i)*.012,b=k>.5?.1+u*.85:.9-u*.8,r=h*(.0016+hash2(i,2,61)*.0026);x.globalAlpha=Math.sin(u*Math.PI)*(.35+.4*Math.sin(t*1.7+i*2.1)**2);x.fillStyle=k>.5?'#ff5a3a':'#f2ffb0';x.beginPath();x.arc(a*w,b*h,r,0,TAU);x.fill()}
 const l=RAIO.luz(t);if(l>0){riscoCapa(x,w,h,RAIO.sd,l);x.globalAlpha=l*.28;x.fillStyle='#ffd8c8';x.fillRect(0,0,w,h)}
 const pn=$('#screen .card')?1:0;capa.k=lerp(capa.k||0,pn,.12);x.globalAlpha=1;if(capa.k>.02){x.fillStyle=`rgba(4,7,4,${.5*capa.k})`;x.fillRect(0,0,w,h)}const b=x.createLinearGradient(0,h*.74,0,h);b.addColorStop(0,'rgba(4,6,4,0)');b.addColorStop(1,'rgba(4,6,4,.62)');x.fillStyle=b;x.fillRect(0,h*.74,w,h*.26)}}
