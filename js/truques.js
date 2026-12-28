'use strict';
/* ================= TRUQUES: o desenho dos poderes sobre a pista e a tela ================= */
function trqNota(x,vi,X,y,r,u,t,col,i){x.save();
 if(vi=='esporo'){x.globalAlpha=.5;for(let k=0;k<5;k++){const a=t*.8+k*1.3+i;x.fillStyle='#c8a0f0';x.beginPath();x.arc(X+Math.cos(a)*(r+7),y+Math.sin(a*1.3)*(r+5),2.6,0,TAU);x.fill()}}
 if(vi=='sangra'||vi=='chora'){x.globalAlpha=.7;x.fillStyle=vi=='chora'?'#8fd0ff':'#c81830';for(let k=0;k<3;k++){const v=(t*.8+k*.33+i*.2)%1;x.beginPath();x.ellipse(X-7+k*7,y+r+v*24,1.8,3.6*(1-v*.5),0,0,TAU);x.fill()}}
 if(vi=='gelo'){x.globalAlpha=.65;x.strokeStyle='#d8f8ff';x.lineWidth=2;for(let k=0;k<6;k++){const a=k*TAU/6;x.beginPath();x.moveTo(X+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7);x.lineTo(X+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7));x.stroke()}}
 if(vi=='brasa'||vi=='aureola'){x.globalCompositeOperation='lighter';x.globalAlpha=.5;const g=x.createRadialGradient(X,y,2,X,y,r*2.2);g.addColorStop(0,vi=='brasa'?'#ff8a2a':'#fff6c0');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-r*2.2,y-r*2.2,r*4.4,r*4.4)}
 if(vi=='olhos'&&u>.4){const v=Math.min(1,(u-.4)*3);x.globalAlpha=v;x.fillStyle='#f4f0d0';x.beginPath();x.ellipse(X,y,r*1.25,r*.85*Math.abs(Math.sin(t*1.3+i*1.7))+1,0,0,TAU);x.fill();x.fillStyle='#8a1a1a';x.beginPath();x.arc(X+Math.sin(t+i)*4,y,r*.42,0,TAU);x.fill();x.fillStyle='#000';x.beginPath();x.arc(X+Math.sin(t+i)*4,y,r*.2,0,TAU);x.fill()}
 if(vi=='duplo'||vi=='enxame'){const n=vi=='duplo'?1:3;for(let k=0;k<n;k++){const a=t*(2+k)+i*2+k*2,X2=X+Math.cos(a)*(vi=='duplo'?30:38),y2=y+Math.sin(a*1.2)*(vi=='duplo'?18:30);x.globalAlpha=.3*Math.min(1,u*2);x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.arc(X2,y2,r*.7,0,TAU);x.stroke()}}
 if(vi=='caco'){x.globalAlpha=.5;x.strokeStyle='#e8fff0';x.lineWidth=1.4;for(let k=0;k<3;k++){const a=k*2.1+i;x.beginPath();x.moveTo(X,y);x.lineTo(X+Math.cos(a)*(r+9),y+Math.sin(a)*(r+9));x.stroke()}}
 x.restore()}
// atras das notas: teia, tinta, ondas, raio
function trqPista(x,vi,L,T0,w,h,nx,t,col){x.save();x.beginPath();x.rect(L,T0,w,h);x.clip();
 if(vi=='teia'){x.strokeStyle='rgba(240,220,230,.35)';x.lineWidth=1.2;for(let k=0;k<4;k++){const cx=L+w*(.38+k*.2),cy=T0+h*(k%2?.2:.8);for(let a=0;a<8;a++){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a*TAU/8)*110,cy+Math.sin(a*TAU/8)*80);x.stroke()}for(let r=20;r<110;r+=22){x.beginPath();for(let a=0;a<=8;a++){const q=a*TAU/8;x[a?'lineTo':'moveTo'](cx+Math.cos(q)*r,cy+Math.sin(q)*r*.72)}x.stroke()}}}
 if(vi=='lanterna'){const g=x.createRadialGradient(nx+60,T0+h/2,40,nx+60,T0+h/2,w*.36);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(2,8,14,.86)');x.fillStyle=g;x.fillRect(L,T0,w,h)}
 if(vi=='afunda'||vi=='onda'||vi=='calma'){x.globalAlpha=.22;for(let k=0;k<3;k++){x.fillStyle=vi=='calma'?'#88b850':'#2a7ac0';x.beginPath();x.moveTo(L,T0+h);for(let X=0;X<=w;X+=16)x.lineTo(L+X,T0+h*(.5+k*.17)+Math.sin(X*.02+t*(1+k*.4)+k)*8);x.lineTo(L+w,T0+h);x.fill()}}
 if(vi=='enterra'){x.globalAlpha=.85;x.fillStyle='#3a2414';x.beginPath();x.moveTo(nx+w*.2,T0+h);for(let X=nx+w*.2;X<=L+w;X+=14)x.lineTo(X,T0+h*.42+Math.sin(X*.07)*5);x.lineTo(L+w,T0+h);x.fill()}
 if(vi=='raio'&&(t*.9%1)<.12){x.globalAlpha=.6;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();let X=L+w*hash2(Math.floor(t*.9),1,2),Y=T0;x.moveTo(X,Y);for(let k=0;k<7;k++){X+=rnd(-24,24);Y+=h/7;x.lineTo(X,Y)}x.stroke();x.fillStyle='rgba(230,210,255,.18)';x.fillRect(L,T0,w,h)}
 if(vi=='relogio'){x.globalAlpha=.25;x.strokeStyle='#f0d890';x.lineWidth=5;const cx=L+w*.62,cy=T0+h/2,r=h*.42;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();for(const[v,l]of[[t*1.9,.86],[-t*.7,.55]]){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(v)*r*l,cy+Math.sin(v)*r*l);x.stroke()}}
 x.restore()}
// a tela inteira reage: raios da cor do monstro saem de tras dele
function trqTela(x,w,h,t,col,f,vi){x.save();x.globalCompositeOperation='lighter';const cx=w*.7,cy=h*.42;for(let k=0;k<14;k++){const a=k*TAU/14+t*.35*(k%2?1:-1);x.globalAlpha=f*(.05+.04*Math.sin(t*3+k));x.fillStyle=col;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*w,cy+Math.sin(a)*w);x.lineTo(cx+Math.cos(a+.13)*w,cy+Math.sin(a+.13)*w);x.fill()}x.strokeStyle=col;x.lineWidth=3;for(let k=0;k<4;k++){const u=(t*.6+k/4)%1;x.globalAlpha=f*(1-u)*.3;x.beginPath();x.ellipse(cx,cy,u*w*.6,u*w*.4,0,0,TAU);x.stroke()}x.restore()}
