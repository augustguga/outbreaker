'use strict';
/* ================= TRUPE: toca os arranjos de js/arranjos.js. A banda entra inteira no primeiro compasso =================
   A luta muda de secao quando o monstro se fere: tema e refrao, depois quebra e virada, depois refrao com coro.
   Quem joga toca poucas notas da melodia; a banda canta o resto e responde a cada acerto. */
const Folk={b:null,off:0,ped:0,par:{cravo:'vidro',pizz:'corda',tremolo:'voz',peso:'grave',abafa:'grave',koto:'corda',shamisen:'corda',kalimba:'vidro',pan:'sopro',shaku:'sopro',assobio:'sopro',ocarina:'sopro',fagote:'grave',trombone:'sopro',marimba:'osso',sitar:'corda',violino:'sopro',caixinha:'vidro'},
 async carrega(){if(this.ped||!Au.ctx||PF.nit=='leve')return;this.ped=1;try{const a=await(await fetch('musicas/folk.mp3?'+VERS)).arrayBuffer(),b=await new Promise((s,n)=>Au.ctx.decodeAudioData(a,s,n)),d=b.getChannelData(0),f=b.sampleRate;let m=0,i0=.2*f|0;for(let i=.1*f|0;i<.45*f;i++){const v=Math.abs(d[i]);if(v>m){m=v;i0=i}}this.off=i0/f-.2;this.b=b}catch(e){this.ped=0}},
 toca(k,m,t,d,v,out,o={}){const L=AMO3[k];if(!L)return Orq2.toca(k,m,t,d,v,out,o);if(!this.b)return Au.voz(this.par[k]||'corda',m,t,Math.min(d,2.4),v*.8,out);const a=Turma.b,f=Turma.off,z=AMO[k];Turma.b=this.b;Turma.off=this.off;AMO[k]=L;const r=Turma.toca(k,m,t,d,v,out,o);Turma.b=a;Turma.off=f;if(z)AMO[k]=z;else delete AMO[k];return r},
 bate(c,t,v,out){const q=KITF[c];if(!q){const p=PERC[c];return p&&Orq2.bate(p[0],p[1],t,p[2]*v,out,{pan:p[3]})}if(!this.b)return Au.drum({D:'bd',S:'sn',O:'tm',o:'tm'}[c]||'hh',t,q[1]*v,out);const L=AMO3.kit.find(z=>z[0]==q[0]);this.toca('kit',q[0],t,L[2],q[1]*v,out,{pan:q[2],rev:.18,rel:.05})}};
// pecas novas: [nota gravada, volume, lado]
const KITF={D:[36,.62,0],S:[38,.42,.05],w:[76,.3,.35],W:[77,.36,-.3],g:[67,.26,.4],j:[83,.2,.4],o:[62,.3,-.35],O:[64,.42,-.2],l:[75,.26,.3],z:[58,.3,.3],r:[73,.12,-.4],q:[46,.2,.3],R:[51,.24,.3],m:[84,.26,0]};
{const c=Orq2.carrega;Orq2.carrega=function(){Folk.carrega();return c.call(this)}}
const FAIXA={contra:[28,45],cello:[40,62],fagote:[40,62],trombone:[45,67],trompa:[48,70],tuba:[34,50],orgao:[45,70],cordas:[55,79],coro:[52,75],oohs:[52,72],clarinete:[52,76],rabeca:[57,83],violino:[60,86],tremolo:[52,79],bandolim:[57,83],nylon:[48,74],harpa:[52,82],sitar:[50,74],koto:[52,80],shamisen:[52,76],cravo:[52,79],pizz:[48,79],marimba:[50,80],kalimba:[62,87],celesta:[67,92],caixinha:[67,92],dulcimer:[55,82],sinos:[50,74],flauta:[62,88],pan:[60,84],shaku:[57,82],assobio:[64,88],ocarina:[62,84],oboe:[60,82],gaita:[57,77],acordeao:[52,79],peso:[38,60],abafa:[38,60]};
const LEVK={coro:.27,oohs:.25,cello:.27,trompa:.26,trombone:.24,fagote:.27,orgao:.17,cordas:.2,rabeca:.22,violino:.2,clarinete:.22,flauta:.2,pan:.24,shaku:.24,assobio:.15,ocarina:.17,oboe:.17,nylon:.3,bandolim:.24,harpa:.3,sitar:.24,cravo:.22,pizz:.32,marimba:.32,kalimba:.3,celesta:.26,caixinha:.24,dulcimer:.24,sinos:.2,peso:.2,abafa:.3,tremolo:.16,koto:.28,shamisen:.26};
const SUST=new Set('coro oohs cello trompa trombone fagote orgao cordas rabeca violino clarinete flauta pan shaku assobio ocarina oboe gaita acordeao peso tremolo'.split(' '));
const cabe=(m,k)=>{const[a,z]=FAIXA[k]||[50,79];while(m<a)m+=12;while(m>z)m-=12;return m};
// a frase inteira muda de oitava junta, para o desenho da melodia nao quebrar
const cabeF=(N,k)=>{const[a,z]=FAIXA[k]||[50,79],mn=Math.min(...N.map(q=>q[1])),mx=Math.max(...N.map(q=>q[1]));let o=0;while(mn+o<a)o+=12;while(mx+o>z+2&&mn+o-12>=a-3)o-=12;return N.map(q=>[q[0],q[1]+o,q[2],q[3]])};
const arrDe=id=>{if(typeof id!='string')return null;const m=id.match(/^(.*?)(?:~(\d))?$/);return ARR[m[1]]?[m[1],+(m[2]||0)]:null};
{const M=MELO;MELO=function(id){if(SONG[id]||MELC[id])return M(id);const a=arrDe(id);if(!a)return M(id);const[k,f]=a,X=TEMAM[k]||['dorico',57],B=BST[k]||{n:'Gatuno',v:'corda',bpm:78};
 if(!/~\d$/.test(id)){const mel=temaM(k,(B.mel||'0.4 2.4 3.4 0.4|4.4 3.4 0.8').split('|'),0);return MELC[id]={n:SK[k]?SK[k].n:B.n,bpm:B.bpm,r:X[1],m:X[0],mel,v:B.v,ch:acordesT(mel,X[0])}}
 const mel=melK(k,f);return MELC[id]={n:SK[k]?SK[k].n:B.n,bpm:B.bpm+(B.bpm<62?8:4),r:X[1],m:X[0],mel,v:B.v,ch:acordesT(mel,X[0]),pl:planoK(f)}}}
// a secao recomeca quando a fase muda
const iniF=i=>{let a=0;if(D)for(const q of D.fb)if(i>=q[0])a=q[0];return a},iMus=i=>D&&arrDe(D.song)?Math.max(0,i-iniF(i)):i;
const Trp={g:null,saida(){if(!this.g){this.g=Au.ctx.createGain();this.g.connect(Au.mus)}return this.g},falha(){if(!this.g)return;const g=this.g.gain,t=Au.t;g.cancelScheduledValues(t);g.setValueAtTime(Math.min(1,g.value),t);g.linearRampToValueAtTime(.38,t+.04);g.linearRampToValueAtTime(1,t+.5)},u:null};
function trupe(b){const i=b.i+D.i0,f=faseNo(i),id=D.song+'~'+f,A=ARR[D.song],S=MELO(id),n=S.mel.length,j=iMus(i)%n,[c,ci,vez]=S.pl[j],px=S.pl[(j+1)%n],t=b.t,s=b.st,B=4*s,seg=16*s,o=Trp.saida(),tri=triad(id,j),g=P.d.inst!='d',tp=b.meta.tp,mic=mudaG(P.d.inst),J=A[8],R0=c=='R',Q=c=='Q',cheio=R0?2:f>1?2:Q?0:1,forte=(BST[D.song]||{r:0}).r,calmo=tp=='S'?.62:1,V=(g?1:.62)*calmo*(R0?1.12:1)*(VOLK[D.song]||[1,1])[R0?1:0],N=songBars(id)[j],rt=S.ch[j]%7,M=MODE[S.m],gr=z=>S.r+M[((z%7)+7)%7]+12*Math.floor(z/7),I=Folk;
 if(!g)for(let q=0;q<4;q++)Au.click(t+q*B,false);
 const cala=J=='quarto'&&!R0?12:J=='congela'&&ci&&!R0?8:J=='para'&&!R0?(j%2?8:16):16,toca=(k,m,st,d,v,x={})=>{if(st>=cala)return;const sw=J=='torto'?(st%4==2?.35+.05*f:0):J=='maos'?.06*(st%3):0;I.toca(k,m,t+(st+sw)*s,d*s,v,o,{at:SUST.has(k)?.035:.004,rel:SUST.has(k)?.14:.08,...x})};
 // percussao
 const lev=(R0||f>1&&!Q?A[6]:A[5]).split('/');lev.forEach(l=>{for(let z=0;z<16;z++)if(l[z]!='.'&&z<cala&&(!Q||z%8==0))I.bate(l[z],t+(z+(J=='torto'&&z%4==2?.35:0))*s,V*(R0?1:.92),o)});
 if(j==0||R0&&!ci||R0&&ci==2)I.bate('c',t,V*.9,o);if(R0&&ci==0&&vez<3)I.bate('y',t,V*.8,o);
 if(px&&px[0]=='R'&&px[1]==0&&c!='R'||c=='Q'&&ci){for(let z=0;z<4;z++)I.bate(z<2?'S':'T',t+(12+z)*s,V*(.6+z*.14),o);Est.sobeP(t+8*s,7.8*s,.08*V,o)}
 // baixo: cada monstro anda de um jeito; o ultimo passo leva ao proximo acorde
 {const rz=cabe(tri[0],'contra'),px0=cabe(triad(id,(j+1)%n)[0],'contra'),L=BXK[Q?'l':A[7]];for(const[z,q,d]of L){const m=q<0?px0+(px0>rz?-2:px0<rz?2:-5):q==3?rz+12:rz+(tri[Math.min(q,2)]-tri[0]);toca('contra',m,z,d,.42*V,{rev:.1});if(R0&&A[7]!='l'&&forte)toca('cello',m+12,z,d,.13*V,{pan:-.2})}}
 // bordao
 if(Q||j<2||A[7]=='p'){const T=cabe(S.r,'cello');toca('cello',T,0,16,.12*V,{at:.2,rel:.3,pan:-.15});if(S.m!='frigio')toca('cello',T+7,0,16,.07*V,{at:.25,rel:.3,pan:.15})}
 // desenho repetido
 {const[k,p]=A[4].split(' '),H=[tri[0],tri[1],tri[2],tri[0]+12],w=(LEVK[k]||.24)*.62*V*(Q?.7:1);[...p].forEach((q,z)=>{if(q=='-'||Q&&z%2)return;const m=cabe(H[+q],k);toca(k,m+(z&&cabe(H[0],k)>m&&+q>0&&m+12<=(FAIXA[k]||[0,84])[1]?12:0),z*2,k=='orgao'||k=='sinos'||k=='tremolo'?7:2,w*(z%4?.82:1),{pan:-.32});if(R0&&f>0&&['pizz','cravo','abafa','bandolim','marimba'].includes(k))toca(k,m,z*2+1,1,w*.5,{pan:.3})})}
 // cama de acordes no refrao e no fim
 if(cheio>1){const pad=['coro','oohs'].includes(A[2])?'cordas':f>1||forte>1?'coro':'cordas';for(const m of tri)toca(pad,cabe(m,pad),0,16,(f>1?.085:.06)*V,{at:.14,rel:.3,pan:.2});if(forte>1||f>1&&forte)for(const z of[0,8])toca('trompa',cabe(tri[z?2:0],'trompa'),z,7,.1*V,{at:.05,pan:-.25})}
 // melodia
 if(tp!='S'||J=='rege'){const k=R0?A[2]:A[1],L=cabeF(N,k),w=(LEVK[k]||.22)*V*mic*(Q?.85:1);
  for(const[st,m,d]of L){toca(k,m,st,d*.95,w,{pan:.06});if(J=='chora'&&d>=6)toca(k,m-1,st+d*.55,d*.4,w*.5);if(J=='bocas'&&st%4==0)toca('oohs',cabe(m+(st%8?1:0),'oohs'),st+1,1.6,w*.6,{pan:.5});
   if((J=='eco'||J=='trovao'||J=='badala')&&st+6<16)toca(k,m,st+(J=='badala'?8:6),d*.8,w*.34,{pan:st%8?.6:-.6});if(J=='treme'||J=='vibra')for(let z=2;z<d;z+=2)toca(k,m,st+z,1.4,w*.4,{pan:z%4?.3:-.3})}
  if(J=='multiplica'){const q=Math.min(3,vez+f);for(let z=1;z<=q;z++)for(const[st,m,d]of L)toca('violino',cabe(m,'violino')+(z>2?12:0),st+z*.28,d*.7,w*.36,{pan:(z%2?-1:1)*.3*z})}
  if((J=='canone'||J=='caudas'||J=='dueto')&&j){const an=cabeF(songBars(id)[j-1],A[3]);for(const[st,m,d]of an)if(st>=8)toca(A[3],m,st-8,d*.9,w*.5,{pan:-.5})}
  // no refrao e no desespero, a melodia dobra em oitava
  if(R0&&(f>0||forte)||f>1){const k2=k=='violino'||k=='rabeca'?'trompa':'violino';for(const[st,m,d]of cabeF(N,k2))toca(k2,m,st,d*.92,w*.42,{pan:-.12})}
  // contracanto
  if(!Q&&(R0||vez>1||f>0||ci)){const C=contraK(N,rt,Trp.u&&Trp.u.i==i-1?Trp.u.g:null),L2=cabeF(C.map(([z,q,d])=>[z,gr(q),d]),A[3]);Trp.u={i,g:C[C.length-1][1]};for(const[z,m,d]of L2)toca(A[3],m,z,d*.94,(LEVK[A[3]]||.2)*.62*V,{pan:-.4})}}
 if(tp=='D'||tp=='F'){toca('cello',cabe(tri[0],'cello')+1,0,14,.11*V,{at:.1,pan:.2});I.bate('k',t,V*.8,o);Au.nz(t+12*s,4*s,.07,'highpass',2600,o)}return true}
{const fA=fundo;fundo=function(b){if(!D||!ARR[D.song]||D.m&&(D.m.dread||SHOW[D.m.k]&&!D.m.boss)||canc())return fA(b);return trupe(b)};
 // a banda responde: acerto acende uma nota acima da sua, erro faz a banda tropecar
 const aA=acerta;acerta=function(n,g){const v=D&&ARR[D.song]&&g>1&&n.midi!=null;if(v){const A=ARR[D.song],k=A[4].split(' ')[0];Folk.toca(k,cabe(n.midi+12,k),Au.t,.5,(LEVK[k]||.22)*(g>2?.5:.3),Trp.saida(),{pan:.3,rev:.4})}return aA(n,g)};
 const eA=erra;erra=function(n){if(D&&ARR[D.song])Trp.falha();return eA(n)};
 // o golpe da vitoria fecha a musica em casa
 const vA=vence;vence=function(...r){const k=D&&!D.fim&&!canc()&&ARR[D.song]?D.song:null;const z=vA(...r);if(k)fechaK(k);return z}}
function fechaK(k){const A=ARR[k],S=MELO(k+'~2'),M=MODE[S.m],o=Au.mus,t=Au.t+.03,s=60/Math.max(70,S.bpm)/4;Trp.g&&(Trp.g.gain.cancelScheduledValues(t),Trp.g.gain.setValueAtTime(.2,t),Trp.g.gain.linearRampToValueAtTime(1,t+1.5));const nt=g=>S.r+M[g%7]+12*Math.floor(g/7),L=cabeF([[0,nt(4)],[2,nt(6)],[4,nt(7)]],A[2]);L.forEach(([z,m],i)=>Folk.toca(A[2],m,t+z*s,i>1?10*s:1.8*s,(LEVK[A[2]]||.22)*1.1,o,{at:SUST.has(A[2])?.03:.004,rel:i>1?.7:.1}));for(const m of[0,4,7])Folk.toca('cordas',cabe(nt(m),'cordas'),t+4*s,12*s,.09,o,{at:.03,rel:.9});Folk.toca('contra',cabe(S.r,'contra'),t+4*s,10*s,.45,o);for(const q of'kcyT')Folk.bate(q,t+4*s,1,o)}
