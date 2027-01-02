'use strict';
const LS={get(k,d){try{const v=localStorage.getItem('ob:'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('ob:'+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem('ob:'+k)}catch(e){}}};
const Net={cloud:false,user:null,peers:{},me:uid(),h:{},ch:null,
 async init(){const c=window.OUTBREAKER_CONFIG||{};if(c.url&&c.key&&window.supabase){this.cloud=true;this.sb=supabase.createClient(c.url,c.key);const{data}=await this.sb.auth.getSession();if(data.session)this.user={id:data.session.user.id,name:data.session.user.user_metadata?.name||data.session.user.email}}else{const u=LS.get('user');if(u)this.user=u}},
 ck(r){if(r.error)throw new Error(tr(r.error.message));return r.data},
 async signUp(email,pw,name){if(!this.cloud){this.user={id:'local-'+strSeed(name.toLowerCase()),name};LS.set('user',this.user);return true}const d=this.ck(await this.sb.auth.signUp({email,password:pw,options:{data:{name}}}));if(!d.session)return false;this.user={id:d.user.id,name};return true},
 async signIn(email,pw){const d=this.ck(await this.sb.auth.signInWithPassword({email,password:pw}));this.user={id:d.user.id,name:d.user.user_metadata?.name||email}},
 async signOut(){if(this.cloud)await this.sb.auth.signOut();else LS.del('user');this.user=null},
 async chars(){if(!this.cloud)return LS.get('chars:'+this.user.id,[]);return this.ck(await this.sb.from('characters').select('id,name,data').order('updated_at',{ascending:false}))},
 async saveChar(c){if(!this.cloud){const a=LS.get('chars:'+this.user.id,[]),i=a.findIndex(q=>q.id==c.id);i<0?a.unshift(c):a[i]=c;if(!LS.set('chars:'+this.user.id,a))throw new Error('O navegador está sem espaço para salvar.');return c}return this.ck(await this.sb.from('characters').upsert({id:c.id,name:c.name,data:c.data,updated_at:new Date().toISOString()}).select().single())},
 async delChar(id){if(!this.cloud){LS.set('chars:'+this.user.id,LS.get('chars:'+this.user.id,[]).filter(c=>c.id!=id));return}this.ck(await this.sb.from('characters').delete().eq('id',id))},
 async worlds(){if(!this.cloud)return LS.get('worlds',[]).map(w=>({...w}));return this.ck(await this.sb.from('worlds').select('id,name,seed,code,data').order('created_at',{ascending:false}))},
 async createWorld(name,seed){if(!this.cloud){const w={id:uid(),name,seed,code:Math.random().toString(36).slice(2,8).toUpperCase(),data:{}},a=LS.get('worlds',[]);a.unshift(w);LS.set('worlds',a);return w}return this.ck(await this.sb.rpc('create_world',{p_name:name,p_seed:seed}))},
 async joinWorld(code){code=code.trim().toUpperCase();if(!this.cloud){const w=LS.get('worlds',[]).find(w=>w.code==code);if(!w)throw new Error('Nenhum mundo com esse código.');return w}return this.ck(await this.sb.rpc('join_world',{p_code:code}))},
 async loadEdits(id){if(!this.cloud)return LS.get('edits:'+id,{});const o={};let from=0;for(;;){const d=this.ck(await this.sb.from('world_chunks').select('key,data').eq('world_id',id).order('key').range(from,from+999));d.forEach(r=>o[r.key]=r.data);if(d.length<1000)break;from+=1000}return o},
 async saveWorld(w,world){const keys=[...world.dirty];world.dirty.clear();const data={time:w.data.time,day:w.data.day,tier:w.data.tier,npcs:w.data.npcs,rescued:w.data.rescued,bosses:w.data.bosses,pg:w.data.pg,pgn:w.data.pgn,stash:w.data.stash,raid:w.data.raid,show:w.data.show,pur:w.data.pur,gen:w.data.gen,cid:w.data.cid,vel:w.data.vel,vesp:w.data.vesp,esp:w.data.esp,obra:w.data.obra,sho:w.data.sho,ush:w.data.ush,cerco:w.data.cerco,fim:w.data.fim,acs:w.data.acs,enc:w.data.enc,encu:w.data.encu,encv:w.data.encv,encq:w.data.encq,encC:w.data.encC,encs:w.data.encs,v37:w.data.v37,nat:w.data.nat,est:w.data.est,estN:w.data.estN,estB:w.data.estB};
  try{if(!this.cloud){const a=LS.get('worlds',[]),q=a.find(q=>q.id==w.id);if(q){q.data=data;LS.set('worlds',a)}if(keys.length){const e=LS.get('edits:'+w.id,{});keys.forEach(k=>e[k]=world.edits[k]);LS.set('edits:'+w.id,e)}}
  else{this.ck(await this.sb.from('worlds').update({data}).eq('id',w.id));if(keys.length)this.ck(await this.sb.from('world_chunks').upsert(keys.map(k=>({world_id:w.id,key:k,data:world.edits[k]}))))}}catch(e){keys.forEach(k=>world.dirty.add(k));throw e}},
 // tempo real
 async connect(id){this.leave();this.peers={};const rx=m=>{if(!m||m.from==this.me)return;const p=this.peers[m.from]||(this.peers[m.from]={id:m.from});p.seen=performance.now();const f=this.h[m.ev];if(f)f(m.d,p)};
  if(!this.cloud){this.bc=new BroadcastChannel('ob:'+id);this.bc.onmessage=e=>rx(e.data);this.live=true;return}
  await this.sb.realtime.setAuth();this.ch=this.sb.channel('world:'+id,{config:{private:true,broadcast:{self:false}}});this.ch.on('broadcast',{event:'m'},e=>rx(e.payload));await new Promise(r=>{const to=setTimeout(r,8000);this.ch.subscribe(s=>{this.live=s=='SUBSCRIBED';if(s=='SUBSCRIBED'||s=='CHANNEL_ERROR'){clearTimeout(to);r()}})})},
 send(ev,d){const m={from:this.me,ev,d};if(this.bc)this.bc.postMessage(m);else if(this.ch&&this.live)this.ch.send({type:'broadcast',event:'m',payload:m})},
 on(ev,f){this.h[ev]=f},
 leave(){if(this.bc||this.ch)this.send('bye',{});if(this.bc)this.bc.close();if(this.ch)this.sb.removeChannel(this.ch);this.bc=this.ch=null;this.live=false},
 list(){const n=performance.now();for(const k in this.peers)if(n-this.peers[k].seen>9000)delete this.peers[k];return Object.values(this.peers).filter(p=>p.s)},
 host(){return!this.list().some(p=>p.id<this.me)}
};
const tr=m=>/Invalid login/.test(m)?'E-mail ou senha não conferem.':/already registered/.test(m)?'Esse e-mail já tem conta. Use Entrar.':/at least 6/.test(m)?'A senha precisa de pelo menos 6 caracteres.':/not found|no rows/i.test(m)?'Nenhum mundo com esse código.':/fetch/i.test(m)?'Sem conexão com o servidor.':m;
