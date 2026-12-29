// a cabeca dos monstros da superficie: node testes/bando.js
const{t,fim}=require('./base'),{corteB,ajudaB,guardaB,postosB}=require('../js/bando.js');
const p={x:0,y:0,vx:97,vy:0},a=corteB(p,{x:-150,y:0},1),b=corteB(p,{x:-150,y:0},2);t('corta a frente',a[0]>60&&b[0]>60);t('um de cada lado',Math.sign(a[1])!=Math.sign(b[1]));t('barra a porta',corteB(p,{x:-150,y:0},1,{x:300,y:9})+''=='300,9');t('voce parado, abre o circulo',Math.hypot(...corteB({x:0,y:0,vx:0,vy:0},{x:-150,y:0},1))<60);
t('comeco sem bando',ajudaB(1)==0&&guardaB(2)==0&&ajudaB(12)==3);
for(const n of[1,2,3]){const L=postosB({x:0,y:0},{x:800,y:300},n);t(n+' postos no caminho',L.length==n&&L.every(q=>{const d=Math.hypot(q[0],q[1]);return d>300&&d<420}))}
// perseguicao em fila contra cerco: quanto tempo ate alguem encostar em quem foge em linha reta
const foge=(cerco)=>{const P={x:0,y:0,vx:97,vy:0},M=[{x:-90,y:0},{x:120,y:-190},{x:140,y:200}];for(let T=0;T<20;T+=.05){P.x+=P.vx*.05;M.sort((q,z)=>Math.hypot(q.x-P.x,q.y-P.y)-Math.hypot(z.x-P.x,z.y-P.y));for(let i=0;i<3;i++){const m=M[i],d=Math.hypot(m.x-P.x,m.y-P.y);if(d<15)return T;const g=cerco&&(m.x>P.x?d>30:i&&d>62)?corteB(P,m,i):[P.x,P.y],r=Math.atan2(g[1]-m.y,g[0]-m.x);m.x+=Math.cos(r)*92*.05;m.y+=Math.sin(r)*92*.05}}return 99};const f=foge(0),c=foge(1);console.log('fila',f==99?'nunca alcança':f.toFixed(1)+'s','| cerco',c==99?'nunca alcança':c.toFixed(1)+'s');t('cerco alcanca quem corre em linha reta',c<f&&c<10);
fim();
