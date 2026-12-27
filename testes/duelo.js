// regras da batalha tocada: node testes/duelo.js
Object.assign(globalThis,require('../js/balance.js'));const F=require('../js/ficha.js');let ok=0,ruim=0;const t=(n,c)=>{c?ok++:(ruim++,console.log('FALHOU',n))};
const mk=(l,cls='guerreiro',at={})=>F.heroUnit({lvl:l,cls,inst:'g',attr:at,tree:{},gear:{},buffs:{},dom:{}},'x','T');
// quantos compassos dura e quanto custa, por nivel e por acerto
function luta(l,ac,k,x={}){const u=mk(l,'guerreiro',x.at),m=F.monstro({k,lvl:l,...x.m},'m0');let hp=u.max,c=0,b=0,v=m.hp;while(v>0&&hp>0&&b<200){const tp=m.pad[b%m.pad.length];b++;if(tp=='A'){c=ac>.9?c+4:ac*8;v-=F.forca(u,m)*ac*.95*F.comboM(u,c)}else hp-=m.at*(tp=='F'?BAL.duelo.furia:1)*F.couro(u)*((1-ac)+BAL.duelo.passa)}return{b,hp:hp/u.max,v}}
for(const l of[1,5,12,20]){const a=luta(l,.8,'murmurador'),z=luta(l,.8,'murmurador',{at:{pot:(l-1)*3}}),r=luta(l,.45,'murmurador'),p=luta(l,.15,'murmurador'),c=luta(l,.8,'boss',{m:{boss:1,name:'c',seed:1}});console.log('nv',l,'| bom',a.b,'comp',(a.hp*100|0)+'%','| com pontos',z.b,'| iniciante',r.b,(r.hp*100|0)+'%','| quase nada',p.b,(p.hp*100|0)+'%','| chefe',c.b,(c.hp*100|0)+'%');
 t('luta comum dura '+l,a.b>=6&&a.b<=20);t('quem toca bem vence '+l,a.hp>.35);t('iniciante vence comum '+l,r.v<=0);t('quem quase nao acerta morre '+l,p.hp<=0);t('chefe longo '+l,c.b>=18&&c.b<=70);t('chefe possivel '+l,c.v<=0)}
for(const k in BST){const m=F.monstro({k,lvl:3},'m0');t('ficha '+k,m.max>0&&m.at>0&&/^[ADF]+$/.test(m.pad)&&BST[k].mel.split('|').length==2);t('melodia '+k,BST[k].mel.split('|').every(b=>b.split(' ').reduce((a,n)=>a+ +n.split('.')[1],0)==16))}
for(const c in CLS){for(const b of CLS[c].tr)for(const n of b)t('texto '+c+n[1],!!KTX[n[1]]);t('arvore '+c,CLS[c].tr.length==3&&CLS[c].tr.every(b=>b.length==4))}
t('fraqueza ajuda',(()=>{const u=mk(5);u.el='F';const m=F.monstro({k:'ramalude',lvl:5},'m');return F.forca(u,m)>F.forca(u,{wk:''})})());
t('fases',F.faseDe(100,100)==0&&F.faseDe(50,100)==1&&F.faseDe(10,100)==2);console.log('\n'+ok+' passaram, '+ruim+' falharam');process.exit(ruim?1:0);
