// cada chefe tem cancao propria, no modo certo, que fecha a conta dos compassos. Com MT=/caminho/musictheoryjs confere tambem a teoria
const{CHS,cancaoDe,batidaC}=require('../js/cancoes.js'),{parteS}=require('../js/shows.js');let ok=0,er=0;const T=(c,m)=>{c?ok++:(er++,console.log('FALHA',m))};
const MODE={maior:[0,2,4,5,7,9,11],menor:[0,2,3,5,7,8,10],dorico:[0,2,3,5,7,9,10],frigio:[0,1,3,5,7,8,10],mixo:[0,2,4,5,7,9,10]},MOD={dorico:5,frigio:1,mixo:6,menor:5};
const vistos={},ritmos={},marcas={};
for(const k in CHS){const S=CHS[k];T(S.tot>=(S.caca?24:40)&&S.tot<=52,k+' tamanho '+S.tot);T(S.forma[S.forma.length-1].chao==0,k+' acaba no fim');let ch=9;for(const p of S.forma){T(p.pad.length==p.b,k+' '+p.k+' pad');T(p.chao<ch,k+' chao desce');ch=p.chao;T(!!S.canc[p.k],k+' tem '+p.k)}
 for(const p in S.canc){const c=S.canc[p];T(c.m.length==c.ch.length,k+p+' acordes');for(const b of c.m){let s=0;for(const w of b.split(' ')){const m=w.match(/^(\d|-)\.(\d+)$/);T(!!m,k+p+' nota '+w);s+=+m[2]}T(s==16,k+p+' compasso '+b+' = '+s)}}
 const ref=(S.canc.ref||S.canc.fim).m,a=ref.slice(0,2).join('|');T(!vistos[a],k+' refrao igual a '+vistos[a]);vistos[a]=k;
 const v=S.canc.verso.m.map(b=>b.split(' ').map(w=>w.split('.')[1]).join('')).slice(0,4).join('|');T(!ritmos[v],k+' ritmo igual a '+ritmos[v]);ritmos[v]=k;T(!marcas[S.marca],k+' marca repetida');marcas[S.marca]=k;
 // a nota que da nome ao modo aparece no motivo ou no refrao
 const g=new Set((S.marca+' '+ref.join(' ')).split(' ').map(w=>+w.split('.')[0]%7));T(g.has(MOD[S.m]),k+' nota do modo '+S.m);
 T(+ref[ref.length-1].split('.')[0]%7==0||/[07]\.\d+$/.test(ref[ref.length-1]),k+' refrao chega em casa');
 for(const p of['verso','ref','queb'])if(S.canc[p]||p=='ref')for(const lv of[0,3,6,12]){const b=[[0,60,4,0],[8,62,8,7]],o=batidaC(S,p,b,lv);T(o.length>0,k+' bateria '+p+lv);T(o.every(q=>q[0]<16),k+' passo')}
 let i=0;for(const p of S.forma)for(let j=0;j<p.b;j++,i++){const q=parteS(S,i);T(q.k==p.k&&q.i==j,k+' parte '+i)}T(parteS(S,S.tot).k=='fim'&&parteS(S,S.tot).volta==1,k+' volta')}
T(cancaoDe({boss:1,seed:8})==CHS.b2,'b2');T(cancaoDe({reg:1})==CHS.reg,'reg');T(!cancaoDe({dread:1,boss:1}),'dread');T(!cancaoDe({k:'lobo'}),'lobo');
if(process.env.MT){const M=require(process.env.MT),nm={dorico:'dorian',menor:'aeolian',frigio:'phrygian',mixo:'mixolydian'};
 for(const k in CHS){const S=CHS[k];for(const p in S.canc){const c=S.canc[p],m=c.esc||S.m,r=S.r+(c.tom||0),sc=M.Scale.from(M.Note.fromMidi(r).toString(),nm[m]);const pc=new Set(sc.notes.map(n=>n.midi%12));c.m.forEach((b,i)=>{const A=MODE[m],tri=[0,2,4].map(q=>(r+A[(c.ch[i]+q)%7])%12);let s=0,bate=0,n=0;for(const w of b.split(' ')){const[g,d]=w.split('.');if(g!='-'){const x=(r+A[g%7])%12;T(pc.has(x),k+p+' fora do modo '+b);if(s%8==0){n++;if(tri.includes(x))bate++}}s+=+d}
   if(n&&!bate)(global.lim=global.lim||[]).push(k+'.'+p+'['+i+'] '+b+' sobre '+M.detectChord(tri.map(t=>t+48)))});}
  const C=(S.canc.ref||S.canc.fim).ch.map(g=>{const A=MODE[S.m];return String(M.detectChord([0,2,4].map(q=>S.r-12+A[(g+q)%7]+12*Math.floor((g+q)/7))))});console.log(k.padEnd(11),S.peca.padEnd(22),M.Note.fromMidi(S.r).toString().slice(0,-1)+' '+nm[S.m],'| '+C.join(' '))}
 console.log('tempos fortes sem nota do acorde:',(global.lim||[]).length);(global.lim||[]).forEach(x=>console.log('  ',x))}
console.log(`cancoes: ${ok} passaram, ${er} falharam`);process.exit(er?1:0);
