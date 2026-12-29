'use strict';
/* ================= OS TUBOS, a casa do DIRGEPIPE: visita, monstro, puzzles tocados, som de tensao e desenho. As regras puras estao em dread.js ================= */
Object.assign(OBJ,{130:{s:1,des:1,n:'DIRGEPIPE',l:[70,'#5affd8']},131:{s:1,des:1,n:'Tubo'},132:{s:1,des:1,n:'Partitura',l:[46,'#e8d8a8']},133:{s:1,des:1,n:'Fole',l:[40,'#ffb45a']},134:{s:1,des:1,n:'Alavanca',l:[40,'#ffb45a']},135:{s:1,des:1,mudo:1,n:'Grade'},137:{s:1,des:1,n:'Órgão',l:[120,'#5affd8']},138:{s:1,des:1,n:'Confessionário'},139:{s:1,des:1,n:'Altar',l:[56,'#b49aff']},140:{s:1,des:1,mudo:1,n:'Tubos velhos'}});
Object.assign(VERBV,{130:'Descer a DIRGEPIPE',131:'Tocar no tubo',132:'Aprender o verso',133:'Tocar o fole',134:'Puxar a alavanca',137:'Tocar o órgão',138:'Esconder-se',139:'Tocar no altar'});
ABRIGO[138]='no confessionário';LY[130]=-26;LY[137]=-34;LY[139]=-14;LY[133]=-10;
const naDread=(x=P.x,y=P.y)=>{if(!W||!inDun(y>>4))return false;const[a,b]=W.slotAt(x>>4,y>>4);return a==DP.slot[0]&&b==DP.slot[1]};
const agora=()=>performance.now()/1000;
let DR=null; // visita atual
const orD=()=>W.slotOrigin(...DP.slot),locD=(x,y)=>{const[a,b]=orD();return[(x>>4)-a,(y>>4)-b]},munD=(i,j)=>{const[a,b]=orD();return[(a+i)*16+8,(b+j)*16+8]};
const salaDe=(p=P)=>salaD(...locD(p.x,p.y));
const portaD=()=>[cidDe()[0]-5,cidDe()[1]+9];
/* ---------- mundo ---------- */
{const du=World.prototype.dungeon,lv=World.prototype.level,ct=cidTile;
 World.prototype.dungeon=function(gx,gy){if(gx==DP.slot[0]&&gy==DP.slot[1])return this.drd||(this.drd=plantaD());return du.call(this,gx,gy)};
 World.prototype.level=function(x,y){if(inDun(y)){const[a,b]=this.slotAt(x,y);if(a==DP.slot[0]&&b==DP.slot[1])return Math.max(4,P&&P.d?P.d.lvl:4)}return lv.call(this,x,y)};
 cidTile=function(x,y){const c=cidDe();return x==c[0]-5&&y==c[1]+9?[11,130]:ct(x,y)}}
// muda o ladrilho so para esta visita: nada disso vai para o mundo salvo
function poeD(x,y,o){const D0=W.dungeon(...DP.slot),k=y*DP.W+x;if(D0.t[k]==o)return false;D0.t[k]=o;const[a,b]=orD(),X=a+x,Y=b+y;W.chunk(X>>4,Y>>4).o[(Y&15)*16+(X&15)]=o;return true}
/* ---------- quem esta aqui ---------- */
const pessoasD=()=>Net.list().filter(p=>performance.now()-p.seen<5500&&naDread(p.s.x,p.s.y)&&p.dpv>performance.now()-9000);
const chefiaD=()=>!!DR&&!!DR.s&&!pessoasD().some(p=>p.id<Net.me);
/* ---------- entrar e sair ---------- */
function painelD(){const d=P.d,q=UI.dpE=(UI.dpE||['tocha','pedra','bandagem','tonico']).filter(k=>d.inv[k]>0),J=Net.list().filter(p=>Math.hypot(p.x-P.x,p.y-P.y)<260);UI.show('dread')}
UI.p_dread=function(e){const d=P.d,E=UI.dpE||[],J=Net.list().filter(p=>Math.hypot(p.x-P.x,p.y-P.y)<260),v=(d.dpv||0)>0;
 this.frame(e,NDP,`<p>A madeira da porta está arranhada por dentro. Alguém deixou três marcas:</p><div class="dpm"><div><i>◉</i>Uma boca aberta, e ninguém de pé.</div><div><i>▮</i>Um armário com olhos. Os olhos estão fechados.</div><div><i>♪</i>Um músico de olhos fechados, tocando. A boca passa por ele sem ver.</div></div>
 <h3>O que cabe na mochila <small class="dim">${E.length} de ${VAGAS}</small></h3><div class="dpi">${Object.keys(LEVA).map(k=>{const n=d.inv[k]||0,on=E.includes(k);return`<button data-a="dpi|${k}" class="${on?'on':''}" ${n?'':'disabled'}><i data-ic="${k}" data-sz="34"></i><span>${ITEM[k]}</span><small>${n?'leva '+Math.min(n,LEVA[k])+' de '+n:'você não tem'}</small></button>`}).join('')}</div>
 <p class="dim">O resto fica na porta e volta quando você sair. ${J.length?'Ao seu lado: '+J.map(p=>esc(p.s.n)).join(', ')+'. Entrem juntos.':'Dá para descer sem companhia, mas foi feito para dois.'}${v?' Você já venceu o que mora aqui.':''}</p><div class="row" style="justify-content:flex-end"><button class="pri" data-a="dpgo">Descer</button></div>`)};
Object.assign(UI.act,{dpi:k=>{const E=UI.dpE||(UI.dpE=[]);if(E.includes(k))E.splice(E.indexOf(k),1);else if(E.length>=VAGAS)return UI.toast('A mochila só leva '+VAGAS+' coisas. Tire uma.','#ffb45a');else E.push(k);Au.fx('ui');UI.re()},dpgo:()=>{UI.close();desceD()}});
function desceD(){const d=P.d,r=separa(d.inv,UI.dpE||[]);for(const k in r.fica)d.inv[k]=r.fica[k];d.dpg={...(d.dpg||{})};for(const k in r.guarda)d.dpg[k]=(d.dpg[k]||0)+r.guarda[k];pede(['dread','lebre']);if(typeof Susto!='undefined')Susto.pedeR('dread');Au.fx('door');
 fade(()=>{for(let y=0,D0=plantaD();y<DP.H;y++)for(let x=0;x<DP.W;x++)poeD(x,y,D0.t[y*DP.W+x]);mobs=[];iscas=[];P.spawned=null;P.toc=0;const[x,y]=munD(...DP.ini);P.x=x+rnd(-10,10);P.y=y;cam.x=P.x;cam.y=P.y;DR={s:null,t0:agora(),esp:agora()+(Net.list().length?1.6:0),f:{f:'espera',t0:agora(),d:1e9},ar:0,pend:[],vis:{},ac:[],som:-9};Net.send('dpq',{});UI.big(NDP);save()})}
function devolveD(){const d=P.d;if(!d.dpg)return;for(const k in d.dpg)d.inv[k]=(d.inv[k]||0)+d.dpg[k];delete d.dpg}
function foraD(m,cor){fade(()=>{if(R.on)R.stop();const c=portaD();P.x=c[0]*16+8;P.y=(c[1]+1)*16+10;P.hid=null;mobs=[];P.spawned=null;fimD();if(m)UI.toast(m,cor||'#ff9a8a');save()})}
function fimD(){if(DR&&DR.s)evD({k:'saiu',id:Net.me});devolveD();Ten.para();DR=null;UI.hud()}
const saiDread=()=>{Au.fx('door');foraD(DR&&DR.s&&DR.s.venc?'O ar da superfície nunca foi tão leve.':'Você subiu. Lá embaixo, tudo voltou ao começo.','#8fe3c8')};
// quem fechou o jogo la dentro acorda na porta, com a mochila inteira
{const mg=migrate;migrate=function(){mg();DR=null;if(P.d.dpg||naDread()){if(naDread()){const c=portaD();P.x=c[0]*16+8;P.y=(c[1]+1)*16+10}devolveD()}}}
/* ---------- rede: um computador manda, os outros pedem. Pedido sem resposta e repetido ---------- */
function evD(e){if(!DR||!DR.s)return;if(chefiaD())return faz1(e);const u=uid();DR.pend.push({u,e,t:0});Net.send('dpe',{u,e})}
function faz1(e){const a=DR.s;DR.s=aplicaD(a,e);mudouD(a,DR.s,e);mandaD()}
function mandaD(){if(!DR||!DR.s||!Net.list().length)return;DR.ms=agora();const f=DR.f;Net.send('dps',{s:DR.s,ac:DR.ac.slice(-14),f:{f:f.f,e:+(agora()-f.t0).toFixed(2),d:f.d,c:f.c||0,v:f.v||0}})}
Net.on('dpe',(d,p)=>{if(!DR||!DR.s||!chefiaD()||!d||!d.e)return;if(DR.ac.includes(d.u))return mandaD();DR.ac.push(d.u);const e={k:String(d.e.k),i:d.e.i|0,id:p.id};faz1(e)});
Net.on('dpq',(d,p)=>{if(!DR)return;p.dpv=performance.now();if(DR.s)mandaD()});
Net.on('dpv',(d,p)=>{p.dpv=performance.now();p.dplm=!!(d&&d.lm);if(DR&&d&&d.ar>0)DR.ar=Math.max(DR.ar,Math.min(12,+d.ar))});
Net.on('dps',(d,p)=>{if(!DR||!d||!d.s||!naDread())return;p.dpv=performance.now();if(DR.s&&chefiaD()&&!melhorD(DR.s,Net.me,d.s,p.id))return;const a=DR.s;DR.s=d.s;DR.pend=DR.pend.filter(q=>!(d.ac||[]).includes(q.u));if(d.f&&(d.f.f!=DR.f.f||Math.abs(agora()-DR.f.t0-d.f.e)>.35))vaiF(d.f.f,d.f.d,d.f.c,d.f.v,d.f.e);if(a&&a.n!=d.s.n)mudouD(a,d.s,{});if(!a)gradesT(1)});
/* ---------- grades ---------- */
function gradesT(quieto){const s=DR.s;if(!s)return;const g=gradesD(s,DR.ar>.25);let n=0;for(const k in g)for(const[x,y]of DP.G[k]){if(g[k]){const[i,j]=locD(P.x,P.y);if(i==x&&(j==y))P.y-=16}if(poeD(x,y,g[k]?135:0))n=[x,y]}
 if(s.venc)poeD(...DP.SAI2,31);
 if(n&&!quieto){const[x,y]=munD(...n);somEm(x,y,p=>{Au.nz(Au.t,.9,.5,'bandpass',420,p,5);Au.osc('sawtooth',74,Au.t,.8,.16,p,50);Au.osc('sine',60,Au.t+.75,.4,.8,p,34)},900);if(Math.hypot(x-P.x,y-P.y)<200)shake=Math.max(shake,4)}}
// o que cada mudanca faz na tela e no som de quem esta aqui
function mudouD(a,b,e){gradesT();const eu=Net.me;
 const ch=chefiaD(),vem=id=>{if(ch&&b.licao&&!b.lut&&!calmoD(b)&&(DR.f.f=='ronda'||DR.f.f=='quieto'||DR.f.f=='espera')){DR.alvo=id;vaiF('puxa',DP.puxa);mandaD()}};
 if(b.part&&!a.part){Ten.acorde([57,60,64],2.4,.4);UI.toast('Você tem o verso. A folha mostra a ordem dos tubos e o acorde de cada um.','#8fe3c8');addXp(20)}
 if(b.rui>a.rui)vem(e.id);
 if(b.bat>a.bat){DR.folga=45;UI.toast('Ele recuou para dentro da parede. O caminho é seu por um tempo.','#8fe3c8')}else if(a.lut&&!b.lut)DR.folga=18;
 if(b.lut&&!a.lut&&b.lut!=eu){const p=Net.peers[b.lut];UI.toast((p&&p.s?p.s.n:'Alguém')+' caiu nas mãos dele e está lutando. Corra até lá e aperte E para tocar junto.','#ff7a6b')}
 if(b.tubos&&!a.tubos){Ten.acorde([50,57,62,65,69],3.4);UI.toast('Os quatro tubos seguram a nota. Uma grade se abriu no corredor do meio.','#8fe3c8');addXp(25)}
 else if(b.erros>a.erros){shake=5;Ten.acorde([45,46,51,52],1.6,.5);UI.toast('Tubo errado. Ele ouviu.','#ff9a8a');vem(e.id)}
 if(b.alav&&!a.alav){UI.toast('A alavanca travou, e a subida é sua. As alas do norte estão abertas.','#8fe3c8');addXp(25);Susto2('luzes')}
 if(b.perg&&!a.perg){UI.toast('A pergunta ficou no ar. Alguém precisa responder no outro altar.','#c9b4ff')}
 if(!b.perg&&a.perg&&!b.resp)UI.toast('A pergunta se apagou.','#ffb45a');
 if(b.final&&!a.final){Ten.acorde([38,50,57,62,66],4.5);UI.big('O salão se abriu');addXp(40)}
 if(b.velas<a.velas&&b.velas>0&&b.velas<3)UI.toast(b.velas==1?'Resta uma vela.':'Restam '+b.velas+' velas.','#ffb45a');
 if(b.fora&&!a.fora)foraD('As velas acabaram. O lugar cuspiu vocês para fora.');
 if(b.venc&&!a.venc){Ten.para();UI.toast('Uma saída se abriu ao lado do órgão.','#8fe3c8')}UI.hud()}
/* ---------- relogio do monstro ---------- */
function vaiF(f,d,c,v,e=0){const a=DR.f.f;DR.f={f,d,c:c||null,v:v||0,t0:agora()-e};DR.fz=0;Ten.fase(f,a)}
const livreD=(x,y)=>{const t=W.dungeon(...DP.slot).t;return x>=0&&y>=0&&x<DP.W&&y<DP.H&&t[y*DP.W+x]===0};
const calmoD=s=>s.venc||s.final||!!D;
function alvosD(){return[P,...pessoasD()].filter(p=>{const id=p==P?Net.me:p.id,s=salaDe(p);return s!='ante'&&s!='salao'&&!(p==P?limpoD():p.dplm)&&(!DR.alvo||DR.alvo==id)})}
function relogioD(){const s=DR.s,f=DR.f,u=agora()-f.t0,pr=pressaoD(s.t,s.cap),vai=(...a)=>{vaiF(...a);mandaD()};
 // enquanto alguem luta com ele, os corredores ficam vazios
 if(s.lut){if(s.lut==Net.me?!D&&agora()-(DR.esct||0)>4:!pessoasD().some(p=>p.id==s.lut))return faz1({k:'saiu',id:s.lut});if(f.f!='espera')vai('espera',1e9);return}
 if(calmoD(s)){if(f.f!='espera')vai('espera',1e9);return}
 if(!s.licao){// a primeira vez e atras de uma grade: da para ver a regra sem correr perigo
  if(f.f=='espera'){if([P,...pessoasD()].some(p=>salaDe(p)=='galeria'&&Math.abs(locD(p.x,p.y)[0]-28)>2))vai('lpuxa',2.6)}
  else if(f.f=='lpuxa'&&u>f.d)vai('lgrito',3.6);else if(f.f=='lgrito'&&u>f.d){const P0=[[9,43],[30,43],[48,43]].map(([x,y])=>[x*16+8,y*16+8]);vai('lcorre',624/240+DP.para,{p:P0,L:624,m:296,v:240,d:624/240+DP.para})}
  else if(f.f=='lcorre'&&u>f.d){faz1({k:'licao'});vai('ronda',16)}return}
 if(f.f=='espera'){const z=DR.folga;DR.folga=0;return vai('ronda',z||6)}
 if(u<f.d)return;
 if(f.f=='quieto'&&!f.v)return vai('ronda',DP.ronda[pr]);
 if(f.f=='ronda')return vai('puxa',DP.puxa);if(f.f=='puxa')return vai('grito',DP.grito[pr]);
 if(f.f=='grito'||f.f=='quieto'){const L=alvosD(),q=L.length?pick(L):null;DR.alvo=null;let a=q?locD(q.x,q.y):pick([[28,33],[29,36],[15,24],[43,24]]);if(q&&!livreD(...a)){for(const[i,j]of[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1]])if(livreD(a[0]+i,a[1]+j)){a=[a[0]+i,a[1]+j];break}}const c=corridaD(livreD,a,rint(0,1))||corridaD(livreD,[28,33],0);if(!c)return vai('ronda',8);return vai('corre',c.d,c,f.f=='quieto'?1:0)}
 if(f.f=='corre')return vai('quieto',DP.quieto,null,0)}
/* onde ele esta agora, em pixels do mundo; nulo quando esta dentro da parede */
function ondeD(){const f=DR&&DR.f;if(!f||!f.c||f.f!='corre'&&f.f!='lcorre')return null;const u=agora()-f.t0;if(u<0||u>f.d)return null;const q=posD(f.c,u),[a,b]=orD();return{...q,x:q.x+a*16,y:q.y+b*16,l:f.f=='lcorre'}}
const veD=(x,y)=>{const d=Math.hypot(x-P.x,y-P.y),n=Math.ceil(d/10);for(let i=1;i<n;i++){const o=OBJ[W.o(lerp(P.x,x,i/n)>>4,lerp(P.y,y,i/n)>>4)];if(o&&(o.w||o.n=='Confessionário'))return false}return true};
// solto, qualquer nota chama atencao. Dentro de um trecho, so a errada
In.listeners.add(e=>{if(DR&&!D&&!R.on&&e.src!='mic')DR.som=agora()});
const limpoD=()=>!!(DR&&R.on&&!D&&agora()-DR.som>.8);
function soaD(o){if(!DR||D)return;const a=DR.rd||0;DR.rd=ruidoD(a,{...o,novato:lvl0()<4});if(!o.erro)return;DR.som=agora();if(!P.d.dprd){P.d.dprd=1;UI.toast('Cada nota errada faz barulho. Toque limpo, mesmo devagar, e ele não acha você.','#ffe9a8')}if(DR.rd>=1){DR.rd=.35;UI.toast('Barulho demais. Ele vem vindo.','#ff9a8a');evD({k:'ruido',id:Net.me})}}
/* pegou, lutou. A luta usa so os trechos ja aprendidos, e o pior deles vem primeiro, mais lento */
function pegoD(){if(D||DR.s.lut||DR.esct||P.inv>1)return;DR.esct=agora();if(R.on)R.stop();P.hid=null;P.vx=P.vy=0;P.toc=0;Au.fx('hurt');const viu=PF.susto>1&&typeof Susto!='undefined'&&Susto.rosto('dread',{d:760});if(!viu){shake=10;Ten.acorde([33,34,39,45,46],1.2,.8)}P.d.san=Math.max(15,P.d.san-10);evD({k:'pego',id:Net.me});
 setTimeout(()=>{if(!DR||!DR.s||D||DR.s.fora)return;const E=escapa(sabeD(DR.s),P.d.dpt||{}),F=formaE(E);startDuel({id:'dreadx',k:'boss',boss:true,dread:1,esc:E,seed:2,vz:E.endsWith('1')?.2:.3,lvl:Math.max(4,P.d.lvl),x:P.x+110,y:P.y,name:NDP},{pego:1});if(D&&!P.d.dpr2){P.d.dpr=P.d.dpr2=1;setTimeout(()=>D&&UI.toast(E.endsWith('1')?'Ele toca, você responde. Ganhe e ele recua.':'São os trechos que você já treinou. Ganhe e ele recua.','#ffe9a8'),1800)}},viu?640:260)}
const NDP='DIRGEPIPE';
{const c0=cai,f0=fugir,e0=endWin,x0=fecha;const casa=()=>DR||(typeof CV!='undefined'?CV:null),marca=()=>{if(casa()&&D&&D.m&&D.m.esc)casa().escp=1};
 cai=function(){marca();return c0()};
 fugir=function(){const e=D&&!D.fim&&D.t>=2.2&&D.m&&D.m.esc;const r=f0();if(e&&!D&&casa()&&P.d.hp>0)(DR?perdeE:perdeC)('Você largou o instrumento, e ele não largou você.');return r};
 // o que foi tocado nesta luta entra no caderno de treino
 fecha=function(){if(D&&D.apt){const c=D.m.dread?'':D.m.k,h={...((c?(P.d.cvt||{})[c]:P.d.dpt)||{})};for(const k in D.apt)anotaT(h,k,D.apt[k][0]/D.apt[k][1]*100);if(c)P.d.cvt={...(P.d.cvt||{}),[c]:h};else P.d.dpt=h}return x0()};
 endWin=function(m,...r){if(!m||!m.esc)return e0(m,...r);const c=casa();if(c)c.esct=0;P.inv=3;addXp(18+P.d.lvl*3);DR?evD({k:'bati',id:Net.me}):c&&evC({k:'bati',id:Net.me})}}
function perdeE(m){DR.escp=0;DR.esct=0;P.inv=3;evD({k:'perd',id:Net.me});const h=P.d.dpt||{},L=sabeD(DR.s).filter(k=>h[k]).sort((a,b)=>h[a].q-h[b].q);fade(()=>{if(!DR||!DR.s||DR.s.fora)return;const[x,y]=munD(...voltaD(DR.s));P.x=x;P.y=y;P.hid=null;P.d.hp=Math.max(P.d.hp,Math.round(stats().hp*.7));P.d.san=Math.max(40,P.d.san);P.inv=3;UI.hud();setTimeout(()=>DR&&UI.toast(L.length&&h[L[0]].q<80?'Uma vela se apagou. Na próxima, '+(L[0]=='pre'?'a ':'o ')+TRECHO[L[0]].n+' vem mais lento.':m||'Uma vela se apagou.','#ffb45a'),900)})}
/* ---------- por quadro ---------- */
function dreadTick(dt){if(!DR){if(naDread()&&running&&fd<.3&&!fcb)foraD();else if(!P.d.dpn&&naCid(P.x>>4,P.y>>4)&&!D&&!R.on){P.d.dpn=1;UI.toast('Um frio sai de uma porta cercada de tubos, perto do Portão. Vá com alguém.','#8fe3ff')}return}if(!naDread()){if(fd<.3&&!fcb)fimD();return}
 const n=agora();P.esc=0;if(typeof SUS!='undefined'){SUS.tk=2;SUS.cala=D?0:Au.t+.6}
 if((DR.bt=(DR.bt||0)-dt)<0){DR.bt=1.6;Net.send('dpv',{ar:+DR.ar.toFixed(1),lm:limpoD()?1:0})}
 if(!DR.s){if(n<DR.esp)return;{const L=pessoasD();if(L.length&&n<DR.esp+(L.some(p=>p.id<Net.me)?4:.8))return}DR.s=novoD((WM.seed^WM.data.day*7919^Math.floor(Date.now()/6e4))>>>0,1+pessoasD().length);vaiF('espera',1e9);gradesT(1)}
 for(const q of DR.pend)if((q.t+=dt)>1){q.t=0;Net.send('dpe',{u:q.u,e:q.e})}
 const ch=chefiaD();if(ch){if(!calmoD(DR.s)&&DR.s.licao)DR.s.t+=dt;relogioD();if(n-(DR.ms||0)>2)mandaD();if(DR.s.perg&&!DR.s.resp){DR.pg=(DR.pg||0)+dt;if(DR.pg>70){DR.pg=0;faz1({k:'calou'})}}else DR.pg=0;const vv=DP.velas(1+pessoasD().length)-DR.s.cap;if(vv>DR.s.velas&&!DR.s.fora&&DR.s.velas>0){DR.s.velas=vv;mandaD()}}
 if(DR.ar>0){DR.ar=Math.max(0,DR.ar-dt)}const ab=DR.ar>.25;if(ab!=DR.ab){DR.ab=ab;gradesT()}
 if(P.hid&&!P.hid.dr){P.hid.dr=1;P.hid.ar=34}
 const f=DR.f,u=n-f.t0;DR.rd=ruidoD(DR.rd||0,{dt});
 const m=ondeD();DR.m=m;if(m){const d=Math.hypot(m.x-P.x,m.y-P.y);shake=Math.max(shake,clamp(1-d/260,0,1)*4*(m.par?.3:1));Ten.corre(m,d,dt);
  if(!m.l&&!DR.esct&&!DR.s.lut&&!D&&salaDe()!='ante'&&salaDe()!='salao'&&P.inv<=0&&fd<.2){const som=n-DR.som<.7;if(pegaD({d,ve:veD(m.x,m.y),hid:!!P.hid&&P.hid.t>.25,mv:P.mv,som,limpo:R.on}))pegoD();else if(P.hid&&d<46&&!DR.fz){DR.fz=1;DR.perto=1;grunhe({k:'boss',x:P.x+20,y:P.y-8},'sopro',{v:1.6});P.d.san=Math.max(12,P.d.san-4)}}
  if(m.l&&!DR.leb&&m.x>munD(36,43)[0]){DR.leb=1;const[x,y]=munD(36,43);burst(x,y-6,'#8a1a2a',40,90);burst(x,y-6,'#cbbca8',26,60);Au.fx('hurt')}}
 // correr cedo demais traz ele de volta, uma vez por grito
 if(ch&&f.f=='quieto'&&!f.v&&!DR.fz){for(const p of alvosD())if((p==P?P.som:+p.s.sm||0)>60&&u>.6&&f.d-u>.3){f.v=1;DR.fz=1;f.d=u+.35;mandaD();break}}
 if(DR.esct&&!D&&!DR.s.lut&&n-DR.esct>5)DR.esct=0;sustosD();Ten.tick(dt)}
/* ---------- o que se toca aqui dentro ---------- */
const TOMT=[50,53,57,62]; // re, fa, la, re: quatro alturas faceis de separar
const TUBO=[2,0,3,1];
const RAIZ={Am:[57,60,64],F:[53,57,60],Dm:[50,53,57],Em:[52,55,59]};
/* o: bars compassos, de por onde comeca, mapa que compasso da cancao vem em cada um, v andamento, oc(i) de memoria, notas(i) desenho proprio */
function tocaD(id,o){const S=MELO(id),C=o.C||chart(id,P.d.inst,Math.min(lvl0(),o.lv??6)),soa=o.soa||soaD,n=S.mel.length,I=i=>((o.mapa?o.mapa(i):i+(o.de||0))%n+n)%n,oc=o.oc||(()=>0);R.start({inst:P.d.inst,song:id,bars:o.bars,count:o.count||2,lead:.3,bpm:()=>S.bpm*P.d.tempo*(typeof o.v=='function'?o.v(R.bi||0):o.v||1),tol:lvl0()<3?.25:.1,
 back:k=>{const i=I(k.i),t=k.t,s=k.st,T=o.acorde?RAIZ[o.acorde(k.i)]:triad(id,i),m=Au.mus;if(o.click)o.click(k.i,t,s);else for(let q=0;q<4;q++)Au.click(t+q*4*s,false);orgao(o.acorde?T:[T[0]],t,s*15,o.acorde?.05:.07,m);if(!o.lento){Folk.bate('k',t,.5,m);Folk.bate('k',t+8*s,.4,m);for(const q of T)Folk.toca('cordas',cabe(q,'cordas'),t,15*s,.05,m,{at:.15,rel:.3})}if(!oc(k.i)&&!o.acorde)for(const[st,q,d]of songBars(id)[i])orgao([q],t+st*s,d*s*.8,.1,m);return true},
 bar:i=>({notes:o.notas?o.notas(i):C[I(i)],meta:oc(i)?{oc:1}:null,label:o.rot?o.rot(i):o.nome||S.n,col:o.col||'#5affd8'}),hit:(q,g)=>{note(q,g);soa({limpa:1});o.hit&&o.hit(q,g)},miss:q=>{note(q,0);soa({erro:1,lento:o.lento})},quit:o.quit,finish:o.fin||(()=>{})})}
/* um trecho se aprende em duas passadas: lento e no tempo. Quem ja domina vai direto. Errou muito, repete mais devagar */
function ensaia(k,fim,o={}){const T=TRECHO[k],h=(P.d.dpt||{})[k],X=P.x,Y=P.y;const passo=(v,lento)=>{if(!DR||D||R.on||Math.hypot(P.x-X,P.y-Y)>40)return;tocaD('dp_'+k,{bars:o.b||T.b,de:o.de,mapa:o.mapa,oc:o.oc,v,lento,rot:i=>(o.oc?(o.oc(i)?'DE MEMÓRIA':'OUÇA'):lento?'LENTO':'NO TEMPO')+' · '+T.n.toUpperCase(),col:lento?'#8fe3ff':'#ffe45c',fin:(a,q)=>{const N=o.oc?R.notes.filter(z=>o.oc(z.bar.i)):0;if(N&&N.length)q=N.filter(z=>z.hit).length/N.length*100;P.d.dpt=anotaT({...(P.d.dpt||{})},k,q);if(q<(o.min||50)){UI.toast('Quase. De novo, mais devagar.','#ffb45a');return setTimeout(()=>passo(Math.max(.5,v-.1),true),900)}if(lento){UI.grade('AGORA NO TEMPO','#ffe45c',Math.round(q));return setTimeout(()=>passo(1,false),1100)}UI.grade(T.n.toUpperCase()+' APRENDIDO','#8fe3c8',Math.round(q));fim(q)}})};
 h&&h.q>=80?passo(1,false):passo(T.v,true)}
// a troca de acordes do verso: um tubo por troca
function trocaT(q,fim){const L=trocaD(q),dr=chart('dp_verso','d',Math.min(lvl0(),5)),P0=lvl0()<3?[0,8]:lvl0()<7?[0,4,8,12]:[0,4,6,8,12,14],v=lvl0()<4?.7:.85;tocaD('dp_verso',{bars:L.length,v,lento:v<.8,acorde:i=>L[i%L.length],notas:i=>P.d.inst=='d'?dr[(q*2+i%2)%dr.length]:P0.map(z=>[z,L[i]]),rot:i=>P.d.inst=='d'?'LEVADA':'ACORDE '+L[i],col:'#5affd8',fin:(a,n)=>n>=45?fim(n):UI.toast(P.d.inst=='d'?'O tubo não encheu. Mais uma vez.':'O tubo não encheu. Troque o acorde antes do tempo 1.','#ffb45a')})}
{const uD=usaDes;usaDes=function(x,y,o){if(o==130)return painelD();if(o<130||o>140||!DR||!DR.s)return uD(x,y,o);const s=DR.s,[i,j]=locD(x*16+8,y*16+8),px=x*16+8,py=y*16+8;
 if(o==138)return esconde();
 if(o==131){if(!s.licao)return;if(!s.part)return UI.toast('Os tubos esperam um acorde. A folha está na sala do oeste.','#ffb45a');const k=TUBO[DP.TUB.findIndex(q=>q[0]==i)];DR.tb={i,t:agora()};orgao([TOMT[k],TOMT[k]-12],Au.t,1.5,.34,Au.sfx);burst(px,py-30,'#5affd8',16,40);Net.send('dpt',{i,k});if(s.tubos)return;if(ordemD(s)[s.seq]!=k)return evD({k:'tubo',i:k,id:Net.me});const q=s.seq;return void setTimeout(()=>DR&&!D&&!R.on&&trocaT(q,()=>DR.s&&DR.s.seq==q&&evD({k:'tubo',i:k,id:Net.me})),500)}
 if(o==132){if(!s.licao)return;if(!s.part)return ensaia('verso',()=>evD({k:'part'}));DR.ler=agora();DR.lidas=(DR.lidas||0)+1;ordemD(s).forEach((k,q)=>orgao([TOMT[k]],Au.t+.25+q*.62,.52,.22,Au.sfx));if(DR.lidas==2)Susto2('sussurro');return}
 if(o==133){if(s.alav)return UI.toast('A passagem já ficou aberta.','#8fe3c8');{const g=()=>{if(R.total>1)P.d.dpt=anotaT({...(P.d.dpt||{})},'pre',R.acc()*100)};return tocaD('dp_pre',{quit:g,fin:g,bars:16,lv:4,v:i=>Math.min(1,.7+i*.03),rot:i=>'SEGURE A PASSAGEM · SUBIDA'+(i>9?' NO TEMPO':''),col:'#ffb45a',hit:q=>{const a=DR.ar;DR.ar=Math.min(14,DR.ar+7/Math.max(1,q.bar.n));DR.pre=(DR.pre||0)+1;if(a<.3||(DR.hz=(DR.hz||0)+1)%2==0)Net.send('dpv',{ar:+DR.ar.toFixed(1),lm:limpoD()?1:0})}})}}
 if(o==134){if(s.alav)return;Au.fx('door');return evD({k:'alav'})}
 if(o==139){const a=DP.ALT.findIndex(q=>q[0]==i&&q[1]==j);if(s.resp)return UI.toast('O altar está quieto.','#c9b4ff');if(a==0)return ensaia('ref',()=>evD({k:'perg'}));if(!s.perg)return UI.toast('O altar espera uma pergunta. Ela vem do outro lado.','#c9b4ff');
  // a segunda metade do refrao, de ouvido: dois compassos dele, dois seus
  return ensaia('ref',()=>evD({k:'resp'}),{b:8,min:45,mapa:i=>[4,5,4,5,6,7,6,7][i%8],oc:i=>i%4>1?1:0})}
 if(o==137)return palcoD()}}
Net.on('dpt',(d,p)=>{if(!DR||!naDread())return;const i=DP.TUB.find(q=>q[0]==d.i);if(!i)return;DR.tb={i:d.i,t:agora()};const[x,y]=munD(...i);somEm(x,y,g=>orgao([TOMT[clamp(d.k|0,0,3)]],Au.t,1.5,.34,g),2500)});
/* ---------- quando cai na luta: volta para a porta do salao e uma vela se apaga ---------- */
{const dA=die;die=function(){if(!naDread()||!DR||!DR.s)return dA();P.hid=null;P.toc=0;P.d.sang=0;Au.fx('die');UI.big('Silêncio...');if(DR.escp){P.d.hp=1;return perdeE()}evD({k:'caiu'});fade(()=>{const[x,y]=munD(29,13);P.x=x;P.y=y;P.d.hp=Math.round(stats().hp*.7);P.d.san=Math.max(40,P.d.san);P.inv=2;UI.hud()})};
 const mA=furtivoTick;furtivoTick=function(dt,b){mA(dt,b);dreadTick(dt)};
 const sB=spawn;spawn=function(){if(naDread()){mobs=[];return}return sB()};
 const oB=olhosEscuro;olhosEscuro=function(...a){if(!naDread())oB(...a)};const aB=ambient;ambient=function(){if(!naDread())return aB();const f=DR?DR.f.f:'',k=f=='corre'||f=='grito'?.72:f=='quieto'?.6:DR&&DR.apg>tick?.35:1,s=DR&&DR.s&&DR.s.final&&salaDe()=='salao';return s?[78,60,112]:[58*k,80*k,96*k]}}
/* ---------- sustos do lugar: uma vez por visita, e as vezes so um dos dois ve ---------- */
function Susto2(k){if(!DR||!PF.susto||DR.vis['s'+k])return;DR.vis['s'+k]=1;if(k=='sussurro')return Susto.susLeve('sussurro');if(k=='luzes'){DR.apg=tick+3.4;Ten.batida(3)}}
function sustosD(){if(!PF.susto||D||P.hid||DR.f.f!='ronda')return;const s=salaDe(),v=DR.vis,L=pessoasD();if(!s||v[s])return;v[s]=1;const meu=!L.length||(h32(DR.s.seed,s.length*31+s.charCodeAt(0))&1)==(Net.me<L[0].id?0:1);
 if((s=='oeste'||s=='leste')&&DR.s.tubos&&meu){const[i,j]=locD(P.x,P.y),q=[s=='oeste'?15:43,j>28?j-9:j+9];if(livreD(...q)){const[x,y]=munD(...q);SUS.v={x,y,k:'dread',t:0,som:0};pede(['dread'])}}
 else if(s=='norte'&&L.some(p=>Math.hypot(p.x-P.x,p.y-P.y)>200))SUS.pas={t:9,n:.4,q:0};
 else if(s=='part'&&meu)Ten.solta('longe');else if(s=='cripta'&&meu)Susto.susLeve('sussurro');else if(s!='galeria'&&s!='ante')v[s]=0}
/* ================= SOM DE TENSAO: pouca coisa, bem colocada. Muda com o perigo: calmo, suspeita, perseguicao, alivio ================= */
// orgao: a mesma onda com harmonicos de tubo, um pouco de ar na boca
function orgao(ms,t,d,v,o,{at=.05,so=.22,cai=0}={}){const c=Au.ctx;if(!c)return;if(orgao.c!=c){orgao.c=c;const r=new Float32Array(17),i=new Float32Array(17);[[1,1],[2,.75],[3,.42],[4,.5],[6,.24],[8,.3],[12,.1],[16,.07]].forEach(([k,p])=>i[k]=p);orgao.w=c.createPeriodicWave(r,i)}const g=c.createGain(),V=v/Math.sqrt(ms.length);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(V,t+at);g.gain.setValueAtTime(V,t+Math.max(at,d));g.gain.linearRampToValueAtTime(0,t+d+so);g.connect(o);if(o==Au.mus||o==Au.sfx){const z=c.createGain();z.gain.value=.6;g.connect(z);z.connect(Au.rev)}for(const m of ms)for(const e of[-4,5]){const s=c.createOscillator();s.setPeriodicWave(orgao.w);s.frequency.setValueAtTime(f0(m)/2,t);if(cai)s.frequency.linearRampToValueAtTime(f0(m+cai)/2,t+d+so);s.detune.value=e+(m%3);s.connect(g);s.start(t);s.stop(t+d+so+.05)}Au.nz(t,.07,v*.3,'bandpass',f0(ms[0])*3,g,1.4)}
// poe um som num ponto do lugar: direcao na orelha, abafado pela parede
function somEm(x,y,f,ms=3000,v=1){if(!Au.ctx||Au.ctx.state!='running')return;const c=Au.ctx,O=ouvido(x,y),g=c.createGain(),l=c.createBiquadFilter(),e=espaco(x,y,Au.sfx),z=c.createGain();g.gain.value=Math.max(.05,O.g)*v;l.type='lowpass';l.frequency.value=O.lp;z.gain.value=.7+O.d/400;g.connect(l);l.connect(e);l.connect(z);z.connect(Au.rev);f(g);setTimeout(()=>{e.disconnect();z.disconnect()},ms+3200)}
const Ten={on:0,prox:4,bat:0,rit:1.3,
 liga(){const c=Au.ctx;if(this.on||!c)return;const g=c.createGain(),l=c.createBiquadFilter();g.gain.value=0;l.type='lowpass';l.frequency.value=120;l.Q.value=3;l.connect(g);g.connect(Au.sfx);g.connect(Au.rev);const os=[];for(const[m,v]of[[26,.5],[26.12,.5],[33,.18],[38.07,.1]]){const o=c.createOscillator(),k=c.createGain();o.type='sawtooth';o.frequency.value=f0(m);k.gain.value=v;o.connect(k);k.connect(l);o.start();os.push(o)}this.on={g,l,os}},
 para(){if(!this.on)return;const q=this.on,t=Au.t;this.on=0;q.g.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{q.os.forEach(o=>o.stop());q.g.disconnect()},2500)},
 acorde(ms,d,v=.34){orgao(ms,Au.t,d,v,Au.sfx,{at:.09,so:.9})},
 batida(n){for(let i=0;i<n;i++){Au.osc('sine',58,Au.t+i*.85,.15,.42,Au.sfx,37);Au.osc('sine',50,Au.t+i*.85+.18,.16,.3,Au.sfx,33)}},
 origem(){const s=DR.f.f[0]=='l'?[9,43]:DR.f.c?null:pick(TOCAS);return s?munD(...s):[P.x,P.y-200]},
 fase(f,a){if(!Au.ctx||Au.ctx.state!='running')return;this.liga();const t=Au.t,q=this.on,p=DR.s?pressaoD(DR.s.t,DR.s.cap):0,R0=(g,l,s)=>{q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(g,t,s);q.l.frequency.cancelScheduledValues(t);q.l.frequency.setTargetAtTime(l,t,s)};
  if(f=='ronda'){R0(.05+p*.016,110+p*22,2.2);this.rit=1.5-p*.18;if(a=='quieto'||a=='lcorre'){// alivio: solta o ar e o acorde repousa
    Au.nz(t+.3,1.6,.12,'lowpass',700,Au.sfx);orgao([50,54,57],t+.5,2.6,.05,Au.sfx,{at:.9,so:1.8})}}
  if(f=='espera')R0(.03,90,2);
  if(f=='puxa'||f=='lpuxa'){this.rit=.72;R0(.02,80,.5);const[x,y]=this.ori=f=='lpuxa'?munD(9,43):this.origem(),d=DR.f.d;somEm(x,y,g=>this.inspira(g,t,d),d*1000,1.5);this.inspira(Au.sfx,t,d,.22)}
  if(f=='grito'||f=='lgrito'){this.rit=.5;R0(.16,420,.6);const[x,y]=this.ori||this.origem(),d=DR.f.d;somEm(x,y,g=>this.grito(g,t,d),d*1000,1.4);this.grito(Au.sfx,t,d,.34);grunhe({k:'boss',x,y},'grito',{v:1.5})}
  if(f=='corre'||f=='lcorre'){this.rit=.36;R0(.22,900,.25);this.nx=t}
  if(f=='quieto'){this.rit=2.2;R0(.0001,70,.12)}},
 // o ar indo para dentro dele: chiado que sobe, couro esticando, tudo em volta afina
 inspira(o,t,d,v=1){const c=Au.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=Au.noise;s.loop=true;b.type='bandpass';b.Q.value=2.2;b.frequency.setValueAtTime(240,t);b.frequency.exponentialRampToValueAtTime(2600,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.95*v,t+d*.92);g.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(g);g.connect(o);s.start(t);s.stop(t+d+.05);for(let i=0;i<9;i++){const u=i/9;Au.nz(t+d*u,.05,.22*v*(1+u),'bandpass',300+i*70,o,9);Au.osc('sawtooth',70+i*9,t+d*u,.07,.09*v,o,58+i*9)}orgao([38,39],t+d*.35,d*.6,.12*v,o,{at:d*.5,so:.05,cai:5})},
 // grito de orgao: todos os tubos de uma vez, meio tom fora, dobrando para cima e quebrando
 grito(o,t,d,v=1){orgao([38,50,51,57,63,69],t,d*.82,.62*v,o,{at:.05,so:d*.18,cai:-3});orgao([74,75,81],t+.12,d*.6,.26*v,o,{at:d*.25,so:d*.3,cai:4});Au.nz(t,d*.9,.36*v,'bandpass',1500,o,.7);Au.osc('sawtooth',98,t,d*.9,.34*v,o,41);Au.osc('sine',52,t,d*.8,.8*v,o,30);for(let i=0;i<d*9;i++)Au.nz(t+i/9,.03,.2*v,'bandpass',700+(i%3)*400,o,4)},
 // perseguicao: patas e tubos batendo, do lugar onde ele esta
 corre(m,d,dt){if(!Au.ctx)return;if(m.par){if((this.fa=(this.fa||0)-dt)<0){this.fa=.6;somEm(m.x,m.y,g=>{Au.nz(Au.t,.34,.7,'bandpass',820,g,1.6);Au.nz(Au.t+.36,.2,.5,'bandpass',1300,g,1.6)},900,1.7)}return}if((this.ps=(this.ps||0)-dt)<0){this.ps=.135;this.pn=(this.pn||0)+1;const k=this.pn;somEm(m.x,m.y,g=>{Au.osc('sine',k%2?92:78,Au.t,.13,1,g,38);Au.nz(Au.t,.05,.5,'lowpass',1200,g);if(k%3==0)Au.nz(Au.t,.09,.3,'bandpass',2300,g,9);if(k%5==0)orgao([45+k%4*3],Au.t,.12,.3,g,{at:.01,so:.12,cai:-6})},600,1.9)}},
 solta(k){const a=Math.random()*TAU,r=rnd(130,250),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=Au.t;somEm(x,y,g=>{
  if(k=='metal'){const n=rint(3,7);for(let i=0;i<n;i++){const f=rnd(260,900);Au.osc('sawtooth',f,t+i*.17,.2,.1,g,f*rnd(.8,1.3));Au.nz(t+i*.17,.16,.24,'bandpass',f*2.2,g,14)}}
  if(k=='longe')for(let i=0;i<5;i++){Au.osc('sine',72,t+i*.62,.16,.9,g,34);Au.nz(t+i*.62,.05,.25,'lowpass',500,g)}
  if(k=='gota')for(const z of[0,.13])Au.osc('sine',1500,t+z,.05,.22,g,820);
  if(k=='tubo')orgao([pick([38,39,43,45,46])],t,rnd(.9,2.2),.4,g,{at:.5,so:.8,cai:rnd(-1,.4)});
  if(k=='ar')Au.nz(t,1.5,.5,'bandpass',rnd(500,900),g,1.2);
  if(k=='madeira')for(let i=0;i<rint(5,11);i++)Au.nz(t+i*rnd(.05,.09),.025,.5,'bandpass',rnd(500,900),g,12)},2600,1.5)},
 tick(dt){if(!Au.ctx||Au.ctx.state!='running'||D)return;this.liga();const f=DR.f.f;if((this.bat-=dt)<0){this.bat=this.rit;const p=DR.s?pressaoD(DR.s.t,DR.s.cap):0,v={ronda:.05+p*.05,puxa:.3,lpuxa:.3,grito:.42,lgrito:.42,corre:.5,lcorre:.4,quieto:.34,espera:.03}[f]||.1;if(f!='ronda'||p){Au.osc('sine',60,Au.t,.13,v,Au.sfx,37);Au.osc('sine',52,Au.t+Math.min(.18,this.rit*.35),.15,v*.7,Au.sfx,33)}}
  if(f=='ronda'||f=='espera'){if((this.prox-=dt)<0){this.prox=rnd(3.2,9.5);this.solta(pick(['metal','longe','gota','gota','tubo','ar','madeira']))}}else this.prox=rnd(2.5,5)}};
/* ================= DESENHO ================= */
function tuboD(x,X,Y,H,r,c,luz=0){const g=x.createLinearGradient(X-r,0,X+r,0);g.addColorStop(0,'#0b0d15');g.addColorStop(.35,c);g.addColorStop(.55,'#c4d4e0');g.addColorStop(1,'#141826');x.fillStyle='#0a0710';x.fillRect(X-r-1,Y-H-1,r*2+2,H+1);x.fillStyle=g;x.fillRect(X-r,Y-H,r*2,H);x.fillStyle='#07060c';x.beginPath();x.ellipse(X,Y-H,r,r*.45,0,0,TAU);x.fill();x.beginPath();x.ellipse(X,Y-H*.24,r*.62,r*.5,0,0,Math.PI,true);x.fill();x.fillStyle='#b8862e';x.fillRect(X-r-.6,Y-H*.24,r*2+1.2,1.2);if(luz>0){x.globalCompositeOperation='lighter';x.globalAlpha=luz;x.drawImage(A.glow('#5affd8'),X-r*4,Y-H-r*4,r*8,r*8);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
{const dA=desDraw;desDraw=function(x,o,i,j,t){if(o<130||o>140)return dA(x,o,i,j,t);const X=i*16+8,Y=j*16+15;x.lineCap=x.lineJoin='round';
 if(o==135){const c='#4a5468';x.fillStyle='#0a0710';for(const a of[-6,-1,4])x.fillRect(X+a-.8,Y-25,3.4,25);for(const a of[-6,-1,4]){x.fillStyle=c;x.fillRect(X+a,Y-24,1.8,24);x.fillStyle='rgba(220,235,255,.35)';x.fillRect(X+a,Y-24,.6,24)}x.fillStyle='#0a0710';x.fillRect(X-8,Y-21,16,3.4);x.fillRect(X-8,Y-7,16,3.4);x.fillStyle=c;x.fillRect(X-8,Y-20.2,16,1.8);x.fillRect(X-8,Y-6.2,16,1.8);return}
 if(o==138){pg(x,[[X-10,Y+1],[X-10,Y-34],[X,Y-42],[X+10,Y-34],[X+10,Y+1]],'#2c1a18');pg(x,[[X-7.4,Y-1],[X-7.4,Y-32],[X+7.4,Y-32],[X+7.4,Y-1]],'#4a2c22');for(let k=0;k<6;k++){x.fillStyle='#120a0c';x.fillRect(X-5.4,Y-29+k*3.1,10.8,1.7)}x.fillStyle='#b8862e';x.fillRect(X-.7,Y-39.6,1.4,5);x.fillRect(X-2.2,Y-38.2,4.4,1.3);const me=P.hid&&P.hid.x==i&&P.hid.y==j;if(me){x.globalCompositeOperation='lighter';x.globalAlpha=.5+.2*Math.sin(t*3);x.drawImage(A.glow('#ffe9a8'),X-6,Y-30,12,8);x.globalAlpha=1;x.globalCompositeOperation='source-over'}return}
 if(o==140){for(const[a,h]of[[-6,30],[-1.6,42],[2.6,36],[6.4,24]])tuboD(x,X+a,Y,h,2.1,'#3f4a5c');return}
 const[li,lj]=naDread(X,Y)?locD(X,Y):[0,0];
 if(o==131){const k=TUBO[DP.TUB.findIndex(q=>q[0]==li)],H=[58,46,35,24][k],on=DR&&DR.tb&&DR.tb.i==li?clamp(1-(agora()-DR.tb.t)/1.6,0,1):0,fim=DR&&DR.s&&DR.s.tubos?.5:0;pg(x,[[X-9,Y+2],[X-8,Y-5],[X+8,Y-5],[X+9,Y+2]],'#3a2420');tuboD(x,X,Y-4,H,5.4-k*.5,'#4c5a70',Math.max(on,fim));return}
 if(o==132){pg(x,[[X-13,Y+1],[X-13,Y-31],[X+13,Y-31],[X+13,Y+1]],'#3a2a22');x.fillStyle='#d8c898';x.fillRect(X-11,Y-29,22,26);x.strokeStyle='#6a5a3a';x.lineWidth=.5;for(let k=0;k<4;k++){x.beginPath();x.moveTo(X-10,Y-24+k*5);x.lineTo(X+10,Y-24+k*5);x.stroke()}x.fillStyle='#8a1a2a';x.beginPath();x.arc(X+8,Y-6,1.6,0,TAU);x.fill();
  if(DR&&DR.s&&DR.s.part&&Math.hypot(P.x-X,P.y-Y)<74){const L=ordemD(DR.s),u=DR.ler?Math.floor((agora()-DR.ler-.25)/.62):-1;L.forEach((k,q)=>{ov(x,X-7.5+q*5,Y-9-k*5,2,1.5,u==q?'#d8482a':'#1a1018',0,-.3);x.strokeStyle=u==q?'#d8482a':'#1a1018';x.lineWidth=.7;x.beginPath();x.moveTo(X-5.8+q*5,Y-9-k*5);x.lineTo(X-5.8+q*5,Y-14-k*5);x.stroke();x.fillStyle='#8a1a2a';x.font='bold 4px serif';x.textAlign='center';x.fillText(ACR[q],X-7+q*5,Y-3.4)})}return}
 if(o==133){const s=DR&&DR.ar>.25?Math.sin(t*5)*.5+.5:0;pg(x,[[X-13,Y+2],[X-12,Y-5],[X+12,Y-5],[X+13,Y+2]],'#3a2420');for(let k=0;k<5;k++)ov(x,X,Y-7-k*(3.4+s*1.6),10-(k%2)*1.6,2.6,k%2?'#8a4a38':'#5a2c26');pg(x,[[X-11,Y-24-s*8],[X-10,Y-29-s*8],[X+10,Y-29-s*8],[X+11,Y-24-s*8]],'#6a4028');x.fillStyle='#ffcf6b';x.font='9px serif';x.textAlign='center';x.fillText('♪',X,Y-31-s*8);return}
 if(o==134){const a=DR&&DR.s&&DR.s.alav?.8:-.8;pg(x,[[X-7,Y+2],[X-6,Y-8],[X+6,Y-8],[X+7,Y+2]],'#4a4458');x.strokeStyle='#0a0710';x.lineWidth=4.4;x.beginPath();x.moveTo(X,Y-6);x.lineTo(X+Math.sin(a)*17,Y-6-Math.cos(a)*17);x.stroke();x.strokeStyle='#b8a890';x.lineWidth=2.4;x.stroke();ov(x,X+Math.sin(a)*17,Y-6-Math.cos(a)*17,3,3,'#c23a2a');return}
 if(o==139){const on=DR&&DR.s&&(DR.s.resp||lj&&li<20&&DR.s.perg);pg(x,[[X-12,Y+2],[X-10,Y-6],[X+10,Y-6],[X+12,Y+2]],'#4a4458');pg(x,[[X-8,Y-6],[X-7,Y-20],[X+7,Y-20],[X+8,Y-6]],'#5e5678');pg(x,[[X-11,Y-20],[X-10,Y-24],[X+10,Y-24],[X+11,Y-20]],'#7a7098');x.fillStyle=on?'#ffe9a8':'#b49aff';x.font='15px serif';x.textAlign='center';x.fillText(li<20?'?':'!',X,Y-26+Math.sin(t*2)*1.2);luzV(x,X,Y-30,on?'#ffe9a8':'#b49aff',.35+.15*Math.sin(t*2),20);return}
 if(o==130){for(const[a,h]of[[-25,46],[-20,58],[20,58],[25,46]])tuboD(x,X+a,Y,h,2.7,'#3f4a5c',.12+.08*Math.sin(t*1.4+a));pg(x,[[X-18,Y+1],[X-18,Y-34],[X-10,Y-48],[X+10,Y-48],[X+18,Y-34],[X+18,Y+1]],'#4a4458');pg(x,[[X-13,Y],[X-13,Y-32],[X-7,Y-42],[X+7,Y-42],[X+13,Y-32],[X+13,Y]],'#1a0c10');x.fillStyle='#050308';x.fillRect(X-10,Y-32,20,32);x.strokeStyle='#5a2a24';x.lineWidth=1.1;for(let k=0;k<5;k++){x.beginPath();x.moveTo(X-8+k*4,Y-28+k%2*4);x.lineTo(X-10+k*4,Y-14-k%3*3);x.stroke()}const b=Math.sin(t*.9)*.5+.5;luzV(x,X,Y-18,'#5affd8',.18+.3*b,30);return}
 if(o==137){const s=DR&&DR.s,v=s&&s.venc;pg(x,[[X-30,Y+3],[X-28,Y-9],[X+28,Y-9],[X+30,Y+3]],'#2c1a18');for(let k=0;k<13;k++){const a=(k-6)*4.5,h=86-Math.abs(k-6)*7+(k%2)*5;tuboD(x,X+a,Y-9,h,2.2,'#3f4a5c',v?0:.14+.12*Math.sin(t*1.3+k))}pg(x,[[X-22,Y-6],[X-22,Y-22],[X+22,Y-22],[X+22,Y-6]],'#4a2c22');for(let k=0;k<14;k++){x.fillStyle=k%3?'#e8dcc0':'#8a1a2a';x.fillRect(X-19.5+k*2.8,Y-13,2.2,6)}if(!v)luzV(x,X,Y-30,'#5affd8',.3+.15*Math.sin(t*1.7),44)}};
 const eB=evEnt;evEnt=function(ent,x,t){eB(ent,x,t);if(!DR||D)return;const m=DR.m,s=DR.s,f=DR.f;
 if(m)ent(m.x,m.y,()=>mob(x,'dread',m.x,m.y+4,t*2.1,{r:m.vx>0||!m.vx&&P.x>m.x,mv:m.par?0:1,h:m.par?84:78}),{r:26});
 if(s&&!s.licao){// dois bichos do outro lado da grade: um corre, o outro fica
  const[a,b]=munD(29,43),pn=f.f=='lgrito'||f.f=='lcorre';ent(a,b+3,()=>mob(x,'lebre',a,b+7,pn?0:t,{r:0}),{r:7});if(!DR.leb){const u=pn?Math.min(1,(f.f=='lcorre'?3.6:0)+agora()-f.t0):0,[c,e]=munD(36,43),X=c+(pn?Math.sin(t*7)*26:Math.sin(t*.8)*10);ent(X,e+3,()=>mob(x,'lebre',X,e+7,t*2,{r:Math.cos(t*(pn?7:.8))>0,mv:1}),{r:7})}}
}}
/* tela: anel de folego (sem palavras), velas e a proxima coisa a fazer */
{const hB=furtHud;furtHud=function(h,w,H,t){hB(h,w,H,t);if(!DR||!DR.s||D||UI.open||Cut.on)return;const s=DR.s,f=DR.f,u=agora()-f.t0;h.save();h.textAlign='center';
 for(let i=0,n=DP.velas(1+pessoasD().length);i<n;i++){const X=w/2-(n-1)*11+i*22,Y=64,on=i<s.velas;h.fillStyle='#130b16';h.fillRect(X-5,Y-1,10,18);h.fillStyle=on?'#f2e4c8':'#5a5464';h.fillRect(X-3.4,Y+.6,6.8,15);if(on){const k=Math.sin(t*9+i)*1.2;h.fillStyle='#ff9a2a';h.beginPath();h.ellipse(X+k*.3,Y-6,3.4,6.4,0,0,TAU);h.fill();h.fillStyle='#fff0a8';h.beginPath();h.ellipse(X+k*.3,Y-4.4,1.6,3.4,0,0,TAU);h.fill()}}
 // a folha aberta: altura de cada tubo e o acorde dele
 if(s.part&&!s.tubos&&!R.on&&naFolha()){const L=ordemD(s),X=w/2+70,Y=H*.3,on=DR.ler?Math.floor((agora()-DR.ler-.25)/.62):-1;h.fillStyle='#130b16ee';h.fillRect(X-3,Y-3,206,126);h.fillStyle='#d8c898';h.fillRect(X,Y,200,120);h.font='24px "Jersey 15",monospace';L.forEach((k,q)=>{const a=X+28+q*48,l=[76,60,45,31][k];h.fillStyle=q<s.seq?'#7a9a6a':on==q?'#d8482a':'#3a2a22';h.fillRect(a-8,Y+88-l,16,l);h.fillStyle='#d8c898';h.fillRect(a-5,Y+88-l*.3,10,3);h.fillStyle='#5a1420';h.fillText(ACR[q],a,Y+111)})}
 // barulho que voce fez: enche com nota errada, esvazia tocando limpo
 if(s.licao&&!s.final&&((DR.rd||0)>.03||R.on)){const k=DR.rd||0,X=w/2-46,Y=88;h.fillStyle='#130b16cc';h.fillRect(X-3,Y-3,98,11);h.fillStyle=k>.7?'#ff4a3a':k>.4?'#ffb45a':'#8fe3c8';h.fillRect(X,Y,92*k,5);h.font='15px "Jersey 15",monospace';h.lineWidth=3;h.strokeStyle='#130b16';h.strokeText('barulho',w/2,Y+20);h.fillStyle='#cbb8d0';h.fillText('barulho',w/2,Y+20)}
 const pu=f.f=='puxa'||f.f=='lpuxa',gr=f.f=='grito'||f.f=='lgrito',co=f.f=='corre'||f.f=='lcorre',qu=f.f=='quieto';
 if(pu||gr||co||qu){const k=clamp(u/f.d,0,1),c=pu?'#8fe3ff':gr?'#ffb45a':co?'#ff4a3a':'#5affd8',al=pu?k*.3:gr?.22:co?.3:.26*(1-k),g=h.createRadialGradient(w/2,H/2,H*(pu?.7-.25*k:.42),w/2,H/2,H*.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);h.globalAlpha=al;h.fillStyle=g;h.fillRect(0,0,w,H);h.globalAlpha=1;
  const X=w/2,Y=140,R1=20;h.lineWidth=8;h.strokeStyle='#130b16cc';h.beginPath();h.arc(X,Y,R1,0,TAU);h.stroke();h.lineWidth=5;h.strokeStyle=c;h.beginPath();h.arc(X,Y,R1,-Math.PI/2,-Math.PI/2+TAU*(pu?k:1-k));h.stroke();h.fillStyle=c;if(pu||gr){const q=pu?4+k*8:12-k*2+Math.sin(t*40)*1;h.beginPath();h.ellipse(X,Y,q*.8,q,0,0,TAU);h.fill();h.fillStyle='#130b16';h.beginPath();h.ellipse(X,Y,q*.4,q*.62,0,0,TAU);h.fill()}else{h.beginPath();h.moveTo(X-11,Y);h.quadraticCurveTo(X,Y-10,X+11,Y);h.quadraticCurveTo(X,Y+10,X-11,Y);h.fill();h.fillStyle='#130b16';h.beginPath();h.arc(X,Y,3.6,0,TAU);h.fill()}}
 const o=objD();if(o){h.font='19px "Jersey 15",monospace';h.lineWidth=4;h.strokeStyle='#130b16';h.strokeText(o,w/2,H-150);h.fillStyle='#d8ccb8';h.globalAlpha=.85;h.fillText(o,w/2,H-150)}h.restore()}}
const naFolha=()=>{const[x,y]=munD(...DP.PART);return Math.hypot(P.x-x,P.y-y)<62};
function objD(){const s=DR.s;if(!s.licao||R.on)return'';const d=pessoasD().length;if(!s.part)return'Uma folha na parede, na sala do oeste. Aprenda o verso.';if(!s.tubos)return'Leve os acordes aos quatro tubos do leste, na ordem da folha · '+ACR.map((c,i)=>i<s.seq?'✓':c).join(' ');if(!s.alav)return d?'Um toca a subida no fole, o outro passa pela grade':'O fole guarda ar por alguns segundos. Toque a subida e corra.';if(!s.final)return s.perg?'Responda no altar do leste, de ouvido':'O refrão começa no altar do oeste';return s.venc?'':'O salão está aberto. Falta a música inteira.'}
