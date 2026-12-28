'use strict';
/* ================= BANDA: mesmo compasso em todas as maquinas, Contraponto, resgate e papeis ================= */
const latS=()=>Au.ctx&&(Au.ctx.outputLatency||Au.ctx.baseLatency)||0,horaDe=at=>performance.now()+(at-Au.t+latS())*1000,audioDe=(p,rel)=>Au.t+(rel.meu(p)-performance.now())/1000-latS();
/* ---------- medir a distancia entre os relogios ---------- */
Net.on('pg',(d,p)=>{if(d.to==Net.me)Net.send('po',{to:p.id,t:d.t,s:performance.now()})});
Net.on('po',(d,p)=>{if(d.to==Net.me)(p.rel||(p.rel=new Relogio())).amostra(+d.t,+d.s,performance.now())});
function pingTick(){const t=performance.now();for(const p of Net.list()){if(!D&&Math.hypot(p.x-P.x,p.y-P.y)>1100)continue;const n=p.rel?p.rel.n:0;if(t-(p.pgt||0)<(n<6?450:D?2500:8000))continue;p.pgt=t;Net.send('pg',{to:p.id,t})}}
const restante=(b,p)=>b.p&&p&&p.rel&&p.rel.pronto?audioDe(+b.p,p.rel)-Au.t:(+b.f||4)-.09;
/* empurra os compassos que ainda nao soaram; o que ja esta tocando nao muda */
R.desloca=function(e){const q=this.bars.filter(b=>!b.sch&&b.t>Au.t+.3);if(!q.length)return;const S=new Set(q);for(const b of q){b.t+=e;b.end+=e}for(const n of this.notes)if(S.has(n.bar))n.t+=e;this.next+=e};
function recebeTempo(d,p){if(!D||!D.cli||p.id!=D.owner||!p.rel||!p.rel.pronto)return;const b=R.bars.find(q=>q.i+D.i0==d.i);if(!b)return;const e=audioDe(+d.p,p.rel)-b.t;D.des=e;const c=corrige(e);if(c)R.desloca(c)}
/* ---------- papeis ---------- */
let PAP={},papT=0;
function papelTick(){const t=performance.now();if(t<papT)return;papT=t+500;PAP={};if(!inDun(P.y>>4))return;const s=''+W.slotAt(P.x>>4,P.y>>4);PAP=papeisAtivos([{id:Net.me,pp:P.d.pp},...Net.list().filter(p=>inDun(p.y>>4)&&''+W.slotAt(p.x>>4,p.y>>4)==s).map(p=>({id:p.id,pp:p.s.pp}))])}
const papel=k=>PAP[k];
/* ---------- cair e levantar ---------- */
const dePe=()=>D?allies().filter(a=>a.hp>0):[],caidos=()=>D?allies().filter(a=>a.caiu):[];
function tomba(){D.caiu={t:26,g:0};D.quedas=(D.quedas||0)+1;P.d.sang=0;D.arm=null;D.res=null;Net.send('dl',{k:'tomba',id:D.id});Au.fx('die');UI.big('Você caiu');UI.toast('Alguém da banda pode levantar você: tecla R e um compasso bem tocado.','#ffb45a');tela()}
function ergue(f){if(!D||!D.caiu)return;D.caiu=null;P.d.hp=Math.max(1,Math.round(stats().hp*f));P.inv=1;Au.fx('lvl');burst(P.x,P.y-12,'#8fe3c8',40,90);UI.big('De pé');UI.hud();tela()}
function armaR(){if(!D||D.caiu)return;const c=caidos()[0];if(!c)return UI.toast('Ninguém caiu.','#b9aebb');D.res=D.res?null:{id:c.id,i:R.bi?(R.now()||{i:0}).i+1:0};const m=resgateDe(papel('alento')==Net.me);UI.grade(D.res?'RESGATE':'RESGATE CANCELADO','#8fe3c8',D.res?Math.round(m.min*100)+'% no próximo compasso':'');Au.fx('ui')}
function resgata(b,a){const r=D.res;if(!r||b.i<r.i||!b.n)return;D.res=null;const m=resgateDe(papel('alento')==Net.me),c=caidos().find(q=>q.id==r.id);if(!c)return;
 // gritar o nome de alguem custa: metade do Solo, um golpe e tudo em volta escuta
 D.sol=Math.max(0,D.sol-40);barulho(P.x,P.y,360,{al:.6});if(a<m.min)return UI.grade('NÃO DEU','#ff9a8a','tente outro compasso');c.caiu=0;c.hp=1;Net.send('dl',{k:'ergue',id:D.id,to:r.id,f:m.vida});UI.grade('RESGATE','#8fe3c8',c.name+' está de pé');const t=alvoD();if(t)leva(t.at*.4*couro(eu()),t)}
/* ---------- Contraponto ---------- */
function anotaC(id,i,a,ins){if(!D)return;const M=D.cps||(D.cps={}),q=M[i]||(M[i]={L:[]});if(q.ok||q.L.some(z=>z.id==id))return;q.L.push({id,a,ins});delete M[i-8];if(contraponto(q.L)){q.ok=1;D.cont=2;D.cpn=(D.cpn||0)+1;UI.grade('CONTRAPONTO','#ffd89a','2 ataques com +20%');Au.fx('perf');for(const[k,m]of[62,69,74].entries())Au.voz('sino',m,Au.t+k*.07,.8,.22,Au.sfx);tela()}}
{const dl=Net.h.dl;Net.on('dl',(d,p)=>{if(running&&D&&d&&d.id==D.id){const a=D.S.u.find(q=>q.id==p.id);
  if(d.k=='tm')return recebeTempo(d,p);if(d.k=='cp')return anotaC(p.id,d.i|0,clamp(+d.a||0,0,1),String(d.n).slice(0,1));
  if(d.k=='tomba'){if(a){a.hp=0;a.caiu=1;UI.grade(a.name+' CAIU','#ff9a8a','R: levantar');Au.fx('scare')}return tela()}
  if(d.k=='ergue'){if(d.to==Net.me)return ergue(clamp(+d.f||.3,.1,.5));const c=D.S.u.find(q=>q.id==d.to);if(c){c.caiu=0;c.hp=1}return tela()}}
  return dl(d,p)});
 const cA=cai;cai=function(){if(D&&!D.fim&&dePe().length&&(D.quedas||0)<2)return tomba();cA()};
 const vA=vence;vence=function(c){if(D&&!D.fim&&D.caiu){D.caiu=null;P.d.hp=Math.max(1,Math.round(stats().hp*.15))}return vA(c)};
 const aA=acerta;acerta=function(n,g){if(D&&D.caiu)return;return aA(n,g)};const eA=erra;erra=function(n){if(D&&D.caiu)return;return eA(n)};
 const lA=leva;leva=function(v,t){if(D&&D.caiu)return;const e=papel('escudo');return lA(v*(e?e==Net.me?.8:.88:1),t)};
 const bA=comeca;comeca=function(b){bA(b);if(D&&!D.cli&&Net.list().length)Net.send('dl',{k:'tm',id:D.id,i:b.i+D.i0,p:Math.round(horaDe(b.t)*10)/10})};
 const tA=termina;termina=function(b){if(!D||D.fim)return;const a=b.n?b.q/b.n:0;if(D.caiu){R.notes=R.notes.filter(n=>n.bar.i>b.i-3);R.bars=R.bars.filter(q=>q.i>b.i-3);D.bar=b.i+D.i0;if(!D.cli)for(const q of vivos()){const z=D.dots[q.id];if(z&&z.n>0){z.n--;fere(q.id,q.max*z.f*(q.gdm>=100?.4:1),0,'sangra');if(!D)return}}return}
  if(b.meta.tp!='A'&&b.n&&allies().length){const i=b.i+D.i0;Net.send('dl',{k:'cp',id:D.id,i,a:+a.toFixed(2),n:P.d.inst});anotaC(Net.me,i,a,P.d.inst);if(papel('alento')&&a>=.8)cura(stats().hp*.02)}resgata(b,a);tA(b)};
 const kA=Bt.key;Bt.key=function(e){if(e.code=='KeyR'&&!e.repeat){armaR();return true}return kA.call(this,e)};
 const dA=duelTick;duelTick=function(dt){dA(dt);pingTick();papelTick();if(!D||!D.caiu)return;const c=D.caiu;c.t-=dt;if((c.g-=dt)<0){c.g=5;UI.grade('CAÍDO','#ff9a8a',Math.ceil(c.t)+' s')}if(c.t<=0||!dePe().length&&!D.fim)cA()};
 const fA=furtivoTick;furtivoTick=function(dt,b){fA(dt,b);if(papel('batedor'))P.som*=.75};const rA=barulho;barulho=function(x,y,r,o={}){return rA(x,y,o.meu&&papel('batedor')?r*.75:r,o)}}
