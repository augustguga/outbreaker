'use strict';
/* ================= TRUPE: a banda das lutas comuns. Medieval sombria, com instrumentos gravados, e mais pesada conforme o monstro se fere =================
   0 bordao, melodia e bumbo | 1 baixo, dedilhado e pandeiro | 2 tambores grandes, cello correndo e coro */
{const M=MELO;MELO=function(id){if(SONG[id]||MELC[id])return M(id);let k=id,fs=0;if(k[k.length-2]=='~'&&/\d/.test(k[k.length-1])){fs=+k[k.length-1];k=k.slice(0,-2)}const X=TEMAM[k],B=BST[k]||(k=='gatuno'?{n:'Gatuno',v:'corda',bpm:78,mel:'0.4 2.4 3.4 0.4|4.4 3.4 0.8'}:null);if(!X||!B)return M(id);const mel=temaM(k,B.mel.split('|'),fs);return MELC[id]={n:SK[k]?SK[k].n:B.n,bpm:B.bpm,r:X[1],m:X[0],mel,v:B.v,ch:acordesT(mel,X[0])}}}
// quem canta no lugar do monstro: [instrumento, volume, faixa]
const CANTOR={voz:['oohs',.2,50,72],grave:['cello',.24,38,62],corda:['bandolim',.2,55,82],sopro:['clarinete',.2,52,78],sino:['dulcimer',.21,55,82],vidro:['celesta',.24,66,90],osso:['nylon',.24,45,72]};
{const fA=fundo;fundo=function(b){if(!D||D.m&&(D.m.dread||SHOW[D.m.k]&&!D.m.boss)||canc()||!(Turma.b||Orq2.b))return fA(b);
 const i=b.i+D.i0,f=faseNo(i),id=D.song+'~'+f,M=MELO(id),n=M.mel.length,j=((i%n)+n)%n,t=b.t,s=b.st,B=4*s,seg=16*s,tri=triad(id,j),u=foes()[0],o=Au.mus,g=P.d.inst!='d',O=Orq2,tp=b.meta.tp,mic=mudaG(P.d.inst),calmo=(tp=='S'?.45:1)*NTR[f],W=(g?1:.6)*calmo,up=(m,a,z)=>{while(m<a)m+=12;while(m>z)m-=12;return m},rz=up(tri[0],36,47),qt=rz+(tri[2]-tri[0]),T=up(M.r-24,36,48),esc=M.m=='frigio',C=CANTOR[M.v]||CANTOR.sopro,h=strSeed(D.song);
 const per=L=>{for(const[z,q,v]of L){const p=PERC[q];O.bate(p[0],p[1],t+z*s,p[2]*(v||1)*W,o,{pan:p[3]})}};
 if(!g)for(let q=0;q<4;q++)Au.click(t+q*B,false);
 const pd=esc?'cello':h%2?'rabeca':'acordeao',Tp=pd=='cello'?T:T+12;O.toca(pd,Tp,t,seg*1.02,.1*calmo,o,{at:.2,rel:.3,pan:-.15});O.toca(pd,Tp+(esc?0:7),t,seg*1.02,.06*calmo,o,{at:.25,rel:.3,pan:.15});
 // cada monstro bate de um jeito, sorteado pelo nome
 const V=[[[0,'b'],[6,'h'],[8,'B'],[14,'h']],[[0,'b'],[3,'h'],[8,'b'],[12,'h']],[[0,'t'],[8,'h'],[10,'h'],[12,'B']],[[0,'b'],[4,'h'],[8,'B'],[11,'h'],[12,'h']]][h%4],X=[[[4,'n'],[12,'n']],[[4,'a'],[12,'a']],[[2,'n'],[6,'n'],[10,'n'],[14,'n']]][h%3],K=[[[0,'k'],[3,'K'],[6,'K'],[8,'k'],[11,'K'],[12,'c'],[14,'K']],[[0,'k'],[4,'c'],[6,'k'],[8,'k'],[12,'c'],[14,'c'],[15,'c']],[[0,'k'],[2,'K'],[4,'c'],[8,'k'],[10,'K'],[12,'c'],[13,'K'],[14,'K']]][h%3];
 per(f>1?K:V);if(f>0)per(X);
 if(f>0||j>3){O.toca('contra',rz<40?rz:rz-12<28?rz:rz-12,t,B*1.6,.42*calmo,o,{rev:.1});O.toca('contra',qt-12<28?qt:qt-12,t+8*s,B*1.5,.34*calmo,o,{rev:.1})}
 if(f>0){const pt=[[0,2,1,2,3,2,1,2],[0,-1,2,1,3,-1,2,1],[3,2,1,0,1,2,3,2]][(h>>>3)%3];pt.forEach((q,z)=>{if(q>=0)O.toca('nylon',up(q<3?tri[q]:tri[0]+12,45,69),t+z*2*s,3*s,.15*calmo*(z%4?.8:1),o,{pan:-.3})})}
 if(f>1){for(let z=0;z<8;z++)O.toca('cello',up(tri[[0,0,1,0,2,0,1,0][z]],40,58),t+z*2*s,1.5*s,.15*calmo,o,{at:.01,rel:.06,pan:.25});for(const m of[tri[0],tri[2]])O.toca('coro',up(m,52,72),t,seg,.09*calmo,o,{at:.12,rel:.3});if(j%4==0)O.bate('orq',57,t,.3*calmo,o);if(j%4==3)Est.sobeP(t+8*s,7.8*s,.09,o)}
 if(tp!='S'){const gv=C[1]*(g?.75:1.1)*mic*NTR[f];for(const[st,m,d]of songBars(id)[j]){O.toca(C[0],up(m,C[2],C[3]),t+st*s,d*s*.94,gv,o,{at:['oohs','cello','clarinete'].includes(C[0])?.04:.004,rel:.14,pan:.06});if(f>1)O.toca('rabeca',up(m,57,83),t+st*s,d*s*.9,gv*.4,o,{at:.04,pan:.25})}}
 if(tp=='D'||tp=='F'){O.toca('cello',rz+1,t,seg*.9,.13,o,{at:.1,pan:.2});O.bate('taiko2',41,t,.55*W,o);Au.nz(t+12*s,4*s,.08,'highpass',2600,o)}return true}}
// a luta comeca calma, mas tem de ser ouvida: cada fase sai na mesma altura
const NTR=[1.7,1.6,1];
