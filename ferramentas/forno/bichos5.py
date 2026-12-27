from bichos4 import *
import bichos1,bichos2,bichos3
BR=[m.braco for m in(bichos1,bichos2,bichos3) if hasattr(m,'braco')][0]
mat('pele_w','#1a1214','#6a5450','#b89c8c','carne',.8,.3);mat('pelew','#0a0810','#2a2028','#6e5a58','pelo',.95,.08);mat('gelatina','#3a0a12','#a83a44','#ff9a90','carne',.6,.7);mat('cego','#2a2630','#8a8290','#dcd4d8','carne',.5,.35);mat('madviol','#2a1006','#8a4a1e','#e0a050','madeira',.7,.5)
# WENDIGO: cervo humanoide, magro, em pe, galhada enorme, costelas a mostra, garras ate o joelho
@bicho('wendigo',66,60,'#8ae0ff')
def wendigo(q):
    a=q.atk;b=q.res*.6;q.push(-a*6,-q.morte*16,a*.2-q.dor*.12)
    for s,f in((-1,.5),(1,0)):
        fx,fy=passo(q,f,6);h=(3.4,25+b,s*2.2);jo=(-1.5-fx*.5+s*.8,17+fy*.5,s*3);ca=(4.4-fx+s*.6,8.4+fy,s*3);pe=(1.4-fx+s*.8,1.2+fy,s*3.4);q.fio([h,jo],[2.7,1.7],'pele_w');q.fio([jo,ca],[1.7,1],'pele_w');q.fio([ca,pe],[1,.8],'osso');q.cap(pe,(pe[0]-2,.5+fy,pe[2]+.5),1.2,.7,'garra');q.ell(jo,1.8,1.7,1.6,'osso')
        for i in range(4):q.cap((h[0]+.8-i*.8,h[1]-i*2,s*2.4+1),(h[0]+2.6-i*.8,h[1]-3.4-i*2,s*2.4),.9,.1,'pelew')
    # tronco curvado
    q.ell((3,26+b,0),3.6,3.2,3,'pele_w');q.fio([(3.4,27+b,0),(4.6,33+b,0),(2.6,40+b,0),(-1,44+b,0)],[2.4,2.2,4.4,4.6],'pele_w')
    q.ell((.6,38+b,2.4),4.4,5.6,2.8,'oco');q.ell((1.2,38+b,1.8),2.2,3,1.8,'sangue');q.luz((1,38.4+b),8,'#ff3a2a',.35+.2*max(0,q.osc(0,2)))
    for i in range(7):y=43.4-i*1.75+b;q.fio([(4.8-i*.1,y+.8,1.5),(1,y+.3,5.6),(-3.6+i*.5,y-1.3,3.8)],[.7,.6,.22],'osso',.2)
    for i in range(7):q.ell((5.6+math.sin(i*.6)*.8-(i>4)*(i-4)*1.6,28.5+i*2.5+b,-1.4),1.1,1,1,'osso')
    for i in range(11):t=i/10;q.cap((6-t*7,33+t*13+b,-1),(9.5-t*8,31+t*15+b+q.osc(.1*i)*.4,-2),1.3,.1,'pelew')
    # bracos longos
    for s in(-1,1):
        o=(-.6+s*1,43+b,s*4.4);m=(-10-9*max(0,a)+(s<0)*3,16+b+14*max(0,a)*(1 if s>0 else .6)+q.osc(.25*s)*1.2,s*5+1);e=((o[0]+m[0])/2+4.6,(o[1]+m[1])/2+1.4,s*5.6);q.fio([o,e],[2,1.25],'pele_w');q.fio([e,m],[1.25,.9],'pele_w');q.ell(m,1.7,1.5,1.4,'pele_w');q.garra((m[0],m[1],m[2]+.8),math.pi+.95-a*.7,8.6,4,'garra',1,.34)
        for i in range(4):q.cap((o[0]+i*.9,o[1]-i*1.6,o[2]),(o[0]+2.4+i,o[1]-4-i*1.7,o[2]-.4),1,.1,'pelew')
    # pescoco e cabeca de cranio de cervo
    q.fio([(-1,44+b,0),(-5.4,48+b,.6),(-8,51+b,1)],[3.8,2.3,2],'pelew')
    g=q.cranio((-9.6-max(0,a)*2,52+b+a*.6,1.8),3.9,-.3+a*.28,'cao','osso',None,'#d8f4ff',1,carne='pele_w')
    for i in range(3):q.tent(g(.9+i*.3,-.6,.3),-1.6,3+i,.22,'sangue',i*.3,.4,4)
    def gal(p,an,l,r,n,z):
        if n<0:return
        e=(p[0]+math.cos(an)*l,p[1]+math.sin(an)*l,p[2]+z);q.cap(p,e,r,r*.72,'osso',.3);gal(e,an-.4,l*.8,r*.7,n-1,z);gal(e,an+.55,l*.62,r*.6,n-1,z)
    gal(g(-.25,.55,.3),1.0,6.2,1.1,3,.3);gal(g(-.4,.5,-.3),1.95,6.2,1.05,3,-.3)
    for i,(u,v) in enumerate(((1.6,3.2),(-1.9,3))):q.tent(g(u-1.2 if u>0 else u+.5,v,.4),-1.57+q.osc(i*.4)*.1,6,.3,'musgo',i*.4,.5,5)
    q.pop()
# O CEGO: sem olhos, orelhas enormes, so escuta
@bicho('cego',46,50,'#ffd0a0')
def cego(q):
    a=q.atk;b=q.res*.45;q.push(-a*5,-q.morte*11,a*.16-q.dor*.12)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,3.6);q.perna((3,16+b,s*2.2),(3.4-fx+s,1.2+fy,s*3),2.4,'cego',-1,.42,1.2);q.garra((3-fx+s,1.4+fy,s*3.4),math.pi+.2,3,3)
    q.fio([(3.4,17+b,0),(3.6,24+b,0),(-.6,30+b,0)],[3.6,4.6,4.2],'cego')
    for i in range(5):q.fio([(5,28.6-i*2+b,2),(1.4,28-i*2+b,4.6),(-1.4,26.6-i*2+b,3.4)],[.35,.4,.15],'osso',.3)
    for i in range(6):q.ell((7.2-i*.5,20+i*2.1+b,-1),1,.9,1,'osso')
    for s in(-1,1):m=(-9-7*max(0,a),12+9*max(0,a)+q.osc(.3*s)*1.4,s*4.6+1);BR(q,(-.6,29+b),m,1.7,'cego',s*4.4,5.4,4,1)
    hx,hy=-5-max(0,a)*2.4,34+b;q.fio([(-.8,30+b,0),(hx+1.4,hy-1.2,.8)],[3,2.6],'cego');g=q.cranio((hx,hy,1.4),4.6,.06+a*.15,'humano','cego',None,'#000000',0,carne='cego')
    q.ell(g(.4,.12,.5),1.9,1,.7,'cego');q.fio([g(.05,.2,.66),g(.4,.06,.72),g(.72,.16,.6)],[.18,.24,.14],'sangue',.1)
    for i in range(4):q.cap(g(.12+i*.17,.3,.66),g(.14+i*.17,-.08,.7),.1,.08,'oco',.1)
    ab=q.osc(.1)*.14+max(0,a)*.3
    for s,z in((1,3),(-1,-2.6)): # orelhas em concha
        c=(hx+3-s*1.6,hy+3.6,z);t=1.2+s*.5+ab*s;m=(c[0]+math.cos(t)*7.4,c[1]+math.sin(t)*7.4,z);q.ell(m,8,4.1,1.5,'cego',t);q.ell((m[0]-math.cos(t)*.4,m[1]-math.sin(t)*.4,z+1),6.4,2.6,1.2,'gelatina',t);q.ell((m[0]-math.cos(t)*2.6,m[1]-math.sin(t)*2.6,z+1.9),2.6,1,.6,'oco',t)
        for k2 in(-1,1):q.fio([(c[0]+math.cos(t)*3,c[1]+math.sin(t)*3,z+2),(m[0]+math.cos(t)*2-math.sin(t)*k2*1.4,m[1]+math.sin(t)*2+math.cos(t)*k2*1.4,z+2)],[.28,.08],'sangue',.1)
    q.pop()
# O IMITADOR: um violao de carne pendurado, boca na caixa, rosto de gente como isca
@bicho('imitador',44,46,'#ff9a5a')
def imitador(q):
    a=q.atk;b=q.res*.5;o=q.boca;q.push(-a*5,-q.morte*12,a*.15-q.dor*.12)
    for i in range(6):
        s=1 if i%2 else -1;fx,fy=passo(q,i*.17,3);x=-7+i*2.8;q.fio([(x*.35,11+b,s*3),(x*1.1,14+b+(i%3),s*5.4),(x*1.35-fx,.9+fy,s*5)],[1.5,1,.3],'gelatina')
    q.ell((1,11+b,0),9,8.4,6,'madviol');q.ell((1.6,22+b,0),6.6,6.4,5,'madviol');q.ell((.6,16.6+b,1),6,5,5,'madviol')
    q.ell((-1,13+b,5.4),5.4+o*1.6,3.4+o*3.4,2.2,'gelatina');q.ell((-1.2,13+b,6.8),4.4+o*1.4,2.2+o*3.2,1.6,'boca')
    for i in range(9):x=-4.8+i*.98;h=1.8*(1-abs(i-4)/7);q.cap((x,13+b+(2+o*3)*(1-((i-4)/5.4)**2),8),(x+.1,13+b+(1.8+o*2.6)*(1-((i-4)/5.4)**2)-h,8.6),.44,.06,'dente',.1);q.cap((x,13+b-(2+o*3)*(1-((i-4)/5.4)**2),8),(x+.1,13+b-(1.8+o*2.6)*(1-((i-4)/5.4)**2)+h,8.6),.44,.06,'dente',.1)
    q.fio([(2,27+b,.6),(3.4,34+b,.6),(4.4,41+b,.6)],[1.7,1.5,1.3],'madviol');q.ell((4.8,43+b,.6),2.2,2.8,1.4,'madviol')
    for i in range(4):q.fio([(-.6+i*.9,9+b,7.4),(1+i*.6,24+b,5.4),(3.6+i*.4,42+b,2.2)],.13,'osso',.1)
    for i in range(3):q.cap((6.4,41.4+i*1.4+b,1),(8,41.8+i*1.4+b,1),.5,.35,'dente');q.cap((3,41.4+i*1.4+b,1),(1.4,41.8+i*1.4+b,1),.5,.35,'dente')
    P=q.tent((-3,25+b,2),2.2,13,1.2,'gelatina',.1,.7,9,cur=.9);p=P[-1];g=q.cranio((p[0]-1,p[1]+1,3),3.4,0,'humano','palido',.15+o*.6,'#ffe0a0',1);q.luz(p,8,'#ffb45a',.4)
    for i in range(6):q.tent((g(-.4-i*.05,.6-i*.16,-.1)),2.2+i*.28,3.4,.5,'preto',i*.2,.6,5)
    for i in range(3):q.tent((6,20-i*4+b,3),.2-i*.4,7+3*max(0,a),.9,'gelatina',i*.3,1.1,7)
    q.pop()
B={k:B[k] for k in('wendigo','cego','imitador')}
