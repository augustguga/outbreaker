'use strict';
/* ================= FICHA: musico, monstros e as contas da batalha. Sem tela e sem rede, para poder testar ================= */
if(typeof require!='undefined'&&typeof module!='undefined'&&typeof chefeDe=='undefined')Object.assign(globalThis,require('./balance.js'),require('./chefes.js'),require('./solos.js'));
const cl=(v,a,b)=>v<a?a:v>b?b:v;
Object.assign(EL,{n:['Puro','#d8d0e0'],F:['Brasa','#ff8a3d'],G:['Maré','#6fc8ee'],R:['Trovão','#ffe45c'],S:['Sombra','#a86be0'],L:['Luz','#fff0c0'],N:['Praga','#8fd06a']});
const FORTE={F:'N',N:'GR',G:'F',R:'Gn',S:'L',L:'S',n:''},fracoDe=e=>Object.keys(FORTE).filter(k=>FORTE[k].includes(e)).join('');
/* ---------- numeros da batalha tocada ---------- */
Object.assign(BAL,{duelo:{
 nota:[0,.7,.9,1.1],combo:.012,comboMax:.6,vida:1.3,dano:[5.6,1.75,.84],crit:1.6,
 // compassos em que o monstro ataca: quanto dói errar tudo, quanto passa mesmo acertando tudo
 golpe:1.25,passa:.1,defK:60,resiste:.75,guarda:.72,aberto:1.25,abertoN:3,guardaNota:[0,2,3,5],furia:1.7,surpresa:.5,emboscada:.25,
 chefe:2.5,regente:2,sangra:.38,fuga:.3,solo:[0,1.6,2.4,3.4],soloDano:3,sint:.5,sintMin:.65,banda:.55},
 // atributos de quem se esconde
 furt:{ver:118,luz:205,escuro:86,agacha:.5,mato:.3,costas:.35,olho:1.25,cai:.3,corre:112,anda:58,agachaRuido:0,cheiro:240}});
/* ---------- classes: o que cada estilo de musico faz pela sobrevivencia ---------- */
Object.assign(CLS.guerreiro,{d:'Bate forte e aguenta o tranco.',rn:'Poder: Quebra-osso',rd:'o maior dano de todos.',br:['Golpe','Couro','Fúria'],tr:[
 [['Mão pesada','dmg',.06,4],['Ponto fraco','crit',.03,3],['Nota que corta','critd',.15,3],['Clímax','solop',.25,2]],
 [['Couro grosso','hpp',.06,4],['Postura','def',3,4],['Pele de tambor','dr',.04,3],['Segundo fôlego','last',1,1]],
 [['Sangue quente','solo',.1,4],['Cadência','comb',.15,3],['Bote','amb',.1,2],['Sede','leech',.03,2]]]});
Object.assign(CLS.curandeiro,{d:'Mantém o grupo de pé até o sol nascer.',rn:'Poder: Alento',rd:'fere e cura a banda inteira.',br:['Cura','Fôlego','Coro'],tr:[
 [['Mãos leves','heal',.12,4],['Seiva','sregen',.01,3],['Sutura','sang',.25,3],['Milagre','last',1,1]],
 [['Corpo são','hpp',.06,4],['Pulmão','folego',.25,3],['Cabeça fria','san',.12,3],['Casca','dr',.04,3]],
 [['Voz larga','coro',.15,3],['Entrega','solo',.1,4],['Refrão cheio','solop',.25,2],['Fogo bom','fogo',.12,3]]]});
Object.assign(CLS.paladino,{d:'Carrega a luz e fica na frente.',rn:'Poder: Muralha',rd:'fere e protege a banda por 3 ataques.',br:['Escudo','Chama','Guarda'],tr:[
 [['Bronze','def',3,4],['Aço polido','dr',.04,3],['Espelho','refl',.08,3],['Bastião','last',1,1]],
 [['Pavio longo','luz',.2,4],['Chama alta','luzr',.12,3],['Fé','san',.12,3],['Não teme o escuro','escuro',.4,2]],
 [['Corpo firme','hpp',.06,4],['Lado a lado','coro',.15,3],['Prontidão','solo',.1,3],['Juramento','solop',.25,2]]]});
Object.assign(CLS.assassino,{d:'Ninguém vê chegar. Ninguém vê sair.',rn:'Poder: Degola',rd:'fere e deixa o monstro sangrando.',br:['Sombra','Lâmina','Passo'],tr:[
 [['Vulto','furt',.07,4],['Bote','amb',.1,3],['Pulmão','folego',.25,3],['Sumiço','esc',.35,2]],
 [['Fio','crit',.03,4],['Artéria','critd',.15,3],['Ferida aberta','poc',.08,3],['Golpe certo','dmg',.06,3]],
 [['Passo leve','passo',.15,4],['Braço bom','pedra',.25,2],['Isca forte','isca',.3,3],['Pés rápidos','vel',.04,3]]]});
Object.assign(CLS.bardo,{d:'Toca melhor e faz todos tocarem melhor.',rn:'Poder: Crescendo',rd:'fere e aumenta o dano da banda.',br:['Ritmo','Palco','Banda'],tr:[
 [['Ouvido','tol',.06,3],['Cadência','comb',.15,3],['Nota limpa','perf',.06,4],['Bis','solo',.1,3]],
 [['Crescendo','solop',.25,2],['Ponto alto','crit',.03,3],['Peso','dmg',.06,3],['Eco vital','leech',.03,2]],
 [['Harmonia','coro',.15,4],['Fogo bom','fogo',.12,4],['Cabeça fria','san',.12,3],['Alento','heal',.12,2]]]});
Object.assign(CLS.druida,{d:'Lê o rastro, o vento e a ferida.',rn:'Poder: Raiz',rd:'fere, envenena e limpa suas feridas.',br:['Seiva','Praga','Trilha'],tr:[
 [['Orvalho','sregen',.01,3],['Unguento','heal',.12,3],['Coágulo','sang',.25,3],['Tronco','hpp',.06,4]],
 [['Espinho','poc',.08,4],['Toxina','dotp',.2,3],['Florada','solop',.25,2],['Garra','dmg',.06,3]],
 [['Colheita','forage',.1,3],['Lama e folha','cheiro',.25,3],['Passo leve','passo',.15,3],['Isca forte','isca',.3,2]]]});
const KTX2={dmg:'+% dano',crit:'+% crítico',critd:'+% dano crítico',solop:'+% força dos poderes',hpp:'+% vida',def:'+ Defesa',dr:'−% dano recebido',last:'Uma vez por batalha, fica de pé com 25% da vida',solo:'+% carga dos poderes',comb:'+% bônus de combo',amb:'+% dano de emboscada',leech:'% do dano vira vida',heal:'+% cura de itens e poderes',sregen:'% de vida por compasso',sang:'−% tempo sangrando',folego:'+% fôlego preso',san:'−% perda de lucidez',coro:'+% bônus quando a banda acerta junto',fogo:'+% força dos bônus da fogueira',refl:'% do ataque volta ao defender bem',luz:'+% duração da tocha',luzr:'+% alcance da tocha',escuro:'+% tempo até o escuro atacar',furt:'−% distância em que é visto',esc:'−% dano ao fugir',poc:'% de o acerto abrir ferida no monstro',passo:'−% barulho dos passos',pedra:'+% alcance da pedra',isca:'+% duração das iscas',vel:'+% velocidade a pé',tol:'+% folga no tempo das notas',perf:'+% dano da nota perfeita',dotp:'+% dano das feridas que você abre',forage:'+% sorte e coleta',cheiro:'−% alcance do seu cheiro'};
Object.assign(KTX,KTX2);
const RUNAS={eco:{n:'Eco',d:'20% das notas batem duas vezes, a segunda com 40% da força',c:'cristal'},peso:{n:'Peso',d:'+20% de dano; errar na defesa dói 10% mais',c:'ferro'},muro:{n:'Muralha',d:'Defender sem erro dá escudo de 5% da vida',c:'pedra'},fluxo:{n:'Fluxo',d:'Os poderes carregam 25% mais rápido',c:'fibra'},praga:{n:'Praga',d:'Compasso de ataque limpo: 30% de abrir ferida',c:'cogumelo'},alma:{n:'Alma',d:'Compasso sem erro cura 2% da vida',c:'osso'},sede:{n:'Sede',d:'6% do dano vira vida',c:'carne'}};
/* ---------- monstros que faltavam na natureza: formas adultas e novas caras ---------- */
const NOVAS={
 fagulim:{n:'Cão de Brasa',r:0,b:[3,7],h:24,m:[.8,1.05,.85,1.3,.9],el:'F',bh:'bando',v:'osso',bpm:84,mo:'menor',mel:'0.4 2.4 4.4 2.4|4.4 2.4 0.8',d:'O couro abriu e o fogo ficou. Caça em círculo.'},
 fagorro:{n:'Mastim da Forja',r:1,b:[3,7],h:34,m:[1.05,1.2,1,1.4,1],el:'F',bh:'cacador',v:'osso',bpm:88,mo:'frigio',mel:'0.4 1.4 4.4 5.4|4.4 1.4 0.8',d:'As pegadas continuam acesas. Siga na direção contrária.'},
 fagnarok:{n:'Lobo da Pira',r:2,b:[3],h:50,m:[1.45,1.4,1.15,1.35,1.1],el:'F',bh:'cacador',v:'grave',bpm:92,mo:'frigio',mel:'0.4 4.4 7.4 4.4|5.4 4.4 0.8',d:'Nove caudas. Cada uma foi alguém.'},
 brotim:{n:'Brotim Podre',r:0,b:[0,1],h:22,m:[.95,.85,1.1,.9,1.1],el:'N',bh:'presa',v:'corda',bpm:70,mo:'menor',mel:'0.4 4.4 2.4 4.4|3.4 1.4 0.8',d:'A casca anda sozinha. O que havia dentro já saiu.'},
 ramalude:{n:'O Enraizado',r:1,b:[0,1],h:36,m:[1.25,1.05,1.2,.95,1.2],el:'N',bh:'terr',v:'corda',bpm:72,mo:'dorico',mel:'0.4 4.4 5.4 4.4|3.4 1.4 0.8',d:'Uma mão ainda acena entre os galhos.'},
 carvalira:{n:'Forca Velha',r:2,b:[1],h:56,m:[1.7,1.25,1.45,.8,1.35],el:'N',bh:'terr',v:'corda',bpm:68,mo:'menor',mel:'0.4 4.4 7.8|5.4 4.4 0.8',d:'Uma floresta de pé. Ela conta as cabeças de quem entra.'},
 gotuba:{n:'Isca-Viva',r:0,b:[2],h:22,m:[.95,.95,1,1,1],el:'G',bh:'chuva',v:'sopro',bpm:66,mo:'dorico',mel:'0.4 3.4 4.8|3.4 1.4 0.8',d:'A luzinha no brejo não é um lampião.'},
 marulho:{n:'Marulho',r:1,b:[2],h:32,m:[1.2,1.1,1.15,1.2,1.1],el:'G',bh:'cacador',v:'sopro',bpm:70,mo:'dorico',mel:'0.4 3.4 4.4 5.4|4.4 1.4 0.8',d:'Nada no ar quando chove. Você ouve os dentes antes.'},
 baritono:{n:'Dom Afogado',r:2,b:[2],h:50,m:[1.55,1.35,1.3,1.1,1.15],el:'G',bh:'cacador',v:'grave',bpm:74,mo:'dorico',mel:'0.8 4.4 5.4|7.4 4.4 0.8',d:'Os que ele afogou saem pelas costas dele e ainda pedem ajuda.'},
 lebrumbo:{n:'Lebre do Cadafalso',r:1,b:[0],h:38,m:[1.1,1.15,1,1.4,1],el:'n',bh:'terr',v:'grave',bpm:84,mo:'menor',mel:'0.4 0.4 4.4 0.4|4.4 0.4 0.8',d:'Bate no próprio peito para chamar os outros.'},
 lumiaria:{n:'Mãe dos Círios',r:1,b:[6],h:42,m:[1.05,1.1,1,1.25,1.4],el:'L',bh:'noite',v:'sino',bpm:68,mo:'menor',mel:'2.4 4.4 5.4 7.4|4.4 2.4 0.8',d:'A luz mais bonita da mata. Ninguém voltou de perto dela.'},
 cogumestre:{n:'Prior do Mofo',r:1,b:[6],h:46,m:[1.4,1.05,1.35,.6,1.3],el:'N',bh:'calma',v:'sopro',bpm:60,mo:'dorico',mel:'0.4 2.4 4.8|3.4 2.4 0.8',d:'Cuida de um jardim de corpos. Alguns ainda se mexem.'},
 invernal:{n:'Invernal',r:1,b:[4],h:44,m:[1.15,1.3,1,1.45,1.1],el:'G',bh:'bando',v:'voz',bpm:76,mo:'menor',mel:'0.4 4.4 7.8|5.4 4.4 0.8',d:'Duas cabeças. Uma dorme, a outra vigia você.'},
 cronocoruja:{n:'A Vigia Cega',r:1,b:[4,1],h:44,m:[1.15,1.15,1.1,1.6,1.4],el:'n',bh:'noite',v:'sino',bpm:80,mo:'menor',mel:'0.4 4.4 0.4 7.4|4.4 0.4 0.8',d:'Sabe a hora em que cada um morre. Olha muito para você.'},
 vitralha:{n:'Santa de Vidro',r:1,b:[7],h:44,m:[1.05,1.3,.9,1.45,1.05],el:'N',bh:'terr',v:'vidro',bpm:76,mo:'frigio',mel:'0.4 1.4 4.4 5.4|4.4 1.4 0.8',d:'Três cabeças de vidro. Só concordam quando estão com fome.'},
 sapabade:{n:'Abade do Lodo',r:1,b:[2],h:48,m:[1.45,1.2,1.3,.8,1.7],el:'N',bh:'calma',v:'grave',bpm:54,mo:'dorico',mel:'0.8 4.8|3.4 2.4 0.8',d:'Carrega as covas nas costas e canta por elas.'},
 tempestusa:{n:'Viúva da Tormenta',r:2,b:[6],h:58,m:[1.3,1.5,.95,1.15,1.3],el:'R',bh:'calma',v:'vidro',bpm:64,mo:'dorico',mel:'0.4 2.4 4.4 6.4|7.8 4.8',d:'Uma tempestade que aprendeu a flutuar devagar.'},
 quartzarca:{n:'Rei de Quartzo',r:2,b:[7],h:60,m:[1.9,1.25,1.8,.5,1.6],el:'n',bh:'terr',v:'osso',bpm:52,mo:'menor',mel:'0.8 4.8|7.4 4.4 0.8',d:'Uma catedral que se levantou para ver quem respirava.'},
 // criaturas de evento: nunca nascem sozinhas
 wendigo:{n:'Wendigo',r:3,b:[],ev2:1,h:66,m:[2.4,1.5,1.2,1.4,1.4],el:'S',bh:'cacador',v:'voz',bpm:84,mo:'frigio',mel:'0.4 1.4 4.4 1.4|5.4 4.4 1.4 0.4',d:'Já foi gente. Já foi cervo. Agora é só fome, e a fome sente cheiro de sangue.'},
 cego:{n:'O Cego',r:3,b:[],ev2:1,h:46,m:[1.8,1.35,1.1,1.5,1.2],el:'n',bh:'cacador',v:'osso',bpm:76,mo:'frigio',mel:'0.4 0.4 1.4 4.4|0.4 3.4 1.8',d:'Sem olhos. Cada passo seu é um clarão para ele.'},
 imitador:{n:'O Imitador',r:3,b:[],ev2:1,h:44,m:[2,1.3,1.2,1,1.2],el:'F',bh:'terr',v:'corda',bpm:80,mo:'dom',mel:'0.4 2.4 4.4 2.4|5.4 4.4 1.8',d:'Usa os rostos de quem comeu, um em cada mão. Decorou até a voz.'}};
for(const k in NOVAS)BST[k]=NOVAS[k];
const HORROR={murmurador:'Fala o nome de quem se perdeu. Às vezes, o seu.',rastejante:'Segue o calor dos passos.',enxame:'Muitos olhos, uma fome.',lebre:'Bate os pés para avisar os outros que achou carne.',lume:'Carrega a ninhada na luz. A ninhada come por baixo da pele.',medusa:'Desce das copas em silêncio e abraça.',chapeu:'Só canta quando pisam na raiz. É um aviso para os outros.',sapo:'Fez voto de silêncio. Mata quem faz barulho.',lobo:'A costela é aberta de nascença. Nunca vem sozinho.',coruja:'Vira a cabeça a cada tempo. No quarto, ela já viu você.',unicornio:'Não odeia você. Apenas julgou.',fada:'Conta seus erros em voz alta, para que os outros ouçam.',golem:'Acorda uma vez por século, com fome.'};
for(const k in HORROR)BST[k].d=HORROR[k];
for(const k in BST){BST[k].wk=fracoDe(BST[k].el);BST[k].rs=BST[k].el=='n'?'':BST[k].el}
/* ---------- ficha do musico ---------- */
// conjunto da Lua de Sangue: 2 pecas dao dano, 3 dao roubo de vida e escondem da lua
const pecasLua=d=>Object.values(d.gear||{}).filter(g=>g&&g.lua).length;
function heroUnit(d,id,name){const H=BAL.hero,C=CLS[d.cls]||CLS.guerreiro,a={},L=d.lvl,pt=d.attr||{},ps={};C.tr.forEach((b,i)=>b.forEach((n,j)=>{const r=(d.tree||{})[i+'-'+j]||0;if(r)ps[n[1]]=(ps[n[1]]||0)+r*n[2]}));
 for(const k in ATT)a[k]=H.base+(L-1)*(H.grow+(C.main.includes(k)?H.main:0))+(C.main.includes(k)?3:0)+(pt[k]||0);
 const g={};for(const k in d.gear||{}){const q=d.gear[k];if(!q)continue;for(const z in q.st)g[z]=(g[z]||0)+q.st[z]*(1+(q.plus||0)*.08)}for(const k in d.buffs||{}){const b=d.buffs[k];if(b)g[k]=(g[k]||0)+b.v}
 a.vel+=(g.vel||0);{const I=(d.gear||{}).inst;if(I&&I.el&&I.imb)g.elem=(g.elem||0)+I.imb*.08;const l=pecasLua(d);if(l>=2)g.dmg=(g.dmg||0)+.1;if(l>=3)g.leech=(g.leech||0)+.04}a.pot+=(g.atk||0)*.4;a.def+=(g.def||0)*.8+(ps.def||0);
 const mais=(k,v)=>ps[k]=(ps[k]||0)+v,cx=k=>Math.max(0,a[k]-8);mais('solo',cx('en')*.008);mais('vel',cx('vel')*.003);mais('passo',cx('vel')*.006);mais('crit',cx('pre')*.003);mais('comb',cx('rit')*.015);mais('sang',cx('res')*.01);mais('san',cx('res')*.01);for(const[k,m]of[['sang',.9],['san',.8],['passo',.75],['furt',.6],['vel',.3]])if(ps[k])ps[k]=Math.min(m,ps[k]);
 const max=Math.round((H.hp+(L-1)*H.hpL+a.vida*H.hpV+(g.hp||0))*(1+(ps.hpp||0)));
 return{id,side:'h',name,lvl:L,cls:d.cls,inst:d.inst,look:d.look,a,ps,max,hp:cl(Math.round(d.hp||max),1,max),sh:Math.round((g.shield||0)*3),el:(d.gear&&d.gear.inst&&d.gear.inst.el)||'n',rn:(d.rn||[]).filter(Boolean),g:{dmg:cl((g.dmg||0)+(ps.dmg||0),0,.8),crit:cl((g.crit||0)+(ps.crit||0),0,.4),critd:cl((g.critd||0)+(ps.critd||0),0,1),elem:cl(g.elem||0,0,.5),leech:cl((g.leech||0)+(ps.leech||0),0,.15),heal:cl((g.heal||0)+(ps.heal||0),0,1),solo:cl((g.solo||0)+(ps.solo||0),0,1)},dom:BAL.dom((d.dom||{})[d.inst]||0)}}
// dano de um compasso de ataque tocado sem erro
const forca=(u,m)=>{const B=BAL.duelo;let v=(B.dano[0]+u.lvl*B.dano[1]+u.a.pot*B.dano[2])*(1+u.g.dmg)*(u.rn.includes('peso')?1.2:1);if(m)v*=passaM(u,m);return v};
// quanto do dano atravessa: defesa, elemento, resistencia e guarda
function passaM(u,m){const B=BAL.duelo;let z=1-(m.df||0)/((m.df||0)+B.defK);if(u.el!='n'){if(m.wk&&m.wk.includes(u.el))z*=1.2+u.g.elem;else if(m.rs&&m.rs==u.el)z*=B.resiste}if(m.gd>0)z*=B.guarda;else if(m.ab>0)z*=B.aberto;return z}
// nota certa gasta a guarda; elemento forte gasta o dobro. Devolve verdadeiro quando ela quebra
function gastaGuarda(u,m,g,x=1){if(!(m.gd>0))return false;m.gd-=BAL.duelo.guardaNota[g]*x*(m.wk&&m.wk.includes(u.el)?2:1);if(m.gd>0)return false;m.gd=0;m.ab=BAL.duelo.abertoN;return true}
// fracao do ataque que passa pela Defesa
const couro=u=>cl(1-(u.a.def-8)/(u.a.def+70),.4,1.05)*(1-(u.ps.dr||0));
const comboM=(u,c)=>1+Math.min(BAL.duelo.comboMax,c*BAL.duelo.combo*(1+(u.ps.comb||0)));
/* ---------- ficha do monstro ---------- */
const PADRAO={cacador:'AADA',bando:'ADAD',noite:'AAD',chuva:'AAAD',terr:'ADDA',calma:'AAAD',presa:'AAD'};
const songDe=m=>m.dread?'dread':m.boss?'b'+((m.seed||0)%6):m.reg?'reg':m.k;
function monstro(m,id){const M=BAL.mon,B0=BAL.duelo,L=m.lvl,B=m.boss?{n:m.name,m:[B0.chefe,.9,1.15,1,1.4],...BOS[(m.seed||0)%6]}:m.reg?{...REG,m:[B0.regente,1.4,1.1,1,1.5]}:m.k=='gatuno'?{n:'Gatuno',m:[.8,.8,.9],el:'n',wk:'L',bh:'presa'}:BST[m.k],q=B.m,z=1+(m.inf?.12:0)+(m.mut?.18:0),max=Math.round((M.hp+L*M.hpL)*q[0]*z*B0.vida*(m.vz||1));
 const o={id,side:'m',k:m.k,name:m.name||B.n,lvl:L,boss:m.boss?1:0,reg:m.reg?1:0,seed:m.seed||0,inf:m.inf||0,mut:m.mut||0,el:B.el||'n',wk:B.wk||'',rs:B.el&&B.el!='n'?B.el:'',df:(M.df+L*M.dfL)*(q[2]||1),re:q[4]||1,gd:0,gdm:m.boss||m.reg||B.ev2?100:(q[2]||1)>=1.3?60:0,ab:0,final:m.final?1:0,dread:m.dread?1:0,hp:max,max,at:(M.at+L*M.atL)*q[1]*z*B0.golpe,pad:m.boss||m.reg?(typeof CHEFES!='undefined'?chefeDe(m).pad:'AADAAF'):typeof PODER!='undefined'&&PODER[m.k]?PODER[m.k].pad:B.ev2?'AADAAF':PADRAO[B.bh]||'AAD',cd:B.cd||''};o.gd=o.gdm;return o}
// fase pela vida: 0 inteiro, 1 ferido, 2 desesperado
const faseDe=(hp,max)=>hp/max>.62?0:hp/max>.28?1:2;
if(typeof module!='undefined')module.exports={passaM,gastaGuarda,pecasLua,FORTE,NOVAS,RUNAS,heroUnit,monstro,forca,couro,comboM,faseDe,fracoDe,songDe,PADRAO};
