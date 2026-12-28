"""DREADPIPE: o que corre pelos corredores (dread) e o que ele vira no meio da luta (dread2)"""
from bichos6 import *
import bichos6
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('estanho','#0b0d15','#3f4a5c','#b4c8d8','osso',.3,.95);mat('fole','#120608','#4a2420','#a8685a','pano',1,.15);mat('pele_d','#17121a','#7d7280','#e6dcd8','carne',.8,.35)
def tubo(q,x,y,l,r,z,a=0,mt='estanho',fogo=0):
    """tubo de orgao com boca cortada; de dentro sai um folego"""
    c,s=math.cos(1.57+a),math.sin(1.57+a);p=lambda t,o=0:(x+c*l*t+s*o,y+s*l*t-c*o,z)
    q.fio([p(0),p(.12),p(.95),p(1)],[r*.55,r,r,r*1.18],mt,.3);e=p(1);q.ell((e[0],e[1],z+.3),r*.92,r*.62,r*.6,'oco',a)
    m=p(.24);q.ell((m[0],m[1],z+r*.86),r*.62,r*.8,.5,'oco',a);q.fio([(m[0]-r*.7,m[1]-r*.5,z+r),(m[0]+r*.7,m[1]-r*.5,z+r)],[r*.16,r*.16],'latao',.1)
    if fogo:q.luz((e[0],e[1]),r*4.4,'#5affd8',fogo)
def foles(q,x,y,h,w,n,z,sq):
    for i in range(n):
        t=i/(n-1);yy=y+h*t*sq;ww=w*(1+.16*(i%2))*(1-.22*abs(t-.45));q.ell((x-t*3,yy,z),ww,h/n*.92,ww*.72,'fole');
        if i%2:q.fio([(x-t*3-ww*.9,yy,z+ww*.3),(x-t*3-ww*.3,yy-.4,z+ww*.72),(x-t*3+ww*.5,yy,z+ww*.66)],[.3,.45,.25],'latao',.1)
@bicho('dread',80,82,'#5affd8')
def dread(q):
    a=q.atk;ab=max(0,a);b=q.res*1.1;cor=q.anda;inc=.34 if cor else .1;q.push(-a*8,-q.morte*20,a*.14+inc-q.dor*.16,1.25,1.25,(0,20))
    # pernas longas demais, dobradas para tras
    for s,f in((-1,.5),(1,0)):
        fx,fy=passo(q,f,11 if cor else 0);h=(4,25+b,s*3);j=(8-fx*.4,14+fy*.5,s*5);p=(3-fx,1.4+fy*1.4,s*5.6);q.fio([h,j,p],[3.1,2.1,1.2],'pele_d');q.garra((p[0]-.4,1.6+fy*1.4,p[2]+.6),math.pi+.12,4.6,3)
    # leque de tubos cravados nas costas
    for i in range(9):t=(i-4)/4;tubo(q,6+t*2.2,33+b-abs(t)*2,25-abs(t)*9+(i%2)*3,1.75-abs(t)*.3,-4-(i%2)*1.4,-.34-t*.44+q.osc(i*.11)*.02,fogo=.16+.4*ab)
    foles(q,2.4,22+b,21,8.4,8,1,1+q.res*.05+ab*.12-(.18 if a<0 else 0))
    for i in range(4):q.fio([(-4.6,26+i*4.4+b,6),(-7.4,27+i*4.4+b,3.6),(-2,28.4+i*4.4+b,6.6)],[.55,.8,.3],'osso',.2)
    q.fio([(3,42+b,0),(-9,45+b,0)],[5,3.4],'pele_d')
    # bracos que arrastam no chao
    for s in(-1,1):
        o=(-2,43+b,s*7);sw=q.osc(.5 if s>0 else 0)*(7 if cor else .8);m=(-14-13*ab-sw,9+b+24*ab*(1 if s>0 else .7)-(cor*0),s*7+1);e=((o[0]+m[0])/2+5,(o[1]+m[1])/2+3,s*8);q.fio([o,e,m],[2.7,1.8,1.2],'pele_d');q.garra((m[0],m[1],m[2]+1),math.pi+.95-ab*.8,9.5,5,'garra',1,.27)
    # cabeca: cranio com o queixo arrancado e um tubo saindo da garganta
    hx,hy=-13-ab*3,47+b;hx-=1.6;g=q.cranio((hx,hy,2),7.4,-.02+a*.24,'humano','osso',.75+q.boca*.7,'#5affd8',2,carne='pele_d')
    for i in range(5):r=2.2-abs(i-2)*.25;tubo(q,hx-1.6+i*.2,hy-4.4,-(4+i%2*2)-ab*3,.95,3.6-i*.7,(i-2)*.34-.5,'latao')
    for i in range(7):q.tent((g(-.6+i*.08,.7,.4-i*.12)[0],g(-.6,.7,0)[1],1.4-i*.5),-1.1+q.osc(i*.13)*.16-inc,16+i%3*3,.8,'noitev',i*.4,.5,7)
    q.luz((2,34+b),17,'#2ac8a8',.2+.35*ab);q.pop()
@bicho('dread2',122,108,'#ff5a9a')
def dread2(q):
    a=q.atk;ab=max(0,a);b=q.res*1.4;q.push(-a*7,-q.morte*24,a*.06-q.dor*.08,1.5,1.5)
    # raizes de carne e tubos deitados: ele cresceu para dentro do chao
    for i in range(11):t=(i-5)/5;q.tent((t*13,8,2+(i%3)),(-.25 if t>0 else math.pi+.25)+t*.1,17+(i*5%4)*2,2.5,'sangue',i*.19,.5,8)
    for i in range(13):t=(i-6)/6;tubo(q,2+t*17,18-abs(t)*5+b*.4,41-abs(t)*17+(i%2)*5,2.25-abs(t)*.4,-6-(i%2)*1.6,-t*.3+q.osc(i*.09)*.015,fogo=.2+.5*ab)
    q.ell((1,17+b*.5,0),17,14,10,'fole');foles(q,1,12+b*.4,24,13,9,3,1+q.res*.06+ab*.1)
    # o peito abriu: costelas viraram teclas, e dentro bate um coracao
    q.ell((-1,24+b,9.4),7.4,10.4,3,'oco');q.ell((-1.4,24+b,11.2),4.2+ab*.8+q.res*.4,5+ab+q.res*.4,3,'sangue');q.luz((-1.4,24+b),17,'#ff2a6a',.55+.35*ab)
    for s in(-1,1):
        for i in range(6):y=16+i*3.3+b;l=7.2+math.sin(i*.6)*1.4+ab*2.4;q.fio([(s*2-1+s*7,y-.4,9),(s*(l+1.6)-1,y+1,12.6),(s*(3.4+ab*3.4)-1,y+1.8,14.4)],[1.05,1.15,.42],'dente' if i%2 else 'osso',.2)
    # quatro bracos de maestro
    for k,(s,oy,mx,my) in enumerate(((-1,36,-27,33),(1,36,20,46),(-1,29,-23,11),(1,29,24,17))):
        o=(s*8,oy+b,6);m=(mx-ab*(9 if s<0 else -3)+q.osc(k*.25)*1.6,my+b+ab*(10 if k<2 else -3)+q.osc(k*.21)*1.4,8);e=((o[0]+m[0])/2+s*2,(o[1]+m[1])/2+(6 if k<2 else -4),8.6);q.fio([o,e,m],[3,2,1.3],'pele_d');q.garra((m[0],m[1],m[2]+1),(math.pi+.7-ab*.7) if s<0 else(.7-ab*.4),9,5,'garra',1,.28)
    # tres cabecas em acorde: a do meio grita, as de fora cantam
    for i,(x,y,k,ro) in enumerate(((9,41,4.4,.12),(-13,40,4.2,-.12),(-3,48,6.4,0))):
        q.fio([(x*.5,34+b,3),(x,y-3+b,4)],[3.4,2.4],'pele_d');g=q.cranio((x-ab*2,y+b+q.osc(i*.33)*.8,6+i),k,ro+a*.18,'humano','osso',.5+.45*q.osc(i*.33+.1)*(1 if i<2 else .4)+q.boca*.5,'#ff5a9a',2,carne='pele_d')
        for n in range(3):tubo(q,g(.2+n*.2,-.75,.3)[0],g(.2,-.8,0)[1],-(3+n%2*2)-ab*2,.8,7+i,(n-1)*.4-.4,'latao')
        for n in range(5):q.tent((g(-.5+n*.1,.75,0)[0],g(-.4,.75,0)[1],5+i-n*.4),1.9+n*.3+q.osc(n*.15)*.2,8+n%3*2,.7,'noitev',n*.4,.6,6)
    q.pop()
