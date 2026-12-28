const{SHOW,parteS,vira,entraS,balancoS,matilha}=require('../js/shows.js');let ok=0,er=0;const t=(c,m)=>{c?ok++:(er++,console.log('FALHA',m))};
const soma=b=>b.split(' ').reduce((a,w)=>a+ +w.split('.')[1],0),on=b=>{let s=0;return b.split(' ').map(w=>{const q=[s,w.split('.')[0]];s+=+w.split('.')[1];return q}).filter(q=>q[1]!='-').map(q=>q[0])};
for(const k in SHOW){const S=SHOW[k];
 for(const c in S.canc){const C=S.canc[c];t(C.m.length==C.ch.length,k+c+' acordes');for(const b of C.m){t(soma(b)==16,k+' '+c+' soma '+b);for(const lv of[0,5,10]){const n=on(b).filter(s=>entraS(S,c,s,lv)).length;t(n>0,k+c+' vazio nivel '+lv+' '+b)}t(on(b).filter(s=>entraS(S,c,s,0)).length<=on(b).filter(s=>entraS(S,c,s,10)).length,'iniciante toca menos')}}
 let ch=1;S.forma.forEach((p,i)=>{t(S.canc[p.k],'melodia '+p.k);t(p.pad.length<=p.b,'pad');t(S.canc[p.k].m.length>=p.b||p.b%S.canc[p.k].m.length==0,'tamanho '+p.k);t(p.chao<ch,'piso desce');ch=p.chao;t(!/[GEOM]/.test(p.pad[0])||p.k=='queb','abre com o jogador '+p.k)});t(ch==0,'cai no fim');
 for(let i=0;i<S.tot+20;i++){const p=parteS(S,i);t(p.i<p.b&&p.tp,'parte '+i)}t(parteS(S,S.tot).k=='fim'&&parteS(S,S.tot).volta==1,'volta');t(S.teor.length==3,'teoria')}
// G devolve o que foi tocado, ao contrario; E e a mesma coisa
{const S=SHOW.gorge;for(const p of S.forma)for(let i=0;i<p.b;i++){const m=S.canc[p.k].m,tp=p.pad[i];if(tp=='G')t(m[i]==vira(m[i-1]),'engole '+p.k+i);if(tp=='E')t(m[i]==(p.pad[i-1]=='G'?m[i-1]:vira(m[i-1])),'espelho '+p.k+i)}}
{const S=SHOW.hypnogoat;for(const p of S.forma)for(let i=0;i<p.b;i++)if(p.pad[i]=='M')t(p.pad[i-1]=='O'&&S.canc[p.k].m[i]==S.canc[p.k].m[i-1],'memoria '+p.k+i);for(let i=0;i<60;i++){const v=balancoS(S,i,1);t(v>=.88&&v<=1.12,'balanco');}for(let i=0;i<4;i++)t(Math.abs(balancoS(S,i,1)-balancoS(S,i+1,1))<=.13,'salto do tempo')}
t(matilha(1,1)==1&&matilha(5,0)==5&&matilha(3,.9)==2&&matilha(3,.2)==4,'matilha');
console.log('shows',ok,'ok',er,'falhas');process.exit(er?1:0);
