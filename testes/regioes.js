// node testes/regioes.js: regioes grandes, vizinhas com sentido, tudo perto de casa, e mundos antigos iguais
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../js/',c={console,Math,performance};vm.createContext(c);
vm.runInContext(fs.readFileSync(R+'util.js','utf8').split('\n').slice(0,10).join('\n')+'\n;this.hash2=hash2;this.fbm=fbm;this.vnoise=vnoise',c);
const{Regioes}=require('../js/regioes.js');let ok=0,er=0;const t=(n,v)=>{v?ok++:(er++,console.log('FALHOU',n))};
const viz={},med=[];for(const sd of[11,77,4242,90210,123456789,3]){const r=new Regioes(sd,c.hash2,c.fbm,c.vnoise),L=[],A={};let n=0;
 for(let k=0;k<40;k++){const y=-600+k*30;let b=r.em(-600,y).b,m=0;for(let x=-600;x<600;x++){const q=r.em(x,y);A[q.b]=(A[q.b]||0)+1;n++;if(q.b==b)m++;else{const p=[b,q.b].sort().join('-');viz[p]=(viz[p]||0)+1;L.push(m);m=1;b=q.b}}}
 L.sort((a,b)=>a-b);med.push(L[L.length>>1]);const g=L.filter(x=>x>12);t('trecho grande '+sd+' '+g[g.length>>1],g[g.length>>1]>=55);
 for(const b of[0,1,2,3,4,5,6,7,9]){let d=1e9;for(let a=0;a<120;a++)for(let q=30;q<d;q+=6)if(r.em(Math.round(Math.cos(a*.0524)*q),Math.round(Math.sin(a*.0524)*q)).b==b)d=q;t(`bioma ${b} perto em ${sd}: ${d}`,d<430);t(`bioma ${b} tem area`,A[b]/n>.015)}
 t('clareira no meio',r.em(0,0).b==0&&r.em(20,-10).b==0);t('igual sempre',JSON.stringify(new Regioes(sd,c.hash2,c.fbm,c.vnoise).em(333,-210))==JSON.stringify(r.em(333,-210)));
 let tr=0;for(let x=-300;x<300;x+=3)for(let y=-300;y<300;y+=3)if(r.trilha(x,y)<1.7)tr++;t('ha trilhas '+tr,tr>150&&tr<2600)}
const S=Object.values(viz).reduce((a,b)=>a+b,0);t('neve nao encosta no deserto '+((viz['3-4']||0)+(viz['4-7']||0))/S,((viz['3-4']||0)+(viz['4-7']||0))/S<.06);
console.log(`regioes: ${ok} passaram, ${er} falharam; mediana de trecho ${med.join(' ')}`);process.exit(er?1:0);
