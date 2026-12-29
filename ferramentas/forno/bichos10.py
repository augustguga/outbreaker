"""CARNIPTERA: mariposa de pele esticada, atraida pela luz. A segunda forma abre as costelas como um terceiro par de asas.
   Desenho proprio: sem chifre e sem cranio; o rosto e um maco de antenas de pluma, dois olhos de vidro e uma tromba de tripa"""
from bichos9 import *
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('asa_c','#1c060c','#6e2a2a','#d08a70','membrana',.5,.35);mat('asa_e','#12060c','#4a1822','#a8584a','membrana',.5,.3);mat('po','#241a20','#8a7a72','#efe2cc','pelo',1.1,.2)
mat('vidro','#080204','#1c0a0c','#7a2a1c','liso',0,1);mat('tripa','#3a0a14','#b8404a','#ffb0a0','carne',.7,1);mat('nervura','#1a060a','#6a1a20','#d8705a','carne',.6,.6);mat('lamp','#ff7a1a','#ffa040','#ffe8b0','liso',0,.6,1.2);mat('carnif','#1c0206','#6e1418','#d85a42','carne',1.5,.85)
def lerpP(a,b,t):return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def asa(q,s,raiz,pts,z,mt,f,olho=None,furo=.2,sd=0,veia=1):
    """pts: contorno a partir da raiz, em x para fora. f fecha a asa: 1 aberta, 0 de lado"""
    P=[(raiz[0]+s*x*f,raiz[1]+y) for x,y in pts];n=len(P);C=[]
    for i in range(n): # borda ondulada e rasgada
        a,b=P[i],P[(i+1)%n];k=7
        for j in range(k):
            t=j/k;x,y=lerpP(a,b,t);m=(math.sin(i*2.1+j*2.3+sd)*1.5+(1.9 if (i*5+j*3)%7==0 else 0)) if 0<i<n-1 else 0;cx,cy=raiz;d=math.hypot(x-cx,y-cy)+.1;C.append((x-(x-cx)/d*m,y-(y-cy)/d*m))
    q.pol(C,z,mt,.55,furo,sd)
    if veia:
        for i in range(1,n-1):
            e=P[i];m=lerpP(raiz,e,.52);m=(m[0],m[1]+2.4);q.fio([(raiz[0],raiz[1],z+1.2),(m[0],m[1],z+1.6),(e[0]*.97+raiz[0]*.03,e[1],z+.9)],[1.5,.9,.24],'nervura',.2)
            for w in(.38,.62):o=lerpP(raiz,e,w);v=lerpP(raiz,P[min(n-1,i+1)],w+.12);q.fio([(o[0],o[1]+1.4,z+1.2),(v[0],v[1],z+.8)],[.55,.14],'nervura',.1)
    if olho: # a mancha da asa e um olho de verdade
        ox,oy,r,ir=olho;c=(raiz[0]+s*ox*f,raiz[1]+oy);q.ell((c[0],c[1],z+1.4),r*1.75*max(f,.4),r*1.55,1.6,'gengr');q.ell((c[0],c[1],z+2),r*1.35*max(f,.4),r*1.2,1.6,'oco');q.globo((c[0],c[1],z+2.6),r*max(f,.55),ir,(-.35+.3*q.osc(.2),.1))
        for i in range(9):an=i*TAU/9+.3;q.cap((c[0]+math.cos(an)*r*1.6*f,c[1]+math.sin(an)*r*1.4,z+2),(c[0]+math.cos(an)*r*2.3*f,c[1]+math.sin(an)*r*2,z+1.6),.5,.08,'dente',.1)
def pluma(q,s,o,a0,l,n=15):
    x,y=o[0],o[1];an=a0;P=[(x,y,o[2])]
    for i in range(n):an+=s*(.05+.012*i)*(1+.35*q.osc(.1*s+i*.02))*-1;x+=math.cos(an)*l/n;y+=math.sin(an)*l/n;P.append((x,y,o[2]))
    for i in range(2,n+1):
        t=i/n;L=5.2*math.sin(t*3.0)+.8;d=math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0])
        for k in(-1,1):b=d+k*1.05;q.cap(P[i],(P[i][0]+math.cos(b)*L,P[i][1]+math.sin(b)*L,P[i][2]-.4),.42,.06,'po',.1)
    q.fio(P,[1.1,.3],'nervura',.2)
def braco(q,s,o,c,e,z,mt='carnif',r=2.6):q.fio([(o[0],o[1],z),(c[0],c[1],z+2),(e[0],e[1],z+3)],[r,r*.68,r*.5],mt);q.fio([(o[0],o[1],z+r*.7),(c[0],c[1],z+3.4)],[.5,.3],'tend',.1);q.ell((c[0],c[1],z+2.4),r*.75,r*.75,r*.7,'tend');q.garra((e[0],e[1],z+3.6),-1.57+s*.25,5.6,5,'garra',1,.27)
def corpo(q,f2):
    a=q.atk;at=max(0,a);b=q.res*1.6;bat=q.osc(0) if q.anim!='walk' else math.sin(TAU*q.p*2);f=(.86+.14*bat)*(1-.28*max(0,-a))+.1*at;q.push(-a*7,b-q.morte*22+(1.6 if q.anim=='walk' else 0),a*.05-q.dor*.12);dy=3.4*bat+6*at
    j=max(.42,q.boca)
    # asas: de baixo, de cima
    for s in(-1,1):
        R0=(s*5,46);R1=(s*5,56);w=1.0 if not f2 else 1.12
        asa(q,s,R0,[(0,0),(16*w,-3+dy*.3),(33*w,-14+dy*.4),(36*w,-28),(24*w,-38-dy*.2),(13*w,-33),(5,-16)],-9,'asa_e',f,(21*w,-20,3.4 if f2 else 2.6,'#e0a020'),.3,3+s)
        asa(q,s,R1,[(0,3),(17*w,22+dy),(36*w,33+dy*1.6),(58*w,34+dy*1.9),(56*w,16+dy*1.2),(45*w,1+dy*.6),(24*w,-9),(4,-10)],-6,'asa_c',f,(34*w,16+dy*1.1,5.4 if f2 else 4.4,'#d82a1a'),.27,9+s)
        for i in range(13):t=i/12;x=s*(10+t*43*w)*f;y=56-9+t*17+dy*t;q.tent((x,y,-4),-1.57+q.osc(i*.09)*.1,8+(i*5%11),.85,'tripa',i*.13,.25,5)# fiapos de carne
    # abdome: lanterna viva, gomos com luz por dentro
    G=[(0,40,8.6),(0,33,8.8),(.4,26,8.2),(.2,19.4,7),(-.6,13.4,5.4),(-1.8,8.4,3.6)]
    for i,(x,y,r) in enumerate(G):
        q.ell((x+q.osc(i*.08)*.7,y,0),r*1.04,4.6,r*.9,'gor' if not f2 else 'carnif');q.ell((x+q.osc(i*.08)*.7,y-2.6,2.4),r*.66,.95,r*.7,'lamp')
        for s in(-1,1):q.fio([(x+s*r*.7,y+1,2),(x+s*(r+2.6),y-1.6,1),(x+s*(r+4),y-5,0)],[1.1,.7,.06],'po',.2)
    q.luz((0,24),24+8*at,'#ffb040',.5+.25*q.res+.3*at)
    # torax: pelo claro sujo, costelas saindo
    q.ell((0,50,1),10.4,10.6,8.4,'carnif')
    for i in range(26):an=i/26*TAU;q.fio([(math.cos(an)*6.5,52+math.sin(an)*6,5),(math.cos(an)*11.6,52+math.sin(an)*10.4-1.5,3)],[2.4,.1],'po',.3)
    if f2: # as costelas se abrem
        for s in(-1,1):
            for i in range(6):y=57-i*4.4;l=17-abs(i-2)*1.8+at*5;q.fio([(s*2.4,y,8),(s*l*.62,y+4.6+at*2,12),(s*l,y-1+at*3,14.5),(s*l*.98,y-6,15)],[1.3,1.1,.8,.12],'osso',.2)
        q.ell((0,47,7),6,9.6,3,'oco');q.ell((0,47,8.6),4.4+q.res*.4,6.6+q.res*.5,3,'lamp');q.luz((0,47),22,'#ffdf90',.7)
        for i in range(5):an=i*TAU/5+q.p*.5;q.tent((math.cos(an)*3,47+math.sin(an)*5,11),an,8+i%3*2,.9,'tripa',i*.2,.7,6)
    else:
        for i in range(5):q.fio([(-6.4,55-i*3.4,8),(0,53.4-i*3.4,10),(6.4,55-i*3.4,8)],[.4,.75,.4],'osso',.2)
        q.fio([(0,58,10),(.5,48,11),(-.3,40,9.6)],[.4,1.2,.3],'gengr')
    # bracos de gente
    for s in(-1,1):
        w=q.osc(.25*s);braco(q,s,(s*9,56),(s*(17-at*6),47+w+at*8),(s*(13-at*10)-at*13,34+w*2+at*17),6);braco(q,s,(s*8,46),(s*(15),36-w),(s*(9),23-w*1.6),5,'carnif',2.1)
        if f2:braco(q,s,(s*7,60),(s*20,66+w*2),(s*(24-at*18),52+w*2-at*2),3,'carnif',2.3)
    # cabeca
    q.push(0,0,q.osc(.3)*.05-at*.05,1,1,(0,64))
    for i in range(22):an=-.5+i/21*(math.pi+1);q.fio([(math.cos(an)*6,68+math.sin(an)*5.6,4),(math.cos(an)*10.8,68+math.sin(an)*9.8,1.6)],[2.4,.1],'po',.3)
    q.ell((0,68,6),7.6,7.2,6.4,'carnif')
    for s in(-1,1):
        pluma(q,s,(s*3.6,74.4,3),1.57-s*.62,27);q.ell((s*5.4,69.4,9.4),4.5,5,3.6,'oco',s*.3);q.ell((s*5.6,69.6,10.6),3.8,4.3,3.4,'vidro',s*.3);[q.ell((s*(4.2+k*1.25),68+((k*7)%4)*1.3,13.4),.52-.05*k,.6-.05*k,.5,'rubi') for k in range(4)];q.ell((s*6.6,72,13.2),.7,.8,.5,'_brc')
        for k in range(5):q.cap((s*(3.6+k*.9),67.2-k*.1+k*1.2,13.2),(s*(4.4+k*.9),67.8+k*1.2,13.7),.22,.12,'nervura',.1)
        q.luz((s*5.6,69.6),10,'#ff3a1a',.45)
    # boca: duas fendas verticais, tromba que desenrola
    q.ell((0,61,11.6),1.6+j*4.6,6.2+j*1.6,2.4,'oco')
    for s in(-1,1):
        q.fio([(s*.6,67,12),(s*(2+j*5),62,12.8),(s*(.8+j*2.4),54.6-j*2,12)],[1,1.7,.5],'gengr')
        for i in range(5):q.cap((s*(1.4+j*4.6-abs(i-2)*.5),65.4-i*2.3,13.6),(s*(.1+j*1.2),64.2-i*2.3,15),.6,.05,'dente',.1)
    if at>.3 or f2:q.tent((0,61,14),-2.2+at*.5,16+at*22,1.7,'tripa',.1,1.0,12,-1.2+at*1.1,'gengr',4)
    else:espiral(q,(0,56.4),3.4,1.7,1.1,'tripa',15,1,20,1.57)
    q.pop();q.pop()
@bicho('carniptera',118,92,'#ff7a4a')
def carn(q):corpo(q,0)
@bicho('carniptera2',132,96,'#ffb04a')
def carn2(q):corpo(q,1)
