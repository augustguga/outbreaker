'use strict';
/* ================= MARCOS: um por regiao, nos mundos novos. Sao vistos de longe, entram no mapa e dao onde se firmar ================= */
Object.assign(OBJ,{200:{s:1,des:1,n:'Marco',l:[120,'#ffd89a']},201:{s:1,mudo:1,n:'Marco'}});
const MARC={0:{n:'A Árvore dos Votos',h:123,c:'#ffb45a',t:'Cada fita é um pedido de quem saiu e quis voltar. As velas ainda queimam.'},
 1:{n:'O Pranteador',h:130,c:'#8fc8d8',t:'O rosto não foi esculpido. Os mais velhos dizem que ele apareceu na casca numa noite só.'},
 2:{n:'A Casa nas Raízes',h:120,c:'#ffa04a',t:'A mesa está posta para três. Há barro fresco na soleira.'},
 3:{n:'O Primeiro Caçado',h:97,c:'#ffd8a0',t:'Morreu sentado, de costas para o que o matou. Ninguém soube que bicho era.'},
 4:{n:'O Cavaleiro que Ficou',h:100,c:'#9ad8ff',t:'Ele mandou os outros irem na frente. O gelo chegou antes do dia.'},
 5:{n:'O Coração Alheio',h:105,c:'#ff4a4a',t:'Bate devagar. Quando você prende o ar, ele também para.'},
 6:{n:'A Torre de Chapéu',h:115,c:'#8a9aff',t:'Tem luz nas janelas. São pequenas demais para gente.'},
 7:{n:'O Espinho',h:128,c:'#c08aff',t:'Encoste a mão: está morno. Alguma coisa respira do outro lado.'},
 9:{n:'A Que Não Toca',h:113,c:'#ffe0a8',t:'Ela segura o sino para que ele não soe. O metal está gasto no lugar dos dedos.'}};
const marcoB=(x,y)=>{const r=W.reg&&W.reg.em(x,y);return MARC[r?r.b:0]?r.b:0},marcoN=(x,y)=>MARC[marcoB(x,y)].n,mrcK=(x,y)=>WM.id+':'+x+','+y;
window.marcoN=marcoN;
window.marcosV=()=>{const o=[],m=P.d.mrc||{};for(const k in m){const q=m[k];if(Array.isArray(q)&&k.startsWith(WM.id+':')&&MARC[q[2]])o.push({k:'marco',x:q[0],y:q[1],n:MARC[q[2]].n,s:bName(q[2])+'. Um lugar que não muda.',g:1,ok:0})}return o};
function veMarco(x,y){const b=marcoB(x,y),M=MARC[b],d=P.d,k=mrcK(x,y);d.mrc??={};const novo=!d.mrc[k];if(novo){d.mrc[k]=[x,y,b];UI.big(M.n);Au.fx('lvl');addXp(30);d.san=Math.min(100,d.san+20);UI.toast('Marco no mapa. Você respira melhor.','#ffd27a');save()}UI.toast(M.t,'#efe2c8')}
{const u=usaDes;usaDes=function(x,y,o){return o==200?veMarco(x,y):u(x,y,o)};
 const g0=desDraw;desDraw=function(x,o,i,j,t){if(o!=200)return g0(x,o,i,j,t);const b=marcoB(i,j),M=MARC[b],n='w_m'+b,X=i*16+8,Y=j*16+15;sombraQ(x,X,Y-1,38);if(!ATLAS[n])return;const a=ATLAS[n],h=M.h,w=h*a[2]/a[3],tr=P.y<Y-2&&P.y>Y-h*.9&&Math.abs(P.x-X)<w*.42;c_fade(i,j,tr);const f=fades.get(i+','+j)||0;
  x.globalAlpha=1-f*.6;x.drawImage(A.px(n,h*SC*cam.z),X-w/2,Y-h,w,h);x.globalAlpha=1;const k=night();if(k>.1)brilhaQ(x,M.c,X,Y-h*.3,44,44,(.3+.08*Math.sin(t*2+i))*k)}}
/* cada mundo guarda onde voce estava e o que voce descobriu nele. O personagem leva nivel, mochila e musicas para qualquer um */
const DOMUNDO=['x','y','spawn','seen','crypts','built','back','ptv','cvn'];
function trocaMundo(d,id){const de=d.lastWorld,g={};if(!de||de==id)return 0;d.mws??={};for(const k of DOMUNDO)if(d[k]!==undefined)g[k]=d[k];g.t=Date.now();d.mws[de]=g;
 const s=d.mws[id]||{};delete d.mws[id];for(const k of DOMUNDO)delete d[k];Object.assign(d,{x:0,y:3,spawn:[0,3],seen:[],crypts:{},built:{}},s);delete d.t;
 // guarda os quatro ultimos, para o save nao crescer sem fim
 const L=Object.keys(d.mws).sort((a,b)=>(d.mws[b].t||0)-(d.mws[a].t||0));for(const k of L.slice(4))delete d.mws[k];d.lastWorld=id;return 1}
if(typeof enter=='function'){const e0=enter;enter=async function(ch,wm){trocaMundo(ch.data,wm.id);return e0(ch,wm)}}
