"""Ateliê dos personagens: malhas 3D pequenas, luz de desenho animado e saída em pixel art.
x = esquerda do personagem (direita de quem olha de frente), y = cima, z = para onde ele olha."""
import numpy as np, math
from numba import njit
from scipy.ndimage import gaussian_filter, binary_dilation, maximum_filter, minimum_filter
TAU=math.tau
D=3        # pixels finais por unidade do jogo
SS=4       # amostras por pixel
def V(*a): return np.array(a,float)
def un(v):
    v=np.asarray(v,float);n=np.linalg.norm(v);return v/n if n>1e-9 else v
def rx(a): c,s=math.cos(a),math.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a): c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a): c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def base(x,y): x=un(x);z=un(np.cross(x,y));return np.stack([x,np.cross(z,x),z],1)   # colunas: eixo, lado, normal
def mix(a,b,t): return a+(b-a)*t
@njit(cache=True)
def raster(P,N,U,M,K,W,H,Z,NN,UU,MM,KK):
    for t in range(P.shape[0]):
        ax,ay,az=P[t,0];bx,by,bz=P[t,1];cx,cy,cz=P[t,2];d=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
        if abs(d)<1e-9:continue
        x0=max(0,int(min(ax,bx,cx)));x1=min(W-1,int(max(ax,bx,cx))+1);y0=max(0,int(min(ay,by,cy)));y1=min(H-1,int(max(ay,by,cy))+1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((bx-x)*(cy-y)-(cx-x)*(by-y))/d;v=((cx-x)*(ay-y)-(ax-x)*(cy-y))/d;w=1-u-v
                if u<-1e-4 or v<-1e-4 or w<-1e-4:continue
                z=u*az+v*bz+w*cz
                if z>Z[y,x]:
                    Z[y,x]=z;MM[y,x]=M[t];KK[y,x]=K[t]
                    for i in range(3):NN[y,x,i]=u*N[t,0,i]+v*N[t,1,i]+w*N[t,2,i]
                    for i in range(2):UU[y,x,i]=u*U[t,0,i]+v*U[t,1,i]+w*U[t,2,i]
class Cena:
    def __init__(s): s.P=[];s.N=[];s.U=[];s.M=[];s.K=[];s.mats=[];s.idx={};s.k=0
    def mat(s,m):
        if m not in s.idx:s.idx[m]=len(s.mats)+1;s.mats.append(m)
        return s.idx[m]
    def parte(s): s.k+=1;return s.k
    def tri(s,P,N,U,m,k):
        n=len(P);s.P.append(P);s.N.append(N);s.U.append(U);s.M.append(np.full(n,s.mat(m),np.int32));s.K.append(np.full(n,k,np.int32))
    def grade(s,G,m,k=None,fora=None,uv=None,dois=0):
        """G (a,b,3): malha em grade. fora: ponto central por linha, para virar as normais"""
        k=k or s.parte();G=np.asarray(G,float);du=np.gradient(G,axis=0);dv=np.gradient(G,axis=1)
        if np.allclose(G[:,0],G[:,-1],atol=1e-4):dv[:,0]=dv[:,-1]=(G[:,1]-G[:,-2])/2
        n=np.cross(du,dv);l=np.linalg.norm(n,axis=-1,keepdims=True);n=n/np.maximum(l,1e-9)
        if fora is not None:n*=np.where(((G-fora)*n).sum(-1,keepdims=True)<0,-1,1)
        a,b=G.shape[:2]
        if uv is None:uu,vv=np.meshgrid(np.arange(a),np.linspace(0,1,b),indexing='ij');uv=np.stack([uu.astype(float),vv],-1)
        i,j=np.mgrid[0:a-1,0:b-1];q=lambda A,x,y:A[i+x,j+y].reshape(-1,A.shape[-1])
        for tr in(((0,0),(1,0),(1,1)),((0,0),(1,1),(0,1))):s.tri(np.stack([q(G,*t) for t in tr],1),np.stack([q(n,*t) for t in tr],1),np.stack([q(uv,*t) for t in tr],1),m,k)
        return k
    def tubo(s,P,R,m,k=None,ref=(0,0,1),n=16,a0=0,a1=TAU,pontas=1,esc=None):
        """P pontos do eixo; R raio ou (largura, fundo). a0..a1 abre a frente de um casaco"""
        k=k or s.parte();P=np.asarray(P,float);R=np.array([(r,r) if np.isscalar(r) else tuple(r) for r in R],float);T=np.gradient(P,axis=0);G=[]
        for p,t,r in zip(P,T,R):
            t=un(t);sd=np.cross(ref,t);sd=un(sd) if np.linalg.norm(sd)>1e-3 else V(1,0,0);b=np.cross(t,sd);an=np.linspace(a0,a1,n+1);G.append(p+sd*(np.cos(an)*r[0])[:,None]+b*(np.sin(an)*r[1])[:,None])
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];uv=np.stack(np.meshgrid(L,np.linspace(a0,a1,n+1),indexing='ij'),-1)
        s.grade(np.array(G),m,k,P[:,None],uv)
        if pontas:
            for i in(0,-1):
                q=G[i];c=P[i];no=un(T[i])*(-1 if i==0 else 1);tr=np.stack([np.repeat(c[None],n,0),q[:-1],q[1:]],1);s.tri(tr,np.broadcast_to(no,tr.shape).copy(),np.zeros((n,3,2)),m,k)
        return k
    def ell(s,c,r,m,k=None,B=None,n=14):
        a=np.linspace(0,math.pi,n);b=np.linspace(0,TAU,n+3);q=np.stack([np.outer(np.sin(a),np.cos(b)),np.outer(np.cos(a),np.ones_like(b)),np.outer(np.sin(a),np.sin(b))],-1);B=np.eye(3) if B is None else B;nn=q/np.array(r);q=q*np.array(r)
        G=q@B.T+c;return s.grade(G,m,k,np.asarray(c,float),np.stack(np.meshgrid(a*max(r),b,indexing='ij'),-1))
    def placa(s,poly,e,o,B,m,lado=None,k=None,topo=0):
        """poligono 2D grosso. B colunas: x, y, normal"""
        k=k or s.parte();poly=np.asarray(poly,float);T=orelhas(poly);W=lambda q,z:o+B[:,0]*q[...,0:1]+B[:,1]*q[...,1:2]+B[:,2]*z
        for z,sg in((e/2,1),(-e/2,-1)):
            P=W(poly[T],z);s.tri(P,np.broadcast_to(B[:,2]*sg,P.shape).copy(),poly[T].copy(),m,k)
        p2=np.r_[poly,poly[:1]];G=np.stack([W(p2,e/2),W(p2,-e/2)]);s.grade(G,lado or m,k,np.asarray(o,float));return k
    def caixa(s,o,B,t,m,k=None): a,b,c=t;return s.placa([(-a/2,-b/2),(a/2,-b/2),(a/2,b/2),(-a/2,b/2)],c,o,B,m,None,k)
def orelhas(p):
    n=len(p);I=list(range(n));ar=sum(p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1] for i in range(n));I=I if ar>0 else I[::-1];T=[]
    cr=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    g=0
    while len(I)>3 and g<4000:
        g+=1
        for i in range(len(I)):
            a,b,c=I[i-1],I[i],I[(i+1)%len(I)]
            if cr(p[a],p[b],p[c])<=1e-9:continue
            if any(cr(p[a],p[b],p[q])>=0 and cr(p[b],p[c],p[q])>=0 and cr(p[c],p[a],p[q])>=0 for q in I if q not in(a,b,c)):continue
            T.append((a,b,c));I.pop(i);break
        else:break
    T.append(tuple(I[:3]));return np.array(T)
def curva(P,n=6):
    """Catmull-Rom fechada"""
    P=np.asarray(P,float);m=len(P);o=[]
    for i in range(m):
        a,b,c,d=P[i-1],P[i],P[(i+1)%m],P[(i+2)%m]
        for t in np.arange(n)/n:o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
def hexc(h): h=h.lstrip('#');return np.array([int(h[i:i+2],16) for i in(0,2,4)],float)/255
INK=hexc('#1a0f22')
def rampa(h,frio=.5):
    """sombra puxa para o roxo e luz para o quente, como tinta"""
    c=hexc(h);r=hexc('#2a1440');q=hexc('#ffe2b0');return [mix(c*.34,r,.38),mix(c*.62,r,.24),c,np.clip(mix(c*1.16+.03,q,.2),0,1),np.clip(mix(c*1.25+.08,q,.46),0,1)]
"""material: nome -> (cor, textura, brilho)"""
def ruido(u,v):
    u=np.asarray(u);v=np.asarray(v);a=np.sin(u*12.9898+v*78.233)*43758.5453;return a-np.floor(a)
def render(c,mats,yaw,pitch=.2,luz=(-.44,.66,.61),W=66,H=62,oy=4.5):
    """devolve cor (h,w,3), alfa bool e profundidade, ja na grade final"""
    w,h=W*D*SS,H*D*SS;P=np.concatenate(c.P);N=np.concatenate(c.N);U=np.concatenate(c.U);M=np.concatenate(c.M);K=np.concatenate(c.K);R=rx(pitch)@ry(yaw);P=P@R.T;N=N@R.T
    S=D*SS;Q=P.copy();Q[...,0]=w/2+P[...,0]*S;Q[...,1]=h-(P[...,1]+oy)*S
    Z=np.full((h,w),-1e9);NN=np.zeros((h,w,3));UU=np.zeros((h,w,2));MM=np.zeros((h,w),np.int32);KK=np.zeros((h,w),np.int32);raster(Q,N,U,M,K,w,h,Z,NN,UU,MM,KK)
    a=MM>0;NN[...,2]=np.where(NN[...,2]<0,-NN[...,2],NN[...,2]);l=np.linalg.norm(NN,axis=-1,keepdims=True);n=NN/np.maximum(l,1e-6)
    zz=np.where(a,Z,Z[a].min()-2);ao=np.zeros_like(zz)
    for sg,q in((SS*2,.10),(SS*5,.055)):ao+=np.clip(gaussian_filter(zz,sg)-zz,0,5)*q
    L=un(V(*luz));kd=np.clip(n@L,0,1);sh=np.zeros_like(zz)
    for i in range(1,7): # sombra projetada curta
        d=i*SS*1.3;sx,sy=int(-.55*d),int(-.8*d);o=np.full_like(zz,-1e9);o[max(0,-sy):h+min(0,-sy),max(0,-sx):w+min(0,-sx)]=zz[max(0,sy):h+min(0,sy),max(0,sx):w+min(0,sx)];sh=np.maximum(sh,((o-zz-d/S*.9)>.45)&((o-zz)<9))
    val=np.clip(kd*(1-.62*sh)+.13,0,1)*np.clip(1-ao,.35,1);hv=un(L+V(0,0,1));sp=np.clip(n@hv,0,1)
    col=np.zeros((h,w,3));pal=[INK]
    for i,m in enumerate(c.mats):
        q=MM==i+1
        if not q.any():continue
        cor,tex,br=mats[m];r=rampa(cor);u,v=UU[q].T;t=val[q].copy();x=None
        if tex=='jeans':t+=(ruido(np.floor(u*4),np.floor(v*9))-.5)*.13
        elif tex=='couro':t+=(ruido(np.floor(u*2.2),np.floor(v*5))-.5)*.10
        elif tex=='pelo':t+=(ruido(np.floor(u*5),np.floor(v*7))-.5)*.62
        elif tex=='la':t+=np.where((np.floor(u*2.2)%2)==0,.07,-.1)
        elif tex=='madeira':t+=np.sin(v*9+np.sin(u*1.3)*1.2)*.09
        elif tex=='chapado':t[:]=.62
        elif tex=='tampo':t=np.where(t>.3,np.clip(t+np.sin(v*7+np.sin(u*1.1)*1.4)*.05,.5,.84),t)
        nv=np.digitize(t,[.2,.43,.86]+([.97] if not br else []));e=np.stack([r[0],r[1],r[2],r[3],r[4]])[nv]
        if br:s0=sp[q]*(1-.6*sh[q]);e=np.where((s0>1-.055*br)[:,None],r[4],e)
        col[q]=e;pal+=r
    # tracos: onde uma peca passa na frente da outra
    lin=np.zeros((h,w),bool);forte=np.zeros((h,w),bool)
    for dy,dx in((0,1),(1,0),(0,2),(2,0)):
        A=(slice(0,h-dy),slice(0,w-dx));B=(slice(dy,h),slice(dx,w));dz=zz[A]-zz[B];df=(KK[A]!=KK[B])&a[A]&a[B];lin[A]|=df&(dz<0)&(np.abs(dz)>.3);lin[B]|=df&(dz>0)&(np.abs(dz)>.3);forte[A]|=(dz<-1.6)&a[A]&a[B];forte[B]|=(dz>1.6)&a[A]&a[B]
    lin=binary_dilation(lin,iterations=1)&a;forte=binary_dilation(forte,iterations=1)&a;col=np.where(lin[...,None],mix(col*.42,INK,.45),col);col=np.where(forte[...,None],INK,col)
    # media por pixel e depois a cor mais proxima da paleta: sem borrao
    hh,ww=h//SS,w//SS;cob=a.reshape(hh,SS,ww,SS).mean((1,3));C=(col*a[...,None]).reshape(hh,SS,ww,SS,3).sum((1,3))/np.maximum(a.reshape(hh,SS,ww,SS).sum((1,3)),1)[...,None];al=cob>.45
    esc=[p*.42+INK*.35 for p in pal[1:]];PA=np.array(pal+esc[2::5]);C=PA[((C[...,None,:]-PA)**2*np.array([.9,1.3,.8])).sum(-1).argmin(-1)]
    zf=np.where(a,Z,-1e9).reshape(hh,SS,ww,SS).max((1,3));return C,al,zf,R
def contorna(C,al):
    g=binary_dilation(al,np.array([[0,1,0],[1,1,1],[0,1,0]],bool))&~al;C=C.copy();C[g]=INK;return C,al|g
