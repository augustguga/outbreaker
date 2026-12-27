'use strict';
const NOTE=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'];
const OPEN=[40,45,50,55,59,64]; // cordas 6..1 (Mi grave primeiro)
const VOPEN=[55,62,69,76],VSTR=['4ª Sol','3ª Ré','2ª Lá','1ª Mi'],VFG={0:'0',1:'1♭',2:'1',3:'2♭',4:'2',5:'3',6:'3♯',7:'4'};
const INM={g:['Guitarra','guitarra'],d:['Bateria','bateria'],v:['Violino','violino']};
const STR=['6ª Mi','5ª Lá','4ª Ré','3ª Sol','2ª Si','1ª mi'];
// acordes: casas das cordas 6..1, -1 = nao toca; dedos
const CH={Em:{n:'Mi menor',f:[0,2,2,0,0,0],d:[0,2,3,0,0,0]},Am:{n:'Lá menor',f:[-1,0,2,2,1,0],d:[0,0,2,3,1,0]},E:{n:'Mi maior',f:[0,2,2,1,0,0],d:[0,2,3,1,0,0]},A:{n:'Lá maior',f:[-1,0,2,2,2,0],d:[0,0,1,2,3,0]},D:{n:'Ré maior',f:[-1,-1,0,2,3,2],d:[0,0,0,1,3,2]},G:{n:'Sol maior',f:[3,2,0,0,0,3],d:[2,1,0,0,0,3]},C:{n:'Dó maior',f:[-1,3,2,0,1,0],d:[0,3,2,0,1,0]},Dm:{n:'Ré menor',f:[-1,-1,0,2,3,1],d:[0,0,0,2,3,1]},
E5:{n:'Mi power chord',f:[0,2,-1,-1,-1,-1],d:[0,1,0,0,0,0]},A5:{n:'Lá power chord',f:[-1,0,2,-1,-1,-1],d:[0,0,1,0,0,0]},G5:{n:'Sol power chord',f:[3,5,-1,-1,-1,-1],d:[1,3,0,0,0,0]},D5:{n:'Ré power chord',f:[-1,5,7,-1,-1,-1],d:[0,1,3,0,0,0]}};
const chordPcs=c=>[...new Set(CH[c].f.map((f,i)=>f<0?-1:(OPEN[i]+f)%12).filter(x=>x>=0))];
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
 // violino: [passo, corda 4..1, semitons acima da solta]; dedo 1 = 2, dedo 2 = 4, dedo 3 = 5, dedo 4 = 7
 {id:'v1',i:'v',n:'Arco Aberto',p:8,bpm:60,t:'Violino no ombro, queixo leve, arco reto entre o cavalete e o espelho. Puxe o arco inteiro na corda Lá solta, uma vez a cada dois tempos.',b:[[[0,2,0],[8,2,0]]]},
 {id:'v2',i:'v',n:'Quatro Cordas',p:9,bpm:60,t:'Sol, Ré, Lá, Mi: da mais grave à mais aguda. O cotovelo do arco sobe para as graves e desce para as agudas.',b:[[[0,4,0],[8,3,0]],[[0,2,0],[8,1,0]]]},
 {id:'v3',i:'v',n:'Vai e Volta',p:10,bpm:64,t:'Um arco para baixo, um para cima, um por tempo. Mesmo tamanho e mesma força nos dois sentidos.',b:[[[0,2,0],[4,2,0],[8,2,0],[12,2,0]],[[0,3,0],[4,3,0],[8,3,0],[12,3,0]]]},
 {id:'v4',i:'v',n:'Primeiro Dedo',p:11,bpm:62,t:'Dedo 1 na corda Lá: vira Si. Encoste a ponta do dedo, sem apertar demais. Compare sempre com a corda solta.',b:[[[0,2,0],[4,2,2],[8,2,0],[12,2,2]]]},
 {id:'v5',i:'v',n:'Três Degraus',p:12,bpm:60,t:'Dedos 1, 2 e 3 na corda Lá: Si, Dó#, Ré. O 2 e o 3 ficam coladinhos.',b:[[[0,2,0],[4,2,2],[8,2,4],[12,2,5]],[[0,2,5],[4,2,4],[8,2,2],[12,2,0]]]},
 {id:'v6',i:'v',n:'Respiro',p:12,bpm:66,t:'Pausa com o arco parado na corda, sem soltar o som. Conte em silêncio e volte na hora.',b:[[[0,2,0],[8,2,4]],[[0,3,0],[4,3,4],[12,3,0]]]},
 {id:'v7',i:'v',n:'Escada de Ré',p:14,bpm:60,t:'Os mesmos dedos na corda Ré: Mi, Fá#, Sol. Depois troque para a Lá sem levantar o arco.',b:[[[0,3,0],[4,3,2],[8,3,4],[12,3,5]],[[0,2,0],[4,2,2],[8,2,4],[12,2,5]]]},
 {id:'v8',i:'v',n:'Arco Miúdo',p:15,bpm:58,t:'Colcheias com pouco arco, no meio dele. Só o antebraço se mexe.',b:[[[0,2,0],[2,2,0],[4,2,2],[6,2,2],[8,2,4],[10,2,4],[12,2,5]]]},
 {id:'v9',i:'v',n:'Dedo Triste',p:16,bpm:60,t:'O segundo dedo recuado, colado no 1, muda tudo: Dó natural. É a terça menor, o som melancólico.',b:[[[0,2,0],[4,2,2],[8,2,3],[12,2,2]],[[0,3,0],[4,3,2],[8,3,3],[12,3,0]]]},
 {id:'v10',i:'v',n:'Salto de Corda',p:17,bpm:60,t:'Pule entre Ré e Lá mantendo o som ligado. Quem se move é o braço inteiro, não o pulso.',b:[[[0,3,0],[4,2,0],[8,3,4],[12,2,0]],[[0,3,5],[4,2,2],[8,3,0],[12,2,4]]]},
 {id:'v11',i:'v',n:'Quarto Dedo',p:18,bpm:60,t:'O dedo 4 na corda Ré soa igual à Lá solta. Use isso para conferir a afinação.',b:[[[0,3,5],[4,3,7],[8,2,0],[12,3,7]]]},
 {id:'v12',i:'v',n:'Arpejo de Névoa',p:20,bpm:62,t:'Ré, Fá#, Lá, Ré: as notas do acorde uma por uma. Deixe cada uma cantar.',b:[[[0,3,0],[2,3,4],[4,2,0],[6,2,5],[8,2,0],[10,3,4],[12,3,0]],[[0,4,0],[2,4,4],[4,3,0],[6,3,5],[8,3,0],[10,4,4],[12,4,0]]]},
 {id:'v13',i:'v',n:'Lâmina Aguda',p:22,bpm:64,t:'Corda Mi: fina e brilhante. Menos peso no arco, senão ela grita.',b:[[[0,1,0],[4,1,2],[6,1,4],[8,1,5],[12,1,2]],[[0,1,5],[2,1,4],[4,1,2],[8,1,0],[12,2,4]]]},
 {id:'v14',i:'v',n:'Voo da Andorinha',p:26,bpm:66,t:'Tudo junto: escala, salto e respiro em quatro compassos. Pense na frase, não nas notas.',b:[[[0,3,0],[2,3,2],[4,3,4],[6,3,5],[8,2,0],[12,2,2]],[[0,2,4],[4,2,5],[8,2,4],[10,2,2],[12,2,0]],[[0,3,5],[2,2,0],[4,2,2],[8,3,5],[12,3,4]],[[0,3,2],[4,3,4],[8,3,0]]]},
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
const T=id=>TECH.find(t=>t.id==id);
const ELEM={n:{n:'Puro',c:'#d8d0e0',d:'Dano limpo, +10%'},F:{n:'Fogo',c:'#ff8a3d',d:'Queima por compassos'},G:{n:'Gelo',c:'#8fd6ee',d:'Enfraquece o golpe inimigo'},R:{n:'Raio',c:'#ffe45c',d:'Mais chance de crítico'},S:{n:'Sombra',c:'#a86be0',d:'Rouba vida'},L:{n:'Luz',c:'#fff0c0',d:'Cura a dupla'}};
const RUNE={eco:{n:'Eco',d:'25% de chance de repetir o acerto',c:'cristal'},peso:{n:'Peso',d:'+30% de dano, mais notas malditas',c:'ferro'},muro:{n:'Muralha',d:'Cada acerto gera escudo',c:'pedra'},fluxo:{n:'Fluxo',d:'Combo cresce em dobro',c:'fibra'},praga:{n:'Praga',d:'Veneno que acumula',c:'cogumelo'},alma:{n:'Alma',d:'Enche o Solo 50% mais rápido',c:'osso'},sede:{n:'Sede',d:'Cura quando acerta notas malditas',c:'carne'}};
const CLASS={
 riffeiro:{i:'g',n:'Riffeiro',d:'Quem bate mais forte. Cada 10 de combo dá +8% de dano.',solo:'Explosão de distorção: dano enorme',s:{atk:3},br:['Fúria','Aço','Eletricidade']},
 trovador:{i:'g',n:'Trovador',d:'Mantém a dupla viva. Compassos limpos curam todos.',solo:'Balada: cura a dupla e protege',s:{hp:15,heal:.15},br:['Canção','Alento','Sorte']},
 espectral:{i:'g',n:'Espectral',d:'Fala com os mortos. Fogo, sombra e veneno rendem +30%.',solo:'Coro de fantasmas: maldição que corrói',s:{elem:.3},br:['Maldição','Véu','Pacto']},
 virtuose:{i:'v',r:'riffeiro',n:'Virtuose',d:'Velocidade e precisão. Cada 10 de combo dá +8% de dano.',solo:'Cadência: dano enorme',s:{atk:3},br:['Cadência','Verniz','Faísca']},
 serenista:{i:'v',r:'trovador',n:'Serenista',d:'Guardião da dupla. Compassos limpos curam todos.',solo:'Serenata: cura a dupla e protege',s:{hp:15,heal:.15},br:['Serenata','Abrigo','Fortuna']},
 encantador:{i:'v',r:'espectral',n:'Encantador',d:'O arco acorda os elementos. Fogo, sombra e veneno rendem +30%.',solo:'Feitiço do arco: maldição que corrói',s:{elem:.3},br:['Feitiço','Névoa','Pacto']},
 trovao:{i:'d',n:'Trovão',d:'Golpes secos. Bumbo e caixa causam +25% de dano.',solo:'Avalanche: sequência de críticos',s:{crit:.06},br:['Impacto','Tempestade','Pressa']},
 sentinela:{i:'d',n:'Sentinela',d:'O escudo da dupla. Todo compasso começa com barreira.',solo:'Muralha de som: dupla fica intocável',s:{hp:25,shield:4},br:['Bastião','Vigor','Contragolpe']},
 ritualista:{i:'d',n:'Ritualista',d:'O transe cresce. Errar corta o combo só pela metade.',solo:'Transe: dano dobrado por 2 compassos',s:{solo:.25},br:['Transe','Sangue','Oferenda']}};
// nos por ramo: [nome, efeito, valor por ponto, max]
const TREE=[[['Mão pesada','dmg',.05,5],['Ponto fraco','crit',.03,5],['Clímax','critd',.15,3],['Fúria final','exec',.12,3]],
 [['Couro grosso','hp',12,5],['Guarda','def',1.5,5],['Barreira','shield',3,4],['Segundo fôlego','revive',1,1]],
 [['Ressonância','elem',.08,5],['Solista','solo',.1,5],['Vampirismo','leech',.02,3],['Garimpo','luck',.1,5]]];
const STN={dmg:'dano',crit:'chance de crítico',critd:'dano crítico',exec:'dano em inimigos com menos de 35% de vida',hp:'vida',def:'defesa',shield:'escudo por compasso',revive:'renasce uma vez por duelo',elem:'poder elemental',solo:'carga do Solo',leech:'roubo de vida',luck:'sorte nos espólios',atk:'ataque',heal:'poder de cura',san:'resistência ao medo'};
const PCT={dmg:1,crit:1,critd:1,exec:1,elem:1,solo:1,leech:1,luck:1,heal:1,san:1};
const statTxt=(k,v)=>(PCT[k]?'+'+Math.round(v*100)+'%':'+'+(Math.round(v*10)/10))+' '+STN[k];
const ITEM={madeira:'Madeira',pedra:'Pedra',fibra:'Fibra',cobre:'Cobre',ferro:'Ferro',cristal:'Cristal ressonante',osso:'Osso',carne:'Carne viva',cogumelo:'Cogumelo pálido',baga:'Baga rubra',pocao:'Poção rubra',tonico:'Tônico de lucidez',essF:'Essência de Fogo',essG:'Essência de Gelo',essR:'Essência de Raio',essS:'Essência de Sombra',essL:'Essência de Luz'};
const ICOL={madeira:'#a06a42',pedra:'#8d8996',fibra:'#7fa058',cobre:'#c9733f',ferro:'#b9c7d1',cristal:'#7ee0cf',osso:'#d9cfb4',carne:'#b0525a',cogumelo:'#a58be0',baga:'#d04a55',pocao:'#e0384a',tonico:'#6fd0c0',essF:'#ff8a3d',essG:'#8fd6ee',essR:'#ffe45c',essS:'#a86be0',essL:'#fff0c0'};
// construcoes: id do objeto (o) ou do chao (g)
const SLOTN={inst:'Instrumento',manto:'Manto',amuleto:'Amuleto'},RAR=[['Comum','#c9c2b4'],['Raro','#6fc7d8'],['Épico','#b98af0'],['Maldito','#ff5a5a'],['Lendário','#ffc24a']];
const NG={v:['Violino','Rabeca','Viola de âmbar','Corta-vento'],g:['Guitarra','Lira de aço','Seis-cordas','Quebra-ossos'],d:['Baquetas','Martelos','Fêmures','Tambor de guerra'],manto:['Manto','Casaco','Couraça','Mortalha'],amuleto:['Amuleto','Palheta-relíquia','Diapasão','Dente']},NS=['do Eco Perdido','da Noite Muda','do Sineiro','das Mil Bocas','do Último Compasso','da Vigília','do Pântano','sem Dono','do Enforcado','da Estática','da Aurora','do Coro'];
function makeGear(slot,lvl,rng=Math.random,inst='g',forced=-1,luck=0){const r=()=>rng(),q=r()-luck*.12;const rar=forced>=0?forced:q<.02?4:q<.08?3:q<.24?2:q<.55?1:0;const m=1+rar*.22,o={id:uid(),slot,lvl,rar,plus:0,st:{}};
 const nm=NG[slot=='inst'?inst:slot];o.n=nm[Math.floor(r()*nm.length)]+(rar?' '+NS[Math.floor(r()*NS.length)]:'');if(slot=='inst')o.inst=inst;
 if(slot=='inst')o.st.atk=Math.round((3+lvl*2.1)*m);if(slot=='manto'){o.st.def=Math.round((1+lvl*.75)*m*10)/10;o.st.hp=Math.round((5+lvl*4)*m)}if(slot=='amuleto')o.st.elem=Math.round((.05+lvl*.006)*m*100)/100;
 const pool=[['dmg',.03,.004],['crit',.02,.002],['critd',.08,.01],['hp',6,3],['def',1,.4],['shield',1,.4],['elem',.04,.004],['solo',.05,.005],['leech',.005,.0008],['luck',.05,.005],['heal',.05,.006],['san',.08,.004]];
 for(let i=0;i<rar;i++){const p=pool.splice(Math.floor(r()*pool.length),1)[0];o.st[p[0]]=(o.st[p[0]]||0)+Math.round((p[1]+p[2]*lvl)*(.8+r()*.5)*1000)/1000}
 if(slot!='manto'&&r()<.4+rar*.12)o.el='FGRSL'[Math.floor(r()*5)];return o}
const BIOME=['Clareira','Mata Murcha','Brejo dos Afogados','Ossário','Serra Branca','Terra Viva'];
const MOB={murmurador:{n:'Murmurador',hp:1,at:1,b:[0,1],loot:['fibra','essS'],sp:1},rastejante:{n:'Rastejante',hp:1.2,at:1,b:[0,5],loot:['carne'],sp:.9},carpideira:{n:'Carpideira',hp:1.1,at:1.25,b:[1,2],loot:['fibra','essL'],sp:1.05},enxame:{n:'Enxame',hp:.7,at:1.1,b:[0,3],loot:['fibra','essR'],sp:1.35},oco:{n:'Cervo Oco',hp:1.4,at:1.1,b:[1,3],loot:['osso','essF'],sp:1.1},afogado:{n:'Afogado',hp:1.6,at:1,b:[2],loot:['cogumelo','essG'],sp:.7},costela:{n:'Costela-Seca',hp:1.1,at:1.15,b:[3,4],loot:['osso'],sp:1},gatuno:{n:'Gatuno',hp:1.3,at:.9,b:[],loot:[],sp:1.5},geada:{n:'Geada',hp:1.2,at:1.2,b:[4],loot:['cristal','essG'],sp:1.1}};
const BN1=['O Coro','A Mãe','O Sineiro','O Arauto','A Noiva','O Tenor','A Regra','O Avô','A Soprano','O Metrônomo'],BN2=['Enterrado','Estática','Oco','de Carne','Desafinada','sem Boca','das Mil Vozes','Afogado','da Última Nota','que Escuta','de Ossos','Insone'];
const BNAME=['O Sineiro Oco','O Coro de Cera','O Avô Órgão','A Noiva da Partitura','O Serafim de Cordas','O Rei Tambor'];
const NPCS={maestro:{n:'Ivo, o Maestro',f:'Ensina as lições (L).'},luthier:{n:'Bento, o Luthier',f:'Reforça equipamento na forja pela metade do preço.'},curandeira:{n:'Cira, a Curandeira',f:'Cura quem falar com ela e dá uma poção por dia.'},mercador:{n:'Abel, o Mercador',f:'Troca materiais por moedas e vende achados.'},cartografa:{n:'Nara, a Cartógrafa',f:'Revela criptas no mapa.'},sineira:{n:'Oda, a Sineira',f:'Defende a vila: Noites Mudas mais fracas.'}};
const TALK={maestro:['O Surto começou quando o primeiro músico parou de tocar. Não pare.','Devagar e certo vale mais que rápido e torto.','O Regente segue quem anda no escuro. Ele odeia fogo.'],luthier:['Madeira boa lembra das mãos que tocaram nela.','Traga ferro. Eu trago paciência.'],curandeira:['O silêncio entra pelos ouvidos. Beba isto.','Você está pálido. Tocou no escuro de novo?'],mercador:['Compro ossos. Não pergunte de quem.','Tudo aqui é honesto, menos o preço.'],cartografa:['Cada cripta tem uma voz lá no fundo. Marquei mais uma.','O mapa não acaba. Eu já tentei.'],sineira:['Quando a noite emudecer, fique perto do sino.','Eu ouvia as horas. Agora só ouço passos.']};
