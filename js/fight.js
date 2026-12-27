'use strict';
/* ================= MOTOR DE LUTA: sem tela, sem som. Recebe notas de 0 a 100 e devolve eventos ================= */
if(typeof require!='undefined'&&typeof BAL=='undefined')Object.assign(globalThis,require('./balance.js'));
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const has0=(u,k)=>u.cond[k]&&u.cond[k].t>0;
// ficha do heroi a partir do personagem salvo
function heroUnit(d,id,name){const H=BAL.hero,C=CLS[d.cls]||CLS.guerreiro,a={},L=d.lvl,pt=d.attr||{},ps={};C.tr.forEach((b,i)=>b.forEach((n,j)=>{const r=(d.tree||{})[i+'-'+j]||0;if(r)ps[n[1]]=(ps[n[1]]||0)+r*n[2]}));
 for(const k in ATT)a[k]=H.base+(L-1)*(H.grow+(C.main.includes(k)?H.main:0))+(C.main.includes(k)?3:0)+(pt[k]||0);
 const g={};for(const k in d.gear||{}){const q=d.gear[k];if(!q)continue;for(const z in q.st)g[z]=(g[z]||0)+q.st[z]*(1+(q.plus||0)*.08)}for(const k in d.buffs||{}){const b=d.buffs[k];if(b)g[k]=(g[k]||0)+b.v}
 a.pot+=(g.atk||0)*.4+(ps.pot||0);a.def+=(g.def||0)*.8+(ps.def||0);a.vel+=(g.vel||0)+(ps.vel||0)+(g.speed||0)*30;a.rit+=ps.rit||0;a.res+=(ps.res||0);
 const max=Math.round((H.hp+(L-1)*H.hpL+a.vida*H.hpV+(g.hp||0))*(1+(ps.hpp||0))),en=Math.round(H.en+a.en*H.enE+(ps.enm||0));
 return{id,side:'h',name,lvl:L,cls:d.cls,inst:d.inst,look:d.look,a,ps,max,hp:cl(Math.round(d.hp||max),1,max),enM:en,en,sh:Math.round((g.shield||0)*3),el:'n',wk:'',rs:'',cond:{},im:{},cd:{},hn:0,g:{dmg:cl(g.dmg||0,0,.4),crit:cl(g.crit||0,0,.2),critd:cl(g.critd||0,0,.6),elem:cl(g.elem||0,0,.5),leech:cl(g.leech||0,0,.1),heal:cl(g.heal||0,0,.5),rc:cl((g.solo||0)*.4,0,.12)},rep:(d.rep||[]).map(r=>r&&{...r}),dom:BAL.dom((d.dom||{})[d.inst]||0),dmgD:0,healD:0,hits:0}}
// ficha que chega pela rede: so entram escolhas validas, e os numeros sao recalculados aqui
function fichaSegura(b,id,so){if(!b||typeof b!='object'||!CLS[b.cls])return null;const I=(v,a,z)=>cl(Math.floor(+v)||0,a,z),L=I(b.lvl,1,BAL.maxLvl),d={lvl:L,cls:b.cls,inst:'gaud'.includes(b.inst)&&String(b.inst).length==1?b.inst:'a',look:b.look&&typeof b.look=='object'?{k:String(b.look.k||'').slice(0,12),c:I(b.look.c,0,9)}:{},attr:{},tree:{},gear:{},buffs:{},dom:{},rep:[]};
 let pt=(L-1)*BAL.ptsAttr;for(const k in ATT){const n=I((b.attr||{})[k],0,pt);d.attr[k]=n;pt-=n}let tr=(L-1)*BAL.ptsTree;CLS[b.cls].tr.forEach((R,i)=>R.forEach((n,j)=>{const v=I((b.tree||{})[i+'-'+j],0,Math.min(n[3],tr));if(v){d.tree[i+'-'+j]=v;tr-=v}}));
 for(const k of['inst','manto','amuleto']){const g=(b.gear||{})[k];if(!g||typeof g.st!='object')continue;const st={};for(const z in g.st)if(/^[a-z]{2,8}$/.test(z))st[z]=cl(+g.st[z]||0,0,(+g.st[z]>1?12:.3)+(+g.st[z]>1?L*4:0));d.gear[k]={st,plus:I(g.plus,0,10)}}
 for(const k in d.dom)0;d.dom[d.inst]=cl(+((b.dom||{})[d.inst])||0,0,40000);d.rep=(Array.isArray(b.rep)?b.rep:[]).slice(0,4).map(r=>r&&SK[r.s]?{s:r.s,el:EL[r.el]?r.el:null,r:typeof r.r=='string'?r.r.slice(0,12):null}:null);
 if(so)return d;const u=heroUnit(d,id,String(b.nome||'Aliado').slice(0,16));u.hp=cl(Math.round(+b.hp)||u.max,1,u.max);return u}
// ficha do monstro
function monUnit(m,id){const M=BAL.mon,L=m.lvl,B=m.boss?{n:m.name,m:[2.7,1.5,1.15,1,1.5],...BOS[(m.seed||0)%6]}:m.reg?{...REG,m:[1.9,1.3,1.1,1.5,1.4]}:m.k=='gatuno'?{n:'Gatuno',m:[1,.95,.9,1.5,1],el:'n',wk:'L',rs:'',v:'corda',bpm:78,mo:'dorico',mel:'0.4 2.4 3.4 0.4|4.4 3.4 0.8',cd:'marca'}:BST[m.k],q=B.m,z=1+(m.inf?.12:0)+(m.mut?.18:0);
 const a={pot:(M.at+L*M.atL)*q[1]*z,def:(M.df+L*M.dfL)*q[2],vel:(M.vel+L*M.velL)*q[3]*(m.mut?1.1:1),pre:8+L*.4,rit:8,res:(M.res+L*M.resL)*q[4],vida:0,en:0},max=Math.round((M.hp+L*M.hpL)*q[0]*z*(m.hpm||1));
 const sig=m.boss?'b'+((m.seed||0)%6):m.reg?'compasso':SK[m.k]?m.k:'basica',s=SK[sig];const cd=s.fx.filter(f=>f[0]=='cond').map(f=>[f[1],f[2]*.75,f[3]]);if(B.cd&&!cd.length)cd.push([B.cd,.35,1]);if(m.inf)cd.push([m.inf=='car'?'sangue':'maldito',.3,1]);if(m.mut)cd.push(['queima',.25,1]);
 // cada criatura tem o golpe comum e a assinatura; chefes tem um terceiro, em todos
 const at=[{n:'Golpe',P:15,el:'n',cd:[],bars:1},{n:s.n,P:m.boss?20:Math.max(15,Math.min(24,s.P||15)),el:B.el,cd,bars:2,all:s.tg=='todos'}];if(m.boss||m.reg)at.push({n:'Todos os Tubos',P:15,el:B.el,cd:[],bars:2,all:1});
 return{id,side:'m',tr:m.tr||0,name:m.name||B.n,k:m.k,boss:!!m.boss,reg:!!m.reg,seed:m.seed,lvl:L,inf:m.inf||0,mut:m.mut||0,rar:B.r??3,a,ps:{},max,hp:m.hp?Math.min(m.hp,max):max,enM:0,en:0,sh:0,el:B.el,wk:B.wk||'',rs:B.rs||'',cond:{},im:{},cd:{},hn:0,g:{dmg:0,crit:0,critd:0,elem:0,leech:0,heal:0,rc:0},at,mel:{bpm:B.bpm,mo:B.mo,mel:B.mel,v:B.v,n:s.n},turn:0,tries:0}}
class Fight{
 constructor(hs,ms,rng=Math.random){this.r=rng;this.u=[...hs,...ms];this.round=1;this.acted={};this.ev=[];this.over=0;this.harm=0;const n=hs.length;for(const m of ms){m.max=Math.round(m.max*(1+BAL.party.hp*(n-1))/(ms.length>1?1.35:1));m.hp=Math.min(m.hp0??m.max,m.max);if(m.hp0==null)m.hp=m.max;m.a.pot*=1+BAL.party.at*(n-1);if(ms.length>1)m.a.pot*=.8}}
 add(h){if(this.u.some(q=>q.id==h.id))return;this.u.splice(this.side('h',1).length,0,h);for(const m of this.side('m')){const f=(1+BAL.party.hp*(this.side('h',1).length-1))/(1+BAL.party.hp*(this.side('h',1).length-2));m.max=Math.round(m.max*f);m.hp=Math.round(m.hp*f)}this.acted[h.id]=1}
 get(id){return this.u.find(q=>q.id==id)}
 side(s,all){return this.u.filter(q=>q.side==s&&(all||q.hp>0)&&!q.gone)}
 e(t,o){this.ev.push({t,...o})}flush(){const e=this.ev;this.ev=[];return e}
 vel(u){let v=u.a.vel;if(this.round==1)v+=u.ps.first||0;if(has0(u,'lento'))v*=.7;if(has0(u,'gelo'))v*=.5;if(has0(u,'veloz'))v*=1.3;return v}
 // fila previsivel: mais veloz primeiro; empate favorece herois, depois ritmo
 order(left=true){return this.u.filter(q=>q.hp>0&&!q.gone&&(!left||!this.acted[q.id])).sort((a,b)=>Math.round(this.vel(b)*10)-Math.round(this.vel(a)*10)||(a.side=='h'?-1:1)-(b.side=='h'?-1:1)||b.a.rit-a.a.rit||(a.id<b.id?-1:1))}
 next(){let o=this.order();if(!o.length){this.acted={};this.round++;this.e('round',{n:this.round});o=this.order()}const u=o[0];if(u)this.acted[u.id]=1;return u}
 // ---- equipe: troca quem esta em campo sem mudar o lugar na luta
 entra(u,i,auto){const t=u.time,v={...u};for(const k of['time','at','dono','inst','look','hm'])delete v[k];t[u.at]=v;const n=t[i];for(const k in v)if(!(k in n))delete u[k];Object.assign(u,n);u.at=i;u.usou=1;t[i].usou=1;this.e('entra',{u:u.id,n:u.name,k:u.k,auto:auto?1:0});return u}
 vivos(u){return u.time?u.time.map((q,i)=>i).filter(i=>i!=u.at&&u.time[i].hp>0):[]}
 troca(u,i){if(!u.time||!this.vivos(u).includes(i))return false;this.entra(u,i);this.end(u);return true}
 // instrumento em luta: so com a barra cheia; a nota decide a forca
 harmonia(u,q){if((u.hm||0)<100)return false;u.hm=0;const g=gradeOf(q),G=BAL.grade[g],H=BAL.harm;this.e('harm',{u:u.id,g,q:Math.round(q),el:u.el});for(const t of this.side('m')){const r=this.dmg(u,t,H.P,g,u.el);this.hurt(t,r.n,{crit:r.crit,el:u.el,by:u.id})}for(const t of this.side('h'))this.heal(t,t.max*H.cura*G.atk,u.id);this.end(u);return true}
 encheu(u,n){if(u.time&&u.side=='h'&&u.time&&u.hp>0)u.hm=Math.min(100,(u.hm||0)+n*(u.cls=='bardo'?BAL.harm.bardo:1))}
 check(){for(const u of this.u)if(u.side=='h'&&u.time&&u.hp<=0&&!u.gone){const L=this.vivos(u);if(L.length)this.entra(u,L[0],1)}if(this.over)return this.over;if(!this.side('m').length&&this.res&&this.res.length)this.vem();if(!this.side('m').length)this.over=1;else if(!this.side('h').length)this.over=-1;return this.over}
 // treinador: caiu uma, entra a proxima
 vem(){const n=this.res.shift(),k=this.side('h',1).length;for(const m of this.u)if(m.side=='m')m.gone=1;n.max=Math.round(n.max*(1+BAL.party.hp*(k-1)));n.hp=n.max;n.a.pot*=1+BAL.party.at*(k-1);this.u.push(n);this.acted[n.id]=1;this.e('vem',{u:n.id,n:n.name,k:n.k});return n}
 /* --- vida --- */
 hurt(t,n,o={}){n=Math.max(1,Math.round(n));if(t.hp<=0)return 0;let ab=0;if(!o.dot&&t.sh>0){ab=Math.min(t.sh,n);t.sh-=ab;n-=ab}let d=Math.min(t.hp,n);t.hp-=n;if(t.hp<=0&&t.ps.last&&!t.lastU){t.lastU=1;t.hp=Math.round(t.max*.25);this.e('last',{u:t.id})}t.hp=Math.max(0,t.hp);this.e('dmg',{u:t.id,n:d,ab,crit:o.crit,k:o.k,el:o.el,by:o.by});if(o.by){const b=this.get(o.by);if(b)b.dmgD+=d}if(!o.dot&&t.time)this.encheu(t,BAL.harm.apanha);if(t.hp<=0){this.e('ko',{u:t.id})}return d}
 heal(t,n,by){if(t.hp<=0)return 0;const m=has0(t,'maldito')?t.cond.maldito.n:0;n=n*(1-.2*m)*Math.pow(BAL.healDecay,t.hn);t.hn+=.5;n=Math.min(t.max-t.hp,Math.max(1,Math.round(n)));if(n<=0)return 0;t.hp+=n;const b=by&&this.get(by);if(b)b.healD=(b.healD||0)+n;this.e('heal',{u:t.id,n,by});if(has0(t,'sangue')&&n>t.max*.08)this.rem(t,'sangue');return n}
 shield(t,n,by){if(t.hp<=0)return;const b=by&&this.get(by);n=Math.round(n*(1+(b?b.ps.shp||0:0)));t.sh=Math.min(Math.round(t.max*.45),t.sh+n);this.e('shield',{u:t.id,n,by})}
 energy(t,n,by){if(t.hp<=0||t.side!='h')return;t.en=cl(Math.round(t.en+n),0,t.enM);this.e('energy',{u:t.id,n:Math.round(n),by})}
 rem(t,k){if(!t.cond[k])return;delete t.cond[k];this.e('rem',{u:t.id,k})}
 // tenta aplicar condicao: chance contra resistencia, imunidades e limites
 cond(t,k,ch,n=1,by,sure){const C=CND[k];if(!C||t.hp<=0)return false;const b=by&&this.get(by);if(C.neg&&!sure){if(has0(t,'puro')||t.im[k]>0){this.e('resist',{u:t.id,k,im:1});return false}let c=ch*(1+(b?(b.a.pre-8)*.006:0));if(b&&b.side=='h'){const A=CLS[b.cls];c*=1+(A.aff.ctrl||0)}c*=1-cl(t.a.res/(t.a.res+70)+(t.ps.cr||0),0,.75);if(t.boss&&C.ctrl)c*=.6;if(this.r()>=cl(c,0,.95)){if(ch>.2)this.e('resist',{u:t.id,k});return false}}
  if(k=='veneno'&&b&&b.ps.xdose)n++;let T=C.t;if(!C.neg&&b&&b.ps.buffd)T++;if(t.boss&&C.ctrl)T=Math.max(1,Math.ceil(T/2));const q=t.cond[k];if(q){q.n=Math.min(C.max,q.n+n);q.t=Math.max(q.t,T)}else t.cond[k]={t:T,n:Math.min(C.max,n),by:by||0,p:b?1+(b.ps.dotp||0):1,nw:1};if(k=='queima')this.rem(t,'gelo');if(k=='gelo')this.rem(t,'queima');if(k=='veloz')this.rem(t,'lento');this.e('cond',{u:t.id,k,n:t.cond[k].n,T:t.cond[k].t,by});return true}
 cleanse(t,n,by){const o=['atordoa','hipnose','maldito','silencio','gelo','veneno','sangue','queima','confuso','lento','marca'];let c=0;for(const k of o)if(c<n&&t.cond[k]){this.rem(t,k);c++}return c}
 /* --- dano --- */
 dmg(a,t,P,g,el,o={}){const G=BAL.grade[g],lv=cl(1+BAL.lvl*(a.lvl-t.lvl),1-BAL.lvlMax,1+BAL.lvlMax),af=t.wk.includes(el)&&el!='n'?1.3:t.rs.includes(el)?.7:1;let m=(o.E??G.atk)*lv*af*(1+a.g.dmg);if(el!='n')m*=1+a.g.elem;if(has0(a,'forca'))m*=1.2;if(has0(a,'queima'))m*=.85;const bad=Object.keys(t.cond).some(k=>CND[k].neg);if(bad)m*=1+(a.ps.wk||0);if(has0(t,'veneno')){m*=1+(a.ps.vp||0);if(a.side=='h'&&this.side('h').some(q=>q!=a&&q.cls=='assassino')&&a.cls=='guerreiro')m*=1.25}if(t.inf)m*=1+(a.ps.vc||0);if(g==5)m*=1+(a.ps.perf||0);if(a.ps.cres)m*=1+a.ps.cres*Math.min(5,this.round-1);if(el=='N')m*=1+(a.ps.nat||0);m=Math.min(m,BAL.mulMax);
  let dr=(t.ps.dr||0)+Math.max(0,...this.side(t.side).map(q=>q.ps.guard||0));if(has0(t,'firme'))dr+=.2;const df=t.a.def*(has0(t,'marca')?.7:1);let n=P*(1+a.a.pot/BAL.potK)*m*BAL.defK/(BAL.defK+df)*(1-cl(dr,0,.5));const cc=cl(BAL.crit+(a.a.pre-8)*BAL.critPre+a.g.crit+(a.ps.crit||0)+(has0(a,'mira')?.1:0),0,BAL.critMax),crit=!o.nocrit&&g>=3&&this.r()<cc;if(crit)n*=BAL.critD+a.g.critd+(a.ps.critd||0);return{n:n*(.95+this.r()*.1),crit}}
 /* --- inicio do turno: danos por turno, energia, recargas. devolve se pode agir --- */
 begin(u){this.e('turn',{u:u.id});const D=BAL.dot,bs=u.boss?BAL.dotBoss:1;for(const[k,v]of[['veneno',D.veneno],['queima',D.fogo],['sangue',D.sangue]])if(has0(u,k)&&u.hp>0){const c=u.cond[k];this.hurt(u,u.max*v*c.n*(c.p||1)*bs,{dot:1,k,by:c.by})}
  if(u.hp<=0){this.check();return'ko'}if(has0(u,'regen'))this.heal(u,u.max*.035*u.cond.regen.n);if(u.ps.sregen)this.heal(u,u.max*u.ps.sregen);for(const k in u.cd)if(u.cd[k]>0)u.cd[k]--;for(const k in u.im)if(u.im[k]>0)u.im[k]--;
  if(u.side=='h')u.en=Math.min(u.enM,u.en+Math.round(BAL.hero.enReg+u.a.rit*.12+(u.ps.enr||0)+(has0(u,'vigor')?5:0)));
  let st='ok';if(has0(u,'atordoa'))st='atordoa';else if(has0(u,'gelo')&&has0(u,'lento'))st='gelo';else if(has0(u,'hipnose'))st='hipnose';if(st=='atordoa'||st=='gelo'){this.e('skip',{u:u.id,k:st});this.end(u)}return st}
 end(u){for(const k in u.cond){const c=u.cond[k];if(c.nw&&!CND[k].neg){c.nw=0;continue}c.nw=0;if(c.t<90&&--c.t<=0){delete u.cond[k];if(CND[k].ctrl)u.im[k]=BAL.ctrlImmune+1;this.e('rem',{u:u.id,k,end:1})}}this.check()}
 cost(u,s){const r=(u.rep||[]).find(q=>q&&q.s==s.id);return Math.round(s.en*(r&&r.r=='fluxo'?.8:1)+(r&&r.r=='peso'?4:0))}
 can(u,id){const s=SK[id];if(!s)return'?';if(id=='basica')return'';if(has0(u,'silencio'))return'Silenciado';if(u.cd[id]>0)return'Recarga: '+u.cd[id];if(u.en<this.cost(u,s))return'Falta energia';return''}
 targets(u,s){return s.tg=='um'||s.tg=='todos'?this.side(u.side=='h'?'m':'h'):this.side(u.side)}
 /* --- acao do heroi: a nota da execucao decide a forca --- */
 act(u,id,tid,q){let s=SK[id];if(this.can(u,id))s=SK.basica;const g=gradeOf(q),G=BAL.grade[g],slot=(u.rep||[]).find(r=>r&&r.s==s.id)||{},el=slot.el||s.el,rn=slot.r,A=CLS[u.cls],bon=(1+(A.aff[s.sch]||0))*(u.time&&el!='n'&&el==u.el?BAL.cria.mesma:1);if(!(u.ps.free&&this.r()<u.ps.free))u.en-=this.cost(u,s);if(s.cd)u.cd[s.id]=s.cd+1;u.hits+=q;if(u.time)this.encheu(u,BAL.harm.age);
  this.e('cast',{u:u.id,s:s.id,g,q:Math.round(q),el});const foes=this.side('m'),fr=this.side('h');let T=this.get(tid);if(s.tg=='um'){if(!T||T.side=='h'||T.hp<=0)T=foes[0];if(has0(u,'confuso')&&foes.length>1)T=foes[Math.floor(this.r()*foes.length)]}else if(s.tg=='aliado'){if(!T||T.side!='h'||T.hp<=0)T=fr.slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];if(has0(u,'confuso'))T=fr[Math.floor(this.r()*fr.length)]}
  const L=s.tg=='eu'?[u]:s.tg=='um'||s.tg=='aliado'?[T]:s.tg=='todos'?foes:fr,hm=has0(u,'afin')?1.2:1;let dealt=0;if(has0(u,'afin'))this.rem(u,'afin');
  if(s.P){const vs=s.tg=='todos'?foes:[s.tg=='um'?T:foes[0]];for(const t of vs){if(!t)continue;const r=this.dmg(u,t,(s.id=='basica'?s.P+(u.a[A.at]-8)*BAL.basic:s.P+(A.at=='pot'||A.at=='pre'?0:(u.a[A.at]-8)*BAL.basic*.6))*bon*hm*(rn=='peso'?1.2:1),g,el);dealt+=this.hurt(t,r.n,{crit:r.crit,el,by:u.id});if(t.hp>0&&g>=2){if(u.ps.blc&&this.r()<u.ps.blc)this.cond(t,'sangue',1,1,u.id);if(u.ps.poc&&this.r()<u.ps.poc)this.cond(t,'veneno',1,1,u.id);if(rn=='praga'&&this.r()<.3)this.cond(t,'veneno',1,1,u.id)}if(rn=='eco'&&t.hp>0&&this.r()<.2)dealt+=this.hurt(t,r.n*.4,{el,by:u.id})}}
  // efeitos: a qualidade muda chance e tamanho
  const pw=[.3,.5,.75,1,1.15,1.3][g]*bon*hm;for(const f of s.fx){if(f[0]=='cond')for(const t of L)if(t.side=='m'){if(t.hp>0&&g>0)this.cond(t,f[1],f[2]*[0,.4,.75,1,1.15,1.3][g],f[3],u.id)}
   if(f[0]=='heal')for(const t of L){const n=t.max*f[1]*pw*(1+u.a.pot/160)*(1+u.g.heal+(u.ps.heal||0));this.heal(t,n,u.id);if(u.ps.hall&&s.tg=='aliado')for(const o of fr)if(o!=t)this.heal(o,n*u.ps.hall,u.id)}
   if(f[0]=='shield')for(const t of L)this.shield(t,t.max*f[1]*pw,u.id);if(f[0]=='buff'&&g>0)for(const t of L)this.cond(t,f[1],1,1,u.id,1);if(f[0]=='buffself'&&g>0)this.cond(u,f[1],1,f[2]>2?2:1,u.id,1);if(f[0]=='energy')for(const t of L)if(t!=u||L.length==1)this.energy(t,f[1]*pw,u.id);if(f[0]=='cleanse'&&g>=2){const v=(s.tg=='banda'?L:fr).slice().sort((a,b)=>Object.keys(b.cond).filter(k=>CND[k].neg).length-Object.keys(a.cond).filter(k=>CND[k].neg).length);let n=f[1]+(g==5?1:0);for(const t of v){if(n<=0)break;n-=this.cleanse(t,n,u.id)}}
   if(f[0]=='healself')this.heal(u,u.max*f[1]*pw,u.id);if(f[0]=='leech')this.heal(u,dealt*f[1],u.id);if(f[0]=='self')this.hurt(u,Math.min(u.hp-1,u.max*f[1]),{dot:1,k:'custo'})}
  const lee=u.g.leech+(u.ps.leech||0)+(rn=='sede'?.06:0);if(lee&&dealt)this.heal(u,dealt*Math.min(lee,.15),u.id);if(rn=='muro'&&g>=2)this.shield(u,u.max*.04,u.id);if(rn=='alma'&&g>=4)this.energy(u,3,u.id);
  if(u.ps.velp&&g==5)this.cond(u,'veloz',1,1,u.id,1);if((u.ps.harm||u.cls=='bardo')&&g>=3&&s.sch!='sup'){const o=fr.find(q=>q!=u&&!this.acted[q.id])||fr.find(q=>q!=u);if(o&&this.r()<.35+(u.ps.harm||0))this.cond(o,'afin',1,1,u.id,1)}
  this.end(u);return g}
 item(u,k,tid){const t=this.get(tid)||u;this.e('item',{u:u.id,k,to:t.id});if(k=='pocao')this.heal(t,t.max*.35,u.id);if(k=='tonico'){this.energy(t,18,u.id);this.rem(t,'silencio')}if(k=='antidoto'){this.rem(t,'veneno');this.cond(t,'puro',1,1,u.id,1)}if(k=='bandagem'){this.rem(t,'sangue');this.heal(t,t.max*.1,u.id)}this.end(u)}
 /* --- monstro escolhe: usa a assinatura em ritmo previsivel --- */
 choose(m){m.turn++;let i=m.at.length>2&&m.turn%4==0?2:m.turn%2==0||m.hp<m.max*.4?1:0;if(has0(m,'silencio'))i=0;const a=m.at[i],hs=this.side('h');let t=hs[0];if(!a.all)t=has0(m,'confuso')?hs[Math.floor(this.r()*hs.length)]:hs.slice().sort((x,y)=>(y.cls=='paladino'?1:0)*this.r()-(x.cls=='paladino'?1:0)*this.r()||x.hp/x.max-y.hp/y.max+(this.r()-.5)*.8)[0];return{i,n:a.n,bars:a.bars,all:a.all?1:0,t:t.id}}
 /* --- ataque do monstro: todos tocam a defesa; o proprio resultado pesa mais que o da banda --- */
 enemy(m,c,Q){const a=m.at[c.i],hs=this.side('h'),gs={};let sum=0;for(const h of hs){const q=Q[h.id]??55;gs[h.id]=gradeOf(q);sum+=BAL.grade[gs[h.id]].take}const avg=sum/hs.length;this.e('foe',{u:m.id,n:a.n,el:a.el,Q:Object.fromEntries(hs.map(h=>[h.id,[Math.round(Q[h.id]??55),gs[h.id]]]))});
  if(has0(m,'hipnose')){const o=this.side('m').find(q=>q!=m)||m;this.e('hyp',{u:m.id});const r=this.dmg(m,o,a.P,3,a.el,{E:.8,nocrit:1});this.hurt(o,r.n,{el:a.el});this.end(m);return gs}
  for(const h of hs){if(!a.all&&h.id!=c.t)continue;const g=gs[h.id],own=BAL.react.own;let tk=hs.length>1?BAL.grade[g].take*own+avg*(1-own):BAL.grade[g].take;if(h.time)tk*=m.boss||m.reg?BAL.cria.chefe:BAL.cria.golpe;const r=this.dmg(m,h,a.P*(a.all&&hs.length>1?.8:1),3,a.el,{E:tk,nocrit:1});const d=this.hurt(h,r.n,{el:a.el,by:m.id,g});if(h.ps.refl&&d&&m.hp>0)this.hurt(m,d*h.ps.refl/Math.max(.15,tk)*.5,{k:'refl',by:h.id});
   if(h.hp>0)for(const q of a.cd)this.cond(h,q[0],q[1]*[1.2,1.1,.8,.5,.25,0][g],q[2],m.id);
   if(g>=4)this.rem(h,'hipnose');if(g>=3)this.rem(h,'confuso');if(h.hp>0&&h.hp<h.max*.3){const p=this.side('h').find(q=>q.ps.aegis&&!q.aeU);if(p){p.aeU=1;this.shield(h,h.max*.25,p.id)}}}
  // reacoes de classe: cada um reage no maximo uma vez e uma reacao nao chama outra
  for(const h of this.side('h')){if(m.hp<=0)break;const g=gs[h.id];if(g==null)continue;const ch=this.rchance(h,g);if(ch>0&&this.r()<ch)this.react(h,m,g)}
  this.end(m);return gs}
 rchance(h,g){const C=CLS[h.cls],G=BAL.grade[g];return Math.min(BAL.react.max,(C.base+(h.ps.rc||0)+h.g.rc+(h.a.rit-8)*BAL.react.attr+(h.a[C.at]-8)*BAL.react.attr+(has0(h,'contra')?.12:0))*G.rc)}
 react(h,m,g){const C=CLS[h.cls],rp=BAL.grade[g].rp*(1+(h.ps.rp||0)),fr=this.side('h');this.e('react',{u:h.id,k:C.rx,n:C.rn});h.rx=(h.rx||0)+1;
  if(C.rx=='contra'){const r=this.dmg(h,m,SK.basica.P*.6*rp,3,'n',{E:1});this.hurt(m,r.n,{crit:r.crit,by:h.id});if(h.ps.cnb&&this.r()<h.ps.cnb)this.cond(m,'sangue',1,1,h.id)}
  if(C.rx=='cura'){const t=fr.slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];this.heal(t,t.max*.08*rp*(1+h.g.heal+(h.ps.heal||0)),h.id);if(h.ps.rregen&&this.r()<h.ps.rregen)this.cond(t,'regen',1,1,h.id,1);if(h.ps.rcl&&this.r()<h.ps.rcl)this.rem(t,'veneno')}
  if(C.rx=='escudo'){this.shield(h,h.max*.1*rp,h.id);if(h.ps.shall)for(const o of fr)if(o!=h)this.shield(o,o.max*.1*rp*h.ps.shall,h.id)}
  if(C.rx=='corte')this.cond(m,'sangue',1.4,rp>1.3?2:1,h.id);
  if(C.rx=='energia')for(const o of fr){this.energy(o,8*rp*(fr.length>1?.8:1),h.id);if(h.ps.rsil)this.rem(o,'silencio')}
  if(C.rx=='limpa'){const v=fr.filter(o=>Object.keys(o.cond).some(k=>CND[k].neg)),t=v[0]||h;if(v.length)this.cleanse(t,rp>1.5?2:1,h.id);else this.heal(t,t.max*.03*rp,h.id);if(h.ps.rpuro&&this.r()<h.ps.rpuro)this.cond(t,'puro',1,1,h.id,1);if(h.ps.rregen&&this.r()<h.ps.rregen)this.cond(t,'regen',1,1,h.id,1)}}
 /* --- captura --- */
 capOk(t){return!t.boss&&!t.tr&&!t.reg&&!!BST[t.k]&&t.hp>0&&t.hp/t.max<=BAL.cap.life}
 capChance(u,t,q,x={}){const C=BAL.cap,g=gradeOf(q);if(!C.q[g])return 0;const neg=Object.keys(t.cond).some(k=>CND[k].neg);return cl((C.base[t.rar]*(1+.6*(1-t.hp/t.max/C.life)))*C.q[g]*(t.mut?.8:1)+(neg?C.cond:0)+u.dom/20*C.dom+(x.bio?C.bio:0)+(x.red?.12:0)-Math.max(0,t.lvl-(x.lvl||t.lvl)-3)*.08,0,C.max)}
 capture(u,tid,q,x){const t=this.get(tid);if(!t||!this.capOk(t)){this.end(u);return false}const c=this.capChance(u,t,q,x),ok=this.r()<c;t.tries++;this.e('cap',{u:u.id,to:t.id,ok,c:Math.round(c*100),g:gradeOf(q)});if(ok){t.gone=1;t.cap=u.id}else if(t.tries>=BAL.cap.tries){t.gone=1;t.fled=1;this.e('fled',{u:t.id})}this.end(u);return ok}
 flee(u){const f=this.side('m');if(f.some(m=>m.boss||m.tr))return false;const mv=Math.max(...f.map(m=>this.vel(m))),ok=this.r()<cl(.55+(this.vel(u)-mv)*.02,.25,.95);this.e('flee',{u:u.id,ok});this.end(u);return ok}
 snap(){return{round:this.round,u:this.u.map(q=>({...q,...(q.time?{time:q.time.map((z,i)=>{const w=i==q.at?q:z;return{cid:w.cid,name:w.name,k:w.k,lvl:w.lvl,hp:w.hp,max:w.max,el:w.el,usou:w.usou}})}:{}),ps:q.side=='h'?{tol:q.ps.tol}:{}})),q:this.order().map(o=>o.id),q2:this.order(false).map(o=>o.id)}}
}
if(typeof module!='undefined')module.exports={fichaSegura,Fight,heroUnit,monUnit};
