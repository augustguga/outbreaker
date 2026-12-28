'use strict';
/* ================= FORMA: dois compassos viram uma frase de oito, diferente em cada fase da luta. Sem som, para testar =================
   Notas em grau.duracao; a soma de um compasso e sempre 16. */
const FRS={
 le:b=>b.trim().split(/\s+/).map(w=>{const m=w.match(/^(-?\d+|-)\.(\d+)$/);return[m[1]=='-'?null:+m[1],+m[2]]}),
 esc:n=>n.map(([g,d])=>(g==null?'-':g)+'.'+d).join(' '),
 // sobe ou desce a frase inteira, sem sair de 0 a 9
 sobe:(n,k)=>n.map(([g,d])=>[g==null?g:lim9(g+k),d]),
 // espelho: o que subia desce
 vira:n=>{const c=n.filter(q=>q[0]!=null).map(q=>q[0]),e=Math.max(...c)+Math.min(...c);return n.map(([g,d])=>[g==null?g:lim9(e-g),d])},
 // de tras para a frente nas alturas, mesmo ritmo
 volta:n=>{const g=n.map(q=>q[0]).reverse();return n.map((q,i)=>[g[i],q[1]])},
 // nota longa ganha uma vizinha
 orna:n=>n.flatMap(([g,d])=>g!=null&&d>=8?[[g,d/2],[lim9(g+1),d/4],[g,d/4]]:g!=null&&d==4?[[g,2],[lim9(g+2),2]]:[[g,d]]),
 // pedal: a tonica martela entre as notas
 pedal:n=>n.flatMap(([g,d])=>g!=null&&d>=4&&g?[[g,d/2],[0,d/2]]:[[g,d]]),
 // termina em casa
 cad:n=>{const o=[];let s=0;for(const q of n){if(s+q[1]>8)break;o.push(q);s+=q[1]}if(s<8)o.push([1,8-s]);return[...o,[0,8]]}};
const lim9=g=>g<0?g+7:g>9?g-7:g;
/* fase 0: apresenta e responde; 1: sobe, enfeita e inverte; 2: martela a tonica */
function forma(mel,fase=0){const A=FRS.le(mel[0]),B=FRS.le(mel[1]||mel[0]),F=FRS,L=[
 [A,B,F.sobe(A,2),F.volta(B),F.vira(A),F.sobe(B,2),F.volta(A),F.cad(A)],
 [F.sobe(A,1),F.orna(B),F.vira(A),F.sobe(B,3),F.orna(A),F.vira(B),F.sobe(F.volta(A),2),F.cad(B)],
 [F.pedal(A),F.sobe(B,1),F.pedal(F.sobe(A,3)),F.orna(F.vira(B)),F.pedal(F.volta(A)),F.sobe(A,4),F.pedal(F.orna(B)),F.cad(F.orna(A))]][fase];const o=[];for(const q of L){let s=F.esc(q),n=1;while(o.includes(s)&&n<7)s=F.esc(F.sobe(q,n++));o.push(s)}return o}
if(typeof module!='undefined')module.exports={forma,FRS};
