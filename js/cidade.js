'use strict';
/* ================= RUINA DO PORTAO, gente e comercio. Nao ha cidades: so estrada, fogueiras e o que sobrou de pe ================= */
const CIDN='Valdorna Corvalde Pedravelha Tormeira Aldamar Brumália Ferrolar Sombral Montalvo Vilafria Roncevale Cinzal Durvães Espinhal Morgade Velmora Candeia Outeiro Alvorada Penamor Cadaval Lobarda Barrocal Santa-Cinza Mirandela Arcovelho Folgado Trevosa Cravil Nevoral Gralhas Ourém Belvedor Tarrafal Almourel Ruivães Salvaterra Marvila Cardenha Torrefosca'.split(' ');
let NCID='Valdorna';const nomeCid=s=>CIDN[Math.floor(hash2(s%99991,17,5)*CIDN.length)];
/* a ruina: chao de pedra partida, muro caido, pilares e o Portao de Vesper no meio. Coordenadas a partir do centro */
const RUIP={'-6,-4':14,'6,-4':14,'-6,3':14,'6,3':14,'-3,-5':15,'4,5':15,'-7,0':14,'7,1':15};
function cidTile(x,y){const c=cidDe(),i=x-c[0],j=y-c[1],m=Math.hypot(i,j*1.15);if(!i&&j==-1)return[11,126];const o=RUIP[i+','+j];if(o&&Math.abs(j+1)+Math.abs(i)>2)return[11,o];if((Math.abs(i)==CIDW||Math.abs(j)==CIDH)&&Math.abs(i)>2&&Math.abs(j)>1&&hash2(x,y,55)<.42)return[11,21];return[m<4.6||hash2(x,y,51)<1.25-m*.12?11:1,0]}
const tom=(c,k)=>'#'+[1,3,5].map(i=>clamp(Math.round(parseInt(c.slice(i,i+2),16)*k),0,255).toString(16).padStart(2,'0')).join('');
/* ---------- gente: rosto original, roupa trocada ---------- */
const CARA=[['c_amara','g1',{top:'#e8f0ec',in:'#3f7f8a',acc:'#8fe3c8',st:'robe'}],['c_zeca','d0',{top:'#8a5a34',in:'#3a2a20',acc:'#ffcf6b'}],['c_fermata','g2',{top:'#8a2a4a',in:'#ffcf6b',acc:'#ffd27a',st:'cape'}],['c_lia','g3',{top:'#6a3a7a',in:'#e6cfa4',acc:'#ffb45a',st:'vest'}],['c_tome','d2',{top:'#a83a48',in:'#f2e4c8',acc:'#ffcf6b'}],['c_r0','g1',{top:'#5a7a4a',acc:'#d8b85c',st:'vest'}],['c_r1','d1',{top:'#3a5a8a',acc:'#e6dcc8'}],['c_r2','d3',{top:'#8a4a36',in:'#e8d2a8',st:'poncho'}],['c_r3','g0',{top:'#4a7a78',acc:'#ffe0a0',st:'jacket'}],['c_r4','d2',{top:'#54507a',st:'vest'}],['c_r5','g3',{top:'#a85a7a',in:'#4a3a5a',st:'robe'}],['c_t0','d1',{top:'#c86a2a',in:'#2c4a80',st:'jacket'}],['c_t1','g0',{top:'#2a6a5a',st:'rain'}],['c_t2','d3',{top:'#7a2a3a',st:'coat'}],['c_t3','g2',{top:'#2a5a9a',in:'#ffd27a',st:'jacket'}],['c_t4','d0',{top:'#6a4a9a',st:'cape'}]];
for(const[k,b,o]of CARA){CHR[k]={...CHR[b],...o}}
const caras=()=>{if(caras.ok)return;caras.ok=1;for(const[k,b]of CARA)for(const v of'dru')if(HEADS[b+v])HEADS[k+v]=HEADS[b+v]};
function anda(q,a,b,v,dt){const dx=a-q.x,dy=b-q.y,l=Math.hypot(dx,dy);if(l<3){q.vx=q.vy=0;return true}q.vx=dx/l*v;q.vy=dy/l*v;const ox=q.x,oy=q.y;mv(q,q.vx*dt,q.vy*dt,'npc');q.dist=Math.hypot(q.x-ox,q.y-oy);q.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):dy>0?'d':'u';if(q.dist<v*dt*.25){q.pre=(q.pre||0)+dt;if(q.pre>1.2){q.pre=0;return true}}else q.pre=0;return false}
/* ---------- comercio ---------- */
const VAL={madeira:1,pedra:1,fibra:1,osso:2,carne:2,cogumelo:2,baga:2,cobre:3,ferro:4,cristal:6,resina:3,ambar:6,junco:2,areia:2,gelo:5,couro:4,carvao:2,corda:3,tecido:5,prego:2,barra_cobre:8,barra_ferro:10,vidro:5,sangue_lunar:16,ess:8},LOJA=[['tocha',5,0],['bandagem',12,0],['isca',9,0],['caixinha',22,0],['fumaca',26,0],['pocao',25,0],['tonico',25,0],['corda',9,0],['tecido',14,0],['barra_ferro',24,0],['ess',26,1],['cristal',18,1],['sangue_lunar',60,3]];
const preco=v=>Math.round(v*(1+(WM.data.tier||0)*.2));
Object.assign(UI,{p_loja(e){const d=P.d,v=this.lj=='v',a=d.stats.boss||0,L=v?Object.keys(VAL).filter(k=>d.inv[k]>0):LOJA.filter(l=>l[2]<=a);this.frame(e,'Mercado',`<div class="row"><button class="${v?'':'on'}" data-a="ljt|c">Comprar</button><button class="${v?'on':''}" data-a="ljt|v">Vender</button><span class="sp"></span><span class="amb">${d.coins} moedas</span></div><div class="lj">${L.map(q=>{const k=v?q:q[0],p=v?VAL[k]:preco(q[1]);return`<div class="lji"><i data-ic="${k}" data-sz="40"></i><b>${ITEM[k]}</b><span class="dim">você tem ${d.inv[k]||0}</span><span class="amb">${p}</span><button class="sm" data-a="lj1|${k}" ${!v&&d.coins<p?'disabled':''}>${v?'Vender 1':'Comprar'}</button><button class="sm" data-a="lj5|${k}" ${v?d.inv[k]<2?'disabled':'':d.coins<p*5?'disabled':''}>${v?'Tudo':'5'}</button></div>`}).join('')||'<p>Você não tem nada que interesse ao mercado.</p>'}</div>`,!v&&a<3?'<span class="dim">Vencer chefes de cripta abre mais mercadorias.</span>':'')}});
const negocia=(k,n)=>{const d=P.d;if(UI.lj=='v'){n=Math.min(n,d.inv[k]||0);if(!n)return;d.inv[k]-=n;d.coins+=VAL[k]*n;UI.pop('+'+VAL[k]*n+' moedas','#ffcf6b')}else{const l=LOJA.find(q=>q[0]==k),p=l&&preco(l[1])*n;if(!l||l[2]>(d.stats.boss||0)||d.coins<p)return;d.coins-=p;give(k,n)}Au.fx('pick');UI.hud();UI.re()};
Object.assign(UI.act,{ljt:t=>{UI.lj=t;UI.re()},lj1:k=>negocia(k,1),lj5:k=>negocia(k,UI.lj=='v'?1e9:5)});
/* ---------- coisas do mundo que se tocam ---------- */
function cidTick(dt,b){}
function usaCid(x,y,o){}
function cidDraw(x,o,i,j,t){}
function usaDes(x,y,o){if(o==120)flor(x,y);if(o==121)pedra(x,y);if(o==122)totem(x,y);if(o==123)porta(x,y)}
const verboM=f=>f.o==200?'Ver '+(window.marcoN?marcoN(f.x,f.y):'o marco'):f.o>=125&&f.o<=170||f.o>=182&&f.o<=199?VERBV[f.o]:f.gen?'Falar com '+f.gen.n:f.o==120?(florAberta(f.x,f.y)?'Ver a flor-sino':'Tocar para a flor-sino'):f.o==121?'Tocar a pedra':f.o==122?'Ouvir o totem':'Tocar para a porta';
function pertoM(){return null}
function usaM(f){}
function desenhaGente(ent,x,t){}
{const f=fundaMundo;fundaMundo=function(m){NCID=nomeCid(W.seed);f(m)}}
