'use strict';
/* ================= SUSTOS: o medo enche devagar no escuro e o jogo escolhe a hora. Raro de proposito =================
   A parte de cima nao usa tela, para poder testar. Nivel: 0 desligado, 1 so os leves, 2 completos */
const SUSTO={leve:95,grande:260,ini:90,corte:.55,porDia:4};
// quanto o medo muda por segundo. s: escuro, cripta, lucidez baixa, sozinho, cacado, seguro
function medoTaxa(s){if(s.seguro)return-.05;let v=-.006;if(s.escuro)v+=.011;if(s.cripta)v+=.008;if(s.sozinho)v+=.002;v+=.012*Math.max(0,(60-s.lucidez)/60);if(s.cacado)v=-.004;/* quem ja esta fugindo nao precisa de mais */return v}
/* e: medo, desde (s do ultimo), desdeG (s do ultimo grande), jogo (s nesta sessao), hoje, nivel. r: sorteio de 0 a 1 */
function decideSusto(e,r){if(!e.nivel||e.jogo<SUSTO.ini||e.desde<SUSTO.leve||e.medo<SUSTO.corte)return null;if(r>(e.medo-SUSTO.corte)*.05+.008)return null;const q=r*1e4%1;if(e.nivel>1&&e.medo>.8&&e.desdeG>SUSTO.grande&&e.hoje<SUSTO.porDia&&q<.45)return'rosto';return q<.35?'vulto':q<.6?'passos':q<.8?'silencio':'sussurro'}
if(typeof module!='undefined')module.exports={SUSTO,medoTaxa,decideSusto};
if(typeof document!='undefined'&&typeof furtivoTick=='function'){
if(PF.susto==null)PF.susto=typeof matchMedia=='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?1:2;
var SUS={medo:0,ult:-999,ultG:-999,t0:null,cala:0,tk:0,v:null,pas:null,dia:-1,n:0};
const CARAS=['carpideira','murmurador','costela','cego','semvoz','wendigo','noiva'].filter(k=>FRM[k]);
const podeSus=()=>running&&!D&&!R.on&&!UI.open&&!UI.typing&&!Cut.on&&!EVT&&!P.sit&&!P.safe&&fd<.2&&!P.act;
/* a cara: a cabeca do monstro vem de longe e enche a tela por meio segundo. Sem piscar */
const cvS=document.createElement('canvas');cvS.id='susto';cvS.hidden=true;document.body.append(cvS);
// rostos de frente, tres quadros cada: boca fechando, abrindo, escancarada
const ROSTO={},QUEM={dread:'dread',carpideira:'carpideira',noiva:'carpideira',lira:'carpideira',fada:'carpideira',murmurador:'murmurador',semvoz:'murmurador',bocaral:'murmurador',rastejante:'murmurador',imitador:'murmurador',wendigo:'cervo',oco:'cervo',lebre:'cervo',lebrumbo:'cervo',cego:'cego',morcego:'cego',costela:'caveira',pausa:'caveira',devorador:'caveira',arauto:'caveira'},NR=['carpideira','murmurador','cervo','cego','caveira'];
const caraDe=k=>QUEM[k]||NR[strSeed(k)%NR.length],pedeR=k=>ROSTO[k]||(ROSTO[k]=Object.assign(new Image(),{src:'assets/caras/'+k+'.webp?'+VERS}));
function rosto(k,o={}){/* no mundo em 3D quem assusta na hora do bote e a camera: sem rosto colado na tela */if(D&&M3.on){SUS.ult=SUS.ultG=tick;SUS.n++;SUS.medo=.1;grito(BST[k]?k:'carpideira');shake=12;return true}if(PF.susto<2||!cvS.hidden)return false;const im=pedeR(caraDe(k));if(!im.complete||!im.naturalWidth)return false;const w=cvS.width=innerWidth,h=cvS.height=innerHeight,x=cvS.getContext('2d'),t0=performance.now(),d=o.d||680,W0=im.naturalWidth/3,H0=im.naturalHeight;cvS.hidden=false;SUS.ult=SUS.ultG=tick;SUS.n++;SUS.medo=.1;grito(BST[k]?k:'carpideira');shake=12;
 const q=()=>{const u=(performance.now()-t0)/d;if(u>=1){cvS.hidden=true;x.clearRect(0,0,w,h);return}requestAnimationFrame(q);x.clearRect(0,0,w,h);const a=u<.78?1:1-(u-.78)/.22,e=1-Math.pow(1-Math.min(1,u*4),3),z=h/H0*lerp(.7,1.75,e)*(1+u*.14),tr=PF.tremor?(1-u)*h*.016:0,i=u<.08?0:u<.2?1:2;x.globalAlpha=a*.95;x.fillStyle='#050208';x.fillRect(0,0,w,h);x.globalAlpha=a;x.imageSmoothingQuality='high';x.save();x.translate(w/2+rnd(-tr,tr),h*.52+rnd(-tr,tr));x.rotate(Math.sin(u*40)*.02*(PF.tremor?1:0));x.scale(z,z);x.drawImage(im,i*W0,0,W0,H0,-W0/2,-H0*.52,W0,H0);x.restore();
  const g=x.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,Math.max(w,h)*.62);g.addColorStop(0,'rgba(5,2,8,0)');g.addColorStop(1,'rgba(5,2,8,.92)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=1};q();return true}
// golpe de som: pancada grave, cordas em cacho subindo e a garganta do proprio bicho
function grito(k){const t=Au.t;if(!Au.ctx)return;grunhe({k,x:P.x,y:P.y},'grito',{perto:1,v:1.25});Est.taiko(t,1,Au.sfx,120);Au.osc('sine',62,t,1.1,.8,Au.sfx,26);for(const m of[74,75,77,78,80])Est.massa([m],t,.5,.06,Au.sfx,{at:.012,so:.5,ab:[1800,6000,2400],n:1});Au.nz(t,.5,.34,'bandpass',2600,Au.sfx,.7)}
const paraS=(x,y,f)=>{const p=Au.ctx.createGain(),e=espaco(P.x+(x-P.x)*1.4,P.y+(y-P.y)*1.4,Au.sfx);p.connect(e);f(p);setTimeout(()=>e.disconnect(),4000)};
function susLeve(k){SUS.ult=tick;SUS.medo*=.55;const t=Au.t;if(k=='vulto'){// alguem parado na beirada da luz, olhando
  const a0=Math.atan2(P.vy||rnd(-1,1),P.vx||rnd(-1,1));for(let i=0;i<14;i++){const a=a0+rnd(-1.1,1.1),r=rnd(88,120),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r*.75;if(!W.solid(x>>4,y>>4)){SUS.v={x,y,k:pick(CARAS),t:0,som:0};pede([SUS.v.k]);return true}}return false}
 if(k=='passos'){SUS.pas={t:9,n:.4,q:0};return true}
 if(k=='silencio'){SUS.cala=t+5.5;SUS.fim=pick(['nada','vulto','sussurro','nada']);SUS.fimT=tick+5.2;for(let i=0;i<5;i++){Au.osc('sine',58,t+1.2+i*.85,.14,.3+i*.05,Au.sfx,38);Au.osc('sine',50,t+1.37+i*.85,.16,.22+i*.04,Au.sfx,34)}return true}
 // sussurro: sopro com formante de voz, colado num ouvido
 const s=Math.random()<.5?-1:1;paraS(P.x+s*90,P.y,p=>{let z=t+.05;for(let i=0;i<7;i++){const d=rnd(.07,.2);Au.nz(z,d,.26,'bandpass',pick([700,1100,1900,2600]),p,4);Au.nz(z,d*.5,.1,'highpass',5200,p);z+=d+rnd(.01,.08)}});P.d.san=Math.max(8,P.d.san-3);return true}
function sustoTick(dt){if(SUS.t0==null)SUS.t0=tick;if(!SUS.ped&&PF.susto>1&&tick-SUS.t0>12){SUS.ped=1;NR.forEach((k,i)=>setTimeout(()=>pedeR(k),i*900))}const d=P.d,n=night(),dun=inDun(P.y>>4),lz=naLuz();if(SUS.dia!=WM.data.day){SUS.dia=WM.data.day;SUS.n=0}
 const cac=mobs.some(m=>m.viu&&!m.dead);SUS.medo=clamp(SUS.medo+medoTaxa({escuro:(n>.45||dun)&&!lit(P.x,P.y),cripta:dun,lucidez:d.san,sozinho:!Net.list().some(p=>Math.hypot(p.x-P.x,p.y-P.y)<260),cacado:cac,seguro:P.safe||!!P.sit||naCid(P.x>>4,P.y>>4,3)||n<.2&&!dun})*dt,0,1);
 if(SUS.fimT&&tick>SUS.fimT){const f=SUS.fim;SUS.fimT=0;if(f!='nada'&&podeSus()&&!cac)susLeve(f)}
 if((SUS.tk-=dt)<0){SUS.tk=2;if(podeSus()&&!cac&&!P.hid){const k=decideSusto({medo:SUS.medo,desde:tick-SUS.ult,desdeG:tick-SUS.ultG,jogo:tick-SUS.t0,hoje:SUS.n,nivel:PF.susto},Math.random());if(k=='rosto'){// silencio antes, sempre: quem presta atencao sente que vem
   const b=pick(CARAS);pedeR(caraDe(b));SUS.ult=tick;SUS.cala=Au.t+3;SUS.ro={k:b,t:rnd(1.6,2.6)}}else if(k)susLeve(k)}}
 if(SUS.ro&&(SUS.ro.t-=dt)<0){const b=SUS.ro.k;SUS.ro=null;if(podeSus()&&rosto(b)){d.san=Math.max(8,d.san-8);barulho(P.x,P.y,90,{});apagaS()}}
 // o vulto some quando voce chega perto, ou quando pisca
 const v=SUS.v;if(v){v.t+=dt;const q=Math.hypot(v.x-P.x,v.y-P.y);if(!v.som&&v.t>.5){v.som=1;grunhe({k:v.k,x:v.x,y:v.y},'sopro',{v:1.2})}if(q<62||v.t>4.2||D){if(!D)Au.nz(Au.t,.5,.2,'bandpass',600,Au.sfx,1.4);for(let i=0;i<12;i++)parts.push({x:v.x+rnd(-7,7),y:v.y-rnd(4,34),vx:rnd(-8,8),vy:rnd(-16,-4),c:'#0c0716',l:rnd(.4,.9),g:0});SUS.v=null}}
 // passos que andam junto e param um pouco depois
 const s=SUS.pas;if(s){s.t-=dt;if(s.t<0||D||cac)SUS.pas=null;else if((s.n-=dt)<0){if(P.mv||s.q>0){if(P.mv)s.q=2;else s.q--;s.n=P.mv?.36:.5;const a=Math.atan2(-(P.vy||1),-(P.vx||0));paraS(P.x+Math.cos(a)*70,P.y+Math.sin(a)*70,p=>{Au.nz(Au.t,.07,.26,'lowpass',900,p);Au.osc('sine',84,Au.t,.09,.16,p,46)})}else s.n=.12}}}
function apagaS(){if(P.toc&&!temR(P.d,'lanterna')&&Math.random()<.5)apaga('A tocha se apagou sozinha')}
{const fT=furtivoTick;furtivoTick=function(dt,b){fT(dt,b);sustoTick(dt)};
 // quem alcanca voce sem ser notado aparece de cara; esconderijo descoberto tambem
 const sD=startDuel;startDuel=function(m,o={}){const n=o.pego&&m&&!m.esc&&!m.boss&&!m.reg&&FRM[m.k]&&tick-SUS.ultG>75&&SUS.n<SUSTO.porDia+2;const r=sD(m,o);if(D&&n)rosto(m.k,{d:560});return r};
 const eE=evEnt;evEnt=function(ent,x,t){eE(ent,x,t);const v=SUS.v;if(v&&!D){const a=Math.min(1,v.t*2)*.9;ent(v.x,v.y,()=>mob(x,v.k,v.x,v.y+4,t*.25,{al:a,tint:['#080410',.86],r:P.x>v.x}),{r:9})}};
 const pc=UI.p_cfg;UI.p_cfg=function(e){pc.call(UI,e);const s=e.querySelector('.cfg section:last-child h4');if(!s)return;const b=document.createElement('div');b.innerHTML='<h4>Sustos</h4><div class="row">'+['Desligados','Leves','Completos'].map((n,i)=>`<button class="sm ${PF.susto==i?'on':''}" data-a="sus|${i}">${n}</button>`).join('')+'</div><small class="dim">'+['Nada pula na tela.','Vultos, passos e sussurros, sem rostos.','Às vezes um rosto enche a tela, com som forte.'][PF.susto]+'</small>';s.before(b)}}
window.Susto={rosto,pedeR,NR,susLeve,grito,CARAS};
Object.assign(UI.act,{sus:k=>{PF.susto=clamp(+k|0,0,2);prefs();UI.re2()}});
}
