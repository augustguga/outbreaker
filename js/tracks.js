'use strict';
/* ---------- trilhas gravadas: trechos de arquivos grandes, tocados direto do disco ---------- */
// momentos: intro, dia, noite, lua, combate, chefe, fogueira, cripta, bioma-0..9, criatura-<nome>
const nmF=s=>s.toLowerCase().split('/').pop().replace(/[^a-z0-9]+/g,'');
const Trk={L:{},src:{},a:null,k:'',ctx:null,t:0,pos:{},ix:{},want0:0,
 key(f){const n=f.toLowerCase().split('/').pop().replace(/\.\w+$/,''),m=n.match(/^(intro|noite|dia|lua|combate|chefe|fogueira|cripta|bioma-?\d|criatura-[a-z]+)/);return m?m[1].replace(/^bioma-?(\d)/,'bioma-$1'):null},
 add(k,f,de=0,ate=0,v=1){(this.L[k]=this.L[k]||[]).push({f:nmF(f),de,ate,v})},
 init(){const M=window.MUSICAS||{},A=M.arquivos||{};for(const k in M.trechos||{})for(const[a,de,ate,v]of M.trechos[k])this.add(k,A[a]||a,de,ate,v);
  for(const k in M)if(k!='arquivos'&&k!='trechos')for(const f of[].concat(M[k])){this.add(k,f);this.src[nmF(f)]='musicas/'+encodeURIComponent(f)}
  // aberto do disco: a pasta Music ao lado do jogo ja serve
  if(location.protocol=='file:')for(const k in A)this.src[nmF(A[k])]='Music/'+encodeURIComponent(A[k]);
  const go=()=>{if(this.a&&this.a.paused)this.a.play().catch(()=>{});if(this.hd){const h=this.hd;this.hd=null;h.requestPermission({mode:'read'}).then(r=>r=='granted'&&this.dir(h)).catch(()=>{})}};addEventListener('pointerdown',go);addEventListener('keydown',go);
  this.kv('get').then(async h=>{if(!h)return;if(await h.queryPermission({mode:'read'})=='granted')this.dir(h);else this.hd=h}).catch(()=>{})},
 // o navegador lembra a pasta escolhida; nada e enviado para a internet
 kv(op,v){return new Promise((ok,no)=>{const r=indexedDB.open('outbreaker',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('kv',op=='get'?'readonly':'readwrite').objectStore('kv'),q=op=='get'?t.get('musicas'):t.put(v,'musicas');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}})},
 async pick(){if(!window.showDirectoryPicker){const i=document.createElement('input');i.type='file';i.multiple=true;i.webkitdirectory=true;i.onchange=()=>this.said(this.folder(i.files));i.click();return}try{const h=await showDirectoryPicker({id:'outbreaker',mode:'read'});const n=await this.dir(h);if(n)this.kv('put',h).catch(()=>{});this.said(n)}catch(e){if(e.name!='AbortError')UI.toast('Não consegui abrir a pasta: '+e.message,'#ffb45a')}},
 said(n){UI.toast(n?n+(n>1?' arquivos de música ligados':' arquivo de música ligado'):'Nenhum arquivo conhecido nessa pasta',n?'#8fe3c8':'#ffb45a');UI.trkBtn&&UI.trkBtn()},
 async dir(h){const F=[];for await(const e of h.values())if(e.kind=='file'&&/\.(mp3|ogg|wav|m4a|flac)$/i.test(e.name))F.push(await e.getFile());const n=this.folder(F);UI.trkBtn&&UI.trkBtn();return n},
 folder(fs){let n=0;const known=new Set(Object.values(this.L).flat().map(q=>q.f));for(const f of fs){if(!/\.(mp3|ogg|wav|m4a|flac)$/i.test(f.name))continue;const q=nmF(f.name);if(!known.has(q)){const k=this.key(f.name);if(!k)continue;this.add(k,f.name)}if(this.src[q]&&this.src[q].startsWith('blob:'))URL.revokeObjectURL(this.src[q]);this.src[q]=URL.createObjectURL(f);n++}this.k='';return n},
 has(k){return(this.L[k]||[]).filter(q=>this.src[q.f])},
 set(c,m){this.ctx=c?{c,m}:null;this.t=0},
 want(){const c=this.ctx,T=[];if(!running||Cut.on)T.push('intro');else if(c){if(c.m){T.push('criatura-'+c.m.k);if(c.m.boss||c.m.reg)T.push('chefe')}T.push('combate')}else{if(P.sit&&P.sit.fire)T.push('fogueira');if(blood())T.push('lua');if(inDun(P.y>>4))T.push('cripta');else{if(night()>.5)T.push('noite');T.push('bioma-'+W.biome(P.x>>4,P.y>>4));T.push('dia')}}return T.find(k=>this.has(k).length)||''},
 play(k,nx){const L=this.has(k),o=this.a;if(o){this.pos[this.k]={i:this.i,t:o.currentTime};this.a=null;this.fade(o,()=>{o.pause();o.removeAttribute('src');o.load()})}this.k=k;if(!L.length)return;const p=this.pos[k];let i=p?p.i+(nx?1:0):k=='intro'?0:Math.floor(Math.random()*L.length);i%=L.length;const q=L[i],a=new Audio(this.src[q.f]);a.preload='auto';a.volume=0;this.i=i;this.q=q;this.fim=0;const t=!nx&&p&&p.i==i?p.t:q.de;a.onloadedmetadata=()=>{if(t>0)a.currentTime=t};a.onerror=()=>{delete this.src[q.f];if(this.a==a){this.a=null;this.k=''}};a.play().catch(()=>{});this.a=a},
 tick(dt){const a=this.a,q=this.q;if(a&&(a.ended||q.ate&&a.currentTime>q.ate-1.2)){this.play(this.k,1);return}this.t-=dt;if(this.t<0){this.t=1;const k=this.want();
   // so troca depois de o novo momento durar 2 s, menos ao entrar ou sair de luta
   if(k!=this.k){if(k==this.nk||this.ctx||!this.k||this.k=='combate'||this.k=='chefe'||k=='intro'||this.k=='intro'){this.nk=null;this.play(k)}else this.nk=k}else this.nk=null}
  if(this.a){const v=R.on?0:Au.vol.m*Au.vol.mus*(this.q.v||1)*.75;this.a.volume=clamp(lerp(this.a.volume,v,Math.min(1,dt*(R.on?9:1.4))),0,1)}},
 fade(a,f){const i=setInterval(()=>{a.volume=Math.max(0,a.volume-.03);if(a.volume<=.01){clearInterval(i);f()}},50)}};
