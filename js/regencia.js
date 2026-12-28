'use strict';
/* ================= REGENCIA: a luta com um chefe e uma cancao inteira (js/cancoes.js), tocada por uma orquestra que acende em camadas =================
   L0 bordao, melodia e um tambor | L1 baixo e percussao | L2 desenho repetido | L3 coro e cordas | L4 segunda voz e metais.
   Tocar bem acende uma camada, errar apaga. O instrumento de quem joga fica sempre na frente. */
const Orq2={b:null,off:0,ped:0,
 async carrega(){if(this.ped||!Au.ctx||PF.nit=='leve')return;this.ped=1;try{const a=await(await fetch('musicas/orquestra.mp3?'+VERS)).arrayBuffer(),b=await new Promise((s,n)=>Au.ctx.decodeAudioData(a,s,n)),d=b.getChannelData(0),f=b.sampleRate;let m=0,i0=.2*f|0;for(let i=.1*f|0;i<.45*f;i++){const v=Math.abs(d[i]);if(v>m){m=v;i0=i}}this.off=i0/f-.2;this.b=b}catch(e){this.ped=0}},
 // sem os arquivos, cada instrumento tem um parente no sintetizador
 par:{cello:'grave',cordas:'voz',coro:'voz',trompa:'sopro',orgao:'voz',gaita:'sopro',oboe:'sopro',harpa:'corda',sinos:'sino',celesta:'vidro',clarinete:'sopro',nylon:'corda',bandolim:'corda',rabeca:'sopro',acordeao:'sopro',flauta:'sopro',contra:'grave',dulcimer:'sino',oohs:'voz'},
 toca(k,m,t,d,v,out,o={}){const L=this.b&&AMO2[k];if(!L){if(AMO[k]&&Turma.b)return Turma.toca(k,m,t,d,v,out,o);return Au.voz(this.par[k]||'sopro',m,t,Math.min(d,3),v*.9,out)}
  const a=Turma.b,f=Turma.off,z=AMO[k];Turma.b=this.b;Turma.off=this.off;AMO[k]=L;const r=Turma.toca(k,m,t,d,v,out,o);Turma.b=a;Turma.off=f;if(z)AMO[k]=z;else delete AMO[k];return r},
 bate(k,m,t,v,out,o={}){const L=this.b&&AMO2[k];if(L){const q=L.find(z=>z[0]==m)||L[0];return this.toca(k,q[0],t,q[2],v,out,{rev:.25,rel:.08,...o})}if(AMO[k]&&Turma.b)return Turma.bate(k,m,t,v,out,o);Au.drum({orq:'sn',bateria2:'cy',vassoura:'hh',bateria:'hh'}[k]||'bd',t,v,out)}};
// pecas da percussao: [instrumento, nota, volume, lado]
const PERC={k:['taiko2',41,.8,0],K:['taiko2',45,.6,.2],t:['timpano',38,.75,-.2],T:['timpano',45,.6,-.2],c:['orq',38,.4,.15],p:['orq',57,.42,.3],y:['bateria2',49,.4,-.3],b:['bumbo',43,.62,0],B:['bumbo',45,.4,.1],h:['bumbo',47,.34,.2],n:['bateria',54,.3,.35],a:['bateria',39,.34,-.3],v:['vassoura',42,.3,.3]};
/* banda de cada chefe. ped: bordao; can: quem canta no verso; ref: quem canta no refrao; con: segunda voz; ost: desenho [instrumento, grau do acorde por colcheia, oitava, volume, duracao];
   bai: baixo [passo, dura, grau]; pad: cama; per: percussao do verso e do refrao; que: quem fica sozinho na quebra */
const NAIPE={
 b0:{ped:['orgao',.2],can:['oboe',.2],ref:['coro',.2],con:['trompa',.17],ost:['harpa',[0,2,1,2,3,2,1,2],1,.13,4],bai:[[0,9,0],[10,5,2]],pad:'cordas',v:[[0,'t'],[8,'K'],[12,'h']],r:[[0,'k'],[0,'t'],[6,'K'],[8,'k'],[8,'c'],[14,'c']],que:'sinos',sino:[0,8]},
 b1:{ped:['coro',.17],can:['clarinete',.22],ref:['coro',.22],con:['orgao',.13],ost:['cello',[0,0,1,0,0,0,2,0],0,.15,1.6],bai:[[0,4,0],[6,2,0],[8,6,2]],pad:'orgao',v:[[0,'b'],[3,'h'],[6,'B'],[8,'b'],[12,'h']],r:[[0,'k'],[3,'K'],[6,'K'],[8,'k'],[11,'c'],[12,'c'],[14,'c']],que:'coro'},
 b2:{ped:['orgao',.24],can:['cello',.24],ref:['orgao',.22],con:['trompa',.18],ost:['harpa',[0,-1,2,-1,3,-1,2,-1],0,.15,5],bai:[[0,14,0]],pad:'cordas',v:[[0,'t'],[10,'T']],r:[[0,'k'],[0,'p'],[8,'t'],[12,'K'],[14,'K']],que:'orgao',ossos:1},
 b3:{ped:['cello',.16],can:['bandolim',.2],ref:['rabeca',.22],con:['flauta',.15],ost:['nylon',[0,2,3,2,1,2,3,2],0,.2,3],bai:[[0,7,0],[8,3,2],[12,3,0]],pad:'coro',v:[[0,'b'],[8,'h'],[12,'h'],[12,'n']],r:[[0,'k'],[4,'n'],[8,'B'],[8,'c'],[12,'B'],[12,'n'],[14,'n']],que:'celesta'},
 b4:{ped:['gaita',.1],can:['trompa',.22],ref:['coro',.21],con:['sinos',.12],ost:['harpa',[0,1,2,3,3,2,1,0],1,.14,4],bai:[[0,3.5,0],[4,3.5,2],[8,3.5,0],[12,3.5,2]],pad:'orgao',v:[[0,'t'],[8,'c'],[12,'n']],r:[[0,'k'],[0,'t'],[4,'c'],[8,'k'],[8,'T'],[12,'c'],[14,'c']],que:'harpa'},
 b5:{ped:['contra',.42],can:['charamela',.2],ref:['trompa',.24],con:['cordas',.15],ost:['cello',[0,0,0,2,0,0,0,1],0,.17,1.4],bai:[[0,3,0],[4,1.6,0],[6,1.6,0],[8,3,0],[12,3,2]],pad:'cordas',v:[[0,'k'],[4,'c'],[6,'c'],[8,'k'],[12,'c'],[14,'c']],r:[[0,'k'],[2,'c'],[4,'c'],[6,'k'],[8,'k'],[10,'c'],[11,'c'],[12,'c'],[14,'K']],que:'cello'},
 lanternjaw:{ped:['gaita',.09],can:['acordeao',.2],ref:['coro',.21],con:['rabeca',.17],ost:['nylon',[0,-1,2,3,0,-1,2,1],0,.2,3],bai:[[0,6,0],[8,6,2]],pad:'acordeao',v:[[0,'b'],[6,'h'],[8,'b'],[14,'h']],r:[[0,'k'],[0,'a'],[6,'K'],[8,'k'],[8,'a'],[14,'K']],que:'cello',mar:1},
 shellwidow:{ped:['rabeca',.1],can:['oohs',.2],ref:['coro',.22],con:['cello',.2],ost:['harpa',[0,-1,2,-1,3,-1,-1,2],1,.15,5],bai:[[0,12,0]],pad:'cordas',v:[[0,'t'],[12,'h']],r:[[0,'k'],[8,'t'],[8,'v'],[12,'K'],[4,'v'],[14,'v']],que:'oohs',eco:1},
 hoarfin:{ped:['cordas',.12],can:['celesta',.26],ref:['cordas',.2],con:['trompa',.18],ost:['celesta',[0,2,3,2,1,2,3,2],1,.14,2],bai:[[0,3,0],[6,2,0],[8,3,2],[14,2,0]],pad:'coro',v:[[0,'b'],[4,'v'],[6,'v'],[8,'B'],[12,'v']],r:[[0,'k'],[2,'v'],[4,'c'],[6,'k'],[8,'k'],[10,'v'],[12,'c'],[14,'v']],que:'celesta',gelo:1},
 reg:{ped:['cello',.18],can:['cello',.23],ref:['trompa',.24],con:['coro',.16],ost:['cordas',[0,-1,2,-1,-1,-1,1,2],0,.11,1.5],bai:[[0,6,0],[12,3,2]],pad:'coro',v:[[0,'t'],[4,'h'],[12,'c']],r:[[0,'k'],[0,'t'],[4,'c'],[6,'K'],[12,'c'],[14,'c']],que:'cello'},
 insone:{ped:['coro',.13],can:['celesta',.24],ref:['orgao',.2],con:['coro',.19],ost:['cello',[0,1,0,2,0,1,0,3],0,.16,1.4],bai:[[0,3,0],[4,3,0],[8,3,0],[12,3,1]],pad:'cordas',v:[[0,'b'],[8,'h'],[12,'v']],r:[[0,'k'],[3,'K'],[4,'c'],[8,'k'],[11,'K'],[12,'c'],[14,'c']],que:'celesta'},
 wendigo:{ped:['cello',.18],can:['charamela',.18],ref:['charamela',.22],con:['cordas',.16],ost:['cello',[0,0,-1,0,0,-1,0,1],0,.18,1.3],bai:[[0,2.5,0],[3,2.5,0],[8,2.5,0],[12,2.5,1]],pad:'coro',v:[[0,'k'],[3,'K'],[8,'k'],[11,'K']],r:[[0,'k'],[3,'K'],[4,'c'],[6,'k'],[8,'k'],[11,'K'],[12,'c'],[14,'K']],que:'cello'},
 cego:{ped:['cordas',.09],can:['clarinete',.22],ref:['cello',.24],con:['cordas',.15],ost:['nylon',[0,0,-1,-1,2,-1,1,-1],0,.2,1.6],bai:[[0,1.5,0],[2,1.5,0],[8,4,2]],pad:'coro',v:[[0,'a'],[2,'a'],[8,'b'],[12,'h']],r:[[0,'k'],[2,'k'],[8,'t'],[10,'a'],[12,'c'],[14,'a']],que:'clarinete',ossos:1},
 velador:{ped:['coro',.15],can:['celesta',.24],ref:['oohs',.22],con:['cordas',.14],ost:['celesta',[3,-1,2,-1,1,-1,2,-1],1,.13,3],bai:[[0,10,0],[12,3,1]],pad:'coro',v:[[0,'t'],[14,'v']],r:[[0,'k'],[6,'K'],[8,'t'],[12,'v'],[14,'v']],que:'celesta'}};
const canc=()=>D&&cancaoDe(D.m),parteC=()=>{const S=canc(),b=R.now();return parteS(S,b?b.i+D.i0:D.bar||0)};
AMO2.charamela=AMO2.oboe;
for(const k in CHS){const S=CHS[k];for(const p in S.canc){const C=S.canc[p];if(!C.m)continue;for(const v of['','2'])MELC['ch_'+k+'_'+p+v]={n:S.peca,bpm:S.bpm,r:S.r+(C.tom||0),m:C.esc||S.m,mel:v?C.m.map(vozB2):C.m,ch:C.ch,v:'sopro'}}
 MELC[k]={...MELC['ch_'+k+'_verso'],get bpm(){const p=D&&cancaoDe(D.m)==S?parteS(S,(R.bi||0)+(D.i0||0)).k:'';return S.bpm*({queb:.95,ref:1.03,fim:1.06}[p]||1)}}}
{const CT2={},cartaC=(S,p,inst,lv,v)=>{const id='ch_'+S.k+'_'+p+v,q=id+inst+Math.round(lv*2);if(CT2[q])return CT2[q];return CT2[q]=inst=='d'?songBars(id).map((b,i)=>batidaC(S,p,b,lv)):chart(id,inst,lv)};
 const lvC=p=>Math.max(0,D.lv0+({intro:-1.5,pre:.5,ref:.7,queb:-1,cita:1,fim:1.2}[p]||0)),vz=p=>['ref','volta','fim'].includes(p)&&allies().some(a=>a.inst!='d')?minhaVoz():'';
 const cA=compasso,fA=fundo,bA=comeca,tA=termina,feA=fere,mA=marcaFase,tlA=tela;
 marcaFase=f=>{if(!canc())mA(f)};
 tela=function(){tlA();const S=canc(),e=$('#dls');if(S&&e){const c=chefeDe(foes()[0]);e.textContent='♪ '+S.peca+(c?' · '+c.n:'')+(foes()[0].ab>0?' · guarda quebrada':'')+(D.par>0?' · paralisado':'')}};
 compasso=function(i0){const S=canc();if(!S)return cA(i0);const i=i0+D.i0,t=foes()[0],pt=parteS(S,i),C=cartaC(S,pt.k,P.d.inst,lvC(pt.k),vz(pt.k)),n=C[pt.i%C.length],q=pt.tp;
  if(q=='P')return{notes:[],meta:{tp:'P',pt,gh:n},label:'OUÇA',col:S.cor[0]};
  if(q=='S'){const e=especial(t,{i,lv:D.lv0,frase:z=>{const p=parteS(S,Math.max(0,z)),c=cartaC(S,p.k,P.d.inst,lvC(p.k),'');return c[p.i%c.length]}});if(e)return{notes:e.notas.map(z=>({...z,0:z[0],1:z[1],2:z[2],red:1})),meta:{tp:'S',pt,oc:e.oculta,vi:e.vi},label:e.regra.lab,col:e.regra.col||S.cor[0]}}
  if(q=='D'||q=='F')return{notes:n.map(z=>({...z,0:z[0],1:z[1],2:z[2],red:1})),meta:{tp:q,pt},label:NTP[q][0],col:NTP[q][1]};
  return{notes:n,meta:{tp:'A',pt},label:pt.k=='ref'?'REFRÃO':pt.k=='fim'?'REFRÃO FINAL':pt.k=='volta'||pt.k=='verso'&&S.forma[1].pad[0]=='P'?'RESPONDA':'ATAQUE',col:pt.k=='ref'||pt.k=='fim'?'#ffe45c':'#ffcf6b'}};
 comeca=function(b){const S=canc();if(!S)return bA(b);const pt=b.meta.pt;D.bar=b.i+D.i0;if(!pt.i&&!(pt.volta&&pt.volta==D.volta)){D.volta=pt.volta;UI.grade(pt.volta?'MAIS UMA VEZ':pt.nome.toUpperCase(),S.cor[0],'')}
  if(!D.tr&&(pt.k=='queb'||pt.n>S.forma.findIndex(f=>f.k=='queb')))vira3(S,pt.k=='queb');D.cam=Math.max(D.cam||0,pt.k=='ref'?1:pt.k=='fim'?2:0);
  if(b.meta.tp=='P'){b.d0=0;b.gh=R.gh||0;D.canta=tick+16*b.st;return tela()}bA(b)};
 termina=function(b){const S=canc();if(!S)return tA(b);if(!D||D.fim)return;if(b.meta.tp=='P'){R.notes=R.notes.filter(n=>n.bar.i>b.i-3);R.bars=R.bars.filter(q=>q.i>b.i-3);return}const a=b.n?b.q/b.n:null,pt=b.meta.pt,c0=D.cam||0;tA(b);if(!D||D.fim||a==null)return;D.cam=camadaD(c0,a,pt.k=='ref'?1:pt.k=='fim'?2:0)};
 // o chefe so cai no refrao final: cada parte tem um piso de vida, e a cancao chega inteira ate la
 fere=function(id,v,cr,tp){const S=canc();if(!S||!D||D.fim)return feA(id,v,cr,tp);const u=foes().find(q=>q.id==id),p=parteC();if(!u||u.hp<=0)return;const f=D.fase;v=Math.min(v*p.f,u.hp-p.chao*u.max);if(v<=0){if(!D.seg&&!D.cli){D.seg=1;UI.toast('Ele só cai no refrão final. Leve a música até lá.',S.cor[0])}return}D.fase=2;const r=feA(id,v,cr,tp);if(D)D.fase=f;return r};
 fundo=function(b){const S=canc();if(!S)return fA(b);regeC(b,S);return true};
 const sA=startDuel;startDuel=function(m,o={}){if(cancaoDe(m)){Orq2.carrega();if(!o.ms)o={...o,ms:[m]}}return sA(m,o)};
 const fc=fecha;fecha=function(){if(D&&D.sai2){const g=D.sai2;setTimeout(()=>g.disconnect(),2600)}return fc()}}
function vira3(S,som){D.tr=tick;D.fase=1;if(!som)return;shake=12;const q=foes()[0];if(q)grunhe(q,'grito',{perto:1,v:1.2});if(D.m.k=='insone'){UI.big('ELE ABRIU OS OLHOS');UI.toast(INSF[1],'#ff9ae0')}const[x,y]=posU('m0');for(let i=0;i<54;i++)parts.push({x:x+rnd(-36,36),y:y-rnd(0,80),vx:rnd(-50,50),vy:rnd(-90,10),c:pick(S.cor),l:rnd(.5,1.7),g:50,z:2})}
/* ---------- o maestro ---------- */
function regeC(b,S){const{pt,tp}=b.meta,k=pt.k,id='ch_'+S.k+'_'+k,N=NAIPE[S.k],M=MELO(id),i=pt.i%M.mel.length,t=b.t,s=b.st,B=4*s,g=P.d.inst!='d',c=Au.ctx,O=Orq2;
 if(!D.sai2){const o=D.sai2=c.createGain();o.gain.value=NVC[S.k]||1;o.connect(Au.mus)}const o=D.sai2,ref=k=='ref'||k=='fim',L=Math.max(D.cam||0,k=='fim'?3:ref?2:0),mel=songBars(id)[i],tri=triad(id,i),up=(m,a=55,z=78)=>{while(m<a)m+=12;while(m>z)m-=12;return m},A3=tri.map(m=>up(m)).sort((a,z)=>a-z),rz=up(tri[0],36,47),qt=rz+(tri[2]-tri[0]),gr=z=>z<0?null:z<3?tri[z]:tri[z-3]+12,mic=mudaG(P.d.inst),fraco=tp=='S'?.45:1,cresce=k=='pre'?(pt.i+1)/4:1,seg=16*s;
 const per=(L0,v=1)=>{for(const[z,q]of L0){const p=PERC[q];O.bate(p[0],p[1],t+z*s,p[2]*v*(g?1:.6),o,{pan:p[3]})}},canta=(I,v=1,oc=0,x={})=>{for(const[st,m,d]of mel)O.toca(I[0],up(m+oc,50,84),t+st*s,d*s*.96,I[1]*v,o,{at:['coro','cordas','oohs','orgao','cello','trompa','rabeca','gaita'].includes(I[0])?.05:.006,rel:.16,pan:.06,...x})},
 bordao=v=>{const T=up(M.r-24,36,50);O.toca(N.ped[0],T<48&&['gaita','rabeca','oohs'].includes(N.ped[0])?T+12:T,t,seg*1.02,N.ped[1]*v,o,{at:.2,rel:.3,pan:-.12});if(N.ped[0]!='contra')O.toca(N.ped[0],T+7+(T<48&&['gaita','rabeca','oohs'].includes(N.ped[0])?12:0),t,seg*1.02,N.ped[1]*v*.7,o,{at:.25,rel:.3,pan:.12})},
 baixo=v=>{for(const[z,d,q]of N.bai){const m=q?(q==1?rz+(tri[1]-tri[0]):qt):rz;O.toca('contra',m<40?m:m-12<28?m:m-12,t+z*s,d*s,.42*v,o,{rev:.1});if(L>=2)O.toca('cello',m,t+z*s,d*s*.9,.12*v,o,{at:.03,pan:-.2})}},
 desenho=v=>{const[I,p,oc,w,d]=N.ost;p.forEach((q,z)=>{const m=gr(q);if(m!=null)O.toca(I,up(m+12*oc,oc?60:43,oc?88:67),t+z*2*s,d*s,w*v*(z%4?.8:1),o,{pan:.28,rel:.1})})},
 cama=v=>{for(const m of A3)O.toca(N.pad,m,t,seg*1.02,.085*v,o,{at:.16,rel:.3,pan:-.2})};
 if(!g)for(let q=0;q<4;q++)Au.click(t+q*B,false);
 if(N.sino&&k!='intro')for(const z of N.sino)O.toca('sinos',up(tri[0],50,62),t+z*s,B*2,(tp=='S'?.34:.17),o,{rev:.6});
 if(N.gelo&&hash2(i,pt.n,5)<.5)for(let q=0;q<4;q++)Au.nz(t+(8+q*1.3)*s,.03,.05,'bandpass',2600+q*700,o,8);
 if(N.mar){const w=Au.nz(t,seg*.9,.035,'bandpass',520+180*(i%2),o,.6);w.connect(Au.rev)}
 if(N.ossos)for(const z of i%2?[6,14]:[6,11,14])Au.voz('osso',78+z%5,t+z*s,.1,.09,o);
 if(tp=='P'){// ele canta. A banda abre espaco e a frase dele fica nitida, no meio
  bordao(.7);per(N.v.slice(0,2),.5);const oc=S.r<60?0:-12;for(const[st,m,d]of mel){O.toca(N.que,up(m,N.que=='cello'?43:57,N.que=='cello'?64:84),t+st*s,d*s*.98,.32,o,{at:.02,rel:.2});Au.voz('voz',up(m+oc-12,40,62),t+st*s,d*s*.95,.2,o)}if(L>=2)cama(.5);return}
 if(k=='intro'){// o motivo sozinho, e a sala vai enchendo
  bordao(.6+.13*pt.i);canta([N.que,.26],1);if(pt.i>0)per([[0,N.v[0][1]]],.8);if(pt.i>1){per(N.v,.6);cama(.45)}if(pt.i==3){for(let q=0;q<4;q++)O.bate('taiko2',45,t+(12+q)*s,.3+q*.1,o);Est.sobeP(t+4*s,11.8*s,.12,o)}return}
 if(k=='queb'){// quase nada: o bordao, um coracao e a regra
  bordao(tp=='S'?.6:.9);for(const z of[0,8])Au.osc('sine',56,t+z*s,.26,.55,o,32);if(tp!='S')canta([N.que,.28]);if(pt.i==3){Est.sobeP(t+2*s,13.8*s,.2,o);for(let q=0;q<8;q++)O.bate('taiko2',q%2?45:41,t+(8+q)*s,.2+q*.07,o)}return}
 bordao((ref?.55:.9)*fraco);
 if(k=='pre'){const n=pt.i>1?16:8;for(let q=0;q<n;q++)O.bate('orq',38,t+q*16/n*s,(.08+.26*cresce*q/n)*(q%2?.8:1),o);for(const z of[0,8])O.bate('taiko2',41,t+z*s,.5+.3*cresce,o);if(pt.i==3)Est.sobeP(t+4*s,11.8*s,.2,o)}
 else per(ref?N.r:N.v,(ref?1:L>=1?.95:.7)*fraco);
 if(ref&&pt.i%4==0)O.bate('orq',57,t,.45,o);if((ref||pt.fim)&&pt.i%4==3&&tp!='S')for(let q=0;q<4;q++)O.bate(q<2?'orq':'taiko2',q<2?38:45,t+(12+q)*s,.3+q*.1,o);
 if(L>=1||k=='pre')baixo((ref?1.05:.9)*fraco);if(L>=2||k=='pre')desenho((ref?1:.85)*(k=='pre'?.5+.6*cresce:1)*fraco);if(L>=3||k=='pre'&&pt.i>1)cama((ref?1.15:.8)*fraco);
 if(tp=='S'){canta(N.can,.3*mic);return}
 // quem canta: a guia baixa quando o microfone esta aberto, para nao tocar por voce
 const gv=(g?.62:1)*mic;if(ref){canta(N.ref,gv);if(L>=3)canta(N.can,gv*.55,12,{pan:-.25})}else canta(N.can,gv);
 if((L>=4||k=='volta'||k=='cita')&&tp!='F'){const M2=MODE[M.m];for(const[st,,d,z]of mel)if(d>=4&&z!=null){const y=z-2;O.toca(N.con[0],up(M.r+M2[(y%7+7)%7]+12*Math.floor(y/7),48,76),t+st*s,d*s*.95,N.con[1]*.6,o,{at:.05,rel:.2,pan:-.3})}}
 if(L>=4&&ref&&pt.i%2)for(const m of[A3[0]-12,A3[2]-12])O.toca('trompa',up(m,43,64),t+8*s,7*s,.15,o,{at:.03,rel:.2,pan:.25});
 if(tp=='D'||tp=='F'){for(const z of tp=='F'?[0,6,10]:[0,10]){O.toca('trompa',rz+12,t+z*s,2.4*s,.24,o,{at:.01});O.toca('trompa',rz+13,t+z*s,2.4*s,.13,o,{at:.01})}O.bate('taiko2',41,t,.8,o)}}
// nivel de cada banda, medido com o som pronto
const NVC={};
/* ---------- na tela: em que parte estamos e quantas camadas acenderam ---------- */
{const hA=furtHud;furtHud=function(x,w,H,t){hA(x,w,H,t);const S=canc();if(!S||D.fim)return;const pt=parteC(),top=H-Math.min(H*.36,300)-14,Y=top-48,X=w*.06;x.save();x.textAlign='left';x.font='22px "Jersey 15",monospace';x.lineWidth=4;x.strokeStyle='#130b16';let a=X;S.forma.forEach((p,i)=>{const L=p.b*7+4,on=i==pt.n;x.fillStyle='#130b16cc';x.fillRect(a,Y+6,L-3,9);x.fillStyle=i<pt.n?S.cor[1]:on?S.cor[0]:'#3c3040';x.fillRect(a+1.5,Y+7.5,(L-6)*(on?(pt.i+1)/p.b:1),6);if(on){const n=p.n+(pt.volta?' ×'+(pt.volta+1):'');x.strokeText(n,a,Y);x.fillStyle='#fff0d8';x.fillText(n,a,Y)}a+=L});
  const x0=Math.max(a+30,w*.44);x.strokeText('Banda',x0,Y+12);x.fillStyle='#cbb8d0';x.fillText('Banda',x0,Y+12);for(let i=0;i<5;i++){const on=(D.cam||0)>=i;x.fillStyle='#130b16';x.fillRect(x0+56+i*17,Y+6-i*4,13,8+i*4);x.fillStyle=on?S.cor[0]:'#3c3454';x.fillRect(x0+58+i*17,Y+8-i*4,9,4+i*4)}x.restore()}}
/* ---------- depois da luta: o que voce tocou ---------- */
{const eW=endWin,chv=m=>m.boss?'b'+((m.seed||0)%6):m.reg?'reg':m.k;endWin=function(m,...r){eW(m,...r);const S=cancaoDe(m);if(!S||!S.teor||PALCO.solo)return;const d=P.d;d.shv=d.shv||{};const n=d.shv[S.k]=(d.shv[S.k]||0)+1;if(n<2&&S.k!='insone'&&S.k!='reg'){const f=()=>{if(!P||D||Cut.on)return;if(R.on||UI.open)return setTimeout(f,1500);UI.dialog('O que você acabou de tocar',`<p>${S.peca}</p>`+teorS(S),'Fica guardado no Caderno, em Chefes.',[['Entendi',()=>UI.close()]],null)};setTimeout(f,11000)}};
 const pB=UI.p_best;UI.p_best=function(e){pB.call(UI,e);const v=P.d.shv||{};if(!this.lo&&CHS[this.bk]&&CHS[this.bk].teor&&v[this.bk]){const b=e.querySelector('.det');if(b)b.insertAdjacentHTML('beforeend',`<h4>${CHS[this.bk].peca}</h4>`+teorS(CHS[this.bk]))}
  if(this.lo=='3'){const b=e.querySelector('.pb'),L=['b0','b1','b2','b3','b4','b5','reg','insone'].filter(k=>v[k]);if(b&&L.length)b.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:12px"><h3>Canções vencidas</h3>${L.map(k=>`<h4>${CHS[k].peca}</h4>`+teorS(CHS[k])).join('')}</div>`)}}}
/* ---------- a vitoria: o motivo dele volta curado, calmo e claro, no instrumento de quem tocou ---------- */
function curada(S){if(!Au.ctx||!S)return;const t0=Au.t+.3,I=P.d.inst,s=60/70/4,cl={frigio:'dorico',menor:'dorico',dorico:'maior',mixo:'maior'}[S.m],A=MODE[cl],nt=g=>S.r+A[(g%7+7)%7]+12*Math.floor(g/7),o=Au.mus;let t=t0;const w=[...S.marca.split(' '),'0.10'];Trk.vit=t0+9;for(const m of[S.r-12,S.r-5,S.r+A[2]-12])Orq2.toca('cordas',m<48?m+12:m,t0,4.2,.1,o,{at:.6,rel:.8});for(const m of[S.r-12,S.r-5,S.r])Orq2.toca('coro',m<48?m+12:m,t0+4.2,4.2,.09,o,{at:.4,rel:1.2});for(const q of w){const[g,d]=q.split('.');if(g!='-'){const m=nt(+g);if(I=='d')Orq2.toca('sinos',m,t,d*s*1.6,.24,o,{rev:.6});else Orq2.toca(I=='u'?'bandolim':'nylon',m,t,d*s*1.8,.34,o,{rev:.5});if(+d>4)Orq2.toca('harpa',m+12,t+2*s,2,.1,o)}t+=d*s}for(const k of[0,2,4,7])Orq2.toca('harpa',nt(k),t+.1*k,2.2,.13,o,{rev:.6})}
{const vA=vitoria;vitoria=function(g,q,...r){const S=canc(),d=vA(g,q,...r);if(S&&S.k!='insone')setTimeout(()=>{if(!R.on&&!D)curada(S)},Math.max(2600,d*1000-400));return d}}
