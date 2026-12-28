'use strict';
/* ================= AFINACOES ANTIGAS: Drop D e DADGAD, por escolha. Nada no jogo pede isso =================
   A melodia e a mesma nota; so muda onde ela mora no braco. As cordas soltas viram bordao em Re. */
const AFIN=[{n:'Padrão',d:'Mi Lá Ré Sol Si mi',o:OPEN,s:STR,l:INS.g.l},
 {n:'Drop D',d:'Baixe a 6ª corda de Mi para Ré',o:[38,45,50,55,59,64],s:['6ª Ré',...STR.slice(1)],l:['Ré',...INS.g.l.slice(1)]},
 {n:'DADGAD',d:'Ré Lá Ré Sol Lá Ré: 6ª, 2ª e 1ª descem um tom',o:[38,45,50,55,57,62],s:['6ª Ré',STR[1],STR[2],STR[3],'2ª Lá','1ª Ré'],l:['Ré','Lá','Ré','Sol','Lá','ré']}];
// so fora das licoes, que ensinam as formas da afinacao padrao
const afinaR=r=>PF.afin&&r&&(r.inst=='g'||r.inst=='a')&&r.o&&r.o.song&&!r.o.estudo?AFIN[PF.afin]:null;
function reafina(n,r){const A=afinaR(r);if(!A)return;if(n.chord){const f=INS[r.inst].c[n.chord].f,i=f.findIndex(q=>q>=0);n.midi=OPEN[i]+f[i];n.str=i;delete n.chord}
 let b=null;A.o.forEach((o,i)=>{const c=n.midi-o;if(c<0||c>9)return;const p=c+(i==n.str?-.5:0)+(c>5?3:0);if(!b||p<b[0])b=[p,i,c]});if(b){n.str=b[1];n.fret=b[2]}}
for(const k of['g','a'])for(const q of['s','l']){const v=INS[k][q];Object.defineProperty(INS[k],q,{get:()=>{const A=typeof R!='undefined'&&R.on?afinaR(R):null;return A?A[q]:v}})}
UI.act.afin=k=>{PF.afin=+k;prefs();UI.re()};
if(typeof module!='undefined')module.exports={AFIN,reafina};
