// mesa de som: cada situacao abafa o que deve, e nada fica preso
const{t,fim}=require('./base');const{alvoMesa,ouveSala,limiar,SIL,ABERTO,ESC_SOM}=require('../js/mesa.js');
const B={luta:false,toca:false,sub:false,hid:'',caca:0,procura:false,san:100,casa:false,alivio:0,imer:2},m=x=>alvoMesa({...B,...x}),limpo=o=>['mus','amb','sfx'].every(k=>Math.abs(o[k].f-ABERTO)<1&&Math.abs(o[k].g-1)<.001)&&o.rev==1&&!o.des;
t('nada acontecendo: tudo aberto',limpo(m({})));for(const x of[{hid:'folha'},{hid:'madeira'},{sub:true},{caca:.9},{procura:true},{alivio:2}])t('muda '+JSON.stringify(x),!limpo(m(x)));
for(const x of[{hid:'folha'},{sub:true},{caca:1},{procura:true},{san:5}]){t('na luta nada abafa '+JSON.stringify(x),limpo(m({...x,luta:true})));t('tocando nada abafa '+JSON.stringify(x),limpo(m({...x,toca:true})));t('desligada '+JSON.stringify(x),limpo(m({...x,imer:0})));const a=m({...x,imer:1}),b=m(x);t('suave fica no meio '+JSON.stringify(x),a.amb.f>=b.amb.f&&a.amb.f<=ABERTO+1)}
t('madeira abafa mais que folha',m({hid:'madeira'}).amb.f<m({hid:'folha'}).amb.f);t('agua e o mais fechado',['folha','madeira'].every(h=>m({sub:true}).mus.f<m({hid:h}).mus.f));
t('quando procuram, a musica some',m({procura:true}).mus.g<.1&&m({hid:'folha',procura:true}).mus.g<.1);t('e os efeitos ficam',m({procura:true}).sfx.g>=1&&m({procura:true}).sfx.f>19000);t('perto abafa mais',m({caca:1}).amb.f<m({caca:.3}).amb.f);
t('casa segura o ambiente e deixa a musica',m({casa:true}).amb.f<2000&&m({casa:true}).mus.f>19000);t('lucidez baixa desafina',m({san:10}).des>m({san:40}).des&&m({san:60}).des==0);t('esconderijos tem som',[7,42,72,66,2,9].every(o=>['folha','madeira'].includes(ESC_SOM[o])));
// silencio de verdade
{const L=Array.from({length:30},(_,i)=>.003+.002*(i%5)/5);let q=limiar(L,.1);t('limite acima do ruido',q.lim>Math.max(...L));for(let i=0;i<300;i++)q=ouveSala(q,.004,.05,.016);t('sala quieta nao entrega',q.a==0);let s=0;while(q.a<SIL.longo&&s<8){q=ouveSala(q,.12,.02,.016);s+=.016}t('voz alta entrega entre 0,5 e 3 s ('+s.toFixed(1)+')',s>.5&&s<3);
 let p=limiar(L,.5);for(let i=0;i<200;i++)p=ouveSala(p,.05,.1,.016);t('o som do proprio jogo nao conta',p.a==0);let c=limiar(L,.1);for(let i=0;i<14;i++)c=ouveSala(c,.12,.02,.016);t('estalo curto so assusta',c.a<SIL.longo*.66);for(let i=0;i<200;i++)c=ouveSala(c,.003,.02,.016);t('e passa',c.a==0)}
fim('mesa');
