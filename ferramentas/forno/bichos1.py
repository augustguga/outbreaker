from motor import *
B={}
def bicho(k,h,w=None,rim='#7a5aff'):
    def d(f): B[k]=dict(f=f,h=h,w=w or h*1.6,rim=rim);return f
    return d
mat('couro','#1c1020','#5a3a4e','#a8808a');mat('palido','#3a2a38','#9a8890','#e8dcd4','carne',.6,.25);mat('trapo','#0e0814','#2e2038','#6a5474','pano',.7,.05)
mat('pelen','#0c0a14','#2c2838','#74708a','pelo',.8,.1);mat('neve','#2a3448','#8a9cb4','#eef6ff','pelo',.7,.15);mat('casca','#1a100c','#5a3c26','#a87c4c','madeira',.8,.05);mat('musgo','#0e1a10','#3a5a30','#8ab050','pelo',.6,.05)
mat('sangue','#28040a','#8a1420','#e84a40','carne',.7,.6);mat('brasa','#1a0a0c','#4a1c18','#a8482c','carne',.8,.15);mat('fogo','#ff5a1e','#ff8a2a','#ffd27a','liso',0,0,1.1);mat('mar','#081a26','#1e5468','#6ac0c4','carne',.5,.8);mat('ventre','#3a4a50','#9ab0a8','#e8f0dc','carne',.4,.5)
def passo(q,f,a=1): # posicao do pe no ciclo: (avanco, altura)
    if not q.anda:return 0,0
    t=(q.p+f)%1;return ((1-2*t/.6) if t<.6 else -1+2*(t-.6)/.4)*-a*-1, (0 if t<.6 else math.sin((t-.6)/.4*math.pi)*a*.75)
@bicho('lobo',30,56,'#8ac4ff')
def lobo(q):
    lobao(q,'neve','#7ad8ff',1)
def lobao(q,pl,olho,k,cab=1,carne='sangue'):
    a=q.atk;b=q.res*.35;dx=-a*5-0;q.push(dx,-q.morte*7+(-2 if a<0 else 0)*abs(a),a*.12-q.dor*.15);z=0
    pes=[(-9,.0,-3.5,.55),(-6.5,0,3.5,0),(9,0,-3.5,.25),(12,0,3.5,.75)]
    for i,(x,y,zz,f) in enumerate(pes):
        fx,fy=passo(q,f,4);h=(-6.5+(x<0)*0 if x<0 else 9.5,14+b,zz*.7);ft=(x-fx-(3*max(0,a) if x<0 else 0),1+fy+(4*max(0,a) if x<0 and zz>0 else 0),zz);j=q.perna(h,ft,2.7,pl,-1 if x<0 else 1,.62,.9);q.garra((ft[0],ft[1],zz+.5),math.pi+.35,3,3,'garra')
    q.fio([(11,16+b,0),(5,17+b,0),(-2,17.5+b,0),(-7,17+b,0)],[4.2,4.4,5.2,5],pl)
    # costelas abertas no flanco, carne por dentro
    q.ell((2.5,15.6+b,3.4),4.6,3.4,1.8,carne)
    for i in range(5):
        x=-1+i*1.9;q.fio([(x,19+b,4),(x+.9,16.6+b,5.7),(x+.2,13.4+b,4.6)],[.55,.5,.2],'osso',.2)
    for i in range(9):x=-7+i*2.3;q.cap((x,20.4+b-abs(i-3)*.18,0),(x+1.6,24.5+b-abs(i-3)*.35+(i%2),-.5),1.1,.1,pl)
    q.fio([(13,16+b,0),(17,14+b+q.osc(.1)*1.4,0),(21,13+b+q.osc(.3)*2.4,0)],[2.4,2.2,.3],pl)
    for i in range(5):t=i/4;q.cap((13+t*7,16-t*2.6+b,0),(16+t*7,19-t*4+b+q.osc(.2+t*.2),-1),1,.1,pl)
    for s,ang,dy in([(0,.05,0)] if cab==1 else [(-3,.45,5),(3,-.1,-1)]):
        cx,cy=-13-max(0,a)*3+(2 if dy>0 else 0),21+b+dy+a*1.5;q.fio([(-7,18+b,s*.6),(cx+1,cy-.5,s)],[4.4,3],pl);g=q.cranio((cx,cy,s+1.5),3.5,ang-.15+a*.12,'cao','osso',None,olho,2,carne=pl)
        for e in(.0,.45):q.cap(g(-.25,.5,.2-e),g(-.95,1.45,.1-e),.9,.1,pl)
        for i in range(4):q.cap(g(-.5-i*.2,.2-i*.2,.1),g(-1.6-i*.1,.35-i*.45,0),.9,.1,pl)
    q.pop()
@bicho('murmurador',36,34)
def murm(q):
    a=q.atk;b=q.res*.4;q.push(-a*4,-q.morte*8,a*.15-q.dor*.12)
    # corpo esguio de pano, muitas bocas
    for i in range(7):
        x=-4+i*1.35;q.fio([(x*.55,20+b,0),(x*.9+q.osc(i*.13)*.5,9,.5),(x*1.25+q.osc(i*.17,1)*1.4,.6+(i%3)*.9,1-(i%2))],[2.5,2.2,.5],'trapo')
    q.ell((0,20+b,0),4.6,6.4,3.6,'palido');
    for x,y,r in((-1.6,22,1.5),(1.5,19,1.25),(-1,16.4,1.05)):
        q.ell((x,y+b,3.2),r*1.35,r*.85*(1+.5*q.boca+.25*q.osc(x*.2)),.9,'boca');[q.cap((x-r*1.1+i*r*.55,y+b+r*.75,4),(x-r*1.1+i*r*.55,y+b+r*.2,4.1),.24,.05,'dente',.1) for i in range(5)];[q.cap((x-r*1+i*r*.55,y+b-r*.8,4),(x-r*1+i*r*.55,y+b-r*.2,4.1),.24,.05,'dente',.1) for i in range(5)]
    for s,ph in((-1,.0),(1,.3)):
        hx=-9-a*6 if s>0 else -4;hy=17+q.osc(ph)*1.4+max(0,a)*6;q.perna((s*1.2,24+b,s*2.6),(hx,hy,s*3+1.5),1.35,'palido',1 if s>0 else 1,.62,.6);q.garra((hx,hy,s*3+2),math.pi-.2+max(0,a)*.4,4.6,4,'garra',1,.35)
    q.fio([(0,25+b,0),(-1.6,29+b,.5)],[1.7,1.2],'palido');g=q.cranio((-2.6-max(0,a)*2,31+b,1),3.7,.0+a*.2,'humano','palido',None,'#ff5a3a',2)
    q.fio([g(-.5,1.0),g(-1.1,.4),g(-1.0,-.8),g(-1.3,-1.9)],[1.7,2,1.7,.5],'trapo');q.fio([g(.25,.9,.1),g(-.4,1.05,.1),g(-1,.5,.2)],[1.1,1.7,1.7],'trapo');q.pop()
@bicho('olho',28,40,'#ff4a5a')
def olhao(q):
    a=q.atk;y=16+q.osc(0)*1.3-q.morte*9;q.push(-a*4,0,-q.dor*.2)
    for i in range(9):t=i/8;q.tent((4*math.cos(2.6+t*4.2)+1,y+5*math.sin(2.6+t*4.2)-1,-2+(i%3)),-1.9+t*2.0+(.5*a if i<4 else 0),12+3*(i%3),1.5,'sangue',i*.17,1.7,9,.2,'palido' if i%2 else None)
    q.ell((0,y,0),8.4,8.2,7.4,'sangue');q.globo((-2.4,y+.3,3.6),6,'#ff5a1e',(-.45,-.05*q.osc(.3)))
    c=q.boca*2.4;q.ell((-2.4,y+5.2-c*.2,4.6),6.9,2.1,4.9,'sangue',.08);q.ell((-2.4,y-5.1+c*.1,4.4),6.8,1.7,4.8,'sangue',-.05)
    for i in range(7):q.cap((-7.4+i*1.6,y+5+(1-abs(i-3)/3)*1.2,8),(-8.6+i*1.75,y+8+(1-abs(i-3)/3)*1.5,8.4),.38,.05,'oco')
    for i,(x,yy,r) in enumerate(((5.6,5.6,1.8),(7.6,1.6,1.4),(6.2,-3.6,1.6),(1.6,8.2,1.3))):q.globo((x,y+yy,3),r,'#ffb02a',(math.sin(TAU*q.p+i)*.4,.2))
    q.pop()
@bicho('oco',44,60)
def oco(q):
    a=q.atk;b=q.res*.4;q.push(-a*5,-q.morte*10,a*.12-q.dor*.12)
    for i,(x,zz,f) in enumerate(((-9,-3,.55),(-6,3,.05),(8,-3,.3),(11,3,.8))):
        fx,fy=passo(q,f,4.4);h=(-5 if x<0 else 8.5,20+b,zz*.7);ft=(x-fx,1.2+fy,zz);q.perna(h,ft,2.2,'pelen',-1 if x<0 else 1,.58,.75);q.cap((ft[0],ft[1]+.8,zz),(ft[0]-1.4,.6+fy,zz+.4),1.05,.7,'garra')
    # peito aberto: gaiola de costelas com um rosto dentro
    q.fio([(10,22+b,0),(4,23.5+b,0),(-3,24+b,0),(-6,24+b,0)],[4,2.6,2.6,4.2],'pelen');q.ell((1.6,18.6+b,-2),6,5,1.5,'oco');q.luz((1.2,18.4+b),8,'#ff6a3a',.55);q.cranio((2.4,18.4+b+q.osc(.2)*.3,-.6),2.3,0,'humano','palido',.35+.3*q.osc(.4),'#ffb45a',1)
    for i in range(6):x=-4.4+i*2.3;q.fio([(x,23.4+b,2.6),(x+.9,19+b,4.6),(x-.3,14.2+b-abs(i-2.5)*-.35,2.6)],[.6,.55,.28],'osso',.2)
    for i in range(6):q.cap((-3+i*2.4,24.6+b,1),(-2.2+i*2.6,21.5+b-(i%2)*1.6,2.2),1.1,.12,'pelen')
    q.fio([(12.5,23+b,0),(16,20+b+q.osc(.2),0)],[1.8,.2],'pelen');q.fio([(-5,25+b,0),(-10,31+b+a,0),(-12.4,35+b+a*.5,.5)],[3.8,2.5,2.1],'pelen')
    for i in range(5):t=i/4;q.cap((-6-t*6,25+t*8+b,1.5),(-4.4-t*5.4,20.5+t*8.6+b,2),1.1,.1,'pelen')
    g=q.cranio((-13.4-max(0,a)*2,36+b+a*.5,1.5),3.1,-.35+a*.25,'cao','osso',None,'#ff6a3a',1)
    def gal(p,an,l,r,n,z):
        if n<0:return
        e=(p[0]+math.cos(an)*l,p[1]+math.sin(an)*l,p[2]+z);q.cap(p,e,r,r*.7,'osso',.3);gal(e,an-.42,l*.8,r*.7,n-1,z);gal(e,an+.5,l*.6,r*.6,n-1,z)
    gal(g(-.25,.55,.25),1.15,4.6,.85,3,.25);gal(g(-.35,.5,-.3),1.75,4.6,.8,3,-.3);q.pop()
@bicho('sapo',36,52,'#9aff6a')
def sapo(q):
    monge(q,1)
mat('sapo','#0c1810','#33502e','#93ac50','carne',1.1,.7);mat('verruga','#3a2a10','#8a7a30','#e8dc80','liso',0,.5)
def monge(q,n):
    a=q.atk;b=q.res*.6;q.push(-a*3,-q.morte*8+max(0,a)*2,-q.dor*.12)
    for s in(-1,1):
        q.ell((9,7,s*6),6.4,5.8,4,'sapo',.4);q.fio([(12,5,s*6.5),(5,1.6,s*7.5)],[2.5,1.7],'sapo');q.garra((4.6,1.4,s*7.5),math.pi,4.4,4,'sapo',1.4,.3);q.fio([(-7,11+b,s*6),(-10,5.5,s*7),(-9.4,1.6,s*7.2)],[2.8,2,1.5],'sapo');q.garra((-9.6,1.4,s*7.4),math.pi,3.8,4,'sapo',1.4,.35)
    q.ell((2,12+b,0),12.6,9.6+b*.5,8.6,'sapo',.18);q.ell((-5,9+b*1.4,3.4),7.4,6.4+b,6.4,'ventre',.1)
    g=q.cranio((-6.2,20+b,1.5),7,.05+a*.12,'sapo','sapo',None,'#ffd24a',0,carne='ventre')
    for s,zz in((0,.55),(.42,.1)):q.ell(g(.0+s,.6,zz),2.1,2.1,2,'sapo');q.olho(g(.12+s,.62,zz+.2),1.35,'#ffd24a',pup=1)
    # rostos calados crescendo nas costas
    for i,(x,y,r,z) in enumerate(((5,21.6,2.4,3),(10.4,17.6,2.8,3.6),(8.4,11.6,2.2,6.6),(13.4,12.4,1.9,3))):
        q.ell((x,y+b,z),r,r*1.15,r*.9,'palido',.2);[q.ell((x+d*r*.4-r*.15,y+b+r*.25,z+r*.8),r*.2,r*.28,r*.2,'oco') for d in(-1,1)];q.ell((x-r*.1,y+b-r*.45,z+r*.75),r*.22,r*.32*(1+.6*q.boca+.3*q.osc(i*.25)),r*.2,'oco')
    for i in range(14):t=i*2.4;q.ell((3+math.cos(t)*(3+i*.55),14+math.sin(t)*(2+i*.4)+b,8.2-i*.32),.75+.3*(i%3),.7+.3*(i%3),.6,'verruga')
    if a>.2:q.tent((-11,17+b,4),math.pi,16*a,1.3,'sangue',0,.5,8)
    q.pop()
@bicho('verme',38,64,'#c86aff')
def verme(q):
    a=q.atk;P=[];n=13
    q.push(-a*4,-q.morte*12,-q.dor*.12)
    for i in range(n):t=i/(n-1);an=t*3.3;P.append((13-t*25+math.sin(t*5+q.osc(0)*.35)*3.2,-3+math.sin(t*2.35)*29+q.osc(t*.6)*1.1-max(0,-a)*0,-3+t*5))
    for i,p in enumerate(P):
        r=6.3-abs(i-5)*.18;p=(p[0]+4,p[1],p[2]);P[i]=p;q.ell(p,r*(.93+.05*q.osc(i*.13)),r*.92,r*.9,'verme')
        for s in range(-1,2):q.cap((p[0]+r*.55,p[1]+r*.45+s*1.4,p[2]+s*2),(p[0]+r*1.25,p[1]+r*.9+s*1.4,p[2]+s*2.2),.95,.08,'garra')
        if i%2 and i<11:q.globo((p[0]-r*.2,p[1]-r*.1,p[2]+r*.72),1.25,'#c83aff',(-.3,.1))
    e=P[-1];g=q.cranio((e[0]-3-a*2,e[1]-1,e[2]+2),7.2,0,'larva','verme',None,carne='sangue')
    for i in range(6):t=-1.4+i*.95+1.2;q.fio([(e[0]-5+math.cos(t)*7,e[1]-1+math.sin(t)*7,7),(e[0]-9+math.cos(t)*(10+4*q.boca),e[1]-1+math.sin(t)*(10+4*q.boca),9),(e[0]-13+math.cos(t)*8,e[1]-1+math.sin(t)*(8+3*q.boca),10)],[1.3,.9,.1],'garra')
    for x in range(8):q.ell((4+x*2.6,.9+(x%3)*.6,4-(x%2)*3),2.2,1.7,1.7,'casca')
    q.pop()
mat('verme','#1c0a22','#5e2c56','#c08098','carne',.9,.7)
