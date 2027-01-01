// node testes/natureza.js: cada lugar tem o seu som, e so uma musica toca por vez
const fs=require('fs'),R=__dirname+'/../',N=require(R+'js/natureza.js'),{AMO4,LACO}=require(R+'js/amostras4.js');let ok=0,er=0;const t=(n,c)=>{c?ok++:(er++,console.log('FALHOU',n))};
const base={b:0,n:0,ch:0,agua:0,mar:0,fogo:0,casa:0,lar:0,cid:0,gruta:0,vesp:0,raj:.3,arv:.5,luta:0,toca:0,lua:0,quieto:0,so:0},C=x=>N.cenarioN({...base,...x}),B=[0,1,2,3,4,5,6,7,9];
for(const k in LACO)t('laco existe '+k,fs.existsSync(R+'musicas/natureza/'+k+'.mp3'));for(const k in C({}))t('camada tem arquivo '+k,LACO[k]>10);
for(const b of B)for(const n of[0,.5,1])for(const ch of[0,1])for(const x of[{},{casa:1},{cid:1},{luta:1},{toca:1},{lua:1},{quieto:1},{so:1},{agua:1},{agua:1,mar:1},{fogo:1}]){const o=C({b,n,ch,...x});for(const k in o)t(`valor ${b} ${k}`,o[k]>=0&&o[k]<=1.3&&Number.isFinite(o[k]));if(!x.toca)t('nunca mudo '+b+JSON.stringify(x),Object.values(o).reduce((a,z)=>a+z,0)>.1);for(const q of N.soltosN({...base,b,n,ch,...x}))t('solto existe '+q[0],q[0]=='nota'||AMO4[q[0]])}
// lugares diferentes soam diferente
const V=(b,n)=>Object.values(C({b,n}));for(const a of B)for(const b of B)if(a<b){const x=V(a,1).concat(V(a,0)),y=V(b,1).concat(V(b,0));t(`bioma ${a} e ${b} diferentes`,Math.hypot(...x.map((q,i)=>q-y[i]))>.22)}
t('grilo so de noite',C({n:0}).grilos==0&&C({n:1}).grilos>.5);t('passaro so de dia',C({n:1}).manha==0&&C({n:0}).manha>.5);t('chuva cala bicho',C({n:1,ch:1}).grilos==0);t('caçada cala bicho',C({b:2,quieto:1}).brejo==0);t('lua cala grilo',C({n:1,lua:1}).grilos==0);t('dentro de casa abafa',C({n:1,casa:1}).grilos<C({n:1}).grilos*.4);t('tocar abre espaço',C({n:1,toca:1}).grilos<.25);t('mar ou rio',C({agua:1,mar:1}).rio==0&&C({agua:1,mar:0}).margem==0);t('cripta sem vento',C({gruta:1}).vento==0);
for(const b of B){t('dia e noite '+b,['bioma-','noite-'].every(k=>fs.existsSync(R+'musicas/pecas/'+k+b+'.mp3')));t('noite tem tom '+b,Array.isArray(N.TOMP['noite-'+b]));t('acampamento quieto '+b,C({b,n:1,camp:1}).vento<C({b,n:1}).vento&&C({b,n:1,camp:1}).grilos>=C({b,n:1}).grilos)}
for(const g in N.CHAON)t('chao '+g,AMO4[N.CHAON[g][0]].length>2);for(const p in N.PLAN)t('planta '+p,AMO4[N.PLAN[p][0]]);
const P=fs.readdirSync(R+'musicas/pecas').map(f=>f.slice(0,-4)).filter(k=>k!='abertura');for(const k of P)t('peca tem tom '+k,N.TOMP[k]&&N.ESCN[N.TOMP[k][1]]);
let fim=0;for(const k in AMO4)for(const q of AMO4[k]){t('ordem '+k,q[0]>=fim-1e-6);fim=q[0]+q[1]}
const tr=fs.readFileSync(R+'js/tracks.js','utf8');t('cena nao toca o menu',!/Cut\.on\)return'intro'/.test(tr)&&/Cut\.on\)return Cut\.peca/.test(tr));t('creditos',fs.existsSync(R+'musicas/natureza/CREDITOS.md'));
console.log(`natureza: ${ok} passaram, ${er} falharam`);process.exit(er?1:0);
