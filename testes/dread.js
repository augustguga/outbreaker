// DIRGEPIPE: planta, relogio, regra do grito, puzzles tocados, forma da luta: node testes/dread.js
const{t,fim}=require('./base');const G=require('../js/dread.js'),{DP}=G,D=G.plantaD(),at=(x,y)=>D.t[y*DP.W+x];
const mundo=(s,fole)=>{const g=G.gradesD(s,fole),ab=new Set();for(const k in DP.G)if(!g[k])for(const p of DP.G[k])ab.add(p+'');return(x,y)=>x>=0&&y>=0&&x<DP.W&&y<DP.H&&(at(x,y)===0||ab.has(x+','+y))};
const anda=(L,a)=>{const v=new Set([a+'']),f=[a];while(f.length){const[x,y]=f.pop();for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=[x+i,y+j];if(v.has(k+'')||!L(...k))continue;v.add(k+'');f.push(k)}}return v},perto=(v,[x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>v.has((x+i)+','+(y+j)));
let s=G.novoD(77,2),v=anda(mundo(s),DP.ini);
t('comeca no chao',at(...DP.ini)===0);t('cabe na vaga',DP.W<=64&&DP.H<=64);
t('antes da licao so existe a galeria',![...v].some(k=>{const[x,y]=k.split(',').map(Number);return y<45})&&v.has('9,45'));
const g1=G.aplicaD(s,{k:'alav'});t('alavanca nao funciona fora de hora',!g1.alav);t('responder sem pergunta nao vale',!G.aplicaD(s,{k:'resp'}).final);t('tubo antes da licao nao conta',G.aplicaD(s,{k:'tubo',i:G.ordemD(s)[0]}).seq==0);
s=G.aplicaD(s,{k:'licao'});v=anda(mundo(s),DP.ini);
t('depois da licao: partitura e os quatro tubos',perto(v,DP.PART)&&DP.TUB.every(p=>perto(v,p)));t('sala do fole ainda fechada',!perto(v,DP.FOLE));t('ninguem fica preso: nao ha cela',![...D.t].includes(136));
t('ordem tem 4 alturas sem repeticao seguida',G.ordemD(s).length==4&&G.ordemD(s).every((q,i,a)=>!i||a[i-1]!=q));
let e=G.aplicaD(G.aplicaD(s,{k:'part'}),{k:'tubo',i:(G.ordemD(s)[0]+1)%4});t('erro zera e conta',e.seq==0&&e.erros==1);
t('tubo antes do verso nao conta',G.aplicaD(s,{k:'tubo',i:G.ordemD(s)[0]}).seq==0);s=G.aplicaD(s,{k:'part'});t('o verso foi aprendido',G.sabeD(s)+''=='verso');for(let i=0;i<4;i++)s=G.aplicaD(s,{k:'tubo',i:G.ordemD(s)[s.seq]});t('acertar abre',s.tubos==1);
v=anda(mundo(s),DP.ini);t('fole alcancavel, alavanca nao',perto(v,DP.FOLE)&&!perto(v,DP.ALAV));t('segurando o fole a alavanca abre',perto(anda(mundo(s,1),DP.ini),DP.ALAV));t('altares ainda fechados',!DP.ALT.some(p=>perto(v,p)));
s=G.aplicaD(s,{k:'alav'});v=anda(mundo(s),DP.ini);t('com a alavanca, os dois altares',DP.ALT.every(p=>perto(v,p)));t('salao ainda fechado',!perto(v,DP.IDOLO));
s=G.aplicaD(s,{k:'resp'});t('resposta precisa da pergunta',!s.final);s=G.aplicaD(G.aplicaD(s,{k:'perg'}),{k:'resp'});v=anda(mundo(s),DP.ini);t('salao aberto',s.final&&perto(v,DP.IDOLO));
t('grito nenhum entra em parede: tocas no chao',G.TOCAS.every(p=>at(...p)===0));
// esconderijo perto de qualquer lugar onde o monstro passa
let pior=0;{const L=mundo(s),es=[];for(let y=0;y<DP.H;y++)for(let x=0;x<DP.W;x++)if([66,138].includes(at(x,y)))es.push([x,y]);const dist=new Map(),f=[];for(const[x,y]of es)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(L(x+i,y+j)&&!dist.has((x+i)+','+(y+j))){dist.set((x+i)+','+(y+j),1);f.push([x+i,y+j])}for(let i=0;i<f.length;i++){const[x,y]=f[i],d=dist.get(x+','+y);for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]])if(L(x+p,y+q)&&!dist.has((x+p)+','+(y+q))){dist.set((x+p)+','+(y+q),d+1);f.push([x+p,y+q])}}for(const k of v){const[x,y]=k.split(',').map(Number);if(y<17||y>47||y==42||y==43)continue;pior=Math.max(pior,dist.get(k)||99)}
 const temE=es.every(q=>perto(v,q)||perto(anda(L,[9,43]),q));t('todo esconderijo e alcancavel',temE)}
console.log('pior distancia ate um esconderijo:',pior,'passos =',(pior*16/97).toFixed(1)+' s; aviso minimo',(DP.puxa+DP.grito[3]).toFixed(1)+' s');t('da tempo de chegar no esconderijo mesmo na pressao maxima',pior*16/97<DP.puxa+DP.grito[3]-1.5);
// corrida
let n=0,mx=0;for(const k of v){const[x,y]=k.split(',').map(Number);if(y<17||y>43||(x+y)%3)continue;const c=G.corridaD(mundo(s),[x,y],n++);if(!c){t('corrida existe em '+k,false);continue}mx=Math.max(mx,c.d);t('corrida anda no chao '+k,Array.from({length:40},(_,i)=>G.posD(c,c.d*i/39)).every(p=>mundo(s)(p.x>>4,p.y>>4)));const a=G.posD(c,c.m/c.v+.5);t('para em cima de quem ouviu '+k,a.par&&(a.x>>4)==x&&(a.y>>4)==y)}
t('corrida cabe no folego de quem se esconde',mx+DP.puxa+DP.grito[0]+DP.quieto<30);console.log('corrida mais longa',mx,'s');
// regra
const P=(o)=>G.pegaD({d:100,ve:1,hid:0,mv:0,som:0,...o});t('escondido e quieto: salvo colado nele',!P({d:10,hid:1}));t('escondido e tocou nota: pego',P({hid:1,som:1}));t('parado longe: salvo',!P({}));t('parado perto: pego',P({d:50}));t('andando a vista: pego',P({mv:1}));t('andando atras da parede: salvo',!P({mv:1,ve:0}));t('trombou: pego',P({d:20,ve:0}));
// pegou, lutou
{let c=G.aplicaD(G.novoD(3,2),{k:'pego',id:'a'});t('ser pego nao gasta vela',c.velas==6&&c.lut=='a');t('uma luta de cada vez',G.aplicaD(c,{k:'pego',id:'b'}).lut=='a');const g=G.aplicaD(c,{k:'bati',id:'a'});t('ganhar libera e nao gasta',!g.lut&&g.bat==1&&g.velas==6);t('so quem foi pego encerra',G.aplicaD(c,{k:'perd',id:'b'}).lut=='a');const p=G.aplicaD(c,{k:'perd',id:'a'});t('perder gasta uma vela',!p.lut&&p.velas==5&&!p.fora);t('sair da visita libera o monstro',!G.aplicaD(c,{k:'saiu',id:'a'}).lut);let z=G.novoD(3,1);for(let i=0;i<4;i++)z=G.aplicaD(G.aplicaD(z,{k:'pego',id:'a'}),{k:'perd',id:'a'});t('quarta derrota acaba a visita',z.fora==1)}
for(const q of[{licao:1},{tubos:1},{tubos:1,alav:1},{tubos:1,alav:1,final:1}])t('volta cai no chao '+JSON.stringify(q),at(...G.voltaD({...G.novoD(1),...q}))===0);
// a luta curta
t('sem nada aprendido ele ensina',G.escapa([])=='verso|.7|1'&&G.formaE('verso|.7|1')[0].pad.includes('P'));t('o pior trecho vem primeiro',G.escapa(['verso','pre','ref'],{verso:{q:90},pre:{q:40},ref:{q:70}}).startsWith('pre.ref|0.7'));t('quem tocou bem luta no andamento certo',G.formaE(G.escapa(['verso'],{verso:{q:95}})).v==1);
for(const E of['verso|.7|1','pre.ref|.8|0','ref|1|0','lixo']){const F=G.formaE(E);t('luta curta tem 8 compassos '+E,F.reduce((a,p)=>a+p.b,0)==8&&F.every(p=>p.pad.length==p.b&&G.CANC[p.k])&&F[F.length-1].chao==0);t('repete o ultimo trecho mais forte '+E,G.parteD(8,F).volta==1&&G.parteD(8,F).f>G.parteD(7,F).f)}
// acordes na ordem do verso, treinando a troca
t('acordes do tubo sao os do verso',[0,2,4,6].map(i=>({0:'Am',5:'F',3:'Dm',4:'Em'})[G.CANC.verso.ch[i]]).join()==G.ACR.join());t('cada tubo treina a troca',G.trocaD(2).join()=='F,Dm,F,Dm');
// barulho
{let q=0;for(let i=0;i<4;i++)q=G.ruidoD(q,{erro:1});t('quatro erros ainda nao chamam, cinco chamam',q<1&&G.ruidoD(q,{erro:1})==1);let l=0;for(let i=0;i<5;i++)l=G.ruidoD(l,{erro:1,lento:1});t('lento faz metade do barulho',l<.7);t('tocar limpo abaixa',G.ruidoD(.5,{limpa:1})<.5);t('o tempo abaixa',G.ruidoD(.5,{dt:5})<.5)}
t('media pesa o mais recente',G.anotaT({a:{q:40,n:3}},'a',100).a.q>65);t('tocando limpo ele passa',!G.pegaD({d:60,ve:1,limpo:1})&&G.pegaD({d:60,ve:1,limpo:1,som:1}));
// dois computadores com os mesmos eventos terminam iguais
{const ev=[{k:'licao'},{k:'tubo',i:1},{k:'tubo',i:2},{k:'pego',id:'x'},{k:'bati',id:'x'}];let a=G.novoD(9,2),b=G.novoD(9,2);for(const q of ev){a=G.aplicaD(a,q);b=G.aplicaD(b,q)}t('estado igual nos dois lados',JSON.stringify(a)==JSON.stringify(b));t('manda quem esta adiantado',G.melhorD(G.novoD(9),'a',a,'b')&&!G.melhorD(a,'a',G.novoD(9),'b'))}
t('pressao cresce ate 3',G.pressaoD(0,0)==0&&G.pressaoD(9999,0)==3&&G.pressaoD(0,2)==1);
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
