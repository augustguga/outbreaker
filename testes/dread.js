// O Ultimo Folego: forma da luta, melodias, camadas e mochila: node testes/dread.js
const{t,fim}=require('./base');const G=require('../js/dread.js');
// forma
const soma=b=>b.split(' ').reduce((a,w)=>a+ +w.split('.')[1],0);for(const k in G.CANC)G.CANC[k].m.forEach((b,i)=>{t('compasso cheio '+k+i,soma(b)==16);t('segunda voz cheia '+k+i,soma(G.vozB2(b))==16);t('notas de 0 a 9 '+k+i,b.split(' ').every(w=>w[0]=='-'||+w[0]<=9))});
G.FORMA.forEach(p=>{t('desenho cobre a parte '+p.n,p.pad.length==p.b);t('melodia cobre a parte '+p.n,G.CANC[p.k].m.length%1==0&&(p.b%G.CANC[p.k].m.length==0||G.CANC[p.k].m.length%p.b==0))});
t('a vida minima so desce',G.FORMA.every((p,i,a)=>!i||p.chao<a[i-1].chao)&&G.FORMA[G.FORMA.length-1].chao==0);t('toda subida termina imovel',G.FORMA.filter(p=>p.k=='pre').every(p=>p.pad.endsWith('S')));t('pergunta e resposta usam a mesma frase',[0,2,4].every(i=>G.CANC.verso.m[i]==G.CANC.verso.m[i+1]));
t('parte certa',G.parteD(0).k=='intro'&&G.parteD(4).k=='verso'&&G.parteD(16).k=='ref'&&G.parteD(24).k=='queb'&&G.parteD(G.TOTF-1).k=='fim'&&G.parteD(G.TOTF+9).volta==2&&G.parteD(G.TOTF+9).k=='fim');
t('solo alterna em dupla',G.vezD(0,['b','a'])=='a'&&G.vezD(2,['b','a'])=='b'&&G.vezD(4,['a','b'])=='a');t('solo sozinho divide com o monstro',G.vezD(0,['a'])=='a'&&G.vezD(2,['a'])=='');
{let q=0;for(let i=0;i<8;i++)q=G.camadaD(q,.95);t('tocar bem acende tudo',q==4);for(let i=0;i<8;i++)q=G.camadaD(q,.1);t('errar apaga',q==0)}
{const r=G.separa({tocha:9,pedra:3,pocao:2,isca:1,madeira:50},['tocha','pedra']);t('mochila respeita o limite e guarda o resto',r.fica.tocha==2&&r.guarda.tocha==7&&r.fica.pedra==3&&!r.guarda.pedra&&r.fica.pocao==0&&r.guarda.pocao==2&&!('madeira'in r.guarda))}
if(process.argv[2]=='mapa'){const C={0:'.',99:'#',135:'=',136:'c',66:'b',138:'B',23:'*',31:'S',131:'T',132:'P',133:'F',134:'A',137:'O',139:'?',140:'|',14:'o'};for(let y=0;y<DP.H;y++)console.log(Array.from({length:DP.W},(_,x)=>C[at(x,y)]||'x').join(''))}
fim('dread');
