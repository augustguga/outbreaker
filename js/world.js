'use strict';
const CS=16,RC=80,DY0=20000,DS=64;
// objetos solidos e o que rendem
const OBJ={1:{s:1,hp:3,d:{madeira:[2,4]},n:'Árvore'},2:{s:1,hp:2,d:{madeira:[1,3],fibra:[0,1]},n:'Tronco seco'},3:{s:1,hp:3,d:{pedra:[2,4]},n:'Pedra'},4:{s:1,hp:4,d:{cobre:[2,3],pedra:[0,2]},n:'Veio de cobre'},5:{s:1,hp:5,d:{ferro:[2,3],pedra:[0,2]},n:'Veio de ferro'},6:{s:1,vein:1,n:'Cristal ressonante',l:[90,'#5fe0cf']},7:{hp:1,d:{fibra:[1,3],baga:[1,2]},n:'Arbusto'},8:{hp:1,d:{osso:[1,3]},n:'Ossada'},9:{s:1,hp:3,d:{carne:[1,3]},n:'Casulo de carne',l:[40,'#ff7a5a']},10:{s:1,hp:3,d:{madeira:[2,4]},n:'Pinheiro'},11:{hp:1,d:{cogumelo:[1,2]},n:'Cogumelos',l:[34,'#a58be0']},12:{s:1,chest:1,n:'Baú'},13:{s:1,enter:1,n:'Cripta',l:[46,'#ff5a4e']},14:{s:1,hp:5,d:{pedra:[3,6]},n:'Pilar'},15:{s:1,hp:3,d:{pedra:[1,2],osso:[1,2]},n:'Lápide'},
20:{s:1,w:1,b:1,n:'Parede'},21:{s:1,w:1,b:1,n:'Parede de pedra'},22:{b:1,door:1,n:'Porta'},23:{b:1,s:1,l:[104,'#ffb35a'],n:'Lampião'},24:{s:1,b:1,l:[140,'#ff9a45'],n:'Fogueira'},25:{s:1,b:1,n:'Cama'},26:{s:1,b:1,n:'Bancada'},27:{s:1,b:1,l:[70,'#ff8a3d'],n:'Forja'},28:{s:1,b:1,l:[60,'#c86bff'],n:'Altar de Riffs'},31:{s:1,exit:1,l:[90,'#dff5ee'],n:'Saída'},32:{s:1,seal:1,l:[40,'#ff5a6b'],n:'Selo sonoro'},33:{s:1,boss:1,l:[80,'#ff5a4e'],n:'Ídolo'},34:{s:1,chest:2,n:'Baú da cripta',l:[34,'#e0b654']},35:{s:1,cage:1,l:[50,'#ffd9a0'],n:'Prisioneiro'},36:{s:1,b:1,n:'Cerca'},37:{s:1,b:1,n:'Vaso'},38:{s:1,b:1,n:'Sino'},39:{s:1,b:1,n:'Estandarte'},99:{s:1,w:1,n:'Rocha'},41:{s:1,n:'Alaúde caído',hp:6,d:{madeira:[8,14],cristal:[1,3]},l:[50,'#b99af5']},42:{s:1,hp:2,d:{madeira:[1,2],cogumelo:[1,2]},n:'Toco'},43:{s:1,n:'Poço',well:1},44:{s:1,n:'Capela em ruína',chap:1,l:[110,'#ffb35a']}};
const inDun=y=>y>=DY0-10;
/* mapa de pedacos com atalho: quase toda consulta ao chao cai no mesmo pedaco da anterior */
class MapaV extends Map{constructor(){super();this.v=0;this.r=new Array(64)}delete(k){this.v++;return super.delete(k)}clear(){if(this.r){this.v++}super.clear()}}
class World{
 constructor(meta){this.meta=meta;this.seed=meta.seed>>>0;this.ch=new MapaV();this.edits=meta.edits||{};this.dun=new Map();this.dirty=new Set();this.gen=meta.gen||1;this.evil=this.evilOf();this.liga()}
 liga(){this.reg=this.gen>2&&typeof Regioes!='undefined'?new Regioes(this.seed,hash2,fbm,vnoise):null}
 // que bioma manda no objeto deste passo: perto da divisa as terras se misturam
 bioO(x,y){if(!this.reg)return this.biome(x,y);const r=this.reg.em(x,y);return r.b!=r.b2&&hash2(x,y,this.seed+1541)<(1-r.e)*.5?r.b2:r.b}
 evilOf(){return this.gen==1||hash2(7,7,this.seed)<.5?'car':'cor'}
 biome(x,y){if(this.reg)return this.reg.em(x,y).b;const d=Math.hypot(x,y);if(d<26)return 0;const s=this.seed,c=fbm(x/70,y/70,s+500);if(c>.635&&d>90)return 5;const g2=this.gen>1;if(g2&&d>120&&fbm(x/70,y/70,s+730)>.655)return 9;const t=fbm(x/85,y/85,s+100);if(t<.385)return 4;if(t>(g2?.59:.61))return g2&&fbm(x/75,y/75,s+710)>.49?7:3;const m=fbm(x/60,y/60,s+300);if(m>.565)return 2;const b=m<.49?0:1;return g2&&d>38&&fbm(x/65,y/65,s+720)>.545?6:b}
 // marco de uma regiao, se ele nao caiu em cima da estrada do Portao, de uma cripta ou de uma casa
 marco(x,y){const m=this.reg&&this.reg.marco(x,y);if(!m)return null;const c=this.mkc||(this.mkc=new Map());let v=c.get(m.k);if(v===undefined){v=m;for(let j=-1;j<=1&&v;j++)for(let i=-1;i<=1;i++){const e=this.entrance(Math.floor(m.x/RC)+i,Math.floor(m.y/RC)+j);if(Math.max(Math.abs(e[0]-m.x),Math.abs(e[1]-m.y))<13){v=null;break}}c.set(m.k,v)}return v&&{...v}}
 entrance(gx,gy){const s=this.seed;if(!gx&&!gy){const a=hash2(1,2,s)*TAU;return[Math.round(40+Math.cos(a)*24),Math.round(40+Math.sin(a)*24)]}return[gx*RC+12+Math.floor(hash2(gx,gy,s+41)*(RC-24)),gy*RC+12+Math.floor(hash2(gx,gy,s+42)*(RC-24))]}
 slotOrigin(gx,gy){return[gx*DS,DY0+(gy+200)*DS]}
 slotAt(x,y){return[Math.floor(x/DS),Math.floor((y-DY0)/DS)-200]}
 level(x,y){if(inDun(y)){const[gx,gy]=this.slotAt(x,y),e=this.entrance(gx,gy);return this.level(e[0],e[1])+1}return 1+Math.floor(Math.hypot(x,y)/55)+(this.meta.tier||0)*4}
 base(x,y){if(inDun(y))return this.dungeonTile(x,y);
  const s=this.seed,RG=this.reg&&this.reg.em(x,y),d=Math.hypot(x,y);let b=this.biome(x,y),mk=null;if(RG&&RG.b!=RG.b2&&vnoise(x/2.7,y/2.7,s+1542)>.56+RG.e*1.3)b=RG.b2;const G5=[1,2,3,4,5,this.evil=='cor'?13:6,9,10,1,12][b];const h=fbm(x/24,y/24,s+900);
  // marco da regiao: uma clareira limpa em volta
  if(RG&&(mk=this.marco(x,y))){const i=x-mk.x,j=y-mk.y,q=Math.hypot(i,j*1.15);if(!i&&!j)return[G5,200];if(!j&&Math.abs(i)==1||j==-1&&Math.abs(i)<2)return[G5,201];if(q<7)return[G5,q>5.4&&q<6.4&&hash2(x,y,s+1543)<.28?[3,42,11,14,3,8,11,63,14,14][b]:0];if(q<9.5&&h<(b==2?.4:.325))return[G5,0]}
  const gx=Math.floor(x/RC),gy=Math.floor(y/RC),e=this.entrance(gx,gy),ed=Math.max(Math.abs(x-e[0]),Math.abs(y-e[1]));
  if(RG&&ed>4&&d>9&&h<(b==2?.4:b==3||b==7?.27:.325)&&this.reg.trilha(x,y)<1.3)return[11,0];
  if(d>9&&ed>4&&h<(b==2?.4:b==3||b==7?.27:.325))return[0,0];
  if(ed<=4){if(!ed)return[G5,13];if(ed==3&&hash2(x,y,s+3)<.22)return[G5,15];if(ed==2&&hash2(x,y,s+3)<.12)return[G5,8];return[G5,0]}
  // ruinas com bau
  const rx=Math.floor(x/34),ry=Math.floor(y/34);if(hash2(rx,ry,s+60)<.45&&d>20){const cx=rx*34+10+Math.floor(hash2(rx,ry,s+61)*14),cy=ry*34+10+Math.floor(hash2(rx,ry,s+62)*14),q=Math.max(Math.abs(x-cx),Math.abs(y-cy));if(q<=4){if(!q)return[11,12];if(x==cx&&y==cy-2&&hash2(rx,ry,s+66)<.5)return[11,44];if(q==4){if(x==cx)return[11,0];return[11,hash2(x,y,s+63)<.5?21:hash2(x,y,s+64)<.25?14:0]}return[hash2(x,y,s+65)<.75?11:G5,0]}}
  // pedra cantante: uma por regiao, ensina a musica do bioma
  const sx=Math.floor(x/52),sy=Math.floor(y/52);if(x==sx*52+8+Math.floor(hash2(sx,sy,s+71)*36)&&y==sy*52+8+Math.floor(hash2(sx,sy,s+72)*36)&&d>14)return[G5,60];
  if(RG&&d>8){const z=this.reg.trilha(x,y);if(z<1.55)return[z<1.15&&vnoise(x/8,y/8,s+1544)>.5?11:G5,0]}
  const r=hash2(x,y,s+7),f=fbm(x/11,y/11,s+77);let o=0;if(d<5)return[G5,0];if(RG){b=this.bioO(x,y);if(RG.e<1&&hash2(x,y,s+1545)<(1-RG.e)*.35)return[G5,0]}
  if(r>.9955&&d>14)o=6;else if(r>.9945&&d>18&&b<3)o=41;else if(r>.9935&&d>18&&b<2)o=43;else if(r>.988&&b<3)o=42;
  else if(b==0){if(r<(f>.55?.13:.03))o=1;else if(r>.985)o=3;else if(r>.955)o=7;else if(r>.95&&d>30)o=4}
  else if(b==1){if(r<(f>.5?.15:.07))o=r<.03?2:1;else if(r>.982)o=11;else if(r>.968)o=3;else if(r>.958)o=4;else if(r>.945)o=7}
  else if(b==2){if(r<.055)o=2;else if(r>.965)o=11;else if(r>.95)o=7;else if(r>.942)o=5}
  else if(b==3){if(r<.03)o=8;else if(r<.04)o=2;else if(r>.978)o=14;else if(r>.96)o=5;else if(r>.945)o=3;else if(r>.94)o=15}
  else if(b==4){if(r<(f>.5?.13:.045))o=10;else if(r>.978)o=3;else if(r>.96)o=5;else if(r>.95&&r<.953)o=6}
  else if(b==6){if(r<(f>.5?.12:.05))o=1;else if(r>.955)o=11;else if(r>.94)o=7;else if(r>.934)o=6;else if(r>.924)o=3}
  else if(b==7){if(r<.05)o=63;else if(r<.056)o=6;else if(r>.978)o=5;else if(r>.962)o=4;else if(r>.945)o=3;else if(r>.94)o=8}
  else if(b==9){if(r<(f>.52?.11:.03))o=1;else if(r>.97)o=7;else if(r>.964)o=6;else if(r>.955)o=3}
  else{if(r<.055)o=9;else if(r<.075)o=8;else if(r>.98)o=5;else if(r>.974)o=6}
  return[G5,o]}
 dungeon(gx,gy){const k=gx+','+gy;let D=this.dun.get(k);if(D)return D;const r=RNG(Math.floor(hash2(gx,gy,this.seed+777)*4e9)),N=4,RW=14,RH=13,W=N*RW+3,H=N*RH+3;const t=new Uint8Array(W*H).fill(99),at=(x,y,v)=>{t[y*W+x]=v};
  const room=(i,j)=>[1+i*RW,1+j*RH],start=[r.int(0,3),3],seen={},dist={},link=[],st=[start];seen[start]=1;dist[start]=0;
  while(st.length){const c=st[st.length-1],o=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[c[0]+d[0],c[1]+d[1]]).filter(n=>n[0]>=0&&n[1]>=0&&n[0]<N&&n[1]<N&&!seen[n]);if(!o.length||(st.length>5&&r()<.25)){st.pop();continue}const n=r.pick(o);seen[n]=1;dist[n]=dist[c]+1;link.push([c,n]);st.push(n)}
  const deg={};link.forEach(([a,b])=>{deg[a]=(deg[a]||0)+1;deg[b]=(deg[b]||0)+1});const rooms=Object.keys(seen).map(s=>s.split(',').map(Number)),leaf=rooms.filter(q=>deg[q]==1&&dist[q]>0).sort((a,b)=>dist[b]-dist[a]),boss=leaf[0];
  const wh={};for(const q of rooms){const[x,y]=room(...q),w=q==boss?13:r.int(8,12),h=q==boss?12:r.int(7,11),ox=x+((13-w)>>1),oy=y+((12-h)>>1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)at(ox+i,oy+j,0);wh[q]=[ox,oy,w,h];if(q!=boss&&w>9&&h>8)for(const[a,b]of[[2,2],[w-3,2],[2,h-3],[w-3,h-3]])if(r()<.6)at(ox+a,oy+b,14)}
  const ctr=q=>[room(...q)[0]+6,room(...q)[1]+6];
  const spawns=[];for(const q of rooms){const c=ctr(q);if(q==boss){at(c[0],c[1]-2,33);at(c[0]-4,c[1]-2,23);at(c[0]+4,c[1]-2,23)}else if(''+q==''+start)at(c[0],c[1]-1,31);else{if(deg[q]==1)at(c[0],c[1],leaf.indexOf(q)==1?35:34);else if(r()<.4)at(c[0]+3,c[1]-2,8);if(r()<.3)at(c[0]-3,c[1]+1,6);at(c[0]-3,c[1]-2,23);if(r()<.5)at(c[0]+3,c[1]+2,23);for(let i=0,n=r.int(1,2);i<n;i++)spawns.push([c[0]+r.int(-3,3),c[1]+r.int(1,3)])}}
  for(const[a,b]of link){const p=ctr(a),q=ctr(b);let[x,y]=p;const isB=b==boss||(''+b==''+boss);const sx=Math.sign(q[0]-p[0]),sy=Math.sign(q[1]-p[1]);while(x!=q[0]||y!=q[1]){x+=sx;y+=sy;if(t[y*W+x]==99)at(x,y,0);const X=x+(sy?1:0),Y=y+(sx?1:0);if(t[Y*W+X]==99&&!isB)at(X,Y,0)}
   if(isB){const bx=wh[boss];let X=q[0],Y=q[1];if(sx)X=sx>0?bx[0]-1:bx[0]+bx[2];else Y=sy>0?bx[1]-1:bx[1]+bx[3];at(X,Y,32)}}
  D={t,W,H,start:ctr(start),boss:ctr(boss),spawns,salas:rooms.map(q=>({c:ctr(q),d:dist[q],b:''+q==''+boss?1:0,f:wh[q]})),lig:link.map(([a,b])=>[ctr(a),ctr(b)]),seed:Math.floor(hash2(gx,gy,this.seed+778)*1e6)+1};this.dun.set(k,D);return D}
 dungeonTile(x,y){const[gx,gy]=this.slotAt(x,y);if(gy<-200)return[8,99];const[ox,oy]=this.slotOrigin(gx,gy),D=this.dungeon(gx,gy),i=x-ox,j=y-oy;if(i>=D.W||j>=D.H)return[8,99];return[8,D.t[j*D.W+i]]}
 chunk(cx,cy){const M=this.ch,h=(cx&7)|(cy&7)<<3,r=M.r[h];if(r&&r.x===cx&&r.y===cy&&r.v===M.v)return r.c;const c=this.chunkL(cx,cy);M.r[h]={x:cx,y:cy,v:M.v,c};return c}
 chunkL(cx,cy){const k=cx+','+cy;let c=this.ch.get(k);if(c)return c;if(this.ch.size>420){for(const q of this.ch.keys()){this.ch.delete(q);if(this.ch.size<300)break}}c={g:new Uint8Array(256),o:new Uint8Array(256),t:new Uint8Array(256),img:null};for(let j=0;j<16;j++)for(let i=0;i<16;i++){const b=this.base(cx*16+i,cy*16+j);c.g[j*16+i]=b[0];c.o[j*16+i]=b[1]}
  this.plague(c,cx,cy);const e=this.edits[k];if(e)for(const i in e){if(e[i][0]!=null)c.g[i]=e[i][0];if(e[i][1]!=null)c.o[i]=e[i][1];if(e[i][2])c.t[i]=e[i][2]}this.ch.set(k,c);return c}
 g(x,y){return this.chunk(x>>4,y>>4).g[(y&15)*16+(x&15)]}
 o(x,y){return this.chunk(x>>4,y>>4).o[(y&15)*16+(x&15)]}
 t(x,y){return this.chunk(x>>4,y>>4).t[(y&15)*16+(x&15)]}
 roof(x,y,v,net=true){const k=(x>>4)+','+(y>>4),i=(y&15)*16+(x&15),e=this.edits[k]||(this.edits[k]={}),p=e[i]||[null,null];this.chunk(x>>4,y>>4).t[i]=v;p[2]=v;e[i]=p;if(net){this.dirty.add(k);Net.send('roof',{x,y,v})}}
 shallow(x,y){return this.g(x,y)==0&&(this.g(x-1,y)>0||this.g(x+1,y)>0||this.g(x,y-1)>0||this.g(x,y+1)>0)}
 shallowOnly(x,y){return this.g(x,y)==0}
 held(x,y){for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const q=OBJ[this.o(x+i,y+j)];if(q&&q.w)return true}return false}
 set(x,y,g,o,net=true){const cx=x>>4,cy=y>>4,k=cx+','+cy,i=(y&15)*16+(x&15),c=this.chunk(cx,cy),e=this.edits[k]||(this.edits[k]={}),p=e[i]||[null,null];if(g!=null){c.g[i]=g;p[0]=g;c.suja=1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=this.ch.get((cx+a)+','+(cy+b));if(q)q.suja=1}}if(o!=null){c.o[i]=o;p[1]=o}e[i]=p;if(net){this.dirty.add(k);Net.send('edit',{x,y,g,o})}}
 solid(x,y,who){if(this.g(x,y)==0){if(who=='mob'||who=='net')return true;if(!this.shallow(x,y))return who!='jump'}const o=this.o(x,y);if(!o)return false;const q=OBJ[o];if(!q)return false;if(q.door)return who=='mob'||(who=='thief'&&!!q.iron);if(who=='jump'&&q.hop)return false;return!!q.s}
 // casa valida: area fechada com piso, cama, luz e porta
 house(x,y){const q=[[x,y]],seen=new Set([x+','+y]);let bed=null,light=0,door=0,floor=0,iron=0,roof=0,trap=0,cells=0;while(q.length){const[a,b]=q.pop();const o=this.o(a,b),O=OBJ[o];if(O&&O.w)continue;if(O&&O.door){door++;if(O.iron)iron++;continue}if(o==25)bed=[a,b];if(o==23||o==24)light++;const g=this.g(a,b);if(g==7||g==11)floor++;cells++;if(this.t(a,b))roof++;if(O&&O.trap)trap++;if(seen.size>110)return{ok:false,open:true,why:'aberta ou grande demais'};for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d);if(!seen.has(k)){seen.add(k);q.push([a+c,b+d])}}}
  const why=!door?'falta uma porta':!bed?'falta uma cama':!light?'falta luz (lampião)':floor<6?'faltam pisos (6 no mínimo)':'';return{ok:!why,why,bed,door,iron,trap,cells,roof:roof/Math.max(1,cells),closed:door>0||cells<110}}
}
