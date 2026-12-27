'use strict';
/* ================= CRIATURAS: especies novas, evolucao, gosto musical, ficha e equipe. Sem tela e sem rede ================= */
if(typeof require!='undefined'&&typeof BAL=='undefined'){Object.assign(globalThis,require('./balance.js'))}
/* afinidades: quem vence quem. Puro nao vence nem perde */
Object.assign(EL,{n:['Puro','#d8d0e0'],F:['Brasa','#ff8a3d'],G:['Maré','#6fc8ee'],R:['Trovão','#ffe45c'],S:['Sombra','#a86be0'],L:['Luz','#fff0c0'],N:['Folha','#8fd06a']});
const FORTE={F:'N',N:'GR',G:'F',R:'G',S:'L',L:'S',n:''};
const fracoDe=e=>Object.keys(FORTE).filter(k=>FORTE[k].includes(e)).join(''),resisteA=e=>e=='n'?'':e+[...FORTE[e]].filter(k=>!FORTE[k].includes(e)).join('');
Object.assign(BAL,{time:4,cria:{hp:58,hpL:10.5,base:8,pot:1.75,def:1.15,vel:.62,res:.9,en:40,enL:.8,treino:.35,mesma:1.15,nota:72,guarda:62,golpe:1.9,chefe:3},
 xpC:l=>Math.floor(22*Math.pow(l,1.75)),ganhoC:l=>12+l*8,banco:.5,acima:6,
 // barra de Harmonia: quanto enche por acao e por golpe recebido
 harm:{age:20,apanha:12,bardo:1.35,P:34,cura:.1},
 // doma: ganho de confianca por raridade, por nota e por gosto; paciencia inicial
 doma:{teto:60,raro:[50,30,19,12],nota:[-.35,0,.55,1,1.25,1.5],ama:1.4,ok:.85,odeia:-.6,pac:[4,4,3,3],nivel:.12,petisco:14,calma:18},
 // furtividade: alcance da visao, ganho por visao e ruido, queda por segundo
 furt:{ver:112,noite:40,agacha:.5,mato:.45,costas:.35,olho:1.5,ruido:.55,anda:.18,cai:.38}});
/* ---------- especies novas ---------- */
const NOVAS={
 // companheiras de partida
 fagulim:{n:'Fagulim',r:0,b:[],h:20,m:[.95,1.05,.85,1.2,.9],el:'F',bh:'presa',v:'osso',bpm:84,mo:'mixo',mel:'0.4 2.4 4.4 2.4|4.4 2.4 0.8',d:'Raposa de brasa. O rabo estala no ritmo do que ela sente.'},
 fagorro:{n:'Fagorro',r:1,b:[],h:32,m:[1.05,1.2,1,1.3,1],el:'F',bh:'cacador',v:'osso',bpm:88,mo:'mixo',mel:'0.4 2.4 4.4 5.4|4.4 2.4 0.8',d:'Corre deixando pegadas que continuam acesas.'},
 fagnarok:{n:'Fagnarok',r:2,b:[],h:50,m:[1.25,1.45,1.15,1.35,1.1],el:'F',bh:'cacador',v:'grave',bpm:92,mo:'mixo',mel:'0.4 4.4 7.4 4.4|5.4 4.4 0.8',d:'Nove caudas, nove fogueiras. Dizem que uma delas é a primeira que existiu.'},
 brotim:{n:'Brotim',r:0,b:[],h:20,m:[1.1,.9,1.1,.85,1.1],el:'N',bh:'calma',v:'corda',bpm:70,mo:'maior',mel:'0.4 4.4 2.4 4.4|3.4 1.4 0.8',d:'Cervinho de casca. Nasce uma folha nova a cada música que aprende.'},
 ramalude:{n:'Ramalaúde',r:1,b:[],h:34,m:[1.25,1.05,1.2,.95,1.2],el:'N',bh:'calma',v:'corda',bpm:72,mo:'maior',mel:'0.4 4.4 5.4 4.4|3.4 1.4 0.8',d:'Os galhos têm cordas. O vento toca sozinho quando ele para.'},
 carvalira:{n:'Carvalira',r:2,b:[],h:56,m:[1.5,1.25,1.45,.95,1.35],el:'N',bh:'calma',v:'corda',bpm:68,mo:'maior',mel:'0.4 4.4 7.8|5.4 4.4 0.8',d:'Uma floresta inteira cabe na sombra dele, e ela canta.'},
 gotuba:{n:'Gotuba',r:0,b:[],h:20,m:[1.05,.95,1,1,1],el:'G',bh:'calma',v:'sopro',bpm:66,mo:'dorico',mel:'0.4 3.4 4.8|3.4 1.4 0.8',d:'Filhote redondo. Sopra bolhas graves que estouram em nota.'},
 marulho:{n:'Marulho',r:1,b:[],h:32,m:[1.2,1.1,1.15,1.1,1.1],el:'G',bh:'cacador',v:'sopro',bpm:70,mo:'dorico',mel:'0.4 3.4 4.4 5.4|4.4 1.4 0.8',d:'Nada no ar quando chove. Ri quando alguém escorrega.'},
 baritono:{n:'Tubarítono',r:2,b:[],h:50,m:[1.45,1.35,1.3,1.1,1.15],el:'G',bh:'cacador',v:'grave',bpm:74,mo:'dorico',mel:'0.8 4.4 5.4|7.4 4.4 0.8',d:'A voz dele move a maré. Ele prefere usá-la para ninar.'},
 // evolucoes
 lebrumbo:{n:'Lebrumbo',r:1,b:[],h:38,m:[1.1,1.15,1,1.5,1],el:'n',bh:'terr',v:'grave',bpm:84,mo:'maior',mel:'0.4 0.4 4.4 0.4|4.4 0.4 0.8',d:'Bate no próprio peito. A mata inteira acerta o passo.'},
 lumiaria:{n:'Lumiária',r:1,b:[],h:42,m:[1.05,1.1,1,1.25,1.4],el:'L',bh:'noite',v:'sino',bpm:68,mo:'maior',mel:'2.4 4.4 5.4 7.4|4.4 2.4 0.8',d:'Rainha das ninhadas. As asas são vitrais acesos por dentro.'},
 cogumestre:{n:'Cogumestre',r:1,b:[],h:46,m:[1.4,1.05,1.35,.6,1.3],el:'N',bh:'calma',v:'sopro',bpm:60,mo:'mixo',mel:'0.4 2.4 4.8|3.4 2.4 0.8',d:'Rege um coral de cogumelos. Não aceita solista.'},
 invernal:{n:'Invernal',r:1,b:[],h:44,m:[1.15,1.3,1,1.45,1.1],el:'G',bh:'bando',v:'voz',bpm:76,mo:'menor',mel:'0.4 4.4 7.8|5.4 4.4 0.8',d:'Quando ele uiva, a neve cai de volta para o céu.'},
 cronocoruja:{n:'Cronocoruja',r:1,b:[],h:44,m:[1.15,1.15,1.1,1.6,1.4],el:'n',bh:'noite',v:'sino',bpm:80,mo:'maior',mel:'0.4 4.4 0.4 7.4|4.4 0.4 0.8',d:'Guarda no peito a última hora do mundo antigo.'},
 vitralha:{n:'Vitralha',r:1,b:[],h:44,m:[1.05,1.3,.9,1.45,1.05],el:'N',bh:'terr',v:'vidro',bpm:76,mo:'frigio',mel:'0.4 1.4 4.4 5.4|4.4 1.4 0.8',d:'Três cabeças que nunca concordam, a não ser na música.'},
 sapabade:{n:'Sapabade',r:1,b:[],h:48,m:[1.45,1.2,1.3,.8,1.7],el:'N',bh:'calma',v:'grave',bpm:54,mo:'dorico',mel:'0.8 4.8|3.4 2.4 0.8',d:'Quebrou o voto uma única vez. A chuva dura até hoje.'},
 tempestusa:{n:'Tempestusa',r:2,b:[],h:58,m:[1.2,1.5,.95,1.15,1.3],el:'R',bh:'calma',v:'vidro',bpm:64,mo:'dorico',mel:'0.4 2.4 4.4 6.4|7.8 4.8',d:'Uma tempestade que aprendeu a flutuar devagar.'},
 quartzarca:{n:'Quartzarca',r:2,b:[],h:60,m:[1.8,1.25,2,.5,1.6],el:'n',bh:'calma',v:'osso',bpm:52,mo:'maior',mel:'0.8 4.8|7.4 4.4 0.8',d:'Uma catedral que se levantou para ver quem estava cantando.'}};
for(const k in NOVAS)BST[k]=NOVAS[k];
for(const k in BST){BST[k].wk=fracoDe(BST[k].el);BST[k].rs=resisteA(BST[k].el)}
/* quem evolui: destino, nivel e condicao extra */
const EVO={fagulim:['fagorro',12],fagorro:['fagnarok',26],brotim:['ramalude',12],ramalude:['carvalira',26],gotuba:['marulho',12],marulho:['baritono',26],
 lebre:['lebrumbo',14],lume:['lumiaria',15,'noite'],chapeu:['cogumestre',16,'b6'],lobo:['invernal',18,'b4'],coruja:['cronocoruja',18,'dom'],vibora:['vitralha',16,'b7'],sapo:['sapabade',20,'chuva'],medusa:['tempestusa',22,'chuva'],golem:['quartzarca',24,'am']};
const EVC={noite:'à noite',chuva:'debaixo de chuva',dom:'com domínio 6 no instrumento',am:'com amizade 60',b6:'na Floresta Bioluminescente',b4:'na Serra Branca',b7:'no Deserto de Cristal'};
const PREV=Object.fromEntries(Object.entries(EVO).map(([k,v])=>[v[0],k]));
/* ---------- habilidades novas ---------- */
const HABN={
 cabecada:['Cabeçada','atk',21,5,0,'um','n',1,[],'Simples, sincera e dolorida.'],
 rugido:['Rugido','ctrl',0,7,3,'um','n',1,[['cond','marca',.9,1],['buffself','forca',2]],'Expõe o alvo e enche o peito.'],
 cochilo:['Cochilo','cura',0,9,3,'eu','n',1,[['healself',.28]],'Dorme um instante e acorda melhor.'],
 fagulha:['Fagulha','atk',21,5,0,'um','F',1,[],'Uma brasa bem mirada.'],
 erupcao:['Erupção','atk',35,14,2,'um','F',2,[['cond','queima',.45,1]],'O chão responde em fogo.'],
 respingo:['Respingo','atk',21,5,0,'um','G',1,[],'Água com intenção.'],
 maremoto:['Maremoto','atk',25,14,2,'todos','G',2,[['cond','lento',.45,1]],'Uma onda para cada inimigo.'],
 ramada:['Ramada','atk',21,5,0,'um','N',1,[],'Um galho no tempo certo.'],
 raizama:['Raizama','atk',29,13,2,'um','N',2,[['cond','veneno',.6,1]],'Raízes que apertam e envenenam.'],
 estalo:['Estalo','atk',21,5,0,'um','R',1,[],'Faísca seca.'],
 trovoada:['Trovoada','atk',35,14,2,'um','R',2,[['cond','atordoa',.22,1]],'O céu bate o prato.'],
 vulto:['Vulto','atk',21,5,0,'um','S',1,[],'Ataca de onde você não olhou.'],
 eclipse:['Eclipse','atk',33,14,2,'um','S',2,[['cond','maldito',.5,1]],'Apaga um pedaço do alvo.'],
 cintilar:['Cintilar','atk',21,5,0,'um','L',1,[],'Luz que arranha.'],
 aurora:['Aurora','atk',26,13,2,'um','L',2,[['healself',.09]],'Fere e devolve um pouco de dia.']};
for(const k in HABN){const[n,sch,P,en,cd,tg,el,dif,fx,d]=HABN[k];SK[k]={id:k,n,sch,P,en,cd,tg,el,dif,fx,d,rar:0,hab:1}}
SK.basica.n='Golpe';SK.basica.d='Ataque simples. Nunca gasta energia.';
const ASSIN={fagorro:'erupcao',fagnarok:'erupcao',fagulim:'fagulha',brotim:'ramada',ramalude:'raizama',carvalira:'raizama',gotuba:'respingo',marulho:'maremoto',baritono:'maremoto',lebrumbo:'lebre',lumiaria:'lume',cogumestre:'chapeu',invernal:'lobo',cronocoruja:'coruja',vitralha:'vibora',sapabade:'sapo',tempestusa:'medusa',quartzarca:'golem'};
const ESC={n:['cabecada','rugido'],F:['fagulha','erupcao'],G:['respingo','maremoto'],N:['ramada','raizama'],R:['estalo','trovoada'],S:['vulto','eclipse'],L:['cintilar','aurora']};
const assina=k=>ASSIN[k]||(SK[k]?k:'cabecada');
// o que a especie sabe por conta propria em cada nivel
const APR=k=>{const e=ESC[BST[k].el],o=[[1,e[0]],[5,assina(k)],[9,BST[k].el=='n'?'cochilo':'cabecada'],[13,e[1]],[18,'rugido'],[24,'cochilo']];const s={};return o.filter(q=>!s[q[1]]&&(s[q[1]]=1))};
const sabe=c=>APR(c.k).filter(q=>c.l>=q[0]).map(q=>q[1]);
const vagas=l=>l>=8?4:l>=4?3:2;
/* ---------- personalidade ---------- */
const JEITO={brin:['Brincalhona',{vel:.08,res:-.05}],timi:['Tímida',{def:.08,pot:-.05}],vale:['Valente',{pot:.08,def:-.05}],sono:['Sonolenta',{hp:.08,vel:-.06}],curi:['Curiosa',{res:.08,hp:-.04}],teim:['Teimosa',{def:.05,hp:.04,vel:-.05}]};
/* ---------- gosto musical: quem observa o jeito da criatura consegue deduzir ---------- */
const ESTILO={calma:['Acalanto','Lenta e macia','#8fc8ff'],alegre:['Ciranda','Alegre e saltada','#ffd27a'],misterio:['Vésperas','Grave e misteriosa','#b99af5'],heroi:['Marcha','Firme e heroica','#ff8a6a']};
const GOSTO={presa:['calma','heroi'],calma:['alegre','misterio'],noite:['misterio','alegre'],chuva:['misterio','heroi'],terr:['heroi','alegre'],bando:['alegre','calma'],cacador:['heroi','calma']};
const PISTA={presa:'Orelhas em pé. Qualquer barulho forte a faz correr.',calma:'Balança o corpo devagar, como quem espera uma festa.',noite:'Só se mexe nas sombras e parece escutar algo distante.',chuva:'Parada, olhando para a água. Não gosta de pressa.',terr:'Anda em volta do que é dela, de peito estufado.',bando:'Procura companhia o tempo todo e responde a tudo.',cacador:'Encara. Respeita quem não desvia o olhar.'};
const gosto=k=>{const[a,o]=GOSTO[BST[k].bh];return{ama:a,odeia:o}};
// quanto a confianca muda numa execucao
function confia(k,l,estilo,q,o={}){const B=BAL.doma,g=gradeOf(q),G=gosto(k),r=Math.min(3,BST[k].r),dif=Math.max(0,l-(o.lvl||1)-2),f=estilo==G.ama?B.ama:estilo==G.odeia?B.odeia:B.ok,n=B.nota[g];let v=B.raro[r]*(f<0?f*(g>=3?1:1.3):n<0?n:n*f);if(v>0){v*=Math.max(.15,1-dif*B.nivel)*(1+(o.bonus||0));if(o.quieta)v*=1.15}return Math.round(v)}
/* ---------- criatura guardada no personagem ---------- */
const rid=()=>Math.random().toString(36).slice(2,10);
function novaCria(k,l,o={}){const J=Object.keys(JEITO),c={id:rid(),k,n:o.n||'',l,x:0,f:1,t:o.t||J[Math.floor(Math.random()*J.length)],am:o.am||10,s:[],de:o.de||''};const S=sabe(c).slice(-vagas(l));c.s=[0,1,2,3].map(i=>S[i]?{s:S[i],el:null,r:null}:null);return c}
const nomeC=c=>c.n||BST[c.k].n;
// ficha de luta da criatura, com a influencia do musico: classe, arvore, atributos e equipamento
function criaUnit(c,d,id){const B=BAL.cria,S=BST[c.k],H=heroUnit(d,id,''),J=(JEITO[c.t]||JEITO.brin)[1],m=S.m,L=c.l,pt=d.attr||{},T=k=>(pt[k]||0)*B.treino,j=k=>1+(J[k]||0),am=1+Math.min(100,c.am||0)*.0006;
 const a={pot:(B.base+(L-1)*B.pot)*m[1]*j('pot')*am+T('pot'),def:(B.base+(L-1)*B.def)*m[2]*j('def')+T('def'),vel:(9+(L-1)*B.vel)*m[3]*j('vel')+T('vel'),pre:B.base+L*.4+T('pre'),rit:B.base+L*.4+T('rit'),res:(B.base+(L-1)*B.res)*m[4]*j('res')+T('res'),vida:0,en:0};
 const g=H.g;a.def+=(H.a.def-8)*.12;const max=Math.round((B.hp+(L-1)*B.hpL)*m[0]*j('hp')*(1+(H.ps.hpp||0))+T('vida')*3),en=Math.round(B.en+L*B.enL+T('en')+(H.ps.enm||0));
 for(const[q,v]of[['pot','pot'],['def','def'],['vel','vel'],['rit','rit'],['res','res']])a[q]+=(H.ps[v]||0)*.6;
 return{id,cid:c.id,side:'h',name:nomeC(c),k:c.k,lvl:L,cls:d.cls,a,ps:H.ps,max,hp:Math.max(0,Math.min(max,Math.round(max*(c.f??1)))),enM:en,en,sh:0,el:S.el,wk:S.wk,rs:S.rs,cond:{},im:{},cd:{},hn:0,g:{dmg:g.dmg*.6,crit:g.crit*.6,critd:g.critd*.6,elem:g.elem*.6,leech:g.leech*.5,heal:g.heal*.6,rc:g.rc},rep:(c.s||[]).slice(0,vagas(L)).map(r=>r&&SK[r.s]?{...r}:null),dom:H.dom,dmgD:0,healD:0,hits:0,lastU:0,aeU:0,rx:0,usou:0}}
// equipe inteira vira uma vaga de luta: a primeira que esta de pe comeca
function timeUnit(L,d,id,dono){const T=L.slice(0,BAL.time).map(c=>criaUnit(c,d,id)),i=T.findIndex(u=>u.hp>0);if(i<0)return null;const u={...T[i],dono,inst:d.inst,look:d.look,time:T,at:i,hm:0};u.usou=1;return u}
// criatura que chega pela rede: so especie, nivel e escolhas validas
function criaSegura(c,lv){if(!c||typeof c!='object'||!BST[c.k])return null;const l=Math.max(1,Math.min(BAL.maxLvl,lv+BAL.acima,Math.floor(+c.l)||1)),E={fagorro:12,ramalude:12,marulho:12};if(PREV[c.k]&&l<EVO[PREV[c.k]][1])return null;return{id:String(c.id||'').slice(0,12),k:c.k,n:String(c.n||'').slice(0,14),l,f:Math.max(0,Math.min(1,+c.f||0)),t:JEITO[c.t]?c.t:'brin',am:Math.max(0,Math.min(100,+c.am||0)),s:(Array.isArray(c.s)?c.s:[]).slice(0,4).map(r=>r&&SK[r.s]&&!/^basica$/.test(r.s)?{s:r.s,el:EL[r.el]?r.el:null,r:typeof r.r=='string'?r.r.slice(0,12):null}:null)}}
/* experiencia e evolucao */
function criaXp(c,n,lvl){const o=c.l,ap=[],ev0=sabe(c);if(c.l>=Math.min(BAL.maxLvl,lvl+BAL.acima)){c.x=Math.min(c.x+Math.round(n),BAL.xpC(c.l)-1);return{sub:0,ap}}c.x+=Math.round(n);while(c.l<Math.min(BAL.maxLvl,lvl+BAL.acima)&&c.x>=BAL.xpC(c.l)){c.x-=BAL.xpC(c.l);c.l++}for(const s of sabe(c))if(!ev0.includes(s)){ap.push(s);const i=c.s.findIndex((r,j)=>!r&&j<vagas(c.l));if(i>=0)c.s[i]={s,el:null,r:null}}return{sub:c.l-o,ap}}
// amb: {noite, chuva, bio, dom}
function podeEvoluir(c,amb={}){const e=EVO[c.k];if(!e||c.l<e[1])return null;const x=e[2],ok=!x||x=='noite'&&amb.noite||x=='chuva'&&amb.chuva||x=='dom'&&amb.dom>=6||x=='am'&&c.am>=60||x[0]=='b'&&+x[1]===amb.bio;return ok?e[0]:null}
function evolui(c,k){const velho=assina(c.k);c.k=k;const s=assina(k);const i=c.s.findIndex(r=>r&&r.s==velho);if(i>=0)c.s[i].s=s;else if(!c.s.some(r=>r&&r.s==s)){const j=c.s.findIndex((r,q)=>!r&&q<vagas(c.l));if(j>=0)c.s[j]={s,el:null,r:null}}const u={};c.s=c.s.map(r=>r&&!u[r.s]&&(u[r.s]=1)?r:null);return c}
// equipes dos quatro degraus da Arena de Refrao
const ARENA=[[['brotim',4],['lume',4]],[['lebrumbo',10],['fagorro',10]],[['sapo',13],['ramalude',13],['marulho',14]],[['invernal',19],['cogumestre',19],['cronocoruja',20],['fagnarok',20]]],ARENAHP=[.95,.95,.85,.68];
if(typeof module!='undefined')module.exports={ARENA,ARENAHP,FORTE,NOVAS,EVO,EVC,PREV,HABN,APR,sabe,vagas,JEITO,ESTILO,GOSTO,PISTA,gosto,confia,novaCria,nomeC,criaUnit,timeUnit,criaSegura,criaXp,podeEvoluir,evolui,assina,ESC,resisteA,fracoDe};
