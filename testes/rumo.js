// monstro que contorna obstaculo: node testes/rumo.js
const{t,fim}=require('./base'),{caminhoB}=require('../js/rumo.js');
const mapa=s=>{const L=s.trim().split('\n').map(l=>l.trim());return(x,y)=>!L[y]||L[y][x]!='.'};
let m=mapa(`........
 ..####..
 ..#..#..
 ..#..#..
 ........`),r=caminhoB(m,3,4,3,0);t('da a volta no U',!r.falta&&r.L.length>=6&&r.L.every(([x,y])=>!m(x,y)));
t('nao corta quina',r.L.every(([x,y],i)=>{const[a,b]=i?r.L[i-1]:[3,4];return Math.abs(x-a)<2&&Math.abs(y-b)<2&&(x==a||y==b||!m(x,b)&&!m(a,y))}));
m=mapa(`.....
 .###.
 .#.#.
 .###.
 .....`);r=caminhoB(m,0,0,2,2);t('sem passagem, chega perto',r.falta>0&&r.falta<=2&&r.L.length>0);
r=caminhoB(()=>false,0,0,9,0);t('livre vai reto',r.L.length==9&&!r.falta);
r=caminhoB(()=>true,0,0,5,5);t('preso nao anda',!r.L.length);
const z=Date.now();for(let i=0;i<200;i++)caminhoB((x,y)=>(x*7+y*13)%5==0,0,0,20,17);t('rapido',Date.now()-z<800);console.log(((Date.now()-z)/200).toFixed(2)+' ms cada');fim();
