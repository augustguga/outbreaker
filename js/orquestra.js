'use strict';
/* ================= ORQUESTRA: a trilha gravada (musicas/pecas). Partituras em ferramentas/musica =================
   Cada lugar tem uma peca que toca em laco e continua de onde parou quando voce volta. Se o arquivo nao chegar, o sintetizador assume. */
const NIVP=1.8;
const PECAS=new Set(['intro','fogueira','cidade','cidade-2','cidade-noite','vila','bioma-0','bioma-1','bioma-2','bioma-3','bioma-4','bioma-5','bioma-6','bioma-7','bioma-9','noite','cripta','lua','caca','dimensao','desperta','cena-medo','cena-queda','cena-sonho','cena-lar','cena-fim','acampamento']);
/* cada bioma tem um dia e uma noite: a mesma melodia, uma clara e outra grave (ferramentas/musica/noites.py) */
for(const b of[0,1,2,3,4,5,6,7,9]){PECAS.add('noite-'+b);TEMAS['noite-'+b]=TEMAS.noite}TEMAS.acampamento=TEMAS.fogueira;/* a Clareira tem duas manhas: dia sim, dia nao */PECAS.add('bioma-0b');TEMAS['bioma-0b']=TEMAS['bioma-0'];
TEMAS['cena-medo']=TEMAS['cena-queda']=TEMAS['cena-sonho']=TEMAS.cripta;TEMAS['cena-lar']=TEMAS['cena-fim']=TEMAS.cidade;
TEMAS['cidade-2']=TEMAS['cidade-noite']=TEMAS.cidade;
const Orq={b:new Map(),pos:{},no:null,k:'',t0:0,off:0,falhou:new Set(),
 async pega(k){if(this.b.has(k))return this.b.get(k);const p=fetch('musicas/pecas/'+k+'.mp3?v='+(k=='intro'?4:/^noite-|acamp/.test(k)||k=='bioma-2'?6:['bioma-0b','bioma-5','vila','caca','lua'].includes(k)?7:3)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((s,n)=>Au.ctx.decodeAudioData(a,s,n)));this.b.set(k,p);if(this.b.size>4)for(const q of this.b.keys()){if(q!=k&&q!=this.k){this.b.delete(q);break}}try{return await p}catch(e){this.b.delete(k);this.falhou.add(k);return null}},
 guarda(){if(this.no&&this.dur)this.pos[this.k]=(this.off+Au.t-this.t0)%this.dur},
 async toca(k,bus){this.guarda();const v=this.no;this.no=null;if(v)try{v.stop(Au.t+2)}catch(e){}this.k=k;const b=await this.pega(k);if(!b||Trk.bus!=bus)return;const c=Au.ctx,s=c.createBufferSource();s.buffer=b;s.loop=k!='desperta';this.dur=b.duration;this.off=['caca','lua','desperta','intro'].includes(k)||k.startsWith('cena-')?0:this.pos[k]||0;s.connect(bus);s.start(0,this.off);this.t0=Au.t;this.no=s},
 para(){this.guarda();if(this.no)try{this.no.stop(Au.t+2)}catch(e){}this.no=null;this.k=''}};
{const troca=Trk.troca,toca=Trk.toca,quer=Trk.want;
 Trk.troca=function(k){troca.call(this,k);if(PECAS.has(k)&&!Orq.falhou.has(k)){this.vo=(k=='caca'||k=='lua'?1:.92)*NIVP;const g=this.bus.gain,t=Au.t;g.cancelScheduledValues(t);const r=this.rap(k);g.setValueAtTime(0,t);g.setValueAtTime(0,t+(r?.2:.9));g.linearRampToValueAtTime(this.vo,t+(r?.8:2.6));Orq.toca(k,this.bus)}else Orq.para()};
 Trk.toca=function(T,t,i){return PECAS.has(this.k)&&!Orq.falhou.has(this.k)?t+1:toca.call(this,T,t,i)};
 // tocar para alguem no acampamento cala a trilha; o resto segue igual
 Trk.want=function(){const k=quer.call(this);if(k!='cidade')return k;if(night()>.45)return'cidade-noite';return Math.floor(tick/170)%2?'cidade-2':'cidade'}}
