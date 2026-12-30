'use strict';
/* ================= REPAGINACAO: acampamento, carrocas, mural, pedras e instrumentos pintados (assets/acampamento.webp e assets/ui/instrumentos.webp) =================
   So a pintura muda: mesmo objeto, mesmo ladrilho, mesma colisao. Se a imagem faltar, vale o desenho de antes */
const INSTI=new Image(),CARRC={'#8a3a44':'carr1','#3a5a6a':'carr2','#7a6a3a':'carr3'};
const ligaR=()=>{const im=IMG.acamp;if(!im)return;for(const k in ATQ)ATLAS['q_'+k]=[...ATQ[k],im];Object.assign(ATLAS,{o_fire:ATLAS.q_fogo,o_chest:ATLAS.q_bau,k_mural:ATLAS.q_mural});
 Object.assign(SP,{2:[['dead','dead','q_seca'],[50,42,50]],3:[['o_rock','o_rock2','q_musgo','q_penhasco'],[21,24,17,25]],12:[['q_bau'],[19]],23:[['q_lampiao'],[42]],24:[['q_fogo'],[28]],27:[['q_bigorna'],[25]],52:[['q_panela'],[25]],54:[['q_bau'],[21]],57:[['q_estacas'],[25]],59:[['q_tronco'],[15]],61:[['q_palco'],[44]],191:[['q_saco'],[14]]});A.c.clear();itemIcon.m&&itemIcon.m.clear()};
{const pega=(im,s)=>new Promise(r=>{im.onload=()=>r(1);im.onerror=()=>r(0);im.src=s+'?'+VERS}),aL=A.load;
 A.load=async function(...a){const i=new Image(),[r,ok]=await Promise.all([aL.apply(this,a),pega(i,'assets/acampamento.webp'),pega(INSTI,'assets/ui/instrumentos.webp')]);if(ok){IMG.acamp=i;ligaR();
  // a folha da cidade pode chegar depois e trocar o banco e o mural: a pintura nova volta por cima
  if(!IMG.cidade){const t=setInterval(()=>{if(IMG.cidade){clearInterval(t);ligaR()}},200);setTimeout(()=>clearInterval(t),60000)}}return r}}
const brilhaQ=(x,c,X,Y,rx,ry,al)=>{x.globalCompositeOperation='lighter';x.globalAlpha=clamp(al,0,1);x.drawImage(A.glow(c),X-rx,Y-ry,rx*2,ry*2);x.globalAlpha=1;x.globalCompositeOperation='source-over'},
 sombraQ=(x,X,Y,r)=>{x.globalAlpha=.5;x.drawImage(A.glow('#07030f'),X-r,Y-r*.26,r*2,r*.52);x.globalAlpha=1};
/* desenha uma peca com os pes em X,Y e a altura pedida */
const pintaQ=(x,n,X,Y,h,s)=>{const a=ATLAS['q_'+n],w=h*a[2]/a[3];x.drawImage(A.px('q_'+n,h*(s||SC*cam.z)),X-w/2,Y-h,w,h);return w};
{const c0=carroca;carroca=function(x,X,Y,z,c,t){if(!ATLAS.q_carr1)return c0(x,X,Y,z,c,t);const h=70*z;sombraQ(x,X,Y-1,34*z);pintaQ(x,CARRC[c]||'carr1',X,Y+3*z,h);brilhaQ(x,'#ffb45a',X-(c=='#7a6a3a'?34:4)*z,Y-40*z,20*z,20*z,(.4+.12*Math.sin(t*3+X))*(.4+.6*night()))}}
/* brasas e ruina: a pintura parada, com o calor e a fumaca por cima */
{const d0=desDraw;desDraw=function(x,o,i,j,t){if(o!=192&&o!=194||!ATLAS.q_brasas)return d0(x,o,i,j,t);const X=i*16+8,Y=j*16+15,r=i*7+j*3;if(o==194)return void pintaQ(x,'ruina',X,Y+1,27);
 // so a roda de pedra: a fumaca pintada sai do corte, porque a do jogo se mexe
 const a=ATLAS.q_brasas,f=.6,w=26,h=w*a[3]*f/a[2];x.drawImage(a[4],a[0],a[1]+a[3]*(1-f),a[2],a[3]*f,X-w/2,Y-h,w,h);brilhaQ(x,'#ff5a2a',X,Y-7,13,9,.3+.18*Math.sin(t*2.4+r));for(let k=0;k<3;k++){const u=((t*.22+k*.33+r*.13)%1+1)%1;x.globalAlpha=(1-u)*.24;x.fillStyle='#b8b0c8';x.beginPath();x.arc(X+Math.sin(t+k*2)*3*u,Y-9-u*22,1.8+u*3.4,0,TAU);x.fill()}x.globalAlpha=1}}
/* barracas dos sobreviventes: ficam atras de quem mora ali, fora do caminho */
{const g=desenhaGente;desenhaGente=function(ext,x,t){g(ext,x,t);if(!ATLAS.q_tenda||!vizA||!vizA.v)return;const X=vizA.x*16+8,Y=vizA.y*16+8;for(const[n,a,b,h]of[['tenda2',-62,-58,48],['tenda',60,-56,40]])ext(X+a,Y+b,()=>pintaQ(x,n,X+a,Y+b+6,h),{r:20})}}
/* ---------- o instrumento pintado, na vitrine do luthier e na sua colecao ---------- */
function pinInst(id,h=118){const q=ATI[id];if(!q||!INSTI.naturalWidth)return null;const d=Math.min(2,devicePixelRatio||1),lm=id[0]=='d'?170:92,z=Math.min(h/q[3],lm/q[2]),w=q[2]*z,a=q[3]*z,c=mk(Math.round(w*d),Math.round(a*d)),x=c.getContext('2d');x.imageSmoothingEnabled=z*d<1;x.imageSmoothingQuality='high';x.drawImage(INSTI,...q,0,0,c.width,c.height);c.style.width=w+'px';c.style.height=a+'px';c.className='pin';return c}
/* mural novo: trabalho ja feito ganha um risco de tinta em cima do papel certo */
{const c0=cidDraw;cidDraw=function(x,o,i,j,t){if(o!=170||!ATLAS.q_mural)return c0(x,o,i,j,t);const X=i*16+8,Y=j*16+15,L=trabs();sombraQ(x,X,Y-1,24);pintaQ(x,'mural',X,Y+1,45.7);x.strokeStyle='#8a1420';x.lineWidth=1.1;x.lineCap='round';[[-7.6,-26],[3.6,-29.6],[3.8,-19]].forEach(([a,b],k)=>{if(!L[k]||!L[k].f)return;x.beginPath();x.moveTo(X+a-2.6,Y+b-2.2);x.lineTo(X+a+2.6,Y+b+2.2);x.moveTo(X+a+2.6,Y+b-2.2);x.lineTo(X+a-2.6,Y+b+2.2);x.stroke()})}}
