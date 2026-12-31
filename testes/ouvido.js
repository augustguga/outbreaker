// ouvido do jogo contra violoes de mentira: node testes/ouvido.js
const{G}=require('./conteudo.js'),{t,fim}=require('./base'),V=require('./violao.js'),SR=48000,In=G('In'),Au=G('Au');G('Au.ctx={sampleRate:48000,currentTime:0}');Object.defineProperty(Au,'t',{configurable:true,get:()=>0});
const M=[52,55,57,59,62,64,67,62,59,57,55,52,50,47,45,43],mel=(n,d)=>Array.from({length:n},(_,i)=>[.8+i*d,[M[i%16]],.6+.4*((i*5)%7)/6]),AC=[['Em',[40,47,52,55,59,64]],['C',[48,52,55,60,64]],['D',[50,57,62,66]],['Am',[45,52,57,60,64]]];
function roda(L,o,{des=0,errado=0,f}={}){let x=V.cena(SR,L,L[L.length-1][0]+1,o);if(f)f(x);V.bq(x,SR,'hp',70);V.bq(x,SR,'lp',6500);for(let i=0;i<x.length;i++)x[i]*=6;G(`PF.acu=1;PF.fone=1;PF.pfl={};In.inst="a";In.gate=.006;In.strict=1;In.ouv=new Ouvido(48000);In.pend=[];In.kb="a";In.pf=null;In.des=${des};In.src="mic"`);In.espia=null;let ev=0,ok=0,ms=[];In.listeners.clear();In.listeners.add(e=>{ev++;const q=L.reduce((a,b)=>Math.abs(b[0]-e.t)<Math.abs(a[0]-e.t)?b:a);e.exp=q[3]?{chord:q[3]}:{midi:q[1][0]+errado};e.chord=!!q[3];e.need=.085;e.resolve=r=>{if(In.check(e.exp,r).ok&&Math.abs(e.t-q[0]-.01)<.05){ok++;ms.push((In.ouv.hora(In.ouv.n)-q[0])*1000)}}});for(let p=0;p+256<=x.length;p+=256)In.chega(x.subarray(p,p+256),(p+256)/SR);ms.sort((a,b)=>a-b);return{ev,ok:ok/L.length,ms:ms[ms.length>>1]}}
const N={nivel:.012,ru:.0008,mole:.6};let r=roda(mel(24,.4),N);t('melodia no notebook '+JSON.stringify(r),r.ok>=.95&&r.ev<=26);t('nota confirmada em ate 60 ms',r.ms<60);
r=roda(mel(24,.4),N,{errado:1});t('nota errada nao passa '+r.ok,r.ok<=.05);r=roda(mel(24,.4),N,{errado:2});t('um tom acima nao passa '+r.ok,r.ok<=.05);
r=roda(mel(30,.16),{...N,mole:.4});t('melodia rapida '+r.ok,r.ok>=.9);r=roda(mel(24,.4),{nivel:.004,ru:.001,mole:.97});t('dedo macio e longe '+r.ok,r.ok>=.9);
r=roda(mel(24,.4),{nivel:.01,ru:.004,mole:.7});t('ventilador '+r.ok,r.ok>=.85);
r=roda(mel(24,.4),{...N,des:-85});t('meio tom abaixo, sem ensinar, erra '+r.ok,r.ok<.2);r=roda(mel(24,.4),{...N,des:-85},{des:-.85});t('meio tom abaixo, ensinado, acerta '+r.ok,r.ok>=.95);
const ac=Array.from({length:16},(_,i)=>[.8+i*.6,AC[i%4][1],.8,AC[i%4][0]]);r=roda(ac,N);t('acordes '+JSON.stringify(r),r.ok>=.9&&r.ms<130);
{const O=new(G('Ouvido'))(SR),x=V.cena(SR,[],6,{ru:.003});let n=0;for(let p=0;p+256<=x.length;p+=256)n+=O.poe(x.subarray(p,p+256),(p+256)/SR).length;t('quarto vazio nao vira nota: '+n,n<=2)}
const A=G('aprendeT'),Q=G('pecaT'),b={bd:A([[3,0,-3],[3.1,0,-3]]),hh:A([[-3,0,3],[-3,.1,3]])};t('peca mais parecida',Q([2.8,0,-2.9],b).k=='bd'&&Q([-2.5,0,2],b).k=='hh');
fim('ouvido');
