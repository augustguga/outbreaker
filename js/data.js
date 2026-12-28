'use strict';
const NOTE=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'];
const OPEN=[40,45,50,55,59,64]; // cordas 6..1 (Mi grave primeiro)
const INM={g:['Guitarra','guitarra'],a:['Violão','violão'],u:['Ukulele','ukulele'],d:['Bateria','bateria']};
const STR=['6ª Mi','5ª Lá','4ª Ré','3ª Sol','2ª Si','1ª mi'];
// acordes: casas das cordas 6..1, -1 = nao toca; dedos
const CH={Em:{n:'Mi menor',f:[0,2,2,0,0,0],d:[0,2,3,0,0,0]},Am:{n:'Lá menor',f:[-1,0,2,2,1,0],d:[0,0,2,3,1,0]},E:{n:'Mi maior',f:[0,2,2,1,0,0],d:[0,2,3,1,0,0]},A:{n:'Lá maior',f:[-1,0,2,2,2,0],d:[0,0,1,2,3,0]},D:{n:'Ré maior',f:[-1,-1,0,2,3,2],d:[0,0,0,1,3,2]},G:{n:'Sol maior',f:[3,2,0,0,0,3],d:[2,1,0,0,0,3]},C:{n:'Dó maior',f:[-1,3,2,0,1,0],d:[0,3,2,0,1,0]},Dm:{n:'Ré menor',f:[-1,-1,0,2,3,1],d:[0,0,0,2,3,1]},
E5:{n:'Mi power chord',f:[0,2,-1,-1,-1,-1],d:[0,1,0,0,0,0]},A5:{n:'Lá power chord',f:[-1,0,2,-1,-1,-1],d:[0,0,1,0,0,0]},G5:{n:'Sol power chord',f:[3,5,-1,-1,-1,-1],d:[1,3,0,0,0,0]},D5:{n:'Ré power chord',f:[-1,5,7,-1,-1,-1],d:[0,1,3,0,0,0]}};
const chordPcs=(c,i='g')=>{const q=INS[i]||INS.g;return[...new Set(q.c[c].f.map((f,k)=>f<0?-1:(q.o[k]+f)%12).filter(x=>x>=0))]};
// ukulele: cordas 4..1 (Sol agudo, Do, Mi, La)
const UOPEN=[67,60,64,69],USTR=['4ª Sol','3ª Dó','2ª Mi','1ª Lá'];
const UCH={C:{n:'Dó maior',f:[0,0,0,3],d:[0,0,0,3]},Am:{n:'Lá menor',f:[2,0,0,0],d:[2,0,0,0]},F:{n:'Fá maior',f:[2,0,1,0],d:[2,0,1,0]},G:{n:'Sol maior',f:[0,2,3,2],d:[0,1,3,2]},Em:{n:'Mi menor',f:[0,4,3,2],d:[0,3,2,1]},Dm:{n:'Ré menor',f:[2,2,1,0],d:[2,3,1,0]},A:{n:'Lá maior',f:[2,1,0,0],d:[2,1,0,0]},D:{n:'Ré maior',f:[2,2,2,0],d:[1,2,3,0]}};
const INS={g:{o:OPEN,c:CH,s:STR,l:['Mi','Lá','Ré','Sol','Si','mi']},a:{o:OPEN,c:CH,s:STR,l:['Mi','Lá','Ré','Sol','Si','mi']},u:{o:UOPEN,c:UCH,s:USTR,l:['Sol','Dó','Mi','Lá']}};
const LANES=[{k:'cy',n:'Prato',c:'#ffcf6b',key:'G'},{k:'hh',n:'Chimbal',c:'#7ee0cf',key:'A'},{k:'sn',n:'Caixa',c:'#ff7a6b',key:'S'},{k:'tm',n:'Tom',c:'#a58be0',key:'F'},{k:'bd',n:'Bumbo',c:'#f2efe4',key:'D'}];
const MIDI_LANE={35:'bd',36:'bd',37:'sn',38:'sn',39:'sn',40:'sn',22:'hh',26:'hh',42:'hh',44:'hh',46:'hh',41:'tm',43:'tm',45:'tm',47:'tm',48:'tm',50:'tm',58:'tm',49:'cy',51:'cy',52:'cy',53:'cy',55:'cy',57:'cy',59:'cy'};
/* compasso em 16 passos. guitarra: 's:casa' com s = corda 6..1, ou acorde. bateria: texto por peca */
const g=(...a)=>a; // [passo, corda, casa] ou [passo,'Acorde']
const dr=o=>{const r=[];for(const k in o)[...o[k].replace(/ /g,'')].forEach((c,i)=>{if(c!='-')r.push([i,k])});return r};
const TECH=[
 // guitarra
 {id:'g1',i:'g',n:'Pulso Grave',p:8,bpm:70,t:'O pulso é o coração do jogo. Toque a 6ª corda (a mais grossa) solta, uma vez por clique. Conte 1, 2, 3, 4.',b:[[[0,6,0],[4,6,0],[8,6,0],[12,6,0]]]},
 {id:'g2',i:'g',n:'Seis Vozes',p:9,bpm:66,t:'Da mais grossa para a mais fina: Mi, Lá, Ré, Sol, Si, mi. Toque cada corda solta e diga o nome em voz alta.',b:[[[0,6,0],[4,5,0],[8,4,0],[12,3,0]],[[0,2,0],[4,1,0],[8,2,0],[12,3,0]]]},
 {id:'g3',i:'g',n:'Passo de Aranha',p:10,bpm:66,t:'Dedo 1 na casa 1, dedo 2 na 2, dedo 3 na 3, tudo na 1ª corda. Aperte perto do ferrinho (traste), não em cima dele.',b:[[[0,1,0],[4,1,1],[8,1,2],[12,1,3]],[[0,1,3],[4,1,2],[8,1,1],[12,1,0]]]},
 {id:'g4',i:'g',n:'Galope Curto',p:11,bpm:64,t:'Agora duas notas por clique: "1 e 2 e". Palheta para baixo no número e para cima no "e".',b:[[[0,6,0],[2,6,0],[4,6,0],[6,6,0],[8,5,0],[10,5,0],[12,5,0],[14,5,0]]]},
 {id:'g5',i:'g',n:'Silêncio Armado',p:11,bpm:72,t:'Pausa também é música. Deixe a mão balançando no vazio do tempo 2 e do 4 sem tocar.',b:[[[0,5,0],[8,5,0]],[[0,6,0],[6,6,0],[8,6,0]]]},
 {id:'g6',i:'g',n:'Lamento em Mi',p:13,bpm:60,t:'Seu primeiro acorde, Mi menor: dedos 2 e 3 na casa 2 das cordas 5 e 4. Toque todas as cordas, uma vez a cada dois tempos.',b:[[[0,'Em'],[8,'Em']]]},
 {id:'g7',i:'g',n:'Véu de Lá',p:13,bpm:60,t:'Lá menor: dedo 1 na corda 2, casa 1; dedos 2 e 3 nas cordas 4 e 3, casa 2. Não toque a 6ª corda.',b:[[[0,'Am'],[8,'Am']]]},
 {id:'g8',i:'g',n:'Troca de Pele',p:15,bpm:58,t:'Trocar é a parte difícil. Os dedos 2 e 3 se movem juntos, colados. Solte no fim do compasso para chegar a tempo.',b:[[[0,'Em'],[4,'Em']],[[0,'Am'],[4,'Am']]]},
 {id:'g9',i:'g',n:'Tríade Maior',p:14,bpm:64,t:'Como nasce um acorde maior: a 1ª, a 3ª e a 5ª nota da escala. Em Dó: Dó, Mi, Sol. Toque as três e ouça elas se somarem.',b:[[[0,5,3],[4,4,2],[8,3,0],[12,4,2]],[[0,6,3],[4,5,2],[8,4,0],[12,5,2]]]},
 {id:'g10',i:'g',n:'Mi Incandescente',p:16,bpm:62,t:'Mi maior é o Mi menor com um dedo a mais: o 1 na corda 3, casa 1. Essa é a terça maior, que deixa o som "aberto".',b:[[[0,'E'],[4,'E'],[8,'E']]]},
 {id:'g11',i:'g',n:'Lá de Aço',p:16,bpm:62,t:'Lá maior: três dedos enfileirados na casa 2, cordas 4, 3 e 2. Aperte os dedos bem juntinhos.',b:[[[0,'A'],[4,'A'],[8,'A']]]},
 {id:'g12',i:'g',n:'Ré Cortante',p:17,bpm:62,t:'Ré maior é um triângulo nas três cordas finas. Toque só da 4ª corda para baixo.',b:[[[0,'D'],[4,'D'],[8,'D']]]},
 {id:'g13',i:'g',n:'Sol Negro',p:18,bpm:60,t:'Sol maior abraça o braço inteiro: 6ª e 1ª cordas na casa 3, 5ª na casa 2.',b:[[[0,'G'],[8,'G'],[12,'G']]]},
 {id:'g14',i:'g',n:'Dó Sepulcral',p:18,bpm:60,t:'Dó maior é uma escadinha: casa 3, casa 2, casa 1. Arqueie os dedos para não abafar as soltas.',b:[[[0,'C'],[8,'C'],[12,'C']]]},
 {id:'g15',i:'g',n:'Punho Duplo',p:20,bpm:76,t:'Power chord: só duas cordas, som pesado. Abafe de leve com a palma da mão perto da ponte.',b:[[[0,'E5'],[2,'E5'],[4,'E5'],[8,'E5'],[10,'E5'],[12,'E5']],[[0,'A5'],[2,'A5'],[4,'A5'],[8,'A5'],[12,'A5']]]},
 {id:'g16',i:'g',n:'Maré de Colcheias',p:21,bpm:66,t:'Batida: baixo, baixo-cima, cima-baixo-cima. A mão nunca para, mesmo quando não toca.',b:[[[0,'G'],[4,'G'],[6,'G'],[10,'G'],[12,'G'],[14,'G']],[[0,'D'],[4,'D'],[6,'D'],[10,'D'],[12,'D']]]},
 {id:'g17',i:'g',n:'Garra Pentatônica',p:23,bpm:72,t:'A escala dos solos. Lá menor pentatônica na 5ª casa: dedos 1 e 4 nas cordas graves, 1 e 3 nas do meio.',b:[[[0,6,5],[2,6,8],[4,5,5],[6,5,7],[8,4,5],[10,4,7],[12,3,5],[14,3,7]],[[0,2,8],[2,2,5],[4,3,7],[6,3,5],[8,4,7],[12,4,5]]]},
 {id:'g18',i:'g',n:'Procissão',p:26,bpm:66,t:'Quatro acordes, uma música inteira: Sol, Ré, Mi menor, Dó. Um compasso para cada.',b:[[[0,'G'],[4,'G'],[8,'G'],[10,'G']],[[0,'D'],[4,'D'],[8,'D'],[10,'D']],[[0,'Em'],[4,'Em'],[8,'Em'],[10,'Em']],[[0,'C'],[4,'C'],[8,'C'],[10,'C']]]},
 // bateria
 {id:'d1',i:'d',n:'Relógio de Lata',p:8,bpm:70,t:'O pulso mora no chimbal. Uma batida por clique, com a mão direita, relaxada. Conte 1, 2, 3, 4.',b:[dr({hh:'x--- x--- x--- x---'})]},
 {id:'d2',i:'d',n:'Passo Pesado',p:9,bpm:70,t:'O bumbo é o pé direito. Pise no 1 e no 3. Tente não mexer o corpo todo, só o tornozelo.',b:[dr({bd:'x--- ---- x--- ----'})]},
 {id:'d3',i:'d',n:'Estalo',p:9,bpm:70,t:'A caixa responde o bumbo: mão esquerda no 2 e no 4. Bata no centro da pele.',b:[dr({sn:'---- x--- ---- x---'})]},
 {id:'d4',i:'d',n:'Pergunta e Resposta',p:11,bpm:70,t:'Junte os dois: bumbo, caixa, bumbo, caixa. Esse vai e vem está em quase toda música.',b:[dr({bd:'x--- ---- x--- ----',sn:'---- x--- ---- x---'})]},
 {id:'d5',i:'d',n:'Mãos Separadas',p:12,bpm:64,t:'Direita no chimbal em todos os tempos, esquerda na caixa no 2 e no 4. As duas caem juntas.',b:[dr({hh:'x--- x--- x--- x---',sn:'---- x--- ---- x---'})]},
 {id:'d6',i:'d',n:'Primeira Batida',p:14,bpm:62,t:'Os três membros juntos. Comece devagar: a precisão vem antes da velocidade.',b:[dr({hh:'x--- x--- x--- x---',bd:'x--- ---- x--- ----',sn:'---- x--- ---- x---'})]},
 {id:'d7',i:'d',n:'Areia Fina',p:12,bpm:66,t:'Colcheias no chimbal: "1 e 2 e 3 e 4 e". Mantenha todas com o mesmo volume.',b:[dr({hh:'x-x- x-x- x-x- x-x-'})]},
 {id:'d8',i:'d',n:'Marcha do Rock',p:17,bpm:62,t:'A batida de rock mais usada do mundo: colcheias no chimbal, bumbo no 1 e 3, caixa no 2 e 4.',b:[dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- ---- x--- ----',sn:'---- x--- ---- x---'})]},
 {id:'d9',i:'d',n:'Coração Torto',p:18,bpm:62,t:'Um bumbo extra no "e" do 3. O chimbal segue reto enquanto o pé brinca.',b:[dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- ---- x-x- ----',sn:'---- x--- ---- x---'})]},
 {id:'d10',i:'d',n:'Queda de Pedras',p:17,bpm:66,t:'Virada: saia da caixa e desça para os tons, alternando as mãos: direita, esquerda, direita, esquerda.',b:[dr({sn:'x-x- x-x- ---- ----',tm:'---- ---- x-x- x-x-'})]},
 {id:'d11',i:'d',n:'Prato Partido',p:18,bpm:66,t:'O ataque anuncia um começo novo. Prato e bumbo juntos no 1, e a batida segue.',b:[dr({cy:'x--- ---- ---- ----',hh:'--x- x-x- x-x- x-x-',bd:'x--- ---- x--- ----',sn:'---- x--- ---- x---'})]},
 {id:'d12',i:'d',n:'Quatro no Chão',p:18,bpm:76,t:'Bumbo em todos os tempos e chimbal só no "e". É a batida que faz todo mundo dançar.',b:[dr({bd:'x--- x--- x--- x---',hh:'--x- --x- --x- --x-',sn:'---- x--- ---- x---'})]},
 {id:'d13',i:'d',n:'Bumbo Duplo',p:20,bpm:66,t:'Dois bumbos seguidos: "1 e". Deixe o pé quicar e use o rebote no segundo.',b:[dr({hh:'x-x- x-x- x-x- x-x-',bd:'x-x- ---- x-x- ----',sn:'---- x--- ---- x---'})]},
 {id:'d14',i:'d',n:'Chuva de Agulhas',p:21,bpm:54,t:'Semicolcheias com as duas mãos no chimbal: direita, esquerda, sem pausa. Quatro por tempo.',b:[dr({hh:'xxxx -xxx xxxx -xxx',sn:'---- x--- ---- x---',bd:'x--- ---- x--- ----'})]},
 {id:'d15',i:'d',n:'Descompasso',p:23,bpm:62,t:'Síncope: o bumbo cai entre os tempos. Conte em voz alta para não se perder.',b:[dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- --x- --x- ----',sn:'---- x--- ---- x---'}),dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- --x- x-x- ----',sn:'---- x--- ---- x---'})]},
 {id:'d16',i:'d',n:'Desabamento',p:26,bpm:64,t:'Três compassos de batida e um de virada. É assim que uma música respira.',b:[dr({cy:'x--- ---- ---- ----',hh:'--x- x-x- x-x- x-x-',bd:'x--- ---- x-x- ----',sn:'---- x--- ---- x---'}),dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- ---- x-x- ----',sn:'---- x--- ---- x---'}),dr({hh:'x-x- x-x- x-x- x-x-',bd:'x--- --x- x--- ----',sn:'---- x--- ---- x---'}),dr({sn:'x-x- xx-- ---- ----',tm:'---- --x- x-x- xx--',bd:'x--- ---- x--- ----'})]}
];
// violao: mesmas bases da guitarra, sem distorcao, mais dedilhado
for(const t of TECH.filter(t=>t.i=='g'&&!['g15','g17'].includes(t.id)))TECH.push({...t,id:'a'+t.id.slice(1),i:'a',t:t.t.replace('Palheta para baixo','Polegar ou palheta para baixo')});
TECH.push({id:'a15',i:'a',n:'Quatro Dedos',p:20,bpm:60,t:'Dedilhado: polegar no baixo, indicador na 3ª, médio na 2ª, anelar na 1ª. Mão parada, só os dedos se mexem.',b:[[[0,5,0],[4,3,2],[8,2,1],[12,1,0]],[[0,6,0],[4,3,0],[8,2,0],[12,1,0]]]},{id:'a17',i:'a',n:'Rio Dedilhado',p:23,bpm:58,t:'O mesmo desenho em colcheias, indo e voltando. Deixe as notas se misturarem.',b:[[[0,5,0],[2,3,2],[4,2,1],[6,1,0],[8,2,1],[10,3,2]],[[0,6,0],[2,3,0],[4,2,0],[6,1,0],[8,2,0],[10,3,0]]]});
const UK=(n,name,p,bpm,t,b)=>TECH.push({id:'u'+n,i:'u',n:name,p,bpm,t,b});
UK(1,'Quatro Cordas',8,66,'Sol, Dó, Mi, Lá. A de cima é aguda, não grave: é o segredo do ukulele. Toque cada uma com o polegar.',[[[0,4,0],[4,3,0],[8,2,0],[12,1,0]]]);
UK(2,'Pulso na Primeira',8,70,'Só a corda Lá, uma vez por clique. Conte 1, 2, 3, 4.',[[[0,1,0],[4,1,0],[8,1,0],[12,1,0]]]);
UK(3,'Um Dedo Só',10,64,'O primeiro acorde, Dó: um único dedo, o anelar na casa 3 da corda Lá. Passe o polegar pelas quatro cordas.',[[[0,'C'],[8,'C']]]);
UK(4,'Degraus',11,64,'Na corda Lá: solta, casa 2, casa 3. São Lá, Si e Dó.',[[[0,1,0],[4,1,2],[8,1,3],[12,1,2]]]);
UK(5,'Lá Sereno',12,62,'Lá menor: dedo médio na casa 2 da corda de cima. As outras três ficam soltas.',[[[0,'Am'],[8,'Am']]]);
UK(6,'Vai e Vem',13,60,'Troque Dó por Lá menor. Tire um dedo enquanto o outro chega.',[[[0,'C'],[4,'C']],[[0,'Am'],[4,'Am']]]);
UK(7,'Fá de Dois',14,60,'Fá: o dedo do Lá menor fica e o indicador entra na casa 1 da corda Mi.',[[[0,'F'],[4,'F'],[8,'F']]]);
UK(8,'Baixo e Cima',15,64,'Batida em colcheias com o indicador: baixo com a unha, cima com a polpa.',[[[0,'C'],[4,'C'],[6,'C'],[8,'C'],[12,'C'],[14,'C']]]);
UK(9,'Triângulo de Sol',16,58,'Sol: indicador e médio na casa 2, anelar na casa 3. Forma um triângulo.',[[[0,'G'],[8,'G'],[12,'G']]]);
UK(10,'Quatro Amigos',18,58,'Dó, Lá menor, Fá, Sol. Centenas de músicas cabem nesses quatro.',[[[0,'C'],[8,'C']],[[0,'Am'],[8,'Am']],[[0,'F'],[8,'F']],[[0,'G'],[8,'G']]]);
UK(11,'Escada de Dó',18,64,'A escala de Dó: Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó.',[[[0,3,0],[4,3,2],[8,2,0],[12,2,1]],[[0,2,3],[4,1,0],[8,1,2],[12,1,3]]]);
UK(12,'Rede ao Vento',20,66,'A batida da ilha: baixo, baixo-cima, cima-baixo-cima. O pulso solto como quem sacode água.',[[[0,'C'],[4,'C'],[6,'C'],[10,'C'],[12,'C'],[14,'C']],[[0,'F'],[4,'F'],[6,'F'],[10,'F'],[12,'F'],[14,'F']]]);
UK(13,'Pingos',22,60,'Dedilhado: polegar em Sol e Dó, indicador em Mi, médio em Lá.',[[[0,4,0],[2,3,0],[4,2,0],[6,1,3],[8,2,0],[10,3,0],[12,4,0]],[[0,4,2],[2,3,0],[4,2,0],[6,1,0],[8,2,0],[10,3,0],[12,4,2]]]);
UK(14,'Festa na Praia',25,70,'Tudo junto: quatro acordes na batida da ilha.',[[[0,'C'],[4,'C'],[6,'C'],[12,'C']],[[0,'G'],[4,'G'],[6,'G'],[12,'G']],[[0,'Am'],[4,'Am'],[6,'Am'],[12,'Am']],[[0,'F'],[4,'F'],[6,'F'],[12,'F']]]);
const TIDX=(t)=>+t.id.slice(1);TECH.sort((a,b)=>a.i==b.i?TIDX(a)-TIDX(b):0);
const T=id=>TECH.find(t=>t.id==id);
const ELEM=Object.fromEntries(Object.entries({n:'Dano limpo',F:'Brasa vence Praga',G:'Maré vence Brasa',R:'Trovão vence Maré e Puro',S:'Sombra vence Luz',L:'Luz vence Sombra',N:'Praga vence Maré e Trovão'}).map(([k,d])=>[k,{n:EL[k][0],c:EL[k][1],d}]));
const RUNE={eco:{n:'Eco',d:'20% de chance de repetir o golpe com 40% da força',c:'cristal'},peso:{n:'Peso',d:'+20% de potência, custa 4 de energia a mais',c:'ferro'},muro:{n:'Muralha',d:'Cada uso dá escudo de 4% da vida',c:'pedra'},fluxo:{n:'Fluxo',d:'Custa 20% menos energia',c:'fibra'},praga:{n:'Praga',d:'30% de chance de envenenar',c:'cogumelo'},alma:{n:'Alma',d:'Execução Excelente devolve 3 de energia',c:'osso'},sede:{n:'Sede',d:'6% do dano vira vida',c:'carne'}};
const STN={dmg:'dano',crit:'chance de crítico',critd:'dano crítico',exec:'dano em inimigos com menos de 35% de vida',hp:'vida',def:'defesa',shield:'escudo no início da luta',revive:'renasce uma vez por batalha',elem:'poder elemental',solo:'carga do Solo',vel:'agilidade',leech:'roubo de vida',luck:'sorte nos espólios',atk:'ataque',heal:'poder de cura',san:'resistência ao medo'};
const PCT={dmg:1,crit:1,critd:1,exec:1,elem:1,solo:1,leech:1,luck:1,heal:1,san:1};
const statTxt=(k,v)=>(PCT[k]?'+'+Math.round(v*100)+'%':'+'+(Math.round(v*10)/10))+' '+STN[k];
const ITEM={madeira:'Madeira',pedra:'Pedra',fibra:'Fibra',cobre:'Cobre',ferro:'Ferro',cristal:'Cristal ressonante',osso:'Osso',carne:'Carne viva',cogumelo:'Cogumelo pálido',baga:'Baga rubra',pocao:'Poção rubra',tonico:'Tônico de lucidez',essF:'Essência de Brasa',essG:'Essência de Maré',essR:'Essência de Trovão',essS:'Essência de Sombra',essL:'Essência de Luz',essN:'Essência de Praga'};
const ICOL={madeira:'#a06a42',pedra:'#8d8996',fibra:'#7fa058',cobre:'#c9733f',ferro:'#b9c7d1',cristal:'#7ee0cf',osso:'#d9cfb4',carne:'#b0525a',cogumelo:'#a58be0',baga:'#d04a55',pocao:'#e0384a',tonico:'#6fd0c0',essF:'#ff8a3d',essG:'#8fd6ee',essR:'#ffe45c',essS:'#a86be0',essL:'#fff0c0',essN:'#8fd06a'};
// construcoes: id do objeto (o) ou do chao (g)
const SLOTN={inst:'Instrumento',manto:'Manto',amuleto:'Amuleto'},RAR=[['Comum','#c9c2b4'],['Raro','#6fc7d8'],['Épico','#b98af0'],['Maldito','#ff5a5a'],['Lendário','#ffc24a']];
const NG={a:['Violão','Viola','Craviola','Seis-luas'],u:['Ukulele','Cavaquinho','Cavaquinho','Quatro-ventos'],g:['Guitarra','Lira de aço','Seis-cordas','Quebra-ossos'],d:['Baquetas','Martelos','Fêmures','Tambor de guerra'],manto:['Manto','Casaco','Couraça','Mortalha'],amuleto:['Amuleto','Palheta-relíquia','Apito de osso','Dente']},NS=['do Eco Perdido','da Noite Muda','do Sineiro','das Mil Bocas','do Último Compasso','da Vigília','do Pântano','sem Dono','do Enforcado','da Estática','da Aurora','do Coro'];
function makeGear(slot,lvl,rng=Math.random,inst='g',forced=-1,luck=0){const r=()=>rng(),q=r()-luck*.12;const rar=forced>=0?forced:q<.02?4:q<.08?3:q<.24?2:q<.55?1:0;const m=1+rar*.22,o={id:uid(),slot,lvl,rar,plus:0,st:{}};
 const nm=NG[slot=='inst'?inst:slot];o.n=nm[Math.floor(r()*nm.length)]+(rar?' '+NS[Math.floor(r()*NS.length)]:'');if(slot=='inst')o.inst=inst;
 if(slot=='inst')o.st.atk=Math.round((3+lvl*2.1)*m);if(slot=='manto'){o.st.def=Math.round((1+lvl*.75)*m*10)/10;o.st.hp=Math.round((5+lvl*4)*m)}if(slot=='amuleto')o.st.elem=Math.round((.05+lvl*.006)*m*100)/100;
 const pool=[['dmg',.03,.004],['crit',.02,.002],['critd',.08,.01],['hp',6,3],['def',1,.4],['shield',1,.4],['elem',.04,.004],['solo',.05,.004],['vel',.6,.12],['leech',.005,.0008],['luck',.05,.005],['heal',.05,.006],['san',.08,.004]];
 for(let i=0;i<rar;i++){const p=pool.splice(Math.floor(r()*pool.length),1)[0];o.st[p[0]]=(o.st[p[0]]||0)+Math.round((p[1]+p[2]*lvl)*(.8+r()*.5)*1000)/1000}
 if(slot!='manto'&&r()<.4+rar*.12)o.el='FGRSLN'[Math.floor(r()*6)];return o}
const BIOME=['Clareira','Floresta Petrificada','Pântano dos Sussurros','Ossário','Serra Branca','Terras do Carmesim','Floresta Bioluminescente','Deserto de Cristal','','Jardins do Sagrado'];
const BN1=['O Coro','A Mãe','O Sineiro','O Arauto','A Noiva','O Tenor','A Regra','O Avô','A Soprano','O Metrônomo'],BN2=['Enterrado','Estática','Oco','de Carne','Desafinada','sem Boca','das Mil Vozes','Afogado','da Última Nota','que Escuta','de Ossos','Insone'];
const BNAME=['O Sineiro Oco','O Coro de Cera','O Avô Órgão','A Noiva da Partitura','O Serafim de Cordas','O Rei Tambor'];
const NPCS={maestro:{n:'Ivo, o Maestro',f:'Ensina as lições (L).'},luthier:{n:'Bento, o Luthier',f:'Reforça equipamento na forja pela metade do preço.'},curandeira:{n:'Cira, a Curandeira',f:'Cura você e dá uma poção por dia.'},mercador:{n:'Abel, o Mercador',f:'Troca materiais por moedas e vende achados.'},cartografa:{n:'Nara, a Cartógrafa',f:'Revela criptas no mapa.'},sineira:{n:'Oda, a Sineira',f:'Defende a vila: Noites Mudas mais fracas.'},driade:{n:'Sálvia, a Dríade',f:'Cura a mente e conta sobre as pragas.'},mecanica:{n:'Íris, a Mecânica',f:'Vende caixinhas e fumaça, compra metal.'}};
const TALK={maestro:['Eu tive um aluno, uma vez. O melhor de todos. Hoje o chamam de Regente.','Não chegue tocando alto. Eles ouvem antes de ver.','Essa melodia que você ouve... cante para mim. Não. Pare. É a mesma.','Devagar e certo vale mais que rápido e torto. Vale para o violão e para passar por trás de um monstro.'],luthier:['Madeira boa lembra das mãos que tocaram nela.','Traga ferro. Eu trago paciência.'],curandeira:['Ferida aberta canta alto para certos focinhos. Venha antes que alguém ouça.','Você está pálido. Tocou no escuro de novo?'],mercador:['Compro ossos. Não pergunte de quem.','Tudo aqui é honesto, menos o preço.'],cartografa:['Cada cripta tem uma voz lá no fundo. Marquei mais uma.','O mapa não acaba. Eu já tentei.'],driade:['A Corrupção esquece. O Carmesim lembra de tudo. Não sei qual é pior.','Toque no coração da praga até ele perder o compasso. A raiz faz o resto.','O Sagrado também arranca flores, se crescerem tortas.'],mecanica:['Fui eu que construí. Também fui eu que deixei os parafusos soltos.','A caixinha distrai qualquer um. Inclusive eu.','Se ouvir metal andando à noite, não fui eu. Desta vez.'],sineira:['Quando a noite emudecer, fique perto do sino.','Eu ouvia as horas. Agora só ouço passos.']};
