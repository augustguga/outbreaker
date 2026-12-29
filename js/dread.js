'use strict';
/* ================= DIRGEPIPE, a parte que nao tem tela, som nem rede: planta, relogio do monstro, regras de quem e pego, puzzles e a forma da luta =================
   Tudo aqui e testavel com: node testes/dread.js */
const DP={slot:[998,0],W:58,H:60,ini:[28,54],velas:n=>n>1?6:4,
 // segundos de cada momento, por pressao (0 a 3)
 ronda:[24,20,17,14],puxa:2.4,grito:[4.4,4,3.5,3.1],quieto:2.8,passo:215,para:1.5,
 aperta:110,
 // salas: x, y, largura, altura
 S:{ante:[23,50,11,7],galeria:[8,45,41,3],trilho:[8,42,41,2],oeste:[14,17,3,25],leste:[42,17,3,25],meio:[17,32,25,3],part:[3,29,10,10],tubos:[46,29,10,10],cripta:[21,35,17,6],fole:[22,22,15,9],norte:[17,17,25,3],altarO:[3,13,10,10],altarL:[46,13,10,10],salao:[19,3,21,12]},
 // para onde se volta ao perder: a ultima parte resolvida
 VOLTA:{licao:[28,47],tubos:[29,33],alav:[29,24],final:[29,13]},
 G:{licao:[[10,44],[46,44]],tubos:[[28,31],[29,31],[30,31]],fole:[[28,26],[29,26],[30,26]],alas:[[14,27],[15,27],[16,27],[42,27],[43,27],[44,27],[28,21],[29,21],[30,21]],final:[[28,16],[29,16],[30,16]]},
 TUB:[[47,31],[49,31],[52,31],[54,31]],PART:[7,29],FOLE:[24,29],ALAV:[29,23],ALT:[[6,16],[52,16]],IDOLO:[29,5],SAI2:[21,13]};
/* objetos: 130 porta em Refrao, 131 tubo, 132 partitura na parede, 133 fole, 134 alavanca, 135 grade, 136 porta da cela, 137 orgao final, 138 confessionario (esconde), 139 altar de resposta, 140 tubos de enfeite */
function plantaD(){const{W,H,S}=DP,t=new Uint8Array(W*H).fill(99),set=(x,y,v)=>{t[y*W+x]=v},sala=([a,b,w,h])=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(a+i,b+j,0)};
 for(const k in S)sala(S[k]);
 const liga=(x,y,w,h)=>sala([x,y,w,h]);liga(27,48,3,2);liga(13,33,1,3);liga(45,33,1,3);liga(28,31,3,1);liga(28,21,3,1);liga(28,20,3,1);liga(13,17,1,3);liga(45,17,1,3);liga(28,15,3,2);
 // galeria: grade separa quem olha de quem corre
 for(let x=8;x<49;x++)set(x,44,135);
 // sala do fole cortada ao meio
 for(let x=22;x<37;x++)set(x,26,x>27&&x<31?135:140);
 for(const k in DP.G)for(const[x,y]of DP.G[k])set(x,y,135);
 // dois nichos onde da para sumir
 for(const x of[21,25,33,37])for(const y of[39,40])set(x,y,99);for(let x=26;x<33;x++)for(const y of[39,40])set(x,y,99);for(const x of[23,35])set(x,40,138);
 DP.TUB.forEach(([x,y])=>set(x,y,131));set(...DP.PART,132);set(...DP.FOLE,133);set(...DP.ALAV,134);DP.ALT.forEach(([x,y])=>set(x,y,139));set(...DP.IDOLO,137);set(28,56,31);
 // luz pouca
 for(const[x,y]of[[24,51],[32,51],[12,46],[44,46],[4,30],[11,37],[47,37],[55,37],[20,33],[38,33],[23,24],[35,24],[23,36],[4,14],[11,21],[47,21],[55,14],[21,5],[37,5],[21,12],[37,12]])if(!t[y*W+x])set(x,y,23);
 // onde se esconder: sempre a poucos passos
 for(const[x,y,o]of[[9,46,138],[19,46,66],[36,46,138],[47,46,66],[14,40,66],[44,40,66],[16,30,138],[42,30,138],[3,38,66],[12,29,138],[46,38,138],[55,33,66],[18,34,66],[25,32,138],[34,34,66],[40,32,138],[20,35,0],[21,36,66],[37,36,138],[22,30,66],[36,28,138],[36,22,66],[22,22,138],[14,24,66],[44,24,66],[18,19,138],[25,17,66],[29,42,66],[34,19,138],[40,17,66],[3,21,138],[12,13,66],[46,13,138],[55,21,66]])if(o&&!t[y*W+x])set(x,y,o);
 for(const[x,y]of[[23,3],[25,3],[33,3],[35,3],[3,33],[55,29],[33,50]])if(!t[y*W+x])set(x,y,140);for(const[x,y]of[[20,9],[38,9]])set(x,y,140);
 return{t,W,H,start:DP.ini,boss:DP.IDOLO,spawns:[],salas:[],lig:[],rondas:[],cordas:[],tat:1,seed:2,dread:1}}
const salaD=(x,y)=>{for(const k in DP.S){const[a,b,w,h]=DP.S[k];if(x>=a&&x<a+w&&y>=b&&y<b+h)return k}return''};
/* ---------- estado da visita: todo mundo aplica os mesmos eventos na mesma ordem e chega no mesmo lugar ---------- */
const novoD=(seed,n=1)=>({n:0,seed:seed>>>0,erros:0,seq:0,licao:0,part:0,tubos:0,alav:0,perg:0,resp:0,final:0,venc:0,velas:DP.velas(n),cap:0,t:0,lut:'',bat:0,rui:0,fora:0});
const h32=(a,b)=>{let h=(a^b*0x9E3779B1)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b)>>>0;return(h^h>>>16)>>>0};
/* os trechos da cancao do monstro. Cada sala ensina um: v e quao lento comeca, b quantos compassos se ensaia */
const TRECHO={verso:{n:'Verso',v:.7,b:4},pre:{n:'Subida',v:.7,b:4},ref:{n:'Refrão',v:.7,b:4},solo:{n:'Solo',v:.65,b:4}},ACR=['Am','F','Dm','Em'];
// os quatro acordes do verso, na ordem da cancao. Cada tubo treina a troca: o acorde de antes e o novo
const trocaD=q=>q?[ACR[q-1],ACR[q],ACR[q-1],ACR[q]]:[ACR[0],ACR[0]];
const sabeD=s=>[s.part&&'verso',s.alav&&'pre',s.final&&'ref'].filter(Boolean);
const voltaD=s=>DP.VOLTA[s.final?'final':s.alav?'alav':s.tubos?'tubos':'licao'];
// quatro alturas, sem repetir a mesma duas vezes seguidas
function ordemD(s){const o=[];for(let i=0;o.length<4;i++){const v=h32(s.seed+s.erros*97,i+5)%4;if(o[o.length-1]!=v)o.push(v)}return o}
function aplicaD(s,e){s=JSON.parse(JSON.stringify(s));s.n++;const k=e.k;
 if(k=='licao')s.licao=1;
 if(k=='part'&&s.licao)s.part=1;
 if(k=='tubo'&&s.licao&&s.part&&!s.tubos){if(ordemD(s)[s.seq]==e.i){s.seq++;if(s.seq>3){s.tubos=1}}else{s.seq=0;s.erros++;s.err=s.n}}
 if(k=='alav'&&s.tubos)s.alav=1;
 if(k=='perg'&&s.alav)s.perg=1;
 if(k=='calou'&&!s.resp)s.perg=0;
 if(k=='caiu'&&!s.venc){s.velas--;s.cap++;if(s.velas<=0)s.fora=1}
 if(k=='resp'&&s.perg){s.resp=1;s.final=1}
 // ser pego nao custa nada: quem decide e a luta
 if(k=='pego'&&!s.lut&&!s.venc)s.lut=e.id;
 if(k=='bati'&&s.lut==e.id){s.lut='';s.bat++}
 if(k=='perd'&&s.lut==e.id){s.lut='';s.velas--;s.cap++;if(s.velas<=0)s.fora=1}
 if(k=='saiu'&&s.lut==e.id)s.lut='';
 if(k=='ruido')s.rui++;
 if(k=='venc'){s.venc=1;s.lut=''}
 return s}
// quais grades estao fechadas agora. fole: alguem segura a passagem
const gradesD=(s,fole)=>({licao:!s.licao,tubos:!s.tubos,fole:!(s.alav||fole),alas:!s.alav,final:!s.final});
const pressaoD=(t,cap)=>Math.min(3,Math.floor(t/DP.aperta)+(cap>1?1:0));
/* quem esta mais adiantado manda; empate, o de menor nome */
const melhorD=(a,ia,b,ib)=>!a||b.n>a.n||b.n==a.n&&ib<ia;
/* ---------- o caminho: busca em largura no chao, depois anda a passo constante com uma parada no meio ---------- */
function rotaD(livre,a,b){const W=DP.W,v=new Int32Array(W*DP.H).fill(-1),q=[a[1]*W+a[0]],fim=b[1]*W+b[0];v[q[0]]=q[0];for(let i=0;i<q.length;i++){const c=q[i];if(c==fim)break;const x=c%W,y=c/W|0;for(const[p,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+r)*W+x+p;if(v[n]<0&&livre(x+p,y+r)){v[n]=c;q.push(n)}}}if(v[fim]<0)return null;const o=[];for(let c=fim;;c=v[c]){o.push([c%W,c/W|0]);if(v[c]==c)break}return o.reverse()}
// tira os pontos do meio das retas
const enxuta=L=>L.filter((p,i)=>!i||i==L.length-1||(L[i-1][0]-p[0]!=p[0]-L[i+1][0]||L[i-1][1]-p[1]!=p[1]-L[i+1][1]));
const TOCAS=[[15,42],[43,42],[15,18],[43,18],[9,43],[47,43]];
/* alvo: ladrilho de quem ele ouviu. Sai da toca mais longe, passa por ali, para, fareja e some pela outra */
function corridaD(livre,alvo,r=0){const T=TOCAS.map(t=>({t,p:rotaD(livre,t,alvo)})).filter(q=>q.p&&q.p.length>6).sort((a,b)=>b.p.length-a.p.length);if(!T.length)return null;const A=T[r%Math.min(2,T.length)],B=T.find(q=>q!=A)||A,ida=enxuta(A.p),volta=enxuta([...B.p].reverse()),P=[...ida,...volta.slice(1)],px=P.map(([x,y])=>[x*16+8,y*16+8]);let L=0,m=0;px.forEach((p,i)=>{if(i)L+=Math.hypot(p[0]-px[i-1][0],p[1]-px[i-1][1]);if(i==ida.length-1)m=L});const v=Math.max(DP.passo,L/9);return{p:px,L:Math.round(L),m:Math.round(m),v:Math.round(v),d:+(L/v+DP.para).toFixed(2)}}
function posD(c,t){const tm=c.m/c.v,s=t<tm?t*c.v:t<tm+DP.para?c.m:(t-DP.para)*c.v,par=t>=tm&&t<tm+DP.para;let k=clamp0(s,0,c.L);for(let i=1;i<c.p.length;i++){const[a,b]=c.p[i-1],[x,y]=c.p[i],l=Math.hypot(x-a,y-b);if(k<=l||i==c.p.length-1){const u=l?Math.min(1,k/l):1;return{x:a+(x-a)*u,y:b+(y-b)*u,vx:Math.sign(x-a),vy:Math.sign(y-b),par}}k-=l}return{x:c.p[0][0],y:c.p[0][1],vx:0,vy:0,par}}
const clamp0=(v,a,b)=>v<a?a:v>b?b:v;
/* ---------- a regra do grito. q: distancia, ve (sem parede no meio), hid, mv, som (tocou uma nota ou correu) ---------- */
function pegaD(q){/* quem toca limpo some no meio da musica dele */if(q.limpo&&!q.som)return q.d<24;if(q.hid)return!!(q.som&&q.d<130);if(q.d<26)return true;if(!q.ve)return false;return q.mv?q.d<165:q.som?q.d<165:q.d<66}
/* ---------- a luta e uma cancao. Cada parte: nome, compassos, desenho, forca do ataque e ate onde a vida pode cair ----------
   A ataque, P o monstro pergunta (ninguem toca), D defesa, S imovel, T solo de um de cada vez */
const FORMA=[
 {k:'intro',n:'Intro',b:4,pad:'AAAA',f:.7,chao:.93},
 {k:'verso',n:'Verso',b:8,pad:'PAPAPADA',f:1,chao:.76},
 {k:'pre',n:'Subida',b:4,pad:'AADS',f:1.1,chao:.68},
 {k:'ref',n:'Refrão',b:8,pad:'AAADAAAD',f:1.5,chao:.46},
 {k:'queb',n:'Quebra',b:4,pad:'PAPA',f:.8,chao:.42},
 {k:'verso',n:'Verso',b:4,pad:'PAPA',f:1.1,chao:.36},
 {k:'solo',n:'Solos',b:8,pad:'TTTTTTTT',f:1.35,chao:.22},
 {k:'pre',n:'Subida',b:4,pad:'ADAS',f:1.2,chao:.18},
 {k:'fim',n:'Refrão final',b:8,pad:'AAAAAADA',f:2,chao:0}];
const TOTF=FORMA.reduce((a,q)=>a+q.b,0);
// em que parte a musica esta no compasso i; depois do fim, o refrao final repete cada vez mais forte
function parteD(i,F=FORMA){const T=F.reduce((a,q)=>a+q.b,0),U=F[F.length-1].b;let z=Math.max(0,i),n=0,v=0;if(z>=T){v=Math.floor((z-T)/U)+1;z=T-U+(z-T)%U}for(;n<F.length-1&&z>=F[n].b;n++)z-=F[n].b;const p=F[n];return{n,k:p.k,nome:p.n,i:z,tp:p.pad[z%p.pad.length],f:p.f*(1+v*.25),chao:p.chao,volta:v,fim:z==p.b-1}}
/* ---------- foi pego: uma luta curta, so com o que ja se treinou ----------
   sabe: trechos aprendidos nesta visita. h: historico {trecho:{q media de 0 a 100}}. O pior vem primeiro, e mais lento */
const lentoD=q=>q==null?.8:q<50?.7:q<65?.78:q<80?.88:1;
function escapa(sabe,h={}){if(!sabe.length)return'verso|.7|1';const q=k=>h[k]?h[k].q:null,L=[...sabe].sort((a,b)=>(q(a)??55)-(q(b)??55));return[L[0]+(L[1]?'.'+L[1]:''),String(lentoD(q(L[0]))),0].join('|')}
const velE=s=>Math.min(1,Math.max(.6,+String(s).split('|')[1]||.8));
const ESCM={};function formaE(s){if(ESCM[s])return ESCM[s];const[a,,novo]=String(s).split('|'),L=a.split('.').filter(k=>TRECHO[k]);if(!L.length)L.push('verso');const F=novo==1?[{k:'verso',n:'Verso',b:8,pad:'PAPAPAPA',f:1.2,chao:0}]:L.length>1?[{k:L[0],n:TRECHO[L[0]].n,b:4,pad:'AADA',f:1.1,chao:.4},{k:L[1],n:TRECHO[L[1]].n,b:4,pad:'AADA',f:1.4,chao:0}]:[{k:L[0],n:TRECHO[L[0]].n,b:8,pad:'AADAAADA',f:1.2,chao:0}];F.v=velE(s);return ESCM[s]=F}
// media que da mais peso ao que acabou de ser tocado
const anotaT=(h,k,q)=>{const a=h[k]||{q,n:0};h[k]={q:Math.round(a.n?a.q*.55+q*.45:q),n:a.n+1};return h};
/* barulho: cada nota errada soma, tocar limpo e o tempo abaixam. Lento faz metade. Em 1 ele vem */
const ruidoD=(r,o)=>clamp0(r+(o.erro?(o.novato?.15:.24)*(o.lento?.5:1):0)-(o.limpa?.07:0)-(o.dt||0)*.03,0,1);
/* melodias em grau.duracao; dois tons acima no refrao final */
const CANC={intro:{m:['0.8 -.8','0.8 1.8','0.8 -.8','4.8 1.8'],ch:[0,0,5,4]},
 verso:{m:['0.4 0.4 3.4 2.4','0.4 0.4 3.4 2.4','4.4 3.4 2.4 1.4','4.4 3.4 2.4 1.4','2.4 4.4 5.4 4.4','2.4 4.4 5.4 4.4','4.2 4.2 2.4 1.4 -.4','2.4 1.4 0.8'],ch:[0,0,5,5,3,3,4,0]},
 pre:{m:['3.4 4.4 5.4 4.4','4.4 5.4 6.4 5.4','4.2 4.2 5.2 5.2 6.4 4.4','4.8 8.8'],ch:[3,5,4,4]},
 ref:{m:['7.4 7.4 4.4 5.4','4.4 2.4 4.8','5.4 5.4 2.4 3.4','2.4 1.4 0.8','7.4 7.4 9.4 8.4','7.4 5.4 4.8','5.4 4.4 2.4 4.4','1.4 2.4 0.8'],ch:[0,5,2,6,0,5,3,4]},
 queb:{m:['0.8 1.8','0.8 1.8','4.8 3.8','4.8 3.8'],ch:[0,1,0,1]},
 solo:{m:['4.4 5.4 7.4 5.4','7.4 5.4 4.4 2.4','9.4 8.4 7.4 5.4','4.4 5.4 7.8','7.4 4.4 5.4 2.4','4.4 2.4 3.4 0.4','0.4 2.4 4.4 7.4','9.4 8.4 7.8'],ch:[0,5,3,4,0,5,3,4]}};
CANC.fim={...CANC.ref,tom:2};
/* a segunda corda do mesmo tipo toca uma terca abaixo: juntas formam o acorde */
const vozB2=b=>b.split(' ').map(w=>{const[g,d]=w.split('.');return(g=='-'?'-':Math.max(0,+g-2))+'.'+d}).join(' ');
// quem toca neste compasso de solo: dois compassos para cada um; sozinho, o monstro divide o palco
const vezD=(i,ids)=>{const L=ids.length>1?[...ids].sort():[ids[0],''];return L[Math.floor(i/2)%L.length]};
// camadas do arranjo (0 a 4): sobem com compassos bons, caem com ruins
const camadaD=(c,a,min=0)=>clamp0(c+(a>=.85?.7:a>=.65?.35:a>=.45?-.15:-.8),min,4);
const DREADR={n:'Fôlego',lab:'IMÓVEL',col:'#5affd8',pad:'AADASF',regra:'Ele puxou o ar. Neste compasso, nem uma nota.',faz:()=>[],fim:(a,fora)=>({fere:Math.min(1,fora*.3),quebra:!fora,cura:fora?0:.05})};
/* mochila da porta: quatro escolhas, cada uma com um limite */
const LEVA={tocha:2,pedra:6,bandagem:2,pocao:1,tonico:2,isca:1,caixinha:1,fumaca:1},VAGAS=4;
function separa(inv,esc){const d={},g={};for(const k in LEVA){const n=inv[k]||0,f=esc.includes(k)?Math.min(n,LEVA[k]):0;d[k]=f;if(n>f)g[k]=n-f}return{fica:d,guarda:g}}
if(typeof module!='undefined')module.exports={DP,plantaD,salaD,novoD,ordemD,aplicaD,gradesD,pressaoD,melhorD,rotaD,corridaD,posD,pegaD,FORMA,TOTF,parteD,CANC,vozB2,vezD,camadaD,LEVA,VAGAS,separa,TOCAS,DREADR,TRECHO,ACR,trocaD,sabeD,voltaD,escapa,velE,formaE,anotaT,ruidoD,lentoD};
