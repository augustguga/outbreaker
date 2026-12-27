'use strict';
/* ---------- trilhas gravadas: lista em musicas/lista.js ou uma pasta escolhida no computador ---------- */
// chaves aceitas: noite, dia, lua, combate, chefe, fogueira, cripta, bioma-0..9, criatura-<nome>
const Trk={L:{},a:null,k:'',ctx:null,t:0,
 key(f){const n=f.toLowerCase().split('/').pop().replace(/\.\w+$/,''),m=n.match(/^(noite|dia|lua|combate|chefe|fogueira|cripta|bioma-?\d|criatura-[a-z]+)/);return m?m[1].replace(/^bioma-?(\d)/,'bioma-$1'):null},
 init(){const o=window.MUSICAS||{};for(const k in o)this.L[k]=[].concat(o[k]).map(f=>'musicas/'+f)},
 folder(fs){let n=0;for(const f of fs){if(!/\.(mp3|ogg|wav|m4a|flac)$/i.test(f.name))continue;const k=this.key(f.webkitRelativePath||f.name)||this.key(f.name);if(!k)continue;(this.L[k]=this.L[k]||[]).push(URL.createObjectURL(f));n++}this.k='';return n},
 set(c,m){this.ctx=c?{c,m}:null;this.t=0},
 want(){const c=this.ctx,L=this.L;const T=[];if(c){if(c.m){T.push('criatura-'+c.m.k);if(c.m.boss||c.m.reg)T.push('chefe')}T.push('combate')}else if(running){if(P.sit&&P.sit.fire)T.push('fogueira');if(blood())T.push('lua');if(inDun(P.y>>4))T.push('cripta');else{if(night()>.5)T.push('noite');T.push('bioma-'+W.biome(P.x>>4,P.y>>4));T.push('dia')}}return T.find(k=>L[k]&&L[k].length)||''},
 tick(dt){this.t-=dt;if(this.t<0){this.t=1.2;const k=this.want();if(k!=this.k){this.k=k;const o=this.a;this.a=null;if(o)this.fade(o,0,()=>o.pause());if(k){const s=this.L[k],a=new Audio(s[Math.floor(Math.random()*s.length)]);a.loop=true;a.volume=0;a.play().catch(()=>{});this.a=a}}}if(this.a){const v=Au.vol.m*Au.vol.mus*(R.on?.12:.8);this.a.volume=clamp(lerp(this.a.volume,v,Math.min(1,dt*1.6)),0,1)}},
 fade(a,v,f){const i=setInterval(()=>{a.volume=Math.max(0,a.volume-.05);if(a.volume<=.01){clearInterval(i);f&&f()}},60)}};
