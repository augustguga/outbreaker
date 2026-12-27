'use strict';
/* ================= TURNO: quem pode responder, ate quando, e que pose isso da =================
   Sem tela e sem rede. Cada pedido tem um numero; resposta de outro numero e descartada. */
if(typeof require!='undefined'&&typeof BAL=='undefined')Object.assign(globalThis,require('./balance.js'));
const FASE={entra:['resolve','fim'],resolve:['escolhe','defende','resolve','fim'],escolhe:['toca','resolve','fim'],toca:['resolve','fim'],defende:['resolve','fim'],fim:[]};
class Turno{
 constructor(){this.n=0;this.fase='entra';this.ids=[];this.r={};this.t1=0}
 vai(f){if(!FASE[this.fase].includes(f))return false;this.fase=f;return true}
 // abre um pedido: quem deve responder e o prazo em ms do relogio
 abre(f,ids,agora,ms){if(this.fase!='resolve')this.vai('resolve');if(!this.vai(f))return 0;this.ids=[...ids];this.r={};this.t1=agora+ms;return++this.n}
 // so vale a primeira resposta, do numero certo, de quem foi chamado
 recebe(n,id,v){if(n!==this.n||!this.ids.includes(id)||id in this.r||this.fase=='resolve'||this.fase=='fim')return false;this.r[id]=v;return true}
 falta(vivo=()=>true){return this.ids.filter(i=>!(i in this.r)&&vivo(i))}
 pronto(agora,vivo){return agora>=this.t1||!this.falta(vivo).length}
 // fecha o pedido; quem faltou recebe o valor padrao
 fecha(padrao){const o={};for(const i of this.ids)o[i]=i in this.r?this.r[i]:padrao;this.vai('resolve');return o}
}
// tempo que uma melodia leva no andamento mais lento permitido
const durMel=(bpm,bars,tempo=BAL.turno.tempoMin)=>(BAL.turno.conta+bars*4)*60000/Math.max(44,bpm*tempo)+300;
/* pose de combate de cada um: a ordem e a prioridade. A etapa 4 troca so o nome da direita */
const POSES=[[q=>q.ko,'land'],[q=>q.golpe,'hurt'],[q=>q.toca,'play'],[q=>q.ordem,'ordem'],[q=>q.vence,'cheer'],[()=>1,'idle']];
const poseDe=q=>POSES.find(p=>p[0](q))[1];
if(typeof module!='undefined')module.exports={Turno,FASE,durMel,poseDe};
