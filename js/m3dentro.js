'use strict';
/* ================= POR DENTRO, EM 3D: criptas, casas dos donos e a dimensao de Vesper =================
   As salas, portas, selos, runas, rondas e a caca sao as de sempre (js/world.js, js/covil.js, js/vesper.js). Aqui so muda como se ve. */
M3.dentroInicia=()=>{const K=M3.K,X=K.X,{por,altT,pec,faz,MOLD,M,TT,reg,caixa,co}=K,{cx,cil,cone,bola,tubo:tb}=pec,tubo=K.tubo,{sin,cos,PI,abs,max,min,floor}=Math,HP=3.7;
 const tipo=(x=P.x,y=P.y)=>!inDun(y>>4)?'':naVesp(x,y)?'vesper':covaEm(x,y)||'cripta';
 // cor da pedra, da luz solta no ar e da neblina de cada lugar
 const CL={cripta:['#a8a2b4','#8078b4','#0e0c1a',.052,1.6],orgao:['#7e86a8','#5a86a8','#08101a',.058,1.1],goela:['#c86a72','#b05a66','#1c070c',.066,1.2],cortume:['#b08468','#a87460','#1a0d0a',.052,1.75],espiral:['#9a84c8','#7a5ac0','#120a20',.055,1.2],asas:['#9a8470','#6e5c60','#0b0908',.072,1.0],vesper:['#8a78c0','#8a70d0','#1a1038',.030,1.5]};
 {const g=caixa(1,HP,1,.5,[0,HP/2-.1,0]);reg('muroD',g,K.lam('muro'),1700);const r=caixa(1.02,HP,1.02,.4,[0,HP/2-.1,0]);reg('muroR',r,K.lam('rocha'),1700);const c=caixa(1.02,HP,1.02,.5,[0,HP/2-.1,0]);reg('muroC',c,K.lam('carne'),1700);const t=caixa(1,HP,1,.7,[0,HP/2-.1,0]);reg('muroT',t,K.lam('tabua'),1700);
  // rodape e friso: quebram a parede lisa
  reg('rodape',K.movg(new X.BoxGeometry(1.1,.3,1.1),[0,.1,0]),K.lam('rocha'),1700,0);}
 faz('candel',60,[[cil(.16,.2,.08,7,0,.05,0),'ped','#4a4650'],[tubo([[0,.05,0,.05],[0,1.45,0,.035]],5,1,1),'ped','#5a5460'],...[-1,0,1].flatMap(s=>[[tubo([[0,1.2,0,.03],[s*.2,1.25,0,.03],[s*.27,1.42+(s?0:.1),0,.02]],4,1,1),'ped','#5a5460'],[cil(.035,.04,.16,5,s*.27,1.52+(s?0:.1),0),'pan','#e0d4b0'],[bola(.05,s*.27,1.66+(s?0:.1),0,.7,1.7,.7,6),'luz','#ffc060']])]);
 faz('sarco',40,[[cx(.95,.62,1.0,0,.3,0),'ped','#77717f'],[cx(1.05,.14,1.1,.05,.68,.03,.06),'ped','#8a8494'],[cx(.5,.06,.7,.05,.78,.03,.06),'ped','#6a6472'],[cx(1.06,.1,1.1,0,.04,0),'ped','#5c5864']]);
 faz('braz',40,[[tubo([[-.28,0,.2,.03],[-.1,.7,.05,.03]],4,1,1),'ped','#3c3640'],[tubo([[.28,0,.2,.03],[.1,.7,.05,.03]],4,1,1),'ped','#3c3640'],[tubo([[0,0,-.3,.03],[0,.7,-.08,.03]],4,1,1),'ped','#3c3640'],[cil(.34,.16,.24,9,0,.8,0),'ped','#4a424c'],[cil(.3,.3,.03,9,0,.91,0),'luz','#ff8a30']]);
 faz('pocaD',200,[[cil(.55,.55,.02,11,0,.02,0),'luz','#ffffff']]);
 const o99=MOLD[99],o23=MOLD[23],viz=(i,j)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const o=OBJ[W.o(i+a,j+b)];if(!(o&&o.w))return 1}return 0},cor=(k,h)=>co.clone().set((CL[k]||CL.cripta)[0]).multiplyScalar(.78+.34*h);
 M(99,(x,y,z,g,a,b,c,o,i,j)=>{if(!inDun(j))return o99&&o99(x,y,z,g,a,b,c,o,i,j);if(!viz(i,j))return;const k=tipo(i*16+8,j*16+8);
  if(k=='vesper'){if(a<.62)por('agul',x+(b-.5)*.5,y-.2,z+(c-.5)*.5,.45+b*.75,c*TAU,co.clone().setHSL(.68+.14*a,.45,.14+.2*b));if(c>.55)por('pedra1',x,y,z,.7+b*.5,c*TAU,co.clone().set('#5a4a8a'));return}
  por(k=='goela'?'muroC':k=='cortume'?'muroT':k=='asas'?'muroR':'muroD',x,y,z,1,0,cor(k,a));if(k!='goela')por('rodape',x,y,z,1,0,cor(k,b*.5));if(k=='goela'&&a>.72)por('casulo',x+(b-.5)*.8,y,z+(c-.5)*.8,.7,c*TAU);if(k=='cripta'&&a>.965)por('ossos',x,y,z+.9,.9,c*TAU)});
 M(23,(x,y,z,g,a,b,c,o,i,j)=>{if(!inDun(j))return o23(x,y,z,g,a,b,c,o,i,j);por('candel',x,y,z,1,c*TAU);K.halo(x,y+1.7,z,'#ff9a40',1.5)});
 M(174,(x,y,z)=>por('sarco',x,y,z));M(178,(x,y,z,g,a,b,c)=>por('ossos',x,y,z,1.25,c*TAU));M(177,(x,y,z)=>{por('braz',x,y,z);K.fogo(x,y+.82,z,.7);K.halo(x,y+1.2,z,'#b060ff',2.2)});
 const PC={goela:'#7a8a24',asas:'#8a6a3a',cortume:'#4a1014',orgao:'#1c2a48',espiral:'#3a2a6a'};M(187,(x,y,z,g,a,b,c,o,i,j)=>por('pocaD',x,y,z,.95+b*.25,c*TAU,co.clone().set(PC[covaEm(i*16+8,j*16+8)]||'#1c2436')));
 {const a0=[];for(let i=0;i<1;i++)a0.push(0)}
 // teto baixo: some na luta, para a camera poder subir
 const teto=new X.Mesh((()=>{const g=new X.PlaneGeometry(150,150);g.rotateX(PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*75,u.getY(i)*75);return g})(),new X.MeshLambertMaterial({map:TT.rocha,color:'#8a8494'}));teto.visible=false;teto.position.y=HP-.12;K.cena().add(teto);
 // ela dorme atras do trono
 let VG=null,VR=null;const vg=()=>{if(VG||!window.vesperG)return;VG=new X.Group();VR=window.vesperG(VG,{X,TT},{cordas:0});K.cena().add(VG)};
 M3.pisoD=(x,y)=>{const[a,b]=W.slotAt(x,y);return a==VESP[0]&&b==VESP[1]?(vnoise(x/4,y/4,W.seed+31)-.5)*.5:(hash2(x,y,91)-.5)*.05};
 M3.semMato=(x,y)=>y>=DY0-12&&M3.etapaF==0&&!naVesp(x*16+8,y*16+8);let antes='';
 M3.luzD=(dt,t,L)=>{const k=M3.etapaF||!P?'':tipo(),{LZ,COR,FOG,ceu}=L,ag=LZ.ag;if(k!=antes){antes=k;M3.sujo=Math.max(M3.sujo,1)}const v=k=='vesper';ceu.visible=!k||v;ag.visible=!k;teto.visible=!!k&&!v&&!D;M3.teto=k&&!v?HP-.35:0;
  if(v){vg();const[ox,oy]=W.slotOrigin(...VESP),V=W.dungeon(...VESP);VG.visible=true;VG.scale.x=VG.scale.z=VR.es=1.5;VG.position.set(ox+V.boss[0]+3,-.2,oy+V.boss[1]-13);const s=sopro(Date.now()/1000);VR.vive(t,WM.data.fim=='acorda'?1:s.f=='ouve'?.16:0)}else if(VG)VG.visible=false;
  if(!k)return;const C=CL[k]||CL.cripta,am=ambient(),f=min(1.5,max(.35,(am[0]+am[1]+am[2])/330));COR.set(C[2]);if(k=='goela'&&CV&&CV.hp)COR.offsetHSL(0,0,.05*CV.hp);FOG.color.copy(COR);FOG.density=C[3];teto.position.x=P.x/16;teto.position.z=P.y/16;teto.position.x-=teto.position.x%2;teto.position.z-=teto.position.z%2;teto.material.color.set(C[0]).multiplyScalar(.42);
  LZ.h.color.set(C[1]).lerp(co.set('#ffffff'),.18);LZ.h.groundColor.set(C[1]).multiplyScalar(.45);LZ.h.intensity=C[4]*f*(v||!PF.retro||D?1.35:.7);LZ.s.color.set(C[1]).lerp(co.set('#ffffff'),.4);LZ.s.intensity=.55*f;LZ.s.position.set(P.x/16+6,20,P.y/16+9);
  if(v){const u=ceu.material.uniforms;u.ho.value&&COR.set('#2a1a58');u.me.value.set('#4a2c8a');u.ze.value.set('#0c0628');u.nu.value.set('#1a1040');u.nl.value.set('#c080d0');u.es.value=1;u.au.value=.8;FOG.color.copy(COR)}
  for(const p of LZ.p)if(p.intensity>0){p.intensity*=PF.retro&&!v?1.5:1.35;p.distance*=1.15}};
 M3.dentroOk=1};
