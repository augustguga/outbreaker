'use strict';
/* ================= BATALHA TOCADA: o monstro canta, o musico responde. A musica nao para ate alguem cair =================
   A: compasso de ataque, cada nota certa fere. D: o monstro ataca, cada nota certa segura. F: furia, o ataque mais forte.
   Em grupo todos tocam a mesma melodia no mesmo compasso. Quem comecou guarda a vida do monstro. */
let beastC=()=>mk(1,1);
const zz=ms=>new Promise(r=>setTimeout(r,ms));
const tintOf=u=>u.mut?['#c01024',.42]:u.inf=='car'?['#b01430',.36]:u.inf=='cor'?['#5a28a0',.42]:null;
const foes=()=>D&&D.S?D.S.u.filter(q=>q.side=='m'):[],vivos=()=>foes().filter(q=>q.hp>0),alvoD=()=>vivos()[0],allies=()=>D&&D.S?D.S.u.filter(q=>q.side=='h'&&q.id!=Net.me):[];
/* posicoes no palco */
function posU(id){if(id==Net.me)return[P.x,P.y];const f=foes(),i=f.findIndex(q=>q.id==id);if(i>=0){const b=f[i].boss||f[i].reg||FRM[f[i].k]&&FRM[f[i].k][4]>50;return[P.x+(b?128:104)+i*26,P.y+[0,-19,19][i%3]]}const j=Math.max(0,allies().findIndex(q=>q.id==id));return[P.x-20-(j>>1)*16,P.y+[-24,24,-40,40][j%4]]}
const ex=()=>posU('m0')[0],ey=()=>P.y-6,HU=id=>{const u=D&&D.S&&D.S.u.find(q=>q.id==id);return!u||u.side=='h'?40:u.boss?74:u.reg?62:(MOBH(u.k)||34)*1.4};
function fxA(k,id,o={}){if(D)D.fx.push({k,id,t0:tick,...o})}
function seen(k){if(!BST[k])return;const b=P.d.best;if(!b[k]){b[k]={s:WM.data.day,b:W.biome(P.x>>4,P.y>>4),w:0};UI.toast('Caderno: '+BST[k].n+' (N)','#ffe9a8')}}
// tocar ensina: dominio e dificuldade se ajustam ao jogador
function learnBy(q){const d=P.d,i=d.inst,o=BAL.dom(d.dom[i]||0);d.dom[i]=(d.dom[i]||0)+1+q/14;const n=BAL.dom(d.dom[i]);if(n>o)UI.toast('Domínio de '+INM[i][1]+' '+n,'#8fe3c8');d.adp[i]=clamp((d.adp[i]||0)+(q>=90?.34:q>=80?.12:q<45?-.6:q<60?-.2:0),-4,4)}
const vozB=(u,v=.24)=>{const S=BST[u.k];if(Au.ctx)Au.voz(S?S.v:'grave',50+(u.lvl%5)+(S&&S.h<26?12:S&&S.h>44?-8:0),Au.t,.4,v,Au.sfx)};
/* ---------- inicio ---------- */
// o.emb: voce atacou sem ser visto. o.pego: o monstro chegou primeiro
function startDuel(m,o={}){if(D||!running||Cut.on)return;if(R.on){const q=R.o;R.stop();if(q&&q.quit)q.quit()}UI.close();const d=P.d;P.sit=null;P.act=null;P.z=0;P.esc=0;buildSel=null;P.sel=-1;let ms=o.ms||[m];
 if(!o.ms&&!m.boss&&!m.reg&&m.k!='gatuno'&&m.lvl>=3)for(const q of mobs)if(q!=m&&!q.dead&&q.k!='gatuno'&&!BST[q.k].ev2&&(q.st=='caca'||q.k==m.k)&&ms.length<(m.lvl>=7?3:2)&&Math.hypot(q.x-m.x,q.y-m.y)<90)ms.push(q);
 for(const q of ms){seen(q.k);Net.send('took',q.id)}abre({id:uid(),owner:Net.me,cli:0,m:ms[0],ms},ms.map((q,i)=>monstro(q,'m'+i)),{emb:o.emb?1:0,pego:o.pego?1:0});const c=canto();
 Net.send('dl',{k:'ini',id:D.id,x:Math.round(P.x),y:Math.round(P.y),u:foes(),b:c,tp:D.tp});if(ms[0].k=='wendigo'||ms[0].boss||ms[0].reg)UI.big(foes()[0].name)}
// em que compasso a musica esta e quanto falta para ele: quem entra depois comeca certo
const canto=()=>{const b=R.bars.find(q=>q.t>Au.t+2.6)||R.bars[R.bars.length-1];return b?{i:b.i+(D.i0||0),f:+(b.t-Au.t).toFixed(3)}:{i:0,f:4}};
function abre(B,U,o={}){const d=P.d,u=heroUnit(d,Net.me,P.name);u.hp=d.hp;D={...B,S:{u:[...U,u]},t:0,fx:[],off:{},flash:{},sol:0,esc:u.sh||0,pro:0,bnd:0,combo:0,i0:B.i0||0,fb:B.fb||[],tp:B.tp||d.tempo,fase:0,ger:{},ac:[],por:{},dano:0,rec:0,uso:0,fim:0};P.dir='r';P.vx=P.vy=0;P.inv=0;GP=[];CORTE=ULT=CLARAO=null;for(const q of U)if(q.k)pede([q.boss?'b'+q.seed%6:q.reg?'regente':q.k]);
 const t=U[0],S=MELO(songDe({boss:t.boss,seed:t.seed,reg:t.reg,k:t.k})),id=songDe({boss:t.boss,seed:t.seed,reg:t.reg,k:t.k});D.song=id;D.nm=S.n;D.lv0=lvl0()+(t.boss||t.reg?1:0);Trk.set('combate',B.m);cortina('m0',o.emb?'EMBOSCADA':o.pego?'ACHOU VOCÊ':t.name,t.el,o.emb?1:0);vozB(t,.4);Au.fx('scare');shake=9;
 if(o.emb){const n=Math.round(t.max*(BAL.duelo.emboscada+(u.ps.amb||0)));setTimeout(()=>{if(D&&D.id==B.id&&!D.cli)fere('m0',n,1)},1000)}if(o.pego){const n=Math.max(1,Math.round(t.at*BAL.duelo.surpresa*couro(u)));setTimeout(()=>D&&D.id==B.id&&leva(n,t),1000)}
 tela();R.start({inst:d.inst,song:id,duelo:1,count:4,lead:o.lead??1.5,sem:o.lead!=null,bpm:()=>clamp(S.bpm*D.tp*[1,1.07,1.15][faseNo(R.bi+D.i0)]*(t.boss||t.reg?1.04:1),44,150),tol:(lvl0()<3?.25:lvl0()<6?.1:0)+(u.ps.tol||0),bar:compasso,back:fundo,begin:comeca,end:termina,hit:acerta,miss:erra,finish:()=>{}});D.min=0;UI.hud()}
// o andamento muda no mesmo compasso para a banda inteira: quem guarda a vida marca a hora
const faseNo=i=>{let f=0;for(const q of D.fb)if(i>=q[0])f=q[1];return f};
function marcaFase(f){if(D.cli)return;const q=[R.bi+D.i0+2,f];D.fb.push(q);Net.send('dl',{k:'fa',id:D.id,q})}
/* ---------- a partitura: o monstro alterna ataques e brechas ---------- */
const NTP={A:['ATAQUE','#ffcf6b'],D:['DEFENDA','#ff6a5a'],F:['FÚRIA','#ff3a7a']};
function compasso(i0){if(!D)return{notes:[]};const i=i0+D.i0,t=foes()[0],p=t.pad,tp=i<2?'A':p[(i-2)%p.length],C=chart(D.song,P.d.inst,D.lv0+D.fase*1.2+(tp=='F'?1.5:0));let n=C[i%C.length];if(tp!='A')n=n.map(q=>({...q,0:q[0],1:q[1],2:q[2],red:1}));return{notes:n,meta:{tp},label:NTP[tp][0],col:NTP[tp][1]}}
// a musica de fundo fica mais pesada conforme o monstro enfraquece
function fundo(b){songBack(D.song,P.d.inst,{foe:P.d.inst!='d'})(b);const s=b.st,t=b.t,r=triad(D.song,(b.i+D.i0)%MELO(D.song).mel.length)[0],f=D.fase,B0=r>=48?r-12:r,o=Au.mus;for(const[z,v]of f?[[0,1],[3,.6],[4,.7],[6,.6],[8,1],[11,.6],[12,.8],[14,.7]]:[[0,1],[6,.6],[8,.9],[14,.6]]){Au.voz('grave',B0+12,t+z*s,s*2,.2*v,o);Au.osc('sine',f0(B0<34?B0+12:B0),t+z*s,s*3,.34*v,o)}for(const z of f>1?[0,4,8,10,12,14]:[0,8,14])Au.osc('sine',110,t+z*s,.3,.4,o,42);if(b.meta.tp!='A'){Au.voz('voz',B0+13,t,s*14,.12,o);Au.nz(t+s*12,s*4,.12,'highpass',2600,o)}return true}
/* ---------- compasso a compasso ---------- */
function comeca(b){if(!D)return;const m=vivos();b.d0=0;if(b.meta.tp!='A'&&m.length){for(const q of m)D.off[q.id]={t:tick,k:-1};const F=b.meta.tp=='F',t=m[0];if(F){cortina(t.id,t.boss?SK['b'+t.seed%6].n:BST[t.k]&&SK[t.k]?SK[t.k].n:'Fúria',t.el,0);shake=8}vozB(t,.3);Au.fx('roar');lanca(t.el,t.id,Net.me,F);for(const a of allies())if(a.hp>0)lanca(t.el,t.id,a.id,F)}tela()}
function acerta(n,g){note(n,g);if(!D)return;const b=n.bar,u=eu(),B=BAL.duelo;D.combo=R.combo;D.sol=Math.min(100,D.sol+B.solo[g]*(1+u.g.solo)*(u.rn.includes('fluxo')?1.25:1)*(b.n<3?1.6:1));
 if(b.meta.tp=='A'){const t=alvoD();if(!t)return;const cr=Math.random()<.04+u.g.crit,v=forca(u,t)/Math.max(1,b.n)*B.nota[g]*(g==3?1+(u.ps.perf||0):1)*comboM(u,R.combo)*(cr?B.crit+u.g.critd:1)*(D.bnd>0?1.4:1);b.d0+=v;tiro(Net.me,t.id,u.el!='n'?u.el:'L',g,n);fere(t.id,v,cr);if(u.rn.includes('eco')&&Math.random()<.2)setTimeout(()=>D&&vivos().length&&fere(t.id,v*.4),160);const sd=u.g.leech+(u.rn.includes('sede')?.06:0);if(sd)cura(v*sd,1)}
 else{fxA('defende',Net.me,{g});Au.nz(Au.t,.08,.14,'bandpass',2600)}tela()}
function erra(n){note(n,0);if(!D)return;D.combo=0;const b=n.bar;if(b.meta.tp=='A')return;const t=alvoD();if(!t)return;const u=eu();leva(t.at*(b.meta.tp=='F'?BAL.duelo.furia:1)*(1+.35*(vivos().length-1))*couro(u)*(u.rn.includes('peso')?1.1:1)/Math.max(1,b.n),t)}
function termina(b){if(!D||D.fim)return;const u=eu(),B=BAL.duelo,a=b.n?b.q/b.n:1,tp=b.meta.tp,t=alvoD();D.ac.push(a);D.bar=b.i+D.i0;if(D.pro>0&&tp!='A')D.pro--;if(D.bnd>0)D.bnd--;if(u.ps.sregen)cura(u.max*u.ps.sregen);if(a>=.98&&b.n&&u.rn.includes('alma'))cura(u.max*.02);
 if(tp=='A'){if(a>=.9&&Math.random()<(u.ps.poc||0)*2+(u.rn.includes('praga')?.3:0))poe('ven');Net.send('dl',{k:'bar',id:D.id,i:D.bar,a:+a.toFixed(2),d:Math.round(b.d0),t:t&&t.id});if(!D.cli)soma(Net.me,D.bar,a,b.d0);if(D.sol>=100&&a>=.55&&t)solo()}
 else if(t){leva(t.at*(tp=='F'?B.furia:1)*B.passa*couro(u),t);if(D&&a>=.95&&b.n){if(u.rn.includes('muro')){D.esc+=Math.round(u.max*.05);fxA('escudo',Net.me)}if(u.ps.refl)fere(t.id,t.at*u.ps.refl*2);txt(P.x,P.y-46,'Defesa perfeita','#a8d8ff')}
  if(D&&a<.45&&Math.random()<B.sangra*(tp=='F'?1.6:1)&&!(P.d.sang>0)){abreFerida(70);UI.toast('Você está sangrando. Use uma bandagem: o cheiro atrai o que caça.','#ff7a7a')}}
 if(D&&!D.cli&&D.ven>0){D.ven--;const v=alvoD();if(v)fere(v.id,v.max*.025*(1+(u.ps.dotp||0)),0,'sangra')}
 // aprende com o desempenho a cada 4 compassos
 if(D&&D.ac.length%4==0){const m=D.ac.slice(-4).reduce((s,v)=>s+v,0)/4*100;learnBy(m);D.lv0=lvl0()+(foes()[0].boss?1:0)}R.notes=R.notes.filter(n=>n.bar.i>b.i-3);R.bars=R.bars.filter(q=>q.i>b.i-3);if(D)tela()}
const eu=()=>{const u=D.S.u.find(q=>q.id==Net.me);u.hp=P.d.hp;return u};
const poe=k=>{if(D[k]==null)D[k]=0;D[k]=3;fxA('cond','m0',{c:'#e0405a'});txt(ex(),P.y-60,'ferida aberta','#ff7a8a')};
/* ---------- dano ---------- */
function fere(id,v,cr,tp){if(!D||D.fim)return;const u=foes().find(q=>q.id==id);if(!u||u.hp<=0)return;u.hp=Math.max(0,u.hp-v);D.dano+=v;const[x,y]=posU(id);D.flash[id]=tick+.14;if(v>=1)txt(x+rnd(-10,10),y-HU(id)*.7,Math.round(v),cr?'#ffe45c':tp?'#ff7a8a':'#fff0d0',cr);if(cr){shake=Math.max(shake,6);bate(eu().el!='n'?eu().el:'L',id,0,1)}const f=faseDe(foes().reduce((a,q)=>a+q.hp,0),foes().reduce((a,q)=>a+q.max,0));if(f>D.fase){D.fase=f;marcaFase(f);UI.big(['','Ferido','Desesperado'][f]);Au.fx('roar');vozB(u,.5);shake=10;CLARAO={t:tick,c:'#ff3a2a'}}
 if(u.hp<=0){fxA('ko',id);Au.fx('ko');shake=12;const[a,b]=posU(id);burst(a,b-20,EL[u.el][1],40,130);if(!D.cli)conta();if(!vivos().length&&!D.cli)vence()}}
function leva(v,t){if(!D||D.fim)return;const u=eu();v=Math.max(1,Math.round(v*(D.pro>0?.3:1)));if(D.esc>0){const e=Math.min(D.esc,v);D.esc-=e;v-=e;txt(P.x+10,P.y-44,'escudo','#9fd0ff');if(v<=0)return}P.d.hp-=v;D.rec+=v;P.hurt=.34;D.flash[Net.me]=tick+.14;shake=Math.max(shake,5);Au.fx('hurt');txt(P.x+rnd(-8,8),P.y-34,v,'#ff6a6a',v>u.max*.15);bate(t.el,Net.me,0);
 if(P.d.hp<=0){if(u.ps.last&&!D.uso){D.uso=1;P.d.hp=Math.round(u.max*.25);txt(P.x,P.y-52,'Segundo fôlego!','#ffcf6b',1);Au.fx('lvl')}else{P.d.hp=0;cai()}}UI.hud()}
function cura(v,q){const m=stats().hp;P.d.hp=Math.min(m,P.d.hp+v);if(!q&&v>=1)txt(P.x,P.y-40,'+'+Math.round(v),'#8fe3a0')}
function abreFerida(s){const u=heroUnit(P.d,'x','');P.d.sang=Math.max(P.d.sang||0,s*(1-(u.ps.sang||0)))}
/* ---------- Solo: enche com as notas certas e sai sozinho no fim de um ataque bem tocado ---------- */
function solo(){const u=eu(),c=u.cls;D.sol=0;const v=forca(u,alvoD())*BAL.duelo.soloDano*(1+(u.ps.solop||0))*(c=='guerreiro'?1.45:1);Net.send('dl',{k:'solo',id:D.id,c,d:Math.round(v)});faz(Net.me,c);setTimeout(()=>{if(!D)return;const t=alvoD();if(t){bate(t.wk.includes(u.el)&&u.el!='n'?u.el:{guerreiro:'n',curandeiro:'L',paladino:'L',assassino:'S',bardo:'R',druida:'N'}[c]||'L',t.id,1,1);fere(t.id,v,1);if(!D||D.fim)return;if(c=='assassino'||c=='druida')poe('ven')}if(c=='druida')P.d.sang=0},2300)}
function faz(id,c){const q=D.S.u.find(z=>z.id==id);if(!q)return;cortina(id,CLS[c].rn.replace('Solo: ','').toUpperCase(),{guerreiro:'F',curandeiro:'L',paladino:'L',assassino:'S',bardo:'R',druida:'N'}[c],1);setTimeout(()=>D&&!D.fim&&harmonia(id,{guerreiro:'F',curandeiro:'L',paladino:'L',assassino:'S',bardo:'R',druida:'N'}[c]),760);const B=D;setTimeout(()=>{if(D!==B)return;if(c=='curandeiro')cura(stats().hp*.28);if(c=='paladino'){D.pro=3;fxA('escudo',Net.me)}if(c=='bardo')D.bnd=5},2300)}
/* ---------- banda: soma dos acertos do mesmo compasso ---------- */
function soma(id,i,a,d){const q=D.por[i]||(D.por[i]={});q[id]={a,d};const L=Object.values(q),n=D.S.u.filter(z=>z.side=='h'&&z.hp>0).length;if(n>1&&L.length==n&&!q.ok&&L.every(z=>z.a>=BAL.duelo.sintMin)){q.ok=1;const v=L.reduce((s,z)=>s+z.d,0)*(BAL.duelo.sint+(eu().ps.coro||0));sintonia();Net.send('dl',{k:'sin',id:D.id});const t=alvoD();if(t)setTimeout(()=>D&&fere(t.id,v,1),350)}delete D.por[i-6];if(D)conta()}
function sintonia(){UI.grade('SINTONIA','#8fe3ff','a banda acertou junto');Au.fx('perf');for(const u of D.S.u)if(u.side=='h'&&u.hp>0&&alvoD())lanca('L',u.id,alvoD().id,1);setTimeout(()=>D&&alvoD()&&bate('L',alvoD().id,1),420)}
const conta=()=>Net.list().length&&Net.send('dl',{k:'hp',id:D.id,h:foes().map(q=>Math.round(q.hp))});
function joinDuel(p){if(D||R.on)return;Net.send('dl',{k:'quero',to:p.id})}
Net.on('dl',(d,p)=>{if(!running||!d)return;
 if(d.k=='ini'){p.duel=d;if(!(Math.hypot(d.x-P.x,d.y-P.y)<270)||D||P.sit||inDun(d.y>>4)!=inDun(P.y>>4))return UI.toast((p.s?.n||'Alguém')+' está lutando. Chegue perto e aperte E para tocar junto.','#ffb0a0');return entraD(d,p)}
 if(d.k=='vem'&&d.to==Net.me)return entraD(d,p);
 if(!D)return;
 if(d.k=='quero'&&d.to==Net.me&&!D.cli){const c=canto();return Net.send('dl',{k:'vem',to:p.id,id:D.id,x:Math.round(P.x),y:Math.round(P.y),u:foes(),b:c,fb:D.fb,tp:D.tp})}
 if(d.id!=D.id)return;
 if(d.k=='sou'){const s=p.s||{},n=allies().length;if(D.S.u.some(q=>q.id==p.id))return;D.S.u.push({id:p.id,side:'h',name:String(s.n||'?').slice(0,16),cls:CLS[d.c]?d.c:'bardo',look:s.k,inst:s.i,lvl:s.l,hp:1,max:1,el:'n'});if(!D.cli){for(const m of foes()){const f=1+BAL.duelo.banda/(1+n*BAL.duelo.banda);m.max*=f;m.hp*=f}Net.send('dl',{k:'eq',id:D.id,m:foes().map(q=>Math.round(q.max))});conta()}UI.toast((s.n||'Alguém')+' entrou na música','#8fe3c8');if(!d.r)Net.send('dl',{k:'sou',id:D.id,c:P.d.cls,r:1});return tela()}
 if(d.k=='bar'){const a=D.S.u.find(q=>q.id==p.id);if(!a)return;const t=foes().find(q=>q.id==d.t)||alvoD();if(t&&d.a>.2)lanca(BST[t.k]&&a.inst=='d'?'R':'L',p.id,t.id,d.a>=.9);if(!D.cli&&t){const v=clamp(+d.d||0,0,(BAL.duelo.dano[0]+(a.lvl||1)*6+90)*3);setTimeout(()=>{if(D){fere(t.id,v);if(D&&!D.fim)soma(p.id,d.i|0,clamp(+d.a||0,0,1.1),v)}},300)}return}
 if(d.k=='solo'&&CLS[d.c]){faz(p.id,d.c);if(!D.cli){const v=clamp(+d.d||0,0,2400);setTimeout(()=>D&&alvoD()&&fere(alvoD().id,v,1),2300)}return}
 if(d.k=='sin')return sintonia();
 if(d.k=='fa'&&Array.isArray(d.q)&&p.id==D.owner)return void D.fb.push([d.q[0]|0,clamp(d.q[1]|0,0,2)]);
 if(d.k=='eq'&&D.cli){foes().forEach((q,i)=>{if(+d.m[i]>0)q.max=+d.m[i]});return}
 if(d.k=='hp'&&D.cli&&p.id==D.owner){foes().forEach((q,i)=>{const v=+d.h[i];if(!(v>=0))return;const b=q.hp;q.hp=v;if(b>0&&v<=0)fxA('ko',q.id)});const f=faseDe(foes().reduce((a,q)=>a+q.hp,0),foes().reduce((a,q)=>a+q.max,0));if(f>D.fase){D.fase=f;UI.big(['','Ferido','Desesperado'][f]);shake=8}return tela()}
 if(d.k=='sai'){D.S.u=D.S.u.filter(q=>q.id!=p.id);if(p.id==D.owner){if(d.novo==Net.me){D.cli=0;D.owner=Net.me;UI.toast('A luta agora é com você','#ffcf6b')}else if(d.novo)D.owner=d.novo;else return fecha()}return tela()}
 if(d.k=='fim'&&D.cli&&p.id==D.owner)vence(1)});
function entraD(d,p){if(D||!Array.isArray(d.u)||!d.b)return;if(R.on)R.stop();const U=d.u.slice(0,3).filter(q=>q&&(q.boss||q.reg||BST[q.k]||q.k=='gatuno')).map(q=>({...monstro({k:q.k,lvl:clamp(q.lvl|0,1,60),boss:q.boss,reg:q.reg,seed:q.seed|0,name:String(q.name||'').slice(0,40),inf:q.inf,mut:q.mut},q.id),hp:+q.hp||1,max:+q.max||1}));if(!U.length)return;for(const q of U)seen(q.k);P.x=d.x-18+rnd(-4,4);P.y=d.y+(Net.me<p.id?22:-22);if(W.solid(P.x>>4,P.y>>4)){P.x=d.x;P.y=d.y}
 const t=U[0],tp=clamp(+d.tp||1,.5,1.5),fb=Array.isArray(d.fb)?d.fb.slice(0,3):[],bm=clamp(MELO(songDe(t)).bpm*tp*[1,1.07,1.15][fb.length?fb[fb.length-1][1]:0]*(t.boss||t.reg?1.04:1),44,150),c=4*60/bm;abre({id:d.id,owner:p.id,cli:1,m:{...t,x:P.x+100,y:P.y},ms:[],i0:d.b.i|0,fb,tp},U,{lead:Math.max(.05,(+d.b.f||4)-.09-c)});Net.send('dl',{k:'sou',id:D.id,c:P.d.cls})}
/* ---------- fim ---------- */
function vence(cli){if(!D||D.fim)return;D.fim=1;const B=D,a=B.ac.length?B.ac.reduce((s,v)=>s+v,0)/B.ac.length*100:0,q=Math.min(100,a);if(!cli)Net.send('dl',{k:'fim',id:B.id});R.stop();CLARAO={t:tick,c:'#ffffff'};shake=14;Au.fx('crit');for(const u of foes()){u.hp=0;if(!B.fx.some(f=>f.k=='ko'&&f.id==u.id))fxA('ko',u.id)}const g=gradeOf(q);setTimeout(()=>{if(D!==B)return;UI.grade(BAL.grade[g].n,BAL.grade[g].c,Math.round(q));P.joy=1.6},500);
 const L=foes().map((u,i)=>B.ms[i]||{k:u.k,lvl:u.lvl,boss:u.boss,reg:u.reg,seed:u.seed,mut:u.mut,inf:u.inf});if(P.d.best[L[0].k])anota(L[0].k,1,q);setTimeout(()=>{if(D!==B)return;fecha();for(const m of L){m.dead=true;endWin(m,L.length)}save()},2100)}
// quem cai deixa a luta para o resto da banda
function larga(){const v=allies().find(q=>q.hp>0);Net.send('dl',{k:'sai',id:D.id,novo:!D.cli&&v?v.id:0});return v}
function cai(){const B=D;B.fim=1;larga();R.stop();fecha();die()}
function fugir(){if(!D||D.fim||D.t<2.2)return;const t=alvoD(),u=eu(),m=D.ms;if(D.m.boss&&D.m.idol&&!D.cli)for(const q of m)q.dead=true;const n=t?Math.round(t.at*BAL.duelo.fuga*2*couro(u)*(1-(u.ps.esc||0))):0;const B=D;D.fim=1;const v=larga();R.stop();fecha();P.d.hp-=n;P.hurt=.34;txt(P.x,P.y-34,'-'+n,'#ff6a6a',1);if(P.d.hp<=0){P.d.hp=0;return die()}P.inv=2.4;P.vx=-260;for(const q of m){if(v)q.dead=true;else if(!q.boss){q.dead=false;q.stun=2.6;q.st='caca';q.al=1.1;q.x=P.x+70;q.y=P.y;if(!mobs.includes(q)&&!q.reg)mobs.push(q)}}UI.toast('Você escapou. Quebre a linha de visão e se esconda.','#ffd27a');UI.hud()}
function fecha(){D=null;P.inv=Math.max(P.inv||0,1.6);$('#bt').hidden=true;$('#bt').innerHTML='';Trk.set(null);document.body.classList.remove('duelon');UI.hud()}
const Bt={abort(){if(D){R.stop();fecha()}},
 key(e){if(e.code=='Escape'){fugir();return true}const n=+(e.code.match(/^Digit([1-4])$/)||[])[1];if(n&&!e.repeat){usaD(ITD[n-1]);return true}return false}};
const ITD=['pocao','bandagem','tonico','fumaca'];
function usaD(k){if(!D||D.fim||!(P.d.inv[k]>0)||D.cdi>tick)return;P.d.inv[k]--;D.cdi=tick+3;Au.fx('pick');const h=1+eu().g.heal;if(k=='pocao')cura(stats().hp*.35*h);if(k=='bandagem'){P.d.sang=0;cura(stats().hp*.1*h)}if(k=='tonico'){D.sol=Math.min(100,D.sol+45);P.d.san=Math.min(100,P.d.san+30)}if(k=='fumaca'){fumo(P.x+50,P.y);return fugir()}tela();UI.hud()}
function duelTick(dt){if(!D)return;D.t+=dt;if(D.cli){const p=Net.peers[D.owner];if(!p||performance.now()-p.seen>12000){UI.toast('A conexão com quem começou a luta caiu','#ff9a8a');Bt.abort()}}}
document.addEventListener('visibilitychange',()=>{if(!Au.ctx||!running)return;if(document.hidden){if(R.on&&!Net.list().length)Au.ctx.suspend()}else if(Au.ctx.state=='suspended')Au.ctx.resume()});
/* ---------- tela ---------- */
function tela(){const e=$('#bt');if(!D||!e)return;e.hidden=false;document.body.classList.add('duelon');const t=alvoD()||foes()[0],u=eu(),h=stats().hp,s=JSON.stringify([D.id,foes().map(q=>q.id),allies().map(q=>q.id+q.name),ITD.map(k=>P.d.inv[k]||0),D.nm]);
 if(e.sig!=s||!e.firstChild){e.sig=s;e.innerHTML=`<div id="dlm"><div class="row"><b id="dln"></b><span id="dlf" class="dim"></span></div><div class="dlb"><i></i><u></u><em style="left:28%"></em><em style="left:62%"></em></div><div id="dls" class="dim"></div></div><div id="dlh"><div class="row"><b>${esc(P.name)}</b><span class="sp"></span><span id="dlv"></span></div><div class="dlb me"><i></i></div><div class="dlb so"><i></i><span>Solo</span></div><div id="dlc"></div>${allies().map(a=>`<div class="dla" style="--c:${CLS[a.cls].c}">♪ ${esc(a.name)}</div>`).join('')}</div><div id="dli">${ITD.map((k,i)=>`<button data-u="${k}" ${P.d.inv[k]>0?'':'disabled'} data-tip="${ITEM[k]}|${['Recupera 35% da vida','Estanca a ferida','Carrega 45% do Solo','Some e foge sem perseguição'][i]}"><kbd>${i+1}</kbd><i data-ic="${k}" data-sz="30"></i><span>${P.d.inv[k]||0}</span></button>`).join('')}<button data-u="esc" data-tip="Fugir|O monstro acerta você na saída"><kbd>Esc</kbd>Fugir</button></div>`;UI.icons(e);e.onclick=v=>{const b=v.target.closest('[data-u]');if(b){b.blur();b.dataset.u=='esc'?fugir():usaD(b.dataset.u)}}}
 $('#dln').textContent=t.name+' · '+t.lvl;$('#dln').style.color=EL[t.el][1];$('#dlf').textContent=(foes().length>1?vivos().length+' de '+foes().length+(t.wk?' · ':''):'')+(t.wk?'fraco: '+[...t.wk].map(k=>EL[k][0]).join(', '):'');$('#dls').textContent='♪ '+D.nm+(D.fase?' · '+['','mais rápido','no limite'][D.fase]:'');const A0=foes().reduce((a,q)=>a+q.hp,0)/foes().reduce((a,q)=>a+q.max,0)*100;$('#dlm .dlb i').style.width=$('#dlm .dlb u').style.width=clamp(A0,0,100)+'%';$('#dlv').textContent=Math.ceil(Math.max(0,P.d.hp))+'/'+h+(D.esc>0?' +'+D.esc:'');$('#dlh .me i').style.width=clamp(P.d.hp/h*100,0,100)+'%';$('#dlh .so i').style.width=D.sol+'%';$('#dlh .so').classList.toggle('ok',D.sol>=100);$('#dlc').textContent=(P.d.sang>0?'sangrando ':'')+(D.pro>0?'muralha ':'')+(D.bnd>0?'crescendo ':'')}
/* ---------- palco ---------- */
function gesto(id){const k=D.fx.find(f=>f.k=='ko'&&f.id==id);if(k)return{an:'morte',q:(tick-k.t0)/1.15};const o=D.off[id],u=o?(tick-o.t)/.62:9;if(D.flash[id]>tick-.12)return{an:'dor',q:0};if(u<1)return{an:'atk',q:u};return{}}
const offX=id=>{const o=D.off[id];if(!o)return 0;const u=(tick-o.t)/.5;return u>1?0:Math.sin(u*Math.PI)*-44};
function drawBattle(x,L,t){for(const u of foes()){const ko=D.fx.find(f=>f.k=='ko'&&f.id==u.id);if(u.hp<=0&&!ko)continue;const[X0,Y]=posU(u.id),X=X0+offX(u.id),fl=D.flash[u.id]>tick,al=ko?clamp((1.6-(tick-ko.t0))/.5,0,1):1,an=gesto(u.id);if(al<=0)continue;L.push([Y+3,3,X,Y,()=>{x.globalAlpha=al;const T=t*(1+D.fase*.35);if(u.boss)bossDraw(x,u.seed||0,X,Y+4,T,fl?'white':'',an);else if(u.k=='gatuno')thief(x,X,Y+4,{id:'dt'+u.id,vx:-1,vy:0,z:1.35,st:'idle'},T);else mob(x,u.reg?'regente':u.k,X,Y+4,T,{h:u.reg?66:MOBH(u.k)*(MOBH(u.k)>54?1.15:1.4),fx:fl?'white':'',al,tint:tintOf(u),...an});x.globalAlpha=1},{r:u.boss?34:17}])}
 for(const u of allies()){const[X,Y]=posU(u.id);L.push([Y+2,3,X,Y,()=>hero(x,X,Y+4,{key:heroKey(u.look||{},u.inst||'a'),dir:'r',t,id:'b'+u.id,vx:0,vy:0,dist:0,st:'play',inst:u.inst||'a',beat:t*1.6,playing:true,kit:u.inst=='d'}),{name:u.name,c:'#8fe3c8',h:42,r:9}])}}
function battleFx(x){const t=tick;x.lineCap='round';D.fx=D.fx.filter(f=>t-f.t0<1.7);x.globalCompositeOperation='lighter';for(const f of D.fx){const[X,Y]=posU(f.id),h=HU(f.id),u=Math.max(0,t-f.t0);
  if(f.k=='escudo'&&u<.9){const al=1-u/.9,R0=18+Math.min(1,u*5)*6;x.globalAlpha=al*.8;x.strokeStyle='#bfe0ff';x.lineWidth=1.8;x.beginPath();for(let i=0;i<=6;i++){const a=i/6*TAU+.52;x[i?'lineTo':'moveTo'](X+Math.cos(a)*R0,Y-14+Math.sin(a)*R0*1.1)}x.stroke();x.globalAlpha=al*.22;x.fillStyle='#8ac0ff';x.fill()}
  if(f.k=='cond'&&u<.8){x.globalAlpha=(1-u/.8)*.9;x.drawImage(A.glow(f.c),X-24,Y-h*.6-24,48,48)}
  if(f.k=='defende'&&u<.3){x.strokeStyle=f.g==3?'#ffe9a8':'#a8d8ff';x.globalAlpha=1-u/.3;x.lineWidth=2.4;x.beginPath();x.arc(X+12,Y-14,11+u*30,-1,1);x.stroke();x.lineWidth=1;x.beginPath();x.arc(X+14,Y-14,15+u*36,-.8,.8);x.stroke()}
  if(f.k=='ko'&&u<.9)for(let i=0;i<9;i++){x.globalAlpha=1-u/.9;x.drawImage(A.glow('#b9a4ff'),X+Math.sin(i*3)*16-5,Y-u*56-i*4-5,10,10)}}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
/* ---------- treino: notas por velocidade, para o caderno ---------- */
const VELS=[.7,.85,1],melhor=k=>P.d.best[k]||(P.d.best[k]={s:WM.data.day,b:0,w:0}),dominio=k=>((P.d.best[k]||{}).tr||[0,0,0]);
function anota(k,v,q){const b=melhor(k),r=v*(P.d.tempo||1),i=r>=.97?2:r>=.82?1:0;b.tr=b.tr||[0,0,0];b.tr[i]=Math.max(b.tr[i],Math.round(q));b.pr=(b.pr||0)+1;return i}
