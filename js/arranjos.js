'use strict';
/* ================= ARRANJOS: cada monstro tem musica inteira. Sem som, para testar: node testes/arranjos.js =================
   ARR[k]: [refrao de 4 compassos (grau.duracao), voz do tema, voz do refrao, contracanto, desenho, levada, levada do refrao, baixo, jeito]
   desenho: instrumento e 8 passos (0 a 3 = nota do acorde, - = silencio). levada: 16 passos por linha, uma letra por peca (PERC e KIT).
   baixo: p pedal, a anda, g galope, s sincopa, t tresillo, l longo, o oitavas. jeito: o truque que so aquele monstro tem. */
const ARR={
 // mata: folk escuro, madeira e corda
 murmurador:['4.6 5.2 7.8|6.4 5.4 4.8|3.6 4.2 5.8|4.4 2.4 1.8','oohs','rabeca','oohs','nylon 0-2-1-2-','b.....h.b...h...','b..h..b.B..h..B./....a.......a...','p','eco'],
 rastejante:['0.2 0.2 1.4 0.2 3.2 1.4|0.2 0.2 1.4 4.8|5.4 4.2 3.2 1.4 3.4|1.6 0.10','fagote','trombone','cello','pizz 0001000-','t.t.t.t.t.t.t.TT','k..K..k.k..K..KK/....O..O....O..O','o','atrasa'],
 carpideira:['7.6 6.2 5.8|5.6 4.2 3.8|3.4 5.4 7.8|6.4 4.4 2.8','violino','coro','cello','harpa 0123210-','b.......b.....h.','k.......B...T.TT/........c.......','l','chora'],
 enxame:['4.2 5.2 7.4 4.2 5.2 7.4|8.2 7.2 5.2 4.2 5.4 7.4|9.2 8.2 7.2 5.2 7.2 5.2 4.2 2.2|3.4 1.4 0.8','violino','violino','tremolo','pizz 01230123','rrrrrrrrrrrrrrrr/b.....b.b.......','k..k..k.k..k..k./rrrrrrrrrrrrrrrr/....c.......c...','g','multiplica'],
 oco:['0.6 4.2 7.8|7.6 6.2 5.8|4.6 5.2 3.8|1.4 3.4 0.8','trompa','trompa','cordas','harpa 0-2-3-2-','w.....w.W.......','k.....k.K...k.kk/w.w...w.W.w...W.','s','vazio'],
 lebre:['4.2 5.2 4.2 2.2 4.4 6.4|7.2 6.2 4.2 2.2 1.4 4.4|4.2 5.2 6.2 7.2 9.4 7.4|6.2 4.2 2.2 1.2 0.8','bandolim','rabeca','assobio','nylon 0-21-021','D.O.O.D.D.O.O.D./....a.......a...','D.O.O.D.D.O.O.DD/a.a.a.a.a.a.a.aa/j.j.j.j.j.j.j.j.','g','torto'],
 lume:['7.6 5.2 9.8|7.4 5.4 4.8|5.6 4.2 2.4 4.4|3.4 1.4 0.8','celesta','flauta','oohs','kalimba 0213-213','m.......j.......','b.....h.b...h.../j...j...j...j...','l','pisca'],
 brotim:['7.4 5.4 4.2 5.2 7.4|8.4 7.4 5.8|4.2 5.2 7.4 5.4 3.4|1.4 3.4 0.8','ocarina','bandolim','flauta','pizz 0-2-0-23','w..w..w.W..w..W.','b..h..b.b..h..h./w.ww.ww.w.ww.ww.','a','oco'],
 ramalude:['7.6 8.2 7.8|5.4 7.4 4.8|4.6 5.2 7.4 5.4|3.4 4.4 0.8','sitar','violino','cello','nylon 0-1-2-1-','W...w..wW...w..w','k..K..k.k.K.k.KK/W...w..wW...w..w','s','puxa'],
 lebrumbo:['0.2 0.2 4.4 0.2 0.2 5.4|0.2 0.2 7.4 6.4 5.4|7.2 7.2 8.4 7.4 4.4|5.2 4.2 2.4 0.8','trombone','trombone','cordas','abafa 00-000-0','k...k...k...k...','k.K.k.K.k.K.k.KK/....S.......S...','o','peito'],
 coruja:['7.4 7.4 9.4 6.4|4.4 4.4 6.4 1.4|7.4 9.4 8.4 6.4|5.4 4.4 0.8','fagote','clarinete','flauta','cravo 0-1-2-3-','l...l...l...O...','D..DS..DD..DS.l./l...l...l...l...','a','quarto'],
 carvalira:['7.8 9.8|8.6 7.2 5.8|4.6 5.2 7.8|6.4 4.4 0.8','cello','coro','trompa','harpa 0-2-1-3-','T.......t...t...','k...k...k...T.TT/c.......c.......','l','cresce'],
 // brejo e chuva: tudo escorrega
 afogado:['4.6 3.2 2.8|5.6 4.2 3.8|7.6 6.2 4.4 2.4|1.8 0.8','clarinete','oohs','cello','harpa 3-2-1-0-','t.......b.......','k.....B.k...B.../....O.......O...','l','afunda'],
 sapo:['0.4 2.2 3.2 4.8|3.4 2.2 0.2 4.8|5.6 4.2 3.8|2.4 1.4 0.8','fagote','coro','oohs','marimba 0---2---','t.......t.......','t...O...t...O.O./........m.......','p','reza'],
 lira:['7.2 6.2 5.2 4.2 7.8|5.2 4.2 2.2 1.2 4.8|3.2 4.2 5.2 6.2 7.4 9.4|8.4 6.4 4.8','nylon','violino','violino','harpa 01232101','o.O.o.O.o.O.o.O.','D..o..D.D..o..D./o.O.o.O.o.O.o.O./....a.......a...','t','corda'],
 vibora:['4.2 5.2 4.2 1.2 4.8|7.2 5.2 4.2 1.2 5.8|8.2 7.2 5.2 4.2 5.2 4.2 1.4|0.4 -.4 0.8','sitar','oboe','shaku','sitar 0-1-0-2-','j..j..j.j..j..j.','O..o..O.O..o.oO./j..j..j.j..j..j./k.......k.......','t','bote'],
 gotuba:['7.4 4.4 5.8|8.4 7.4 4.8|5.4 7.4 9.4 7.4|3.4 1.4 0.8','kalimba','ocarina','oohs','kalimba 0-3-2-1-','........O.......','b..O..b.b..O..O./m...............','l','isca'],
 marulho:['0.2 0.2 3.4 4.8|5.2 5.2 7.4 8.8|9.4 8.2 7.2 5.4 4.4|3.4 4.4 0.8','assobio','trombone','cordas','abafa 0-00-00-','b.b.....b.b.....','D.D..D..D.DD.D../....S.......S..S','g','aproxima'],
 baritono:['7.8 9.8|8.8 5.8|4.8 7.8|3.8 0.8','trombone','coro','cello','orgao 0---2---','t.......T.......','k.......k...k.K./T.......c.......','l','grave'],
 bocaral:['0.2 7.2 1.2 8.2 5.2 9.2 7.4|1.2 5.2 0.2 7.2 4.4 1.4|9.2 8.2 7.2 5.2 4.2 5.2 1.4|0.2 1.2 0.2 1.2 0.8','oohs','coro','shaku','pizz 0101-101','z.......z..z....','kKkKkKkKkKkKkKkK/c...c...c...c...','o','bocas'],
 // ossos e areia: seco, percutido, danca macabra
 costela:['0.2 1.2 0.2 3.2 4.4 3.4|0.2 1.2 0.2 5.2 4.8|7.4 5.4 4.4 3.4|1.2 3.2 1.4 0.8','marimba','violino','marimba','marimba 01210121','w.w.W.w.w.w.W.w.','D...S...D.D.S.../w.w.W.w.w.wwW.ww','t','dentes'],
 escorpiao:['5.6 4.2 1.8|5.4 5.2 4.2 7.8|8.4 7.4 5.4 4.4|1.2 3.2 1.4 0.8','sitar','oboe','violino','sitar 00100012','o..O..o.o..O.oO.','D..O..D.D.O.O.D./g...g...g...g.g.','t','vibra'],
 golem:['0.8 4.8|2.8 6.8|7.8 6.4 4.4|1.8 0.8','trombone','trompa','coro','dulcimer 0---3---','k.......k.......','k.......k.....KK/T...T...T...T.../........c.......','l','pesa'],
 devorador:['0.2 0.2 1.2 0.2 4.4 5.4|3.2 3.2 4.2 3.2 1.8|7.2 7.2 8.2 7.2 5.4 4.4|1.2 0.2 1.4 0.8','fagote','peso','cello','abafa 00-0000-','D..D..D.D..D..D.','D..DS..DD.D.S.DD/c.......c.......','o','come'],
 verme:['0.12 1.4|2.12 1.4|4.8 5.8|4.4 1.4 0.8','cello','trombone','cordas','fagote 0-0-1-0-','k...............','k.K...k.k.K...KK/T...............','p','treme'],
 aranha:['5.2 4.2 5.2 1.2 5.4 7.4|8.2 7.2 8.2 5.2 4.8|3.2 4.2 5.2 7.2 8.4 7.4|5.4 1.4 0.8','cravo','violino','pizz','cravo 02130213','l..l.l..l..l.l..','k..k.k..k..k.k../l..l.l..l..l.l../....c.......c...','s','teia'],
 lobo:['7.8 9.8|8.4 7.4 5.8|4.4 5.4 7.8|6.4 4.4 0.8','rabeca','coro','rabeca','nylon 0-2-3-2-','b...h...b...h...','k..KS..kk..KS.KK/n.n.n.n.n.n.n.n.','g','canone'],
 geada:['9.6 7.2 4.8|8.6 5.2 4.8|7.4 5.4 3.4 5.4|4.4 1.4 0.8','celesta','pan','cordas','caixinha 03213213','m...............','b.......h...h.../j...j...j...j...','l','congela'],
 medusa:['4.4 6.4 9.8|8.4 6.4 5.8|7.12 4.4|5.4 3.4 0.8','shaku','violino','harpa','harpa 01232123','........b.......','b.....B...b.h.../m.......j.......','l','flutua'],
 chapeu:['4.4 6.4 5.2 4.2 2.4|3.4 5.4 4.8|7.4 6.4 4.2 5.2 4.4|3.2 1.2 2.4 0.8','fagote','ocarina','clarinete','pizz 0-22-022','b.......O.......','D..O..D.D..O..o./w...w...w...w...','a','aviso'],
 olho:['4.6 5.2 7.8|8.6 7.2 4.8|5.4 4.4 1.4 4.4|1.4 3.4 0.8','oohs','oohs','celesta','cravo 0-0-1-1-','........z.......','k.....K.k..K..K./r...r...r...r...','p','encara'],
 // sagrado e carmesim
 unicornio:['6.6 8.2 9.8|8.4 6.4 4.8|5.4 4.4 6.4 8.4|6.4 4.4 0.8','trompa','trompa','cordas','harpa 01230123','b.b.b...b.b.b...','k.kkS...k.kkS.SS/T...T...T...T...','g','julga'],
 fada:['7.6 6.6 4.4|9.6 8.6 6.4|5.6 4.6 2.4|4.6 1.6 0.4','caixinha','flauta','celesta','caixinha 02130213','l.....l.....l...','b.....b.....h.../j.....j.....j...','s','conta'],
 morcego:['7.2 8.2 7.2 5.2 4.2 5.2 1.4|4.2 5.2 7.2 8.2 9.4 7.4|8.2 7.2 5.2 4.2 5.2 4.2 3.2 1.2|0.4 1.4 0.8','cravo','violino','violino','cravo 01230321','D...S...D...S...','D.D.S.D.D.DDS.DD/n.n.n.n.n.n.n.nn','g','rasante'],
 noiva:['7.6 6.2 5.8|9.6 8.2 7.8|5.4 4.4 2.4 4.4|3.4 1.4 0.8','violino','coro','cello','cravo 0-12-012','b.....h...h.....','k.....B...B...../c...............','l','valsa'],
 arauto:['0.2 0.2 0.4 4.8|5.2 5.2 5.4 7.8|8.4 7.4 5.4 4.4|1.4 1.4 0.8','trombone','trombone','trompa','abafa 0-000-00','p.......S.SSS...','k...S...k.k.S.SS/c.......c.......','g','fanfarra'],
 imitador:['4.4 7.4 5.4 4.4|1.4 4.4 5.4 7.4|8.4 7.4 5.4 4.4|1.4 1.4 0.8','nylon','peso','bandolim','abafa 0-0-1-0-','D...S...D...S...','D..DS..DD.D.S.S./n.n.n.n.n.n.n.n.','o','espelha'],
 // fogo: metal de forja
 fagulim:['7.4 5.2 4.2 7.8|6.2 5.2 4.2 2.2 4.8|3.2 4.2 5.2 6.2 7.4 9.4|6.4 4.4 0.8','bandolim','rabeca','violino','abafa 00100010','D.D.....D.D.....','D.O.S.O.D.O.S.O./j.j.j.j.j.j.j.j.','g','roda'],
 fagorro:['0.2 0.2 7.2 7.2 5.8|0.2 0.2 8.2 7.2 4.8|7.4 5.2 4.2 1.4 4.4|1.2 1.2 0.4 0.8','fagote','peso','trombone','abafa 0-0000-0','k..k..k.k..k..k./g.......g.......','k..kS..kk.k.S..k/g...g...g...g.../c.......c.......','o','bigorna'],
 fagnarok:['7.6 8.2 9.8|8.6 7.2 5.8|4.2 5.2 7.2 8.2 9.8|8.4 5.4 0.8','trompa','coro','peso','abafa 00000000','k.kkk.kkk.kkk.kk','k.kkS.kkk.kkS.SS/c...c...c...c...','g','caudas'],
 // guardioes: o maior tamanho antes dos chefes
 lumiaria:['7.6 9.2 7.8|8.4 7.4 5.8|4.6 5.2 7.4 9.4|8.4 5.4 0.8','flauta','oohs','celesta','harpa 03231323','j.......j...j...','b...j...b.b.j.../m.......m.......','l','procissao'],
 cogumestre:['7.4 5.4 9.8|8.4 7.4 4.8|5.4 4.2 5.2 7.8|3.4 1.4 0.8','clarinete','coro','fagote','pizz 0-1-2-1-','O...o...O...o...','k...O...k..kO..O/w..w..w.w..w..w.','a','rege'],
 invernal:['7.8 4.8|9.8 5.8|8.4 7.4 6.4 4.4|5.4 6.4 0.8','rabeca','violino','coro','dulcimer 0-2-3-2-','b...h...b..hh...','k..KS..Kk..KS.S./n...n...n...n...','s','dueto'],
 cronocoruja:['4.4 7.4 4.4 7.4|6.4 9.4 5.4 8.4|7.4 7.4 6.4 6.4|5.4 4.4 0.8','caixinha','cordas','clarinete','caixinha 0-3-0-3-','l...W...l...W...','D...S...D...S.../l.l.W.l.l.l.W.l.','p','relogio'],
 vitralha:['7.6 8.6 7.4|5.6 7.6 4.4|8.6 5.6 1.4|4.6 1.6 0.4','harpa','coro','celesta','harpa 012-120-','m.....j.....j...','k.....k.....S.../j.j.j.j.j.j.j.j.','s','tres'],
 sapabade:['0.8 7.8|5.8 4.8|3.4 4.4 5.8|1.8 0.8','orgao','coro','fagote','orgao 0---2---','t.......t.......','T.......T...T.../........c.......','l','badala'],
 tempestusa:['4.4 6.4 9.8|8.4 9.4 7.8|6.4 7.4 5.4 4.4|3.4 5.4 0.8','violino','cordas','trompa','tremolo 0---2---','T.TT....T.TT....','k.kkc...k.kkc.cc/T...T...T...T...','g','trovao'],
 quartzarca:['0.8 7.8|6.8 9.8|8.4 7.4 5.8|4.8 0.8','orgao','trompa','coro','sinos 0-------','k.......T.......','k...k...k...k.KK/T.......c.......','l','catedral'],
 semvoz:['0.6 1.2 5.8|4.6 3.2 1.8|7.6 5.2 4.8|3.4 1.4 0.8','shaku','trombone','cello','abafa 0--0--0-','k...............','k..k..k.k..k..k./....O.......O...','p','mudo'],
 pausa:['7.4 -.4 4.4 -.4|8.4 -.4 5.4 -.4|9.8 7.4 -.4|3.4 -.4 0.8','caixinha','violino','celesta','pizz 0---0---','l...............','k...l...k...l...','p','para'],
 // agua funda
 carpa:['7.4 5.4 4.2 2.2 4.4|3.4 5.4 7.8|8.2 7.2 5.4 4.4 2.4|3.4 1.4 0.8','ocarina','rabeca','flauta','nylon 0-2-1-2-','W..W..W.W..W..W.','D..O..D.D..O..O./W..W..W.W..W..W.','a','moinho'],
 lenho:['7.6 5.2 4.8|5.4 7.4 8.8|9.4 8.2 7.2 5.4 4.4|3.4 1.4 0.8','fagote','trombone','rabeca','abafa 0-------','W...............','D.D.S.D.D.D.S.DD/W...W...W...W...','s','tronco'],
 bagre:['0.8 5.8|4.6 3.2 1.8|7.4 5.4 4.4 3.4|1.4 3.4 0.8','fagote','trompa','cello','marimba 0-2-3-2-','O...o...O.o.o...','k...O...k.O.O.../t...............','a','maos'],
 espinhaco:['0.2 1.2 5.4 4.2 1.2 5.4|7.2 5.2 8.4 7.8|5.2 4.2 5.2 7.2 8.4 7.4|4.2 1.2 1.4 0.8','marimba','cravo','violino','marimba 0-1-0-1-','....W.......W...','D...S.w.D.D.S.w./w.w.W.w.w.w.W.w.','t','estala'],
 vidrada:['7.4 9.2 8.2 7.8|6.4 8.2 7.2 5.8|4.2 5.2 6.2 7.2 9.4 7.4|6.4 4.4 0.8','harpa','violino','pan','caixinha 01230123','b.h.....b.h.....','b.hbS...b.hbS.../j.j.j.j.j.j.j.j.','g','coracao'],
 tripa:['0.2 5.2 1.2 4.2 0.4 5.4|7.2 4.2 8.2 5.2 4.8|8.4 7.2 5.2 4.4 1.4|3.2 1.2 1.4 0.8','fagote','peso','oohs','fagote 01-10-1-','O.O..O..O.O..O..','k.O.S.O.k.OkS.O./O.O..O..O.O..O..','t','bocas'],
 vela:['7.8 5.8|9.8 8.8|7.4 5.4 4.8|3.4 1.4 0.8','orgao','coro','oohs','sinos 0-------','t.......t...t...','t...B...t...B.../....m...........','l','cortejo'],
 relicario:['7.6 6.6 4.4|9.6 8.6 7.4|5.6 4.6 2.4|4.6 1.6 0.4','cravo','oohs','violino','cravo 0-2-1-3-','l.....l.....l...','k.....B.....k.../g.....g.....g...','a','reza'],
 serafim:['9.6 8.2 6.8|7.6 6.2 4.8|8.4 9.4 6.4 8.4|4.4 1.4 0.8','flauta','coro','harpa','harpa 32103210','m.......j.......','k.......B.k.k.../c.......j...j...','l','queda'],
 gatuno:['7.2 5.2 4.4 2.2 3.2 4.4|5.2 4.2 2.4 0.8|7.2 8.2 9.4 7.2 5.2 4.4|3.2 2.2 1.4 0.8','pizz','clarinete','bandolim','pizz 0-2-1-2-','l..l..l.l..l..l.','D..OS..OD..OS.OO/l..l..l.l..l..l.','a','furto']};
/* forma: cada fase da luta abre uma secao nova. T tema, V volta, B virada, R refrao, Q quebra */
const FORMAK=['TRRVBTRR','QRRTVBRR','RRTRRBRR'];
const secK=['Tema','Ferido','Desespero'];
// cada compasso: [parte, qual compasso da parte, vez em que ela aparece]
const planoK=f=>{const o=[],v={};for(const c of FORMAK[f].replace(/\|/g,'')){const n=v[c]=(v[c]||0)+1;if(c=='R'){const m=(n-1)%2*2;o.push(['R',m,n],['R',m+1,n])}else o.push([c,0,n],[c,1,n])}return o};
function melK(k,f){const F=FRS,X=TEMAM[k],B=(typeof BST!='undefined'&&BST[X&&X[4]||k]||{mel:'0.4 2.4 3.4 0.4|4.4 3.4 0.8'}).mel.split('|').map(F.le),R=ARR[k][0].split('|').map(F.le),V=X?[F.le(X[2]),F.le(X[3])]:[F.sobe(B[0],2),F.volta(B[1])],muda=n=>{const o=n.map(q=>[...q]),i=o.findIndex((q,j)=>j&&q[0]!=null);if(i>0)o[i][0]=lim9(o[i][0]+1);return o};
 const abre=n=>{const o=n.map(q=>[...q]);let i=o.length-1;while(i>0&&o[i][0]==null)i--;if(o[i][0]!=null)o[i][0]=o[i][0]>=5?6:1;return o},rala=n=>{let t=0,o=[];for(const[g,d]of n){if(t%8==0||!o.length)o.push([g,d]);else o[o.length-1][1]+=d;t+=d}return o};
 return planoK(f).map(([c,i,n],j,L)=>{let m=c=='R'?R[i]:c=='B'?V[i]:c=='V'?i?abre(B[1]):muda(B[0]):c=='Q'?rala(V[i]):i?B[1]:B[0];if(f==1&&c=='T')m=F.orna(m);if(f==2&&c!='Q'&&c!='R')m=F.pedal(m);return F.esc(j==L.length-1?R[3]:m)})}
// contracanto: anda ao contrario da melodia, responde nas notas longas e pousa em nota do acorde. Devolve [passo, grau, duracao]
function contraK(bar,rt,ant){const N=bar.filter(q=>q[3]!=null),out=[],pos=g=>((g%7)+7)%7,ac=[0,2,4].map(z=>(rt+z)%7);let p=ant??ac[1]+7;for(const h of[0,8]){const n=[...N].reverse().find(q=>q[0]<=h)||N[0];if(!n){out.push([h,p,8]);continue}const pr=N.find(q=>q[0]>h),sobe=pr?Math.sign(pr[3]-n[3]):0;let b=null;for(let g=2;g<=13;g++){if(!ac.includes(pos(g)))continue;const iv=pos(g-n[3]),c=Math.abs(g-p)*1+(iv==2||iv==5?-1.6:iv==0?1.6:iv==4||iv==3?.6:5)+(sobe&&Math.sign(g-p)==sobe?.9:0)+(g==n[3]?2.5:0);if(b==null||c<b[0])b=[c,g]}const g=b[1],longa=n[2]>=8||n[0]+n[2]>=h+8&&n[0]<=h;if(longa){const d=g>7?-1:1;out.push([h,g,4],[h+4,g+d,2],[h+6,g+2*d>=0?g+2*d:g,2]);p=out[out.length-1][1]}else{out.push([h,g,8]);p=g}}return out}
// baixos: passo, qual nota do acorde (0 raiz, 1 terca, 2 quinta, 3 oitava, -1 caminho ate o proximo), duracao
const BXK={p:[[0,0,7],[8,0,7]],a:[[0,0,4],[4,1,4],[8,2,4],[12,-1,4]],g:[[0,0,3],[4,0,1],[6,0,2],[8,2,3],[12,0,1],[14,-1,2]],s:[[0,0,5],[6,2,5],[12,0,3]],t:[[0,0,3],[3,0,3],[6,2,2],[8,0,3],[11,2,3],[14,-1,2]],l:[[0,0,15]],o:[[0,0,2],[2,3,2],[4,0,2],[6,3,2],[8,2,2],[10,0,2],[12,0,2],[14,-1,2]]};
if(typeof module!='undefined')module.exports={ARR,FORMAK,planoK,melK,contraK,BXK};
// volume medido de cada arranjo [estrofe, refrao], para nenhum monstro gritar mais que o outro
const VOLK={"murmurador":[1.09,1.22],"rastejante":[1.19,0.94],"carpideira":[1.15,1.43],"enxame":[1.0,0.78],"oco":[1.58,0.87],"lebre":[1.58,1.78],"lume":[2.05,1.39],"brotim":[1.94,1.09],"ramalude":[1.94,0.84],"lebrumbo":[0.73,0.75],"coruja":[2.18,1.7],"carvalira":[1.54,1.03],"afogado":[1.37,1.22],"sapo":[1.58,1.8],"lira":[1.94,1.88],"vibora":[2.05,1.19],"gotuba":[2.0,1.19],"marulho":[0.97,1.65],"baritono":[1.58,0.94],"bocaral":[1.78,0.67],"costela":[1.88,1.88],"escorpiao":[2.0,1.88],"golem":[1.06,1.14],"devorador":[1.54,1.65],"verme":[1.26,0.94],"aranha":[1.94,0.77],"lobo":[1.09,0.93],"geada":[2.11,1.73],"medusa":[1.41,1.35],"chapeu":[1.33,1.94],"olho":[1.88,1.06],"unicornio":[0.87,0.81],"fada":[1.94,1.33],"morcego":[1.73,1.54],"noiva":[1.45,1.5],"arauto":[2.05,1.11],"imitador":[1.68,1.68],"fagulim":[1.58,2],"fagorro":[0.69,0.74],"fagnarok":[0.67,0.66],"lumiaria":[2.05,1.3],"cogumestre":[2.0,1.06],"invernal":[1.06,1.06],"cronocoruja":[1.83,1.88],"vitralha":[1.78,1.19],"sapabade":[1.68,2],"tempestusa":[1.5,0.77],"quartzarca":[1.33,0.92],"semvoz":[1.19,0.81],"pausa":[2.18,1.19],"carpa":[1.88,1.83],"lenho":[2.0,1.65],"bagre":[1.88,1.19],"espinhaco":[1.88,1.88],"vidrada":[1.03,0.99],"tripa":[1.83,0.99],"vela":[1.58,1.78],"relicario":[2.0,1.19],"serafim":[1.94,0.96],"gatuno":[1.88,1.91]};
