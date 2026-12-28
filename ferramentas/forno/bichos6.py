from bichos5 import *
import bichos5
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('palido','#1e1a34','#8f88b8','#f0eaff','carne',.5,.35);mat('noitev','#07051a','#241c4a','#6a5cae','pelo',.8,.15);mat('latao','#2a1808','#a8742e','#ffe09a','osso',.4,.95);mat('gengiva','#2e0820','#a83a6a','#ff9ac0','carne',.6,.8)
# SEM-VOZ: gente alta de quem levaram a garganta; um buraco com cordas soltas onde morava a voz
@bicho('semvoz',48,58,'#b49aff')
def semvoz(q):
    a=q.atk;b=q.res*.6;q.push(-a*6,-q.morte*14,a*.18-q.dor*.12)
    for s,f in((-1,.5),(1,0)):
        fx,fy=passo(q,f,4.4);h=(1.6,23+b,s*2);j=(-.4-fx*.5,13+fy*.5,s*2.6);p=(1.6-fx,1.2+fy,s*3);q.fio([h,j,p],[2.3,1.6,1.1],'palido');q.garra((p[0]-.4,1.3+fy,p[2]+.4),math.pi+.2,3,3)
    for i in range(9):x=-4.6+i*1.15;q.tent((x*.8+1,26+b,2-abs(i-4)*.5),-1.57+(i-4)*.05+q.osc(i*.13)*.12,15+(i%3)*3,1.5,'noitev',i*.4,.45,7)
    q.fio([(1.8,23+b,0),(2.4,30+b,0),(.4,38+b,0)],[3.4,4,4.6],'noitev');q.ell((.2,34+b,3),4.2,5.4,2.6,'noitev')
    for s in(-1,1):
        o=(0+s*.6,39+b,s*4.4);m=(-8-9*max(0,a)+(s<0)*4,17+b+15*max(0,a)*(1 if s>0 else .7)+q.osc(.3*s)*1.4,s*5+1);e=((o[0]+m[0])/2+3.6,(o[1]+m[1])/2+1,s*5.4);q.fio([o,e,m],[1.8,1.2,.8],'palido');q.garra((m[0],m[1],m[2]+.8),math.pi+.9-a*.7,7,4,'garra',1,.32)
    q.fio([(-.2,40+b,0),(-2.4,46+b,.4)],[2.6,2],'palido');g=q.cranio((-4.4-max(0,a)*2,50+b,1.2),4.3,-.05+a*.2,'humano','palido',None,'#c9a0ff',1,carne='palido')
    q.ell((-2.2,43.6+b,2),2.7,3.1,1.6,'oco');q.luz((-2.2,43.6+b),7,'#b49aff',.5+.25*q.osc(0,2))
    for i in range(5):y=45.6-i*.95+b;q.fio([(-4.6,y,3.2),(-2.2+q.osc(i*.21)*.7,y-.5,3.9),(.2,y+.1,3.1)],[.16,.13,.16],'latao',.1)
    for i in range(8):q.tent((g(-.5+i*.05,.5,.4-i*.12)[0],g(-.5,.55,0)[1],1.6-i*.5),-1.35+q.osc(i*.12)*.12,17+i%3*2,.75,'noitev',i*.5,.4,7)
    q.pop()
# BOCARAL: bola de bocas que cantam fora de hora, presa por cordas vocais
@bicho('bocaral',46,40,'#ff9ac0')
def bocaral(q):
    a=q.atk;b=q.res*1.2+3*(1-q.morte);q.push(-a*6,-q.morte*12,a*.16-q.dor*.14)
    for i in range(9):an=-1.57+(i-4)*.2;q.tent((-3+i*.9,12+b,-1+i%3),an+q.osc(i*.17)*.16,12+(i*5%4)*1.6,1.15,'gengiva',i*.6,.6,8)
    q.ell((0,20+b,0),12.4,11.6,9.4,'palido');q.ell((5,25+b,-2),7,6.4,6,'palido');q.ell((-5,15+b,2),7,6,7,'gengiva')
    L=((-3.6,21,8.8,5.6,0),(5.4,27.4,6.4,3.2,.4),(5.6,17,7.4,3,-.5),(-7.6,28,5.6,2.4,.3),(-1.6,11.6,8,2.7,-.2),(9.4,22.4,4.6,2,.9))
    for n,(x,y,z,r,t) in enumerate(L):
        o=q.boca*(.7+.5*abs(math.sin(TAU*(q.p+n*.23))));q.ell((x,y+b,z),r*1.2,r*(.5+o*.8)+.5,1.5,'gengiva',t);q.ell((x,y+b,z+1.1),r,r*(.25+o*.75)+.2,1.1,'boca',t)
        for i in range(int(r*1.9)+2):
            m=int(r*1.9)+1;u=i/m*2-1;hh=(r*(.25+o*.75)+.2)*math.sqrt(max(0,1-u*u*.86));cx=x+math.cos(t)*u*r*.92;cy=y+b+math.sin(t)*u*r*.92
            for s in(1,-1):q.cap((cx-math.sin(t)*hh*s,cy+math.cos(t)*hh*s,z+1.9),(cx-math.sin(t)*hh*s*.45,cy+math.cos(t)*hh*s*.45,z+2.2),.42,.1,'dente',.1)
        if n<3:q.tent((x,y+b-r*.2,z+2),math.pi+.5+t+q.osc(n*.3)*.3,r*1.1,r*.26,'sangue',n,.5,5)
    for i in range(4):q.globo((-8+i*4.4,31+b-abs(i-1.2)*1.4,4.4),1.5+(i%2)*.5,'#8a5aff',(-.3,0))
    q.luz((-3.6,21+b),12,'#ff5aa0',.25+.3*max(0,a));q.pop()
# A PAUSA: relogio de osso; so anda quando voce anda
@bicho('pausa',42,52,'#ffd89a')
def pausa(q):
    a=q.atk;b=q.res*.3;w=q.osc(0) if q.anim in('idle','walk') else a;q.push(-a*5,-q.morte*13,a*.14-q.dor*.1)
    for i in range(6):
        s=1 if i%2 else -1;fx,fy=passo(q,i*.17,2.6);x=-6+i*2.5;q.fio([(x*.6,9+b,s*3),(x*1.2,12+b,s*5.4),(x*1.5-fx,1+fy,s*5)],[1.2,.9,.4],'osso')
    P=[(-9,8+b),(9,8+b),(4,39+b),(-4,39+b)];q.pol(P,0,'madviol',.6);q.pol([(-7.2,10+b),(7.2,10+b),(3,36.6+b),(-3,36.6+b)],2.4,'oco',.3)
    for s in(-1,1):q.fio([(s*9,8+b,1.6),(s*4,39+b,1.6)],[1.1,.8],'latao')
    q.cap((-9.6,8+b,1.6),(9.6,8+b,1.6),1.3,1.3,'latao');q.cap((-4.4,39+b,1.4),(4.4,39+b,1.4),1.1,1.1,'latao')
    for i in range(5):q.fio([(-6.4+i*.6,14+i*4+b,3),(0,13+i*4+b,4.6),(6.4-i*.6,14+i*4+b,3)],[.5,.7,.5],'osso',.2)
    an=1.57+w*.42;p=(0,12+b,5.4);e=(math.cos(an)*27,12+b+math.sin(an)*27,5.4);q.cap(p,e,.5,.4,'latao');k=.62;q.ell((math.cos(an)*27*k,12+b+math.sin(an)*27*k,6),2.6,2.1,1.4,'latao',an);q.ell(p,2.2,2.2,1.6,'sangue')
    q.fio([(0,40+b,.4),(-.8,43+b,.6)],[1.8,1.6],'osso');q.cranio((-2-max(0,a)*2,46.4+b,1.2),4.4,-.04+a*.18,'humano','osso',None,'#ffd89a',1)
    for s in(-1,1):m=(-9-7*max(0,a),20+12*max(0,a)+b+q.osc(.25*s),s*4+3);q.fio([(-.6,37+b,s*4),(-1+s*2,29+b,s*6.4),m],[1.2,.9,.6],'osso');q.garra(m,math.pi+.8-a*.8,5.4,4,'garra',3.4,.36)
    q.luz((-3,46.4+b),8,'#ffd89a',.35);q.pop()
