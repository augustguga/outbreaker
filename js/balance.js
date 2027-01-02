'use strict';
/* ================= BALANCEAMENTO: todos os numeros do combate moram aqui ================= */
const BAL={
 // qualidade da execucao: nota minima, dano recebido, forca do ataque, multiplicador da reacao, potencia da reacao
 grade:[{n:'Falha',q:0,take:1,atk:.3,rc:0,rp:0,c:'#ff6a6a'},{n:'Ruim',q:25,take:.85,atk:.5,rc:0,rp:0,c:'#ff9a6a'},{n:'Regular',q:45,take:.65,atk:.75,rc:.5,rp:.6,c:'#ffd27a'},{n:'Bom',q:65,take:.45,atk:1,rc:1,rp:1,c:'#8fe3c8'},{n:'Excelente',q:82,take:.28,atk:1.15,rc:1.25,rp:1.2,c:'#8fc8ff'},{n:'Perfeito',q:94,take:.15,atk:1.3,rc:1.6,rp:1.5,c:'#ffe9a8'}],
 score:{notas:.55,tempo:.35,seq:.10,livre:.5,sobra:.3,piso:.4},
 // folga de tempo em segundos: so o ritmo, normal, rigido
 janela:[.2,.15,.11],
 // corda anterior soando: quanto a nota nova precisa crescer, e quanto a antiga pode crescer
 corda:{nova:1.3,velha:1.2,parada:1},
 // rede: intervalo base entre envios de posicao, mais por pessoa, longe e em luta (ms)
 rede:{base:160,pessoa:80,longe:1200,luta:1500,vivo:2500},
 xp:l=>Math.floor(80*Math.pow(l,1.8)),win:l=>14+l*9,ptsAttr:3,ptsTree:1,maxLvl:40,
 hero:{hp:62,hpL:6,hpV:3,en:34,enE:1.1,enReg:5,base:8,grow:.55,main:.35},
 mon:{hp:62,hpL:10,at:7,atL:2.6,df:4,dfL:.85,vel:9,velL:.5,res:6,resL:.7},
 defK:60,potK:50,lvl:.03,lvlMax:.3,mulMax:2.5,crit:.04,critPre:.0028,critMax:.4,critD:1.5,
 react:{max:.6,attr:.0022,own:.65},party:{hp:.8,at:.18},
 basic:.5,healDecay:.85,dot:{veneno:.03,sangue:.04,fogo:.03},dotBoss:.34,ctrlImmune:2,
 cap:{life:.35,base:[.45,.25,.12],q:[0,0,0,1,1.25,1.5],cond:.1,dom:.1,bio:.05,max:.9,tries:3},
 // turno em banda: nota de quem cai ou atrasa, folga de rede, prazo para escolher (ms), segundos com a aba escondida
 turno:{regular:45,folga:7000,escolha:75000,fora:8,conta:2,tempoMin:.6},
 respec:l=>40+l*10,dom:x=>Math.min(20,Math.floor(Math.sqrt(x/70)))};
const gradeOf=q=>{let i=0;BAL.grade.forEach((g,k)=>{if(q>=g.q)i=k});return i};
const ATT={vida:['Vida','mais pontos de vida'],en:['Energia','o Solo carrega 0,8% mais rápido por ponto'],pot:['Potência','mais dano por nota'],def:['Defesa','reduz o dano recebido'],vel:['Agilidade','anda 0,3% mais rápido e faz 0,6% menos barulho por ponto'],pre:['Precisão','0,3% de crítico por ponto'],rit:['Ritmo','o combo rende 1,5% mais por ponto'],res:['Resistência','sangra 1% menos tempo e perde 1% menos lucidez por ponto']};
/* condicoes. neg: ruim, ctrl: controle, max: acumulo, t: turnos */
const CND={
 veneno:{n:'Envenenado',c:'#9ad05a',neg:1,t:3,max:5,d:'Perde vida a cada turno, por dose.',rm:'Druida, Curandeiro ou antídoto'},
 sangue:{n:'Sangrando',c:'#e0405a',neg:1,t:2,max:3,d:'Perde vida ao agir, por dose.',rm:'cura ou bandagem'},
 hipnose:{n:'Hipnotizado',c:'#c98af0',neg:1,ctrl:1,t:1,max:1,d:'O inimigo escolhe a próxima ação.',rm:'defesa Excelente'},
 atordoa:{n:'Atordoado',c:'#ffe45c',neg:1,ctrl:1,t:1,max:1,d:'Perde a ação, mas ainda defende.',rm:'passa em 1 turno'},
 lento:{n:'Lento',c:'#8fa8d0',neg:1,t:2,max:1,d:'Velocidade reduzida em 30%.',rm:'melodia de velocidade'},
 silencio:{n:'Silenciado',c:'#a8a0b8',neg:1,ctrl:1,t:2,max:1,d:'Só a melodia básica funciona.',rm:'Bardo ou tônico'},
 confuso:{n:'Confuso',c:'#f0a0d8',neg:1,ctrl:1,t:2,max:1,d:'O alvo da ação é sorteado.',rm:'defesa Boa'},
 queima:{n:'Queimando',c:'#ff8a3d',neg:1,t:3,max:1,d:'Perde vida e 15% da Potência.',rm:'gelo ou Druida'},
 gelo:{n:'Congelado',c:'#a4e0ff',neg:1,ctrl:1,t:1,max:1,d:'Velocidade pela metade. Se já estava lento, perde a ação.',rm:'fogo'},
 maldito:{n:'Amaldiçoado',c:'#7a4ab0',neg:1,t:99,max:3,d:'Cada acúmulo tira 20% da cura recebida.',rm:'Druida ou fogueira'},
 regen:{n:'Regenerando',c:'#7ee08a',t:3,max:3,d:'Recupera vida a cada turno.'},
 forca:{n:'Fortalecido',c:'#ff9a5a',t:2,max:1,d:'Causa 20% mais dano.'},
 veloz:{n:'Veloz',c:'#8ff0e0',t:2,max:1,d:'Velocidade 30% maior.'},
 mira:{n:'Afinado',c:'#ffe9a8',t:2,max:1,d:'Mais tolerância no tempo e mais crítico.'},
 firme:{n:'Firme',c:'#8fb0ff',t:2,max:1,d:'Recebe 20% menos dano.'},
 vigor:{n:'Inspirado',c:'#ffd27a',t:3,max:1,d:'Recupera mais energia por turno.'},
 puro:{n:'Protegido',c:'#fff0c0',t:2,max:1,d:'Imune a novas condições.'},
 contra:{n:'Em guarda',c:'#ffb0a0',t:2,max:1,d:'Chance de reação maior.'},
 afin:{n:'Em harmonia',c:'#c9b4ff',t:2,max:1,d:'A próxima melodia sai mais forte.'},
 marca:{n:'Exposto',c:'#ff7a9a',neg:1,t:2,max:1,d:'Defesa reduzida em 30%.',rm:'Druida'}};
const EL={n:['Puro','#d8d0e0'],F:['Fogo','#ff8a3d'],G:['Gelo','#8fd6ee'],R:['Raio','#ffe45c'],S:['Sombra','#a86be0'],L:['Luz','#fff0c0'],N:['Natureza','#8fd06a']};
const SCH={atk:'Ataque',cura:'Cura',def:'Defesa',ctrl:'Controle',sup:'Suporte',pur:'Purificação'};
/* ---------- classes. main: atributos que crescem mais; rx: reacao; aff: escolas favorecidas ---------- */
const CLS={
 guerreiro:{n:'Guerreiro',c:'#ff8a6a',d:'Aguenta o golpe e devolve.',main:['vida','pot'],rx:'contra',base:.20,rn:'Reflexo de Combate',rd:'Contra-ataca com 60% do golpe básico.',at:'pot',aff:{atk:.12},sk:'investida',br:['Contra-ataque','Resistência','Crítico'],tr:[
  [['Olho no golpe','rc',.03,4],['Resposta pesada','rp',.12,3],['Lâmina na réplica','cnb',.2,2],['Fúria em cadeia','wk',.1,2]],
  [['Couro grosso','hpp',.05,4],['Postura','def',2,4],['Pele de tambor','dr',.03,3],['Segundo fôlego','last',1,1]],
  [['Mão firme','pot',2,4],['Ponto fraco','crit',.025,4],['Golpe limpo','perf',.08,3],['Clímax','critd',.15,2]]]},
 curandeiro:{n:'Curandeiro',c:'#7ee08a',d:'Transforma defesa em vida para a banda.',main:['en','res'],rx:'cura',base:.25,rn:'Harmonia Vital',rd:'Cura o aliado mais ferido.',at:'res',aff:{cura:.25,atk:.05},sk:'balsamo',br:['Cura direta','Regeneração','Coro'],tr:[
  [['Mãos leves','heal',.05,4],['Harmonia plena','rc',.03,4],['Toque perfeito','rp',.12,3],['Milagre','last',1,1]],
  [['Seiva','rregen',.25,2],['Fôlego','enr',1,3],['Raiz funda','res',2,4],['Corpo são','cr',.08,3]],
  [['Voz larga','hall',.1,3],['Alívio','rcl',.15,3],['Reserva','enm',4,4],['Coro','heal',.06,3]]]},
 paladino:{n:'Paladino',c:'#ffd27a',d:'Protege quem está ao lado.',main:['def','vida'],rx:'escudo',base:.30,rn:'Muralha',rd:'Ganha escudo de 10% da vida.',at:'def',aff:{def:.25},sk:'egide',br:['Escudo','Reflexão','Guarda'],tr:[
  [['Bronze','rp',.1,4],['Prontidão','rc',.03,4],['Muralha dupla','shall',.2,2],['Bastião','shp',.1,3]],
  [['Espelho','refl',.05,4],['Aço polido','def',2,4],['Eco do golpe','refl',.05,2],['Juramento','wk',.08,2]],
  [['Guarda da banda','guard',.03,3],['Corpo firme','hpp',.05,4],['Vontade','cr',.08,3],['Último a cair','aegis',1,1]]]},
 assassino:{n:'Assassino',c:'#e070a0',d:'Age primeiro e deixa o inimigo definhar.',main:['vel','pre'],rx:'corte',base:.25,rn:'Corte Seco',rd:'Causa sangramento.',at:'pre',aff:{ctrl:.2,atk:.05},sk:'veneno',br:['Sangue','Veneno','Iniciativa'],tr:[
  [['Fio','rc',.03,4],['Ferida aberta','blc',.06,3],['Artéria','rp',.15,3],['Sede','leech',.02,3]],
  [['Presa','poc',.06,4],['Toxina','dotp',.1,3],['Carrasco','vp',.1,3],['Dose extra','xdose',1,1]],
  [['Passo leve','vel',2,4],['Primeiro ato','first',4,2],['Ponto vital','crit',.025,4],['Vulto','velp',1,1]]]},
 bardo:{n:'Bardo',c:'#c9a0ff',d:'Faz todos tocarem melhor.',main:['rit','pot'],rx:'energia',base:.30,rn:'Contracanto',rd:'Devolve energia a cada um da banda.',at:'rit',aff:{sup:.25,atk:.12},sk:'refrao',br:['Energia','Harmonia','Crescendo'],tr:[
  [['Contracanto','rc',.03,4],['Ar nos pulmões','enm',4,4],['Refrão farto','rp',.15,3],['Bis','free',.08,2]],
  [['Ouvido da banda','tol',.06,3],['Terça acima','harm',.05,4],['Nota longa','buffd',1,1],['Voz que solta','rsil',1,1]],
  [['Cadência','rit',2,4],['Crescendo','cres',.03,3],['Palco','pot',2,3],['Final','perf',.1,2]]]},
 druida:{n:'Druida',c:'#a8d86a',d:'Limpa a praga e as feridas.',main:['res','pot'],rx:'limpa',base:.25,rn:'Seiva Limpa',rd:'Remove uma condição de um aliado.',at:'res',aff:{pur:.25,cura:.08},sk:'orvalhar',br:['Purificação','Natureza','Regeneração'],tr:[
  [['Seiva','rc',.03,4],['Água clara','rp',.2,3],['Contra a praga','vc',.1,4],['Bênção','rpuro',.3,2]],
  [['Espinho','poc',.05,3],['Raízes','pot',2,4],['Colheita','forage',.1,3],['Floração','nat',.1,3]],
  [['Orvalho','sregen',.01,2],['Casca','res',2,4],['Broto','rregen',.25,2],['Estações','heal',.05,3]]]}};
const TREQ=[1,4,8,13];
const KTX={rc:'+% chance de reação',rp:'+% potência da reação',cnb:'% de o contra-ataque sangrar',wk:'+% dano em alvo com condição',hpp:'+% vida',def:'+ Defesa',dr:'−% dano recebido',last:'Sobrevive uma vez por luta com 25% da vida',pot:'+ Potência',crit:'+% crítico',perf:'+% dano em execução Perfeita',critd:'+% dano crítico',heal:'+% cura feita',rregen:'% de a reação dar regeneração',enr:'+ energia por turno',res:'+ Resistência',cr:'+% resistência a condições',hall:'% da cura vai para toda a banda',rcl:'% de a reação limpar veneno',enm:'+ energia máxima',shall:'% do escudo vai para cada aliado',shp:'+% escudo',refl:'% do dano recebido volta',guard:'−% dano da banda',aegis:'Protege uma vez o aliado com menos de 30% da vida',blc:'% de ataques sangrarem',leech:'% do dano vira vida',poc:'% de ataques envenenarem',dotp:'+% dano de veneno e sangramento',vp:'+% dano em envenenados',xdose:'Veneno aplica 1 dose extra',vel:'+ Velocidade',first:'+ Velocidade na primeira rodada',velp:'Execução Perfeita deixa Veloz',free:'% de a melodia sair sem custo',tol:'+% tolerância de tempo da banda',harm:'+% na próxima melodia de um aliado',buffd:'Efeitos positivos duram 1 turno a mais',rsil:'A reação também tira o silêncio',rit:'+ Ritmo',cres:'+% dano por rodada, até 5',vc:'+% dano em criaturas contaminadas',rpuro:'% de a reação proteger contra condições',forage:'% de achar recurso extra ao vencer',nat:'+% em melodias de Natureza',sregen:'% da vida recuperada por turno'};
const ktx=(k,v)=>{const s=KTX[k]||k,p=s.includes('%')&&v<1.0001,q=p?Math.round(v*1000)/10:v;return s.startsWith('+')?'+'+q+s.slice(1):s.startsWith('−')?'−'+q+s.slice(1):s.startsWith('%')?q+s:s};
/* ---------- melodias de combate: [nome, escola, potencia, energia, recarga, alvo, elemento, dificuldade, efeitos, descricao] ---------- */
const SKR={
 basica:['Golpe de som','atk',17,0,0,'um','n',1,[],'O pulso do seu instrumento. Nunca gasta energia.'],
 investida:['Investida','atk',26,9,1,'um','n',1,[['cond','marca',.35,1]],'Pancada que pode deixar o alvo exposto.'],
 balsamo:['Bálsamo','cura',0,10,1,'aliado','L',1,[['heal',.24]],'Cura forte em um aliado.'],
 egide:['Égide','def',0,9,2,'banda','L',1,[['shield',.12],['buff','firme',2]],'Escudo para a banda e mais firmeza.'],
 veneno:['Gota a gota','ctrl',12,8,1,'um','N',1,[['cond','veneno',.85,2]],'Duas doses de veneno.'],
 refrao:['Refrão','sup',0,8,2,'banda','n',1,[['buff','forca',2],['energy',5]],'A banda bate mais forte e recupera fôlego.'],
 orvalhar:['Orvalhar','pur',14,9,1,'um','N',1,[['cleanse',1],['buffself','regen',2]],'Fere com natureza, limpa um aliado e regenera.'],
 // cancoes da fogueira
 brasa:['Brasa Mansa','atk',22,8,1,'um','F',1,[['cond','queima',.45,1]],'Fogo baixo que continua ardendo.'],
 orvalho:['Passo de Orvalho','sup',0,8,3,'banda','N',1,[['buff','veloz',2]],'A banda inteira fica mais rápida.'],
 folhas:['Folhas Secas','atk',18,10,2,'todos','N',2,[],'Corta todos os inimigos.'],
 toco:['O Toco que Canta','cura',0,10,2,'banda','N',2,[['heal',.11],['buff','regen',2]],'Cura leve que continua.'],
 lanterna:['Lanterna do Brejo','pur',0,9,2,'banda','L',2,[['cleanse',2],['buff','puro',1]],'Limpa e protege por um turno.'],
 junco:['Junco e Lodo','ctrl',14,9,2,'um','N',2,[['cond','lento',.8,1]],'Prende os pés do inimigo.'],
 areia:['Areia nos Dentes','ctrl',15,10,3,'um','n',2,[['cond','silencio',.55,1]],'Cala as habilidades do inimigo.'],
 ciranda:['Ciranda dos Ossos','atk',24,11,2,'um','S',2,[['cond','sangue',.6,1]],'Dança que abre feridas.'],
 neve:['Primeira Neve','ctrl',16,10,2,'um','G',2,[['cond','gelo',.6,1]],'Congela a vez do inimigo.'],
 serra:['Eco da Serra','def',0,9,2,'banda','n',2,[['shield',.1],['buff','contra',2]],'Escudo e reações mais frequentes.'],
 pulso:['Pulso Vermelho','atk',34,14,2,'um','S',3,[['self',.05]],'Dano alto que cobra 5% da sua vida.'],
 cicatriz:['Cicatriz','atk',24,12,2,'um','S',3,[['leech',.4]],'Rouba 40% do dano como vida.'],
 vesperal:['A Canção de Vesperal','cura',0,16,4,'banda','L',3,[['heal',.2],['cleanse',1]],'Cura grande para todos.'],
 vigilia:['Vigília de Oda','def',0,14,4,'banda','L',3,[['shield',.18],['buff','puro',2]],'Muralha de som contra condições.'],
 compasso:['O Último Compasso','atk',42,18,4,'um','S',4,[['cond','atordoa',.35,1]],'O golpe final do Rei Quieto.'],
 andarilho:['Dueto do Andarilho','sup',0,12,3,'banda','n',3,[['energy',10],['buff','afin',2]],'Energia e harmonia para a banda.'],
 // assinaturas das criaturas
 murmurador:['Murmúrio','ctrl',14,9,2,'um','S',1,[['cond','confuso',.6,1]],'Sussurros que desorientam.'],
 rastejante:['Rastro Quente','atk',21,8,1,'um','S',1,[['cond','sangue',.45,1]],'Arrasta e rasga.'],
 carpideira:['Choro da Carpideira','ctrl',12,12,3,'um','S',2,[['cond','hipnose',.55,1]],'O inimigo age contra a própria vontade.'],
 enxame:['Mil Asas','atk',15,10,2,'todos','R',2,[['cond','sangue',.3,1]],'Fere todos ao mesmo tempo.'],
 oco:['Galhada','atk',28,12,2,'um','n',2,[['cond','atordoa',.35,1]],'Investida que atordoa.'],
 afogado:['Maré Morta','ctrl',17,9,2,'um','G',1,[['cond','lento',.7,1]],'Peso de água parada.'],
 costela:['Lasca','atk',23,8,1,'um','n',1,[['cond','sangue',.5,1]],'Ossos afiados.'],
 geada:['Beijo de Geada','ctrl',18,11,2,'um','G',2,[['cond','gelo',.65,1]],'Reduz a velocidade e pode parar o alvo.'],
 lebre:['Tamborilar','sup',0,7,3,'banda','n',1,[['buff','veloz',2],['energy',3]],'Pés rápidos para todos.'],
 lume:['Luz de Colo','cura',0,9,1,'aliado','L',1,[['heal',.18],['buff','regen',2]],'Cura que continua brilhando.'],
 medusa:['Descarga','atk',30,13,2,'um','R',3,[['cond','atordoa',.25,1]],'Raio de alto dano.'],
 chapeu:['Esporos','ctrl',10,8,2,'todos','N',1,[['cond','veneno',.6,1]],'Veneno leve em todos.'],
 sapo:['Voto de Silêncio','ctrl',16,10,3,'um','N',2,[['cond','silencio',.7,1]],'O monge exige silêncio.'],
 lira:['Sanguessuga','atk',20,10,2,'um','S',2,[['leech',.5]],'Metade do dano vira vida.'],
 vibora:['Presa de Vidro','ctrl',15,8,1,'um','N',1,[['cond','veneno',.8,2]],'Veneno rápido.'],
 escorpiao:['Ferrão','atk',26,13,3,'um','R',3,[['cond','veneno',.9,3]],'Três doses de uma vez.'],
 golem:['Quartzo','def',0,10,3,'banda','n',2,[['shield',.15]],'Escudo grosso para a banda.'],
 lobo:['Uivo','sup',0,9,3,'banda','n',2,[['buff','forca',2],['buff','veloz',1]],'A matilha avança.'],
 coruja:['Tique-Taque','sup',0,10,3,'banda','n',3,[['buff','mira',3],['energy',4]],'Todos tocam com mais folga.'],
 aranha:['Teia Rubra','ctrl',20,12,2,'um','S',3,[['cond','sangue',.7,2],['cond','lento',.5,1]],'Contaminação do Carmesim: sangra e prende.'],
 olho:['Olhar Fixo','ctrl',15,11,3,'um','S',2,[['cond','hipnose',.45,1],['cond','marca',.6,1]],'Hipnotiza e expõe.'],
 devorador:['Mordida Vazia','atk',32,12,2,'um','S',2,[['cond','maldito',.6,1]],'Ataque destrutivo da Corrupção.'],
 verme:['Escavar','atk',23,14,3,'todos','S',3,[['cond','marca',.4,1]],'Abre o chão sob todos.'],
 unicornio:['Trote Sagrado','atk',29,12,2,'um','L',3,[['buffself','firme',2]],'Luz que fere e protege você.'],
 fada:['Pó de Juízo','pur',12,9,2,'banda','L',2,[['cleanse',2],['heal',.05]],'Purifica a banda inteira.'],
 morcego:['Sede Noturna','atk',22,10,1,'um','S',2,[['leech',.45],['cond','sangue',.3,1]],'Só voa na Lua de Sangue.'],
 noiva:['Valsa Rubra','ctrl',18,14,3,'todos','S',4,[['cond','confuso',.45,1],['cond','sangue',.4,1]],'Ninguém sai inteiro da dança.'],
 arauto:['Trombeta de Sangue','atk',40,18,4,'um','F',4,[['cond','queima',.7,1],['self',.04]],'O anúncio da Lua de Sangue.'],
 // partituras de chefes
 b0:['Badalo Oco','ctrl',24,14,3,'todos','S',3,[['cond','atordoa',.3,1]],'O sino que tomba todos.'],
 b1:['Coro de Cera','cura',0,16,4,'banda','F',3,[['heal',.16],['buff','forca',2]],'Vozes que aquecem.'],
 b2:['Fole do Avô','atk',26,15,3,'todos','n',4,[],'Ar pesado de órgão.'],
 b3:['Noiva da Partitura','sup',0,14,4,'banda','L',4,[['buff','afin',2],['buff','mira',2],['energy',6]],'Tudo soa no lugar.'],
 b4:['Serafim','pur',22,16,3,'um','L',4,[['cleanse',3],['buffself','puro',2]],'Luz que apaga e absolve.'],
 b5:['Rei Tambor','atk',44,20,4,'um','R',4,[['cond','marca',.6,1]],'O coração do rei batendo em você.']};
const SK={};for(const k in SKR){const[n,sch,P,en,cd,tg,el,dif,fx,d]=SKR[k];SK[k]={id:k,n,sch,P,en,cd,tg,el,dif,fx,d,rar:k=='basica'?0:dif>=4?2:dif==3?1:0}}
/* ---------- criaturas ---------- r raridade; b biomas; m multiplicadores [vida,ataque,defesa,velocidade,resistencia]; wk/rs elementos; bh comportamento; v timbre; mel assinatura de 2 compassos */
const BST={
 murmurador:{n:'Vulto do Umbral',r:0,b:[0,1],h:36,m:[.9,.95,.8,1,1],el:'S',wk:'L',rs:'S',bh:'noite',v:'voz',bpm:66,mo:'menor',mel:'0.4 1.4 0.8|2.4 1.4 0.8',d:'Fala o nome de quem se perdeu.'},
 rastejante:{n:'Rastejante',r:0,b:[0,5],h:20,m:[1.1,1,1,.7,.8],el:'S',wk:'F',rs:'N',bh:'terr',v:'grave',bpm:64,mo:'frigio',mel:'0.4 0.4 1.4 0.4|0.4 0.4 1.8',d:'Segue o calor dos passos.'},
 carpideira:{n:'Carpideira',r:1,b:[1,2],h:35,m:[1,1.05,.9,1.1,1.2],el:'S',wk:'F',rs:'S',bh:'noite',v:'voz',bpm:58,mo:'menor',mel:'4.6 3.2 2.8|2.4 1.4 0.8',d:'Chora por quem ainda está vivo.'},
 enxame:{n:'Enxame',r:0,b:[0,3],h:30,m:[.65,.9,.6,1.5,.8],el:'R',wk:'F',rs:'n',bh:'bando',v:'vidro',bpm:78,mo:'dorico',mel:'0.4 2.4 4.4 2.4|4.4 2.4 0.4 2.4',d:'Muitas asas, uma vontade.'},
 oco:{n:'Cervo Oco',r:1,b:[1,3],h:44,m:[1.3,1.15,1.1,1,1],el:'n',wk:'R',rs:'N',bh:'terr',v:'sopro',bpm:68,mo:'dorico',mel:'0.8 4.8|3.4 4.4 0.8',d:'Alguém mora no lugar do coração.'},
 afogado:{n:'Afogado',r:0,b:[2],h:42,m:[1.4,.95,1,.6,1],el:'G',wk:'R',rs:'G',bh:'chuva',v:'grave',bpm:56,mo:'menor',mel:'0.8 2.8|1.8 0.8',d:'Sobe quando chove.'},
 costela:{n:'Costela-Seca',r:0,b:[3,4,7],h:34,m:[.95,1.1,.9,1.05,.9],el:'n',wk:'L',rs:'S',bh:'cacador',v:'osso',bpm:74,mo:'frigio',mel:'0.4 3.4 0.4 3.4|2.4 1.4 0.8',d:'Bate os dentes sem parar. Não é de frio.'},
 geada:{n:'Geada',r:1,b:[4],h:34,m:[1,1.05,.9,1.15,1.1],el:'G',wk:'F',rs:'G',bh:'noite',v:'vidro',bpm:62,mo:'maior',mel:'4.4 2.4 4.8|5.4 4.4 2.8',d:'Um sopro que ficou preso no gelo.'},
 lebre:{n:'Lebre Enforcada',r:0,b:[0,1,6],h:19,m:[.6,.6,.6,1.9,.8],el:'n',wk:'S',rs:'',bh:'presa',v:'osso',bpm:80,mo:'maior',mel:'0.4 0.4 4.4 0.4|0.4 0.4 4.8',d:'Avisa a mata batendo os pés.'},
 lume:{n:'Vagalume-Mãe',r:0,b:[6,0],h:26,m:[.8,.7,.8,1.2,1.2],el:'L',wk:'S',rs:'L',bh:'presa',v:'sino',bpm:66,mo:'maior',mel:'2.4 4.4 5.8|4.4 2.4 0.8',d:'Carrega a ninhada na luz.'},
 medusa:{n:'Medusa de Seiva',r:1,b:[6],h:40,m:[1,1.25,.7,1,1.1],el:'R',wk:'N',rs:'G',bh:'calma',v:'vidro',bpm:60,mo:'dorico',mel:'0.4 2.4 4.4 6.4|5.8 4.8',d:'Flutua entre as copas como no mar.'},
 chapeu:{n:'Chapéu-de-Defunto',r:0,b:[6,1],h:28,m:[1.1,.8,1.1,.6,1],el:'N',wk:'F',rs:'N',bh:'calma',v:'sopro',bpm:62,mo:'mixo',mel:'0.4 2.4 0.8|3.4 2.4 0.8',d:'Só canta quando pisam na raiz.'},
 sapo:{n:'Sapo Monge',r:1,b:[2],h:36,m:[1.2,1,1.1,.8,1.5],el:'N',wk:'G',rs:'N',bh:'calma',v:'grave',bpm:54,mo:'dorico',mel:'0.8 0.8|3.4 2.4 0.8',d:'Fez voto de silêncio. Espera o mesmo de você.'},
 lira:{n:'Sugadora do Charco',r:0,b:[2],h:24,m:[1.05,1,.8,.8,.9],el:'S',wk:'F',rs:'G',bh:'cacador',v:'corda',bpm:64,mo:'menor',mel:'4.4 0.4 4.4 0.4|3.4 2.4 0.8',d:'Cada bolsa nas costas é alguém que ela ainda não terminou.'},
 vibora:{n:'Víbora de Vidro',r:0,b:[7],h:24,m:[.8,1.05,.7,1.4,.9],el:'N',wk:'G',rs:'N',bh:'terr',v:'vidro',bpm:72,mo:'frigio',mel:'0.4 1.4 4.4 1.4|0.4 1.4 0.8',d:'Só se vê a sombra dela.'},
 escorpiao:{n:'Ferrão-de-Cova',r:1,b:[7],h:32,m:[1.2,1.2,1.3,.9,1],el:'R',wk:'G',rs:'F',bh:'terr',v:'sino',bpm:70,mo:'frigio',mel:'4.4 4.4 1.8|0.4 1.4 4.8',d:'A bolsa de veneno tem um olho. Ele escolhe onde furar.'},
 golem:{n:'Gólem de Quartzo',r:1,b:[7,3],h:44,m:[1.5,1,1.8,.45,1.4],el:'n',wk:'R',rs:'nF',bh:'calma',v:'osso',bpm:52,mo:'maior',mel:'0.8 4.8|0.8 2.8',d:'Acorda uma vez por século, de mau humor.'},
 lobo:{n:'Lobo da Neve',r:0,b:[4],h:30,m:[.85,1.05,.8,1.4,.9],el:'n',wk:'F',rs:'G',bh:'bando',v:'voz',bpm:74,mo:'menor',mel:'0.4 4.4 5.8|4.4 2.4 0.8',d:'Nunca vem sozinho.'},
 coruja:{n:'Strige da Torre',r:1,b:[4,0,1],h:28,m:[.9,.95,.9,1.5,1.2],el:'n',wk:'R',rs:'S',bh:'noite',v:'osso',bpm:76,mo:'maior',mel:'0.4 4.4 0.4 4.4|0.4 4.4 0.8',d:'Vira a cabeça a cada tempo.'},
 aranha:{n:'Aranha Espinhosa',r:1,b:[5],ev:'car',h:36,m:[1.2,1.2,1,1.2,1],el:'S',wk:'F',rs:'S',bh:'cacador',v:'grave',bpm:68,mo:'frigio',mel:'0.4 1.4 0.4 4.4|3.4 1.4 0.8',d:'O Carmesim deu espinhos ao que já tinha veneno.'},
 olho:{n:'Olho Errante',r:0,b:[5],ev:'car',h:28,m:[.85,1,.8,1.2,1],el:'S',wk:'L',rs:'S',bh:'cacador',v:'voz',bpm:66,mo:'frigio',mel:'0.4 1.4 2.8|1.4 0.4 0.8',d:'Uma mente só, muitos olhos.'},
 devorador:{n:'Devorador',r:0,b:[5],ev:'cor',h:30,m:[.95,1.2,.8,1.2,1],el:'S',wk:'L',rs:'S',bh:'cacador',v:'grave',bpm:72,mo:'frigio',mel:'0.4 0.4 1.4 4.4|1.4 0.4 0.8',d:'Come a cor das coisas primeiro.'},
 verme:{n:'Verme do Abismo',r:1,b:[5],ev:'cor',h:38,m:[1.35,1.1,1.2,.7,1.1],el:'S',wk:'F',rs:'N',bh:'terr',v:'grave',bpm:56,mo:'menor',mel:'0.8 1.4 2.4|0.8 0.8',d:'O chão some onde ele passa.'},
 unicornio:{n:'Unicórnio do Sagrado',r:1,b:[9],h:44,m:[1.2,1.2,1.1,1.3,1.4],el:'L',wk:'S',rs:'L',bh:'terr',v:'sino',bpm:70,mo:'maior',mel:'0.4 4.4 5.4 4.4|7.4 5.4 4.8',d:'Não odeia você. Apenas julgou.'},
 fada:{n:'Fada Julgadora',r:0,b:[9],h:24,m:[.7,.95,.7,1.6,1.3],el:'L',wk:'S',rs:'L',bh:'bando',v:'sino',bpm:76,mo:'maior',mel:'4.4 5.4 4.4 2.4|4.4 5.4 7.8',d:'Conta seus erros em voz alta.'},
 morcego:{n:'Morcego Carmim',r:0,b:[],lua:1,h:24,m:[.8,1.2,.7,1.6,1],el:'S',wk:'L',rs:'S',bh:'bando',v:'vidro',bpm:80,mo:'frigio',mel:'4.4 3.4 1.4 0.4|4.4 1.4 0.8',d:'Só nasce quando a lua sangra.'},
 noiva:{n:'Noiva Rubra',r:2,b:[],lua:1,h:46,m:[1.4,1.25,1,1.2,1.4],el:'S',wk:'F',rs:'S',bh:'cacador',v:'voz',bpm:64,mo:'menor',mel:'4.4 2.4 0.4 2.4|5.4 4.4 1.8',d:'O véu nunca secou.'},
 arauto:{n:'Arauto de Sangue',r:2,b:[],lua:1,h:52,m:[1.6,1.35,1.3,.9,1.3],el:'F',wk:'G',rs:'F',bh:'cacador',v:'sopro',bpm:60,mo:'frigio',mel:'0.4 0.4 4.8|1.4 1.4 0.8',d:'Anuncia. Depois executa.'},
 semvoz:{n:'O Desalmado',r:3,b:[],dim:1,h:58,m:[1.35,1.2,.95,1.1,1.2],el:'S',wk:'L',rs:'S',bh:'cacador',v:'grave',bpm:62,mo:'harm',mel:'0.6 1.2 0.8|4.4 3.4 1.8',cd:'silencio',d:'Levaram a voz e deixaram a fome. Não ouve nada; enxerga demais.'},
 bocaral:{n:'Bocarra',r:3,b:[],dim:1,h:40,m:[1.5,1,1.1,.8,1.3],el:'N',wk:'F',rs:'N',bh:'bando',v:'voz',bpm:74,mo:'frigio',mel:'0.2 1.2 4.4 5.2 4.2 1.4|0.2 0.2 6.4 4.8',cd:'hipnose',d:'Cada boca lembra um verso. Quando vê você, canta todos.'},
 pausa:{n:'A Quieta',r:3,b:[],dim:1,h:52,m:[1.3,1.3,1.4,.9,1],el:'L',wk:'R',rs:'L',bh:'cacador',v:'sino',bpm:66,mo:'dorico',mel:'0.4 -.4 4.4 -.4|2.4 -.4 0.8',cd:'atordoa',d:'Só anda quando você anda.'}};
const BOS=[{el:'S',wk:'L',v:'sino',bpm:62,mo:'menor',mel:'0.8 4.4 3.4|2.4 1.4 0.8',cd:'atordoa'},{el:'F',wk:'G',v:'voz',bpm:66,mo:'menor',mel:'4.4 5.4 4.4 2.4|3.4 1.4 0.8',cd:'queima'},{el:'n',wk:'R',v:'sopro',bpm:58,mo:'dorico',mel:'0.4 2.4 4.8|5.4 4.4 2.8',cd:'silencio'},{el:'L',wk:'S',v:'voz',bpm:64,mo:'menor',mel:'4.4 2.4 5.4 4.4|3.4 2.4 1.8',cd:'hipnose'},{el:'L',wk:'S',v:'corda',bpm:70,mo:'maior',mel:'0.4 4.4 7.4 4.4|5.4 4.4 2.8',cd:'confuso'},{el:'R',wk:'N',v:'osso',bpm:76,mo:'frigio',mel:'0.4 0.4 4.4 0.4|1.4 0.4 4.8',cd:'marca'}];
const REG={n:'O Rei Quieto',el:'S',wk:'L',v:'osso',bpm:72,mo:'menor',mel:'0.4 2.4 4.4 6.4|7.4 4.4 0.8',cd:'silencio'};
if(typeof module!='undefined')module.exports={BAL,gradeOf,ATT,CND,EL,SCH,CLS,TREQ,SK,BST,BOS,REG,ktx,KTX};
