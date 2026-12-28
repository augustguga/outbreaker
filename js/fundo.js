'use strict';
/* ================= O QUE MORA NO FUNDO: criaturas das aguas, chefes do fundo, o Velador e THE SLEEPLESS. So dados =================
   ag: so vem na pesca. agb: regioes onde morde. px: [menor, maior] tamanho em cm. sab: o que ela entrega no caderno */
const AGUAS={
 carpa:{n:'Carpa do Moinho',r:1,agb:[0],h:38,m:[1.15,1.05,1.05,1.2,1],el:'G',bh:'terr',v:'sopro',bpm:74,mo:'dorico',mel:'0.4 2.4 4.4 2.4|3.4 1.4 0.8',px:[38,96],d:'Tem mãos porque segurou as de alguém. Ainda usa a coleira do moleiro.'},
 lenho:{n:'Lúcio-Lenho',r:1,agb:[1],h:34,m:[1.25,1.1,1.25,1,1.1],el:'N',bh:'terr',v:'corda',bpm:70,mo:'dorico',mel:'0.4 4.4 5.4 4.4|3.4 1.4 0.8',px:[60,170],d:'Parece um tronco boiando. O tronco pisca.'},
 bagre:{n:'Bagre das Mãos',r:1,agb:[2],h:46,m:[1.4,1.1,1.2,.9,1.2],el:'G',bh:'chuva',v:'grave',bpm:64,mo:'dorico',mel:'0.8 3.4 4.4|3.4 1.4 0.8',px:[80,210],d:'Os bigodes apalpam a margem de noite, à procura de tornozelos.'},
 espinhaco:{n:'Espinhaço',r:1,agb:[3],h:42,m:[.95,1.35,.9,1.4,1],el:'S',bh:'cacador',v:'osso',bpm:84,mo:'frigio',mel:'0.4 1.4 4.4 1.4|5.4 4.4 0.8',px:[50,140],d:'Comeram o peixe e jogaram o resto de volta. O resto ficou com raiva.'},
 vidrada:{n:'Truta Vidrada',r:1,agb:[4],h:42,m:[1,1.2,.85,1.5,1.15],el:'G',bh:'noite',v:'vidro',bpm:80,mo:'menor',mel:'0.4 4.4 7.4 4.4|5.4 4.4 0.8',px:[30,88],d:'Dá para ver o coração batendo. Ele acelera quando ela vê você.'},
 tripa:{n:'Tripa-Mãe',r:1,agb:[5],h:54,m:[1.5,1.15,1.1,.9,1.1],el:'F',bh:'cacador',v:'grave',bpm:76,mo:'frigio',mel:'0.4 1.4 0.4 5.4|4.4 1.4 0.8',px:[120,340],d:'Cada dobra tem uma boca, e cada boca tem uma opinião sobre você.'},
 vela:{n:'Velório',r:1,agb:[6],h:56,m:[1.1,1.15,1,1.05,1.5],el:'L',bh:'calma',v:'sino',bpm:60,mo:'menor',mel:'0.4 2.4 4.4 5.4|4.8 0.8',px:[40,130],d:'Sobe devagar, com as velas acesas embaixo d’água. Quem afunda pensa que é a igreja.'},
 relicario:{n:'Relicário',r:1,agb:[7],h:50,m:[1.5,1.1,1.5,.75,1.3],el:'n',bh:'terr',v:'vidro',bpm:62,mo:'menor',mel:'0.8 4.8|5.4 4.4 0.8',px:[45,120],d:'Carrega um santo pequeno nas costas. Alguém dos dois reza.'},
 serafim:{n:'Serafim Afogado',r:1,agb:[9],h:52,m:[1.15,1.3,1.05,1.3,1.4],el:'L',bh:'noite',v:'voz',bpm:72,mo:'maior',mel:'0.4 4.4 7.4 4.4|5.4 4.4 0.8',px:[70,180],d:'Caiu no lago e aprendeu a voar ali dentro. Continua achando que está no céu.'},
 lanternjaw:{n:'LANTERNJAW',r:2,ev2:1,cf:1,agb:[0,1,2],h:92,m:[2.5,1.35,1.25,1.1,1.4],el:'G',bh:'cacador',v:'grave',bpm:70,mo:'frigio',mel:'0.4 1.4 4.8|5.4 4.4 1.4 0.4|3.4 4.4 5.8|1.4 0.4 0.8',px:[620,1180],d:'A mandíbula é um barco. A lanterna ainda é a do barqueiro, e ele continua lá dentro, remando.'},
 shellwidow:{n:'SHELLWIDOW',r:2,ev2:1,cf:1,agb:[3,5,7],h:88,m:[2.5,1.3,1.5,.9,1.6],el:'S',bh:'terr',v:'voz',bpm:64,mo:'harm',mel:'0.4 2.4 1.8|4.4 3.4 2.4 1.4|0.4 5.4 4.8|2.4 1.4 0.8',px:[480,900],d:'Perdeu o noivo no naufrágio e foi morar no casco. Acende uma vela para cada hóspede.'},
 hoarfin:{n:'HOARFIN',r:2,ev2:1,cf:1,agb:[4,6,9],h:84,m:[2.7,1.25,1.3,1.2,1.4],el:'G',bh:'calma',v:'vidro',bpm:78,mo:'menor',mel:'0.4 4.4 7.4 4.4|5.4 4.4 2.8|3.4 5.4 7.4 5.4|4.4 2.4 0.8',px:[900,2100],d:'Dormia sob o gelo desde antes das estradas. Usa a cara do primeiro homem que cavou.'},
 velador:{n:'O Velador',r:3,b:[],ev2:1,h:66,m:[2,1.4,1.1,1.3,1.6],el:'S',bh:'cacador',v:'voz',bpm:66,mo:'frigio',mel:'0.4 1.4 5.8|4.4 1.4 0.8',d:'Não ouve, não vê e não fareja. Acha as cabeças cansadas, como quem acha janelas acesas.'},
 insone:{n:'THE SLEEPLESS',r:3,b:[],ev2:1,fimJ:1,h:96,m:[3.1,1.45,1.25,1.2,1.7],el:'S',bh:'cacador',v:'voz',bpm:72,mo:'frigio',mel:'0.4 1.4 4.4 5.4|4.4 1.4 0.8|3.4 4.4 5.4 7.4|5.4 4.4 1.4 0.4',d:'Nunca dormiu. Não suporta que alguém durma. Foi por isso que escolheu Vésper.'}};
// dimensoes, pesos e fraquezas entram no mesmo catalogo dos outros
for(const k in AGUAS){const B=AGUAS[k];B.b=B.b||[];if(B.agb)B.ag=1;B.wk=fracoDe(B.el);B.rs=B.el=='n'?'':B.el;BST[k]=B}
// peixe pequeno de cada regiao: nome, [menor, maior] cm, quadro na folha
const MIUDOS={0:['Lambari-Caolho',[8,24],0],1:['Graveto-Vivo',[12,38],1],2:['Cascudo-Barbado',[14,42],2],3:['Espinhinho',[9,26],3],4:['Piaba de Gelo',[7,21],4],5:['Nó-de-Tripa',[15,60],5],6:['Vela-d’Água',[10,30],6],7:['Siri-Santo',[8,22],7],9:['Anjinho',[9,25],8]};
Object.assign(PODER,{
 carpa:P_('Mão na Linha','REPITA','eco','treme','g','AADSA','#a8c47a','Ela puxa e solta igual a você. Repita a frase anterior.'),
 lenho:P_('Tronco Parado','ESPERE O 3','segunda','lanterna','g','AADSA','#a08860','Metade do compasso é tronco. A outra metade morde.'),
 bagre:P_('Apalpar','DEVAGAR','sino','afunda','g','AADSA','#94a08a','As mãos só fecham no 1 e no 3.'),
 espinhaco:P_('Estalo','NOS OSSOS','palmas','vibra','g','AADSAA','#f0e4c8','A espinha estala no 2 e no 4. Bata junto.','corre'),
 vidrada:P_('Coração à Mostra','PULSE','pulso','caco','h','AADSAA','#a8e8ff','O coração marca os quatro tempos. Siga por ele.'),
 tripa:P_('Muitas Bocas','A OUTRA RESPONDE','costura','enxame','q','AADSA','#f89a86','Cada boca canta um pedaço de frase.'),
 vela:P_('Cortejo','NA LUZ','sobe','lanterna','c','AADSA','#b0f4ff','As notas sobem como quem sai da água. Só se vê perto da chama.'),
 relicario:P_('Reza Curta','TRÊS','tres','aureola','q','AADSA','#ffe4ff','Longo, longo, curto. É a mesma reza de sempre.'),
 serafim:P_('Queda','DESCENDO','desce','aureola','c','AADSAA','#fffaf0','Ele cai do agudo ao grave. Caia junto.'),
 lanternjaw:P_('Remada','REME','sino','lanterna','q','AADSAF','#ffd27a','O barqueiro rema no 1 e no 3. Reme com ele, ou ele rema você para dentro.','arrasta'),
 shellwidow:P_('Uma Vela por Hóspede','DE MEMÓRIA','eco','oculta','q','AADSAF','#d8a8ff','Ela apaga as velas. Repita de memória a frase que acabou de tocar.'),
 hoarfin:P_('Gelo Fino','PARE NO MEIO','metade','gelo','q','AADSAF','#a8f0ff','Toque meio compasso e pare. Quem pisa na outra metade afunda.'),
 velador:P_('Cabeça Cansada','NÃO OUÇA','pedal','flutua','q','AADSAA','#d0a0ff','Muitas notas na tela, uma só na sua cabeça. Fique nela.')});
PODER.insone={n:'A Última Lição',lab:'',col:'#ff9ae0',pad:'AADSAASF',regra:'Tudo o que ele ensinou, de uma vez. Cada vez, uma regra volta.',final:1,teor:'Você já sabe todas. Ouça qual delas está tocando e use só essa.'};
for(const k in AGUAS)if(PODER[k])PODER[k].k=k;
Object.assign(VOZ,{
 carpa:{d:.9,p:[[0,.3,.7,1,.8],[.36,.6,1,.9,.6]],c:[['gl',120,.7,320,720,480,.8,.9],['mo',26,320,1],['co',88,3,.3]],e:{lp:2600}},
 lenho:{d:1.3,p:F1,c:[['co',64,4,1],['ma',150,12,.6],['mo',18,240,.6]],e:{lp:2200,dr:1.4}},
 bagre:{d:1.6,p:F2,c:[['gl',62,.9,260,520,360,.7,1],['mo',14,190,1],['so',420,2,300,.3]],e:{lp:1700,dr:1.4}},
 espinhaco:{d:.9,p:F3,c:[['ma',520,30,1],['es',60,2200,.3,.7],['so',900,2,500,.4]],e:{}},
 vidrada:{d:1.1,p:[[0,.2,.6,1,1.1],[.3,.7,1,1.4,.9]],c:[['vi',540,7,[1,1.5,2.7,4.1],.9],['la',300,5,500,1900,.4]],e:{ec:[.12,.3]}},
 tripa:{d:1.7,p:F2,c:[['gl',74,1,300,820,420,.8,1],['fr',20,420,.6],['mo',19,260,.8],['ma',120,9,.4]],e:{lp:2800,dr:1.8}},
 vela:{d:2.1,p:[[0,1,1,.9,1.2]],c:[['si',392,1,.8],['la',196,3.4,420,1100,.7],['mo',8,420,.4]],e:{tr:[2.6,.6],ec:[.2,.3]}},
 relicario:{d:1.2,p:[[0,.3,.8,1,1],[.36,.3,.8,1,1],[.72,.28,.6,1.3,1.2]],c:[['vi',310,6,[1,2.2,3.6],.8],['co',120,5,.8],['la',240,4,380,900,.3]],e:{}},
 serafim:{d:1.8,p:[[0,.2,.7,.9,1.2],[.24,.76,1,1.5,.6]],c:[['la',440,6,700,1700,.8],['si',660,1,.4],['so',2600,1.2,1400,.3]],e:{rev:1,ec:[.16,.35]}},
 lanternjaw:{d:2.3,p:[[0,.3,.6,.8,.7],[.34,.66,1,1.1,.45]],c:[['gl',42,1,220,560,380,.8,1],['co',48,3,.7],['su',29,.9],['mo',12,160,.8]],e:{lp:1900,dr:2}},
 shellwidow:{d:2.2,p:[[0,.2,.4,1,1.2],[.24,.76,1,1.5,.7]],c:[['la',262,5,620,1300,1],['bi',262,1.08,.3,.3],['ma',90,8,.5],['su',36,.5]],e:{ec:[.18,.35],dr:1.3}},
 hoarfin:{d:2.4,p:[[0,.4,.6,1,1.05],[.42,.58,1,1.3,.5]],c:[['la',98,3,420,1000,.9],['vi',210,4,[1,1.9,3.1],.6],['su',33,.8],['so',1200,1.2,700,.4]],e:{dr:1.5,ec:[.24,.25]}},
 velador:{d:2.2,p:[[0,1,1,.8,1.3]],c:[['la',110,2.6,300,2200,.9],['bi',220,1.03,.5,.5],['en',60,9,.3],['so',3000,1.4,1600,.3]],e:{rev:1,tr:[7,.4]}},
 insone:{d:2.5,p:[[0,.3,.6,.7,.9],[.3,.7,1,1.2,.6]],c:[['la',82,2.4,360,900,1],['la',87,2.9,480,1400,.8],['su',31,1],['bi',164,1.06,.3,.3],['gl',52,.8,280,760,500,.8,.7]],e:{rev:1,dr:1.8,ec:[.21,.3]}}});
