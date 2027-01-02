'use strict';
/* ================= REGRAS DA ESTRADA: poderes, combinacoes, acampamento, encontros e timbres. So contas, sem tela =================
   Teste: node testes/regras.js. Quem usa: js/poder.js, js/acampa.js, js/encontros.js e js/timbres.js */
/* ---------- poder: cada melodia de monstro vira um. O elemento diz o que faz, a raridade diz o peso ----------
   pz: compassos bem tocados para carregar (4 leve, 8 medio, 12 pesado). f: forca em compassos de dano, fracao de vida ou compassos parado */
const PESOS={leve:4,medio:8,pesado:12},pesoN=pz=>pz<6?'leve':pz<10?'médio':'pesado';
const PODEL={
 F:{tp:'veneno',v:'Queima',at:'pot',f:[.02,.03,.04],ven:[3,4,5],dano:[.6,1.1,1.8],d:'Queima por alguns compassos.'},
 N:{tp:'veneno',v:'Envenena',at:'res',f:[.022,.032,.042],ven:[4,6,7],dano:[.3,.6,1.1],d:'Envenena por muitos compassos.'},
 S:{tp:'veneno',v:'Sangra',at:'pre',f:[.018,.026,.034],ven:[3,4,5],dano:[.7,1.2,2],suga:[.04,.07,.11],d:'Abre feridas e rouba um pouco de vida.'},
 G:{tp:'paralisia',v:'Congela',at:'en',f:[1,1,2],dano:[.5,1.7,2.4],d:'Congela o monstro.'},
 R:{tp:'dano',v:'Quebra a guarda',at:'rit',f:[1.2,2.6,4.2],quebra:1,d:'Quebra a guarda e fere.'},
 L:{tp:'cura',v:'Cura',at:'res',f:[.1,.19,.3],pro:[0,1,2],dano:[.2,.4,.8],d:'Cura e protege.'},
 n:{tp:'dano',v:'Golpe',at:'pot',f:[1.6,3.3,5.3],d:'Um golpe forte e direto.'}};
const DONOS=['dread','gorge','flayling','hypnogoat','carniptera'];
function podDe(k,B,nome){const g=DONOS.includes(k)?3:B.r>1?2:B.r,i=Math.min(2,g),E=PODEL[B.el]||PODEL.n,area=B.bh=='bando'?1:0,q=a=>Array.isArray(a)?a[i]:a,x=g>2?1.25:1,o={n:nome||B.n,de:B.n,mel:k,r:g>2?3:i,tp:E.tp,at:E.at,el:B.el||'n',pz:[4,8,12][i],custo:100,f:+(q(E.f)*(E.tp=='paralisia'?1:x)*(area?.8:1)).toFixed(4),d:E.d+(area?' Pega todos em volta.':'')};if(E.ven)o.ven=q(E.ven);if(E.dano)o.dano=+(q(E.dano)*x).toFixed(2);if(E.suga)o.cura=q(E.suga);if(E.quebra)o.quebra=1;if(q(E.pro))o.pro=q(E.pro);if(area)o.area=1;if(g>2)o.dono=1;return o}
/* a classe e mais forte em dois elementos; usar os outros nao tem castigo. O bardo ganha por misturar */
const CLSEL={guerreiro:'Fn',paladino:'LG',curandeiro:'LN',druida:'NG',assassino:'SN',bardo:'R'},AFINC=.3;
const afinP=(cls,el,els=[])=>1+((CLSEL[cls]||'').includes(el)?AFINC:0)+(cls=='bardo'&&new Set(els).size>2?.15:0);
/* combinacao: o poder de agora encontra a marca que outro deixou ha poucos compassos */
const COMBO=[
 {de:'N',com:'F',k:'explode',n:'EXPLOSÃO',d:'O fogo explode o veneno.',mult:1,boom:.05},
 {de:'G',com:'n',k:'estilhaca',n:'ESTILHAÇO',d:'O golpe no monstro congelado bate dobrado.',mult:2},
 {de:'G',com:'R',k:'racha',n:'RACHADURA',d:'O raio no gelo fere muito mais.',mult:1.7},
 {de:'R',com:'F',k:'fornalha',n:'FORNALHA',d:'Sem guarda, ele queima muito mais.',mult:1.6},
 {de:'S',com:'L',k:'seiva',n:'SANGUE E LUZ',d:'O sangue dele vira cura para a banda.',mult:1.6},
 {de:'F',com:'G',k:'vapor',n:'VAPOR',d:'A nuvem faz o próximo ataque dele errar.',mult:1.2,erra:1},
 {de:'S',com:'N',k:'septico',n:'FERIDA SUJA',d:'O veneno entra pela ferida e dura mais.',mult:1.4}];
const comboDe=(marcas,el,comp,vale=9)=>{let b=null;for(const c of COMBO)if(c.com==el&&marcas[c.de]!=null&&comp-marcas[c.de]<=vale&&(!b||marcas[c.de]>marcas[b.de]))b=c;return b};
const VAGASP=3,vagasP=l=>l>=6?3:l>=3?2:1;
// quanto uma nota certa enche: a barra enche por compasso bem tocado, nao por numero de notas. Assim iniciante e avancado carregam igual
const encheP=(pz,notas,g,ganho=0)=>100/pz/Math.max(1,notas)*[0,.72,.9,1][g]*(1+ganho);
/* ---------- treino: o que uma vez inteira na fogueira vale ---------- */
const CORTEP=70,NIVM=[1,3,6,10,15],nivMel=p=>{let n=0;for(let i=0;i<5;i++)if(p>=NIVM[i])n=i+1;return n};
// m: {v venceu, b melhor, p pontos}. Devolve {entrou, subiu, nivel}
function tocouM(m,q){const a=nivMel(m.p||0);m.b=Math.max(m.b||0,Math.round(q));if(!(m.v>0)||q<CORTEP)return{entrou:false,subiu:false,n:a};m.p=(m.p||0)+(q>=95?3:q>=85?2:1);const n=nivMel(m.p);return{entrou:!a,subiu:a>0&&n>a,n}}
const faltaM=p=>{const n=nivMel(p);return n>4?0:NIVM[n]-p};
/* raridade do encontro: 0 comum, 1 rara, 2 maldita. A cada comum a chance sobe um pouco */
const raroDe=(r,{noite=0,praga=0,seca=0,sorte=0,caca=0}={})=>{const m=noite>.45||praga?.02+(praga?.02:0)+seca*.002:0,a=(.08+seca*.012+sorte*.04)*(caca?2.5:1)*(1);return r<m?2:r<m+a?1:0};
/* ---------- acampamento ---------- */
const ESTAG=['','brasas','coberto','ruina'],estagA=d=>d<1?0:d<3?1:d<6?2:3;
const nivelAc=n=>n>=5?3:n>=3?2:1;
/* ---------- encontros: um por noite, igual para a dupla (sai da semente, do dia e do lugar) ---------- */
const BIOE={0:'lenhador',1:'lenhador',2:'sapomago',3:'coveiro',4:'neves',5:'sangue',6:'colhedora',7:'coveiro',9:'colhedora'};
const ENC={
 mercador:{g:'gente',n:'Abel Meia-Mão',of:'Mercador',hero:'$v60',p:3,s:'Rodas de carroça, devagar.'},
 bardo:{g:'gente',n:'Bardo viajante',of:'Bardo viajante',p:3,s:'Alguém assobia no caminho.'},
 ferreiro:{g:'gente',n:'Íris Ferrugem',of:'Ferreira de estrada',hero:'$v31',p:2,s:'Metal batendo em metal, no passo.'},
 luthier:{g:'gente',n:'Bento, o Entalhador',of:'Luthier',hero:'$v20',p:3,s:'Uma corda solta, afinada no andar.'},
 ferido:{g:'gente',n:'Sobrevivente ferido',of:'Sobrevivente',hero:'$v121',p:2,s:'Passos tortos. Alguém respira mal.'},
 neves:{g:'bioma',n:'Homem das Neves',of:'Mora na Serra Branca',mob:'neves',h:58,s:'A neve range com um peso enorme.'},
 sapomago:{g:'bioma',n:'Sapo Mago',of:'Alquimista do pântano',mob:'sapabade',h:34,s:'Coaxo baixo e vidro tilintando.'},
 lenhador:{g:'bioma',n:'Lenhador Oco',of:'Carpinteiro da floresta',mob:'ramalude',h:50,s:'Madeira estalando, sem vento.'},
 coveiro:{g:'bioma',n:'Brás Coveiro',of:'Coveiro',hero:'$v11',s:'Uma pá arrastada na areia.'},
 colhedora:{g:'bioma',n:'Sálvia do Mato',of:'Colhedora de esporos',hero:'$v130',s:'Luzinhas andando em fila.'},
 sangue:{g:'bioma',n:'Mercador de Sangue',of:'Vende caro',mob:'arauto',h:46,s:'Um sino pequeno, e cheiro de ferro.'},
 psiquico:{g:'ameaca',p:3,s:''},imitador:{g:'ameaca',p:2,n:'Alguém como você',s:'Alguém toca a sua música.'},ladrao:{g:'ameaca',p:2,s:''}};
const CHANCE={nada:.3,gente:.35,bioma:.25,ameaca:.1},GENTE_E=Object.keys(ENC).filter(k=>ENC[k].g=='gente');
const pesoE=(L,r)=>{let s=0;for(const k of L)s+=ENC[k].p||1;let v=r*s;for(const k of L)if((v-=ENC[k].p||1)<0)return k;return L[L.length-1]};
/* c: {h(i) sorteio 0..1, bio, lvl, ult ultimo encontro, volta retorno marcado, palco, dia, chama ultima musica: 'gente'|'estranho'} */
function sorteiaE(c){const h=c.h;if(c.volta)return{k:c.volta,volta:1};const so=c.noites<1;// a primeira noite sempre traz gente boa
 if(so)return{k:'bardo'};if(c.palco&&c.dia-(c.ultC||-9)>=4&&h(9)<.45)return{k:'caravana'};
 let g=1-CHANCE.ameaca,b=CHANCE.nada-(c.chama=='gente'?.12:0)+(c.seca?-.15*c.seca:0),x=h(1);if(b<.08)b=.08;const am=c.lvl<3?0:CHANCE.ameaca+(c.chama=='estranho'?.05:0);
 if(x<b)return{k:''};const L=GENTE_E.filter(k=>k!=c.ult),mor=BIOE[c.bio]||'lenhador';if(x>1-am){const k=pesoE(['psiquico','imitador','ladrao'],h(2));if(k=='imitador')return{k};return{k,como:pesoE(L.filter(q=>k=='ladrao'?q=='mercador'||q=='ferido':q!='bardo'),h(3))}}
 const y=(x-b)/(1-am-b),pb=CHANCE.bioma/(CHANCE.bioma+CHANCE.gente);if(y<pb&&mor!=c.ult)return{k:mor};return{k:pesoE(L,h(4))}}
/* outros acampamentos: um lugar possivel a cada 110 passos; vivo ou vazio */
const VIZ=110;
function vizinhoA(a,b,h){if(h(a,b,1401)>.42)return null;const x=a*VIZ+18+Math.floor(h(a,b,1402)*(VIZ-36)),y=b*VIZ+18+Math.floor(h(a,b,1403)*(VIZ-36));if(Math.hypot(x,y)<62)return null;return{x,y,v:h(a,b,1404)<.58?1:0,i:Math.floor(h(a,b,1405)*1e6)}}
/* ---------- timbres: cada instrumento do luthier soa e se veste de um jeito ----------
   br brilho da palheta (Hz), am quanto a corda abafa, dr distorcao, ch coro, oi oitava, tr tremolo, co corpo [Hz,ganho] */
const TIMB={
 g:[{id:'g0',n:'Guitarra do Viajante',p:0,cor:'#d23a30',d:'A primeira. Limpa e honesta.',br:3600,am:.5},
  {id:'g1',n:'Sino de Prata',p:120,cor:'#9ab8c8',d:'Limpa, com um brilho que balança.',br:6800,am:.35,ch:.5},
  {id:'g2',n:'Serra Velha',p:180,cor:'#2c2430',d:'Distorção pesada. Boa para chefe.',br:4200,am:.42,dr:9,co:[900,.6]},
  {id:'g3',n:'Maré Morta',p:220,cor:'#2f8a86',d:'O som vai e volta, como água.',br:4600,am:.4,tr:6.2,ch:.3},
  {id:'g4',n:'Duas Vozes',p:320,cor:'#6a3a9a',d:'Uma oitava acima canta junto.',br:5200,am:.38,oi:.55,dr:2.4}],
 a:[{id:'a0',n:'Violão do Viajante',p:0,cor:'#c98a46',d:'Madeira simples, som redondo.',br:2600,am:.56,co:[180,.8]},
  {id:'a1',n:'Aço de Estrada',p:120,cor:'#a8542a',d:'Cordas de aço, ataque claro.',br:6200,am:.36,co:[240,.6]},
  {id:'a2',n:'Noite Quente',p:160,cor:'#6a3a1e',d:'Náilon macio, para dedilhar.',br:1500,am:.7,co:[140,1.1]},
  {id:'a3',n:'Doze Luas',p:300,cor:'#d8c08a',d:'Doze cordas: cada nota tem uma irmã.',br:5600,am:.36,oi:.42,ch:.8,co:[220,.5]},
  {id:'a4',n:'Porão',p:200,cor:'#33424a',d:'Escuro e abafado. Assusta baixinho.',br:900,am:.82,co:[110,1.4]}],
 u:[{id:'u0',n:'Ukulele do Viajante',p:0,cor:'#d9a25a',d:'Pequeno e alegre.',br:3000,am:.6,co:[420,.7]},
  {id:'u1',n:'Concha',p:110,cor:'#e8b8a8',d:'Brilho de praia.',br:6400,am:.42,ch:.35,co:[520,.5]},
  {id:'u2',n:'Caixa de Fósforo',p:140,cor:'#8a3a2a',d:'Seco e curto, quase um estalo.',br:3800,am:.9,co:[760,1.2]},
  {id:'u3',n:'Barítono',p:220,cor:'#4a5a3a',d:'Mais fundo e mais longo.',br:2200,am:.5,co:[210,1.2]}],
 d:[{id:'d0',n:'Couro Cru',p:0,cor:'#a83a44',d:'O kit de sempre.',kit:'cru'},
  {id:'d1',n:'Trovão',p:140,cor:'#3a4a7a',d:'Tambores fundos, prato longo.',kit:'trovao'},
  {id:'d2',n:'Ossada',p:180,cor:'#e0d4b4',d:'Estalos de osso no lugar da caixa.',kit:'osso'},
  {id:'d3',n:'Lata de Estrada',p:120,cor:'#8a94a0',d:'Panela, balde e corrente.',kit:'lata'},
  {id:'d4',n:'Relógio Quebrado',p:260,cor:'#5a2a8a',d:'Batida de máquina, com cauda.',kit:'maquina'}]};
const timbDe=(i,id)=>(TIMB[i]||TIMB.g).find(t=>t.id==id)||(TIMB[i]||TIMB.g)[0];
/* corda pincada com o jeito de cada timbre. rnd entra por fora para o teste ser igual sempre */
function ondaT(T,midi,sr,dur=1.5,rn=Math.random){const f=440*Math.pow(2,(midi-69)/12),L=Math.floor(sr*dur),o=new Float32Array(L);
 // volta com filtro sem atraso (tres pontos) e meio passo: assim a nota fica afinada em qualquer altura
 const corda=(fr,g,det)=>{const N=sr/(fr*(1+det)),B=Math.ceil(N),fz=B-N,b=new Float32Array(B),k=1-Math.exp(-6.283*T.br/sr);let y=0,s=0;for(let i=0;i<B;i++){y+=((rn()*2-1)-y)*k;b[i]=y;s+=y}s/=B;for(let i=0;i<B;i++)b[i]-=s;let p=0,ant=b[B-1];const am=T.am*.42,q=Math.pow(.001,1/(fr*dur*(1.5-T.am*.8)));for(let i=0;i<L;i++){const v=b[p],n1=b[(p+1)%B],n2=b[(p+2)%B],x=(1-am)*v+am*.5*(ant+n1),z=(1-am)*n1+am*.5*(v+n2);o[i]+=v*g;b[p]=((1-fz)*x+fz*z)*q;ant=v;p=(p+1)%B}};
 corda(f,1,0);if(T.ch)corda(f,.6*T.ch,.0048);if(T.oi)corda(f*2,T.oi,.0015);
 if(T.co){const[fc,g]=T.co,w=6.283*fc/sr,r=.985,a1=2*r*Math.cos(w),a2=-r*r;let y1=0,y2=0;for(let i=0;i<L;i++){const y=o[i]*(1-r)+a1*y1+a2*y2;y2=y1;y1=y;o[i]+=y*g}}
 if(T.dr){const n=Math.tanh(T.dr*.5);let y=0,k=1-Math.exp(-6.283*3400/sr);for(let i=0;i<L;i++){const v=Math.tanh(o[i]*T.dr)/n*.55;y+=(v-y)*k;o[i]=y}}
 if(T.tr)for(let i=0;i<L;i++)o[i]*=.62+.38*Math.cos(6.283*T.tr*i/sr);
 let m=0;for(let i=0;i<L;i++)m=Math.max(m,Math.abs(o[i]));const e=Math.min(L,Math.floor(sr*.06));m=m||1;for(let i=0;i<L;i++)o[i]=o[i]/m*(i>L-e?(L-i)/e:1);return o}
function tamborT(kit,p,sr,rn=Math.random){const S={cru:{bd:[150,42,.28],sn:[210,150,.18,1500],tm:[190,85,.32],hh:[.05,7500],cy:[1.1,4200]},trovao:{bd:[120,30,.5],sn:[170,110,.3,900],tm:[130,52,.6],hh:[.07,6200],cy:[1.9,3000]},osso:{bd:[180,60,.16],sn:[900,700,.07,2600],tm:[420,300,.14],hh:[.025,9000],cy:[.6,5200]},lata:{bd:[230,90,.2],sn:[520,480,.16,2200],tm:[380,340,.22],hh:[.09,5200],cy:[.8,2600]},maquina:{bd:[90,38,.6],sn:[190,180,.22,3200],tm:[260,60,.4],hh:[.035,9500],cy:[1.3,7000]}}[kit]||{},q=S[p]||[.05,6000],to=p=='bd'||p=='sn'||p=='tm',d=to?q[2]:q[0],L=Math.floor(sr*(d*1.6+.03)),o=new Float32Array(L);let fa=0,h=0,z=0;const metal=kit=='lata'||kit=='osso';
 for(let i=0;i<L;i++){const t=i/sr,e=Math.exp(-t/d*4.2);let v=0;if(to){const f=q[1]+(q[0]-q[1])*Math.exp(-t*(p=='bd'?26:14));fa+=6.283*f/sr;v=Math.sin(fa)*e;if(metal)v=v*.7+Math.sin(fa*2.76)*e*.35+Math.sin(fa*5.4)*Math.exp(-t/d*9)*.2}if(p!='bd'&&p!='tm'||t<.012){const r=rn()*2-1,fc=to?(q[3]||1800):q[1],k=Math.exp(-6.283*fc/sr);h=k*(h+r-z);z=r;v+=h*(p=='sn'?.75*Math.exp(-t/d*3.4):to?.4:e)}o[i]=v}
 let m=0;for(const v of o)m=Math.max(m,Math.abs(v));for(let i=0;i<L;i++)o[i]/=m||1;return o}
/* ---------- fundir: duas pecas do mesmo tipo e raridade viram uma melhor ---------- */
const podeF=(a,b)=>!!a&&!!b&&a!==b&&a.slot==b.slot&&a.rar==b.rar&&a.rar<4;
/* ---------- aprender: cada rodada enche a barra pela parte que voce acertou. Duas rodadas boas bastam; o que ja encheu nao volta ---------- */
const ganhoA=(f,mais=0)=>Math.max(0,Math.min(1,f))*(56+mais*8);
function aprendeM(m,f,mais=0){m.b=Math.max(m.b||0,Math.round(f*100));const a=m.p>0?100:m.ap||0,g=ganhoA(f,mais);m.ap=Math.min(100,Math.round((a+g)*10)/10);if(m.p>0||!(m.v>0)||m.ap<100)return{entrou:false,ap:m.ap,ja:m.p>0};m.p=1;return{entrou:true,ap:100}}
if(typeof module!='undefined')module.exports={ganhoA,aprendeM,PESOS,pesoN,PODEL,podDe,CLSEL,AFINC,afinP,COMBO,comboDe,VAGASP,vagasP,encheP,CORTEP,NIVM,nivMel,tocouM,faltaM,raroDe,ESTAG,estagA,nivelAc,BIOE,ENC,CHANCE,sorteiaE,VIZ,vizinhoA,TIMB,timbDe,ondaT,tamborT,podeF,DONOS};
