'use strict';
/* ================= GENTE: os quatro musicos em sprites, quadro a quadro. As folhas saem de ferramentas/gente (python3 ps1.py assa pasta nomes) =================
   chave de um heroi: '#' + quem + cor, por exemplo '#mul0'. A folha e uma por instrumento: assets/gente/mul0g.webp e .json
   json: vista+quadro -> [x, y, largura, altura, meio, chao]. Vistas: d frente, r lado, u costas, p meio de lado (tocando) */
const GNT={mul:{n:'Mullet e óculos',b:'gu',c:['#3a3244','#5e3c26','#3e5040']},car:{n:'Careca barbudo',b:'n0',c:['#5e3826','#3e3c48','#34493a']},loi:{n:'Loiro',b:'d2',c:['#4a5638','#64222c','#2c3a58']},mor:{n:'Moreno',b:'d0',c:['#2c4062','#642a30','#3c5438']}},GNK=Object.keys(GNT);
// quem usava um rosto antigo cai no mais parecido
const GNV={gu:'mul',n5:'mul',n4:'mul',d3:'mul',g1:'mul',manu:'loi',d2:'loi',n6:'loi',g3:'loi',n9:'loi',n0:'car',n1:'car',n3:'car',n8:'car',n2:'car'};
/* quem salvou um corpo dos antigos ganha o mesmo rosto refeito no atelie novo (js/gente3c.js); um codigo '~' ja e a ficha nova */
const GNA={mul:'~000021060*0',car:'~003000129*0',loi:'~000034004*0',mor:'~000011108*0',hua:'~010053000*0',elf:'~111025004*0',ano:'~200013031*0',sap:'~300010004*0',lag:'~400003002*0',due:'~500000000*0'},FIC={};
const ficha=l=>{if(l&&typeof l.k=='string'&&GENTE3.vale(l.k)&&l.k[1]<'6')return regF(l.k);const k=l&&GNA[l.k]?l.k:GNV[l&&l.k]||'mor',c=l&&GNA[l.k]?clamp(l.c|0,0,2):0,g=GNA[k];return regF(g.replace('*',c))};
const regF=k=>{if(!FIC[k]){FIC[k]=1;const q=GENTE3.abre(k),R=GENTE3.ROUPAS[q.ro],b=q.f?['g0','g1','g3'][q.cc%3]:q.r=='anao'||q.r=='sapo'?'n0':['d0','d2','d3'][q.cc%3],cor=R.c[q.cr].split(' ')[0],B=CHR[b]||CHR.d0;GNT[k]={n:GENTE3.CORPOS[q.b].n,b,r:q.r,f:q.f,c:[cor]};CHR['#'+k+'0']={...B,n:'',hs:1.18,lk:1.06,base:CHR[b]?b:'d0',top:cor}}return k};
const quemE=l=>[ficha(l),0];
for(const k of GNK)for(let c=0;c<3;c++){const B=CHR[GNT[k].b];CHR['#'+k+c]={...B,n:'',hs:1.18,lk:1.06,base:GNT[k].b,top:GNT[k].c[c]}}
heroKey=l=>{const[k,c]=quemE(l);return'#'+k+c};
/* ---------- folhas ---------- */
const FOLG={},GND=3,GNCV=new Map();
function folhaG(k,i){const q=k.slice(1)+(k[0]=='$'?'m':i);let f=FOLG[q];if(f)return f;f=FOLG[q]={ok:0,im:new Image(),ix:null,cb:[]};const u='assets/gente/'+q,ja=()=>{if(f.ix&&f.im.complete&&f.im.naturalWidth&&!f.ok){f.ok=1;for(const c of f.cb.splice(0))c()}};f.im.onload=ja;const pede=()=>{f.im.src=u+'.webp?'+VERS;fetch(u+'.json?'+VERS).then(r=>r.ok?r.json():Promise.reject()).then(j=>{f.ix=j;ja()}).catch(()=>setTimeout(pede,5000))};pede();return f}
// cada quadro e ampliado sem borrar uma vez e fica guardado
function quadroG(q,f,n){const k=q+n;let c=GNCV.get(k);if(c){GNCV.delete(k);GNCV.set(k,c);return c}const r=f.ix[n];if(!r)return null;const Z=4;c=mk(r[2]*Z,r[3]*Z);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(f.im,r[0],r[1],r[2],r[3],0,0,c.width,c.height);if(GNCV.size>110)GNCV.delete(GNCV.keys().next().value);GNCV.set(k,c);return c}
/* ---------- qual quadro mostrar ---------- */
function poseG(s,o,v,t){const sp=s.sp,st=o.st||(sp>5?'move':'idle'),I=iKey(o.inst),pl=st=='play'||st=='sit'&&o.playing,me=o.id=='me',F=v=='u'?'u':v,b=o.beat||0;
 if(pl){const V=v=='r'?'p':'d',m=Math.floor(b*2)%2;if(I=='d'){let n;if(me){const h=k=>(s.kh[k]||0)>.32;n=h('cy')?(h('sn')?'cs':'cy'):h('tm')?'tm':h('sn')?(h('hh')?'hs':'sn'):h('hh')?'hh':'00'}else n=['hh','00','hs','00'][Math.floor(b*4)%4];if(st=='sit')return V+'c'+(n=='00'?'00':n=='tm'||n=='hh'||n=='cy'?'tm':'sn')+'0';return V+'b'+n+(m?1:0)}
  let a,c;if(me){a=s.str>.34?2:s.str<-.18?0:1;c=clamp(Math.round(s.neck/2.5),0,2)}else{a=[2,1,0,1][Math.floor(b*4)%4];c=[2,2,1,0][Math.floor(b/2)%4]}return V+(st=='sit'?'s'+a+c+'0':'t'+a+c+m)}
 if(o.ag&&(st=='idle'||st=='move'))return F+(st=='move'&&sp>4?'agw'+Math.floor(s.ph*6)%6:'agi'+Math.floor(t*1.1)%2);
 const T=['machado','picareta','martelo'].includes(o.tool)?o.tool:0,u=clamp(o.act||0,0,1);
 switch(st){case'move':return F+'run'+Math.floor(s.ph*8)%8;case'up':return F+'up0';case'fall':return F+'fall0';case'land':return F+'land0';case'hurt':return F+'hurt0';case'pick':return F+'pick'+(Math.sin(Math.PI*u)>.55?1:0);case'reach':case'ordem':return F+'reach0';
  case'swing':case'build':{const w=st=='build'?u*2%1:u,k=w<.36?0:w<.45?1:w<.66?2:3;return F+(T?T+k:k==1||k==2?'reach0':'idle0')}case'sit':return F+'sit'+Math.floor(t*1.1+s.sd)%2;case'monta':return F+'sit0';case'cheer':return F+'viva'+Math.floor(t*4)%2}
 return F+'idle'+Math.floor(t*2.3+s.sd)%4}
// moradores ($v00): menos quadros, mais afazeres. o.pose diz o que ele esta fazendo
function poseV(s,o,v,t){const u=t+s.sd,a=o.pose,z=v=='u'?'u':v;if(o.st=='move')return z+'run'+Math.floor(s.ph*6)%6;switch(a){case'martelo':{const q=u%1.5;return'rmartelo'+(q<.6?0:q<.72?1:q<.95?2:3)}case'varre':return'rvarre'+Math.floor(u*1.6)%2;case'bebe':return'dbebe'+(u%5<1.3?1:0);case'sit':return(v=='r'?'r':'d')+'sit'+Math.floor(u*.8)%2;case'chora':return'dchora'+Math.floor(u*1.3)%2;case'reza':return'ureza'+Math.floor(u*.7)%2;case'danca':return'ddanca'+Math.floor(u*4.2)%4;case'fala':return(v=='r'?'r':'d')+(Math.sin(u*2.1)>-.2?'fala'+Math.floor(u*3)%2:'idle'+Math.floor(u*2)%4)}return z+'idle'+Math.floor(u*2)%4}
/* ---------- desenho: troca quem tem chave '#' (jogador) ou '$' (morador) ---------- */
{const hA=hero,novoS=(t,k)=>({t,ph:.05,sp:0,sd:hash2(k.charCodeAt(1),k.charCodeAt(4)||3,5)*4,str:0,strT:0,neck:0,neckT:0,dl:{},dr:{},kh:{},kt:0});
 hero=function(x,X,Y,o){const k=o.key;if(!k||k[0]!='#'&&k[0]!='$')return hA(x,X,Y,o);const I=iKey(o.inst),f=folhaG(k,I);if(!f.ok)return hA(x,X,Y,{...o,key:CHR[k]?CHR[k].base:'d0',id:o.id?'v'+o.id:null});
  const id=o.id||'x'+k,t=o.t;let s=RIG.get(id);if(!s||s.sp==null||t-s.t>2||t<s.t){s=novoS(t,k);RIG.set(id,s)}const dt=clamp(t-s.t,0,.06);s.t=t;const sp=Math.hypot(o.vx||0,o.vy||0);s.sp=lerp(s.sp,sp,Math.min(1,dt*14));
  // o passo avanca pela distancia andada: o pe que pisa nao desliza
  const v=o.dir=='l'?'r':o.dir||'d',fl=o.dir=='l'?-1:1,L=(o.ag?16.6:38.7)*(v=='r'?1:.86),d0=s.ph;s.ph+=(o.dist!=null?o.dist:sp*dt)/L;if(Math.floor(d0*2)!=Math.floor(s.ph*2)&&o.onStep)o.onStep(Math.floor(s.ph*2)%2);if(s.ph>1e4)s.ph-=1e4;
  s.str=lerp(s.str,s.strT,Math.min(1,dt*22));s.strT*=Math.pow(.004,dt);s.neck=lerp(s.neck,s.neckT,Math.min(1,dt*12));for(const q in s.kh)s.kh[q]=Math.max(0,s.kh[q]-dt*4.4);
  const n=k[0]=='$'?poseV(s,o,v,t):poseG(s,o,v,t),r=f.ix[n]||f.ix[(v=='r'?'r':v)+'idle0'],c=quadroG(k+I,f,f.ix[n]?n:(v=='r'?'r':v)+'idle0');if(!c)return;const st=o.st||'',sink=(o.deep||0)*(st=='up'||st=='fall'?0:1);
  x.save();x.translate(X,Y);if(o.al!=null)x.globalAlpha=o.al;if(o.z)x.translate(0,-o.z);if(sink>.05){x.beginPath();x.rect(-40,-80,80,80.4);x.clip();x.translate(0,sink*3.4)}x.scale(fl*(1+(o.squash||0)*.12),1-(o.squash||0)*.12);const q=x.imageSmoothingQuality;x.imageSmoothingQuality='high';x.drawImage(c,-r[4]/GND,-r[5]/GND,r[2]/GND,r[3]/GND);x.imageSmoothingQuality=q;x.restore();
  if(sink>.05&&!(o.al<1)){x.save();x.translate(X,Y);const w=7+Math.sin(t*5+s.sd)*.7+Math.min(1,sp/92)*2;x.strokeStyle=o.wet?'rgba(190,240,240,.55)':'rgba(20,10,24,.35)';x.lineWidth=.7;x.beginPath();x.ellipse(0,.3,w,w*.34,0,0,TAU);x.stroke();x.restore()}};
 const pA=heroPic;heroPic=function(k,h,o={}){if(!k||k[0]!='#'&&k[0]!='$')return pA(k,h,o);const f=folhaG(k,iKey(o.inst||'g'));if(f.ok)return pA(k,h,o);const c=pA(k,h,o);f.cb.push(()=>{const n=pA(k,h,o),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.drawImage(n,0,0)});return c};
 // rosto redondo do painel: recorta a cabeca
 const fA=faceIn;faceIn=(e,k,i,h)=>{if(!k||k[0]!='#')return fA(e,k,i,h);const f=folhaG(k,iKey(i)),W=e.clientWidth||h*.6,d=Math.min(2,devicePixelRatio||1),c=mk(Math.round(W*d),Math.round(W*d)),dr=()=>{const r=f.ix.didle0,x=c.getContext('2d'),z=c.width/46;x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);x.drawImage(f.im,r[0],r[1],r[2],Math.min(r[3],46),(23-r[4])*z,4*z,r[2]*z,Math.min(r[3],46)*z)};c.style.cssText='position:absolute;width:100%;height:100%;top:0;left:0;transform:none';e.replaceChildren(c);f.ok?dr():f.cb.push(dr)}}
/* ---------- escolher e trocar: quatro pessoas, tres cores cada ---------- */
lookV=l=>{const[k,c]=l?quemE(l):['mul',0];return{k,c,v:[]}};
editorA=s=>`<div class="op gente4">${GNK.map(k=>`<button type="button" data-lk="${k}" class="${s.k==k?'on':''}"><span class="gpv"></span><b>${GNT[k].n}</b></button>`).join('')}</div><h4>Roupa</h4><div class="roup">${GNT[s.k].c.map((c,i)=>`<button type="button" data-lc="${i}" class="${s.c==i?'on':''}" style="--c:${c}" aria-label="Roupa ${i+1}"><span class="gpc"></span></button>`).join('')}</div>`;
editorClica=(s,e)=>{const b=e.target.closest('[data-lk],[data-lc]');if(!b)return false;Au.init();Au.fx('ui');if(b.dataset.lk){if(s.k!=b.dataset.lk)s.c=0;s.k=b.dataset.lk}else s.c=+b.dataset.lc;return true};
rostosIn=(e,s,i)=>{e.querySelectorAll('[data-lk]').forEach(b=>b.querySelector('.gpv').append(heroPic('#'+b.dataset.lk+(b.dataset.lk==s.k?s.c:0),150,{inst:i,H:46,w:.72,nb:1})));e.querySelectorAll('[data-lc]').forEach(b=>b.querySelector('.gpc').append(heroPic('#'+s.k+b.dataset.lc,96,{inst:i,H:46,w:.72,nb:1})))};
UI.act.lookok=()=>{P.d.look={k:UI.lk.k,c:UI.lk.c};UI.lk=null;save();const f=$('#face');if(f)faceIn(f,heroKey(P.d.look),P.d.inst,164);sendState(1);UI.toast('Aparência nova','#8fe3a0');UI.show('char')};
UI.p_look=function(e){const s=this.lk||(this.lk=lookV(P.d.look));this.frame(e,'Aparência',`<div class="cc jogo"><div class="vit"><canvas id="cpv2" width="600" height="640"></canvas></div><div class="cp">${editorA(s)}<div class="row" style="margin-top:14px"><button class="pri" data-a="lookok">Usar</button><button data-a="lookno">Cancelar</button></div></div></div>`);rostosIn(e,s,P.d.inst);const cp=e.querySelector('.cc');cp.onclick=v=>{if(editorClica(s,v)){v.stopPropagation();this.re()}};clearInterval(this.iv3);const dr=()=>{const c=$('#cpv2');if(!c)return clearInterval(this.iv3);previaA(c,heroKey(s),P.d.inst)};dr();this.iv3=setInterval(dr,60)};
