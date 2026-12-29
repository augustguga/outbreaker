// node testes/cidade2.js: as pecas pintadas que ficaram, e o que e preciso para nao engasgar continua la
const fs=require('fs'),R=__dirname+'/../',{ATC}=require(R+'js/atlas2.js');let ok=0,er=0;const t=(n,c)=>{c?ok++:(er++,console.log('FALHOU',n))};
const L=(f)=>fs.readFileSync(R+f,'utf8');
for(const k of['dirge','vesper','goela','cortume','espiral','fonte','mural','poste','banco','poco','barril','vaso','carroca','caixas',...[0,1,2,3,4].flatMap(n=>['mf'+n,'mv'+n])])t('peca '+k,ATC[k]);
const A=Object.entries(ATC);for(const[k,a]of A){t('cabe '+k,a[0]>=0&&a[0]+a[2]<=2048);for(const[q,b]of A)if(q>k)t(`${k} e ${q} separados`,a[0]+a[2]<=b[0]||b[0]+b[2]<=a[0]||a[1]+a[3]<=b[1]||b[1]+b[3]<=a[1])}
for(const f of['cidade','calcada'])t('arquivo '+f,fs.statSync(R+'assets/'+f+'.webp').size<1.2e6);
const r=L('js/render.js');t('a nitidez nao apaga o chao',!/function resize\(\)\{[^\n]*c\.img=null/.test(r));t('chao pintado aos poucos',/pinta=function\*/.test(r)&&/W\.adianta\(/.test(r));
console.log(`cidade2: ${ok} passaram, ${er} falharam`);process.exit(er?1:0);
