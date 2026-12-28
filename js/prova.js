'use strict';
/* ================= SALA DE PROVA: so em ?prova. Toca as lutas de js/shows.js com um musico de mentira; nada e gravado ================= */
{const PV={k:'gorge',niv:0,fim:null};
/* ---------- comeco, fim e menu ---------- */
PALCO.solo=PV.k;{const uA=update;update=function(dt){mobs=[];if(D)return uA(dt);tick+=dt;shake=Math.max(0,shake-dt*30);parts=parts.filter(p=>(p.l-=dt)>0)};
 const fcA=fecha;fecha=function(){fcA();setTimeout(()=>{if(!D)menuP()},60)};endWin=function(){PV.fim={v:1,k:PV.k}};die=function(){PV.fim={v:0,k:PV.k};P.d.hp=stats().hp}}
Trk.want=()=>'intro';
function lutaP(){const S=SHOW[PV.k],d=P.d,i=d.inst;PV.fim=null;d.hp=stats().hp;d.san=100;d.sang=0;d.inv.pocao=2;d.inv.bandagem=2;d.inv.tonico=1;d.inv.fumaca=0;let v=0;if(PV.niv==2)while(BAL.dom(v)<9)v+=50;d.dom[i]=v;d.adp[i]=PV.niv?4:0;pvE.hidden=true;Au.init();startDuel({id:'pv',k:PV.k,lvl:6,x:P.x+110,y:P.y,name:S.n})}
const pvE=document.createElement('div');pvE.id='pv';pvE.hidden=true;document.body.append(pvE);
const NIVN=['Iniciante','Médio','Avançado'];
function menuP(){if(!running)return;pvE.hidden=false;pvE.className='';const S=SHOW[PV.k],f=PV.fim;
  pvE.innerHTML=`<section class="mad pvm"><h1>${f?f.v?'Você venceu '+S.n:S.n+' ganhou desta vez':'Sala de prova'}</h1>${f&&f.v?`<div class="pvt"><h2>O que você acabou de tocar</h2>${S.teor.map(q=>`<p><b>${q[0]}.</b> ${q[1]}</p>`).join('')}</div>`:f?'<p>Tente de novo no mesmo nível ou baixe um degrau. A música é a mesma, só muda a quantidade de notas.</p>':'<p>Escolha um monstro e toque. Nada aqui mexe no seu progresso.</p>'}
 ${f&&f.v?'':`<div class="pvc">${Object.values(SHOW).map(q=>`<button data-m="${q.k}" class="${q.k==PV.k?'on':''}" style="--c:${q.cor[0]}"><b>${q.n}</b><span>${q.medo}</span></button>`).join('')}</div><div class="pvd"><p><b>${S.peca}</b></p><p>${S.poder}.</p></div>`}
 <div class="seg">${['g','a','u','d'].map(k=>`<button data-i="${k}" class="${P.d.inst==k?'on':''}">${INM[k][0]}</button>`).join('')}</div><div class="seg">${NIVN.map((n,i)=>`<button data-n="${i}" class="${PV.niv==i?'on':''}">${n}</button>`).join('')}</div>
 <div class="pvb"><button data-x="luta" class="ouro">${f?'Tocar de novo':'Lutar com '+S.n}</button>${f?'<button data-x="volta">Outros monstros</button>':''}<button data-x="ins">Conectar instrumento</button><button data-x="sair">Ir para o jogo</button></div></section>`}
pvE.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=b.dataset;Au.init();Au.fx('ui');
 if(q.m){PV.k=q.m;PALCO.solo=PV.k;PALCO.gol=tick+1.1;grunhe({k:q.m,x:P.x+80,y:P.y},'viu',{perto:1,v:.8});return menuP()}if(q.i){P.d.inst=q.i;In.inst=q.i;return menuP()}if(q.n){PV.niv=+q.n;return menuP()}
 if(q.x=='luta')return lutaP();if(q.x=='volta'){PV.fim=null;return menuP()}if(q.x=='sair')return void(location.href=location.pathname);
 if(q.x=='ins'){pvE.hidden=true;UI.show('inst');const v=setInterval(()=>{if(!UI.open){clearInterval(v);if(!D)menuP()}},200);return}
};
addEventListener('keydown',e=>{if(D||UI.open||pvE.hidden)return;e.stopImmediatePropagation()},true);
// personagem e mundo de mentira: nenhuma gravacao sai daqui
UI.abre=UI.home=async function(){const g=LS.set;LS.set=(k,v)=>k=='prefs'?g.call(LS,k,v):true;LS.del=()=>{};for(const f of['saveChar','saveWorld','connect','send','leave'])Net[f]=async()=>({});Net.loadEdits=async()=>({});Net.list=()=>[];Net.user=Net.user||{id:'prova',name:'Prova'};const ch=newChar('Você','g',CLS.guerreiro?'guerreiro':Object.keys(CLS)[0],{});Object.assign(ch.data,{lvl:6,intro:1,step:99});document.body.classList.add('prova');await enter(ch,{id:'prova',name:'Prova',seed:4242,code:'PROVA0',data:{time:.7,day:2}});Cut.on&&Cut.end();UI.close();$('#screen').innerHTML='';$('#screen').hidden=true;P.d.hp=stats().hp;pede(Object.keys(SHOW).flatMap(k=>[k,k+'2']));fd=0;menuP()};
}
