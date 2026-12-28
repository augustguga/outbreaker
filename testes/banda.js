// relogio da banda, Contraponto, papeis e resgate: node testes/banda.js
const{t,fim}=require('./base');const{Relogio,SINC,corrige,contraponto,papeisAtivos,resgateDe}=require('../js/sinc.js');
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
/* duas maquinas de mentira: relogios com 37 s de diferenca, placa de som do cliente andando mais rapido ou devagar,
   rede com 30 a 180 ms por viagem, ida e volta diferentes, e 6 minutos de luta com troca de andamento */
function simula({ppm,base,jit,liga,erro0}){const difR=37250,L=()=>base+rnd()*jit,rel=new Relogio(),st=60/96*4,N=140;let shift=erro0,pior=0,fim_=0,soma=0,q=0;
 for(let i=0;i<8;i++){const t0=i*450,a=L(),b=L();rel.amostra(t0,t0+a+difR,t0+a+b)}
 for(let i=0;i<N;i++){const real=i*st;// hora certa do compasso, no relogio do cliente (s)
  const derr=real*ppm/1e6,e0=shift+derr;// quanto o cliente toca adiantado(-) ou atrasado(+)
  if(i>12){pior=Math.max(pior,Math.abs(e0));soma+=Math.abs(e0);q++}fim_=e0;
  if(liga){if(i%2==0){const t0=real*1000,a=L(),b=L();rel.amostra(t0,t0+a+difR,t0+a+b)}const est=(rel.meu(real*1000+difR)/1000)-(real+e0);shift+=corrige(est)}}
 return{pior:pior*1000,fim:Math.abs(fim_)*1000,media:soma/q*1000,rtt:rel.rtt,dif:rel.dif-difR}}
let tab=[];for(const[n,o]of Object.entries({'mesma casa':{base:3,jit:10},'internet boa':{base:30,jit:40},'internet ruim':{base:60,jit:120}}))for(const ppm of[-120,0,120])for(const erro0 of[-.12,.09,.7]){const a=simula({...o,ppm,erro0,liga:0}),b=simula({...o,ppm,erro0,liga:1});tab.push([n,ppm,erro0*1000,a.fim.toFixed(0),b.pior.toFixed(0),b.media.toFixed(0)]);const lim=n=='mesma casa'?15:n=='internet boa'?28:55;t(n+' '+ppm+'ppm '+erro0+': corrige ('+b.pior.toFixed(1)+' ms)',b.pior<lim);if(Math.abs(a.fim)>60)t(n+' '+ppm+' '+erro0+': melhor que sem corrigir',b.media<a.fim)}
console.log('rede | placa ppm | erro inicial ms | sem correcao no fim | com correcao pior | media');tab.forEach(r=>console.log(r.join(' | ')));
t('ninguem corrige erro de 5 ms',corrige(.005)==0);t('correcao por compasso tem teto',Math.abs(corrige(.2))<=SINC.passo&&corrige(-.2)==-SINC.passo);t('erro enorme pula',corrige(.8)==.8);
{const r=new Relogio();r.amostra(0,50,-5);r.amostra(0,9,9999);t('amostra impossivel e ignorada',r.n==0);t('sem amostras nao inventa',!r.pronto&&r.dif==0)}
t('contraponto: dois instrumentos',contraponto([{ins:'g',a:.9},{ins:'d',a:.85}]));t('mesmo instrumento nao vale',!contraponto([{ins:'g',a:1},{ins:'g',a:1}]));t('um abaixo de 85 nao vale',!contraponto([{ins:'g',a:.84},{ins:'d',a:1}]));t('tres com dois bons vale',contraponto([{ins:'g',a:.9},{ins:'g',a:.9},{ins:'u',a:.9}]));
t('sozinho nao tem papel',!Object.keys(papeisAtivos([{id:1,pp:'escudo'}])).length);{const p=papeisAtivos([{id:1,pp:'escudo'},{id:2,pp:'voz'}]);t('dois papeis',p.escudo==1&&p.voz==2)}{const p=papeisAtivos([{id:1,pp:'voz'},{id:2,pp:'voz'},{id:3,pp:'alento'}]);t('papel repetido nao vale',!('voz'in p)&&p.alento==3)}t('papel invalido nao entra',!Object.keys(papeisAtivos([{id:1,pp:'x'},{id:2}])).length);
t('alento facilita o resgate',resgateDe(1).min<resgateDe(0).min&&resgateDe(1).vida>resgateDe(0).vida);fim('banda');
