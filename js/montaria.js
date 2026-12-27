'use strict';
/* ================= MONTARIAS: quem domina a melodia de um bicho grande ou alado pode subir nele =================
   tipo: chao, agua (nada e anda) ou voo (passa por cima de tudo); segundo numero: velocidade em relacao a sua corrida */
BAL.monta={lobo:['chao',1.6],oco:['chao',1.55],invernal:['chao',1.95],fagorro:['chao',1.7],fagnarok:['chao',2.05],ramalude:['chao',1.55],carvalira:['chao',1.6],lebrumbo:['chao',1.85],unicornio:['chao',1.95],aranha:['chao',1.6],escorpiao:['chao',1.45],sapabade:['agua',1.45],quartzarca:['chao',1.3],
 marulho:['agua',1.65],baritono:['agua',1.9],coruja:['voo',1.7],cronocoruja:['voo',2.1],lumiaria:['voo',1.85],morcego:['voo',1.9],medusa:['voo',1.5],tempestusa:['voo',1.8],olho:['voo',1.7],devorador:['voo',1.75]};
Object.assign(BAL,{montaNota:70,montaAm:20});
// altura da sela em relacao ao bicho e deslocamento para a frente
const SELA={oco:[.62,0],lobo:[.76,-1],invernal:[.74,0],fagorro:[.72,0],fagnarok:[.68,0],ramalude:[.62,0],carvalira:[.6,0],lebrumbo:[.74,0],unicornio:[.62,0],aranha:[.74,2],escorpiao:[.6,3],sapabade:[.78,2],quartzarca:[.86,2],marulho:[.62,2],baritono:[.6,3],coruja:[.8,2],cronocoruja:[.78,3],lumiaria:[.62,2],morcego:[.62,1],medusa:[.9,0],tempestusa:[.86,0],olho:[.94,0],devorador:[.74,2]};
const ASAS=['coruja','cronocoruja'],altM=k=>Math.max(42,MOBH(k)*1.28),voando=()=>!!(P.mt&&P.mt.alt>8);
const solidM=World.prototype.solid;
World.prototype.solid=function(x,y,who){if(who=='voo')return false;if(who=='agua'){if(this.g(x,y)==0&&!this.o(x,y))return false;who='jump0'}return solidM.call(this,x,y,who)};
function velMonta(g,walk){const M=P.mt,b=97*M.v*(1+(P.d.buffs.speed?P.d.buffs.speed.v:0));if(walk&&M.t!='voo')return b*.45;if(P.dash>.5)return b*1.5;if(M.t=='voo')return b*(M.alt>8?1:.4);if(M.t=='agua')return b*(g==0?1.15:.8);return b*lerp(1,TERR[g]||1,.5)}
const podeM=()=>P.d.eq.filter(c=>c.f>0&&BAL.monta[c.k]);
function montar(){if(P.mt)return desmonta();if(D||DM||R.on||UI.open||P.act||P.sit||P.z>0||fd>0)return;if(inDun(P.y>>4))return UI.toast('Aqui dentro é baixo demais para montar','#ffb45a');if(naCid(P.x>>4,P.y>>4))return UI.toast('Em Refrão, monte do lado de fora do portão','#ffb45a');
 const L=podeM();if(!L.length)return UI.toast(P.d.eq.some(c=>BAL.monta[c.k])?'Sua montaria está desmaiada':'Ninguém na equipe aguenta seu peso. Lobos, cervos, corujas e medusas aguentam.','#ffb45a');
 const c=L.find(c=>c.id==P.d.mtk)||L.find(c=>dominio(c.k)[2]>=BAL.montaNota&&c.am>=BAL.montaAm)||L[0];if(c.am<BAL.montaAm)return UI.toast(nomeC(c)+' ainda não confia tanto. Amizade '+Math.round(c.am)+' de '+BAL.montaAm+': faça carinho e lute ao lado dela.','#ffb45a');
 if(dominio(c.k)[2]<BAL.montaNota)return UI.dialog('Montar em '+nomeC(c),'Ela só deixa subir quem toca a melodia dela inteira, na velocidade cheia. Tire '+BAL.montaNota+' ou mais.','Melhor nota até agora: '+(dominio(c.k)[2]||'nenhuma')+'. Se estiver difícil, treine mais devagar no Bestiário (N).',[['Tocar agora',()=>{UI.act.trein(c.k,'1')}],['Treinar devagar',()=>{UI.bk=c.k;UI.show('best')}]],beastC({k:c.k},120));
 sobe(c)}
function sobe(c){const[t,v]=BAL.monta[c.k];P.mt={id:c.id,k:c.k,t,v,alt:0,r:P.dir!='l',ps:0,s:0};P.d.mtk=c.id;P.d.mnt=(P.d.mnt||0)+1;buildSel=null;P.sel=-1;Au.fx('hop');Bt.voz({k:c.k,lvl:c.l},.3);burst(P.x,P.y,EL[BST[c.k].el][1],16,50);if(P.d.mnt<4)UI.toast(t=='voo'?'Voe por cima de árvores, muros e água. Z pousa.':t=='agua'?'Ela nada: atravesse rios e lagos. Z desce.':'Mais rápida que a sua corrida. Z desce.','#8fe3c8');step();UI.hud()}
function chaoLivre(){const s=(a,b)=>W.solid(a>>4,(b-3)>>4)||W.solid(a>>4,(b+4)>>4)||W.solid((a-5)>>4,b>>4)||W.solid((a+4)>>4,b>>4)||W.g(a>>4,b>>4)==0;if(!s(P.x,P.y))return[P.x,P.y];for(let r=5;r<=44;r+=4)for(let a=0;a<18;a++){const X=P.x+Math.cos(a/18*TAU)*r,Y=P.y+Math.sin(a/18*TAU)*r;if(!s(X,Y))return[X,Y]}return null}
function desmonta(ja){const M=P.mt;if(!M)return true;const q=chaoLivre();if(!q&&!ja){UI.toast(M.t=='voo'?'Não dá para pousar aqui':'Não dá para descer aqui','#ffb45a');return false}if(M.t=='voo'&&M.alt>3&&!ja){M.desce=q;return true}
 const[x,y]=q||[P.jx||P.x,P.jy||P.y];P.x=x;P.y=y;P.mt=null;P.cr=.2;P.sq=.8;Au.fx('land');if(Fo){Fo.x=x-20;Fo.y=y+6}UI.hud();return true}
function montaTick(dt){const M=P.mt;if(!M)return;const c=P.d.eq.find(q=>q.id==M.id);if(D||DM||P.sit||!c||c.f<=0||c.k!=M.k||inDun(P.y>>4)||fd>.5||naCid(P.x>>4,P.y>>4)&&M.t!='voo')return desmonta(1);
 if(M.t=='voo'){if(M.desce){P.x=lerp(P.x,M.desce[0],Math.min(1,dt*7));P.y=lerp(P.y,M.desce[1],Math.min(1,dt*7));M.alt-=dt*90;if(M.alt<=1){P.x=M.desce[0];P.y=M.desce[1];return desmonta(1)}}else M.alt=lerp(M.alt,34,Math.min(1,dt*2.6))}
 if(Math.abs(P.rvx||0)>8)M.r=P.rvx>0;M.ps+=(P.dist||0);const pas=M.t=='voo'?58:26;if(M.ps>pas){M.ps=0;M.s^=1;if(M.t=='voo')Au.nz(Au.t,.22,.1,'bandpass',420,Au.sfx,.8);else if(W.g(P.x>>4,P.y>>4)==0)splash(P.x,P.y);else{Au.fx('land');for(let i=0;i<4;i++)parts.push({x:P.x+rnd(-8,8),y:P.y+4,vx:-P.rvx*.15+rnd(-12,12),vy:rnd(-20,-6),c:stepCol(),l:.4,g:0})}}
 if(P.mv&&Math.random()<dt*16){const y=P.y-M.alt-rnd(4,20);parts.push({x:P.x-Math.sign(P.rvx||0)*14+rnd(-6,6),y,vx:-P.rvx*.2,vy:rnd(-8,8),c:EL[BST[M.k].el][1],l:.5,g:0,z:1.2})}}
// bicho, cavaleiro e sombra. Quem voa e desenhado por cima de tudo que esta perto
function desenhaMonta(L,x,t,o){const H=altM(o.k),[f,dx]=SELA[o.k]||[.7,0],vo=(BAL.monta[o.k]||[])[0]=='voo',b=vo?Math.sin(t*4.2)*1.8:o.mv?Math.abs(Math.sin(t*11))*1.6:0,y=o.y+4-o.al-(o.z||0)-b,s=o.r?1:-1;
 L.push([o.y+4,3,o.x,o.y,()=>{},{r:Math.max(6,13-o.al*.12)}]);
 L.push([o.y+5+(o.al>8?90:0),3,o.x,o.y-o.al,()=>{mob(x,o.k,o.x,y,t,{r:o.r,h:H,mv:o.mv||vo,...(ASAS.includes(o.k)&&o.al>8?{an:'atk',q:.3+.28*Math.sin(t*9)}:{})});hero(x,o.x+dx*s,y-H*f+4.4,{key:o.key,dir:o.r?'r':'l',t,id:o.id,vx:o.vx||0,vy:o.vy||0,dist:0,st:'monta',inst:o.inst})},{name:o.name,c:o.c,h:H*f+34,r:0}])}
