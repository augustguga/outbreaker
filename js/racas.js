'use strict';
/* ================= RACAS =================
   A classe manda no jogo. A raca e aparencia e UMA passiva pequena, que so aparece numa situacao: nenhuma mexe em dano, vida ou cura.
   A raca vem do corpo escolhido (GNT[k].r), entao nada muda no formato do personagem salvo: quem ja existe e humano.
   ps: soma numa chave que as habilidades ja usam. xp, mina, ouro: tratadas logo abaixo. */
const RACA={
 humano:{n:'Humano',g:'Humana',d:'Ficaram quando todo mundo foi embora. Ninguém sabe se é coragem ou teimosia.',p:'Aprendiz',pd:'Ganha 5% a mais de experiência.',xp:1.05},
 elfo:{n:'Elfo',g:'Elfa',d:'Viveram na copa até a copa começar a responder. Agora pisam no chão como quem pede licença.',p:'Pé de musgo',pd:'Faz 15% menos barulho ao andar.',ps:{passo:.15}},
 anao:{n:'Anão',g:'Anã',d:'Cavaram fundo e ouviram batidas do outro lado. Taparam o túnel e subiram com as ferramentas.',p:'Olho de veio',pd:'Ao quebrar pedra e minério, 25% de chance de tirar mais um.',mina:.25},
 sapo:{n:'Homem-sapo',g:'Mulher-sapo',d:'Gente do brejo. Coaxavam em coro toda noite, até a noite em que algo coaxou de volta.',p:'Peito fundo',pd:'Prende a respiração por 30% mais tempo, escondido ou debaixo da água.',ps:{folego:.3}},
 lagarto:{n:'Homem-lagarto',g:'Mulher-lagarto',d:'Trocam de pele uma vez por ano. Guardam as antigas, para lembrar quem eram.',p:'Escama fechada',pd:'Os ferimentos sangram por 40% menos tempo.',ps:{sang:.4}},
 duende:{n:'Duende',g:'Duende',d:'Sabem o preço de tudo que os mortos deixaram. Dizem que é herança, só que adiantada.',p:'Bolso fundo',pd:'Acha 10% mais moedas nos monstros vencidos.',ouro:.1}},
 RACK=Object.keys(RACA);
/* corpos novos: saem do mesmo forno dos quatro primeiros (ferramentas/gente/ps1.py) */
for(const k of GNK)GNT[k].r='humano';
Object.assign(GNT,{hua:{n:'Ruiva',b:'g0',r:'humano',f:1,c:['#3c4636','#4a2a2c','#2e3a4a']},elf:{n:'Elfa',b:'g1',r:'elfo',f:1,c:['#34463c','#3a3450','#4a3430']},ano:{n:'Anão',b:'n0',r:'anao',c:['#4a3626','#4a2428','#33404a']},sap:{n:'Homem-sapo',b:'n0',r:'sapo',c:['#4a3c30','#34424a','#3c3450']},lag:{n:'Homem-lagarto',b:'d0',r:'lagarto',c:['#3c3028','#54282a','#2c3a48']},due:{n:'Duende',b:'d2',r:'duende',c:['#3e2e3a','#3a4030','#5a3424']}});
for(const k of Object.keys(GNT))if(!GNK.includes(k)){GNK.push(k);for(let c=0;c<3;c++){const B=CHR[GNT[k].b]||CHR.d0;CHR['#'+k+c]={...B,n:'',hs:1.18,lk:1.06,base:CHR[GNT[k].b]?GNT[k].b:'d0',top:GNT[k].c[c]}}}
const racaDe=l=>GNT[quemE(l)[0]].r,nRaca=l=>{const g=GNT[quemE(l)[0]],r=RACA[g.r];return g.f?r.g:r.n},racaP=()=>P?RACA[racaDe(P.d.look)]:RACA.humano;
/* ---------- as passivas ---------- */
{const h=heroUnit;heroUnit=function(d,...a){const u=h.call(this,d,...a),r=d&&d.look&&RACA[racaDe(d.look)];if(r&&r.ps&&u&&u.ps)for(const k in r.ps)u.ps[k]=(u.ps[k]||0)+r.ps[k];return u};
 const x=addXp;addXp=function(n){return x(n*(racaP().xp||1))};
 const b=bonusDrop;bonusDrop=function(o,bi){const r=b(o,bi),m=racaP().mina,k={3:'pedra',4:'cobre',5:'ferro'}[o];if(m&&k&&Math.random()<m)r.push([k,1]);return r};
 const e=endWin;endWin=function(...a){const c=P.d.coins,r=e(...a),g=racaP().ouro,n=Math.round((P.d.coins-c)*(g||0));if(n>0)P.d.coins+=n;return r}}
