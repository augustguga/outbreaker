'use strict';
/* ================= SHOWS: a cancao de cada monstro. Forma, melodias e regras, sem tela nem som. Testavel com: node testes/shows.js =================
   A ataque, D defesa, P o monstro toca e voce ouve.
   ECHOMAW:     G ele engole o que voce tocou e devolve de tras para frente, E voce toca a frase virada
   DRUMHIDE:  C corrida: a banda some, sobram os cliques dos ossos, cada nota e um desvio
   CARNIPTERA: N as cordas se apagam e as notas so aparecem perto da linha; cada acerto acende um pouco mais
   HYPNOGOAT: O olhe a frase, M toque com as notas tampadas pela espiral
   Melodia em grau.duracao, 16 passos por compasso. ch: grau do acorde de cada compasso. */
const vira=b=>b.split(' ').reverse().join(' ');
const SHOW={
gorge:{b:[2],fundo:'pantano',n:'ECHOMAW',peca:'Barriga da Terra',medo:'Medo de ser engolido',poder:'Engole o seu compasso e devolve ao contrário',el:'N',cor:['#d8e07a','#5a7a2a','#ff5a4a'],bpm:84,tres:1,r:40,m:'frigio',h:[86,100],
 forma:[{k:'intro',n:'Intro',b:4,pad:'AAAA',f:0.7,chao:0.94},{k:'verso',n:'Verso',b:8,pad:'AGEDAGED',f:1,chao:0.8},{k:'pre',n:'Subida',b:4,pad:'AAGE',f:1.1,chao:0.74},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:0.54},{k:'queb',n:'A segunda boca',b:8,pad:'PEPEAAGE',f:1.2,chao:0.44},{k:'verso',n:'Verso',b:4,pad:'AGED',f:1.2,chao:0.36},{k:'pre',n:'Subida',b:4,pad:'AAGE',f:1.3,chao:0.3},{k:'fim',n:'Refrão final',b:12,pad:'AAADAAADAAAA',f:2,chao:0}],
 canc:{intro:{m:['0.8 1.8','0.8 1.8','0.4 1.4 3.8','4.4 3.4 1.8'],ch:[0,1,0,1]},
  verso:{m:['0.3 0.3 1.2 0.3 3.3 1.2','1.2 3.3 0.3 1.2 0.3 0.3','1.2 3.3 0.3 1.2 0.3 0.3','0.3 1.3 0.2 4.8','4.3 3.3 1.2 3.3 1.3 0.2','0.2 1.3 3.3 1.2 3.3 4.3','0.2 1.3 3.3 1.2 3.3 4.3','1.3 0.3 1.2 0.8'],ch:[0,0,0,1,5,0,0,1]},
  pre:{m:['0.4 1.4 3.4 4.4','0.2 1.2 3.2 4.2 3.2 4.2 5.2 7.2','7.2 5.2 4.2 3.2 4.2 3.2 1.2 0.2','7.2 5.2 4.2 3.2 4.2 3.2 1.2 0.2'],ch:[0,1,5,1]},
  ref:{m:['7.4 7.2 8.2 7.8','5.4 4.4 5.8','3.4 3.2 4.2 5.4 4.4','4.4 3.4 1.8','7.4 7.2 8.2 9.8','8.4 7.4 5.8','4.2 5.2 4.2 3.2 1.4 3.4','1.4 0.4 0.8'],ch:[0,5,3,1,0,5,1,0]},
  queb:{m:['0.4 1.4 3.4 4.4','4.4 3.4 1.4 0.4','7.4 5.4 4.4 1.4','1.4 4.4 5.4 7.4','0.2 0.2 1.4 3.2 3.2 4.4','4.2 5.2 7.4 5.2 4.2 1.4','1.4 4.2 5.2 7.4 5.2 4.2','1.4 4.2 5.2 7.4 5.2 4.2'],ch:[0,0,1,1,0,5,1,1]}},
 fim:{m:'menor',tom:0},
 teor:[['Frase ao contrário','Ele engolia seu compasso e devolvia de trás para frente. Isso tem nome: retrógrado. São as mesmas notas, com outro sentido.'],['O semitom','A música inteira aperta entre a nota de casa e a vizinha colada nela. É o intervalo mais curto que existe na guitarra: uma casa. Por isso ela soa como uma boca fechando.'],['A nota que abre','No refrão final essa vizinha sobe uma casa. Uma única nota mudou, e o que sufocava passou a respirar.']]},
flayling:{b:[3,5],fundo:'cortume',n:'DRUMHIDE',peca:'Couro e Corrida',medo:'Medo de ser alcançado',poder:'Vira matilha: cada corrida ruim traz mais um',el:'F',cor:['#ffb08a','#d8301a','#7a94e0'],bpm:140,r:64,m:'menor',h:[48,104],
 forma:[{k:'intro',n:'Intro',b:4,pad:'AAAA',f:0.7,chao:0.95},{k:'verso',n:'Caçada',b:8,pad:'AACDAACD',f:1,chao:0.87},{k:'pre',n:'Aperto',b:4,pad:'AAAC',f:1.1,chao:0.83},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:0.7},{k:'queb',n:'O nó',b:4,pad:'PCPC',f:0.8,chao:0.68},{k:'fuga',n:'Fuga',b:8,pad:'ACACACAC',f:1.2,chao:0.58},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:0.46},{k:'verso',n:'Segunda caçada',b:8,pad:'ACACAACD',f:1.2,chao:0.38},{k:'cerco',n:'O cerco',b:8,pad:'DADCDADC',f:1.2,chao:0.31},{k:'pre',n:'Aperto',b:4,pad:'AAAC',f:1.3,chao:0.27},{k:'fuga',n:'Eles alcançam',b:8,pad:'CACACACA',f:1.3,chao:0.18},{k:'fim',n:'Refrão final',b:12,pad:'AAAAAADAAAAA',f:2,chao:0}],
 canc:{intro:{m:['0.4 0.4 0.8','0.4 0.4 2.8','0.4 0.4 0.4 3.4','4.4 3.4 2.4 1.4'],ch:[0,0,5,4]},
  verso:{m:['0.2 0.2 0.4 2.2 1.2 0.4','0.2 0.2 0.4 4.2 3.2 2.4','0.4 2.4 3.4 4.4','4.2 4.2 3.2 3.2 2.2 2.2 1.4','0.2 0.2 0.4 2.2 1.2 0.4','5.2 5.2 4.4 2.2 3.2 4.4','4.4 5.4 4.4 2.4','1.2 1.2 2.2 2.2 1.4 0.4'],ch:[0,0,5,4,0,3,5,4]},
  pre:{m:['0.4 1.4 2.4 3.4','1.4 2.4 3.4 4.4','2.2 3.2 4.2 5.2 3.2 4.2 5.2 6.2','7.4 6.4 4.8'],ch:[0,3,5,4],esc:'harm'},
  ref:{m:['7.4 7.2 6.2 4.8','5.4 5.2 4.2 2.8','3.4 3.2 4.2 5.4 4.4','4.4 6.4 8.8','7.4 7.2 6.2 4.8','5.4 5.2 4.2 2.8','3.4 2.4 1.4 2.4','1.4 2.4 0.8'],ch:[0,5,3,4,0,5,4,0]},
  queb:{m:['0.8 1.8','0.2 0.2 1.4 0.2 0.2 1.4','4.8 3.8','4.2 4.2 3.4 2.2 2.2 1.4'],ch:[0,0,4,4]},
  fuga:{m:['0.4 2.4 4.4 7.4','7.4 4.4 2.4 0.4','0.4 3.4 5.4 7.4','7.4 5.4 3.4 0.4','1.4 4.4 6.4 8.4','8.4 6.4 4.4 1.4','2.4 4.4 7.4 9.4','8.4 6.4 4.8'],ch:[0,0,3,3,4,4,0,4],esc:'harm'},
  cerco:{m:['0.2 0.2 0.2 0.2 0.2 0.2 1.4','0.2 2.2 0.2 3.2 0.2 4.2 3.4','1.2 1.2 1.2 1.2 1.2 1.2 2.4','1.2 3.2 1.2 4.2 1.2 5.2 4.4','2.2 2.2 2.2 2.2 2.2 2.2 3.4','2.2 4.2 2.2 5.2 2.2 6.2 5.4','4.2 4.2 5.2 5.2 6.2 6.2 7.4','8.4 6.4 4.8'],ch:[0,0,3,3,5,5,4,4],esc:'harm'}},
 fim:{m:'menor',tom:2},
 teor:[['Cerco','No Aperto, as notas iam chegando cada vez mais juntas. Encurtar o espaço entre elas acelera a música sem mudar o andamento.'],['Cânone','Na Fuga, a segunda voz repetia o que você tocava um tempo depois. É a matilha: a mesma frase correndo atrás dela mesma.'],['A sensível','No Aperto a sétima nota subiu uma casa. Ela fica a um passo da nota de casa e pede para chegar lá. É isso que empurra para o refrão.']]},
carniptera:{b:[],casa:1,fundo:'sotao',n:'CARNIPTERA',peca:'Pó de Asa',medo:'Medo do escuro',poder:'Apaga as cordas. Só a nota certa acende de novo',el:'F',cor:['#ffb04a','#a03a1a','#ff5a3a'],bpm:104,r:52,m:'menor',h:[70,84],
 // o fio agudo da introducao volta por cima do refrao: os acordes dos dois sao os mesmos
 forma:[{k:'intro',n:'O fio',b:4,pad:'AAAA',f:0.7,chao:0.95},{k:'verso',n:'Lamparina',b:8,pad:'AANNAAND',f:1,chao:0.86},{k:'pre',n:'Revoada',b:4,pad:'AAAD',f:1.1,chao:0.81},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:0.67},{k:'queb',n:'Casulo',b:8,pad:'PNPNPNPN',f:1.1,chao:0.58},{k:'verso',n:'Lamparina',b:8,pad:'ANANAAND',f:1.2,chao:0.49},{k:'noite',n:'Eclipse',b:8,pad:'NNNDNNND',f:1.2,chao:0.41},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:0.27},{k:'pre',n:'Revoada',b:4,pad:'ADAD',f:1.3,chao:0.23},{k:'fim',n:'Refrão final',b:16,pad:'AAADAAADAAADAAAA',f:2,chao:0}],
 canc:{intro:{m:['7.2 4.2 9.4 8.4 4.4','8.2 6.2 10.4 9.4 8.4','7.2 5.2 9.4 8.4 7.4','7.2 4.2 8.4 7.4 4.4'],ch:[0,6,5,0]},
  verso:{m:['0.2 4.2 7.2 4.2 8.4 7.4','0.2 4.2 7.2 4.2 9.4 8.4','5.2 7.2 9.2 7.2 8.4 7.4','6.2 8.2 6.2 4.2 6.8','0.2 4.2 7.2 4.2 8.4 7.4','0.2 4.2 7.2 4.2 9.4 8.4','3.2 5.2 7.2 5.2 8.4 7.4','4.2 6.2 4.2 1.2 4.8'],ch:[0,0,5,6,0,0,3,4]},
  pre:{m:['0.8 1.8','2.8 3.8','4.4 5.4 4.4 6.4','6.8 8.8'],ch:[0,3,4,4],esc:'harm'},
  ref:{m:['4.4 7.4 9.8','8.6 7.2 6.8','7.4 8.4 9.4 11.4','9.6 8.2 7.8','4.4 7.4 11.8','9.6 8.2 6.8','5.4 7.4 9.4 8.4','7.12 4.4'],ch:[0,6,5,0,0,4,5,0]},
  queb:{m:['7.4 9.4 8.8','7.4 9.4 8.8','7.4 5.4 4.8','7.4 5.4 4.8','11.4 9.4 8.4 6.4','11.4 9.4 8.4 6.4','4.4 6.4 7.8','4.4 6.4 7.8'],ch:[0,0,5,5,6,6,0,0]},
  noite:{m:['0.4 7.4 0.4 8.4','0.4 9.4 0.4 8.4','5.4 7.4 5.4 9.4','5.4 8.4 7.8','6.4 8.4 6.4 9.4','6.4 11.4 8.8','4.2 6.2 8.2 9.2 8.4 6.4','4.4 6.4 7.8'],ch:[0,0,5,5,6,6,4,0]}},
 fim:{m:'menor',tom:2},
 teor:[['O fio agudo','A música abre com poucas notas altas e muito espaço entre elas. O vazio em volta é o que dá frio.'],['Quieto e pesado','O verso quase some e o refrão cai inteiro de uma vez. O refrão parece enorme porque o que vem antes é pequeno.'],['Tocar no escuro','Sem ver as notas de longe, você teve de sentir o tempo por dentro. Quem conta por dentro não precisa enxergar.']]},
hypnogoat:{b:[1,6],fundo:'espiral',n:'HYPNOGOAT',peca:'Valsa Torta',medo:'Medo de perder a razão',poder:'Tampa as notas com espirais e entorta o tempo',el:'S',cor:['#ff5a7a','#a01030','#5affd8'],bpm:92,r:57,m:'harm',h:[88,104],torto:1,
 forma:[{k:'intro',n:'Intro',b:4,pad:'AAAA',f:.7,chao:.93},{k:'verso',n:'Valsa',b:8,pad:'AAOMAAOM',f:1,chao:.76},{k:'pre',n:'Vertigem',b:4,pad:'AADD',f:1.1,chao:.68},{k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:.46},{k:'queb',n:'Três cabeças',b:4,pad:'OMOM',f:1.4,chao:.4},{k:'verso',n:'Valsa',b:8,pad:'AAOMAAOM',f:1.2,chao:.28},{k:'fim',n:'O tempo reto',b:8,pad:'AAADAAAA',f:2,chao:0}],
 canc:{intro:{m:['0.6 2.6 1.4','0.6 2.6 4.4','5.6 4.6 2.4','4.6 3.6 1.4'],ch:[0,0,3,4]},
  verso:{m:['0.2 1.2 2.2 1.6 0.4','2.2 3.2 4.2 3.6 1.4','4.6 5.6 4.4','4.6 5.6 4.4','0.2 1.2 2.2 1.6 0.4','2.2 4.2 5.2 4.6 2.4','4.6 2.6 0.4','4.6 2.6 0.4'],ch:[0,4,3,3,0,5,0,0]},
  pre:{m:['0.6 1.6 2.4','2.6 3.6 4.4','4.2 5.2 6.2 4.6 6.4','6.6 4.6 8.4'],ch:[0,3,4,4]},
  ref:{m:['7.6 6.6 7.4','4.6 5.6 4.4','3.6 4.6 5.4','4.6 1.6 2.4','7.6 8.6 9.4','7.6 5.6 4.4','5.2 4.2 3.2 2.6 1.4','0.12 -.4'],ch:[0,5,3,4,0,5,4,0]},
  queb:{m:['7.6 4.6 1.4','7.6 4.6 1.4','6.6 3.6 1.4','6.6 3.6 1.4'],ch:[0,0,4,4]}},
 // a mesma melodia do refrao, agora em quatro tempos iguais: ele perdeu o controle do tempo
 fim:{mel:['7.4 7.4 6.4 7.4','4.4 4.4 5.4 4.4','3.4 3.4 4.4 5.4','4.8 2.8','7.4 7.4 8.4 9.4','7.4 5.4 4.8','5.4 4.4 2.4 1.4','0.8 7.8'],m:'harm',tom:0,reto:1},
 teor:[['Compasso torto','Cada compasso tinha três pulsos de tamanhos diferentes: longo, longo, curto. Seu corpo espera pulsos iguais, e por isso parecia que o chão se mexia.'],['Memória','Quando a espiral cobria as notas, você tocava de cabeça. Cantar a frase por dentro enquanto ele mostra é o melhor jeito de guardar.'],['O tempo reto','O refrão final era a mesma melodia com quatro pulsos iguais. As notas não mudaram. Você é que parou de girar.']]}};
for(const k in SHOW){const S=SHOW[k];S.k=k;S.canc.fim={m:S.fim.mel||S.canc.ref.m,ch:S.canc.ref.ch,esc:S.fim.m,tom:S.fim.tom};S.tot=S.forma.reduce((a,q)=>a+q.b,0)}
// em que parte a musica esta; depois do fim, o refrao final volta mais forte
function parteS(S,i){const F=S.forma,U=F[F.length-1].b;let z=Math.max(0,i),n=0,v=0;if(z>=S.tot){v=Math.floor((z-S.tot)/U)+1;z=S.tot-U+(z-S.tot)%U}for(;n<F.length-1&&z>=F[n].b;n++)z-=F[n].b;const p=F[n];return{n,k:p.k,nome:p.n,i:z,b:p.b,tp:p.pad[z%p.pad.length],f:p.f*(1+v*.25),chao:p.chao,volta:v,fim:z==p.b-1}}
// quais ataques cada nivel toca. No compasso torto valem os tres pulsos, nao a grade reta
function entraS(S,parte,step,lv,passos){if(S.torto&&parte!='fim'){if(lv<3)return step==0||step==6;if(lv<8)return step%6==0;return true}if(S.tres&&(parte=='verso')){if(lv<3)return step%8==0||step==0;return lv<7?[0,2,6].includes(step%8):true}const g=lv<3?8:lv<9?4:2;return step%g==0}
// andamento da valsa: balanca devagar, com amplitude maior depois que ele se abre. No fim, reto
const balancoS=(S,i,tr)=>{if(!S.torto)return 1;return parteS(S,i).k=='fim'?1.04:1+(tr?.12:.08)*Math.sin(i*Math.PI/2)};
// matilha: corrida boa tira um, corrida ruim traz mais um
const matilha=(n,a)=>Math.max(1,Math.min(5,a>=.8?n-1:a<.5?n+1:n));
if(typeof module!='undefined')module.exports={SHOW,parteS,vira,entraS,balancoS,matilha};
