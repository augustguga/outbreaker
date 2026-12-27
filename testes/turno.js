// Testes da maquina de turno. Rode com: node testes/turno.js
Object.assign(globalThis,require('../js/balance.js'));const{Turno,durMel,poseDe}=require('../js/turno.js');
let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log((c?'PASSOU ':'FALHOU ')+n)};const N=()=>{const t=new Turno();t.vai('resolve');return t};
{const t=N(),n=t.abre('defende',['a','b'],0,1000);T('aceita resposta do turno',t.recebe(n,'a',90));T('nao aceita duas vezes',!t.recebe(n,'a',100)&&t.r.a==90);T('nao aceita quem nao foi chamado',!t.recebe(n,'x',100));T('espera quem falta',!t.pronto(500));const o=t.fecha(BAL.turno.regular);T('quem faltou fica Regular',o.b==45&&BAL.grade[gradeOf(o.b)].n=='Regular');
 T('resposta depois de fechar cai fora',!t.recebe(n,'b',100));const m=t.abre('defende',['a','b'],2000,1000);T('resposta atrasada nao entra no turno seguinte',!t.recebe(n,'b',100)&&t.recebe(m,'b',70))}
{const t=N();t.abre('defende',['a','b'],0,1000);T('prazo libera a banda',t.pronto(1000));T('queda libera na hora',(()=>{const q=N(),n=q.abre('defende',['a','b'],0,1000);q.recebe(n,'a',80);return q.pronto(1,i=>i!='b')})())}
{const t=N();t.abre('escolhe',['a'],0,10);T('escolhe vai para toca',t.vai('toca'));T('toca nao volta para escolhe',!t.vai('escolhe'));T('fim nao reabre',t.vai('resolve')&&t.vai('fim')&&t.abre('defende',['a'],0,1)==0)}
T('duracao cobre o andamento mais lento',durMel(78,2)>10*60000/47);
T('poses por prioridade',poseDe({ko:1,toca:1})=='land'&&poseDe({golpe:1,toca:1})=='hurt'&&poseDe({toca:1})=='play'&&poseDe({})=='idle');
console.log(`\n${ok} passaram, ${bad} falharam`);process.exit(bad?1:0);
