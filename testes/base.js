// contador comum dos testes
let ok=0,ruim=0;const t=(n,c)=>{c?ok++:(ruim++,console.log('FALHOU',n))};
module.exports={t,fim(n){console.log(n+': '+ok+' passaram, '+ruim+' falharam');process.exitCode=ruim?1:0}};
