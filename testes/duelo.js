// regras da batalha tocada: node testes/duelo.js
const {t,fim}=require('./base');Object.assign(globalThis,require('../js/balance.js'));const F=require('../js/ficha.js');
const mk=(l,cls='guerreiro',at={},x={})=>F.heroUnit({lvl:l,cls,inst:'g',attr:at,tree:{},gear:{},buffs:{},dom:{},...x},'x','T');
// luta inteira, nota por nota: ac = fracao de notas certas
function luta(l,ac,k,x={}){const u=mk(l,'guerreiro',x.at),m=F.monstro({k,lvl:l,...x.m},'m0'),C=chefeDe(m),N=4;let hp=u.max,c=0,b=0,v=m.hp,e=0,qb=0;while(v>0&&hp>0&&b<200){const tp=b<2?'A':m.pad[(b-2)%m.pad.length];b++;let h=0;for(let i=0;i<N;i++){e+=ac;const ok=e>=1-1e-9;if(ok){e-=1;h++;c++;if(tp=='A'){if(F.gastaGuarda(u,m,2))qb++;v-=F.forca(u,m)/N*.9*F.comboM(u,c)}}else{c=0;if(tp=='D'||tp=='F')hp-=m.at/N*(tp=='F'?BAL.duelo.furia:1)*F.couro(u)}}
 if(tp=='D'||tp=='F')hp-=m.at*(tp=='F'?BAL.duelo.furia:1)*BAL.duelo.passa*F.couro(u);if(tp=='S'){const r=C.fim(h/N,0);if(h/N<.5)hp-=m.at*.35*F.couro(u);if(r.quebra&&m.gd>0){m.gd=0;m.ab=3;qb++}}if(tp=='A'&&m.ab>0&&--m.ab==0&&m.gdm)m.gd=m.gdm*.6}return{b,hp:hp/u.max,v,qb}}
for(const l of[1,5,12,20,30]){const a=luta(l,.8,'murmurador'),z=luta(l,.8,'murmurador',{at:{pot:(l-1)*3}}),r=luta(l,.45,'murmurador'),p=luta(l,.12,'murmurador'),g=luta(l,.8,'golem'),c=[0,1,2,3,4,5].map(s=>luta(l,.8,'boss',{m:{boss:1,name:'c',seed:s},at:{vida:l-1,def:l-1,pot:l-1}}));
 console.log('nv',l,'| bom',a.b,'comp',(a.hp*100|0)+'%','| com pontos',z.b,'| iniciante',r.b,(r.hp*100|0)+'%','| quase nada',p.b,(p.hp*100|0)+'%','| golem',g.b,'| chefes',c.map(q=>q.b+'/'+(q.hp*100|0)+'%').join(' '));
 t('luta comum dura '+l,a.b>=6&&a.b<=22);t('quem toca bem vence '+l,a.hp>.35);if(l<=20)t('iniciante vence comum '+l,r.v<=0);t('quem quase nao acerta morre '+l,p.hp<=0);t('golem demora mais '+l,g.b>a.b);
 c.forEach((q,s)=>{t('chefe '+s+' longo '+l,q.b>=16&&q.b<=75);t('chefe '+s+' possivel '+l,q.v<=0);t('chefe '+s+' perde a guarda '+l,q.qb>0)})}
// defesa, resistencia, guarda e fraquezas
{const u=mk(10),a=F.monstro({k:'golem',lvl:10},'a'),b=F.monstro({k:'enxame',lvl:10},'b'),se=m=>({...m,gd:0,ab:0});t('defesa corta dano',F.forca(u,se(a))<F.forca(u,se(b))*.95);t('defesa nunca zera',F.forca(u,a)>F.forca(u,{wk:''})*.35);t('golem tem guarda',a.gdm==60&&b.gdm==0);
 const c={...a};let n=0;while(!F.gastaGuarda(u,c,3)&&n<99)n++;t('guarda quebra em 12 notas perfeitas',n+1==12);t('aberto toma mais',F.forca(u,c)>F.forca(u,{...c,ab:0}));u.el='F';const r=F.monstro({k:'ramalude',lvl:5},'m');t('fraqueza ajuda',F.forca(u,r)>F.forca({...u,el:'n'},r));u.el='N';t('resistencia atrapalha',F.forca(u,r)<F.forca({...u,el:'n'},r));
 for(const k of Object.keys(BST))t('tem fraqueza '+k,F.monstro({k,lvl:3},'m').wk.length>0);t('Puro cai com Trovao',F.fracoDe('n')=='R');t('Trovao cai com Praga',F.fracoDe('R')=='N')}
// imbuicao e conjunto da lua
{const b={slot:'inst',st:{atk:10},lvl:5,rar:1,plus:0,el:'F'},u0=mk(5,'bardo',{},{gear:{inst:b}}),u1=mk(5,'bardo',{},{gear:{inst:{...b,imb:3}}});t('imbuicao soma elemento',u1.g.elem>u0.g.elem+.2);const L=n=>mk(5,'bardo',{},{gear:Object.fromEntries(['inst','manto','amuleto'].slice(0,n).map(s=>[s,{slot:s,st:{},plus:0,lua:1}]))});t('duas pecas da lua dao dano',L(2).g.dmg>=.1&&L(1).g.dmg==0);t('tres pecas dao roubo de vida',L(3).g.leech>=.04&&L(2).g.leech==0)}
for(const k in BST){const m=F.monstro({k,lvl:3},'m0');t('ficha '+k,m.max>0&&m.at>0&&/^[ADF]+$/.test(m.pad)&&BST[k].mel.split('|').length==2);t('melodia '+k,BST[k].mel.split('|').every(b=>b.split(' ').reduce((a,n)=>a+ +n.split('.')[1],0)==16))}
for(const c in CLS){for(const b of CLS[c].tr)for(const n of b)t('texto '+c+n[1],!!KTX[n[1]]);t('arvore '+c,CLS[c].tr.length==3&&CLS[c].tr.every(b=>b.length==4))}
t('fases',F.faseDe(100,100)==0&&F.faseDe(50,100)==1&&F.faseDe(10,100)==2);fim('duelo');
