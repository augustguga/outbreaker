'use strict';
/* ================= SIMPLES: HUD de jogo antigo =================
   Barra sem numero, icone no lugar de frase. O numero aparece quando voce passa o mouse. O que muda avisa e some. */
{const MIC2=['char','inv','les','map','menu'],e0=UI.enter;for(let i=MICRO.length-1;i>=0;i--)if(!MIC2.includes(MICRO[i][0]))MICRO.splice(i,1);MICRO.find(m=>m[0]=='les')[1]='Música';
UI.enter=function(){e0.call(this);const h=$('#hudui'),o=h.querySelector('.obl');o.insertAdjacentHTML('afterbegin','<b class="sel" aria-hidden="true">!</b>');o.onclick=()=>{OB=tick+12};h.insertAdjacentHTML('beforeend','<div id="astro" data-tip="|"><svg viewBox="0 0 24 24" width="26" height="26"><g class="so"><circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4.200 4.200l2.800 2.800M17 17l2.800 2.800M19.800 4.200L17 7M7 17l-2.800 2.800"/></g><path class="lu" d="M16 3a9 9 0 1 0 5 13A8 8 0 0 1 16 3z"/></svg></div><div id="lugar"></div>');lg='';tx='';OB=tick+10};
let OB=0,tx='',lg='',lt=0;
const h0=UI.hud;UI.hud=function(){h0.call(this);if(!P||!$('#astro'))return;const t=$('#hd').textContent.split(' · '),L=t.filter(s=>s&&!/^Dia |^\d\dh$|^tocha |pontos$|^Lua de Sangue$/.test(s))[0]||'',hr=(WM.data.time*24+6)%24,di=hr>=6&&hr<18.5,dun=inDun(P.y>>4);
 if(L!=lg){if(lg||L){const e=$('#lugar');e.textContent=L;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}lg=L}
 const A0=$('#astro'),u=di?(hr-6)/12.5:((hr-18.5+24)%24)/11.5,an=Math.PI*(1-u);A0.className=(di?'dia':'noite')+(blood()?' sangue':'')+(dun?' dun':'');A0.style.setProperty('--ax',(Math.cos(an)*118).toFixed(1)+'px');A0.style.setProperty('--ay',(-Math.sin(an)*118).toFixed(1)+'px');A0.dataset.tip='Dia '+WM.data.day+'|'+String(Math.floor(hr)).padStart(2,'0')+'h'+(blood()?', Lua de Sangue':'');
 const o=$('#ho').textContent;if(o!=tx){tx=o;OB=tick+(buildSel?1e6:11)}const q=$('.obl');if(q)q.classList.toggle('fec',tick>OB&&!buildSel);
 const c=$('[data-p=char]');if(c)c.classList.toggle('tem',!!(P.d.pts||P.d.apts));const n=$('#hc');if(n)n.textContent=P.d.coins;$('#s2').textContent=Math.ceil(P.d.san)+'/100'};
setInterval(()=>{if(running&&P&&!D){const q=$('.obl');if(q)q.classList.toggle('fec',tick>OB&&!buildSel)}},500);
/* sentado no fogo, nada de olho, aviso nem barulho na tela */
const fH=furtHud;furtHud=function(...a){if(P&&P.sit&&P.sit.fire&&!D)return;fH(...a)};
/* luta: fraqueza vira icone, estado so aparece quando existe */
const t0=tela;let sg='';tela=function(...a){const r=t0.apply(this,a);const f=$('#dlf');if(f&&D){const t=foes().find(q=>q.hp>0)||foes()[0];if(t){const k=[...(t.wk||'')].join('')+(foes().length>1?vivos().length+'/'+foes().length:'');if(k!=sg||!f.querySelector('i')&&t.wk){sg=k;f.innerHTML=(foes().length>1?`<small>${vivos().length}/${foes().length}</small>`:'')+[...(t.wk||'')].filter(z=>EL[z]&&z!='n').map(z=>`<i class="fra" style="--c:${EL[z][1]}" data-ic="ess${z}" data-sz="26" data-tip="Fraco contra ${EL[z][0]}|Poderes de ${EL[z][0]} ferem mais."></i>`).join('');UI.icons(f)}else f.querySelectorAll('i').length||0;const s=$('#dls');if(s){const e=[D.par>0?'paralisado':'',t.ab>0?'guarda quebrada':''].filter(Boolean).join(' · ');if(s.textContent!=e)s.textContent=e}}}return r}}
