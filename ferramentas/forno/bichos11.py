"""Homem das Neves: visitante da fogueira na Serra Branca. Nao e monstro de luta: ouve musica com a cabeca baixa.
   Desenho proprio: corpo de pinheiro nevado, rosto de couro escuro, barba de gelo e um sino de carneiro amarrado no pulso"""
from bichos1 import *
B={}
def bicho(k,w,h,rim):
    def d(f): B[k]=dict(f=f,w=w,h=h,rim=rim);return f
    return d
mat('lanug','#3a465e','#a4b4c8','#f6fbff','pelo',1.15,.12);mat('lanus','#222c42','#74869e','#d4e2f0','pelo',1.1,.1);mat('couroy','#120e16','#3c3440','#8a7c84','carne',.6,.3);mat('geloy','#8ac4e0','#d0f2ff','#ffffff','liso',0,.9,.7);mat('cobrey','#3a1c10','#a8622e','#ffcf8a','liso',0,.8)
def tufo(q,c,r,n,l,mt,a0=0,a1=TAU,sd=0):
    for i in range(n):
        t=(i+.5)/n;a=a0+(a1-a0)*t+math.sin(i*7.3+sd)*.12;x=c[0]+math.cos(a)*r[0];y=c[1]+math.sin(a)*r[1];L=l*(.75+.5*((i*31+int(sd*7))%9)/9);q.cap((x,y,c[2]+.2),(x+math.cos(a)*L*.55,y+math.sin(a)*L*.35-L*.62,c[2]+.1),l*.42,.1,mt,.5)
@bicho('neves',46,58,'#a8dcff')
def neves(q):
    a=q.atk;b=q.res*.5;cur=.10+q.dor*.2;q.push(-a*2,-q.morte*24,cur*.25)
    for s in(1,-1): # pernas curtas e pes enormes
        fx,fy=passo(q,.5 if s<0 else 0,4) if q.anda else (0,0);f=(s*6.4-1-fx,2.6+fy,s*2.6);q.cap((s*4.6,18+b*.4,s*2),(f[0],f[1]+2,f[2]),6.6,5,'lanus' if s>0 else 'lanug',.8);tufo(q,(f[0],f[1]+5,f[2]+1),(4.6,2),7,4.4,'lanus' if s>0 else 'lanug',math.pi,TAU,s);q.ell((f[0]-2,f[1]-.4,f[2]+1.6),5.4,2.4,3.4,'couroy')
        for i in range(4):q.ell((f[0]-5.6+i*1.5,f[1]-1.2,f[2]+3+i*.4),1.05,1,1,'couroy')
    q.ell((0,28+b,0),14.4,14.6,9.4,'lanug');q.ell((1,20+b*.6,.4),12.6,9.6,8.6,'lanus');q.ell((-.6,38+b,.6),13.6,8,8.4,'lanug')
    for y,r,n in((15,12.6,13),(22,13.4,13),(29,14,13),(36,13.6,12)):tufo(q,(0,y+b,5.4-abs(y-26)*.06),(r,2.4),n,6.2,'lanug' if int(y)%2 else 'lanus',math.pi+.12,TAU-.12,y)
    tufo(q,(-1.6,27+b,8.4),(8,3),11,5.4,'lanug',math.pi*.98,TAU,3)
    for s in(1,-1): # bracos compridos, quase no chao
        w=q.osc(.25*s)*.8;o=(s*12.6,39+b,s*2.6);e=(s*16.6-(3 if a>0 else 0)*a,25+b+w,s*3.4+1.4);m=(s*14.6-5*max(0,a),9+b+w*1.4+max(0,a)*14,s*3+4.4);q.cap(o,e,6.4,5,'lanus' if s>0 else 'lanug',.8);q.cap(e,m,5.2,4,'lanus' if s>0 else 'lanug',.8);tufo(q,(e[0],e[1]-2,e[2]+1),(4.6,5),8,5.2,'lanug',math.pi*.9,TAU*1.05,s+2)
        q.ell((m[0],m[1]-2.6,m[2]+.6),3.7,3.9,3,'couroy')
        for i in range(4):q.fio([(m[0]-2.7+i*1.75,m[1]-4.4,m[2]+1.4),(m[0]-3+i*1.9,m[1]-7.4,m[2]+1.8),(m[0]-3.4+i*1.9,m[1]-9.2,m[2]+1.4)],[1.15,1,.7],'couroy',.4)
        if s<0:
            q.fio([(m[0]-3.8,m[1]+1.8,m[2]+2.4),(m[0],m[1]+.6,m[2]+4.4),(m[0]+3.8,m[1]+1.8,m[2]+2.4)],[.7,.7],'cobrey',.2);q.ell((m[0]-.4,m[1]-1.4+w*.4,m[2]+5.2),1.8,2,1.6,'cobrey');q.ell((m[0]-.4,m[1]-3.2+w*.4,m[2]+5.2),.7,.6,.6,'oco')
    # cabeca baixa, enterrada nos ombros
    hy=44+b*1.2;hx=-3.4-max(0,a)*2;q.push(a=-.05+q.osc(.1)*.03,sx=1.2,sy=1.2,piv=(hx,hy));q.ell((hx+.6,hy+1,3),8.6,8.8,7,'lanug');tufo(q,(hx+.6,hy+1,4.4),(8.4,8),17,5,'lanug',-.4,math.pi+.4,1)
    q.ell((hx-1.4,hy-.6,8),5.4,5.7,3.2,'couroy');q.cap((hx-5.6,hy+2.4,10.2),(hx+2.8,hy+2.7,10.2),1.5,1.4,'couroy',.5)
    for d in(-1,1):q.ell((hx-1.4+d*2.3,hy+.7,10.5),1.5,1.15,.8,'oco');q.globo((hx-1.4+d*2.3,hy+.6,10.7),1.02,'#9ae0ff',(-.2,-.3));q.cap((hx-1.4+d*3.7,hy+1.2,11.4),(hx-1.4+d*1,hy+2.2,11.6),.7,.5,'couroy',.3)
    q.ell((hx-1.7,hy-1.4,11.2),1.5,1.1,1.1,'couroy');q.ell((hx-2.2,hy-1.7,12.1),.35,.35,.3,'oco');q.ell((hx-1.2,hy-1.7,12.1),.35,.35,.3,'oco')
    o=q.boca;q.ell((hx-1.6,hy-3.6-o*.6,10.9),2.4,.5+o*1.3,.7,'boca');q.dentes((hx-3,hy-3.2,11.4),(hx-.2,hy-3.2,11.4),4,.8,(0,-1),11.4)
    for i in range(9): # barba congelada
        x=hx-5.6+i*1.05;l=4.4+3.6*math.sin((i+.5)/9*math.pi)+(i*5%3)*.5;q.cap((x,hy-4.8,10),(x+.2,hy-4.8-l,9.6),1.15,.12,'geloy' if i%2 else 'lanug',.4)
    for d in(-1,1):q.fio([(hx+.6+d*6,hy+6,3.4),(hx+.6+d*9.2,hy+8.6,3),(hx+.6+d*10,hy+12.4,2.6),(hx+.6+d*8,hy+14.6,2.6)],[1.9,1.6,1.1,.2],'geloy',.5)
    q.pop();q.pop()
