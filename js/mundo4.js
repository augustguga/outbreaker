'use strict';
/* ================= O MUNDO VARIADO: arvores, pedras, veios, moitas, tumulos, cristais e entradas por bioma (assets/mundo.webp) =================
   So a pintura muda: mesmo objeto, mesma colisao, mesma coleta. Cada ladrilho escolhe sempre a mesma peca. Se a imagem faltar, vale o desenho de antes */
// objeto: {bioma: [peso do desenho antigo, [peca, altura, peso]...]}; '*' vale para os biomas sem lista propria
const VARM={
 1:{0:[1.6,['carv1',64,1],['carv2',62,.8],['carv4',62,.8],['carv5',62,.5],['tilia',60,.55],['carv3',60,.3],['choupo',68,.35],['betula',60,.3],['macieira',48,.25],['hera',54,.25]],
    1:[1,['pin1',72,.5],['pin2',62,.7],['pin3',70,.8],['pin4',72,1.4],['pin5',66,.3],['pin6',68,.6],['oco',52,.2]],
    6:[0,['fun1',64,1],['fun2',56,.9],['fun3',60,.9],['fun4',48,.45],['fun5',58,.9],['fun6',58,.6],['luz2',50,.5],['luz3',62,1],['luz4',50,.5],['luz5',46,.4],['luz6',46,.6]],
    9:[0,['jar1',64,1.2],['jar2',58,.8],['jar3',58,.9],['rosa',42,.5],['carv1',62,.5]]},
 2:{1:[.5,['mor1',54,.6],['mor2',52,.4],['mor3',54,.35],['mor5',50,.5],['mor6',50,.4]],
    2:[.9,['mangue',58,1],['cipreste',58,.7],['chorao',60,1],['forca',50,.5],['orelha',58,.7],['garra',54,.7],['mor6',50,.2]],
    3:[.5,['mor1',56,.8],['mor2',54,1],['mor3',56,.6],['mor4',54,.7],['mor5',50,.6],['mor6',52,.6]]},
 10:{'*':[1.5,['nev1',46,.35],['nev2',70,.8],['nev3',52,.3],['nev4',70,1],['nev5',44,.25],['nev6',58,1]]},
 3:{0:[1,['pmusgo',25,1],['ppilha',20,.25]],1:[.8,['pmusgo',25,.8],['pruna',33,.3],['ppilha',20,.2]],2:[.4,['plodo',27,1],['pmusgo',24,.5]],3:[.7,['pcranio',28,.6],['ppilha',20,.4]],4:[.3,['pneve',27,1]],5:[.3,['pcarne',27,1]],6:[.6,['pruna',33,.4],['pmusgo',24,.5]],7:[.5,['cri6',22,.5],['ppilha',20,.4]],9:[.2,['pmarm',26,1],['anjo',46,.3],['arco',50,.2],['tcoluna',34,.4]]},
 4:{'*':[.5,['cob1',25,1],['cob2',25,1],['cob3',25,1]]},5:{'*':[.5,['fer1',25,1],['fer2',25,1]]},
 6:{'*':[.25,['res1',31,1],['res2',23,.5]],3:[.5,['res2',24,1],['res1',31,.6]]},
 7:{0:[1.5,['moi1',19,.35]],1:[.6,['moi1',20,.8],['moi2',18,.6]],2:[.3,['moi6',20,1]],6:[.3,['moi2',18,1],['moi5',18,1]]},
 8:{'*':[1.6,['tchifre',17,.6]]},
 9:{'*':[.7,['car1',50,.7],['car2',52,.5],['car3',26,.45],['car4',21,.8],['car5',40,.4],['car6',26,.5]]},
 13:{1:[0,['eraiz',52,1]],2:[0,['etijolo',50,1]],3:[0,['ecaveira',54,1]],4:[0,['egelo',52,1]],5:[0,['eboca',46,1]],9:[0,['emarm',58,1]]},
 14:{'*':[1,['tcoluna',34,.7]],3:[.6,['tcoluna',34,.6],['tcaveiras',32,.7]]},
 15:{'*':[.12,['tcruz',26,.8],['testela',28,.5],['telmo',27,.6],['tcapuz',25,.5],['tsarc',21,.45],['tcova',16,.35]]},
 42:{'*':[.7,['toco1',27,.6],['toco2',22,.5],['tora',17,.6]]},43:{'*':[1,['poco',30,1]]},
 63:{'*':[.5,['cri1',40,1],['cri2',24,.7],['cri3',46,.5],['cri4',46,.35],['cri5',46,.6]]}};
const MUNV=new Map();let MUNW='';
{const v0=window.tomN;
 window.tomN=function(a,i,j,o){const V=VARM[o];if(!V||!a||!ATLAS.w_carv1)return v0?v0(a,i,j,o):a;const wk=W.seed+'|'+W.gen;if(MUNW!=wk||MUNV.size>9000){MUNV.clear();MUNW=wk}
  const k=i+','+j+','+o;let r=MUNV.get(k);if(r===undefined){r=null;const L=V[W.bioO(i,j)]||V['*'];if(L){let s=L[0];for(let n=1;n<L.length;n++)s+=L[n][2];let q=hash2(i,j,441)*s-L[0];if(q>=0)for(let n=1;n<L.length;n++)if((q-=L[n][2])<0){const t=L[n],g=o==13?1:.88+Math.floor(hash2(i,j,442)*4)*.085;r=['w_'+t[0],t[1]*g,''];break}}MUNV.set(k,r)}
  return r||(v0?v0(a,i,j,o):a)}}
{const aL=A.load;A.load=async function(...a){const i=new Image(),p=new Promise(r=>{i.onload=()=>r(1);i.onerror=()=>r(0);i.src='assets/mundo.webp?'+VERS}),[r,ok]=await Promise.all([aL.apply(this,a),p]);if(ok)for(const k in ATW)ATLAS['w_'+k]=[...ATW[k],i];return r}}
