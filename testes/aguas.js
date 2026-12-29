// pesca, sentidos, objetivos e a historia nova: node testes/aguas.js
const{t,fim}=require('./base'),{G,C}=require('./conteudo'),fs=require('fs');
const f=G('fisgada'),A=G('AGUAS'),M=G('MIUDOS'),tam=G('tamPx');let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
for(const b of[0,1,2,3,4,5,6,7,9]){t('regiao '+b+' tem peixe pequeno',M[b]);t('regiao '+b+' tem criatura',Object.keys(A).some(k=>A[k].ag&&!A[k].cf&&A[k].agb.includes(b)));t('regiao '+b+' tem chefe',Object.keys(A).filter(k=>A[k].cf&&A[k].agb.includes(b)).length==1)}
const mede=(o,n=20000)=>{const c={};for(let i=0;i<n;i++){const q=f(o,R(),R());c[q.t]=(c[q.t]||0)+1;if(q.k!=null&&A[q.k]&&!A[q.k].agb.includes(o.b))t('criatura da regiao errada',false)}for(const k in c)c[k]/=n;return c};
const dia=mede({b:2,lvl:3,seca:0}),noite=mede({b:2,lvl:12,noite:1,isca:1,seca:0}),azar=mede({b:2,lvl:12,seca:40});
t('de dia a maioria e peixe',dia.peixe>.6);t('nivel baixo nunca pega chefe',!dia.chefe);t('noite com isca chama as grandes',noite.chefe>.08&&noite.chefe<.2&&noite.criatura>.4);t('quem insiste acaba achando o chefe',azar.chefe>.1);
for(const k in A)if(A[k].px){let a=1e9,z=0;for(let i=0;i<500;i++){const v=tam(A[k].px,R(),R()*.3);a=Math.min(a,v);z=Math.max(z,v)}t('tamanho de '+k,a>=A[k].px[0]&&z<=A[k].px[1])}
const SN=G('SENTIDO'),sd=G('sentDe'),BST=G('BST'),c={};for(const k in BST){const q=sd(k);t('sentido de '+k,SN[q]);c[q]=(c[q]||0)+1}t('os quatro sentidos aparecem',['ouve','faro','mente','ve'].every(k=>c[k]>=8));for(const k in G('SENTE'))t('sentido aponta para quem existe: '+k,BST[k]);
// objetivos: quem estava num passo continua nele
const ST=G('STEPS');const acha=x=>ST.findIndex(q=>q[0].startsWith(x));const mig=s=>{C.TD={...JSON.parse(JSON.stringify(G("newChar('V','g','guerreiro',{})").data)),v:7,step:s};G('P={d:TD,name:"V",x:0,y:0};migrate()');return C.TD.step};
t('passo 9 antigo antigo da Bancada agora pede a Panela',mig(9)==acha('Faça uma Panela'));t('passo 11 antigo antigo da cidade agora pede uma visita',mig(11)==acha('Receba quem'));t('passo 18 antigo continua na cripta',mig(18)==acha('Ache a primeira cripta'));t('passo 29 antigo continua no trono',mig(29)==acha('Enfrente o Rei Quieto'));t('passo 30 antigo (casas) termina a lista',mig(30)==ST.length);t('passo 8 nao anda',mig(8)==8);
// a historia: nada do enredo velho em nenhum arquivo do jogo
const txt=fs.readdirSync(__dirname+'/../js').filter(f=>f!='supabase.js').map(f=>fs.readFileSync(__dirname+'/../js/'+f,'utf8')).join('\n');for(const w of['Ivo','mundo foi calado','pediram silêncio'])t('sumiu do jogo: '+w,!new RegExp('\\b'+w+'\\b').test(txt));
t('cinco reliquias com dono e bilhete',Object.values(G('RELIQ')).every(r=>r.dono&&r.v));t('o ultimo chefe usa todas as regras',G('PODER').insone.final==1);
const AB=G('ABT'),AX=G('ABX');t('abertura em 8 cenas e ate 90 s',AB.length==9&&AB[8]<=90);
fim('aguas');
