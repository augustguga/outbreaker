// o que sobrou do mundo: node testes/estrut.js
const{t,fim}=require('./base'),fs=require('fs'),vm=require('vm'),R=__dirname+'/../js/',c={console,Math,performance};vm.createContext(c);vm.runInContext(fs.readFileSync(R+'util.js','utf8').split('\n').slice(0,12).join('\n')+'\n;this.hash2=hash2;this.fbm=fbm',c);
const{Sobras,PLANTA,LETRA,RE}=require('../js/estrut.js');
for(const k in PLANTA){const P=PLANTA[k];t(k+' letras',P.l.every(l=>[...l].every(z=>z==' '||LETRA[z])));t(k+' tem braseiro e bau',/b/.test(P.m)&&/c/.test(P.m));t(k+' cabe na casa',P.r<=20);t(k+' nomes',P.n.length==3)}
const H={};for(const sd of[11,77,4242,90210]){const S=new Sobras(sd,c.hash2,(x,y)=>[0,1,2,3,4,5,6,7,9][Math.abs(Math.floor(x/200)+Math.floor(y/200)*3)%9],()=>1,()=>1);let n=0;
 for(let j=-8;j<8;j++)for(let i=-8;i<8;i++){const q=S.sitio(i,j);if(!q)continue;n++;H[q.t]=(H[q.t]||0)+1;
  /* todo bau e todo braseiro se alcanca a pe, vindo de fora */
  const so=(x,y)=>{const e=S.em(x,y);return e&&e[1]&&![213,225,8].includes(e[1])},F=[[q.x-q.r-3,q.y]],V=new Set([F[0]+'']);for(let a=0;a<F.length;a++){const[x,y]=F[a];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v,z=X+','+Y;if(V.has(z)||Math.max(Math.abs(X-q.x),Math.abs(Y-q.y))>q.r+4||so(X,Y))continue;V.add(z);F.push([X,Y])}}
  for(let y=q.y-q.r;y<=q.y+q.r;y++)for(let x=q.x-q.r;x<=q.x+q.r;x++){const e=S.em(x,y);if(e&&[12,226,224].includes(e[1]))t(`${q.t} ${sd} ${q.k} giro ${q.g} alcanca ${e[1]}`,[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>V.has((x+u)+','+(y+v))))}}
 t('quantidade '+n,n>110&&n<230)}
t('todos aparecem '+JSON.stringify(H),Object.keys(PLANTA).every(k=>H[k]>8));
const A=new Sobras(5,c.hash2,()=>0,()=>1,()=>1),q=[...Array(40).keys()].map(i=>A.sitio(i,3)).find(Boolean);A.no.add(q.k);A.c.clear();t('lugar proibido some',!A.sitio(q.i,q.j));t('agua barra',[...Array(30).keys()].every(i=>!new Sobras(5,c.hash2,()=>0,()=>0,()=>1).sitio(i,1)));
fim();
