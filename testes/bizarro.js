// transformacoes e golpes: node testes/bizarro.js. Cada monstro tem o seu ataque, o seu corpo final e a sua frase
const{G}=require('./conteudo.js'),{t,fim}=require('./base');const BZ=G('BZ'),TELA=G('TELA'),K=Object.keys(G('ARR'));
const dif=(n,L)=>t(n+': '+new Set(L).size,new Set(L).size==K.length);t('60 monstros mudam',K.length==60&&K.every(k=>BZ[k]));
for(const k of K){const b=BZ[k]||{};t(k,typeof b.m=='function'&&typeof b.g=='function'&&b.n&&b.n.length<50&&!!TELA[(b.tl||'').split(':')[0]])}
dif('frases diferentes',K.map(k=>BZ[k].n));dif('corpos diferentes',K.map(k=>String(BZ[k].m)));dif('golpes diferentes',K.map(k=>String(BZ[k].g)));
t('ninguem usa a espiral do HYPNOGOAT',K.every(k=>!/ESPV|ESPC|hue|espiral/.test(String(BZ[k].m)+BZ[k].g)));t('telas variadas: '+Object.keys(TELA).length,Object.keys(TELA).length>25);
fim('bizarro');
