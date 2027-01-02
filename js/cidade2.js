'use strict';
/* ================= PORTAO PINTADO, muro, calcamento e objetos (assets/cidade.webp, feito por ferramentas/cidade/atlas.py) =================
   Mesma base, mesma porta e mesma colisao dos desenhos antigos. Enquanto a imagem nao chega, ou se faltar, vale o desenho de codigo.
   O que se mexe (agua, brilho, fumaca, notas) fica em camadas pequenas por cima da arte parada */
if(typeof document!='undefined'){
Object.assign(OBJ,{171:{s:1,mudo:1,n:'Vaso de flores'},172:{s:1,mudo:1,n:'Carroça'},173:{s:1,mudo:1,n:'Caixas'}});
const liga2=()=>{const im=IMG.cidade;for(const k in ATC)ATLAS['k_'+k]=[...ATC[k],im];Object.assign(SP,{119:[['k_poste'],[52]],43:[['k_poco'],[40]],59:[['k_banco'],[21]],66:[['k_barril'],[20]],171:[['k_vaso'],[19]],172:[['k_carroca'],[24]],173:[['k_caixas'],[23]]});LY[119]=-41;if(IMG.cidadeP)IMG.cidadeP();A.c.clear();if(W)W.ch.forEach(c=>c.suja=1)};
{const a=new Image(),b=new Image();a.onload=()=>{IMG.cidade=a;liga2()};b.onload=()=>{IMG.calc=b;if(W)W.ch.forEach(c=>c.suja=1)};a.src='assets/cidade.webp?'+VERS;b.src='assets/calcada.webp?'+VERS}
/* ---------- pecas soltas ---------- */
const pinta2=(x,n,X,Y,larg)=>{const a=ATLAS['k_'+n],h=larg*a[3]/a[2],im=A.px('k_'+n,h*SC*cam.z);x.drawImage(im,X-larg/2,Y-h,larg,h);return h},brilha=(x,c,X,Y,rx,ry,al)=>{if(al<=0)return;x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,al);x.drawImage(A.glow(c),X-rx,Y-ry,rx*2,ry*2);x.globalAlpha=1;x.globalCompositeOperation='source-over'},
 chao2=(x,X,Y,r)=>{x.globalAlpha=.5;x.drawImage(A.glow('#07030f'),X-r,Y-r*.26,r*2,r*.52);x.globalAlpha=1},
 fumo=(x,X,Y,t,q,c='#c8d8d8')=>{for(let k=0;k<4;k++){const u=(t*.22+k/4+q)%1;x.globalAlpha=(1-u)*.26;x.fillStyle=c;x.beginPath();x.arc(X+Math.sin(t*.9+k*2+q*9)*2+u*5,Y-u*20,1.6+u*4,0,TAU);x.fill()}x.globalAlpha=1};
{const cD=cidDraw;cidDraw=function(x,o,i,j,t){if(!ATLAS.k_arena||o!=117&&o!=126&&o!=170)return cD(x,o,i,j,t);const X=i*16+8,Y=j*16+15;
  if(o==117){chao2(x,X,Y-3,34);pinta2(x,'fonte',X,Y+3,54);x.strokeStyle='#d8f6ff';x.lineWidth=.8;for(let k=0;k<3;k++){const u=(t*.45+k/3)%1;x.globalAlpha=(1-u)*.6;x.beginPath();x.ellipse(X,Y-13.5,6+u*14,1.6+u*4,0,0,TAU);x.stroke()}for(let k=0;k<5;k++){x.globalAlpha=.8*Math.max(0,Math.sin(t*2.6+k*2.1));x.fillStyle='#f0fcff';x.fillRect(X-17+k*8.4+Math.sin(k*5)*2,Y-14+Math.sin(k*3)*2.6,1.6,.7)}x.globalAlpha=1;brilha(x,'#6ad0ff',X,Y-14,26,11,.14+.1*night());return}
  if(o==170){chao2(x,X,Y-1,24);const h=pinta2(x,'mural',X,Y+1,42),L=trabs();for(let k=0;k<3;k++)if(L[k]&&L[k].f){x.fillStyle='rgba(74,46,26,.78)';x.fillRect(X-13.2+k*9.6,Y-h*.56,6.6,h*.27)}return}
  // Portao de Vesper: o brilho cresce a cada reliquia, e as pedras do arco acendem
  const ab=WM.data.vesp,n=nCr(P.d),p=.5+.5*Math.sin(t*1.3);chao2(x,X,Y,38);const h=pinta2(x,'vesper',X,Y+4,58);brilha(x,'#a040ff',X,Y-24,17,28,(ab?.6:.14+n*.05)+.12*p);brilha(x,'#ff4a7a',X-14,Y-h+18,10,17,.16+.12*p);brilha(x,'#ff4a7a',X+14,Y-h+18,10,17,.16+.12*(1-p));brilha(x,'#9a50ff',X,Y+3,34,8,.22+.12*p);
  if(ab){x.save();x.beginPath();x.moveTo(X-13,Y-2);x.lineTo(X-13,Y-36);x.quadraticCurveTo(X,Y-56,X+13,Y-36);x.lineTo(X+13,Y-2);x.clip();for(let k=0;k<6;k++){const u=(t*.12+k/6)%1;x.globalAlpha=(1-u)*.7;x.strokeStyle=['#d0a8ff','#ff9ac0','#ffe0a8'][k%3];x.lineWidth=1.3;x.beginPath();x.ellipse(X,Y-24,u*18,u*30,Math.sin(t+k)*.3,0,TAU);x.stroke()}x.restore();x.globalAlpha=1}
  CASAS5.forEach((k,q)=>{const on=ab||(P.d.cr||{})[k],cr=COVA[k].cor,a=Math.PI*(1.12+q*.19),c=X+Math.cos(a)*19,e=Y-34+Math.sin(a)*23;x.fillStyle=on?cr:'#1c1636';x.beginPath();x.moveTo(c,e-3.4);x.lineTo(c+2.1,e);x.lineTo(c,e+3.4);x.lineTo(c-2.1,e);x.fill();if(on)brilha(x,cr,c,e,9,9,.6+.2*Math.sin(t*3+q))});
  for(let k=0;k<5;k++){const u=(t*.16+hash2(k,3,7))%1;x.globalAlpha=Math.sin(u*Math.PI)*.8;x.fillStyle=k%2?'#ff8ac0':'#c890ff';x.fillRect(X-24+hash2(k,1,7)*48+Math.sin(t+k)*2,Y-8-u*56,1,1)}x.globalAlpha=1}}
{const dD=desDraw;desDraw=function(x,o,i,j,t){if(!ATLAS.k_arena||o!=130&&o!=150&&o!=151&&o!=152)return dD(x,o,i,j,t);const X=i*16+8,Y=j*16+15,p=.5+.5*Math.sin(t*1.1);
  if(o==130){chao2(x,X,Y,42);const ar=folegoC(t),h=pecaC(x,'porta',X,Y+4,72,ar);// a boca respira
   brilha(x,'#40f0d0',X,Y-18,20,26,.16+.16*p);brilha(x,'#40f0d0',X,Y+1,30,9,.24+.16*p);fumo(x,X+2,Y-h+6,t,.1);return}
  if(o==150){const b=1+Math.sin(t*1.1)*.018;chao2(x,X,Y,36);x.save();x.translate(X,Y+4);x.scale(1,b);pinta2(x,'goela',0,0,58);x.restore();brilha(x,'#c8d840',X,Y-26,15,20,.16+.18*p);fumo(x,X,Y-34,t,.3,'#b8c070');return}
  if(o==151){chao2(x,X,Y,44);pinta2(x,'cortume',X,Y+3,70);brilha(x,'#ff4a20',X,Y-10,13,16,.2+.16*Math.abs(Math.sin(t*2.4)));if(Math.sin(t*.7+1)>-.8){x.fillStyle='#ff6a3a';x.fillRect(X-4,Y-18,1.8,1.2);x.fillRect(X+2.4,Y-18,1.8,1.2)}return}
  chao2(x,X,Y,38);pinta2(x,'espiral',X,Y+3,60);x.save();x.beginPath();x.arc(X,Y-29,17,0,TAU);x.clip();x.globalCompositeOperation='lighter';x.strokeStyle='#5affe0';x.lineWidth=1.1;x.globalAlpha=.4+.3*p;x.beginPath();for(let k=0;k<64;k++){const a=k*.26-t*.6,q=k*.27;x[k?'lineTo':'moveTo'](X+Math.cos(a)*q,Y-29+Math.sin(a)*q)}x.stroke();x.restore();x.globalAlpha=1;x.globalCompositeOperation='source-over';brilha(x,'#40e8d8',X,Y-29,26,26,.18+.12*p)}}
}
