import numpy as np, math
from scipy.ndimage import gaussian_filter, maximum_filter, minimum_filter
S=6.8            # pixels por unidade no quadro grande (reduzido a metade no final)
TAU=math.tau
rng=np.random.RandomState(7); PERM=rng.rand(256,256).astype(np.float32)
def vn(u,v):
    u=np.asarray(u,np.float32);v=np.asarray(v,np.float32)
    i=np.floor(u).astype(int);j=np.floor(v).astype(int);f=u-i;g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g)
    a=PERM[i&255,j&255];b=PERM[(i+1)&255,j&255];c=PERM[i&255,(j+1)&255];d=PERM[(i+1)&255,(j+1)&255]
    return (a+(b-a)*f)+((c+(d-c)*f)-(a+(b-a)*f))*g
def fbm(u,v): return vn(u,v)*.55+vn(u*2.1+7,v*2.1+3)*.3+vn(u*4.3+1,v*4.3+9)*.15
def hexc(h): h=h.lstrip('#');return np.array([int(h[i:i+2],16) for i in(0,2,4)],np.float32)/255
# material: cor escura, media, clara, textura, relevo, brilho
MAT={}
def mat(n,d,m,l,tex='carne',bump=.5,spec=.15,em=0): MAT[n]=dict(i=len(MAT)+1,c=(hexc(d),hexc(m),hexc(l)),tex=tex,bump=bump,spec=spec,em=em)
def rot(p,a): c,s=math.cos(a),math.sin(a);return(p[0]*c-p[1]*s,p[0]*s+p[1]*c)
class Q:
    """um quadro: x cresce para a direita, y para cima, z para a camera. A criatura olha para a esquerda."""
    def __init__(s,w,h,base,anim,p,h0):
        s.w,s.h,s.base=int(w*S),int(h*S),base;s.cx=s.w/2;s.anim=anim;s.p=p;s.H=h0
        sh=(s.h,s.w);s.z=np.full(sh,-1e6,np.float32);s.n=np.zeros(sh+(3,),np.float32);s.m=np.zeros(sh,np.int16);s.u=np.zeros(sh,np.float32);s.v=np.zeros(sh,np.float32);s.e=np.zeros(sh+(3,),np.float32);s.sd=0;s.gl=[]
        s.T=[(0,0,0,1,1)] # deslocamento, rotacao, escala
    # curvas da animacao
    @property
    def res(s): return math.sin(TAU*s.p) if s.anim in('idle','walk') else 0
    def osc(s,f=0,n=1): return math.sin(TAU*(s.p*n+f)) if s.anim in('idle','walk') else math.sin(TAU*f+s.p*3)
    @property
    def atk(s): # -1 recua, +1 golpe
        if s.anim!='atk':return 0
        p=s.p;return -math.sin(p/.4*math.pi/2)*.8 if p<.4 else(1.0 if p<.72 else 1-(p-.72)/.28)
    @property
    def boca(s): return max(0,s.atk) if s.anim=='atk' else(.5 if s.anim=='dor' else .7*s.p if s.anim=='morte' else .1+.08*s.res)
    @property
    def dor(s): return 1 if s.anim=='dor' else 0
    @property
    def morte(s): return s.p if s.anim=='morte' else 0
    @property
    def anda(s): return s.anim=='walk'
    def push(s,dx=0,dy=0,a=0,sx=1,sy=1,piv=(0,0)): s.T.append((dx,dy,a,sx,sy,piv))
    def pop(s): s.T.pop()
    def tf(s,p):
        x,y,z=(p+(0,))[:3] if len(p)<3 else p
        for t in reversed(s.T[1:]):
            dx,dy,a,sx,sy,pv=t;q=rot(((x-pv[0])*sx,(y-pv[1])*sy),a);x=q[0]+pv[0]+dx;y=q[1]+pv[1]+dy
        return x,y,z
    def esc(s):
        k=1
        for t in s.T[1:]:k*=math.sqrt(abs(t[3]*t[4]))
        return k
    def px(s,x,y): return s.cx+x*S,s.h-(y+s.base)*S
    def grava(s,sl,mk,z,nx,ny,nz,u,v,mt,bl=1.2):
        Z=s.z[sl];M=s.m[sl];mi=MAT[mt]['i'];z=np.where(mk,z,-1e6)
        # funde normais onde duas partes do mesmo material se encontram
        same=(M==mi)&mk&(Z>-1e5);k=np.clip(.5+.5*(z-Z)/bl,0,1);front=z>Z;w=np.where(same,k,front.astype(np.float32))*mk
        for i,c in enumerate((nx,ny,nz)):
            N=s.n[sl][...,i];N[...]=np.where(mk&(front|same),N*(1-w)+c*w,N)
        f=front&mk;U=s.u[sl];V=s.v[sl];U[f]=u[f];V[f]=v[f];M[f]=mi;Z[f]=z[f]
        em=MAT[mt]['em'];E=s.e[sl];E[f]=0
        if em:E[f]=MAT[mt]['c'][1]*em
    def cap(s,a,b,r0,r1,mt,bl=1.2):
        a=s.tf(a);b=s.tf(b);k=s.esc();r0*=k;r1*=k;s.sd+=13.7
        ax,ay=s.px(*a[:2]);bx,by=s.px(*b[:2]);R0,R1=max(r0*S,.5),max(r1*S,.35);R=max(R0,R1)+2
        x0,x1=int(max(0,min(ax,bx)-R)),int(min(s.w,max(ax,bx)+R));y0,y1=int(max(0,min(ay,by)-R)),int(min(s.h,max(ay,by)+R))
        if x1<=x0 or y1<=y0:return
        yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);dx,dy=bx-ax,by-ay;L2=dx*dx+dy*dy+1e-6;t=np.clip(((xx-ax)*dx+(yy-ay)*dy)/L2,0,1)
        r=R0+(R1-R0)*t;ex,ey=xx-(ax+dx*t),yy-(ay+dy*t);d2=ex*ex+ey*ey;mk=d2<r*r;h=np.sqrt(np.maximum(r*r-d2,0));nz=h/r;nx=ex/r;ny=-ey/r
        L=math.sqrt(L2);side=(ex*-dy+ey*dx)/L;u=t*L/S+s.sd;v=np.arcsin(np.clip(side/r,-1,1))*r/S*1.0+s.sd*.37
        s.grava((slice(y0,y1),slice(x0,x1)),mk,(a[2]+(b[2]-a[2])*t)*k+h/S,nx,ny,nz,u,v,mt,bl)
    def fio(s,P,R,mt,bl=1.2):
        n=len(P)
        if not hasattr(R,'__len__'):R=[R]*n
        if len(R)==2:R=[R[0]+(R[1]-R[0])*i/(n-1) for i in range(n)]
        for i in range(n-1):s.cap(P[i],P[i+1],R[i],R[i+1],mt,bl)
    def ell(s,c,rx,ry,rz,mt,a=0,bl=1.2):
        ta=sum(t[2] for t in s.T[1:]);c=s.tf(c);k=s.esc();rx*=k;ry*=k;rz*=k;a+=ta;s.sd+=9.1;cx,cy=s.px(*c[:2]);R=max(rx,ry)*S+2
        x0,x1=int(max(0,cx-R)),int(min(s.w,cx+R));y0,y1=int(max(0,cy-R)),int(min(s.h,cy+R))
        if x1<=x0 or y1<=y0:return
        yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);X=(xx-cx)/S;Y=-(yy-cy)/S;ca,sa=math.cos(a),math.sin(a);p=(X*ca+Y*sa)/rx;q=(-X*sa+Y*ca)/ry;d=p*p+q*q;mk=d<1;h=np.sqrt(np.maximum(1-d,0));gx,gy,gz=p/rx,q/ry,h/rz;l=np.sqrt(gx*gx+gy*gy+gz*gz)+1e-6;nx=(gx*ca-gy*sa)/l;ny=(gx*sa+gy*ca)/l
        s.grava((slice(y0,y1),slice(x0,x1)),mk,c[2]*k+h*rz,nx,ny,gz/l,p*rx+s.sd,q*ry+s.sd*.37,mt,bl)
    def pol(s,P,z,mt,curva=.5,furo=0,sd=0):
        """membrana: poligono chato, bordas rasgadas"""
        k=s.esc();Q2=[s.px(*s.tf(p)[:2]) for p in P];xs=[q[0] for q in Q2];ys=[q[1] for q in Q2];x0,x1=int(max(0,min(xs))),int(min(s.w,max(xs)+1));y0,y1=int(max(0,min(ys))),int(min(s.h,max(ys)+1))
        if x1<=x0 or y1<=y0:return
        yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);mk=np.zeros(xx.shape,bool);n=len(Q2)
        for i in range(n):
            ax,ay=Q2[i];bx,by=Q2[(i+1)%n]
            if ay==by:continue
            c=((ay>yy)!=(by>yy))&(xx<(bx-ax)*(yy-ay)/(by-ay)+ax);mk^=c
        ox,oy=Q2[0];u=(xx-ox)/S;v=(yy-oy)/S;s.sd+=5.3
        if furo:mk&=fbm(u*.55+sd,v*.55+sd)>furo
        g=fbm(u*.3+sd+3,v*.3)-.5;nx=g*curva*2-.15;ny=(fbm(u*.3,v*.3+sd)-.5)*curva*2+.25;nz=np.sqrt(np.maximum(1-nx*nx-ny*ny,.1));s.grava((slice(y0,y1),slice(x0,x1)),mk,np.full(xx.shape,z*k,np.float32)+g*.3,nx,ny,nz,u,v,mt,.1)
    def luz(s,c,r,cor,f=1): c=s.tf(c);s.gl.append((c,r*s.esc(),hexc(cor),f))
    # ------ pecas
    def olho(s,c,r,cor,z=None,esc='#120610',pup=0,f=1):
        s.ell(c,r*1.35,r*1.25,r*.8,'oco');c2=(c[0]-r*.12,c[1],c[2]+r*.7);m='_o'+cor+str(pup)
        if m not in MAT:mat(m,cor,cor,'#ffffff','liso',0,.6,1.25)
        s.ell(c2,r*.86,r*.82,r*.6,m)
        if pup:s.ell((c2[0]-r*.18,c2[1],c2[2]+r*.35),r*(.2 if pup==2 else .36),r*.62 if pup==2 else r*.36,r*.4,'oco')
        s.luz(c,r*4,cor,.55*f)
    def globo(s,c,r,iris='#c8321e',ang=(0,0)): # olho inteiro, esclera com veias
        s.ell(c,r,r,r,'esclera');m='_i'+iris
        if m not in MAT:mat(m,iris,iris,'#ffe0a0','liso',0,.8,.8)
        d=(c[0]+ang[0]*r*.5,c[1]+ang[1]*r*.5,c[2]+r*.62);s.ell(d,r*.52,r*.52,r*.42,m);s.ell((d[0],d[1],d[2]+r*.26),r*.2,r*.36,r*.22,'oco');s.luz(c,r*2.4,iris,.3)
    def dentes(s,a,b,n,l,dr,z,mt='dente',cur=0):
        for i in range(n):
            t=(i+.5)/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;k=l*(.7+.5*((i*37)%7)/7)*(1.25 if i==0 else 1);s.cap((x,y,z),(x+dr[0]*k+cur*k,y+dr[1]*k,z+.2),l*.2,.05,mt,.1)
    def garra(s,p,a,l,n=3,mt='garra',z=1,ab=.5):
        for i in range(n):
            an=a+(i-(n-1)/2)*ab;q=(p[0]+math.cos(an)*l*.6,p[1]+math.sin(an)*l*.6,p[2]+(i-(n-1)/2)*.4*z);s.fio([p,q,(q[0]+math.cos(an-.5)*l*.5,q[1]+math.sin(an-.5)*l*.5,q[2])],[l*.17,l*.14,.04],mt,.3)
    def tent(s,p,a,l,r,mt,ph=0,amp=.6,n=9,cur=0,vent=None,z=0):
        x,y=p[0],p[1];P=[(x,y,p[2])];an=a
        for i in range(n):
            t=(i+1)/n;an+=cur/n+math.sin(TAU*(ph+t*.8-s.p*(1 if s.anim in('idle','walk') else .3)))*amp/n*(1+t*2);x+=math.cos(an)*l/n;y+=math.sin(an)*l/n;P.append((x,y,p[2]+z*t))
        s.fio(P,[r,r*.12],mt)
        if vent:
            for i in range(1,n):
                q=P[i];rr=r*(1-i/n*.88);s.ell((q[0]-math.sin(an)*rr*.1,q[1]-rr*.45,q[2]+rr*.75),rr*.33,rr*.3,rr*.3,vent)
        return P
    def perna(s,h,f,r,mt,joe=1,k=.55,r2=None):
        """dois ossos com joelho calculado"""
        dx,dy=f[0]-h[0],f[1]-h[1];L=math.hypot(dx,dy);tot=max(L*1.02,s.H*k);l=tot/2;d=math.sqrt(max(l*l-L*L/4,0));mx,my=(h[0]+f[0])/2,(h[1]+f[1])/2;ux,uy=-dy/(L+1e-6),dx/(L+1e-6);j=(mx+ux*d*joe,my+uy*d*joe,(h[2]+f[2])/2+.4);r2=r2 or r*.45;s.cap(h,j,r,r*.62,mt);s.cap(j,f,r*.62,r2,mt);return j
    def cranio(s,p,k,a=0,tipo='cao',mt='osso',jaw=None,olhos='#ff4a2a',ne=1,dz=0,dente='dente',carne=None):
        """cabeca. p centro, k tamanho, a inclinacao (positivo levanta o focinho)"""
        j=s.boca if jaw is None else jaw;c,sn=math.cos(-a),math.sin(-a);g=lambda u,v,w=0:(p[0]-(u*c-v*-sn)*k,p[1]+(u*-sn*-1*-1+v*c)*k if 0 else p[1]+(v*c+u*math.sin(a))*k,p[2]+dz+w*k)
        jc=carne or mt;ja=.12+j*.75
        def low(u,v,w=0,o=(.15,-.35)): # mandibula girada
            du,dv=u-o[0],v-o[1];x=du*math.cos(ja)+dv*math.sin(ja);y=-du*math.sin(ja)+dv*math.cos(ja);return g(o[0]+x,o[1]+y,w)
        if tipo=='cao':
            s.fio([low(0,-.35),low(.8,-.42),low(1.75,-.36)],[.36*k,.3*k,.14*k],jc);s.ell(low(.7,-.24,.12),.62*k,.13*k,.2*k,'boca',a-ja)
            s.ell(g(0,0),.72*k,.62*k,.58*k,mt,a);s.fio([g(.35,-.02),g(1.1,-.1),g(1.95,-.16)],[.5*k,.34*k,.19*k],mt);s.ell(g(2.05,-.1,.1),.13*k,.1*k,.12*k,'oco')
            da=(math.sin(a)*.2,-1);
            for i in range(6):t=.62+i*.23;s.cap(g(t,-.34,.22),g(t-.04,-.34-.3*(1.5 if i in(4,) else .8+.3*(i%2)),.26),.075*k,.02*k,dente,.1);q=.55+i*.21;s.cap(low(q,-.24,.2),low(q+.03,.02+.06*(i%2),.24),.065*k,.02*k,dente,.1)
            for i in range(ne):s.olho(g(.32-.34*i,.2+.12*i,.5-.06*i),(.17-.03*i)*k,olhos)
        if tipo=='humano':
            s.fio([low(-.05,-.5),low(.42,-.72)],[.3*k,.26*k],jc);s.ell(low(.42,-.42,.1),.22*k,.2*k,.25*k,'boca')
            s.ell(g(-.08,.18),.78*k,.76*k,.68*k,mt,a);s.ell(g(.38,-.2),.36*k,.42*k,.46*k,mt);s.ell(g(.3,-.12,.42),.2*k,.3*k,.12*k,'oco') if tipo=='x' else None
            s.ell(g(.7,-.12,.22),.09*k,.15*k,.14*k,'oco')
            for i in range(5):t=.2+i*.12;s.cap(g(t,-.46,.34),g(t,-.64,.36),.055*k,.04*k,dente,.1);s.cap(low(t-.04,-.5,.3),low(t-.04,-.34,.33),.05*k,.035*k,dente,.1)
            s.olho(g(.4,.1,.5),.19*k,olhos)
            if ne>1:s.olho(g(.62,.1,.2),.12*k,olhos)
        if tipo=='sapo':
            s.fio([low(-.3,-.35),low(.9,-.45)],[.55*k,.4*k],jc);s.ell(low(.3,-.18,.25),.95*k,.16*k,.45*k,'boca',a-ja);s.ell(g(0,.05),1.05*k,.55*k,.75*k,mt,a);s.ell(g(.6,-.08),.62*k,.38*k,.62*k,mt,a)
            for i in range(9):t=-.45+i*.19;s.cap(g(t,-.3,.6),g(t,-.5,.62),.06*k,.015*k,dente,.1);s.cap(low(t,-.2,.55),low(t+.02,.0,.58),.055*k,.015*k,dente,.1)
        if tipo=='larva': # boca circular cheia de aneis de dentes, virada para a camera e esquerda
            R=.62*k*(1+j*.35);q=g(.35,0,.35);s.ell(g(0,0),.85*k,.85*k,.7*k,mt);s.ell(q,R*1.12,R*1.18,.35*k,carne or mt);s.ell((q[0]-.04*k,q[1],q[2]+.2*k),R*.9,R*.95,.22*k,'boca')
            for an,rr,n,l in((0,.9,14,.42),(.2,.6,10,.3),(.1,.32,7,.2)):
                for i in range(n):
                    t=an+i*TAU/n;e=(q[0]-.04*k+math.cos(t)*R*rr,q[1]+math.sin(t)*R*rr,q[2]+.38*k-(1-rr)*.1*k);s.cap(e,(e[0]-math.cos(t)*R*l*.75,e[1]-math.sin(t)*R*l*.75,e[2]+.05*k),.07*k,.015*k,dente,.1)
        return g
    # ------ acabamento
    def fecha(s,rim='#7a5aff',amb='#2a2440'):
        a=s.m>0;ids=s.m;H,Wd=s.h,s.w;out=np.zeros((H,Wd,3),np.float32);n=s.n.copy();spec=np.zeros((H,Wd),np.float32);d=np.zeros((H,Wd,3),np.float32);md=d.copy();lt=d.copy();bright=np.ones((H,Wd),np.float32)
        for k,m in MAT.items():
            q=ids==m['i']
            if not q.any():continue
            u,v=s.u[q],s.v[q];tx=m['tex'];b=m['bump'];h=None;col=np.ones(u.shape,np.float32)
            if tx=='carne':h=fbm(u*.9,v*.9);ve=np.abs(vn(u*.55+20,v*.55)-.5);col=.86+.3*h-.32*np.clip(.05-ve,0,1)/.05*.6;po=vn(u*4.6,v*4.6);ru=np.abs(vn(u*.42+5,v*1.5)-.5);sj=np.clip(.05-ru,0,1)/.05;col=col*(1-.42*sj)*(1-.34*(po>.8))+.10*(po<.16);g1=(vn(u*2+.35,v*2)-vn(u*2-.35,v*2))*1.15+(vn(u*4.6+.4,v*4.6)-vn(u*4.6-.4,v*4.6))*.55;g2=(vn(u*2,v*2+.35)-vn(u*2,v*2-.35))*1.15+(vn(u*4.6,v*4.6+.4)-vn(u*4.6,v*4.6-.4))*.55+sj*.35
            elif tx=='osso':h=fbm(u*.5,v*3);col=.84+.34*h;col*=1-.35*(vn(u*1.2+9,v*4+2)>.78);rc=np.abs(vn(u*.8+2,v*.8+31)-.5);col*=1-.55*np.clip(.022-rc,0,1)/.022;g1=vn(u*.7+.3,v*4)-vn(u*.7-.3,v*4);g2=vn(u*.7,v*4+.4)-vn(u*.7,v*4-.4)
            elif tx=='pelo':v=v+(fbm(u*.5,v*.5)-.5)*2.4;h=vn(u*.75,v*2.6)*.6+vn(u*1.5+4,v*5)*.4;mc=vn(u*.32+8,v*1.1);col=(.5+.86*h)*(.66+.62*mc);g1=(mc-.5)*.4;g2=(vn(u*.7,v*5+.5)-vn(u*.7,v*5-.5))+(mc-.5)*.7
            elif tx=='escama':
                f=v*1.5;r=np.floor(u*1.3);w=(f+.5*(r%2))%1-.5;y=(u*1.3)%1;e=np.sqrt(w*w*1.7+(y-.15)**2*.8);col=1.14-.75*np.clip(e-.18,0,1);g1=-(y-.4)*.9;g2=w*1.2
            elif tx=='madeira':h=vn(u*.35,v*4)*.6+vn(u*.8,v*8+3)*.4;col=.5+.9*h;col*=1-.4*(np.abs(vn(u*.3,v*2.2)-.5)<.05);g1=0*u;g2=(vn(u*.35,v*4+.5)-vn(u*.35,v*4-.5))*1.6
            elif tx=='cristal':g1=(PERM[np.floor(u*.8+v*.4).astype(int)&255,3]-.5)*1.5;g2=(PERM[np.floor(v*.9-u*.3).astype(int)&255,8]-.5)*1.5;col=.85+.35*PERM[np.floor(u*.8+v*.4).astype(int)&255,np.floor(v*.9-u*.3).astype(int)&255]
            elif tx=='quitina':h=fbm(u*.8,v*.8);col=.85+.3*h;col*=1-.3*((u*.9)%1>.86);g1=((u*.9)%1-.5)*.35;g2=0*u
            elif tx=='pano':h=vn(u*.22,v*1.8)*.7+vn(u*3,v*3)*.3;col=.68+.62*h;g1=0*u;g2=(vn(u*.22,v*1.8+.5)-vn(u*.22,v*1.8-.5))*1.5
            elif tx=='membrana':ve=np.abs(vn(u*.5,v*.5)-.5);v2=np.abs(vn(u*1.2+5,v*1.2)-.5);col=.92+.2*vn(u*.3,v*.3)-.45*np.clip(.045-ve,0,1)/.045-.25*np.clip(.04-v2,0,1)/.04;g1=0*u;g2=0*u
            else:g1=0*u;g2=0*u
            col=col*(.74+.46*fbm(u*.23+3,v*.23+8));n[q,0]+=np.asarray(g1)*b;n[q,1]+=np.asarray(g2)*b;d[q],md[q],lt[q]=m['c'];spec[q]=m['spec'];bright[q]=col
        gy,gx=np.mgrid[0:H,0:Wd].astype(np.float32);gx/=S;gy/=S;suj=fbm(gx*.16+11,gy*.16+4);poc=vn(gx*1.1+50,gy*1.1);pe=np.clip(gy/(H/S)-.45,0,1)
        bright*=np.where(a,1-.34*np.clip((suj-.5)*4,0,1)-.38*pe*np.clip((suj-.36)*4,0,1),1)
        l=np.sqrt((n**2).sum(-1,keepdims=True))+1e-6;n/=l
        K=np.array([-.52,.66,.54],np.float32);K/=np.linalg.norm(K);kd=np.clip(n@K,0,1);R=np.array([.82,.28,-.22],np.float32);rm=np.clip(n@R,0,1)**1.4*np.clip(1-n[...,2],0,1)
        Z=np.where(a,s.z,np.nan);zz=np.where(a,s.z,s.z[a].min()-3 if a.any() else 0);ao=np.zeros_like(zz)
        for sg,w in((5,.16),(13,.09)):ao+=np.clip(gaussian_filter(zz,sg)-zz,0,6)*w
        ao=np.clip(1-ao,.22,1);so=np.zeros_like(zz)
        for k in range(1,9):
            d0=k*4;sx,sy=int(-.62*d0),int(-.78*d0);o=np.full_like(zz,-1e6);y0,y1=max(0,-sy),H+min(0,-sy);x0,x1=max(0,-sx),Wd+min(0,-sx);o[y0:y1,x0:x1]=zz[y0+sy:y1+sy,x0+sx:x1+sx];oa=np.zeros_like(a);oa[y0:y1,x0:x1]=a[y0+sy:y1+sy,x0+sx:x1+sx]
            so=np.maximum(so,np.clip((o-zz-d0/S*.82)/1.6,0,1)*oa)
        so=gaussian_filter(so,1.6)*a
        yy=np.arange(H)[:,None]/H;kd=kd*(1-.8*so);val=(.09+1.02*kd)*ao*bright*(1.1-.42*yy)
        # degraus suaves de luz, como pintura
        val=val*.55+(np.floor(val*6)+np.clip((val*6%1-.35)/.3,0,1))/6*.45;v3=val[...,None]
        col=np.where(v3<.5,d+(md-d)*np.clip(v3/.5,0,1),md+(lt-md)*np.clip((v3-.5)/.55,0,1))
        term=np.exp(-((kd-.2)/.13)**2)*a;carne=np.isin(ids,[m['i'] for m in MAT.values() if m['tex'] in('carne','membrana')]);col=col*.93+hexc(amb)*.10*(1-v3)
        col[...,0]+=term*carne*.10;col[...,1]-=term*carne*.02 # luz que atravessa a pele
        baixo=np.clip(-n[...,1]*.8+.1,0,1)**2*np.clip(n[...,2],0,1);col+=(baixo*.13)[...,None]*hexc(rim)*(1-.6*so[...,None]);col+=hexc(rim)*rm[...,None]*.95*np.clip(bright,.5,1.2)[...,None]
        Hv=K+np.array([0,0,1]);Hv/=np.linalg.norm(Hv);col+=((np.clip(n@Hv,0,1)**26*spec*.95+np.clip(n@Hv,0,1)**90*spec*np.where(poc>.52,1.5,.25))*(1-.85*so)*np.clip(ao,.4,1))[...,None]*np.array([1,.96,.9])
        em=s.e;has=em.sum(-1)>0;col[has]=em[has]*(.72+.5*n[has][:,2:3])
        # contornos: silhueta e degraus de profundidade
        mn=minimum_filter(zz,5);inner=np.clip((zz-mn-2.2)/3,0,1)*0;mx=maximum_filter(zz,5);edge=np.clip((mx-zz-1.5)/2.2,0,1)*a;col=col*(1-.72*edge[...,None])+hexc('#0b0510')*.72*edge[...,None]
        ot=maximum_filter(a.astype(np.float32),7);al=ot;col=np.where(a[...,None],col,hexc('#0b0510'));col=np.clip(col,0,1);al=gaussian_filter(al,.7);al=np.clip(al*1.15,0,1)
        # brilho dos olhos e nucleos
        g=np.zeros((H,Wd,3),np.float32);yy,xx=np.mgrid[0:H,0:Wd].astype(np.float32)
        for c,r,cc,f in s.gl:
            X,Y=s.px(c[0],c[1]);dd=((xx-X)**2+(yy-Y)**2)/(r*S)**2;g+=(np.clip(1-dd,0,1)**2.2*f)[...,None]*cc
        ga=np.clip(g.max(-1),0,1);A=al+ga*.75*(1-al);col=(col*al[...,None]+0)/np.maximum(A,1e-4)[...,None]+g*(.8/np.maximum(A,.35))[...,None]
        img=np.dstack([np.clip(col,0,1),A])
        if s.morte: # desfaz em cinza com borda em brasa
            yy,xx=np.mgrid[0:H,0:Wd].astype(np.float32);f=fbm(xx/S*.35,yy/S*.35)*.75+yy/H*.25;t=s.morte*1.05-.12;k=f<t;bd=(f<t+.07)&~k&a;img[bd,:3]=hexc(rim)*.6+.4*np.array([1,.6,.3]);img[k,3]=0
        # reduz pela metade com alfa pre-multiplicado
        p=img.copy();p[...,:3]*=p[...,3:4];h2,w2=H//2*2,Wd//2*2;p=p[:h2,:w2].reshape(h2//2,2,w2//2,2,4).mean((1,3));p[...,:3]/=np.maximum(p[...,3:4],1e-4);return (np.clip(p,0,1)*255).astype(np.uint8)
# materiais comuns
mat('oco','#050208','#0a0410','#160818','liso',0,.05);mat('boca','#1c0408','#5a0c16','#a82830','carne',.5,.5);mat('dente','#6a5a3c','#d8c89a','#fff6dc','liso',0,.3);mat('garra','#120a10','#3a2a30','#8a7a78','liso',0,.5);mat('osso','#4a3a32','#b09c7c','#f0e4c4','osso',.5,.1);mat('esclera','#6a3a34','#d8c4b0','#fff4e4','carne',.2,.6)
