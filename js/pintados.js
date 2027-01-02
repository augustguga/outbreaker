'use strict';
/* ================= PINTADOS: flor-sino, coracao, pedra, totem, porta cantante e a casa da CARNIPTERA =================
   Arte original em assets/zs.webp (ferramentas/forja/magnific.py). Guardam os estados do jogo: flor aberta ou fechada, pedra da cor do enigma, coracao que bate. */
{const im=new Image();let ok=0;im.onload=()=>{ok=1;for(const k in ATZ)ATLAS['z'+k]=[...ATZ[k],im]};im.src='assets/zs.webp?'+VERS;
const ALT={120:34,67:50,121:46,122:76,123:62,153:88},HUE=[0,0,0,0];
// tinta azul da pedra -> cor da nota
const hue=c=>{const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m||1;return Math.round(60*(M==r?(g-b)/d+6:M==g?(b-r)/d+2:(r-g)/d+4))%360};
const poe=(x,o,X,Y,fx,sx=1,sy=1,al=1)=>{const a=ATZ[o],h=ALT[o],w=h*a[2]/a[3],q=A.px('z'+o,h*3.2,fx);x.save();x.globalAlpha=al;x.translate(X,Y);x.scale(sx,sy);x.drawImage(q,-w/2,-h,w,h);x.restore()};
const luzD=(x,c,X,Y,r,al)=>{if(al<=0)return;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,al);x.drawImage(A.glow(c),X-r,Y-r,r*2,r*2);x.restore()};
const d0=desDraw;desDraw=function(x,o,i,j,t){if(!ok||!ATZ[o])return d0(x,o,i,j,t);const X=i*16+8,Y=j*16+15;
 if(o==67){const u=(t*1.15)%1,k=1+.07*Math.exp(-u*9)+.045*Math.exp(-Math.max(0,u-.24)*11)*(u>.24),ro=W.evil=='cor';poe(x,o,X,Y,ro?'f:hue-rotate(275deg) brightness(1.1)':'',1+(k-1)*.7,k);return luzD(x,ro?'#a040ff':'#ff3a20',X,Y-26,30,(k-1)*5)}
 if(o==120){const ab=florAberta(i,j);x.save();x.translate(X,Y);x.rotate(Math.sin(t*1.3+i*2)*.035);poe(x,o,0,0,ab?'':'f:brightness(.55) saturate(.45)',ab?1:.86,ab?1:.86);if(ab)luzD(x,'#ffcf7a',3.5,-19,13,.5+.2*Math.sin(t*2.1+j));x.restore();return}
 if(o==121){const q=desEm(i,j),p=!q?0:j<q.y?0:i>q.x?1:j>q.y?2:3,done=q&&W.o(q.x,q.y)!=122;let on=done?.5:.16+.1*Math.sin(t*2+p);if(totC&&totC.q==q){const k=(tick-totC.t0-.3)/.8,n=Math.floor(k);if(k>=0&&totC.o[n]==p)on=1-(k-n)*.6;if(k>totC.o.length)totC=null}if(CIR&&CIR.q==q&&CIR.o.slice(0,CIR.i).includes(p))on=.9;
  const h=((hue(PCOR[p])-208)%360+360)%360;poe(x,o,X,Y,h?'f:hue-rotate('+h+'deg) saturate(.62)':'');luzD(x,PCOR[p],X,Y-32.5,13,on*.7);luzD(x,PCOR[p],X,Y-32.5,6,on*.9);return}
 poe(x,o,X,Y,'');if(o==122)luzD(x,'#ffd89a',X,Y-61,15,.28+.14*Math.sin(t*2));if(o==123)luzD(x,'#ffb84a',X,Y-27,17,.34+.16*Math.sin(t*2.4));if(o==153)luzD(x,'#ff9a30',X,Y-55,15,.4+.16*Math.sin(t*7)*Math.sin(t*3.1))};
OBJ[67].pin=1}
