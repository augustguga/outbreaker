"""AS AGUAS: nove criaturas pescadas (uma por regiao), tres chefes do fundo, o Velador e THE SLEEPLESS nas duas formas"""
from bichos8 import *
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('zcarpa','#141a14','#5c6a44','#c8c48a','escama',.9,.8);mat('zpal','#3a2c26','#b89c80','#f4e4c8','carne',.6,.5);mat('zveu','#040306','#17131f','#4a4260','pano',1,.1)
mat('zlenho','#120c08','#4c3a28','#a08860','madeira',1.2,.2);mat('zmusgo','#0a140a','#33502a','#8aa850','pelo',1,.15);mat('zbagre','#0c0e10','#39443e','#94a08a','carne',1,.9)
mat('zgelo','#1a3a5c','#74acd0','#eefaff','cristal',1.1,.95);mat('zgelo2','#10263e','#3c6a94','#a8d8f4','cristal',.9,.95);mat('ztripa','#30060a','#b0343a','#f89a86','carne',1.1,.95);mat('ztripa2','#1c0408','#6c1a24','#d8605c','carne',1.1,.9)
mat('zmed','#12305a','#3f8ac4','#b0f4ff','membrana',.5,.8);mat('zlilas','#1c0c3a','#6a3aa8','#d8a8ff','carne',.7,.8);mat('zcasca','#2a1410','#8a4a34','#f0b088','quitina',1.1,.8);mat('zquartz','#4a2a5c','#b07ac8','#ffe4ff','cristal',1.2,.95)
mat('zanjo','#5a4a58','#d0bcc0','#fffaf0','carne',.5,.6);mat('zouro','#4a2c08','#c89030','#ffeaa0','liso',.2,.9);mat('zabis','#06080e','#1c2836','#6a8898','carne',1.2,.9);mat('zabis2','#1a1210','#6a4a38','#d0a078','carne',.9,.8)
mat('zferro','#08080a','#2e2c30','#8a8488','osso',.6,.7);mat('zbarco','#140c08','#5a3a22','#b88a58','madeira',1.3,.15);mat('zconcha','#2a1a24','#8c6474','#f4d8d0','quitina',1.1,.85);mat('znacar','#4a4a6a','#b8b0cc','#ffffff','carne',.3,.95);mat('zpele','#3a3642','#a49ca8','#f4ecf0','carne',.6,.6)
mat('zneve','#28384c','#8ea6bc','#f8fcff','escama',.9,.8);mat('zbarb','#5a6a80','#c0d0e0','#ffffff','pelo',.8,.3);mat('zroxo','#080414','#241440','#7a58b8','carne',1.2,.9);mat('zcereb','#4a1258','#c85ad0','#ffd0f8','carne',.8,.95);mat('zmanto','#050408','#1e1a28','#645a7a','pano',1.2,.12)
mat('zmao','#3a2c30','#a08a8c','#ecd8d4','carne',.7,.5);mat('zpalp','#200c18','#6a3048','#c87890','carne',.9,.8);mat('zneg','#020104','#0c0814','#2a2040','carne',1,.9)
def espinhos(q,P,l,mt,z=0,a=1.57,n=0,r=.8):
    for i,(x,y) in enumerate(P):k=l*(.7+.5*((i*37)%7)/7);q.fio([(x,y,z),(x+math.cos(a)*k*.6+.8,y+math.sin(a)*k*.6,z-.4),(x+math.cos(a)*k+2.4,y+math.sin(a)*k,z-1)],[r,r*.6,.1],mt,.3)
def leque(q,c,an0,an1,l,n,z,mb,ra,fu=.24,r=.7,sd=0):
    """nadadeira: raios e membrana rasgada entre eles"""
    T=[]
    for i in range(n):
        t=i/(n-1);a=an0+(an1-an0)*t;k=l*(.72+.28*math.sin(t*3.1))*(1-.12*(i%2));T.append((c[0]+math.cos(a)*k,c[1]+math.sin(a)*k))
    q.pol([c]+T,z,mb,.5,fu,sd)
    for x,y in T:q.fio([(c[0],c[1],z+.6),((c[0]+x)/2,(c[1]+y)/2+.3,z+.7),(x,y,z+.4)],[r,r*.7,.12],ra,.2)
def corpo(q,P,R,mt,bl=1.6):q.fio(P,R,mt,bl)
def braco(q,o,m,r,mt,l=5,n=4,a=3.4,joe=(0,4),z=1):
    e=((o[0]+m[0])/2+joe[0],(o[1]+m[1])/2+joe[1],(o[2]+m[2])/2+1);q.fio([o,e,m],[r,r*.72,r*.42],mt);q.garra((m[0],m[1],m[2]+.6),a,l,n,'garra',z,.34)
def caveirinha(q,x,y,z,r,a=0,o='#ffd27a'):q.cranio((x,y,z),r,a,'humano','osso',.35,o,1)
# ---------- 0 Clareira
@bicho('carpa',52,38,'#a8c47a')
def carpa(q):
    a=q.atk;at=max(0,a);b=q.res*.7;q.push(-a*7,-q.morte*8,a*.12-q.dor*.16)
    for s,f,x in((-1,.5,7),(1,0,-7)):fx,fy=passo(q,f,6);braco(q,(x,12+b,s*4),(x-3-fx,1.6+fy,s*6),2.3,'zpal',4.4,5,math.pi+.2,(3,2))
    leque(q,(19,18+b),-.9,1.0,15,8,-3,'zveu','osso',.2,.6,3)
    corpo(q,[(-10,18+b,0),(-2,19+b,0),(8,18.6+b,0),(16,18+b,0),(20,18+b,0)],[10,12.4,10.4,5.4,3],'zcarpa');q.ell((-3,11.6+b,4),12,6,6,'zpal')
    leque(q,(1,28+b),2.4,.7,11,7,-1,'zveu','osso',.2,.6,9)
    # veu de luto preso na cabeca
    for i in range(9):q.tent((-13+i*2.4,29+b-abs(i-4)*.6,5-i*.5),-1.3+q.osc(i*.1)*.12+i*.05,17+(i*5%4)*2-i,1.5,'zveu',i*.17,.32,7)
    q.globo((-9.6,21.6+b,8.4),5.3,'#d8a020',(-.35,.05));q.fio([(-15,25+b,11),(-10,27.8+b,12.4),(-4.6,25+b,11)],[.6,1.7,.6],'zcarpa')
    j=q.boca;q.ell((-19,14.6+b,3),4.4,4+j*3.2,4.6,'zpal');q.ell((-20.6,14.4+b,5.6),2.8,1.6+j*3.4,2.6,'boca')
    for i in range(6):x=-22.4+i*1.15;q.cap((x,15.8+b+j*2.4,7.6),(x,14.3+b+j*1.8,7.8),.62,.5,'dente',.1);q.cap((x,12.8+b-j*2.4,7.6),(x,14.1+b-j*1.8,7.8),.6,.48,'dente',.1)
    for s in(0,1):q.tent((-20+s*2,11.8+b,6),-2+q.osc(s*.3)*.3,8,.6,'zpal',s*.4,.9,6)
    q.pop()
# ---------- 1 Floresta Petrificada
@bicho('lenho',74,34,'#c8a868')
def lenho(q):
    a=q.atk;at=max(0,a);b=q.res*.6;q.push(-a*9,-q.morte*7,-a*.06-q.dor*.12)
    S=[(-12,14),(-2,15.6),(9,15),(19,13.6),(28,13)];S=[(x,y+b+q.osc(i*.13)*.8,0) for i,(x,y) in enumerate(S)]
    for i,(x,f) in enumerate(((-6,0),(3,.5),(12,.25),(20,.75))):
        for s in(-1,1):fx,fy=passo(q,f+(.5 if s<0 else 0),5);q.fio([(x,12+b,s*4),(x+3.4*s,8,s*7),(x-1-fx,1+fy,s*7)],[1.7,1.2,.5],'zlenho')
    leque(q,(28,13+b),-1,1,13,7,-2,'zmusgo','zlenho',.3,.8,4);corpo(q,S,[6.4,8,7,4.6,2.4],'zlenho')
    for i in range(8):
        t=i/7;x=-8+t*32;y=22-t*5.6+b;q.tent((x,y,-1),1.35-t*.5+q.osc(i*.1)*.05,10+(i*5%4)*2.4-t*4,.95,'zlenho',i*.31,.3,5)
        if i%2==0:q.tent((x+1.4,y+5,-1.4),.5,6,.6,'zlenho',i*.2,.4,4)
    for i in range(9):q.ell((-6+i*3.6,20-i*.65+b,4.4),2.3,1.5,1.8,'zmusgo')
    j=q.boca;ja=.1+j*.6;hx,hy=-12,14+b
    for sg,mt in((1,'zlenho'),(-1,'zlenho')):
        an=math.pi-sg*ja*.7;P=[(hx,hy+sg*1.6,3),(hx+math.cos(an)*12,hy+sg*1.4+math.sin(an)*12,4),(hx+math.cos(an)*23,hy+sg*.8+math.sin(an)*23,3.6)];q.fio(P,[5.2,3.4,1.5],mt)
        for i in range(11):t=.2+i*.075;x=hx+math.cos(an)*23*t;y=hy+math.sin(an)*23*t;q.cap((x,y-sg*(3.2-t*2.2),6.6),(x-.6,y-sg*(5.6-t*1.4+(i%3)*.8),7),.7,.06,'osso',.1)
    q.ell((hx-1,hy,2),4,3+j*2,3,'boca')
    q.olho((hx-3,hy+6.6,6),1.7,'#ffb43a');q.olho((hx+1,hy+7.8,5),1.1,'#ffb43a');q.olho((hx+4.2,hy+6.8,6),.9,'#ffb43a');q.pop()
# ---------- 2 Pantano
@bicho('bagre',80,46,'#8ad0a0')
def bagre(q):
    a=q.atk;at=max(0,a);b=q.res*.9;q.push(-a*7,-q.morte*9,a*.08-q.dor*.12)
    corpo(q,[(-4,16+b,0),(8,16+b,-1),(18,11+b*.5,-2),(26,7,-2),(33,6+q.osc(.2),-2)],[12,10.4,7,4,1.8],'zbagre');leque(q,(32,6),-.6,1.3,11,6,-3,'zveu','zbagre',.24,.6,6);leque(q,(8,26+b),2.2,.7,12,6,-2,'zveu','osso',.22,.7,2)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,7);braco(q,(3,14+b,s*6),(-8-fx+(2 if s<0 else 0),1.8+fy,s*9),3.1,'zbagre',6,4,math.pi+.2,(6,4))
    # cabeca larga com a boca de ponta a ponta
    j=q.boca;hx,hy=-13,19+b+at*3;q.ell((hx+2,hy-4-j*2,5),14.6,6.6+j*1.6,9,'zpal');q.ell((hx,hy+3,3),15.4,7.4,10,'zbagre');q.ell((hx-2,hy-.8-j*1.6,10.6),13.8,1.7+j*5.4,4,'boca')
    for i in range(15):t=-1+2*(i+.5)/15;e=math.sqrt(max(.05,1-t*t*.9));x=hx-2+t*13;q.cap((x,hy-.6-j*1.6+e*(1.4+j*5),14),(x,hy-2.4-j*1.6+e*(1.2+j*4),14.6),.55,.08,'dente',.1);q.cap((x,hy-1.2-j*1.6-e*(1.4+j*5),14),(x,hy+.6-j*1.6-e*(1.2+j*4),14.6),.55,.08,'dente',.1)
    for x in(-9,4):q.olho((hx+x,hy+8.4,8),1.5,'#d8ff8a')
    # bigodes que terminam em maos, e o fundo sabe para que servem
    for i in range(4):
        s=-1 if i%2 else 1;P=q.tent((hx-9+i*5,hy-1+(i%2)*2,12),(2.5 if i<2 else .4)+q.osc(i*.22)*.25+at*(.5 if i<2 else 0),19+at*9-(i%2)*3,1.1,'zbagre',i*.27,.9,9);p=P[-1];q.garra((p[0],p[1],13),(2.4 if i<2 else .6),3.6,5,'zmao',.6,.36)
    q.pop()
# ---------- 3 Ossario
@bicho('espinhaco',78,42,'#ff8a6a')
def espinhaco(q):
    a=q.atk;at=max(0,a);b=q.res*.8;q.push(-a*8,-q.morte*8,a*.1-q.dor*.14);N=15;S=[]
    for i in range(N):t=i/(N-1);S.append((-12+t*46,17-t*9+math.sin(t*5+TAU*(q.p if q.anim in('idle','walk') else .2))*2.2+b,0))
    for i,(x,y,_) in enumerate(S):
        r=2.6*(1-i/N*.6);q.ell((x,y,1),r,r*.9,r,'osso');q.fio([(x,y+1,0),(x+1.4,y+5.4*(1-i/N*.6)+2,-.6),(x+3,y+8.4*(1-i/N*.55)+2,-1)],[.9,.6,.08],'osso',.2)
        if i<11:
            l=(9.6-i*.6)
            for s in(-1,1):fy=max(0,q.osc(i*.11+(.5 if s<0 else 0)))*2.2 if q.anda else 0;q.fio([(x,y,s*1.5),(x-2.4,y-l*.4,s*(5.4-i*.2)),(x-1.4+s*.6,max(.8,y-l*1.5)+fy,s*(4.4-i*.2))],[.95,.8,.12],'osso',.2)
    p=1+.2*max(0,q.osc(0,2) if q.anim in('idle','walk') else 0);q.ell((-1,13+b,1),4.4*p,3.6*p,3,'ztripa');q.ell((6,12+b,0),3.4,2.8,2.6,'ztripa2');q.luz((-1,13+b),11,'#ff3a2a',.6);[q.tent((-2+i*3,14+b,1),.2-i*.1,12,.55,'ztripa',i*.3,.8,7) for i in range(4)]
    leque(q,S[-1][:2],-1.1,1.1,12,8,-1,'zveu','osso',.36,.6,8);q.cranio((-17-at*4,18+b+at*3,3),6.6,.02+a*.3,'cao','osso',.25+q.boca*1.1,'#ff5a2a',2);[q.fio([(-15+i*3,24+b,0),(-13+i*3.4,30+b-i,-1),(-10+i*4,33+b-i*2,-1)],[.8,.5,.08],'osso') for i in range(4)];q.pop()
# ---------- 4 Serra Branca
@bicho('vidrada',60,42,'#a8ecff')
def vidrada(q):
    a=q.atk;at=max(0,a);b=q.res*.9;q.push(-a*9,(3+q.res*1.4)*(1-q.morte)-q.morte*8,a*.12-q.dor*.15)
    leque(q,(19,18+b),-1.1,1.1,18,9,-3,'zgelo2','zgelo',.12,.9,3);leque(q,(2,26+b),2.3,.5,15,8,-2,'zgelo2','zgelo',.14,.9,5)
    corpo(q,[(-12,17+b,-2),(-3,18+b,-2),(8,18+b,-2),(18,18+b,-2)],[8,10.4,7.8,3],'zgelo2')
    # o que ela engoliu da para ver por dentro
    q.fio([(-10,18+b,7),(-2,19+b,8),(8,18.4+b,6),(16,18+b,3)],[.8,.9,.7,.3],'osso',.2)
    for i in range(7):q.fio([(-6+i*2.8,19+b,8),(-7+i*2.8,15+b,9),(-6+i*2.6,12.6+b,8)],[.5,.45,.08],'osso',.1)
    p=1+.22*max(0,q.osc(0,2) if q.anim in('idle','walk') else .3);q.ell((-6,16+b,8.6),2.9*p,2.6*p,2,'ztripa');q.luz((-6,16+b),13,'#ff4a5a',.75);caveirinha(q,2.4,15.4+b,8.4,2.2,.5,'#a8f0ff')
    for i in range(10):t=i/9;x=-12+t*26;y=17+(math.sin(i*2.4)*7)+b;q.cap((x,y,3),(x+math.cos(i*1.3+.4)*4,y+math.sin(i*2.4)*5,5),1.9-t*.7,.12,'zgelo',.1)
    for s in(-1,1):leque(q,(-3,11+b),-2.4+q.osc(.2*s)*.15,-1,12,5,4*s,'zgelo2','zgelo',.14,.7,s+4)
    j=q.boca;q.ell((-19,16+b,1),5.4,6,5,'zgelo2');q.ell((-22,14.8+b-j,4),4.4,1.4+j*4,3,'oco')
    for i in range(7):x=-25.4+i*1.4;q.cap((x,16.4+b+j*2.6,6),(x-.4,12.8+b+j*1.4,6.6),.45,.05,'zgelo',.1);q.cap((x,13+b-j*3.4,6),(x-.4,16.2+b-j*2,6.4),.42,.05,'zgelo',.1)
    q.olho((-18,20+b,5),2.2,'#e8ffff',pup=2);q.pop()
# ---------- 5 Carmesim
@bicho('tripa',56,54,'#ff6a5a')
def tripa(q):
    a=q.atk;at=max(0,a);b=q.res;q.push(-a*8,-q.morte*12,a*.1-q.dor*.12)
    P=[(26,3),(17,5),(6,4),(-6,5),(-12,9),(-7,14),(4,14),(12,16),(13,23),(6,29),(-2,32),(-7,38)];P=[(x+q.osc(i*.09)*(.4+i*.12)-at*i*.5,y+b*i*.05,(5 if 2<i<6 else 0)+(-3 if i>6 else 0)) for i,(x,y) in enumerate(P)];q.fio(P,[1.6,4,6,6.6,6.4,6.2,6.2,6,5.8,5.6,5.6,5.8],'ztripa',1.5)
    for i in range(1,11):
        x,y,z=P[i];nx,ny,_=P[i+1] if i<11 else P[i];q.ell((x+1,y-1,z+4.6),2,1.8,1.5,'ztripa2')
    # bocas ao longo do corpo, fora de tempo
    for i,(k,dx) in enumerate(((3,-1),(4,-3),(6,0),(8,1.6),(9,2))):
        x,y,z=P[k];o=.8+.8*max(0,q.osc(i*.21));q.ell((x+dx,y,z+5.8),3.3,1.3+o,1.8,'boca');[q.cap((x+dx-2.4+n*1.2,y+s*(1+o),z+7.2),(x+dx-2.4+n*1.2,y+s*.1,z+7.6),.42,.05,'dente',.1) for n in range(5) for s in(-1,1)]
    for i in range(6):q.tent((P[4+i][0]+4,P[4+i][1],-2),.3+i*.2,11,.8,'ztripa2',i*.21,.9,7)
    x,y,z=P[-1];q.cranio((x-2-at*4,y+3+at*2,4),8.6,.1+a*.3,'larva','ztripa',.3+q.boca,carne='ztripa2')
    for i in range(8):an=.3+i*.36;q.tent((x+math.cos(an)*6,y+3+math.sin(an)*7,0),an,8+(i%3)*3,.9,'ztripa2',i*.17,.7,6)
    for dx,dy,r in((4.4,8,1.5),(7,5.4,1.1),(.6,10,1.1)):q.olho((x+dx,y+dy,8),r,'#ffd23a')
    q.pop()
# ---------- 6 Bioluminescente
@bicho('vela',52,56,'#8affea')
def vela(q):
    a=q.atk;at=max(0,a);b=q.res*1.6;fl=(5+q.res*2)*(1-q.morte);q.push(-a*7,fl-q.morte*10,a*.1-q.dor*.1);cy=30+b;p=1+.05*q.osc(.1)
    for i in range(13):x=-12+i*2;q.tent((x,cy-4,-2+(i%3)*2),-1.57+x*.02+q.osc(i*.08)*.12+at*(.25 if i%2 else -.25),22+(i*7%5)*2.2+at*6,1.2,'zmed',i*.13,.55,9)
    for i in range(5):q.tent((-6+i*3,cy-3,4),-1.6+q.osc(i*.2)*.2,14+i%2*5,2.2,'zlilas',i*.21,.7,8)
    q.ell((0,cy+3,0),17*p,14/p,13,'zmed');q.ell((0,cy-2,3),16*p,5,11,'zlilas')
    for i in range(12):an=i*TAU/12;q.ell((math.cos(an)*15.4*p,cy-3.6+math.sin(an)*2.4,7+math.sin(an)*-5),2.4,2.1,2,'zlilas')
    # velas acesas presas no sino: quem se afogou por perto virou pavio
    for i,(x,y,l) in enumerate(((-9,11,7),(-3,15,9),(4,15.4,8),(10,11,6))):
        q.fio([(x,cy+y-3,5),(x+q.osc(i*.2)*.3,cy+y+l,5)],[1.7,1.5],'osso',.2);q.ell((x,cy+y+l+2.2,5),1,2.1+q.osc(i*.3,2)*.4,.9,'_i#8affea' if '_i#8affea' in MAT else 'zlilas');q.luz((x,cy+y+l+2),8,'#8affea',.8)
    q.globo((-5,cy+3,11.4),4.6,'#3ae8c8',(-.3,-.1));q.globo((6,cy+4.6,10.4),2.9,'#3ae8c8',(-.3,-.1));q.globo((1.6,cy+9.4,10.6),1.8,'#3ae8c8',(-.2,-.2))
    j=q.boca;q.ell((-1,cy-5-j,11),8,1.4+j*3.4,3,'boca');[q.cap((-7.6+i*1.5,cy-4.2+j*2,13.4),(-7.6+i*1.5,cy-6.6+j,13.8),.45,.05,'dente',.1) for i in range(10)];q.luz((0,cy),26,'#3ad8e8',.1+.2*at);q.pop()
mat('_i#8affea','#8affea','#8affea','#ffffff','liso',0,.8,1.1)
# ---------- 7 Deserto de Cristal
@bicho('relicario',72,50,'#ffb0f0')
def relicario(q):
    a=q.atk;at=max(0,a);b=q.res*.7;q.push(-a*6,-q.morte*7,a*.04-q.dor*.08)
    for s in(-1,1):
        for i in range(4):
            f=i*.25+(.5 if s<0 else 0);fx,fy=passo(q,f,4);x0=-7+i*5;fxp=(-19+i*13)+(3 if s<0 else 0);q.fio([(x0,13+b,s*3),(x0+(fxp-x0)*.6,20+b*.5+(2 if i in(0,3) else 0),s*5),(fxp-fx,1+fy,s*7)],[2.2,1.8,.25],'zcasca')
    q.ell((0,14+b,1),15,7.4,10,'zcasca')
    # nas costas, um relicario de quartzo com uma cabeca dentro
    for i in range(11):an=.25+i/10*2.64;l=15+(i*7%5)*2.6;q.cap((math.cos(an)*8,18+math.sin(an)*4+b,-3),(math.cos(an)*l*.9,18+math.sin(an)*l+b,-5),3.4,.2,'zquartz',.1)
    q.fio([(-8,19+b,3),(-8.6,27+b,3),(-5,33+b,3),(0,35.4+b,3),(5,33+b,3),(8.6,27+b,3),(8,19+b,3)],[1.3,1.2,1.1,1.1,1.1,1.2,1.3],'zouro',.2);q.ell((0,26+b,0),7.4,8,3,'oco');caveirinha(q,0,25+b,4.6,5,q.osc(.2)*.08,'#ff9aea');q.luz((0,26+b),17,'#ff7ae0',.25+.3*at);q.fio([(0,35+b,4),(0,40+b,4)],[.7,.6],'zouro',.1);q.fio([(-2.4,38+b,4),(2.4,38+b,4)],[.6,.6],'zouro',.1)
    for s in(-1,1):
        o=(s*11,14+b,6);m=((-24-at*6) if s<0 else 22,13+b+at*(12 if s<0 else 4)+q.osc(.25*s)*.8,9);e=(s*19,20+b,7);q.fio([o,e,m],[2.6,2.4,2.2],'zcasca');k=1.25 if s<0 else .85;ab=.25+.35*max(q.boca,.15)
        for u,g in((1,ab),(-1,-ab)):an=(math.pi*.72 if s<0 else .9)+g;q.fio([m,(m[0]+math.cos(an+u*.3)*7*k,m[1]+math.sin(an+u*.3)*7*k,10),(m[0]+math.cos(an-u*.12)*14*k,m[1]+math.sin(an-u*.12)*14*k,10)],[3.8*k,3.2*k,.3],'zcasca')
    for s in(-1,1):q.fio([(-6+s*3.4,17+b,8),(-9+s*4,23+b+q.osc(.2*s)*.6,9)],[.8,.7],'zcasca',.2);q.olho((-9+s*4,24+b,9.6),1.5,'#ffd0ff')
    for i in range(6):q.tent((-11+i*2.4,11+b,9),-1.7+q.osc(i*.14)*.3,5,.8,'zpal',i*.2,.8,5)
    q.pop()
# ---------- 9 Jardins do Sagrado
@bicho('serafim',84,52,'#ffe9a0')
def serafim(q):
    a=q.atk;at=max(0,a);b=q.res*1.4;q.push(-a*7,(8+q.res*2)*(1-q.morte)-q.morte*7,a*.08-q.dor*.1);cy=22+b
    for s in(-1,1):
        bat=q.osc(0)*5+at*7;T=[(s*6,cy+6),(s*20,cy+11+bat*.6),(s*36,cy+6+bat*1.4),(s*31,cy-1+bat),(s*24,cy-4+bat*.6),(s*14,cy-7)];q.pol(T,-1,'zanjo',.4)
        for i in range(8):t=i/7;x=s*(8+t*26);y=cy+4+bat*t*1.2-t*1;q.fio([(x,y+3,1),(x+s*3,y-5,1.4),(x+s*2.4,y-10-(i%3)*1.6,1)],[2,1.6,.15],'zanjo',.6)
        for i in range(4):q.globo((s*(11+i*6),cy+4+bat*(.25+i*.2),3.4),2.3-i*.28,'#d8a020',(-.3*s,-.1))
        q.fio([(s*5,cy+8,1),(s*20,cy+12+bat*.6,1),(s*36,cy+6.4+bat*1.4,0)],[2.4,1.7,.4],'zouro',.4)
    q.ell((0,cy,3),9.4,11,8,'zanjo');P=q.tent((0,cy-8,0),-1.5+q.osc(.1)*.2,24,2.4,'zanjo',.1,.9,10);q.fio([P[-1],(P[-1][0]+2,P[-1][1]-4,1)],[.6,.05],'zouro',.1)
    for i in range(5):q.tent((-5+i*2.5,cy-8,5),-1.7+i*.06+q.osc(i*.17)*.25,12+(i%2)*4,.9,'zouro',i*.2,.7,7)
    q.globo((0,cy+3,9),5,'#e8b030',(-.3,-.1));j=q.boca;q.ell((0,cy-5-j,9.6),4.4,.9+j*4,2,'boca');[q.cap((-3.6+i*1.2,cy-4.4+j*2.4,11),(-3.6+i*1.2,cy-6+j,11.3),.4,.05,'dente',.1) for i in range(7)]
    for i in range(16):an=i*TAU/16;q.cap((math.cos(an)*9,cy+16+math.sin(an)*2.6,2-math.sin(an)*4),(math.cos(an+.42)*9,cy+16+math.sin(an+.42)*2.6,2-math.sin(an+.42)*4),.8,.8,'zouro',.1)
    for i in range(9):an=.35+i*.3;q.cap((math.cos(an)*9,cy+16.4+math.sin(an)*2.4,-2),(math.cos(an)*13.4,cy+17+math.sin(an)*8,-3),.6,.06,'zouro',.1)
    q.luz((0,cy+16),17,'#ffe08a',.5);q.pop()
# ================= os tres do fundo
@bicho('lanternjaw',112,92,'#ffb45a')
def lanternjaw(q):
    a=q.atk;at=max(0,a);b=q.res*1.1;q.push(-a*7,-q.morte*14,a*.05-q.dor*.07);cx,cy=6,36+b
    corpo(q,[(cx+4,cy,-3),(cx+20,cy-3,-4),(cx+34,cy-9,-5),(cx+45,cy-10+q.osc(.1),-5)],[25,20,10,4],'zabis');leque(q,(cx+44,cy-10),-1,1.1,22,9,-7,'zveu','osso',.3,1,5)
    for i in range(7):t=i/6;x=cx-8+t*34;q.fio([(x,cy+22-t*9,-6),(x+4,cy+34-t*13+(i%2)*4,-8),(x+10,cy+41-t*18+(i%2)*4,-8)],[2.2,1.3,.12],'osso',.3)
    q.pol([(cx-10,cy+22),(cx-2,cy+38),(cx+12,cy+34),(cx+30,cy+22),(cx+32,cy+8)],-8,'zveu',.5,.3,4)
    # quatro bracos de gente aguentam o peso
    for i,(ox,fx0,s,f) in enumerate(((20,27,-1,.25),(18,22,1,.75),(-10,-17,-1,.5),(-14,-30,1,0))):
        fx,fy=passo(q,f,8);braco(q,(cx+ox,cy-12,s*9),(cx+fx0-fx-(at*6 if i==3 else 0),2.6+fy*1.2+(at*15 if i==3 else 0),s*13),5.4,'zmao' if s>0 else 'zabis2',9,5,math.pi+.2 if fx0<0 else math.pi+.4,(7 if ox<0 else 8,5),1)
    j=q.boca;hx,hy=cx-13,cy+1;op=6+j*9
    q.ell((hx+3,hy-14-j*4,5),25,12+j*2,15,'zabis2');q.ell((hx+2,hy+9,2),25,15,16,'zabis');q.ell((hx-3,hy-3-j*3,13),23,op,7,'boca');q.ell((hx-3,hy-3.4-j*3,16),18.6,op*.72,4,'oco')
    # a mandibula engoliu um barco: as costelas dele viraram dentes
    q.fio([(hx-26,hy-9-j*6,16),(hx-13,hy-17-j*7,20),(hx+4,hy-18-j*7,21),(hx+20,hy-10-j*6,16)],[2.4,3.3,3.3,2.4],'zbarco',.5);q.fio([(hx-24,hy-13-j*6,16),(hx-12,hy-21-j*7,19),(hx+4,hy-22-j*7,20),(hx+18,hy-14-j*6,16)],[1.8,2.5,2.5,1.8],'zbarco',.5)
    for i in range(9):t=-1+2*i/8;e=math.sqrt(max(.04,1-t*t*.88));x=hx-3+t*21;q.fio([(x,hy-7-j*6-e*8,20),(x+.6,hy-2-j*5-e*(3-j*2),22),(x-.4,hy+3-j*3-e*1.4,21)],[1.5,1.1,.1],'zbarco' if i%2 else 'osso',.2)
    for i in range(12):t=-1+2*(i+.5)/12;e=math.sqrt(max(.04,1-t*t*.9));x=hx-3+t*21;l=5+(i*37%5)*1.3;q.cap((x,hy-2-j*3+e*op,19),(x-.6,hy-2-j*3+e*op-l,20.6),1.2,.08,'dente',.1)
    q.tent((hx-2,hy-7-j*4,18),math.pi+q.osc(.1)*.3,12+at*14,2.6,'ztripa',.2,.7,8)
    for x,y,r in((-15,13,4.2),(6,17,5.4)):q.ell((hx+x,hy+y,11),r*1.4,r*1.2,5,'zabis');q.globo((hx+x-.6,hy+y,14),r,'#e8c86a',(-.3,-.35))
    # a isca: uma gaiola de enforcado, com alguem ainda aceso la dentro
    sw=q.osc(.15)*3;P=[(cx-6,cy+22,6),(cx-14,cy+40,8),(cx-27,cy+47+at*3,10),(cx-38,cy+41+at*4,12),(cx-41+sw*.4,cy+33+at*4,12)];q.fio(P,[2.6,1.9,1.4,1.1,.8],'zabis');gx,gy=cx-41+sw,cy+20+at*4
    for i in range(3):q.ell((cx-41+sw*(.5+i*.2),cy+32-i*1.8+at*4,12.4),1,1.3,.7,'zferro')
    q.fio([(gx-5,gy+5,12),(gx,gy+9,12),(gx+5,gy+5,12)],[.9,1,.9],'zferro',.1);caveirinha(q,gx,gy+1.4,12,3.5,.1,'#ffd86a');q.fio([(gx,gy-2,11),(gx+.4,gy-7,11)],[1.2,.9],'osso',.2);[q.fio([(gx-2.4,gy-3-i*1.6,12.6),(gx+2.6,gy-3-i*1.6,12.6)],[.4,.4],'osso',.1) for i in range(3)]
    for i in range(5):x=gx-5+i*2.5;q.fio([(x,gy+5,14.6),(x*1+ (x-gx)*.25,gy-2,16),(x,gy-9,14.6)],[.5,.5,.5],'zferro',.1)
    for y in(5,-2,-9):q.fio([(gx-5.6,gy+y,15),(gx+5.6,gy+y,15)],[.7,.7],'zferro',.1)
    q.luz((gx,gy),24,'#ffc04a',.75+.25*at);q.pop()
@bicho('shellwidow',104,104,'#ffb0c8')
def shellwidow(q):
    a=q.atk;at=max(0,a);b=q.res*1.1;q.push(-a*6,-q.morte*17,a*.05-q.dor*.06)
    # a concha: uma espiral deitada que ela arrasta como cauda de vestido
    for i in range(9,-1,-1):
        t=i/9;x=12+t*34;y=20+t*11+math.sin(t*3)*3;r=23*(1-t*.86);q.ell((x,y+b*.4*(1-t),-4-t*3),r*.95,r,r*.8,'zconcha',.35)
        n=max(3,int(9-i*.7))
        for k in range(n):an=.2+k*2.7/n;q.cap((x+math.cos(an)*r*.86,y+math.sin(an)*r*.9+b*.4,-2),(x+math.cos(an)*(r+4.4*(1-t*.6)),y+math.sin(an)*(r+5*(1-t*.6))+b*.4,-4),1.5*(1-t*.6),.1,'zconcha',.2)
    for i in range(6):x=19+i*4.6;y=39+math.sin(i*1.4)*3-i*.5;q.fio([(x,y,4),(x,y+7-(i%3),4)],[1.4,1.2],'osso',.2);q.ell((x,y+9-(i%3),4.4),.9,1.8+q.osc(i*.2,2)*.3,.8,'zouro');q.luz((x,y+9),7,'#ffcf7a',.6)
    q.ell((2,20+b*.5,3),19,17,11,'znacar');q.ell((-1,20+b*.5,8),15,13.6,6,'oco')
    # pincas que saem de dentro, nos lugares errados
    for i,(tx,ty,s) in enumerate(((-34,8,1),(-28,3,-1),(-10,2,1),(12,2,1),(27,3,1))):fx,fy=passo(q,i*.21,5);p=(tx-fx-(at*9 if i==0 else 0),ty+fy+(at*22 if i==0 else 0),12+s*2);h=(-1+i*2-3,17+b*.5,9);q.fio([h,((h[0]+p[0])/2-1,max(h[1],p[1])+9,12),p],[2.8,2.3,1.2],'zcasca');[q.fio([p,(p[0]+math.cos(math.pi+.3+g)*5,p[1]+math.sin(math.pi+.3+g)*5+1,p[2]),(p[0]+math.cos(math.pi+.3+g*.4)*9,p[1]+math.sin(math.pi+.3+g*.4)*9+1,p[2])],[1.8,1.5,.12],'zcasca') for g in(.6,-.5)]
    # o corpo: comprido, palido, sem rosto
    for i in range(15):t=(i-7)/7;q.tent((-3+t*5,33+b*.7,13-abs(t)*3),-1.57+t*.75+q.osc(i*.09)*.14,25+(i*5%4)*2.4,2.5,'zlilas',i*.15,.55,9,-t*.7,vent='zpal' if i%4==0 else None)
    sx=-3-at*4;q.fio([(-3,31+b*.7,10),(-3,36+b*.8,11),(sx-1,47+b,11),(sx,58+b,10)],[4.2,4,7,4],'zpele');[q.fio([(sx-1-5.6+abs(i-2)*.2,41+i*2.8+b,15.6),(sx-1,42+i*2.8+b,17.8),(sx+4.6,41+i*2.8+b,15.6)],[.35,.75,.35],'zpele',.4) for i in range(5)]
    for s in(-1,1):
        up=at*16;q.fio([(sx+s*6,55+b,10),(sx+s*(15+q.osc(.2)),47+b+up*.4,13),(sx+s*(12 if s<0 else 15)-(at*16 if s<0 else 0),33+b+up*(1.5 if s<0 else .4)+q.osc(.3*s)*1.4,17)],[3,2.1,1.4],'zpele');m=(sx+s*(12 if s<0 else 15)-(at*16 if s<0 else 0),33+b+up*(1.5 if s<0 else .4)+q.osc(.3*s)*1.4,17.6);q.garra(m,-1.57+(-.6 if s<0 else .3)*(1+at),10,5,'garra',1,.24)
    hx,hy=sx-1-at*3,68+b;
    for i in range(19):an=-.5+i/18*(math.pi+1);q.tent((hx+math.cos(an)*6.4,hy+math.sin(an)*7,6-(i%3)),an+(.5 if math.cos(an)<0 else -.5)*1.1+q.osc(i*.07)*.12,25+(i*7%6)*2.6-abs(i-9)*.7,2,'zlilas',i*.13,.85,10,(1.5 if math.cos(an)<0 else -1.5),vent='zpal' if i%3==0 else None)
    q.ell((hx,hy,10),7.4,9.4,8,'zpele');q.ell((hx-.6,hy-1.4,16.4),4.8,6.8+q.boca*2,2.4,'oco');q.ell((hx-.8,hy-1.6,17.6),1,5+q.boca*2,1.2,'boca')
    # no buraco do rosto, um colar de olhos
    for i in range(7):an=i*TAU/7+q.p*(TAU/7 if q.anim in('idle','walk') else 0);q.olho((hx-.6+math.cos(an)*3.7,hy-1.4+math.sin(an)*(5.4+q.boca*1.6),18.4),1,'#ff8ab0')
    q.luz((hx,hy),18,'#ff6a9a',.35+.3*at);q.pop()
@bicho('hoarfin',132,96,'#bfeaff')
def hoarfin(q):
    a=q.atk;at=max(0,a);b=q.res*1.2;q.push(-a*8,-q.morte*17,a*.04-q.dor*.05)
    def curva(t):
        x=-24+t*82;y=6+30*abs(math.sin(t*math.pi*2.05+.5+q.osc(0)*.03))*(1-t*.45);return x,y+b*(1-t)
    N=40;P=[(*curva(i/N),-i*.12) for i in range(N+1)]
    for i in range(0,N,2):
        t=i/N;x,y,z=P[i];nx,ny,_=P[i+1];an=math.atan2(ny-y,nx-x)+1.57;l=(14-t*7)*(.8+.3*((i//2)%2));q.fio([(x,y,z-1),(x+math.cos(an)*l*.6,y+math.sin(an)*l*.6,z-2),(x+math.cos(an)*l+3,y+math.sin(an)*l,z-2)],[1.8*(1-t*.5),1.1,.1],'zgelo',.2)
    q.fio(P,[11.4*(1-(i/N)**1.5*.84) for i in range(N+1)],'zneve',1.8);[q.ell((P[i][0]-1,P[i][1]-3,P[i][2]+7*(1-i/N*.7)),4.4*(1-i/N*.6),4*(1-i/N*.6),3,'zpal') for i in range(0,N-4,2)]
    leque(q,P[-1][:2],-.9,1.5,20,8,-8,'zgelo2','zgelo',.18,1,4)
    # pescoco e mascara
    hx,hy=-33-at*9,62+b+at*-6;q.fio([(P[0][0],P[0][1]+2,1),(-31,32+b,3),(-23,48+b,4),(hx+6,hy,5)],[11.4,10.6,9.4,8.4],'zneve',1.8);[q.ell((-33+i*1.8+(3 if i>2 else 0),26+i*6.4+b,10.6),4.6,3.6,3,'zpal') for i in range(5)]
    for i in range(9):y=30+i*4+b;x=-22+math.sin(i*.7)*3+i*.7;q.fio([(x+7,y,0),(x+15,y+5,-1.6),(x+22-(i%2)*4,y+12,-2)],[1.9,1.2,.1],'zgelo',.2)
    for s,an0,an1 in((1,.1,1.9),(-1,-.2,1.2)):leque(q,(hx+7,hy+2),an0,an1,24 if s>0 else 17,8,-1*s-1,'zgelo2','zgelo',.16,1,s+6)
    j=q.boca;q.ell((hx+1,hy-7-j*5,5),10.5,6+j*2,8,'zneve');q.ell((hx-1,hy-3.6-j*3,10),9.6,1.6+j*6,4,'boca')
    for i in range(13):t=-1+2*(i+.5)/13;e=math.sqrt(max(.05,1-t*t*.9));x=hx-1+t*9;q.cap((x,hy-3-j*3+e*(1.4+j*5.6),13.4),(x-.3,hy-6.4-j*3+e*(1+j*4.6),14.4),.75,.06,'zgelo',.1);q.cap((x,hy-4.2-j*3-e*(1.4+j*5.6),13.4),(x-.3,hy-1.4-j*3-e*(1+j*4.6),14.4),.65,.06,'zgelo',.1)
    # o rosto que ele usa era de alguem
    q.ell((hx,hy+5,8),9,11,8,'zpele');q.ell((hx-1,hy+3,14.6),1.5,3,1.8,'zpele');[q.ell((hx-1+s*3.7,hy+6.4,14.6),2.2,2.7,1.5,'oco') for s in(-1,1)];[q.olho((hx-1+s*3.7,hy+6.2,15.4),1.15,'#d8fbff') for s in(-1,1)];q.fio([(hx-4.6,hy-1,14.6),(hx-1,hy-1.8,15.6),(hx+2.8,hy-1,14.6)],[.35,.6,.35],'oco',.1);[q.fio([(hx-1+s*3.7,hy+4,15.6),(hx-1+s*4,hy+.4,15.4)],[.4,.2],'oco',.1) for s in(-1,1)]
    for i in range(9):an=.35+i*.3;q.cap((hx+math.cos(an)*8,hy+6+math.sin(an)*9.4,6),(hx+math.cos(an)*(17+(i%2)*5),hy+6+math.sin(an)*(18+(i%2)*6),4),1.6,.1,'zgelo',.1)
    for i in range(8):q.tent((hx-7+i*2,hy-10-j*7,10),-1.7+i*.05+q.osc(i*.13)*.2,15+(i*5%4)*2,1.2,'zbarb',i*.2,.5,8)
    q.luz((hx-1,hy+6),18,'#bff4ff',.16+.3*at);q.pop()
# ================= quem caca pela mente
def dobras(q,c,rx,ry,z,mt,n=26,k=1):
    """cerebro: cordoes em curva fechada, apertados uns nos outros"""
    q.ell((c[0],c[1],z-2),rx,ry,rx*.7,mt)
    for i in range(n):
        an=i*2.399;r=math.sqrt((i+.5)/n)*.86;x=c[0]+math.cos(an)*rx*r;y=c[1]+math.sin(an)*ry*r;h=math.sqrt(max(0,1-r*r))*rx*.62;d=an+1.3+math.sin(i)*.8;l=2.6*k;q.fio([(x-math.cos(d)*l,y-math.sin(d)*l,z+h-1),(x+math.sin(d)*l*.4,y-math.cos(d)*l*.4,z+h+.4),(x+math.cos(d)*l,y+math.sin(d)*l,z+h-1)],[1.5*k,1.75*k,1.5*k],mt,.35)
@bicho('velador',54,74,'#e07aff')
def velador(q):
    a=q.atk;at=max(0,a);b=q.res*1.5;fl=(6+q.res*1.6)*(1-q.morte);q.push(-a*6,fl-q.morte*10,a*.08-q.dor*.1)
    for i in range(11):x=-9+i*1.8;q.tent((x,17+b,1-(i%3)),-1.57+x*.014+q.osc(i*.08)*.14,20+(i*7%5)*1.8,1.5,'zcereb' if i%4==0 else 'zroxo',i*.14,.5,9)
    q.fio([(0,16+b,0),(0,28+b,0),(-1,40+b,0),(-2,47+b,0)],[11,9.4,8.4,4.4],'zmanto');[q.fio([(-9+i*2.3,17+b,5),(-7+i*1.8,30+b,7.6),(-4.6+i*1.2,44+b,6)],[.8,.7,.4],'zmanto',.3) for i in range(8)]
    # no peito, uma palpebra costurada: ele ve com outra coisa
    q.ell((-1.6,31+b,8),5.6,3.6,3,'zpalp');q.fio([(-7,31+b,10.6),(-1.6,29.4+b,12),(3.8,31+b,10.6)],[.4,.6,.4],'oco',.1);[q.fio([(-6+i*2.2,32.4+b,11.4),(-5.6+i*2.2,28.6+b,11.8)],[.3,.3],'osso',.1) for i in range(5)]
    for s in(-1,1):o=(s*7,42+b,2);m=(-15-at*12 if s<0 else 13,27+b+at*(26 if s<0 else 18)+q.osc(.3*s)*1.6,7);braco(q,o,m,2.3,'zpele',8,4,(math.pi*.7 if at>.2 else -1.9) if s<0 else(.7 if at>.2 else -1.3),(s*5,-2))
    hx,hy=-3,53+b;ab=1+.08*q.osc(.2)+at*.35
    # a cabeca abriu em petalas de osso, e o que pensa ficou de fora
    for i in range(7):an=-.35+i/6*(math.pi+.7);c,s=math.cos(an),math.sin(an);q.fio([(hx+c*3,hy+s*2,-2),(hx+c*10*ab,hy+3+s*8,-3),(hx+c*15*ab,hy+5+s*16,-1)],[3.4,3.6,.3],'zpele',.8);q.fio([(hx+c*4,hy+s*3,0),(hx+c*9*ab,hy+3+s*8,-.6),(hx+c*13*ab,hy+5+s*13,1)],[1.6,1.8,.2],'zpalp',.4)
    dobras(q,(hx,hy+7),8.4,7.6,4,'zcereb',26,.95);q.luz((hx,hy+7),25,'#e05aff',.28+.35*at);q.ell((hx-1,hy-3,5),4.6,4.4,4,'zpele');q.ell((hx-2,hy-4.6,8.6),1.8,1+q.boca*2,1,'oco')
    for i in range(5):an=.5+i*.55;q.tent((hx+math.cos(an)*8,hy+8+math.sin(an)*7,3),an+q.osc(i*.2)*.3,11,.7,'zcereb',i*.27,1,8)
    q.pop()
# ================= THE SLEEPLESS
def olhao(q,c,r,iris,z,ang=(0,0)):q.globo((c[0],c[1],z),r,iris,ang)
@bicho('insone',84,96,'#c07aff')
def insone(q):
    """ainda usa a roupa de Osric. O homem ficou pendurado na frente, como um casaco"""
    a=q.atk;at=max(0,a);b=q.res*1.1;q.push(-a*8,-q.morte*17,a*.08-q.dor*.09)
    for i in range(9):q.tent((-6+i*2,30+b,-3),(math.pi+.5 if i<4 else -.4)+q.osc(i*.1)*.2+(.3 if i%2 else -.2),32+(i*5%4)*3+at*7,2.5,'zroxo',i*.17,.8,10,vent='zpalp')
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,6);q.fio([(s*4,28+b,s*3),(s*6-fx*.4,15,s*5),(s*5-fx,2+fy,s*5)],[5,3.2,2],'zmanto');q.garra((s*5-fx-1,1.8+fy,s*5+1),math.pi+.1,5,4)
    q.fio([(0,27+b,0),(1,40+b,-1),(-1,54+b,-1)],[9.4,10,8.6],'zmanto');[q.fio([(-9+i*2.6,24+b,5),(-7+i*2,40+b,8),(-5+i*1.5,54+b,6)],[1,.9,.5],'zmanto',.3) for i in range(8)]
    # a frente rasgou de cima a baixo
    q.ell((-2,40+b,8),5+at*2,13,3,'oco');[q.fio([(-2+s*(5+at*2),30+i*3.4+b,10),(-2+s*(1.6-at),30.6+i*3.4+b,13)],[.9,.12],'dente',.1) for i in range(7) for s in(-1,1)];olhao(q,(-2.4,40+b),4.2,'#ff4ad0',11,(-.3,0))
    # o rosto velho, vazio, dobrado para o lado
    q.ell((-12-at*3,50+b+q.osc(.2)*.6,9),4.8,6.6,2.6,'zpal',.45);[q.ell((-13.4-at*3+d*2.1,51.4+b,11.4),1.1,1.3,.8,'oco') for d in(-1,1)];q.ell((-13-at*3,46.6+b,11.2),1.6,1.9,.8,'oco');[q.tent((-14+i*1.1-at*3,44+b,10),-1.6+q.osc(i*.1)*.12,11+i%3*2,.6,'zbarb',i*.2,.4,6) for i in range(6)]
    for i,(s,oy,mx,my) in enumerate(((-1,54,-27,38),(1,54,23,34),(-1,48,-20,16),(1,48,22,14))):o=(s*7,oy+b,3);m=(mx-at*(10 if s<0 else -3),my+b+at*(20 if i<2 else 4)+q.osc(i*.25)*1.6,9);braco(q,o,m,3.2,'zroxo' if i>1 else 'zpele',10,5,(math.pi+.6-at*1.1) if s<0 else(-.5+at*.8),(s*4,(5 if i<2 else 2)))
    # a cabeca verdadeira ja nasce acordada
    hx,hy=0-at*3,72+b;q.fio([(-1,54+b,0),(hx,hy-6,1)],[7,8],'zroxo');dobras(q,(hx+1,hy+5),14,11,1,'zcereb',34,1.35);q.ell((hx-1,hy-3,6),12,8.6,8,'zroxo');olhao(q,(hx-2,hy-1),6.8,'#ffd23a',12.5,(-.25,-.05))
    for s in(-1,1):q.fio([(hx-9.4,hy-1+s*2,15),(hx-2,hy-1+s*7.6,18),(hx+5.4,hy-1+s*2,15)],[.8,1.7,.8],'zpalp',.4)
    for i,(x,y,r) in enumerate(((-13,6,2.2),(9.6,3,2.6),(13.4,8.6,1.8),(-9,12,1.7),(4,13,1.9))):olhao(q,(hx+x,hy+y),r,'#ff4ad0',11,(-.3,0))
    q.luz((hx,hy+3),30,'#c84aff',.2+.3*at);q.pop()
@bicho('insone2',146,136,'#ff5ad8')
def insone2(q):
    """um olho do tamanho de uma casa, com as palpebras seguras por maos para nunca fechar"""
    a=q.atk;at=max(0,a);b=q.res*1.6;q.push(-a*7,(3+q.res)*(1-q.morte)-q.morte*22,a*.03-q.dor*.05);cx,cy=0,76+b
    for i in range(17):t=(i-8)/8;q.tent((t*23,cy-20,-6+(i%4)*2),-1.57+t*.9+q.osc(i*.07)*.12+at*(.3*t),50+(i*7%5)*3-abs(t)*10,4.4,'zroxo',i*.13,.62,12,(-t*1.1),vent='zpalp' if i%2 else None)
    for i in range(7):t=(i-3)/3;q.tent((t*13,cy-22,8),-1.57+t*.35+q.osc(i*.15)*.16,28+(i%3)*5,3,'ztripa',i*.21,.6,10)
    dobras(q,(cx+2,cy+19),34,23,-6,'zcereb',64,2.5);q.ell((cx,cy,-2),33,27,20,'zroxo')
    # coroa: quem ja caiu aqui
    for i in range(9):an=.12+i/8*(math.pi-.24);x,y=cx+math.cos(an)*35,cy+14+math.sin(an)*29;q.fio([(cx+math.cos(an)*28,cy+12+math.sin(an)*22,-2),(x,y,1),(x+math.cos(an)*5,y+math.sin(an)*7,2)],[3,2.4,1.4],'zpele');caveirinha(q,x+math.cos(an)*7,y+math.sin(an)*9,4,3.7,q.osc(i*.17)*.2,'#ff7ae0')
    R=21+at*2.4+q.res*.5;q.ell((cx-1,cy-2,11),R*1.22,R*1.02,8,'zpalp');q.ell((cx-1,cy-2,14.6),R*1.05,R*.88,6,'esclera')
    for i in range(26):an=i*TAU/26+math.sin(i*3)*.1;q.fio([(cx-1+math.cos(an)*R*1.0,cy-2+math.sin(an)*R*.82,19),(cx-1+math.cos(an+.12)*R*.78,cy-2+math.sin(an+.12)*R*.64,20.6),(cx-1+math.cos(an-.05)*R*.6,cy-2+math.sin(an-.05)*R*.5,21)],[.6,.42,.12],'gengr',.1)
    ix,iy=cx-4+q.osc(.1)*1.6-at*2,cy-2+q.osc(.35)*.8;q.ell((ix,iy,19.4),R*.52,R*.52,3.4,'_zir');q.ell((ix,iy,21),R*.43,R*.43,3,'_zir2');[q.fio([(ix+math.cos(k*TAU/22)*R*.48,iy+math.sin(k*TAU/22)*R*.48,22.6),(ix+math.cos(k*TAU/22)*R*.25,iy+math.sin(k*TAU/22)*R*.25,24)],[.5,.18],'_zir',.1) for k in range(22)];q.ell((ix,iy,23),R*(.12+.1*at),R*.36,2.4,'oco');q.ell((ix-R*.16,iy+R*.2,25),1.6,2.2,1,'_brc')
    # dez maos seguram as palpebras abertas
    for i in range(12):
        s=1 if i<6 else -1;t=((i%6)-2.5)/2.5;x=cx-1+t*R*1.02;y=cy-2+s*math.sqrt(max(.1,1-t*t*.72))*R*(.98+at*.06);o=(cx+t*37,cy-2+s*(R*1.55+4),12);q.fio([o,((o[0]+x)/2+t*3,(o[1]+y)/2+s*3,17),(x,y+s*2,21)],[2.8,2.1,1.5],'zmao',.6)
        for k in range(4):an=-s*1.57+(k-1.5)*.26;q.fio([(x+(k-1.5)*1.1,y+s*1.2,22),(x+(k-1.5)*1.3+math.cos(an)*2.6,y+math.sin(an)*3,23.6),(x+(k-1.5)*1.4+math.cos(an)*3.4,y+math.sin(an)*5.4,22.4)],[.95,.85,.45],'zmao',.2)
    for i,(x,y,r) in enumerate(((-36,24,3.4),(-28,36,2.6),(33,27,3.8),(27,39,2.6),(-12,41,2.8),(12,42,3.2),(38,14,2.6),(-39,12,2.4))):olhao(q,(cx+x,cy+y),r,'#ffd23a',9,(-.3,-.2))
    for s in(-1,1):o=(s*28,cy-10,6);m=(s*52-at*(14 if s<0 else 6),cy-28+at*(40 if s<0 else 24)+q.osc(.3*s)*2,14);braco(q,o,m,6,'zroxo',17,5,(math.pi+.5-at*1.2) if s<0 else(-.4+at*.9),(s*5,9),1)
    q.luz((ix,iy),46,'#ff4ad0',.14+.35*at);q.luz((cx,cy+24),44,'#b04aff',.22);q.pop()
mat('_zir','#8a1060','#e83ab0','#ffb0ea','liso',0,.6,.8);mat('_zir2','#c86a10','#ffc83a','#fff4b0','liso',0,.6,1)
# ================= as presas pequenas: uma figura so de cada
MINI={}
def mini(k,rim):
    def d(f): MINI[k]=dict(f=f,w=40,h=26,rim=rim);return f
    return d
def peixinho(q,mt,ba,fi,ra,L=11,A=6,olho='#ffd23a',dt=6,cauda=8,cor=0,furo=.2):
    leque(q,(L*.8,13),-1,1,cauda,6,-2,fi,ra,furo,.5,3);leque(q,(0,13+A*.8),2.3,.7,7,6,-1,fi,ra,furo,.5,5);corpo(q,[(-L*.8,13,0),(0,13.4,0),(L*.8,13,0)],[A*.8,A,A*.36],mt);q.ell((-1,10.6,2.4),L*.7,A*.5,A*.5,ba);leque(q,(-2,10),-2.4,-1.1,6,5,3,fi,ra,furo,.45,2);q.ell((-L*.8-A*.5,12,3),2.4,2,2,'boca');[q.cap((-L*.8-A*.5-1.6+i*.8,13.2,5),(-L*.8-A*.5-1.6+i*.8,11.4,5.2),.35,.05,'dente',.1) for i in range(dt)];q.globo((-L*.62,15,A*.8),2.1,olho,(-.3,0))
@mini('m0','#a8c47a')
def m0(q):peixinho(q,'zcarpa','zpal','zveu','osso')
@mini('m1','#c8a868')
def m1(q):peixinho(q,'zlenho','zmusgo','zmusgo','zlenho',13,4.4);[q.tent((-4+i*4,17,0),1.3,6,.6,'zlenho',i*.3,.3,4) for i in range(4)]
@mini('m2','#8ad0a0')
def m2(q):peixinho(q,'zbagre','zpal','zveu','zbagre',11,5.4,'#d8ff8a');[q.tent((-11,12,5),2.6+i*.5,10,.5,'zbagre',i*.3,.9,7) for i in range(4)]
@mini('m3','#ff8a6a')
def m3(q):
    q.fio([(-6,13,0),(12,13,0)],[1.2,.6],'osso');[q.fio([(-3+i*2,13+s,0),(-2+i*2,13+s*(6-i*.6),1)],[.6,.08],'osso',.1) for i in range(7) for s in(-1,1)];leque(q,(12,13),-1,1,7,6,-1,'zveu','osso',.4,.5);q.cranio((-9,13,2),3.8,0,'cao','osso',.4,'#ff5a2a',1);q.luz((-2,13),6,'#ff3a2a',.4)
@mini('m4','#a8ecff')
def m4(q):peixinho(q,'zgelo2','zgelo','zgelo2','zgelo',11,5.4,'#e8ffff',6,10,furo=.1);q.ell((-2,13,6),1.6,1.4,1.2,'ztripa');q.luz((-2,13),6,'#ff4a5a',.6)
@mini('m5','#ff6a5a')
def m5(q):q.fio([(12,8,0),(5,7,0),(-2,10,2),(2,15,1),(8,18,0),(2,21,1),(-6,18,2)],[.8,2.4,2.8,2.8,2.7,2.7,2.9],'ztripa');q.cranio((-8,16,4),4,0,'larva','ztripa',.5,carne='ztripa2')
@mini('m6','#8affea')
def m6(q):[q.tent((-6+i*2,12,0),-1.57+(i-3)*.1,9+i%3*2,.7,'zmed',i*.2,.6,7) for i in range(7)];q.ell((0,15,0),8,6.6,6,'zmed');q.ell((0,12.6,1),7.6,2.2,5,'zlilas');q.globo((-2,15.6,5),2.4,'#3ae8c8');q.luz((0,15),13,'#3ad8e8',.5)
@mini('m7','#ffb0f0')
def m7(q):
    for s in(-1,1):
        for i in range(3):q.fio([(s*4,10,0),(s*(8+i*2),13-i,1),(s*(10+i*2.4),4+i*1.6,1)],[1,.8,.1],'zcasca')
    q.ell((0,11,1),7.4,4.4,5,'zcasca');[q.cap(((i-2)*2.4,13,0),((i-2)*3.6,20-abs(i-2)*2,-1),1.5,.1,'zquartz',.1) for i in range(5)];[q.olho((s*2.4-1,14,5),1,'#ffd0ff') for s in(-1,1)]
@mini('m9','#ffe9a0')
def m9(q):
    for s in(-1,1):q.pol([(s*2,15),(s*13,18),(s*16,13),(s*7,9)],0,'zanjo',.4);q.globo((s*8,14,1.6),1.6,'#d8a020')
    q.ell((0,13,2),4.6,5.4,4,'zanjo');q.globo((0,14,5),2.4,'#e8b030');q.tent((0,9,0),-1.5,8,1,'zanjo',.1,.8,7);[q.cap((math.cos(i*TAU/10)*5,21+math.sin(i*TAU/10)*1.4,1),(math.cos((i+1)*TAU/10)*5,21+math.sin((i+1)*TAU/10)*1.4,1),.5,.5,'zouro',.1) for i in range(10)]
