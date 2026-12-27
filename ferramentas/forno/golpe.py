import numpy as np,math,sys
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
from motor import vn,fbm,hexc,Q,mat,TAU
W=H=240;GY=212;CX=120;N=14
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);X=(xx-CX);Y=(GY-yy)
def rampa(v,cs):
    v=np.clip(v,0,1)*(len(cs)-1);i=np.minimum(v.astype(int),len(cs)-2);f=(v-i)[...,None];C=np.array([hexc(c) for c in cs]);return C[i]*(1-f)+C[i+1]*f
def post(c,n=9):
    k=np.clip((c.max(-1,keepdims=True)-.25)/.3,0,1);return c*(1-.5*k)+np.floor(c*n+.5)/n*.5*k
def luz(rgb): # luz pura: alfa e o canal mais forte
    rgb=np.clip(rgb,0,1);a=rgb.max(-1);return np.dstack([rgb/np.maximum(a,1e-3)[...,None],a])
def riscos(L,w=2,ss=2): # L: lista de (x0,y0,x1,y1,forca,larg)
    im=Image.new('F',(W*ss,H*ss));d=ImageDraw.Draw(im)
    for x0,y0,x1,y1,f,l in L:d.line([x0*ss,y0*ss,x1*ss,y1*ss],fill=float(f),width=max(1,int(l*ss)))
    return np.asarray(im,np.float32).reshape(H,ss,W,ss).mean((1,3))
R=np.random.RandomState(5)
def fogo(u):
    # bola que abre e vira coluna de chamas
    s=u*1.15;w=26+58*min(1,s*2.4);alt=60+150*min(1,s*1.7);warp=fbm(X*.03+3,yy*.03+u*5)-.5
    n=fbm(X*.045+warp*2.2,(yy+u*230)*.034+warp*1.4);n2=fbm(X*.1+9,(yy+u*330)*.075)
    h=np.clip(Y/alt,0,1.4);larg=w*(1-h*.72)*(1+warp*.7);f=1-np.abs(X+warp*36*h)/np.maximum(larg,1);f=np.where(Y<-6,f-(-6-Y)*.12,f)
    d=np.clip(f*1.55,-1,1.2)+(n-.5)*1.7+(n2-.5)*.7-h*1.05-max(0,u-.42)*2.5
    b=np.sqrt(X**2+(Y-46)**2);bola=np.clip(1-b/(20+75*min(1,u*3)),0,1)*max(0,1-u*2.6)*2.2
    v=np.clip(d*.62+bola,0,1);c=rampa(v,['#000000','#3a0604','#b01e08','#ff5a12','#ffb02a','#fff2a0','#ffffff'])
    L=[]
    for i in range(70):
        a=R0[i,0]*TAU;sp=60+R0[i,1]*170;t=u*1.1;x=CX+math.cos(a)*sp*t*.75;y=GY-46-math.sin(a)*sp*t*.6-t*70*R0[i,2]+t*t*60;k=3+5*(1-u);L.append((x,y,x-math.cos(a)*k,y+math.sin(a)*k+2,(1-u)*1.2*R0[i,3],1.4))
    g=riscos(L);c=c+rampa(g,['#000000','#ff6a1a','#ffe08a'])*1.2;return luz(post(c+gaussian_filter(c,(7,7,0))*.4))
def agua(u):
    L=[];F=[]
    for i in range(380):
        a=R0[i,0]*TAU;fw=(R0[i,1]**.6);jt=i%3==0;v0=(300+R0[i,2]*150) if jt else (170+R0[i,2]*170);vx=math.cos(a)*(8+fw*30 if jt else 26+fw*92);t=u*1.25-R0[i,3]*.12
        if t<=0:continue
        x=CX+vx*t;y=v0*t-330*t*t;vy=v0-660*t
        if y<-4:continue
        k=.022;L.append((x,GY-y+math.sin(a)*10,x-vx*k*2,GY-y+math.sin(a)*10+vy*k*2,.5+.5*R0[i,2],1.4+6*(1-u)*R0[i,3]))
    g=riscos(L);co=gaussian_filter(g,2.4)*1.5;n=fbm(X*.05,yy*.05+u*2)
    # coroa: lamina de agua em volta
    r=16+78*min(1,u*1.5);alt=78*math.sin(min(1,u*1.35)*math.pi);el=(X/r)**2;cor=np.where(el<1,np.sqrt(np.maximum(1-el,0)),0);top=alt*(.55+.75*fbm(X*.09+4,u*3+0*X));jato=np.clip(1-np.abs(X+ (fbm(yy*.05+u*4,0*X)-.5)*26)/np.maximum((26+20*u)*(1-Y/(190*math.sin(min(1,u*1.5+.05)*math.pi)+2)),.5),0,1)*(Y>-4)*np.clip((190*math.sin(min(1,u*1.5+.05)*math.pi)-Y)/40,0,1)*(1-u)**.6;lam=np.clip((top-Y)/9,0,1)*np.clip((Y+cor*13)/5,0,1)*(el<1)*(.3+.7*(1-cor))*np.clip((1-el)*3,0,1)*(1-u*.7)
    rg=np.abs(np.sqrt((X/1)**2+((Y)*2.7)**2)-r*1.15);an=np.clip(1-rg/7,0,1)*(1-u)+np.clip(1-np.abs(np.sqrt(X**2+(Y*2.7)**2)-r*.62)/4,0,1)*(1-u)*.7
    v=np.clip(co*.7+g*.75+lam*(.3+n*.6)+jato**.7*(.25+n*.95)+an*.8,0,1.1);c=rampa(v,['#000000','#04184a','#0c5ab0','#38b4f0','#b8f0ff','#ffffff']);a=np.clip(v*2.2,0,.94);
    return np.dstack([post(np.clip(c,0,1)),a])
def bolt(L,x0,y0,x1,y1,amp,w,f,r,prof=0):
    P=[(x0,y0),(x1,y1)]
    for _ in range(6):
        Q2=[P[0]]
        for a,b in zip(P,P[1:]):
            m=((a[0]+b[0])/2+(r.rand()-.5)*amp,(a[1]+b[1])/2+(r.rand()-.5)*amp*.5);Q2+=[m,b]
        P=Q2;amp*=.55
    for a,b in zip(P,P[1:]):L.append((*a,*b,f,w))
    if prof<3:
        for _ in range(3-prof):
            q=P[r.randint(8,len(P)-4)];an=(r.rand()-.5)*2.2+(math.pi/2 if y1>y0 else -math.pi/2);l=(28+r.rand()*46)/(prof+1);bolt(L,*q,q[0]+math.cos(an)*l,q[1]+math.sin(an)*l,l*.5,w*.5,f*.7,r,prof+1)
def raio(u):
    r=np.random.RandomState(int(u*N)*3+1);L=[];fo=(1,.75,1,.6,.95,.4,.8,.3,.6,.2,.4,.12,.2,.05)[min(13,int(u*N))]
    for i in range(3 if u<.6 else 1):bolt(L,CX+(r.rand()-.5)*120,-6,CX+(r.rand()-.5)*20,GY-16,70,3.4-i,fo,r)
    for i in range(7):a=i/7*TAU+r.rand();bolt(L,CX,GY-20,CX+math.cos(a)*(50+r.rand()*50),GY-8+math.sin(a)*24,26,1.5,fo*.8,r,2)
    g=riscos(L);gl=gaussian_filter(g,3)*1.8;g2=gaussian_filter(g,11)*3.2;flash=np.exp(-((X/46)**2+((Y-22)/40)**2))*fo*.9
    c=g[...,None]*hexc('#ffffff')*1.5+gl[...,None]*hexc('#ffe45c')+g2[...,None]*hexc('#8a4aff')*1.1+flash[...,None]*hexc('#ffe9a0');n=fbm(X*.06,yy*.06+u*4);fum=np.clip(np.exp(-((X/60)**2+((Y-10-u*30)/22)**2))*(n-.35)*2,0,1)*math.sin(u*math.pi)*.35;return luz(post(c+fum[...,None]*hexc('#8a6aff'),12))
def sombra(u):
    cy=GY-62;dx,dy=X,yy-cy;r=np.sqrt(dx*dx+dy*dy)+1e-3;a=np.arctan2(dy,dx);q=math.sin(min(1,u*1.2)*math.pi)**.7 if u<.84 else max(0,(1-u)/.16)*.5;Ra=78*q+1;tw=a*3/TAU+np.log(r+4)*1.25-u*3.2
    n=vn(np.cos(a)*3+tw*0+9,np.sin(a)*3+r*.03-u*4);fio=np.abs(((tw+n*.55)%1)-.5)*2;f2=np.abs(((tw*2+n*1.3)%1)-.5)*2;env=np.clip(1-r/(Ra*1.35),0,1)
    fil=np.clip(1-fio/.55,0,1)**1.3*np.clip(env*1.8,0,1)*1.7+np.clip(1-f2/.3,0,1)*env*1.2;nuc=np.clip((Ra*.5-r)/5,0,1);bor=np.clip(1-np.abs(r-Ra*.52)/4.5,0,1)*q
    c=rampa(np.clip(fil*.62,0,1),['#05010c','#2a0860','#7a1ad8','#c86aff','#ffe0ff']);c=c*(1-nuc[...,None])+hexc('#020006')*nuc[...,None];c+=bor[...,None]*hexc('#d88aff');A=np.clip(fil*1.1+env*1.15*q+nuc,0,1)
    # tres garras rasgam o fim
    k=(u-.32)/.3
    if 0<k<1.6:
        for i in range(3):
            s=np.clip((dx*.62+dy*.79)/78,-1,1);t=dx*.79-dy*.62-(i-1)*21-s*s*13;w=7.5*np.sqrt(np.clip(1-s*s,0,1))*(1 if k<1 else (1.6-k)/.6);m=np.clip((w-np.abs(t))/1.6,0,1)*(s<k*2-1);co=np.clip(1-np.abs(t)/np.maximum(w,.1),0,1)
            c=c*(1-m[...,None])+rampa(co,['#8a1ad8','#ff9aff','#ffffff'])*m[...,None];A=np.maximum(A,m)
    return np.dstack([post(np.clip(c,0,1)),A])
def luzf(u):
    k=math.sin(min(1,u*1.18)*math.pi)**.6 if u<.85 else (1-u)/.15*.4;w=44*k+1;n=vn(X*.16,yy*.012-u*6);n2=vn(X*.42+5,yy*.02-u*9);l=np.clip(1-np.abs(X)/(w*(.72+.5*n)),0,1)*(Y>-10)
    p=l**1.1*(.28+.85*n2)*1.35;halo=np.exp(-(X/(w*1.35))**2)*.26*k*np.clip((Y+14)/14,0,1);r=np.sqrt(X**2+(Y*2.8)**2);ch=np.zeros_like(X)
    for i,rr in enumerate((34,58,86)):ch+=np.clip(1-np.abs(r-rr*min(1,u*2.4))/3.2,0,1)*k
    a=np.arctan2(Y*2.8,X);ch+=np.clip(1-np.abs(r-72*min(1,u*2.4))/9,0,1)*(np.cos(a*16+u*9)>.3)*k*.8;L=[]
    for i in range(80):
        x=CX+(R0[i,0]-.5)*150;y=GY+6-((u*1.2+R0[i,1])%1)*215;L.append((x,y,x,y+5+R0[i,2]*9,k*R0[i,3]*1.3,1.4))
    g=riscos(L);raios=np.clip(np.cos(np.arctan2(yy+30,X)*26+u*2)*.5+.1,0,1)*np.exp(-(X/95)**2)*np.clip(1-Y/300,0,1)*.12*k
    v=p+halo+ch*.75+g+raios;c=rampa(np.clip(v*.72,0,1),['#000000','#6a3206','#e08a1a','#ffd24a','#fff6c0','#ffffff']);return luz(post(c+gaussian_filter(c,(8,8,0))*.45))
def choque(u):
    cy=GY-58;dx,dy=X,yy-cy;n=vn(np.arctan2(dy,dx)*3+9,u*5+0*X)-.5;r=np.sqrt(dx*dx+dy*dy)*(1+n*.12);c=np.zeros((H,W,3),np.float32);e=1-(1-u)**2.4
    for i,(k,co) in enumerate(((1,'#ffffff'),(.76,'#c8b8e8'),(.5,'#8a7ac0'))):
        R1=108*e*k;w=(15*(1-u)+1.5)*(1-i*.2);t=np.clip((r-(R1-w*1.8))/(w*1.8),0,1)*np.clip((R1+2-r)/2,0,1);c+=(t**2*(1-u))[...,None]*hexc(co)*1.3
    L=[]
    for i in range(90):
        a=R0[i,0]*TAU;v=(46+R0[i,1]*100)*e;k=9*(1-u);x=CX+math.cos(a)*v;y=cy+math.sin(a)*v;L.append((x,y,x+math.cos(a)*k,y+math.sin(a)*k,(1-u)*1.4,1.4))
    c+=riscos(L)[...,None]*hexc('#ffe9ff')
    for i in range(3): # meia-lua cortante
        k=u*2.6-i*.28
        if 0<k<1.5:
            an=(-.75,.62,-.15)[i];s=(dx*math.cos(an)+dy*math.sin(an))/92;t=-dx*math.sin(an)+dy*math.cos(an)-(1-s*s)*20*(-1)**i;w=13*np.sqrt(np.clip(1-s*s,0,1))*(1 if k<1 else (1.5-k)/.5);m=np.clip(1-np.abs(t)/np.maximum(w,.1),0,1)*(np.abs(s)<1)*(s<k*2-1);c+=(m**.8)[...,None]*hexc('#ffffff')*1.4+(gaussian_filter(m,5))[...,None]*hexc('#9a7aff')*.9
    fl=np.exp(-(r/34)**2)*max(0,1-u*3)*1.6;return luz(post(c+fl[...,None]))
mat('raizG','#160c0a','#4a3222','#a8845a','madeira',.9,.1);mat('espin','#3a1420','#a83a4a','#ffc8b0','liso',0,.4)
def raiz(u):
    k=min(1,u*2.6);k=1-(1-k)**2.5;so=max(0,(u-.72)/.28);q=Q(W*2/6.8,H*2/6.8,(H-GY)*2/6.8,'idle',u*.5,60)
    for i in range(9):
        r=R0[i];x=(i-4)*4.1+(r[0]-.5)*3;l=(40+r[1]*24)*(1-abs(i-4)*.05)*k
        if l<2:continue
        cur=(1 if x>0 else -1)*(.7+r[2]*1.3);P=q.tent((x*1.35,-1,r[3]*14-7),1.57-(x*.02),l,1.7+r[2]*1.1,'raizG',r[1]+u*.4,.5,11,cur=cur if x else 1.6)
        for j in range(2,10):
            a=P[j];b=P[j-1];an=math.atan2(a[1]-b[1],a[0]-b[0]);sd=1 if j%2 else -1;t=1-j/11;e=an+sd*1.35;q.cap((a[0],a[1],a[2]+.5),(a[0]+math.cos(e)*(2.2+3*t)*k,a[1]+math.sin(e)*(2.2+3*t)*k,a[2]+1),.75*t+.2,.06,'espin',.2)
    for i in range(16):r=R0[i+20];q.ell(((r[0]-.5)*42*min(1,u*3),-.5+r[1]*2,(r[2]-.5)*8),2.4*r[3]+.8,1.6*r[3]+.6,2,'raizG')
    f=q.fecha('#8aff5a').astype(np.float32)/255;f=f[:H,:W];
    if f.shape[:2]!=(H,W):
        o=np.zeros((H,W,4),np.float32);o[:f.shape[0],:f.shape[1]]=f;f=o
    n=fbm(X*.05,yy*.05);f[...,3]*=np.clip((n+1.05-so*2)/.12,0,1) if so else 1
    L=[]
    for i in range(60):
        r=R0[i+40];a=r[0]*math.pi;t=u*1.15;v=70+r[1]*150;x=CX+math.cos(a)*v*t;y=GY-math.sin(a)*v*t+150*t*t;L.append((x,y,x-math.cos(a)*5,y+4,(1-u)*1.2,2.4))
    g=riscos(L);po=np.clip(np.exp(-((X/(40+u*70))**2+((Y-6)/14)**2))*(fbm(X*.06,yy*.06+u*2)+.15)*1.3,0,1)*(1-u);ad=np.clip(g+po*.5,0,1)[...,None]*hexc('#a8e06a');A=np.maximum(f[...,3],np.clip(g+po*.55,0,1));c=f[...,:3]*(f[...,3:4]>.02)+ad*(1-f[...,3:4]);return np.dstack([np.clip(c/np.maximum(np.maximum(A,.3),.001)[...,None]*np.maximum(A,.3)[...,None],0,1),A])
R0=R.rand(400,4)
FX={'F':fogo,'G':agua,'R':raio,'S':sombra,'L':luzf,'N':raiz,'n':choque}
if __name__=='__main__':
    import os;o=sys.argv[1];os.makedirs(o,exist_ok=True);P=Image.new('RGB',(W*7,H*7),(38,58,56))
    for j,(k,f) in enumerate(FX.items()):
        im=Image.new('RGBA',(W*7,H*2))
        for i in range(N):
            q=Image.fromarray((np.clip(f((i+.5)/N),0,1)*255).astype(np.uint8));im.paste(q,(i%7*W,i//7*H))
            if i%2==0:P.paste(q,(i//2*W,j*H),q)
        im.save(f'{o}/fx_{"P" if k=="n" else k}.webp',quality=82,method=6,alpha_quality=88);print(k,os.path.getsize(f'{o}/fx_{"P" if k=="n" else k}.webp')//1000,'KB')
    P.save('/tmp/fx.png')
