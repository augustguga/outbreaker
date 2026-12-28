const{t,fim}=require('./base');const{PODER,RM,GAN,VISX,VISY}=require('../js/poderes.js');const{JEITO}=require('../js/jeitos.js');
const F=[[[0,1,0],[4,2,1],[8,1,3],[12,3,2]],[[0,6,0],[6,5,2],[10,4,2]],[[0,'Em'],[8,'Am']],[[0,2,1]],[[0,'bd'],[4,'sn'],[8,'bd'],[12,'sn']]];
for(const k in RM)for(const lv of[0,5,12])for(let i=2;i<7;i++){const f=z=>F[((z%5)+5)%5],a=JSON.stringify(F),n=RM[k]({i,lv,frase:f});t(k+' passos validos',n.every(q=>q[0]>=0&&q[0]<16&&q[1]!=null));t(k+' nao estraga a frase original',JSON.stringify(F)==a);t(k+' em ordem',n.every((q,j)=>!j||q[0]>=n[j-1][0]));if(k!='vazio'&&k!='atraso')t(k+' nunca fica vazio',n.length>0)}
const ks=Object.keys(PODER);t('todo monstro com jeito tem poder ou show',Object.keys(JEITO).every(k=>PODER[k]||['gorge','flayling','hypnogoat'].includes(k)));
t('nomes de poder sem repetir',new Set(ks.map(k=>PODER[k].n)).size==ks.length);t('combinacoes de regra e truque sem repetir',new Set(ks.map(k=>PODER[k].rm+PODER[k].vi)).size==ks.length);
for(const k of ks){const p=PODER[k];t(k+' completo',p.faz&&p.fim&&p.regra.length>20&&p.teor&&/^#/.test(p.col));t(k+' tem vez de ataque e de poder',/A/.test(p.pad)&&/S/.test(p.pad));const r=p.fim(1,0),z=p.fim(0,0);t(k+' premia quem acerta',(r.golpe||0)+(r.para||0)+(r.cura||0)+(r.quebra?1:0)>0);t(k+' nao premia quem falha',!z.golpe&&!z.para&&!z.quebra||p.rm=='vazio')}
for(const k in VISX)for(let q=0;q<9;q++)t('posicao '+k+' exata na linha',Math.abs(VISX[k](0.02,q*.37)-.02)<.001);
for(const k in VISX)for(let u=.5;u<4;u+=.25)t('posicao '+k+' a frente',VISX[k](u,1.3)>.1);
for(const k in VISY)t('altura '+k+' certa na linha',Math.abs(VISY[k](0,1.1,200))<3);
fim('poderes');
