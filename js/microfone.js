'use strict';
/* ================= MICROFONE: violao, ukulele, guitarra e bateria sem cabo =================
   O som do quarto entra limpo (sem o zumbido grave), com volume ajustado sozinho. Sem fone, o jogo sabe o que ele mesmo
   esta tocando e so aceita o que soa mais alto que isso. Nada e gravado nem enviado. */
PF.acu??=0;PF.fone??=1;PF.mg??=6;PF.vaz??=0;PF.ouvir??=0;
const Mic={h:[],ref:null,mon:null,g:null,et:'',
 // o que o jogo toca agora, para nao confundir com o instrumento
 olha(){if(!Au.ctx)return;if(!this.ref){const a=this.ref=Au.ctx.createAnalyser();a.fftSize=2048;this.b=new Float32Array(2048);Au.master.connect(a)}this.ref.getFloatTimeDomainData(this.b);let s=0;for(const v of this.b)s+=v*v;const t=Au.t;this.h.push([t,Math.sqrt(s/2048)]);while(this.h.length&&this.h[0][0]<t-.6)this.h.shift()},
 jogo(t){let m=0;for(const[a,v]of this.h)if(a>=t-.4&&v>m)m=v;return m},
 liga(src){const c=Au.ctx,bat=In.inst=='d';let n=src;const F=(ty,f)=>{const b=c.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=.7;n.connect(b);n=b};
  if(!bat){F('highpass',In.inst=='u'?190:70);F('lowpass',6500)}else F('highpass',35);const g=this.g=c.createGain();g.gain.value=PF.mg;n.connect(g);return g},
 monitor(){if(this.mon){try{this.mon.disconnect()}catch(e){}this.mon=null}if(In.src!='mic'||!PF.acu||!PF.ouvir||!PF.fone||!this.g||!In.stream)return;const m=this.mon=Au.ctx.createGain();m.gain.value=.8;this.g.connect(m);m.connect(Au.ins)},
 vol(){if(Au.ctx)Au.setVol()}};
{const C=In.connect;In.connect=function(node){C.call(this,PF.acu?Mic.liga(node):node)};
 In.corte=function(t){return PF.acu&&!PF.fone&&PF.vaz?Math.max(this.gate,PF.vaz*PF.mg*Mic.jogo(t)*1.35):this.gate};
 const P0=In.poll;In.poll=function(){if(PF.acu&&!PF.fone)Mic.olha();this.rz=PF.acu?1.5:2.1;P0.call(this)};
 const V=Au.setVol;Au.setVol=function(){V.call(this);if(this.ctx&&In.src=='mic'&&PF.acu&&!PF.fone)this.mus.gain.value*=.5};
 const M=In.mic;In.mic=async function(id){await M.call(this,id);Mic.deu=1;PF.ent={id:id||'',acu:PF.acu};prefs();if(PF.acu)this.status='Microfone: '+(this.stream.getAudioTracks()[0].label||'padrão');Mic.monitor();Mic.vol();
  this.stream.getAudioTracks()[0].onended=()=>{if(In.src!='mic')return;In.stopMic();In.src='key';In.status='O microfone foi desligado';UI.toast('O microfone foi desligado. Religue em P.','#ff7a6b')}};
 const S=In.stopMic;In.stopMic=function(){S.call(this);Mic.g=null;if(Mic.mon){try{Mic.mon.disconnect()}catch(e){}Mic.mon=null}};
 // volta ligado na proxima vez, se o navegador ja tem a permissao
 In.religa=async function(){if(!PF.ent||this.src!='key'||!navigator.mediaDevices)return;let ok=Mic.deu;if(!ok)try{ok=(await navigator.permissions.query({name:'microphone'})).state=='granted'}catch(e){}
  if(!ok)return UI.toast('Seu instrumento está desligado. Aperte P para ligar o microfone.','#ffb45a');PF.acu=PF.ent.acu;try{await this.mic(PF.ent.id)}catch(e){try{await this.mic('')}catch(e){return UI.toast('Não achei o microfone. Confira em P.','#ff7a6b')}}UI.toast('Microfone ligado: pode tocar','#8fe3a0')};
 const E=enter;enter=async function(...a){const r=await E(...a);In.religa();return r};
 const K=UI.act.keyb;UI.act.keyb=()=>{K();PF.ent=null;prefs();Mic.vol()};
 const W=UI.act.swi;UI.act.swi=k=>{const s=In.src;W(k);if(s=='mic'&&In.src=='key'&&PF.ent)In.religa().then(()=>UI.open=='inst'&&UI.re())};
 const L=UI.p_les;UI.p_les=function(e){L.call(this,e);if(In.src!='key')return;const b=e.querySelector('.pb')||e,d=document.createElement('div');d.className='box row';d.style.marginBottom='10px';d.innerHTML='<div class="sp"><h3>Você está no teclado</h3><div class="dim">O jogo pode ouvir o seu instrumento pelo microfone.</div></div><button class="pri" data-a="go|mic">Ligar microfone</button>';b.prepend(d)}}
function micCard(i){const on=In.src=='mic'&&PF.acu;return`<div class="box"><h3>Sem cabo: pelo microfone</h3><p class="dim">${i=='d'?'Para bateria acústica.':'Para violão, ukulele ou o som do amplificador.'} Serve o microfone do notebook, da webcam ou do fone.</p><button class="${i=='d'?'':'pri'}" data-a="go|mic">${on?'Ajustar o microfone':'Usar o microfone'}</button></div>`}
/* ---------- preparar: silencio, vazamento, cordas ---------- */
Object.assign(UI,{p_mic(e){const i=P?P.d.inst:In.inst,on=In.src=='mic'&&PF.acu,A=i=='g'||i=='a'?AFIN[PF.afin||0]:null,TS=i=='d'?[]:A?A.s:INS[i].s;
 this.frame(e,'Tocar pelo microfone',`<div class="g2"><div><h3>1. Ligue</h3><label for="mdev">Microfone</label><select id="mdev"><option value="">Padrão do computador</option></select><h3 style="margin-top:12px">Como você ouve o jogo?</h3><div class="row"><button class="${PF.fone?'on':''}" data-a="mFone|1">Com fone</button><button class="${PF.fone?'':'on'}" data-a="mFone|0">Caixa de som</button></div><p class="dim">${PF.fone?'O melhor jeito: o microfone só ouve você.':'Funciona, mas toque mais alto que o jogo. A música abaixa enquanto o microfone está ligado.'}</p><div class="row"><button class="${on?'':'pri'}" data-a="mLiga">${on?'Trocar microfone':'Ligar microfone'}</button>${on?'<button data-a="mDes">Desligar</button>':''}</div>
 <p class="dim" style="margin-top:10px">O som serve só para reconhecer as notas. Nada é gravado nem enviado.</p></div>
 <div><h3>2. Ajuste ao seu ${i=='d'?'som':'instrumento'}</h3><p id="mtx">${on?'Leva uns 15 segundos.':'Ligue o microfone primeiro.'}</p><button class="${on?'pri':''}" data-a="mAju" ${on?'':'disabled'}>Ajustar agora</button><div class="meter" style="margin:10px 0"><i id="mlv"></i></div><p id="mou" style="font-size:30px;min-height:36px"></p><div class="row" id="mco">${TS.map((s,k)=>`<span class="dim" data-mc="${k}">${s}</span>`).join('')}</div>
 <h3 style="margin-top:12px">3. Atraso</h3><p class="dim">Toque junto com 12 cliques. ${PF.fone?'':'Faça esta parte com fone, se puder.'}</p><div class="row"><button data-a="cal" ${on?'':'disabled'}>Calibrar atraso</button><span id="calr" class="amb">${Math.round(In.offs.mic||0)} ms</span></div>
 <p class="row" style="margin-top:12px"><input type="checkbox" id="mouv" ${PF.ouvir?'checked':''} ${PF.fone?'':'disabled'}><label for="mouv" style="margin:0">Ouvir meu instrumento no fone</label></p></div></div>`,'<button data-a="go|inst">Outras formas de ligar</button>');
 In.devices().then(L=>{const s=$('#mdev');if(!s)return;L.forEach((d,k)=>{if(!d.deviceId||d.deviceId=='default'||d.deviceId=='communications')return;const o=document.createElement('option');o.value=d.deviceId;o.textContent=d.label||'Microfone '+(k+1);if(PF.ent&&PF.ent.id==d.deviceId)o.selected=true;s.append(o)})});
 $('#mouv').onchange=v=>{PF.ouvir=v.target.checked?1:0;prefs();Mic.monitor()};
 clearInterval(Mic.iv);Mic.iv=setInterval(()=>{const m=$('#mlv');if(!m){clearInterval(Mic.iv);if(Mic.ls){In.listeners.delete(Mic.ls);Mic.ls=null}return}m.style.width=clamp(In.level*300,0,100)+'%'},60);
 if(Mic.ls)In.listeners.delete(Mic.ls);Mic.ls=v=>{if(this.calT)this.calT.push(v.t);const q=$('#mou');if(!q||v.src!='mic')return;Mic.pk&&Mic.pk(v);if(v.kind=='d'){if(v.lane)q.textContent=LANES.find(l=>l.k==v.lane).n;return}if(!v.wait)return;v.need=.1;v.resolve=r=>{if(!r)return q.textContent='Ouvi, mas não entendi a nota';const m=Math.round(r.midi),o=(A?A.o:INS[i].o);q.textContent=NOTE[(m%12+12)%12];const k=o.findIndex(z=>Math.abs(z-r.midi)<.7);if(k>=0){const s=document.querySelector(`[data-mc="${k}"]`);if(s)s.className='teal'}Mic.nota&&Mic.nota(m,k)}};In.listeners.add(Mic.ls);In.inst=i}});
Mic.mede=async function(ms,f){const L=[],t0=performance.now();while(performance.now()-t0<ms){await new Promise(r=>setTimeout(r,25));if(In.src!='mic'||!$('#mtx'))throw 0;L.push(f?f():In.nivel())}return L.sort((a,b)=>a-b)};
In.nivel=function(){let s=0;const d=this.td,L=d.length;for(let i=L-2048;i<L;i++)s+=d[i]*d[i];return Math.sqrt(s/2048)};
Mic.ajusta=async function(){if(this.et)return;this.et='1';const T=t=>{const q=$('#mtx');if(q)q.innerHTML=t},Q=(L,p)=>L[Math.min(L.length-1,Math.floor(L.length*p))],mus=Au.mus.gain.value,amb=Au.master.gain.value;
 try{// 1: o quarto, com o jogo mudo
  T('<b>Silêncio.</b> Medindo o barulho do quarto...');Au.master.gain.value=0;await this.mede(500);const S0=await this.mede(2200),ru=Q(S0,.75)/PF.mg;Au.master.gain.value=amb;if(Q(S0,.9)>.01&&Q(S0,.9)>Q(S0,.1)*6){T('Ouvi som durante o silêncio. Abafe as cordas e tente de novo.');return}
  // 2: quanto do jogo entra no microfone
  PF.vaz=0;if(!PF.fone){T('<b>Não toque ainda.</b> Medindo o som da caixa...');const t=Au.t+.1;for(let k=0;k<8;k++){Au.pluck([50,57,62,65,62,57,53,50][k],t+k*.35,.9,.6,Au.mus);Au.drum(k%2?'sn':'bd',t+k*.35,.7,Au.mus)}const R=[];await this.mede(700);await this.mede(2600,()=>{this.olha();const j=this.jogo(Au.t);if(j>.004)R.push(Math.max(0,In.nivel()/PF.mg-ru)/j);return 0});R.sort((a,b)=>a-b);PF.vaz=R.length?Q(R,.9):0}
  // 3: a mao da pessoa
  const bat=In.inst=='d';T(bat?'<b>Agora toque</b> como numa luta, umas oito batidas.':'<b>Agora toque</b> cada corda solta, uma por vez, na força normal.');const pk=[],vi=new Set();In.gate=Math.max(.0015,ru*PF.mg*2.2);let u=0;this.pk=()=>{pk.push(0);u=Au.t};this.nota=(m,k)=>k>=0&&vi.add(k);
  const t0=performance.now(),nc=bat?0:(INS[In.inst]||INS.g).o.length;while(performance.now()-t0<20000&&!(bat?pk.length>=8:vi.size>=nc||pk.length>=nc*2)){await this.mede(40);if(pk.length&&Au.t-u<.25)pk[pk.length-1]=Math.max(pk[pk.length-1],In.nivel())}
  this.pk=this.nota=null;const V=pk.filter(v=>v>0).sort((a,b)=>a-b);if(V.length<3){T('Quase não ouvi. Chegue mais perto do microfone, confira se escolheu o certo e tente de novo.');return}
  const fo=Q(V,.4)/PF.mg;PF.mg=clamp(.14/fo,.5,60);if(this.g)this.g.gain.value=PF.mg;In.gate=clamp(Math.max(ru*PF.mg*2.4,.012),.004,.045);prefs();const s=fo/(ru||1e-6),z=PF.vaz*.2/fo;
  T(s<4?'Pronto, mas o quarto está barulhento. Mais perto do microfone fica melhor.':!PF.fone&&z>.9?'Pronto, mas a caixa de som está alta demais. Abaixe o volume ou use fone.':'<span class="teal">Pronto. O jogo está ouvindo você.</span> Toque uma nota e confira.')
 }catch(e){if(e)throw e}finally{this.et='';this.pk=this.nota=null;Au.master.gain.value=amb;Mic.vol()}};
Object.assign(UI.act,{mFone:v=>{PF.fone=+v;if(!PF.fone)PF.ouvir=0;prefs();Mic.vol();Mic.monitor();UI.re()},mLiga:async()=>{PF.acu=1;await UI.act.micA($('#mdev').value)},mDes:()=>{UI.act.keyb();UI.re()},mAju:()=>Mic.ajusta(),
 micA:async id=>{try{await In.mic(id);UI.re()}catch(e){UI.toast(e.name=='NotAllowedError'?'Permita o microfone no cadeado ao lado do endereço.':e.name=='NotFoundError'?'Nenhum microfone encontrado.':e.message,'#ff7a6b')}}});
