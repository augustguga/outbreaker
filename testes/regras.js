// regras da estrada: node testes/regras.js
const R=require('../js/regras.js'),{t,fim}=require('./base');
// poderes: todo elemento e raridade da um poder com efeito
for(const el of'FNSGRLn')for(const r of[0,1,2]){const p=R.podDe('x',{n:'X',el,r,bh:'terr'});t('poder '+el+r,p.pz==[4,8,12][r]&&p.f>0&&(p.tp!='veneno'||p.ven>0)&&p.d)}
for(const el of'FNSRLn'){const a=[0,1,2].map(r=>R.podDe('x',{n:'X',el,r,bh:''}).f);t('mais pesado, mais forte '+el,a[0]<a[1]&&a[1]<a[2])}
t('dono de portal e o mais forte',R.podDe('gorge',{n:'E',el:'n',r:2,bh:''}).f>R.podDe('x',{n:'E',el:'n',r:2,bh:''}).f);
// carregar: mesma quantidade de compassos com 2 ou com 16 notas
for(const pz of[4,8,12]){const c=n=>{let s=0,b=0;while(s<99.99&&b<99){for(let i=0;i<n;i++)s+=R.encheP(pz,n,3);b++}return b};t('carrega em '+pz,c(2)==pz&&c(16)==pz)}
t('errar metade demora o dobro',(()=>{let s=0,b=0;while(s<99.99){for(let i=0;i<4;i++)s+=R.encheP(4,8,3);b++}return b})()==8);
// combinacoes
t('natureza e fogo explodem',R.comboDe({N:3},'F',6).k=='explode');t('marca velha nao vale',!R.comboDe({N:3},'F',30));t('fogo e natureza nao e o mesmo',!R.comboDe({F:3},'N',6));t('sem marca nao ha combinacao',!R.comboDe({},'F',2));
// classe
t('assassino e forte na sombra',R.afinP('assassino','S')==1.3);t('fora da classe nao perde',R.afinP('assassino','F')==1);t('bardo ganha por misturar',R.afinP('bardo','F',['F','G','S'])>1&&R.afinP('bardo','F',['F','F','S'])==1);
t('vagas',R.vagasP(1)==1&&R.vagasP(3)==2&&R.vagasP(6)==3&&R.vagasP(40)==3);
// treino
{const m={v:0};let r=R.tocouM(m,99);t('sem vencer nao entra',!r.entrou&&!m.p&&m.b==99);m.v=1;r=R.tocouM(m,60);t('abaixo do corte nao entra',!r.entrou);r=R.tocouM(m,70);t('com 70 entra',r.entrou&&r.n==1);let k=0;while(R.nivMel(m.p)<5&&k<50){R.tocouM(m,90);k++}t('chega ao nivel 5 em poucas vezes: '+k,k>=5&&k<=8);t('no 5 nao falta nada',R.faltaM(m.p)==0)}
// raridade
{let c=[0,0,0];for(let i=0;i<20000;i++)c[R.raroDe(i/20000,{noite:1})]++;t('rara perto de 8%',Math.abs(c[1]/20000-.08)<.01);t('maldita perto de 2%',Math.abs(c[2]/20000-.02)<.005);t('de dia nao ha maldita',R.raroDe(0,{})==1)}
// abandono
t('estagios',R.estagA(0)==0&&R.estagA(1)==1&&R.estagA(3)==2&&R.estagA(9)==3);
// encontros: chance, repeticao, igual para a dupla
{const N=20000,c={};let ult='',rep=0;const mk=s=>i=>{let x=Math.imul(s*31+i*7919,2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return(x>>>0)/4294967296};for(let s=1;s<=N;s++){const e=R.sorteiaE({h:mk(s),bio:2,lvl:8,ult,noites:3,dia:s});const g=!e.k?'nada':R.ENC[e.k].g;c[g]=(c[g]||0)+1;if(e.k&&e.k==ult)rep++;if(e.k)ult=e.k}t('noite vazia perto de 30%: '+c.nada/N,Math.abs(c.nada/N-.3)<.03);t('ameaca perto de 10%: '+c.ameaca/N,Math.abs(c.ameaca/N-.1)<.02);t('gente e morador dividem o resto',c.gente/N>.3&&c.bioma/N>.12);t('nao repete seguido',rep<N*.02);
 const a=R.sorteiaE({h:mk(77),bio:4,lvl:9,noites:2,dia:5}),b=R.sorteiaE({h:mk(77),bio:4,lvl:9,noites:2,dia:5});t('igual para a dupla',JSON.stringify(a)==JSON.stringify(b));t('primeira noite traz um bardo',R.sorteiaE({h:mk(5),bio:0,lvl:1,noites:0}).k=='bardo');let am=0;for(let s=1;s<4000;s++){const e=R.sorteiaE({h:mk(s),bio:1,lvl:2,noites:2});if(e.k&&R.ENC[e.k].g=='ameaca')am++}t('iniciante nao recebe ameaca',am==0);t('retorno marcado vem',R.sorteiaE({h:mk(1),volta:'lenhador'}).k=='lenhador')}
for(const b of[0,1,2,3,4,5,6,7,9])t('bioma '+b+' tem morador',R.ENC[R.BIOE[b]]);
// vizinhos
{let n=0;const h=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};for(let a=-10;a<10;a++)for(let b=-10;b<10;b++){const v=R.vizinhoA(a,b,h);if(v){n++;if(Math.hypot(v.x,v.y)<62)n=-999}}t('acampamentos vizinhos: '+n,n>90&&n<230)}
// timbres
let sem=1;const rn=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
for(const i in R.TIMB){t(i+' tem um de graca',R.TIMB[i][0].p==0);t(i+' ids unicos',new Set(R.TIMB[i].map(q=>q.id)).size==R.TIMB[i].length);for(const T of R.TIMB[i]){if(i=='d'){for(const p of['bd','sn','tm','hh','cy']){const o=R.tamborT(T.kit,p,22050,rn);t(T.n+' '+p,o.length>300&&o.every(v=>isFinite(v)&&Math.abs(v)<=1.0001))}continue}for(const m of[40,57,69,84]){const sr=22050,o=R.ondaT(T,m,sr,.8,rn);t(T.n+' '+m+' limpo',o.every(v=>isFinite(v)&&Math.abs(v)<=1.0001));
 // afinacao: o periodo mais forte bate com a nota (ou a oitava)
 const f=440*Math.pow(2,(m-69)/12),L=sr/f;let b=0,bi=0;for(let k=Math.floor(L*.9);k<=Math.ceil(L*1.1);k++){let s=0;for(let j=200;j<1600;j++)s+=o[j]*o[j+k];if(s>b){b=s;bi=k}}t(T.n+' '+m+' afinado '+(bi/L).toFixed(3),Math.abs(bi-L)<1.6)}}}
t('fundir pede par',R.podeF({slot:'inst',rar:1},{slot:'inst',rar:1})&&!R.podeF({slot:'inst',rar:1},{slot:'manto',rar:1})&&!R.podeF({slot:'inst',rar:4},{slot:'inst',rar:4}));
fim('regras da estrada');
