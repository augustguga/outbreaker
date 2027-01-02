'use strict';
/* ================= MESA DE SOM: musica, ambiente e efeitos mudam juntos conforme o que voce vive =================
   Conta pura em alvoMesa, testavel com: node testes/mesa.js. O instrumento do jogador e os sons do corpo (coracao, folego) nunca abafam.
   f: onde o filtro corta (Hz); g: volume; tc: pressa da mudanca em segundos */
const ABERTO=20000,ESC_SOM={7:'folha',42:'folha',72:'folha',66:'madeira',2:'madeira',9:'madeira'};
/* e: {luta, toca, sub, hid ('folha'|'madeira'|''), caca (0 a 1), procura, san, casa, cripta, alivio (segundos), imer (0 a 2)} */
function alvoMesa(e){const o={mus:{f:ABERTO,g:1},amb:{f:ABERTO,g:1},sfx:{f:ABERTO,g:1},rev:1,des:0,tc:.35,nome:''},poe=(n,m,a,s,x={})=>{o.nome=n;o.mus={f:m[0],g:m[1]};o.amb={f:a[0],g:a[1]};o.sfx={f:s[0],g:s[1]};Object.assign(o,x)};
 if(!e.luta&&!e.toca){
  if(e.casa){o.nome='casa';o.amb={f:950,g:.6}}
  if(e.san<45)o.des=(45-e.san)/45;
  if(e.caca>.12){const k=Math.min(1,e.caca);poe('caca',[5200-4100*k,1-.45*k],[2400-1500*k,.7-.4*k],[ABERTO,1],{rev:1+.3*k})}
  if(e.procura&&!(e.caca>.5)){poe('procura',[900,.06],[1500,.4],[ABERTO,1.15],{rev:1.2,tc:.6})}
  if(e.hid=='folha')poe('folha',[1300,e.procura?.05:.32],[1500,.75],[3400,1],{rev:.7,tc:.12});
  if(e.hid=='madeira')poe('madeira',[620,e.procura?.04:.22],[620,.7],[2300,1.1],{rev:1.5,tc:.1});
  if(e.sub)poe('agua',[300,.35],[360,.9],[480,.85],{rev:1.6,tc:.06});
  else if(e.alivio>0&&!e.hid&&!(e.caca>.12))poe('alivio',[1200,.08],[1800,.25],[ABERTO,1],{tc:.5})}
 const k=[0,.55,1][e.imer??2],m=(v,n)=>Math.exp(Math.log(n)+(Math.log(v)-Math.log(n))*k);for(const c of['mus','amb','sfx']){o[c].f=m(o[c].f,ABERTO);o[c].g=1+(o[c].g-1)*k}o.rev=1+(o.rev-1)*k;o.des*=k;return o}
/* silencio de verdade: quanto o microfone ouviu acima do ruido da sala e do proprio jogo. vaz: quanto do som do jogo volta pelo microfone */
const SIL={curto:.35,longo:1.5};
function ouveSala(q,n,saida,dt){const r=Math.max(0,n-q.vaz*saida*1.5),x=q.lim>0?r/q.lim:0;return{...q,x,a:Math.max(0,Math.min(SIL.longo+.3,q.a+(x>1?dt*Math.min(2.2,.5+x*.45):-dt*.7)))}}
const limiar=(L,Z)=>{const s=[...L].sort((a,b)=>a-b),p=s[Math.floor(s.length*.92)]||0;return{lim:Math.max(.006,p*2.4+.003),vaz:Math.max(0,Math.min(1.5,Z||0)),a:0,x:0}};
if(typeof module!='undefined')module.exports={alvoMesa,ouveSala,limiar,SIL,ABERTO,ESC_SOM};
if(typeof document!='undefined'){
if(PF.imer==null)PF.imer=2;if(PF.silv==null)PF.silv=0;
const Mesa=window.Mesa={f:null,al:0,av:0,t:0,nome:'',r:0,ps:0,q:null,
 liga(){const c=Au.ctx,no=(g,al)=>{const b=c.createBiquadFilter(),v=c.createGain();b.type='lowpass';b.frequency.value=ABERTO;b.Q.value=.4;g.disconnect();g.connect(b);b.connect(v);v.connect(Au.cola||Au.master);return{b,v}};
  this.f={mus:no(Au.mus),sfx:no(Au.sfx),amb:no(Au.lug)};this.rv=c.createGain();if(Au.rg){Au.rg.disconnect();Au.rg.connect(this.rv);this.rv.connect(Au.cola)}
  Au.corpo=c.createGain();Au.corpo.gain.value=Au.vol.sfx;Au.corpo.connect(Au.cola||Au.master);this.an=c.createAnalyser();this.an.fftSize=1024;Au.master.connect(this.an);this.bf=new Float32Array(1024)},
 saida(){if(!this.an)return 0;this.an.getFloatTimeDomainData(this.bf);let s=0;for(const v of this.bf)s+=v*v;return Math.sqrt(s/1024)},
 procurando(){return mobs.some(m=>!m.dead&&BST[m.k]&&(m.st=='busca'||m.st=='susp'||m.st=='caca'&&!m.viu)&&Math.hypot(m.x-P.x,m.y-P.y)<210)},
 estado(){const hid=P.hid?ESC_SOM[P.hid.o]||'folha':'';return{luta:!!D,toca:R.on||Cut.on||!!UI.hv,sub:!!P.sub,hid,caca:Caca.CAC.f,procura:this.procurando(),san:P.d.san,casa:!!P.safe&&!naCid(P.x>>4,P.y>>4),alivio:this.al,imer:PF.imer}},
 tick(dt){if(!Au.ctx||Au.ctx.state!='running')return;if(!this.f)this.liga();const ok=running&&P&&P.d&&W;let e={luta:1,san:100,imer:PF.imer};if(ok){if(Caca.CAC.f>.45)this.per=1;else if(this.per&&Caca.CAC.f<.2&&!this.procurando()){this.per=0;this.al=2.6}this.al=Math.max(0,this.al-dt);e=this.estado()}
  if((this.t-=dt)<0){this.t=.1;const ab=typeof Aber!='undefined'&&Aber.on,o=alvoMesa(e),t=Au.t;if(ab){o.mus.g=o.amb.g=o.sfx.g=o.rev=0;o.tc=.09}const abriu=this.nome=='agua'&&o.nome!='agua',tc=abriu?.03:this.nome=='alivio'&&!o.nome?1.6:o.tc;this.nome=o.nome;for(const k of['mus','sfx','amb']){const n=this.f[k];n.b.frequency.setTargetAtTime(o[k].f,t,tc);n.v.gain.setTargetAtTime(o[k].g,t,tc)}this.rv.gain.setTargetAtTime(o.rev,t,tc);Au.corpo.gain.value=Au.vol.sfx;
   // a cabeca cansada desafina a musica, devagar, como fita velha
   if(Orq.no&&Orq.no.detune)Orq.no.detune.setTargetAtTime(o.des>0?-24*o.des+30*o.des*Math.sin(t*.37)+14*o.des*Math.sin(t*1.13):0,t,.5)}
  if(!ok)return;this.corpo(dt,e);this.buscas(dt);this.pressagio(dt);this.silencio(dt)},
 /* o seu corpo: folego, folhas no ouvido, bolhas */
 corpo(dt,e){const c=Au.corpo,t=Au.t;if(D||R.on||Cut.on||!PF.imer)return;const sop=(z,d,v,f)=>Au.nz(z,d,v,'bandpass',f,c,1.6);
  if(this.sub0&&!P.sub){const f=P.o2!=null&&P.o2<5;sop(t+.05,.55,f?.75:.5,900);sop(t+.75,.7,.35,560);if(f)for(let i=1;i<4;i++){sop(t+i*1.1,.45,.4-.07*i,860);sop(t+i*1.1+.5,.5,.28-.05*i,540)}}this.sub0=!!P.sub;
  const solto=this.fol0&&!P.fol;if(solto&&P.semF>0)for(let i=0;i<4;i++){sop(t+i*.62,.3,.42-.07*i,980);sop(t+i*.62+.3,.32,.32-.06*i,600)}this.fol0=P.fol;
  if(P.sub){if((this.r-=dt)<0){this.r=rnd(.5,1.6);for(let i=0;i<rint(2,5);i++)Au.osc('sine',rnd(180,420),t+i*rnd(.05,.12),.09,.14,c,rnd(520,1100))}return}
  if(!P.hid||P.fol)return;const ar=clamp(P.hid.ar/16,0,1),medo=e.procura?1:0;if((this.r-=dt)<0){this.r=lerp(1.5,3.3,ar)*(medo?.8:1);const v=(medo?.13:.2)+.16*(1-ar);sop(t,.6,v,820);sop(t+this.r*.46,.75,v*.8,480)}
  if(e.hid=='folha'&&(this.fo=(this.fo??1)-dt)<0){this.fo=rnd(.9,3.4);for(let i=0;i<rint(2,6);i++)Au.nz(t+i*rnd(.03,.09),.05,rnd(.05,.14),'highpass',rnd(2400,5200),c)}
  if(e.hid=='madeira'&&(this.fo=(this.fo??2)-dt)<0){this.fo=rnd(3,7);Au.osc('triangle',rnd(120,170),t,.16,.1,c,rnd(80,110));Au.nz(t,.05,.07,'bandpass',620,c,4)}},
 /* quem procura faz o som do sentido que usa, vindo do lugar certo; quem anda perto pisa */
 buscas(dt){if(D||R.on||Cut.on)return;for(const m of mobs){if(m.dead||!BST[m.k])continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>230)continue;const at=m.st=='caca'||m.st=='busca'||m.st=='susp'||m.pq;if(!at)continue;
   const v0=Math.hypot((m.x-(m.sx0??m.x)),(m.y-(m.sy0??m.y)));m.sx0=m.x;m.sy0=m.y;m.sd=(m.sd||0)+v0;const H=MOBH(m.k),pas=clamp(12+H*.28,14,34);if(m.sd>pas){m.sd=0;m.sl=!m.sl;const pes=clamp(H/60,.25,1.2);somEm(m.x,m.y,g=>{Au.nz(Au.t,.09+.05*pes,.5*pes,'lowpass',260+500/pes,g);Au.osc('sine',90/Math.max(.6,pes),Au.t,.12,.6*pes,g,40);Au.nz(Au.t+.02,.05,.14,'highpass',m.sl?2100:2700,g)},500,.9)}
   if((m.bz=(m.bz??rnd(.3,1.6))-dt)>0)continue;m.bz=m.st=='caca'?rnd(3,5):rnd(1.5,3.1);const S=sentDe(m.k);if(m.st=='caca'&&m.viu)continue;somEm(m.x,m.y,g=>{const t=Au.t;
    if(S=='ouve')for(let i=0;i<rint(3,7);i++)Au.voz('osso',rnd(82,90),t+i*rnd(.05,.11),.06,.5,g);
    else if(S=='faro')for(let i=0;i<3;i++){Au.nz(t+i*.19,.12,.5,'bandpass',1100+i*220,g,2.4);if(i==2)Au.nz(t+.62,.5,.36,'bandpass',420,g,1.4)}
    else if(S=='mente')for(let i=0;i<rint(5,9);i++)Au.nz(t+i*.11,.09,rnd(.12,.34),'bandpass',rnd(1800,4200),g,7);
    else{Au.nz(t,.5,.3,'bandpass',360,g,1.2);Au.osc('triangle',70,t+.1,.4,.22,g,52)}},1500,1.1)}},
 /* o motivo do chefe, ao longe, dentro da cripta dele; e o do cacador, no rastro */
 pressagio(dt){if(D||R.on||Cut.on||!PF.imer||(this.pz=(this.pz??8)-dt)>0)return;this.pz=rnd(20,32);let S=null,x=0,y=0;if(EVT&&CHS[EVT.k]&&EVT.m&&!EVT.m.dead){S=CHS[EVT.k];x=EVT.m.x;y=EVT.m.y;this.pz=rnd(13,20)}else if(inDun(P.y>>4)&&!naVesp()&&!(typeof CV!='undefined'&&CV)){try{const g=W.slotAt(P.x>>4,P.y>>4),q=W.dungeon(...g);if(q&&WM.data&&P.d.crypts[g.join(',')]!=2){S=CHS['b'+q.seed%6];const a=this.idolo(g,q);x=a?a[0]:P.x+120;y=a?a[1]:P.y-80}}catch(e){return}}if(S)motivo(S,x,y,.5)},
 idolo(g,q){const id=g.join(',');if(this.ido&&this.ido.id==id)return this.ido.p;let p=null;const[ox,oy]=W.slotOrigin?W.slotOrigin(...g):[0,0];for(let j=0;j<90&&!p;j++)for(let i=0;i<90;i++)if(W.o(ox+i,oy+j)==33){p=[(ox+i)*16+8,(oy+j)*16];break}this.ido={id,p};return p},
 /* ---------- silencio de verdade ---------- */
 async abre(){if(this.st)return;if(!navigator.mediaDevices)throw new Error('abra o jogo pelo endereço https');this.st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const a=Au.ctx.createAnalyser(),d=new Float32Array(1024);a.fftSize=1024;this.no=Au.ctx.createMediaStreamSource(this.st);this.no.connect(a);this.ouve=()=>{a.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/1024)}},
 fechaM(){if(this.st)this.st.getTracks().forEach(t=>t.stop());if(this.no)this.no.disconnect();this.st=this.no=this.ouve=null},
 async calibra(){await this.abre();UI.toast('Fique em silêncio por três segundos.','#8fe3ff');const L=[];await new Promise(r=>setTimeout(r,700));for(let i=0;i<30;i++){L.push(this.ouve());await new Promise(r=>setTimeout(r,80))}
  // toca um ruido curto para saber quanto da caixa de som volta pelo microfone
  const base=L.slice().sort((a,b)=>a-b)[15]||0;let mz=0,oz=0;Au.nz(Au.t,1.1,.5,'bandpass',900,Au.corpo||Au.sfx,.5);Au.osc('triangle',330,Au.t,1,.3,Au.corpo||Au.sfx);for(let i=0;i<12;i++){mz=Math.max(mz,this.ouve());oz=Math.max(oz,this.saida());await new Promise(r=>setTimeout(r,80))}this.q=limiar(L,oz>.01?Math.max(0,mz-base)/oz:0);PF.silq=[this.q.lim,this.q.vaz];UI.toast(this.q.vaz>.12?'Pronto. O microfone ouve a caixa de som: com fone fica mais justo.':'Pronto. Escondido, faça silêncio de verdade.','#8fe3a0')},
 silencio(dt){if(PF.silv&&P.hid&&!this.st&&!this.pd&&Array.isArray(PF.silq)){this.pd=1;this.q={lim:+PF.silq[0]||.01,vaz:+PF.silq[1]||0,a:0,x:0};this.abre().catch(()=>{PF.silv=0;UI.toast('Sem microfone. Silêncio de verdade desligado.','#ff9a8a')})}const q=this.q,on=PF.silv&&q&&this.ouve&&P.hid&&!D&&!R.on&&!UI.open;elS.hidden=!on;if(!on){if(q)q.a=0;this.dd=0;return}this.q=ouveSala(q,this.ouve(),this.saida(),dt);const a=this.q.a;elS.firstChild.style.width=clamp(a/SIL.longo*100,3,100)+'%';elS.className=a>SIL.longo*.66?'mau':a>SIL.curto?'med':'';
  if(a>SIL.curto&&!this.dd){this.dd=1;barulho(P.x,P.y,130,{meu:1});UI.toast('Alguma coisa ouviu você.','#ffb45a')}if(a<.05)this.dd=0;if(a>=SIL.longo){this.q.a=.2;barulho(P.x,P.y,260,{meu:1});let b=null;for(const m of mobs)if(!m.dead&&BST[m.k]&&!m.ev&&!(m.stun>0)){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<190&&(!b||d<b.d))b={m,d}}if(b){b.m.viu=1;b.m.al=1.1;b.m.st='caca';P.hid.visto=true;grunhe(b.m,'viu');UI.toast('A sua voz entregou você.','#ff7a6b')}}}};
const elS=document.createElement('div');elS.id='silv';elS.hidden=true;elS.innerHTML='<i></i><span>Silêncio</span>';document.body.append(elS);
// toca o motivo de alguem, vindo de um lugar do mundo
window.motivo=function(S,x,y,v=.5){const A=MODE[S.m],s=60/S.bpm/4*1.15,N=NAIPE[S.k],tr=!D&&window.tomA?(tomA().r-S.r%12+18)%12-6:0;somEm(x,y,g=>{let t=Au.t+.1;for(const q of S.marca.split(' ')){const[a,d]=q.split('.');if(a!='-'){const m=S.r-12+tr+A[+a%7]+12*Math.floor(+a/7);Orq2.toca(N.que,m<45?m+12:m,t,+d*s*1.3,.5,g,{rev:1,at:.04});}t+=+d*s}},9000,v)};
/* o motivo aparece tambem no grito de quem tem cancao */
{const g0=grunhe;grunhe=function(q,st,o={}){const r=g0(q,st,o);if(r&&st=='viu'&&!D&&Au.ctx){const S=cancaoDe(q);if(S)motivo(S,q.x,q.y,.7)}return r}}
// bichos do mato calam quando ha caca
{const s0=Amb.solto;Amb.solto=function(b,n){if(PF.imer&&(Caca.CAC.f>.2||Mesa.nome=='procura'||Mesa.nome=='alivio'||P.sub))return;s0.call(this,b,n)};const k0=Amb.tick;Amb.tick=function(dt){Mesa.quieto=!!(running&&P&&P.d&&window.ESPIA&&ESPIA.q&&!ESPIA.fim||PF.imer&&running&&P&&P.d&&(Caca.CAC.f>.2||P.sub||Mesa.nome=='procura'));k0.call(this,dt);Mesa.tick(dt)}}
/* sons da interface e avisos ficam fora do mundo: nao abafam */
{const LIVRE=new Set(['ui','bad','lvl','win','open','coin','perf','heal','pick']),f0x=Au.fx;Au.fx=function(n){if(LIVRE.has(n)&&this.corpo){const s=this.sfx;this.sfx=this.corpo;try{f0x.call(this,n)}finally{this.sfx=s}}else f0x.call(this,n)}}
/* ajustes */
{const p=UI.p_cfg;UI.p_cfg=function(e){p.call(this,e);const S=e.querySelectorAll('.cfg section');if(!S[0])return;S[0].insertAdjacentHTML('beforeend',`<h4>Imersão do som</h4><div class="row">${['Desligada','Suave','Completa'].map((n,i)=>`<button class="sm ${PF.imer==i?'on':''}" data-a="imer|${i}" data-tip="${n}|${['O som não muda com a situação','Abafa um pouco escondido ou caçado','Moita, água, perseguição e medo mudam tudo o que você ouve'][i]}">${n}</button>`).join('')}</div><button class="cg ${PF.silv?'on':''}" role="switch" aria-checked="${!!PF.silv}" data-a="silv"><i></i><span>Silêncio de verdade<small>escondido, o monstro ouve o seu microfone. Nada é gravado. Melhor com fone</small></span></button>${PF.silv?'<button class="sm" data-a="silc">Medir a sala de novo</button>':''}`)}}
Object.assign(UI.act,{imer:i=>{PF.imer=+i;prefs();UI.re2()},silv:async()=>{if(PF.silv){PF.silv=0;Mesa.q=null;Mesa.pd=0;Mesa.fechaM();prefs();return UI.re2()}try{Au.init();await Mesa.calibra();PF.silv=1;prefs()}catch(e){UI.toast('Sem microfone: '+(e.message||'o navegador não deixou'),'#ff9a8a')}UI.re2()},silc:()=>Mesa.calibra().catch(e=>UI.toast('Sem microfone','#ff9a8a'))});
}
