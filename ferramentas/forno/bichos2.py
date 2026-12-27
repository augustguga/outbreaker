from bichos1 import *
mat('gelo','#1a3a5a','#5aa0cc','#e8fbff','cristal',.9,1.0);mat('quartzo','#2a1a48','#7a5ab0','#e4ccff','cristal',.9,.9);mat('pedra','#16141c','#4a4654','#9a94a0','carne',1.2,.05);mat('vidro','#0a2a26','#2e8a78','#c8fff0','cristal',.5,1.2);mat('quit','#0e0a14','#3c2a44','#a07890','quitina',.6,.8);mat('quitv','#1c0608','#6a1420','#d85a50','quitina',.6,.8)
mat('chapeu','#2a0a1e','#7a2a4a','#d8889a','carne',.8,.4);mat('fungo','#2e2824','#968878','#eee0c8','carne',.6,.2);mat('pena','#100c18','#3a3044','#8a7a90','pelo',1,.05);mat('penab','#3a3444','#a89ca4','#fff4ec','pelo',.9,.05);mat('asa','#160a1c','#54304e','#a8748c','membrana',.4,.1);mat('asav','#26060c','#7a1a22','#d86048','membrana',.4,.15);mat('asal','#3a2a18','#b88a48','#ffe8a8','membrana',.4,.2);mat('ouro','#3a200c','#a8742a','#ffe08a','osso',.3,1);mat('noiva','#3a2a34','#b0a0a4','#f4ece4','pano',.8,.05);mat('rubro','#1c0408','#6a0e1a','#c83a3a','pano',.8,.1);mat('raposa','#260c08','#8a3416','#e88a3e','pelo',.8,.08);mat('brilho','#ff9a3a','#ffc45a','#ffffff','liso',0,0,1.15);mat('ambar','#4a2008','#c87a1e','#ffe49a','carne',.3,.9,.35);mat('raio','#8a7aff','#c8baff','#ffffff','liso',0,0,1.2);mat('jele','#1a1440','#5a48a0','#c4a8f0','carne',.5,.9);mat('cerebro','#3a1430','#a0486e','#f0a8b8','carne',1.6,.6);mat('corda','#8a7a50','#e8d8a0','#ffffff','liso',0,.8,.5);mat('tubar','#141c28','#3e5264','#9ab4bc','carne',.5,.6);mat('sino','#1a140e','#5c4a30','#c0a060','osso',.6,.9);mat('cera','#1e1614','#6e5c4c','#cdb898','carne',.8,.35);mat('preto','#040306','#141018','#3a3444','pano',.6,.1);mat('alga','#06140e','#1e4430','#5a8a50','pano',.6,.3)
def fuma(q,p,n,l,cor='trapo',amp=1.2,sp=.8):
    for i in range(n):x=(i-(n-1)/2)*sp;q.tent((p[0]+x,p[1],p[2]+(i%3)-1),-math.pi/2+(i-(n-1)/2)*.07,l*(.8+.3*((i*5)%4)/3),1.5,cor,i*.13,amp,7,.3)
def braco(q,o,m,r,mt,z,garra=3.6,n=4,joe=1):
    q.perna((o[0],o[1],z),(m[0],m[1],z+1),r,mt,joe,.5,r*.5);q.garra((m[0],m[1],z+1.3),math.pi+(q.atk*.4),garra,n,mt if garra<2 else 'garra',1,.34)
def quad(q,o):
    """quadrupede: o = medidas em unidades"""
    a=q.atk;H=o['H'];b=q.res*H*.012;L=o['L'];k=H/30;q.push(-a*4*k,-q.morte*H*.3-(1.6*k*abs(a) if a<0 else 0),a*.12-q.dor*.13);pl=o['m'];r=o.get('r',2.6)*k;y=o.get('y',.52)*H
    for x,z,f in((-L*.42,-3,.55),(-L*.3,3,.05),(L*.42,-3,.3),(L*.54,3,.8)):
        fx,fy=passo(q,f,4*k);h=(-L*.3 if x<0 else L*.38,y+b,z*.7*k);ft=(x-fx-(3*k*max(0,a) if x<0 else 0),1*k+fy+(5*k*max(0,a) if x<0 and z>0 else 0),z*k);q.perna(h,ft,r,o.get('mp',pl),-1 if x<0 else 1,.58,r*.38);q.garra((ft[0],ft[1],z*k+.4),math.pi+.3,o.get('g',2.8)*k,3)
    t=o.get('t',4.6)*k;q.fio([(L*.42,y+1*k+b,0),(L*.1,y+2*k+b,0),(-L*.34,y+3*k+b,0)],[t*.9,t*o.get('cint',.8),t*1.05],pl);return a,b,y,k
@bicho('rastejante',20,52)
def rast(q):
    a=q.atk;b=q.res*.3;q.push(-a*4,-q.morte*4,a*.08-q.dor*.12)
    for i,(x,z,f) in enumerate(((-13,-4,.5),(-10,4,0),(12,-4,.25),(16,4,.75),(3,-5,.9),(1,5.5,.4))):
        fx,fy=passo(q,f,4);h=((-5 if x<0 else 6 if x>5 else 1),9.5+b,z*.5);ft=(x-fx-(3*max(0,a) if x<0 else 0),.8+fy+(4*max(0,a) if x<0 and z>0 else 0),z);q.perna(h,ft,1.5,'palido',(-1 if x<4 else 1),1.05,.7);q.garra((ft[0],ft[1],z+.4),math.pi+.1,3.4,4,'palido',1,.3)
    q.fio([(8,9.5+b,0),(2,11+b,0),(-5,10+b,0)],[3,2.5,3.6],'palido')
    for i in range(8):q.ell((8-i*1.9,12.6+b-abs(i-3)*.14,.4),.95,.9,.9,'osso')
    for i in range(5):q.fio([(-5+i*1.8,12+b,2.5),(-4.4+i*1.8,9+b,3.8),(-4.7+i*1.8,7+b,2)],[.4,.4,.2],'osso',.2)
    q.fio([(-6.5,10+b,0),(-10,9.2+b,.4)],[1.6,1.3],'palido');g=q.cranio((-12-max(0,a)*2,9.4+b,1),3.1,.15+a*.2,'humano','palido',None,'#ffffff',2)
    for i in range(6):q.tent(g(-.3-i*.1,.8-i*.2,.4-i*.1),-1.9+i*.12,8,.7,'oco',i*.2,.6,6)
    q.pop()
@bicho('carpideira',35,40,'#6a8aff')
def carp(q):
    a=q.atk;b=q.osc(0)*.9;q.push(-a*4,b-q.morte*8,a*.14-q.dor*.14);fuma(q,(1,15,0),9,14,'trapo',1.1,1.1)
    q.fio([(.5,12,0),(0,20,0),(-.5,25,0)],[4.4,3.2,2.9],'trapo');q.ell((-2.4,21,2),1.9,3.6,1.2,'palido')
    for s in(-1,1):m=(-6-3*max(0,a)*(1+s*.3),29-6*max(0,a)+s*.6) if a else (-4.6,28.5+s*.4);braco(q,(0,24.5),m,1.05,'palido',s*2.6,4.2,5,1)
    g=q.cranio((-2-max(0,a)*2,30,1),3.3,-.12+a*.2,'humano','palido',min(1,.5+q.boca*.8),'#9ad0ff',1)
    for s in(.45,.16):p=g(.42,-.05,s+.12);q.fio([p,(p[0]-.3,p[1]-3.4,p[2]+.2),(p[0]-.1,p[1]-6-q.osc(s),p[2])],[.42,.32,.06],'oco',.1)
    for i in range(11):q.tent(g(-.1-i*.08,1.0-i*.13,.7-i*.13),-1.0-i*.1,18+(i%3)*3,1.15,'preto',i*.09,.7,9,-.5)
    q.fio([g(.5,.75,.1),g(-.2,1.1,.1),g(-.9,.7,.1)],[.8,1.5,1.6],'preto');q.pop()
@bicho('enxame',30,46,'#ffd24a')
def enx(q):
    a=q.atk;mo=q.morte
    R=[(math.sin(i*2.399)*(3+i*.62),math.cos(i*2.399)*(2.6+i*.5)) for i in range(17)]
    for i,(x,y) in enumerate(R):
        ph=i*.31;X=x+q.osc(ph)*1.6-a*(5+(i%4)*2.4);Y=16+y+q.osc(ph+.25)*1.5-mo*(8+i%5);z=(i%5)-2;r=1.5+(i%3)*.45
        f=q.osc(ph,2)
        for s in(-1,1):q.pol([(X+.6,Y+r*.5),(X+2.6+s,Y+r*2.7+f*1.5),(X+4.6+s,Y+r*2+f*2),(X+2.6,Y+.4)],z-.4*s,'asa',.3)
        q.fio([(X,Y,z),(X+r*1.5,Y-.3,z),(X+r*3.1,Y-1.5,z)],[r*.82,r*.95,.15],'quitv' if i%3 else 'quit');q.globo((X-r*.8,Y+.2,z+.5),r*.95,'#ffb020',(-.35,0))
        q.fio([(X-r*1.3,Y-r*.6,z),(X-r*2,Y-r*1.2-q.boca,z+.2)],[.3,.06],'garra');[q.fio([(X+s*.7,Y-r*.7,z),(X+s*.9-.6,Y-r*1.6,z),(X+s*.9-.2,Y-r*2.2,z)],[.24,.2,.06],'garra') for s in(0,1,2)]
@bicho('afogado',42,46,'#4affd0')
def afog(q):
    a=q.atk;b=q.res*.5;q.push(-a*4,-q.morte*11,a*.14-q.dor*.12)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,3.4);q.perna((1.5,16+b,s*2.4),(1.5-fx+s*1.4,1.4+fy,s*3),2.9,'mar',-1,.4,2);q.ell((.2-fx+s*1.4,1.5+fy,s*3+.6),2.7,1.4,1.6,'mar')
    q.ell((1,20+b,0),7.6,8.4+b*.4,6.6,'mar');q.ell((-2.6,18.6+b,3),5,6,4.6,'ventre');q.ell((0,29+b,0),6,4.6,4.8,'mar')
    q.fio([(-5.6,24+b,6.2),(-3.4,19+b,7.6),(-4,13.6+b,6)],[.5,.75,.4],'boca');[q.cap((-5.4+i*.2-(i-3)*.12,23.4-i*1.4+b,7.2),(-3-(i-3)*.12,23.2-i*1.4+b,8),.22,.18,'osso',.1) for i in range(7)]
    for i in range(3):q.tent((-3.6,20-i*2+b,7.6),math.pi+.4-i*.3,6+3*max(0,a),.8,'sangue',i*.3,1.3,7)
    for s in(-1,1):m=(-9-5*max(0,a),13+7*max(0,a)+q.osc(.2*s)) ;braco(q,(-.5+s*.4,29+b),m,2,'mar',s*5,3.8,4,1)
    g=q.cranio((-4-max(0,a)*2,34.6+b,1.6),4.2,.0+a*.15,'cao','mar',None,'#b8ffe8',1,carne='mar')
    q.fio([g(.1,.7),g(.6,2.1),g(1.6,2.4),g(2.2,1.6+.2*q.osc(.1))],[.5,.35,.25,.2],'mar');q.ell(g(2.25,1.35+.2*q.osc(.1),.1),1.1,1.2,1.1,'brilho');q.luz(g(2.25,1.35),8,'#8affd8',.8)
    for i in range(7):q.tent((4-i*1.7,33+b-(i%2)*2,4-i*.3),-1.5-i*.05,13+(i%3)*4,1,'alga',i*.2,.8,7)
    for i in range(9):t=i*2.4;q.cap((3+math.cos(t)*3.6,21+math.sin(t)*4+b,6),(3.4+math.cos(t)*4.2,21+math.sin(t)*4.6+b,7.4),1,.6,'osso',.1);q.ell((3.5+math.cos(t)*4.3,21+math.sin(t)*4.7+b,7.7),.42,.42,.3,'oco')
    q.pop()
@bicho('costela',34,42,'#ff8a5a')
def cost(q):
    a=q.atk;b=q.res*.35;q.push(-a*5,-q.morte*12,a*.18-q.dor*.14)
    for s,f in((-1,.5),(1,0)):
        fx,fy=passo(q,f,4);h=(1.6,15+b,s*1.6);ft=(1-fx+s*1.6,1+fy,s*2);j=q.perna(h,ft,1.05,'osso',-1,.5,.7);q.ell(j,1.35,1.3,1.2,'osso');q.garra((ft[0],ft[1],s*2+.3),math.pi+.1,3,3,'osso')
    q.ell((1.8,15.4+b,0),3,2,2.6,'osso')
    for i in range(6):q.ell((1.8-math.sin(i*.4)*.7,16.6+i*1.75+b,-.6),1.1,.95,1,'osso')
    # caixa toracica que abre e fecha como boca
    op=q.boca*3.2;q.ell((-.6,22+b,-1),3.6,4.6,1.4,'sangue');q.luz((-.8,22+b),8,'#ff5a2a',.5);q.ell((-1.2,22+b+q.osc(0,2)*.2,1),1.9,2.3,1.6,'sangue')
    for i in range(6):
        y=26-i*1.65+b;l=5.4-abs(i-2)*.5
        for s in(-1,1):q.fio([(1.6,y+.8,s*1.2),(-1.6,y+.5,s*(4.2+op*.35)),(-l,y-.9+(op*.25 if i<3 else -op*.25),s*(2.2+op*.7)),(-l-1.5,y-1.4+(op*.4 if i<3 else -op*.4),s*(.6+op*.8))],[.55,.62,.5,.07],'osso',.2)
    q.fio([(-1.6,27+b,3.6),(2.6,27.8+b,0)],.7,'osso')
    for s in(-1,1):m=(-9-6*max(0,a),15+11*max(0,a)-(3*a if a<0 else 0)+q.osc(s*.2)) ;j=q.perna((1,27+b,s*3.4),(m[0],m[1],s*3.6+1),.95,'osso',1,.62,.6);q.ell(j,1.15,1.1,1,'osso');q.garra((m[0],m[1],s*3.6+1.3),math.pi+a*.3,5,4,'osso',1,.33)
    q.fio([(1,28+b,0),(-.8,30.6+b,.4)],[.9,.8],'osso');q.cranio((-2.4-max(0,a)*2.4,32+b,.8),3.2,.05+a*.15,'humano','osso',None,'#ff6a2a',1)
    q.fio([(3.2,26.4+b,-2),(5,20+b+q.osc(.1),-2),(6.4,14+b+q.osc(.3)*1.5,-2)],[1.6,1.7,.4],'trapo');q.pop()
@bicho('geada',34,42,'#aef0ff')
def gead(q):
    a=q.atk;b=q.osc(0)*1.1;q.push(-a*5,b-q.morte*9,a*.16-q.dor*.12)
    for i in range(9):an=-1.57+(i-4)*.16;l=9+(i*7%5)*1.6;q.fio([(i*.7-2.4,14,(i%3)-1),(i*.9-2.8+math.cos(an)*l*.5,14+math.sin(an)*l*.5,(i%3)),(i*1.1-3.4+math.cos(an)*l*.9+q.osc(i*.11)*.5,14+math.sin(an)*l,(i%3))],[1.9,1.3,.05],'gelo',.3)
    q.fio([(0,13,0),(0,19,0),(-.6,24,0)],[2.6,2,3.6],'gelo');q.ell((-1.4,20,1.2),1.7,2.4,1.3,'brilho') if 0 else q.luz((-1,20),7,'#8ae8ff',.7)
    for i in range(4):q.fio([(1.4,23.4-i*1.7,1),(-2,23-i*1.7,3.4),(-4,21.6-i*1.7,1.6)],[.45,.45,.1],'osso',.2)
    for i in range(9):an=.35+i*.27;l=6+(i*3%4)*2.2;q.cap((2.2+math.cos(an)*1,24.6+math.sin(an),-1.6),(2.2+math.cos(an)*l,24.6+math.sin(an)*l,-2.4),1.3,.05,'gelo',.2)
    for s in(-1,1):m=(-8-7*max(0,a),17+s+9*max(0,a)+q.osc(.2*s)) ;q.perna((-.4,24.4,s*3),(m[0],m[1],s*3.6+1),1.25,'gelo',1,.58,.8);q.garra((m[0],m[1],s*3.6+1.2),math.pi+a*.3,5.6,4,'gelo',1,.32)
    g=q.cranio((-3.4-max(0,a)*2,29.4,1),3.5,a*.2,'humano','osso',None,'#8af4ff',2)
    for i in range(6):q.cap(g(.3-i*.28,.8,.2),g(.1-i*.55,2.4+(i%2)*1-i*.16,.1),.75,.05,'gelo',.2)
    q.pop()
def coelho(q,H,mt,forte):
    a=q.atk;k=H/20;b=q.res*.3*k;hop=abs(math.sin(TAU*q.p))*2.4*k if q.anda else 0;q.push(-a*4*k,hop-q.morte*H*.28+max(0,a)*2*k,a*.15-q.dor*.14)
    for s in(-1,1):
        q.ell((3.4*k,5*k,s*2.6*k),3.9*k,3.6*k,2.2*k,mt,.5);sw=(1.5*k*math.sin(TAU*q.p) if q.anda else 0);q.fio([(5*k,3*k,s*3*k),(1*k+sw,.9*k,s*3.4*k),(-2*k+sw,.8*k,s*3.4*k)],[1.5*k,1*k,.8*k],mt);q.garra((-1.8*k+sw,.8*k,s*3.4*k),math.pi,2*k,3)
    q.fio([(4*k,6*k+b,0),(1.5*k,9*k+b,0),(-1.2*k,11*k+b,0)],[4*k,3.6*k,2.8*k],mt)
    # tambor de pele esticada no ventre
    q.ell((-1.6*k,7*k+b,2.2*k),2.9*k,3.3*k,1.5*k,'madeirat',-.35);q.ell((-2*k,7*k+b,3*k),2.3*k,2.7*k,1.2*k,'ventre',-.35);[q.cap((-2*k+math.cos(t)*2.6*k,7*k+b+math.sin(t)*3*k,3.2*k),(-2*k+math.cos(t)*2.1*k,7*k+b+math.sin(t)*2.4*k,3.9*k),.22*k,.2*k,'osso',.1) for t in np.arange(0,TAU,.8)]
    for s in(-1,1):m=(-3.4*k-(6*k*max(0,a) if s>0 else 2*k*max(0,a)),(6.8+1.6*q.osc(.25+.25*s,2))*k+b+4*k*max(0,a));q.perna((-1.6*k,10.6*k+b,s*2.2*k),(m[0],m[1],s*2.6*k+2*k),(1.5 if forte else .8)*k,mt,1,.34,.6*k);q.garra((m[0],m[1],s*2.6*k+2.3*k),math.pi,(3 if forte else 1.7)*k,3)
    g=q.cranio((-3*k-max(0,a)*1.5*k,14.4*k+b,.8*k),2.5*k,a*.15,'cao',mt,None,'#ff3a4a',2 if not forte else 3,carne=mt);q.fio([g(1.7,-.3,.2),g(1.85,-1.1-.2*q.boca,.3)],[.3*k,.12*k],'dente',.1);q.fio([g(1.7,-.3,-.05),g(1.95,-1-.2*q.boca,.0)],[.3*k,.12*k],'dente',.1)
    for s,an in((.4,1.75),(-.3,2.15)):
        w=q.osc(.1+s*.2)*.12-a*.35;P=g(-.2,.55,s);an-=w;m=(P[0]+math.cos(math.pi-an)*4.6*k,P[1]+math.sin(an)*4.6*k,P[2]);q.fio([P,m],[.9*k,1.15*k],mt)
        for i in range(4 if forte else 3):t=an-.45+i*.3;e=(m[0]+math.cos(math.pi-t)*3.6*k,m[1]+math.sin(t)*3.6*k,m[2]+.2);q.fio([m,((m[0]+e[0])/2,(m[1]+e[1])/2,m[2]+.4),e],[.75*k,.6*k,.12*k],mt if i%2 else 'palido',.4)
    if forte:
        for i in range(6):q.cap((3.4*k-i*.7*k,8*k+i*1*k+b,0),(6.4*k-i*.5*k,9.6*k+i*1.4*k+b,-.5),.7*k,.06*k,'osso')
    q.pop()
mat('madeirat','#2a140a','#6a3a1e','#b8804a','madeira',.7,.1);mat('esfola','#2a1210','#80483a','#d8a08a','carne',.9,.4)
@bicho('lebre',19,30)
def lebre(q):coelho(q,20,'esfola',0)
@bicho('lebrumbo',38,58)
def lebrumbo(q):coelho(q,38,'couro',1)
def mariposa(q,H,asa,corpo,n,olhos,nucleo):
    k=H/40;a=q.atk;y=H*.54+q.osc(0)*1.2*k-q.morte*H*.3;f=q.osc(.1,2)*.32+max(0,-a)*.4-max(0,a)*.5;q.push(-a*4*k,0,-q.dor*.2)
    for s in(-1,1):
        z=-3 if s<0 else -1;ox=2.4*k if s<0 else 0;up=f*(1 if s>0 else .8)
        def P(r,an):return((1.4*k+math.cos(an+up)*r*k) if s>0 else (-.6*k-math.cos(an+up)*r*.8*k),y+2*k+math.sin(an+up)*r*k)
        q.pol([P(0,0),P(8,-.5),P(15,-.75),P(17,-.55),P(14,-.3),P(18,-.2),P(13,.0),P(6,.2)],z*k,asa,.6,.2,s+1);q.pol([P(0,0),P(10,1.6),P(20,1.42),P(24,1.12),P(20,.92),P(22,.7),P(17,.52),P(18,.28),P(10,.1)],(z+.5)*k,asa,.6,.2,s+4)
        for an,r in((1.42,20),(1.12,24),(.7,22),(.28,18),(-.2,18),(-.55,17)):q.fio([P(0,an)+((z+1)*k,),P(r*.55,an+.05)+((z+1.2)*k,),P(r,an)+((z+1)*k,)],[.7*k,.4*k,.08*k],corpo,.2)
        if s>0 or n>1:c=P(13.5,.98);q.globo((c[0],c[1],(z+1.4)*k),2.4*k,olhos,(math.sin(TAU*q.p)*.3,0));c=P(11,-.42);q.globo((c[0],c[1],(z+1.3)*k),1.5*k,olhos,(0,.2))
    # abdome: saco de ovos translucido com larvas
    for i in range(5):t=i/4;q.ell(((1+t*4.4)*k,y-(1+t*8.6)*k+q.osc(.1)*t*k,.5*k),(3.1-t*1.3+(.4 if i%2 else 0))*k,(2.4-t*.7)*k,(2.8-t)*k,'ambar')
    q.luz((3*k,y-5*k),12*k,nucleo,.75);[q.fio([((1.6+i*.8)*k,y-(2+i*2)*k,3*k),((2.6+i*.7)*k,y-(2.6+i*2+.3*q.osc(i*.3))*k,3.2*k)],[.5*k,.4*k],'palido',.2) for i in range(4)]
    q.ell((0,y+2*k,1*k),3*k,3.3*k,2.6*k,corpo)
    for i in range(3):
        for s in(-1,1):x=(-6.5-i*.7-2*max(0,a))*k;q.fio([(-1.2*k,y+(1.4-i*1.2)*k,s*1.6*k),(-4.6*k,y+(1.4-i*2.4+s*.6)*k,(s*2+1)*k),(x+1.4*k,y-(3.4+i*2.2+q.osc(i*.2)*.6)*k,(s*2+1)*k)],[.7*k,.5*k,.08*k],corpo,.3)
    g=q.cranio((-2.6*k-max(0,a)*2*k,y+6.4*k,1.4*k),2.7*k,a*.15,'humano','osso',None,nucleo,2)
    for s in(.4,-.2):P2=[g(.1,.7,s),g(.6,2,s),g(.4,3.4,s),g(-.4,4.4,s)];q.fio(P2,[.4*k,.1*k],corpo);[q.cap(P2[j],(P2[j][0]-1.6*k,P2[j][1]+.9*k,P2[j][2]),.22*k,.04*k,corpo,.1) for j in(1,2,3)];[q.cap(P2[j],(P2[j][0]+1.4*k,P2[j][1]+1*k,P2[j][2]),.22*k,.04*k,corpo,.1) for j in(1,2,3)]
    for i in range(8):q.cap(g(-.7+.05*i,-.2-i*.12,.7-i*.2),g(-1.3+.0*i,-1.5-i*.05,.8-i*.2),.8*k,.1*k,'penab')
    q.pop()
@bicho('lume',26,46,'#ffd27a')
def lume(q):mariposa(q,27,'asa','pena',1,'#ffb02a','#ffd27a')
@bicho('lumiaria',42,72,'#ffe0a0')
def lumi(q):mariposa(q,43,'asal','quit',2,'#ff5a2a','#ffe49a')
def meduza(q,H,mt,n,cran,raio):
    k=H/40;a=q.atk;y=H*.66+q.osc(0)*1.4*k-q.morte*H*.3;c=1+q.osc(.05)*.05;q.push(-a*3*k,0,-q.dor*.2+a*.08)
    for i in range(n):t=(i+.5)/n;x=(t-.5)*17*k;q.tent((x,y-2*k,(i%3-1)*2*k),-1.57+(t-.5)*.5-max(0,a)*(.9 if x<0 else .3),(20+(i*5%4)*2.6)*k,(1.15+.35*(i%2))*k,mt if i%2 else 'sangue',i*.17,1.2,11,-.3*a,'raio' if raio and i%2 else None)
    for i in range(5):q.tent(((i-2)*2*k,y-2*k,3*k),-1.57+(i-2)*.1-.4*max(0,a),(13+i%2*3)*k,1.9*k,'cerebro',i*.21,.9,9)
    q.ell((0,y,0),11.4*k*c,8.4*k/c,9.4*k,mt);q.ell((-.6*k,y+2.4*k,3.4*k),8.4*k*c,5.4*k/c,6.6*k,'cerebro')
    q.fio([(-7*k,y+3*k,8*k),(-1*k,y+6.6*k,9*k),(6*k,y+4*k,8*k)],[.4*k,.6*k,.3*k],'boca')
    for i in range(11):t=i/10;x=(t-.5)*21*k*c;q.ell((x,y-3.4*k+abs(t-.5)*3.4*k,(5-abs(t-.5)*9)*k),1.5*k,1.9*k,1.5*k,mt)
    for i in range(3+cran):t=(i+.5)/(3+cran);q.globo(((t-.55)*13*k,y-.8*k+math.sin(t*3.1)*.8*k,(9-abs(t-.5)*6)*k),(1.7+.4*(i%2))*k,'#ffe45c' if raio else '#c88aff',(-.35+.2*q.osc(i*.2),-.1))
    if cran:
        for i in range(3):q.cranio(((i-1)*5*k,y+(6.6-abs(i-1)*1.8)*k,(4.6-abs(i-1))*k),1.9*k,.2,'humano','osso',.4+.3*q.osc(i*.3),'#c8f0ff',1)
        for i in range(4):
            x=(-9+i*6)*k;P=[(x,y-5*k,6*k)]
            for j in range(6):P.append((x+(((i*3+j*5+int(q.p*6)*7)%7)-3)*1.1*k-max(0,a)*j*1.6*k,y-(5+j*3)*k,6*k))
            q.fio(P,[.42*k,.1*k],'raio',.1);q.luz(P[3],7*k,'#a89aff',.5)
    q.luz((0,y+1*k),14*k,'#ffe45c' if raio else '#c88aff',.35);q.pop()
@bicho('medusa',40,46,'#c8a8ff')
def medu(q):meduza(q,40,'jele',8,0,0)
@bicho('tempestusa',58,70,'#a8b0ff')
def temp(q):meduza(q,58,'tubar',10,2,1)
def cogu(q,H,n):
    k=H/28;a=q.atk;b=q.res*.4*k;q.push(-a*3*k,-q.morte*H*.25,a*.14-q.dor*.14)
    for i in range(7):fx,fy=passo(q,i*.29,2*k);x=(-6+i*2)*k-fx;q.fio([((i-3)*.9*k,5*k,(i%3-1)*2*k),(x*.8,3.4*k+fy,(i%3)*2*k),(x*1.2,.6*k+fy,(i%3)*2*k),(x*1.5,.4*k+fy*.5,(i%3)*2*k)],[1.4*k,1*k,.7*k,.15*k],'casca')
    q.fio([(0,4*k,0),(.6*k,10*k+b,0),(0,16*k+b,0)],[4.4*k,3.4*k,3.6*k],'fungo')
    # rosto no talo
    q.ell((-1.8*k,8.6*k+b,3*k),2*k,(1.5+1.5*q.boca)*k,1.2*k,'boca');[q.cap((-3.4*k+i*.8*k,(9.8+q.boca)*k+b,3.8*k),(-3.4*k+i*.8*k,(8.9+q.boca*.5)*k+b,4.1*k),.3*k,.06*k,'dente',.1) for i in range(5)];[q.cap((-3.2*k+i*.8*k,(7.2-q.boca)*k+b,3.8*k),(-3.2*k+i*.8*k,(8-q.boca*.5)*k+b,4.1*k),.3*k,.06*k,'dente',.1) for i in range(5)]
    q.olho((-3*k,12.6*k+b,2.8*k),.95*k,'#a8ffb0');q.olho((0*k,12.9*k+b,3.4*k),1.1*k,'#a8ffb0');q.olho((1.8*k,11.4*k+b,3*k),.6*k,'#a8ffb0')
    y=17*k+b;q.ell((0,y,0),10.6*k,2.6*k,8*k,'fungo',a*.1)
    for i in range(15):t=(i-7)/7;q.cap((t*9.4*k,y-.4*k,(8-abs(t)*7)*k),(t*3.6*k,y-1.7*k,3.4*k),.35*k,.2*k,'fungo',.1)
    q.ell((.4*k,y+2.4*k,0),11.4*k,6*k+b*.6,8.6*k,'chapeu',a*.1)
    for i,(x,yy,r) in enumerate(((-6,3,1.6),(-1,5.6,2),(4.4,4.2,1.7),(7.6,1.6,1.1),(1.8,1.4,1.3),(-3.4,.8,1))):q.ell((x*k,y+yy*k,(8-abs(x)*.55)*k),r*k,r*.8*k,r*.6*k,'fungo');q.ell((x*k-.2*k,y+yy*k,(8.7-abs(x)*.55)*k),r*.45*k,r*.4*k,r*.4*k,'oco' if i%2 else 'boca')
    for s in(-1,1):m=(-8*k-4*k*max(0,a),(8+s+5*max(0,a)+q.osc(s*.2))*k);q.perna((-1.5*k,12*k+b,s*3*k),(m[0],m[1],s*3.6*k),1*k,'casca',1,.42,.55*k);q.garra((m[0],m[1],s*3.7*k),math.pi,3*k,3,'casca')
    for i in range(n):
        x=(7+i*4.6)*k*(1 if i%2 else -1)*(1 if i<2 else .72);yy=0;h=(7+(i*3%4)*1.6)*k;q.fio([(x,yy,4*k),(x+q.osc(i*.2)*.4*k,h,4*k)],[1.4*k,1*k],'fungo');q.ell((x-.3*k,h*.55,5.2*k),.6*k,(.6+.5*q.osc(i*.25)+.3)*k,.4*k,'oco');[q.ell((x+(d-.5)*1.1*k-.3*k,h*.78,5*k),.25*k,.35*k,.3*k,'oco') for d in(0,1)];q.ell((x,h+.6*k,4*k),2.7*k,1.7*k,2.4*k,'chapeu')
    q.luz((0,y+3*k),15*k,'#8affb0',.22);q.pop()
@bicho('chapeu',28,40,'#7affb0')
def chap(q):cogu(q,28,0)
@bicho('cogumestre',46,72,'#7affb0')
def cogm(q):cogu(q,45,4)
