from bichos3 import *
def raposa(q,H,caudas,est):
    """fagulim -> fagorro -> fagnarok: raposa queimada, com o cranio a mostra e caudas em chama"""
    a,b,y,k=quad(q,dict(H=H*.86 if est<2 else H*.72,L=(17 if est==0 else 22)*(1 if est<2 else 1.35),m='raposa',r=2.4 if est else 2.7,t=4.4 if est<1 else 4,y=.44,g=2.6));k=H/30 if est else H/24
    if est==2:k=H/40
    X=(7 if est<2 else 10)*k;Y=y+1.6*k
    for c in range(caudas):
        t=(c+.5)/caudas;an=(.9 if caudas==1 else .15+t*2.0);l=(13 if est<2 else 25)*k;x,yy=X,Y;P=[(x,yy,-1-c*.2)]
        for i in range(8):an2=an+math.sin(TAU*(q.p-i*.12+c*.17)*1 if q.anim in('idle','walk') else c+i*.3)*.3+i*.05;x+=math.cos(an2)*l/8;yy+=math.sin(an2)*l/8;P.append((x,yy,-1-c*.2))
        w=(1 if est<2 else 1.15)*k;q.fio(P,[1.2*w,1.7*w,2.2*w,2.5*w,2.5*w,2.2*w,1.7*w,1*w,.2*w],'raposa');q.fio(P[4:],[1.4*w,2*w,1.7*w,1*w,.15*w],'fogo');q.luz(P[6],6*k,'#ff8a2a',.45)
        for i in range(4,8):q.tent(P[i],1.6+q.osc(c*.2+i*.1)*.5,(3+i%2)*k,.7*k,'fogo',i*.2,1.2,4)
    # brasa sob a pele
    for i in range(5+est*3):t=i*1.9;x=(-5+i*(12/(5+est*3)))*k*(1.25 if est==2 else 1);q.fio([(x,Y+math.sin(t)*1.6*k,4.2*k),(x+1.2*k,Y+math.sin(t+1)*2*k,4.3*k),(x+1.8*k,Y+math.sin(t+2)*2.2*k,4*k)],[.3*k,.32*k,.08*k],'fogo',.1)
    if est:
        for i in range(5):q.fio([(-3.4*k+i*1.7*k,Y+2.6*k,3*k),(-2.8*k+i*1.7*k,Y,4.7*k),(-3.2*k+i*1.7*k,Y-2.6*k,3.2*k)],[.42*k,.45*k,.14*k],'osso',.2)
        for i in range(8):q.fio([(-5*k+i*1.7*k,Y+3.6*k,0),(-3.6*k+i*1.8*k,Y+(6.4+(i%2)*1.6+q.osc(i*.2)*.6)*k,-.4*k)],[1.2*k,.08*k],'fogo' if i%2 else 'raposa')
    hx,hy=((-9.6,6.4) if est==0 else(-11,7) if est==1 else (-17.4,11));hx-=max(0,a)*2;q.fio([((-4.6 if est<2 else -9.6)*k,Y+.6*k,0),((hx+1.4)*k,Y+(hy-1)*k,.6*k)],[4*k,2.8*k],'raposa')
    hk=(3.9 if est==0 else 3.1 if est==1 else 4)*k;g=q.cranio((hx*k,Y+hy*k,1.6*k),hk,-.08+a*.15,'cao','raposa' if est==0 else 'osso',None,'#ffd24a' if est<2 else '#ff5a1e',1 if est==0 else 2,carne='raposa')
    for z,o in((.35,0),(-.35,.4)):q.fio([g(-.1-o,.45,z),g(-.35-o,1.2,z),g(-.55-o,2.0+est*.15,z)],[.42*hk,.33*hk,.03*hk],'raposa');q.fio([g(-.05-o,.7,z+.2),g(-.45-o,1.75,z+.12)],[.18*hk,.03*hk],'boca')
    for i in range(5):q.fio([g(-.5-i*.08,.35-i*.22,.2),g(-1.4-i*.1,.45-i*.42,.1)],[.32*hk,.03*hk],'raposa')
    if est==2:
        for z in(.5,-.5):q.fio([g(-.1,.5,z),g(-.7,1.6,z*1.3),g(-.2,2.6,z*1.4),g(.7,3.1,z*1.2)],[.3*hk,.26*hk,.18*hk,.02*hk],'garra')
        q.luz(g(0,0),14*k,'#ff6a1e',.3)
    q.pop()
@bicho('fagulim',20,40,'#ff9a4a')
def f1(q):raposa(q,21,1,0)
@bicho('fagorro',32,62,'#ff9a4a')
def f2(q):raposa(q,30,3,1)
@bicho('fagnarok',50,104,'#ff7a2a')
def f3(q):raposa(q,46,9,2)
def cervo(q,H,est):
    """brotim -> ramalude -> carvalira: cervo de casca, galhos com cordas, rosto humano preso na madeira"""
    a,b,y,k=quad(q,dict(H=H*(.78 if est==0 else .66),L=(13 if est==0 else 17)*(1 if est<2 else 1.35),m='casca',r=1.9 if est==0 else 2,t=4.2,y=.5,g=0,cint=.86));k=H/(22 if est==0 else 34 if est==1 else 44)
    Y=y+(1 if est<2 else 1.5)*k;W=(1 if est<2 else 1.45)
    for i in range(6+est*4):t=i*2.4;q.ell(((math.cos(t)*5+1)*k*W,Y+(3.4+math.sin(t)*.8)*k,math.sin(t)*3*k),(1.6+.4*(i%3))*k,1*k,1.5*k,'musgo')
    if est:
        q.ell((-1*k,Y+.4*k,3.6*k),2.4*k,3*k,1.2*k,'boca');q.cranio((-.8*k,Y+.6*k,3.4*k),1.9*k,0,'humano','palido',.4+.3*q.osc(.2),'#c8ff8a',1);[q.cap((1.6*k-i*1.2*k,Y+3.2*k,4.4*k),(1.4*k-i*1.2*k,Y-2.8*k,5*k),.18*k,.16*k,'corda',.1) for i in range(5)]
    for i in range(5):q.tent((math.sin(i*2)*5*k*W,Y-1.6*k,2*k),-1.57,(3+i%3*1.6)*k,.4*k,'musgo',i*.2,.5,5)
    hx,hy=((-7.6,7) if est==0 else(-8.6,11) if est==1 else(-13,14));hx-=max(0,a)*1.8;q.fio([(-4*k*W,Y+.4*k,0),((hx+1.6)*k,Y+(hy-1.6)*k,.4*k)],[3.4*k,2*k],'casca')
    hk=(3.3 if est==0 else 2.7 if est==1 else 3.4)*k;g=q.cranio((hx*k,Y+hy*k,1*k),hk,-.2+a*.25,'cao','casca' if est==0 else 'osso',None,'#b8ff7a',1 if est==0 else 2,carne='casca')
    for z in(.4,-.4):q.fio([g(-.5,.3,z),g(-1.5,.8,z)],[.4*hk,.06*hk],'casca')
    tips=[]
    def gal(p,an,l,r,n,z,sd):
        e=(p[0]+math.cos(an)*l,p[1]+math.sin(an)*l,p[2]+z);q.cap(p,e,r,r*.72,'casca',.3)
        if n<=0:
            tips.append(e);q.ell(e,(.9+.25*q.osc(sd))*k,.6*k,.8*k,'musgo',an) if est<2 or int(sd*10)%2 else q.globo(e,.95*k,'#a8ff5a',(-.3,.1*q.osc(sd)));return
        gal(e,an-.38-.08*q.osc(sd),l*.8,r*.72,n-1,z,sd+.17);gal(e,an+.46,l*.66,r*.62,n-1,z,sd+.31)
    L=(2.6 if est==0 else 5.6 if est==1 else 9)*k
    gal(g(-.15,.55,.3),1.15,L,(.6+est*.35)*k,1+est+(est==2),.2*k,.1);gal(g(-.3,.5,-.3),1.95,L,(.55+est*.33)*k,1+est+(est==2),-.3*k,.5)
    if est:
        m=len(tips)//2
        for i in range(min(m,5+est)):A,B2=tips[i],tips[-1-i];v=q.osc(i*.2,3)*.4*k*(1+2*max(0,a));q.fio([A,((A[0]+B2[0])/2+v,(A[1]+B2[1])/2-.8*k,A[2]),B2],.15*k,'corda',.1)
    if est==2:
        for i in range(4):x=(-4+i*4.4)*k;q.fio([(x,Y+4*k,-2*k),(x+1*k,Y+9*k,-2*k),(x+.4*k,Y+(13+i%2*4)*k,-2*k)],[1.5*k,1*k,.4*k],'casca');[q.ell((x+(j-1)*2.2*k,Y+(13.6+i%2*4+(j%2)*1.4)*k,-2*k),2.4*k,1.8*k,2*k,'musgo') for j in range(3)]
    q.pop()
@bicho('brotim',20,34,'#b8ff8a')
def b1(q):cervo(q,22,0)
@bicho('ramalude',34,50,'#b8ff8a')
def b2(q):cervo(q,31,1)
@bicho('carvalira',56,88,'#b8ff8a')
def b3(q):cervo(q,46,2)
@bicho('gotuba',20,34,'#8af0ff')
def g1(q):
    a=q.atk;b=q.res*.5;q.push(-a*4,-q.morte*3+max(0,a)*2,a*.08-q.dor*.13)
    for s in(-1,1):fx,fy=passo(q,.5 if s<0 else 0,1.6);q.ell((3+s-fx,1.6+fy,s*4),2.6,1.5,1.6,'mar');q.ell((-4.6+s-fx,1.5+fy,s*4),2.3,1.3,1.5,'mar')
    q.fio([(7,6+b,0),(11,6.4+b+q.osc(0),0),(14,8.6+b+q.osc(.15)*2,0)],[3,1.8,.6],'mar');q.pol([(12.6,8+b+q.osc(.1)),(17,13+b+q.osc(.2)*2),(16.4,8+b),(17,4+b)],0,'membm',.4)
    q.ell((0,8.6+b,0),8.4,7.6+b*.4,7.2,'mar');q.ell((-2.4,6.6+b,3),6,5.2,5,'ventre')
    for s in(-1,1):
        for i in range(3):q.tent((4+i*.2,11+i*.9+b,s*5.4),(1.2-i*.5),6.4,1,'cerebro',i*.2,.9,6)
    q.ell((-4.4,7.4+b,5.2),3.4+q.boca,1.1+q.boca*2,1.6,'boca',.1);q.dentes((-7.4,8.2+b+q.boca),(-1.6,8.2+b+q.boca),8,1.1,(0,-1),6.8);q.dentes((-7.2,6.4+b-q.boca*1.4),(-1.8,6.4+b-q.boca*1.4),7,.9,(0,1),6.8)
    for d,r in((-1,1.7),(1,2.1)):q.globo((-3.8+d*2.3,12+b,5.2),r,'#3ad8ff',(-.25,-.1))
    q.fio([(-1.6,15.6+b,1),(-2.6,19.4+b,1.4),(-5.6,20.6+b,1.8),(-7.4,18.4+b+q.osc(.1)*.6,2)],[.7,.5,.4,.3],'mar');q.ell((-7.5,17.6+b+q.osc(.1)*.6,2),1.4,1.5,1.3,'brilho');q.luz((-7.5,17.6+b),7,'#8af0ff',.7);q.pop()
mat('membm','#0a1e2c','#2a6a80','#9ae0e0','membrana',.4,.4)
def peixao(q,H,est):
    k=H/32;a=q.atk;y=(15+q.osc(0)*1.2)*k-q.morte*9*k;q.push(-a*5*k,0,a*.08-q.dor*.14);w=[(i,math.sin(TAU*(q.p-i*.1))*1.1*k if q.anim in('idle','walk') else 0) for i in range(8)]
    P=[((-9+i*4.4)*k,y+w[i][1]*(i/7)*1.6+math.sin(i*.55)*1.4*k,0) for i in range(8)];q.fio(P,[7*k,7.6*k,7*k,5.6*k,4.2*k,3*k,1.9*k,1*k],'tubar');q.fio([(p[0]-1*k,p[1]-2*k,2.6*k) for p in P[:6]],[5.4*k,6*k,5.2*k,4*k,2.8*k,1.4*k],'ventre')
    e=P[-1];q.pol([e[:2],(e[0]+6*k,e[1]+9*k),(e[0]+4*k,e[1]+1*k),(e[0]+7*k,e[1]-7*k)],0,'membm',.4,.16);[q.fio([e,(e[0]+6*k,e[1]+d*k,0)],[.8*k,.08*k],'tubar',.2) for d in(8.6,4,-3,-6.6)]
    q.pol([(P[1][0],y+6*k),(P[2][0]+1*k,y+(15+est*3)*k),(P[4][0],y+9*k),(P[4][0]+2*k,y+4*k)],-.6*k,'membm',.4,.16,3);[q.fio([(P[1][0]+i*2.6*k,y+6*k-i*.5*k,-.4*k),(P[1][0]+(3+i*2.8)*k,y+(14.4+est*2.4-i*2.6)*k,-.4*k)],[.9*k,.08*k],'tubar',.2) for i in range(4)]
    for s in(-1,1):f=q.osc(.2)*.3-max(0,a)*.5;o=(-4*k,y-3*k,s*5.4*k);e2=((3+4*math.sin(f))*k,y-(12+2*math.cos(f))*k,s*7*k);q.pol([o[:2],(o[0]-1*k,o[1]-5*k),e2[:2],(5*k,y-7*k)],s*6*k,'membm',.4,.14,s+6);q.fio([o,e2],[1.6*k,.12*k],'tubar')
    # boca que corre pelo corpo inteiro
    o=q.boca;q.fio([(-15*k,y-(.6+o)*k,5*k),(-9*k,y-(1.6+o)*k,6.6*k),(-2*k,y-.6*k,6.8*k),(4*k,y+1.2*k,5.4*k)],[(1+o*1.4)*k,(1.4+o*1.7)*k,(1+o)*k,.2*k],'boca')
    for i in range(11):t=i/10;x=(-15+t*17)*k;yy=y-(1.4-abs(t-.4)*2.4)*k;ab=(1.2+o*2.2)*(1-t*.6)*k;q.cap((x,yy+ab,8.6*k-abs(t-.5)*2*k),(x-.3*k,yy-ab*.1,9.4*k-abs(t-.5)*2*k),.6*k,.05*k,'dente',.1);q.cap((x+.6*k,yy-ab-.4*k,8.6*k-abs(t-.5)*2*k),(x+.4*k,yy-.2*k,9.4*k-abs(t-.5)*2*k),.5*k,.05*k,'dente',.1)
    for i in range(3+est*2):q.globo(((-12.4+i*2.7)*k,y+(4-abs(i-1)*.5)*k,(5+min(i,2)*.4)*k),(1.5-(i%2)*.4)*k,'#ffd24a' if i%2 else '#3ad8ff',(-.35,0))
    for i in range(4):q.fio([((-1+i*1.7)*k,y+3.6*k,6.2*k),((-.4+i*1.7)*k,y+.8*k,7*k)],[.34*k,.3*k],'boca',.1)
    for i in range(3+est*2):q.tent((-13.4*k+i*1.4*k,y-5.4*k,3*k),-1.9+i*.12-max(0,a)*.7,(9+i%2*3)*k,.9*k,'cerebro',i*.17,1,8)
    if est:
        for i in range(5):q.fio([((-10+i*4)*k,y+6.8*k,0),((-8.6+i*4)*k,y+(11+(i%2)*2)*k,-.5*k)],[1.2*k,.08*k],'osso')
        q.cranio((6*k,y+2.4*k,4.4*k),2*k,.1,'humano','palido',.5+.3*q.osc(.3),'#8af0ff',1)
        for t in(0,1):q.fio([((9+t*5)*k,y+3*k,2*k),((10+t*5)*k,y+9*k,2.4*k),((8+t*5)*k,y+13*k,2.4*k)],[1.4*k,1.1*k,1.8*k],'ouro');q.ell(((8+t*5)*k,y+14*k,2.6*k),2*k,1*k,1.6*k,'boca')
    q.pop()
@bicho('marulho',32,60,'#8af0ff')
def g2(q):peixao(q,32,0)
@bicho('baritono',50,92,'#8af0ff')
def g3(q):peixao(q,48,1)
@bicho('invernal',44,86,'#8ac4ff')
def inv(q):q.push(sx=1.42,sy=1.42);lobao(q,'neve','#7ad8ff',2,2);q.pop()
@bicho('sapabade',48,74,'#c8ff6a')
def sapa(q):
    q.push(sx=1.38,sy=1.38);monge(q,2)
    a=q.atk
    for i in range(12):t=i/11*TAU;q.cap((-6+math.cos(t)*8,33+math.sin(t)*2.6,-1),(-6+math.cos(t+.45)*8,33+math.sin(t+.45)*2.6,-1),.4,.4,'brilho',.1)
    for i in range(8):q.fio([(6+(i-3)*1.7,22-abs(i-3)*.4,2),(6+(i-3)*1.9,14-abs(i-3)*.6,8)],[1.7,1.4],'rubro')
    q.pop()
@bicho('regente',52,54,'#ff4a3a')
def reg(q):
    a=q.atk;b=q.osc(0)*.6;q.push(-a*4,b-q.morte*14,a*.1-q.dor*.12);fuma(q,(1.4,22,0),11,21,'preto',.8,1.1)
    for s in(-1,1):q.tent((2.4,26,s*2),-1.25+s*.12,26,2.4,'preto',.1*s,.5,9)
    q.fio([(1,21,0),(.4,30,0),(0,37,0)],[4,3.2,4.4],'preto');q.fio([(-1,36,3.4),(-1.9,30,3),(-1.4,24,3)],[1.1,1.2,.9],'noiva');[q.ell((-2.6,33-i*3,4),.45,.45,.4,'ouro') for i in range(4)]
    for j in range(3): # bracos demais, um com a batuta
        for s in(-1,1):
            B0=(j==0 and s>0);m=(-10-j*1.4-4*max(0,a)*(j==0),(41 if j==0 else 30 if j==1 else 20)+q.osc(j*.21+s*.1)*1.6+(5*max(0,-a)-10*max(0,a) if j==0 else 0));m=m if s>0 or j else (9,42+q.osc(.4)*2);q.perna((.4,37-j*2.4,s*3.4),(m[0],m[1],s*4+2-j),1.3,'preto',(1 if m[0]<0 else -1),.42,.8);q.garra((m[0],m[1],s*4+2.3-j),math.pi if m[0]<0 else .4,3.6,5,'palido',1,.3)
            if B0:q.fio([(m[0],m[1],8),(m[0]-13,m[1]+9-14*max(0,a),8.6)],[.5,.12],'penab');q.luz((m[0]-13,m[1]+9-14*max(0,a)),7,'#ff4a2a',.9)
    q.fio([(-.2,39,0),(-1.6,43,.6)],[1.2,1],'palido')
    # cabeca: disco sem rosto, so uma boca vertical e pauta gravada
    q.ell((-2.4,47,1),4,5,3.4,'osso');q.ell((-4.2,46.4,3.4),.8+q.boca*1.6,3.6,1,'oco');[q.cap((-4.2+d*(1+q.boca*1.6),49-i*1,4.2),(-4.2+d*.1,48.8-i*1,4.7),.26,.04,'dente',.1) for i in range(6) for d in(-1,1)]
    for i in range(5):q.fio([(-1.8,49.6-i*1.1,4.1),(1,49.8-i*1.1,3.3)],.12,'oco',.1)
    for i in range(9):t=1.0+i*.27;q.cap((-1.8+math.cos(t)*3.4,47.6+math.sin(t)*4.4,-.4),(-1.8+math.cos(t)*(6+(i%2)*2),47.6+math.sin(t)*(8+(i%2)*3),-.8),.8,.05,'preto',.2)
    for i in range(3):t=q.p*TAU+i*2.1;q.olho((-2+math.cos(t)*8,50+math.sin(t)*2.4,2 if math.sin(t)<0 else -3),.8,'#ff3a2a')
    q.pop()
@bicho('b0',74,96,'#ffb45a')
def b0(q):
    a=q.atk;b=q.res*.8;sw=q.osc(0)*.06+a*.16;q.push(-a*5,-q.morte*16)
    for s in(-1,1):
        for i in range(4):fx,fy=passo(q,i*.25+(.5 if s>0 else 0),5);q.fio([(((i-1.5)*3),42+b,s*6),((-30+i*20),52-abs(i-1.5)*3+b,s*13),((-41+i*27)-fx-(6*max(0,a) if i==0 else 0),1+fy+(20*max(0,a) if i==0 else 0),s*17)],[2.6,2.1,.2],'quit')
    q.push(a=sw,piv=(0,64))
    for i in range(16):t=i/15;q.ell((0,66-t*46+b,0),(9+t*5+max(0,t-.75)**1.3*42),2.6,(9+t*5+max(0,t-.75)**1.3*36),'sino',0,3)
    q.ell((0,68+b,0),8.6,5,8,'sino');q.fio([(-3,71+b,0),(0,78+b,0),(3,71+b,0)],1.5,'sino');q.ell((0,20+b,4),19,4.4,13,'oco');q.dentes((-17,20+b),(17,20+b),15,6,(0,-1),14,'dente')
    q.tent((0,20+b,8),-1.57,20+6*max(0,a),4,'sangue',0,.7,10,0,'palido');q.globo((0,6+b-3*max(0,a),12),5,'#ffb020',(-.3,0))
    for x,y,r in((-5,52,3.4),(5.6,46,2.6),(-2,38,3),(7,34,2)):q.ell((x,y+b,13.4+(52-y)*.07),r,r*1.2,r*.6,'palido');[q.ell((x+d*r*.4,y+r*.3+b,14.6+(52-y)*.07),r*.2,r*.28,r*.3,'oco') for d in(-1,1)];q.ell((x,y-r*.5+b,14.8+(52-y)*.07),r*.3,r*(.35+.4*q.boca),r*.3,'oco')
    for i in range(6):q.fio([(-9+i*4,58-i%2*8+b,11),(-7+i*3.6,48-i%2*8+b,13),(-9+i*3.4,42-i%2*8+b,13.6)],[.5,.45,.1],'oco',.1)
    q.pop();q.pop()
@bicho('b1',72,110,'#ff8ae0')
def b1x(q):
    a=q.atk;b=q.res*.5;q.push(-a*4,-q.morte*18);n=0
    q.ell((0,12,-7),44,20,10,'sangue');q.ell((0,34,-8),24,28,9,'sangue')
    for r in range(6):
        m=9-r*1.4;y=8+r*10.4;w=(42-r*7)
        for i in range(int(m)):
            x=((i+.5)/int(m)-.5)*2*w+math.sin(r*7+i*3)*2;z=10-r*1.6-abs(x)*.12;f=q.osc(n*.17)*.5;n+=1;R=5.4-(n%3)*.5;q.fio([(x,y+f,z),(x+.6,y-9,z+.6)],[R*.72,R*.55],'cera');q.ell((x,y+3+f,z+1),R*.86,R*1.15,R*.8,'cera');o=.45+.35*q.osc(n*.23)+q.boca*.5
            for d in(-1,1):q.ell((x+d*R*.36-.4,y+4.6+f,z+R*.72),R*.21,R*.28,R*.24,'oco');q.ell((x+d*R*.36-.5,y+4.6+f,z+R*.86),R*.07,R*.08,R*.1,'fogo')
            q.ell((x-.4,y+.8+f,z+R*.75),R*.28,R*max(.16,o*.6),R*.24,'oco')
            if n%4==0:q.fio([(x+R*.3,y+6+f,z),(x+R*.3,y+10+f,z)],1.3,'noiva');q.fio([(x+R*.3,y+10+f,z),(x+R*.3+q.osc(n*.1)*.6,y+14+f,z)],[1.3,.1],'fogo');q.luz((x+R*.3,y+12+f),8,'#ff9a3a',.55)
    q.luz((0,64),26,'#ff5ad8',.4);q.globo((0,70+b,4),7,'#ff3ac8',(-.35,-.1));[q.tent((math.cos(t)*5,70+b+math.sin(t)*5,2),t,13,1.4,'sangue',t*.1,1,7) for t in np.arange(.2,3.2,.5)];q.pop()
@bicho('b2',88,104,'#5affd8')
def b2x(q):
    q.push(sx=1.95,sy=1.95);golem(q,44,'casca',0);a=q.atk;b=q.res*.35;q.push(-a*3,-q.morte*14,a*.12-q.dor*.1)
    for i in range(6):q.fio([(-6.6+i*1.5,23+b,7.6),(-6.6+i*1.5,(33-abs(i-2.4)*1.3)+b,7.8)],[.8,.8],'ouro');q.ell((-6.7+i*1.5,25+b,8.4),.45,.7,.3,'oco')
    q.luz((-3,28+b),12,'#4affd8',.35+.3*max(0,a));[q.ell((math.cos(i*2.4)*9,33+math.sin(i*2.4)*5+b,5-i*.2),2,1.3,1.6,'musgo') for i in range(12)];q.pop();q.pop()
@bicho('b3',84,96,'#ff5ac8')
def b3x(q):
    q.push(sx=1.72,sy=1.72);noi(q);a=q.atk;b=q.osc(0)*.6;q.push(-a*4,b-q.morte*12,a*.1)
    def gal(p,an,l,r,n):
        e=(p[0]+math.cos(an)*l,p[1]+math.sin(an)*l,p[2]);q.cap(p,e,r,r*.7,'garra',.3)
        if n<=0:q.fio([e,(e[0],e[1]+1.6,e[2])],[.5,.05],'fogo');q.luz(e,2.6,'#ff5a3a',.5);return
        gal(e,an-.4,l*.78,r*.7,n-1);gal(e,an+.45,l*.64,r*.65,n-1)
    gal((-1.6,39.4,1),1.0,3.6,.7,3);gal((-2.8,39.4,1.4),2.1,3.6,.7,3);[q.tent((3+i*1.4,26-i*2,-2),.3-i*.2,15,1.2,'preto',i*.17,1,8) for i in range(5)];q.pop();q.pop()
@bicho('b4',72,120,'#c8a8ff')
def b4x(q):
    q.push(sx=1.75,sy=1.75);mariposa(q,42,'asa','couro',2,'#ff3ac8','#ff9ae0')
    y=42*.54+q.osc(0)*1.26;a=q.atk
    for t in np.arange(0,TAU,.32):q.cap((math.cos(t)*21,y+2+math.sin(t)*21,-9),(math.cos(t+.33)*21,y+2+math.sin(t+.33)*21,-9),.7,.7,'garra',.1)
    q.pop()
@bicho('b5',76,104,'#ffb45a')
def b5x(q):
    q.push(sx=1.95,sy=1.95);monge(q,3);a=q.atk;b=q.res*.6;q.push(-a*3,max(0,a)*2-q.morte*8)
    q.ell((-6,9+b*1.4,8.4),6.4,6.6,3,'casca');q.ell((-6.4,9+b*1.4,10),5.4,5.6,2.4,'noiva');[q.cap((-6.2+math.cos(t)*6,9+math.sin(t)*6.2+b*1.4,10),(-6.4+math.cos(t)*4.9,9+math.sin(t)*5+b*1.4,12.2),.45,.35,'ouro',.1) for t in np.arange(0,TAU,.6)];q.ell((-6.6,9.6+b*1.4,12.2),1.3,1.6,.4,'boca')
    for i in range(7):q.cap((-10+i*1.9,25.4+b,3),(-10.4+i*2.1,29.4+(i%2)*1.6+b,3),.9,.1,'ouro',.2)
    q.fio([(-10.6,25.2+b,4),(2,25.6+b,4)],1.1,'ouro');q.pop();q.pop()
