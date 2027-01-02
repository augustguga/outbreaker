'use strict';
/* ================= PODERES: na luta, cada monstro mexe na musica do jeito dele =================
   regra musical (o que voce toca) + truque nos olhos (como as notas chegam). Sem tela e sem rede: testavel em testes/poderes.js
   RM: recebe {i, frase(i), lv} e devolve as notas do compasso. Notas: [passo, corda ou peca ou acorde, casa] */
const pcp=n=>n.map(q=>[...q]),alt=q=>typeof q[1]=='string'?-1:[64,59,55,50,45,40][q[1]-1]+q[2],uniq=n=>{const v=new Set;return n.filter(q=>q[0]>=0&&q[0]<16&&!v.has(q[0]+':'+(q[1]))&&v.add(q[0]+':'+q[1])).sort((a,b)=>a[0]-b[0])};
const ritmo=(f,ps)=>f.length?ps.map(p=>{let q=f[0];for(const z of f)if(z[0]<=p)q=z;return[p,...q.slice(1)]}):[];
const RM={
 eco:c=>pcp(c.frase(c.i-1)),
 espelho:c=>{const n=c.frase(c.i-1),t=n.map(q=>q[0]);return uniq(n.map((q,k)=>[t[k],...n[n.length-1-k].slice(1)]))},
 contra:c=>c.frase(c.i).filter(q=>q[0]<14).map(q=>[q[0]+2,...q.slice(1)]),
 atraso:c=>c.frase(c.i).filter(q=>q[0]<12).map(q=>[q[0]+4,...q.slice(1)]),
 sino:c=>ritmo(c.frase(c.i),[0,8]),palmas:c=>ritmo(c.frase(c.i),[4,12]),cabeca:c=>ritmo(c.frase(c.i),[0]),
 metade:c=>c.frase(c.i).filter(q=>q[0]<8),segunda:c=>{const n=c.frase(c.i).filter(q=>q[0]>=8);return n.length?pcp(n):ritmo(c.frase(c.i),[8,12])},
 pedal:c=>{const n=c.frase(c.i);return uniq(n.map(q=>[q[0],...n[0].slice(1)]))},
 sobe:c=>{const n=c.frase(c.i),s=[...n].sort((a,b)=>alt(a)-alt(b));return uniq(n.map((q,k)=>[q[0],...s[k].slice(1)]))},
 desce:c=>{const n=c.frase(c.i),s=[...n].sort((a,b)=>alt(b)-alt(a));return uniq(n.map((q,k)=>[q[0],...s[k].slice(1)]))},
 tres:c=>ritmo(c.frase(c.i),[0,6,12]),
 galope:c=>ritmo(c.frase(c.i),c.lv<3?[0,8]:c.lv<8?[0,4,8,12]:[0,4,6,8,12,14]),
 pulso:c=>ritmo(c.frase(c.i),c.lv<3?[0,8]:[0,4,8,12]),
 troca:c=>{const a=c.frase(c.i-1).filter(q=>q[0]>=8).map(q=>[q[0]-8,...q.slice(1)]),b=c.frase(c.i-1).filter(q=>q[0]<8).map(q=>[q[0]+8,...q.slice(1)]);return uniq([...a,...b])},
 costura:c=>uniq([...c.frase(c.i-1).filter(q=>q[0]<8),...c.frase(c.i).filter(q=>q[0]>=8)].map(q=>[...q])),
 vazio:()=>[],igual:c=>pcp(c.frase(c.i))};
// o que voce ganha por tocar bem: g golpe extra, p paralisa, c cura, q quebra a guarda. h = nota fora de hora doi
const GAN={g:a=>({golpe:a>=.7?a*.9:0}),p:a=>({para:a>=.85?1:0,golpe:a>=.6?.4:0}),c:a=>({cura:a>=.7?.07:0,golpe:a>=.7?.4:0}),q:a=>({quebra:a>=.85,golpe:a>=.7?.5:0}),h:(a,f)=>({fere:Math.min(.8,f*.12),golpe:a>=.7&&!f?.9:0}),s:(a,f)=>({fere:Math.min(1,f*.3),cura:f?0:.06,golpe:f?0:.5})};
const TEORP={eco:'Repetir a frase logo depois de ouvir chama-se pergunta e resposta.',espelho:'Tocar de trás para a frente é o retrógrado.',contra:'Tocar no "e", entre os números, é o contratempo.',atraso:'Mudar a hora em que a frase começa muda o que ela parece dizer.',sino:'Os tempos 1 e 3 são os fortes. É neles que a música pisa.',palmas:'Os tempos 2 e 4 são o contrapeso. É onde a plateia bate palma.',cabeca:'A cabeça do compasso é o 1. Se perder tudo, volte nele.',metade:'Pausa também se conta. Meio compasso de silêncio dura dois tempos.',segunda:'Entrar no 3 exige contar o silêncio antes.',pedal:'Uma nota que não muda enquanto tudo muda é um pedal.',sobe:'Notas em ordem, do grave ao agudo, formam uma escada: é daí que vem a palavra escala.',desce:'Uma linha que desce soa como quem se deita. O lamento é feito disso.',tres:'Três notas em quatro tempos, 3 + 3 + 2: é o tresillo, base do baião e do rock.',galope:'Longa, curta, curta: o galope.',pulso:'O pulso é o passo da música. Tudo se apoia nele.',troca:'Trocar as metades da frase mostra que ela é feita de blocos.',costura:'Juntar o começo de uma frase com o fim de outra é variar um tema.',vazio:'Silêncio escrito é música. Também tem hora de começar e de acabar.',igual:'A mesma frase, com os olhos atrapalhados: confie no ouvido.'};
const VEL={corre:i=>[1,1.05,1.1,1.16][((i%4)+4)%4],arrasta:i=>[1,.96,.91,.87][((i%4)+4)%4],balanca:i=>[1,1.08,1,.93][((i%4)+4)%4]};
const P_=(n,lab,rm,vi,gan,pad,col,regra,vel)=>({n,lab,rm,vi,gan,pad,col,regra,vel:vel&&VEL[vel],oculta:vi=='oculta'?1:0,faz:RM[rm],fim:GAN[gan],teor:TEORP[rm]});
const PODER={
 murmurador:P_('Seu Nome','ELE CHAMA','eco','some','g','AADSAA','#b99af5','Ele repete o que você tocou. Repita junto: as notas somem antes de chegar.'),
 rastejante:P_('Nos Seus Passos','ATRÁS DE VOCÊ','atraso','recua','g','AADSAA','#c8a07a','Sua frase vem um tempo atrasada. Espere o 1 passar.'),
 carpideira:P_('Lamento','DESCENDO','desce','chora','c','AADSA','#8fc8ff','Ela põe as notas em ordem, do agudo ao grave. Desça com ela.'),
 enxame:P_('Nuvem','MUITOS','pulso','enxame','g','ASADAA','#ffe45c','Só as notas que não zumbem são de verdade. Siga o pulso.'),
 oco:P_('Casco','NO CASCO','sino','peso','h','AADSA','#e8d0a8','Toque só nas duas batidas do casco. Nota fora de hora dói.'),
 afogado:P_('Puxão','AFUNDANDO','desce','afunda','g','AADSAA','#5ab0e0','As notas afundam no caminho. Ouça a descida.','arrasta'),
 costela:P_('Chocalho','NOS OSSOS','palmas','treme','g','AADSAA','#efe4c8','Ele estala no 2 e no 4. Bata junto com os dentes.'),
 geada:P_('Congelado','PARE','metade','gelo','h','AADSA','#a8e8ff','Toque meio compasso e congele na outra metade. Quem se mexe quebra.'),
 lebre:P_('Tambor de Fuga','GALOPE','galope','salta','g','ASADAA','#ffd27a','As patas dela batem em galope. Acompanhe.','corre'),
 lume:P_('Ninhada','PISCA','igual','pisca','g','AADSAA','#fff0a0','A luz acende e apaga. No escuro, a nota continua vindo.'),
 medusa:P_('Abraço','DEVAGAR','igual','flutua','c','AADSA','#7affd8','O tempo fica pesado e as notas boiam.','arrasta'),
 chapeu:P_('Raiz','UMA NOTA SÓ','pedal','esporo','g','AADSAA','#d89af0','A raiz só tem uma nota. Fique nela.'),
 sapo:P_('Voto de Silêncio','SILÊNCIO','vazio','calma','s','AADSA','#a8d870','Não toque nada. Ele está rezando.'),
 lira:P_('Bolsas de Sangue','SUBINDO','sobe','sangra','c','AADSAA','#ff6a8a','As notas entram em ordem, do grave ao agudo. Suba por elas.'),
 vibora:P_('Bote','SÓ O 1','cabeca','some','h','AADSAA','#b8ff9a','Uma nota, no 1. Depois, imóvel.'),
 escorpiao:P_('Ferroada','SEGURE','pedal','vibra','q','AADSA','#ffb84a','O ferrão bate sempre no mesmo lugar. Fique na mesma nota.'),
 golem:P_('Despertar','PESADO','sino','treme','q','AADSAA','#c8b8e8','Ele pisa no 1 e no 3. Pise com ele.','arrasta'),
 lobo:P_('Uivo em Dois','RESPONDA','costura','duplo','g','AADSAA','#d8e8ff','Um lobo começa a frase, o outro termina com outra.'),
 coruja:P_('Quarto Tempo','CONTE','palmas','pisca','q','AADSA','#ffe9a8','Ela abre os olhos no 2 e no 4. Toque quando abrir.'),
 aranha:P_('Teia','PRESA','atraso','teia','p','AADSA','#f0b8c8','A teia segura a frase por um tempo.'),
 olho:P_('Encarar','NÃO PISQUE','igual','lente','g','AADSAA','#ff7a7a','O olho aumenta umas notas e encolhe outras. O tempo é o mesmo.'),
 devorador:P_('Come-Cor','SEM COR','eco','cinza','g','AADSAA','#8a8a9a','Ele comeu as cores das cordas. A frase é a que você acabou de tocar.'),
 verme:P_('Subterrâneo','EMBAIXO','segunda','enterra','g','AADSA','#c8804a','As notas correm por baixo da terra e saem na metade do compasso.'),
 unicornio:P_('Julgamento','SEM ERRO','igual','aureola','h','AADSA','#fff6c8','Uma frase limpa, sem nota sobrando.'),
 fada:P_('Contagem','UM, DOIS, TRÊS','tres','duplo','h','AADSAA','#ffb8f0','Três notas por compasso, como ela conta: longo, longo, curto.'),
 morcego:P_('Rasante','RÁPIDO','galope','corre','g','AADSAA','#ff5a5a','As notas chegam voando no fim do caminho.','corre'),
 noiva:P_('Véu Rubro','SOB O VÉU','eco','oculta','c','AADSA','#ff8aa8','O véu cobre a frase que você acabou de tocar. Toque de memória.'),
 arauto:P_('Anúncio','NO 1 E NO 3','sino','aureola','q','AADSAF','#ffb03a','Ele anuncia no 1 e no 3. Confirme.'),
 fagulim:P_('Círculo de Brasa','EM RODA','troca','gira','g','AADSAA','#ff9a4a','O fim da frase vem antes do começo.'),
 fagorro:P_('Pegada Acesa','NA PEGADA','contra','brasa','g','AADSA','#ff7a2a','Pise entre as brasas: no "e", não no número.'),
 fagnarok:P_('Nove Caudas','ESCADA DE FOGO','sobe','gira','q','AADSAS','#ffcf4a','As caudas põem as notas em ordem. Suba.','corre'),
 brotim:P_('Casca Vazia','NADA AQUI','vazio','esporo','s','AADSAA','#a8c878','Parece que tem nota. Não tem. Espere.'),
 ramalude:P_('Galhos que Seguram','ENTRE NO TRÊS','segunda','teia','p','AADSA','#c89a6a','Os galhos prendem o começo do compasso. Entre no 3.'),
 carvalira:P_('Mil Olhos','NÃO OLHE','igual','olhos','q','AADSAF','#9ae07a','Olhos abrem em cima das notas. Continue ouvindo.'),
 gotuba:P_('Luzinha','NA LUZ','igual','lanterna','g','AADSAA','#8affff','Só dá para ver perto da luz.'),
 marulho:P_('Mandíbula','MORDIDA','metade','corre','h','AADSA','#7ab8ff','Toque a primeira metade e tire a mão da água.'),
 baritono:P_('Voz Funda','MARÉ BAIXA','desce','onda','q','AADSAF','#4a90e0','A maré leva as notas para o grave.','balanca'),
 lebrumbo:P_('Peito','TUM TUM','pulso','salta','q','AADSA','#ffc87a','Ele bate no peito em todos os tempos. Bata junto.'),
 lumiaria:P_('Dança de Longe','SIGA A LUZ','sobe','flutua','c','AADSA','#fff8c0','Ela leva as notas para cima. Siga só com o ouvido.'),
 cogumestre:P_('O Jardim','TODOS JUNTOS','eco','esporo','c','AADSA','#d0a0ff','Os corpos repetem você. Repita com eles.'),
 invernal:P_('Duas Cabeças','A OUTRA RESPONDE','costura','gelo','q','AADSA','#b8f0ff','Uma cabeça começa a frase, a outra termina.','balanca'),
 cronocoruja:P_('Relógio Morto','TIQUE-TAQUE','pulso','relogio','q','AADSA','#f0d890','Quatro tempos iguais. O ponteiro mente, o ouvido não.'),
 vitralha:P_('Três Pescoços','TRÊS','tres','caco','q','AADSA','#7affb8','Três ataques: longo, longo, curto. Um para cada cabeça.'),
 sapabade:P_('Duas Pás de Terra','SÓ NAS DUAS','sino','calma','h','AADSA','#c8e07a','Duas pás de terra. O resto é silêncio de cemitério.'),
 tempestusa:P_('Trovoada Lenta','ESPERE O TROVÃO','contra','raio','p','AADSAF','#e8d0ff','O raio cai no número. O trovão, que é você, vem no "e".'),
 quartzarca:P_('Nave de Cristal','RESSONÂNCIA','espelho','caco','q','AADSAF','#c8b8ff','A catedral devolve a frase ao contrário.')};
for(const k in PODER)PODER[k].k=k;
// posicao aparente das notas: u = tempo que falta em segundos (0 = agora). Sempre exata perto da linha
const VISX={recua:u=>u>.7?u-.35*Math.min(1,(u-.7)*2):u,corre:u=>u>.5?.5+Math.pow(u-.5,1.0)*1.0+(u-.5)*.55:u,salta:(u,t)=>u>.4?u+Math.abs(Math.sin(t*7+u*3))*.12:u,gira:(u,t)=>u>.5?u+Math.sin(t*3+u*4)*.13:u,onda:(u,t)=>u>.5?u+Math.sin(t*2+u*2.4)*.18:u,relogio:(u,t)=>u>.5?.5+Math.floor((u-.5)*5)/5+((u-.5)*5%1>.82?.16:0):u};
const VISY={treme:(u,t,h)=>Math.sin(t*44+u*9)*2.4,vibra:(u,t,h)=>Math.sin(t*60+u*20)*2,flutua:(u,t,h)=>Math.sin(t*2.2+u*3)*7*Math.min(1,u),afunda:(u,t,h)=>Math.min(1,Math.max(0,u-.45))*h*.55,chora:(u,t,h)=>Math.max(0,u-.6)*6,onda:(u,t,h)=>Math.sin(t*2+u*2.6)*9*Math.min(1,u),salta:(u,t,h)=>-Math.abs(Math.sin(t*7+u*5))*12*Math.min(1,u),gira:(u,t,h)=>Math.cos(t*3+u*4)*12*Math.min(1,Math.max(0,u-.3)),enterra:(u,t,h)=>u>1?h*.6:u>.75?(u-.75)*4*h*.6:0};
const VISA={some:u=>u<.75?.12+.88*Math.max(0,(u-.35)/.4):1,pisca:(u,t)=>u<.35?1:(t*2.2%1<.5?1:.1),enterra:u=>u>1?.16:1,lanterna:u=>u<.95?1:.06,gelo:u=>u<1.6?1:.45,some2:u=>1};
if(typeof module!='undefined')module.exports={PODER,RM,GAN,VISX,VISY,VISA,TEORP};
