// node testes/mundo2.js: chao do mundo aberto
const fs=require('fs'),R=__dirname+'/../';let ok=0,er=0;const t=(n,c)=>{c?ok++:(er++,console.log('FALHOU',n))};
const s=fs.readFileSync(R+'js/mundo2.js','utf8'),r=fs.readFileSync(R+'js/render.js','utf8'),h=fs.readFileSync(R+'index.html','utf8');
t('imagem do chao existe e e leve',fs.statSync(R+'assets/chao.webp').size<6e5);t('carregado depois do atlas',h.indexOf('mundo2.js')>h.indexOf('cidade2.js')&&h.includes('mundo2.js'));
t('sem sorteio solto: o chao e igual para a dupla e entre pedacos',!/Math\.random/.test(s));t('todas as bordas usam coordenada do mundo',/hash2\(cx0\*96\+i,cy0\*96\+j,k\)/.test(s));
const M=s.match(/const RELVA=(\{.*?\}),GRAO=(\{.*?\});/),a=eval('('+M[1]+')'),b=eval('('+M[2]+')');for(const g of[1,2,3,4,5,6,9,10,12,13])t('chao '+g+' tem borda',(a[g]||b[g]||[]).length>2);
const T=eval('('+s.match(/TONS=(\{.*?\});/)[1]+')');for(const k in T)for(const f of T[k])t('tom '+f,f==''||/^hue-?\d+$/.test(f)||/^f:([a-z-]+\([\d.a-z-]+\) ?)+$/.test(f));t('arte entende f:',/startsWith\('f:'\)/.test(fs.readFileSync(R+'js/art.js','utf8')));
t('agua e casas nao mudam de lugar: so as camadas de regiao ondulam',(r.match(/,gb\)/g)||[]).length==1&&/const lf=field\(g=>g>0\?1:0\)/.test(r));
console.log(`mundo2: ${ok} passaram, ${er} falharam`);process.exit(er?1:0);
