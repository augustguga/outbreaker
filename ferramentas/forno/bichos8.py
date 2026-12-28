"""Prova de estilo: GORGE, FLAYLING e HYPNOGOAT, cada um com o corpo que toma no meio da luta"""
from bichos7 import *
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('gor','#0a0c0a','#363c2c','#8f9468','carne',1.3,.8);mat('gorv','#1e1712','#7a6a50','#d8c49a','carne',.7,.65);mat('verr','#2a1c0e','#8a6a34','#f0d088','carne',.6,.8)
mat('musc','#2a0408','#a02a24','#f28a62','carne',1.3,.7);mat('tend','#3a2024','#c8a090','#fff0dc','osso',.5,.5);mat('visc','#0a0a26','#2c3474','#7a94e0','carne',.8,.9)
mat('pelo_n','#040206','#15101c','#54446a','pelo',1.1,.25);mat('chifre','#120c10','#6a5c5c','#f0e4d4','quitina',.9,.45);mat('rubi','#5a0410','#d8142a','#ff8a7a','liso',0,.9,.75);mat('gengr','#30040a','#a8102a','#ff5a5a','carne',.4,.9)
def espiral(q,c,r0,volta,w,mt,z=0,s=1,n=26,ini=0):
    P=[]
    for i in range(n+1):
        t=i/n;an=ini+s*t*TAU*volta;r=r0*(1-t*.9);P.append((c[0]+math.cos(an)*r,c[1]+math.sin(an)*r,z+t*2))
    q.fio(P,[w*(1-i/n*.75) for i in range(n+1)],mt,.3)
def olhoesp(q,x,y,z,r,cor='#ffffff'):
    q.ell((x,y,z),r*1.25,r*1.25,1.6,'oco');q.ell((x,y,z+1.2),r,r,1,'_brc');q.ell((x,y,z+1.7),r*.74,r*.74,1,'oco');q.ell((x,y,z+2.2),r*.5,r*.5,1,'_brc');q.ell((x,y,z+2.7),r*.26,r*.26,.8,'rubi');q.luz((x,y),r*3.4,'#ff3a4a',.5)
mat('_brc','#d8c8c0','#f4eae0','#ffffff','liso',0,.5,.9)
for _c in('#ffb02a','#e8402a'):mat('_g'+_c,_c,_c,'#ffffff','liso',0,.6,1.2)
def cav(q,x,y,z,r,a=0):q.cranio((x,y,z),r,a,'humano','osso',.35,'#ffb84a',1)
# ---------- GORGE
def sapao(q,ab):
    a=q.atk;at=max(0,a);b=q.res*.9;q.push(-a*4,-q.morte*8,a*.05-q.dor*.07,1+at*.03,1-at*.02+(.05 if a<0 else 0))
    # o que sobrou de quem ele comeu cresce das costas
    for i in range(9):t=i/8;x=2+t*24;y=52-t*26+b;q.fio([(x,y,-6),(x+3+t*3,y+9-t*2,-7),(x+2+t*5,y+15-t*5+q.osc(i*.12)*.5,-7)],[2.2,1.6,.2],'osso',.3)
    q.ell((12,27+b,-2),25,25,16,'gor');q.ell((4,38+b,0),22,18,15,'gor')
    for i in range(26):an=i*2.4;r=6+(i*7%15);q.ell((14+math.cos(an)*r*1.1,36+math.sin(an)*r+b,11.6-r*.42),1.6+(i*5%4)*.55,1.4+(i*3%4)*.5,1.6,'verr' if i%3==0 else 'gor')
    # pernas dobradas
    for s,x in((-1,27),(1,-22)):
        q.fio([(x*.6+4,17,6+s*3),(x,21+b*.3,9+s*3),(x+(-6 if x<0 else 5),7,10+s*3)],[9,8.4,5],'gor');q.garra((x+(-9 if x<0 else 3),3.4,12+s*3),math.pi+.25,9,4,'garra',1,.3)
    # barriga: por dentro, rostos empurram a pele
    q.ell((-3,24+b,8),18+at*2,17.5+b*.6+at*2,9,'gorv')
    if not ab:
        for i,(x,y,r) in enumerate(((-9,29,3.6),(4,31,3.2),(-3,19,3.8),(8,20,3),(-13,20,2.8))):
            p=1+.14*q.osc(i*.21);q.ell((x,y+b,15.4),r*p,r*1.25*p,2.4,'gorv');[q.ell((x+d*r*.36,y+r*.3+b,17.2),r*.2,r*.28,.6,'oco') for d in(-1,1)];q.ell((x,y-r*.45+b,17.2),r*.26,r*(.3+.2*q.osc(i*.3)),.6,'oco')
        q.luz((-3,24+b),20,'#ffc45a',.2+.3*at)
    else:
        o=.55+.45*q.boca+.12*q.osc(.2);q.ell((-3,24+b,15.4),7.4+o*5,15,3,'gengr');q.ell((-3,24+b,17),5+o*5,13,2.4,'goela' if 'goela' in MAT else 'boca')
        for s in(-1,1):
            for i in range(9):y=12.4+i*2.9+b;e=math.sqrt(max(.05,1-((y-24-b)/14)**2));q.cap((-3+s*(5.4+o*5)*e,y,18),(-3+s*(5.4+o*5)*e-s*(3+1.6*(i%2)),y+.4,19.6),1.05,.1,'dente',.1)
        for i in range(3):cav(q,-4+q.osc(i*.3)*1.6+(i-1)*2.6,17+i*6+b,17.6,2.5,.2*i)
        for i in range(4):q.tent((-3,24+b,18.4),math.pi+(i-1.5)*.5+q.osc(i*.2)*.3,17+at*12+(i%2)*4,1.6,'gengr',i*.23,1,9)
        q.luz((-3,24+b),24,'#ff4a3a',.4+.3*at)
    # bracos: um segura um osso
    for s,o,e,m in((-1,(16,38,10),(23,24,15),(12,15,20)),(1,(-15,38,11),(-24-at*4,27+at*9,15),(-20-at*14,15+at*22,20))):
        o=(o[0],o[1]+b,o[2]);m=(m[0],m[1]+b*.5,m[2]);q.fio([o,e,m],[6.6,5,3.6],'gor');q.garra((m[0],m[1],m[2]+1),math.pi+.7-at*.6,8,4,'garra',1,.34)
    q.fio([(13,10,22),(5,20,23)],[1.2,1],'osso');q.ell((13.6,9.4,22),1.9,1.6,1.4,'osso');q.ell((4.6,20.6,23),1.8,1.6,1.4,'osso')
    # cabeca jogada para tras, boca que nao fecha
    j=.5+q.boca*.8;hx,hy=-10-at*5,52+b+a*2;q.ell((hx+3,hy-6,6),17,10.6+j*3,11,'gorv');q.ell((hx+2,hy-10-j*3,10),14,7,8,'gorv')
    q.ell((hx,hy+4,5),17.4,9.4,11,'gor');q.ell((hx-1,hy-1-j*3,13),17,4+j*8.6,5,'boca');q.ell((hx-1,hy-1.4-j*3,15.4),13.4,2.4+j*6.8,3,'oco')
    for i in range(17):
        t=-1+2*(i+.5)/17;e=math.sqrt(1-t*t*.86);x=hx-1+t*16.4;l=2.4+(i*37%5)*1.15;q.cap((x,hy-.4-j*3+e*(3.4+j*8),18),(x*.98,hy-.4-j*3+e*(3.4+j*8)-l,19.4),.8,.08,'dente',.1);q.cap((x,hy-.8-j*3-e*(3.4+j*8),18),(x*.98,hy-.8-j*3-e*(3.4+j*8)+l*1.2,19.4),1,.1,'dente',.1)
    q.tent((hx-2,hy-3-j*3,18),math.pi+.2+q.osc(.1)*.2,(9+at*26),2.4,'gengr',.2,.7,9)
    for x,y,rr,cor in((-12.5,8.4,3.1,'#ffb02a'),(-6.4,11.4,2.1,'#ffb02a'),(11.4,9.6,3.7,'#e8402a'),(5.4,12,1.6,'#ffb02a'),(16.4,5.4,1.5,'#ffb02a')):
        q.ell((hx+x,hy+y,8),rr*1.75,rr*1.5,5,'gor');q.ell((hx+x,hy+y,12),rr*1.2,rr*1.02,3,'oco');q.ell((hx+x-rr*.15,hy+y-rr*.1,13.6),rr*.5,rr*.5,1.4,'_g'+cor);q.luz((hx+x,hy+y),rr*3,cor,.6);q.fio([(hx+x-rr*1.5,hy+y+rr*.5,13),(hx+x,hy+y+rr*1.15,14.4),(hx+x+rr*1.5,hy+y+rr*.8,13)],[.4,1.5,.4],'gor')
    [q.ell((hx-3+s*2.4,hy+10.6,14),.8,.6,.7,'oco') for s in(-1,1)]
    # o chao de ossos
    for i in range(13):x=-33+i*5.4;y=2.6+(i*29%5)*.7;(cav(q,x,y+1,24+(i%3),3.1+(i%3)*.4,.3*math.sin(i*2.1)) if i%3!=1 else q.fio([(x-3,y-1,25),(x+3,y+1.6,25)],[.9,.8],'osso'))
    q.pop()
@bicho('gorge',104,84,'#e8c04a')
def gorge(q):sapao(q,0)
@bicho('gorge2',104,84,'#ff5a3a')
def gorge2(q):sapao(q,1)
# ---------- FLAYLING
def esfolado(q,k=1,ph=0):
    a=q.atk;at=max(0,a);b=q.res*.7;q.push(-a*9,(4 if at>.3 else 0)-q.morte*8,a*.2-q.dor*.2,k,k)
    S=[(20,11),(16,19),(9,23),(1,22),(-6,17),(-12,11)];S=[(x,y+b+q.osc(i*.12+ph)*.5,0) for i,(x,y) in enumerate(S)]
    # oito membros: maos nos lugares errados
    for i,(hx,hy,fx,z,f) in enumerate(((13,18,24,-6,0),(15,18,27,7,.5),(4,21,12,-8,.25),(2,20,7,9,.75),(-5,18,-15,-7,.5),(-7,17,-19,8,0),(-10,14,-25,-4,.3))):
        mx,my=passo(q,f+ph,8);up=at*(12 if i>4 else 0);h=(hx,hy+b,z*.4);p=(fx-mx-at*(8 if i>3 else 0),1.2+my*1.1+up,z);jx=(h[0]+p[0])/2+(3 if fx>hx else -3);jy=max(h[1],p[1])+7-abs(z)*.2;q.fio([h,(jx,jy,z)],[2.7,1.9],'musc');q.fio([(h[0],h[1]+.8,z*.4+1.4),(jx,jy+.8,z+1)],[.6,.4],'tend',.1);q.fio([(jx,jy,z),p],[2,1],'musc');q.ell((jx,jy,z+.8),1.6,1.5,1.4,'tend');q.garra((p[0],p[1]+.3,p[2]+.5),(math.pi+.3 if fx<8 else -.3),5,4,'garra',.8,.42)
    q.fio(S,[2.4,4.4,5.6,5.8,4.8,3],'musc');q.fio([(x-.4,y+1.4,3.4) for x,y,_ in S],[1,2.4,3.4,3.4,2.6,1.4],'visc')
    for i in range(12):
        t=i/11*4.99;n=int(t);u=t-n;x=S[n][0]+(S[n+1][0]-S[n][0])*u;y=S[n][1]+(S[n+1][1]-S[n][1])*u;l=2.6+math.sin(i/11*math.pi)*3.4;q.fio([(x,y+3,4),(x+1.6,y+3+l,4.4),(x+.2,y+4.6+l*1.15,3)],[.8,.7,.12],'osso',.2);q.fio([(x,y+1,5.6),(x+1,y-2.6,7),(x-.2,y-5,5.6)],[.55,.5,.12],'osso',.2);q.ell((x,y+2.6,5.6),1.2,1,1.2,'tend')
    q.tent((21,11+b,0),.5+q.osc(ph)*.4,15,1.8,'tend',ph,1.1,9)
    hx,hy=-15-at*4,8+b+at*8;g=q.cranio((hx,hy,5),6,-.55+a*.5,'humano','osso',.45+q.boca*.7,'#ffffff',1,carne='musc');q.globo(g(.45,.12,.62),1.9,'#c81e1e',(-.3,-.2));q.fio([g(.62,-.05,.5),(g(.9,-.7,.5)[0],g(.9,-.7,.5)[1]-1+q.osc(.2),8)],[.3,.25],'sangue',.1);q.globo((g(.9,-.8,.5)[0],g(.9,-.8,.5)[1]-2.2+q.osc(.2),8),1.3,'#7a1ec8',(-.2,-.3))
    q.luz(g(0,0),9,'#ff4a3a',.3);q.pop()
@bicho('flayling',68,40,'#ff6a4a')
def flayling(q):esfolado(q,1.02)
@bicho('flayling2',104,96,'#ff3a5a')
def flay2(q): # a matilha se amarra numa roda de bracos
    a=q.atk;at=max(0,a);b=q.res;giro=q.p*TAU/12 if q.anim in('idle','walk') else at*.5;q.push(-a*9,-q.morte*16,-q.dor*.1);cx,cy=2,46+b
    for i in range(12):
        an=giro+i*TAU/12;c,s=math.cos(an),math.sin(an);r=19;l=20+(i%3)*4+at*7;p=(cx+c*r,cy+s*r,-1);m=(cx+c*(r+l*.55)-s*6,cy+s*(r+l*.55)+c*6,2);e=(cx+c*(r+l),cy+s*(r+l),3);q.fio([p,m,e],[4.4,2.8,1.4],'musc');q.fio([(p[0],p[1],2.6),(m[0],m[1],4.4)],[.8,.5],'tend',.1);q.ell(m,2.1,2,1.8,'tend');q.garra((e[0],e[1],4),an,8,5,'garra',1,.33)
    for i in range(22):an=giro+i*TAU/22;q.cap((cx+math.cos(an)*20,cy+math.sin(an)*20,2),(cx+math.cos(an+.3)*20,cy+math.sin(an+.3)*20,2),6,6,'musc')
    for i in range(26):an=giro+i*TAU/26;c,s=math.cos(an),math.sin(an);q.cap((cx+c*17,cy+s*17,8),(cx+c*24.4,cy+s*24.4,7),.9,.16,'osso',.2);q.ell((cx+c*16.6,cy+s*16.6,8),1.5,1.5,1.4,'tend')
    q.ell((cx,cy,-2),17,17,4,'oco');q.ell((cx,cy,1),14.6,14.6,3,'visc')
    for i in range(3):an=-giro*2+i*TAU/3+.5;r=7.4;x,y=cx+math.cos(an)*r,cy+math.sin(an)*r;g=q.cranio((x,y,6+i),6.4,(an%TAU-math.pi)*.18,'humano','osso',.8+.4*q.osc(i*.33)+at*.4,'#ffffff',1,carne='musc');q.globo(g(.45,.12,.62),1.6,'#c81e1e',(-.3,0))
    q.luz((cx,cy),26,'#ff2a4a',.3+.35*at);q.pop()
# ---------- HYPNOGOAT
def bode(q,f2):
    a=q.atk;at=max(0,a);b=q.res*.8;sw=q.osc(0)*1.4;q.push(-a*5,-q.morte*18,a*.07-q.dor*.1+sw*.012)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,5);q.fio([(s*4+1,30+b,s*2),(s*6+4-fx*.4,17,s*3),(s*6+1-fx,8+fy,s*3),(s*6-1-fx,2+fy,s*3.4)],[7,5,2.6,2.2],'pelo_n');q.ell((s*6-1.8-fx,1.8+fy,s*3.8),3,1.9,2.4,'chifre')
    q.fio([(2,28+b,0),(1,42+b,0),(-1,56+b,0)],[10,12,10],'pelo_n')
    if f2:[q.fio([(s*3,46+b,1),(s*14,48+b,3),(s*24,54+b,5)],[8,6.4,6],'pelo_n') for s in(-1,1)]
    for i in range(30):x=-13+i*.9;q.tent((x,34-abs(i-14.5)*.2+b,3-(i%3)),-1.57+x*.012+q.osc(i*.06)*.05,28+(i*7%6),2,'pelo_n',i*.13,.22,6)
    for i in range(46):t=i/45;y=24+t*42+b;s=1 if i%2 else -1;x=s*(9+math.sin(t*3.1)*4.4);q.fio([(x*.7,y,2+(i%3)),(x*1.18,y-2.6,1),(x*1.45+q.osc(i*.07)*.8,y-6.4-(i%3),0)],[2.4,1.5,.08],'pelo_n',.3)
    # fenda vermelha no peito: riso que desce
    q.fio([(-1,54+b,10.6),(-2.4,44+b,12),(-1,33+b,11)],[.5,1.7+at*1.5,.4],'gengr');[q.cap((-2.6+s*1.6,37+i*3+b,12.6),(-2.2-s*.5,37.8+i*3+b,13.4),.5,.08,'rubi',.1) for i in range(6) for s in(-1,1)]
    for s in(-1,1):
        o=(s*10,54+b,3);m=(s*19-at*(13 if s<0 else 4),27+b+at*(34 if s<0 else 26)+sw*s,8);e=(s*20,42+b+at*10,5);q.fio([o,e,m],[5,3.4,2],'pelo_n');q.garra((m[0],m[1],m[2]+1),(-1.57 if at<.3 else 1.4)+(-s)*.2,11,5,'garra',1,.25)
        for i in range(3):q.ell((m[0]+(i-1)*2.6,m[1]+3.4,10),1,1.2,1,'ouro')
    H=[(0,70,1,8)] if not f2 else [(-24,58,.8,6),(24,60,.8,6),(0,74,1.12,10)]
    for n,(x,y,k,z) in enumerate(H):
        q.push(x,y+b+(q.osc(n*.33)*1.4 if f2 else 0),(sw*.02 if n==len(H)-1 else (-.24 if x<0 else .24)),k,k)
        for i in range(18):an=-.4+i/17*(math.pi+.8);q.fio([(math.cos(an)*9,math.sin(an)*9,z-4),(math.cos(an)*17,math.sin(an)*15-(2 if math.sin(an)<.3 else 0),z-6)],[2.6,.1],'pelo_n',.3)
        for s in(-1,1):
            q.fio([(s*4.6,8,z),(s*8.4,15,z-1),(s*14,17.6,z-1)],[3.7,3.3,2.8],'chifre',.3);espiral(q,(s*15.6,24.6),8.4,1.55,2.8,'chifre',z-1,s,24,-1.57-s*.2)
            q.fio([(s*9,2,z-1),(s*17,1.4+q.osc(.1*s)*.8,z-1),(s*24,4+q.osc(.2*s)*1.4,z-2)],[2.8,2.6,.2],'pelo_n');q.fio([(s*10.6,2.2,z+1),(s*17,2,z+1),(s*21.6,3.4,z)],[1.1,1.4,.1],'gengr')
        q.ell((0,2,z),10.6,11,8,'pelo_n');q.fio([(0,0,z+3),(-1,-9,z+7)],[8,5.4],'pelo_n')
        j=q.boca;q.fio([(-11.4,.4,z+6),(-7.8,-6.6-j*2,z+10),(0,-9.8-j*4,z+12),(7.8,-6.6-j*2,z+10),(11.4,.4,z+6)],[.5,1.9+j*2.2,2.5+j*3,1.9+j*2.2,.5],'oco');[q.fio([(d*11.8,1.6,z+8),(d*8.4,-4.8-j*1.4,z+12),(d*4,-6.9-j*1.6,z+14)],[.25,.4,.25],'tend',.1) for d in(-1,1)]
        for i in range(15):t=-1+2*i/14;xx=t*9.6;yy=-7.9+abs(t)**1.7*7-j*2.6;q.cap((xx,yy+1.7+j,z+13-abs(t)*3),(xx*.95,yy-.4-(2.4 if i in(4,10) else 0),z+14-abs(t)*3),.72,.08,'rubi',.1);q.cap((xx*.94,yy-2.6-j*2.4,z+13-abs(t)*3),(xx*.92,yy-.2-j*.6,z+14-abs(t)*3),.62,.08,'rubi',.1)
        for s in(-1,1):olhoesp(q,s*4.6,3.4,z+8,2.5+.35*q.osc(.25))
        q.pop()
    q.luz((0,70),30,'#ff1a3a',.12+.2*at);q.pop()
@bicho('hypnogoat',72,104,'#ff2a4a')
def hypno(q):bode(q,0)
@bicho('hypnogoat2',108,116,'#ff3ad8')
def hypno2(q):bode(q,1)
