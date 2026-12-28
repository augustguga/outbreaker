"""rostos de frente para os sustos: python3 caras.py pasta"""
import sys,os,math,json;import motor;from bichos7 import *;import numpy as np;from PIL import Image
mat('pele_m','#1c1620','#8d8490','#efe6e2','carne',.75,.3);mat('pele_v','#1a0a10','#7a3a40','#e0a090','carne',.9,.5);mat('goela','#050103','#3a060c','#8a1620','carne',.5,.7);mat('cabelo','#020104','#0e0a14','#352c44','pelo',.9,.3);mat('dentao','#3a2a18','#c8b48a','#fff6da','osso',.5,.6);mat('labio','#160408','#5e1a22','#c05a54','carne',.8,.7)
def rug(q,P,r=.32,mt='oco'):q.fio(P,[r*.4]+[r]*(len(P)-2)+[r*.25] if len(P)>2 else [r,r*.4],mt,.1)
def boca(q,x,y,rx,ry,z,n,l,mt='labio',tr=0,sd=0):
    q.ell((x,y,z),rx*1.16,ry*1.1+.8,3,mt);q.ell((x,y,z+1.4),rx,ry,2.6,'goela');q.ell((x,y-ry*.15,z+2.6),rx*.66,ry*.68,1.6,'oco')
    for i in range(n):
        t=-1+2*(i+.5)/n;e=math.sqrt(max(.02,1-t*t*.92));k=l*(.75+.5*((i*37+sd)%7)/7)*(1.45 if abs(abs(t)-.42)<.13 else 1)
        for s in(1,-1):
            a=(x+t*rx*.95,y+s*e*ry*.98,z+3.4);b=(x+t*rx*.86+tr*.2,y+s*(e*ry*.98-k),z+4.4);q.cap(a,b,l*.24,.1,'dentao',.1)
def olhoF(q,x,y,z,r,cor,f=1,pup=.24):
    q.ell((x,y,z),r*1.5,r*1.75,3,'oco');q.ell((x,y,z+1),r*1.25,r*1.45,2.6,'oco')
    if cor:m='_f'+cor;mat(m,cor,cor,'#ffffff','liso',0,.9,1.1) if m not in MAT else 0;q.ell((x,y,z+3),r*pup*1.6,r*pup*1.6,1,m);q.luz((x,y),r*3.4,cor,.55*f)
def base(q,a,pl,alto=1,larg=1):
    j=-a*9;q.ell((0,40,0),17*larg,17*alto,14,pl);q.ell((0,31,3),14*larg,12,12,pl)
    for s in(-1,1):q.fio([(s*13.6*larg,33,2),(s*13*larg,24+j*.3,3),(s*9.6*larg,14+j*.8,4),(s*3,9+j,5)],[4.6,4,3.6,3.4],pl);q.ell((s*9.6*larg,31,9),4.6,3,4,pl)
    q.ell((0,10.5+j,5),7*larg,4.4,5,pl)
    for s in(-1,1):q.fio([(s*13*larg,45,8),(s*7,45.4,13.4),(s*2.2,42.6,14.6)],[1.6,2.4,1.5],pl)
    return j
def carpideira(q,a):
    for i in range(26):x=-17+i*1.36;q.tent((x,54-abs(x)*.32,-6+(i%3)),-1.57+x*.012,44+(i*7%9),2.2,'cabelo',i*.3,.35,8)
    j=base(q,a,'pele_m',1,.86);q.fio([(0,40,14),(0,33,16.4)],[1.4,1.9],'pele_m')
    for s in(-1,1):
        olhoF(q,s*6.6,38.6,11.4,3.5,'#ffffff',.3,.2);q.ell((s*1.1,31.8,17),.7,1.1,1,'oco')
        for k in range(3):q.fio([(s*(5.4+k*1.3),34.6,15),(s*(5.8+k*1.6),27-k*2,15.4),(s*(6.4+k*1.4),16+j*.4-k*3,12)],[.75-k*.16,.5,.18],'oco',.1)
        for k in range(4):rug(q,[(s*(9.6+k),43-k*1.6,12.6),(s*(12+k*.7),41-k*2.6,11),(s*13.4,37-k*3,9)],.26)
        for k in range(4):q.tent((s*(2+k*3.6),57-k*1.2,9),-1.57+s*(.12+k*.08),26+k*6,1.05,'cabelo',k*.21+s*.1,.5,9)
    boca(q,0,17+j*.55,7.4+a*.6,3+a*12,8.6,11,2.5,'labio')
    for s in(-1,1):rug(q,[(s*8.6,25,12.4),(s*10,18+j*.4,11.4),(s*8.4,9+j*.8,10)],.34)
def murmurador(q,a): # onde ficam os olhos ha bocas; a boca falta quase toda
    j=base(q,a*.8,'pele_m',1.06,.92)
    for s in(-1,1):boca(q,s*7,38.4,4.6,2.2+a*3.4,10.6,8,1.7,'labio',0,s+3);q.ell((s*1.3,30.4,15),.8,1.5,1,'oco')
    for k in range(5):rug(q,[(-9+k*.6,50-k*1.5,12.6),(0,51.4-k*1.7,14.6),(9-k*.6,50-k*1.5,12.6)],.26)
    boca(q,0,16+j*.55,8.6,2.4+a*11.5,8.6,13,2.7,'labio',0,5)
    for i in range(6):x=-6+i*2.4;q.fio([(x,20.4+j*.1+a*3,14),(x+.4,14+j*.7,15.6),(x-.2,8+j*1.1-a*2,12.6)],[.22,.18,.22],'pele_v',.1)
    for i in range(10):q.tent((-13+i*2.9,53+(i%2)*2,3),1.57+(i-4.5)*.12,6+(i*5%4),.5,'cabelo',i*.2,.8,6)
def cervo(q,a): # wendigo de frente
    j=-a*10
    def gal(p,an,l,r,n,s):
        if n<0:return
        e=(p[0]+math.cos(an)*l,p[1]+math.sin(an)*l,p[2]-1);q.cap(p,e,r,r*.7,'osso',.3);gal(e,an+s*.5,l*.76,r*.68,n-1,s);gal(e,an-s*.42,l*.62,r*.58,n-1,s)
    for s in(-1,1):gal((s*7,48,0),1.57-s*.62,9,1.9,3,s);q.tent((s*11,44,0),1.57-s*1.35,9,2,'pele_w',.1,.3,6)
    for i in range(18):x=-14+i*1.6;q.tent((x,40,-7),-1.57+x*.02,34+i*5%8,2.4,'cabelo',i*.27,.3,7)
    q.ell((0,42,2),12,11.4,11,'osso');q.fio([(0,40,8),(0,29,13),(0,19,17)],[8.4,6.4,5],'osso')
    for s in(-1,1):q.fio([(s*8.4,42,10),(s*9.6,36,10),(s*6,28,11)],[2.4,2,1.2],'osso');olhoF(q,s*7,40.6,11.6,3.1,'#ff3a22',.7,.3);q.ell((s*1.9,18.4,20.4),1.1,2.2,1.4,'oco');rug(q,[(s*3,34,17),(s*2.4,28,18.6),(s*2.8,23,20)],.3)
    q.ell((0,13+j*.5,10),6.4,4+a*8.6,4,'goela');q.ell((0,12.6+j*.5,12),4.4,2.4+a*7,3,'oco');q.fio([(-6.6,18,8),(-5.6,8+j*.8,10),(0,4.4+j,12),(5.6,8+j*.8,10),(6.6,18,8)],[1.9,2.2,2.6,2.2,1.9],'osso')
    for i in range(9):x=-4.8+i*1.2;q.cap((x,15.4,19-abs(x)*.4),(x*.96,11.6-(1.8 if abs(i-4)in(2,3)else 0),19.6-abs(x)*.4),.62,.12,'dentao',.1);q.cap((x*.92,6.4+j*.95+abs(x)*.24,14.6),(x*.9,9.4+j*.95+abs(x)*.24+(1.3 if i%3==0 else 0),15.6),.56,.1,'dentao',.1)
    for k in range(3):q.tent((-2+k*2.2,10+j*.6,17),-1.57,8+k*3,.34,'sangue',k*.3,.3,5)
def cego(q,a):
    for s in(-1,1):t=1.57-s*1.05;c=(s*15,41,-2);m=(c[0]+math.cos(t)*8,c[1]+math.sin(t)*8,-2);q.ell(m,11,6,3,'cego',t);q.ell((m[0],m[1],0),8.4,3.8,2.4,'gelatina',t);q.ell((c[0]+math.cos(t)*4,c[1]+math.sin(t)*4,2),3.6,1.8,1.6,'oco',t)
    j=base(q,a,'cego',1,.94)
    for s in(-1,1):
        q.ell((s*6.8,39,11.4),4.4,3.4,3,'cego');q.fio([(s*3.2,38.4,14.6),(s*6.8,37.4,15.6),(s*10.6,39,13.6)],[.3,.42,.2],'sangue',.1)
        for i in range(5):x=s*(3.8+i*1.5);q.cap((x,40.4,15),(x+.3,35.8,15.2),.24,.18,'oco',.1)
        q.fio([(s*6.4,36,15.4),(s*6.8,29,15),(s*7.6,20+j*.4,12)],[.4,.3,.12],'sangue',.1);q.ell((s*1.4,31,16),1,1.8,1,'oco')
        for k in range(4):q.fio([(s*(4+k*2.6),54-k*1.6,9),(s*(5+k*2.4),49-k,11.6),(s*(4.4+k*2.6),45-k,12)],[.3,.4,.15],'gelatina',.1)
    boca(q,0,16.4+j*.56,9.6+a*1.4,2.6+a*12.4,8.4,15,3,'labio',0,2)
def caveira(q,a):
    j=-a*9;q.ell((0,41,0),16,15.4,13,'osso');q.ell((0,30,5),11.4,8,10,'osso');q.fio([(-12,30,3),(-10,13+j*.8,5),(0,7+j,9),(10,13+j*.8,5),(12,30,3)],[2.4,3,3.8,3,2.4],'osso');q.ell((0,17+j*.5,6),8.4,5+a*9,4,'goela');q.ell((0,16+j*.5,8),6.4,3+a*7.6,3,'oco')
    for s in(-1,1):olhoF(q,s*6.4,37.6,11.4,3.9,'#ffb040',.35,.22);q.ell((s*1.4,29.4,14.6),1.2,2.6,1.4,'oco');q.ell((s*10,31,9),3.6,2.2,3,'osso')
    for i in range(11):x=-7.5+i*1.5;z=15.6-abs(x)*.42;q.cap((x,24.6,z),(x*.98,20-(i%3==1)*1.6,z+.6),.86,.42,'dentao',.1);q.cap((x*.94,11.4+j*.92+abs(x)*.2,z-1),(x*.92,15.6+j*.92+abs(x)*.2,z),.8,.36,'dentao',.1)
    rug(q,[(3,56,9),(1.6,50,13),(4.4,46,13),(2.6,42,14)],.42);rug(q,[(1.6,50,13),(-3,47.6,14)],.3);rug(q,[(-9,53,9),(-7,48,12),(-9.4,44,11.6)],.34)
    for i in range(7):q.tent((-12+i*4,15+j*.8-abs(i-3)*-1.6,2),-1.57+(i-3)*.12,13+i*3%5,.9,'pele_v',i*.3,.5,6)
def dread(q,a): # caveira com tubos de orgao no lugar da mandibula
    j=-a*8
    for i in range(9):t=(i-4)/4;tubo(q,t*21,42-abs(t)*7,38-abs(t)*11,3.5-abs(t)*.6,-9,-t*.34,fogo=.12+.35*a)
    q.ell((0,42,0),15.4,15,13,'osso');q.ell((0,31,5),11.8,9,10,'osso');q.fio([(-12.4,33,5),(0,38,14),(12.4,33,5)],[2.4,1.4,2.4],'osso')
    for s in(-1,1):
        olhoF(q,s*6.6,37.6,11.2,4.2,'#7affe0',.55,.2);q.ell((s*1.5,29.6,14.4),1.3,3,1.5,'oco')
        q.fio([(s*12,31,6),(s*11.4,18+j*.6,7),(s*7,7+j,9)],[2.8,2.2,1.4],'pele_d')
        for k in range(3):q.fio([(s*(7+k*1.6),33,14-k),(s*(8+k*1.6),24-k*2,13-k),(s*(8.6+k),13-k*2,10)],[.4,.5,.15],'oco',.1)
    q.ell((0,15+j*.5,6),9,7+a*9,5,'goela');q.ell((0,14+j*.5,8.4),7,5+a*8,3,'oco')
    for i in range(7):
        t=(i-3)/3;x=t*7.4;tubo(q,x,22-abs(t)*1.4,-(13+(i%2)*4+a*9-abs(t)*5),1.35,15-abs(t)*3,t*.22,'latao',.1+.4*a)
    for i in range(13):x=-8.4+i*1.4;z=15.8-abs(x)*.4;q.cap((x,26,z),(x*.98,20.6-(i%3==1)*2,z+.8),.82,.2,'dentao',.1)
    rug(q,[(-4,56,8),(-2.4,50,13),(-5,45,13)],.46);rug(q,[(5,54,9),(6.6,49,12)],.4)
    for i in range(12):q.tent((-13+i*2.4,53-abs(i-5.5)*.8,4),1.57+(i-5.5)*.16,9+i*5%6,.6,'cabelo',i*.2,.7,6)
C=dict(dread=(dread,'#5affd8'),carpideira=(carpideira,'#b49aff'),murmurador=(murmurador,'#8a8aff'),cervo=(cervo,'#8ae0ff'),cego=(cego,'#ffd0a0'),caveira=(caveira,'#ff9a5a'))
def quadro(k,a):
    f,rim=C[k];q=Q(66,84,13,'idle',.1,60);f(q,a);return q.fecha(rim)
if __name__=='__main__':
    motor.S=14.5;out=sys.argv[1];os.makedirs(out,exist_ok=True);tot=0
    for k in sys.argv[2:] or C:
        F=[Image.fromarray(quadro(k,a)) for a in(.12,.62,1)];w,h=F[0].size;im=Image.new('RGBA',(w*3,h))
        for i,f in enumerate(F):im.paste(f,(i*w,0))
        im.save(f'{out}/{k}.webp',quality=82,method=6,alpha_quality=88);tot+=os.path.getsize(f'{out}/{k}.webp');print(k,w,h)
    print(tot/1024,'KB')
