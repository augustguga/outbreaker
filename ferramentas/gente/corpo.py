from malha import *
from PIL import Image
import json,re,os
RZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
# cor, textura, brilho
M0={'ink':('#1a0f22','chapado',0),'aco':('#a8a6b8','liso',3),'ouro':('#d8a43a','liso',3),'metal':('#9a9cb0','liso',1),'corda':('#efe6d0','chapado',0),'preto':('#2a2230','liso',2),
 'gui':('#b8242c','tampo',2),'guiB':('#ece2cc','liso',0),'braco':('#7a4a2c','madeira',1),'escala':('#3a241e','liso',0),'marfim':('#efe2c0','chapado',0),'boca':('#1c0e12','chapado',0),
 'vio':('#cf8a40','tampo',0),'vioL':('#7a4222','madeira',1),'uke':('#dfa860','tampo',0),'ukeL':('#9a5e30','madeira',1),'correia':('#4a2c20','couro',0),
 'pele_t':('#efe4cc','liso',0),'casco':('#8a1f2c','liso',2),'aro':('#c8c2cc','liso',3),'prato':('#d8a838','liso',3),'baq':('#dcc08a','liso',0)}
GENTE={
 # mullet e oculos: jaqueta de couro
 'mul':dict(cab='gu',w=1,skin='#f0b98e',cz=1.0,cores=[dict(jaq='#3a3244',cam='#8a2634',cal='#4a6a94',bot='#a8323a',det='#c8c2cc'),dict(jaq='#6a4028',cam='#d8ccb0',cal='#3c4258',bot='#4a4048',det='#d8a43a'),dict(jaq='#3e5444',cam='#2a2636',cal='#7a6a58',bot='#c87a2e',det='#c8c2cc')]),
 # careca barbudo: colete de pele e bracos tatuados
 'car':dict(cab='n0',w=1.27,skin='#dc9a70',cz=1.1,cores=[dict(jaq='#6e3e28',cam='#4c4656',cal='#4a3a34',bot='#3c2a24',det='#a88a64'),dict(jaq='#4a4854',cam='#7a2a2c',cal='#38344a',bot='#5a3c2a',det='#c8c0b4'),dict(jaq='#3c5a44',cam='#a88a58',cal='#4c3c30',bot='#3a3038',det='#8a6a4a')]),
 # loiro: casaco comprido e cachecol
 'loi':dict(cab='d2',w=1.02,skin='#eebc8a',cz=1.12,cores=[dict(jaq='#5c6844',cam='#c8b48a',cal='#4a4450',bot='#5a3a26',det='#d09434'),dict(jaq='#7a2a34',cam='#d8d0c0',cal='#38344a',bot='#3a2a2a',det='#4a7a8a'),dict(jaq='#34466c',cam='#c0a47a',cal='#54483e',bot='#4a3028',det='#b83a34')]),
 # moreno de cabelo curto: camisa dobrada, colete e lenco
 'mor':dict(cab='d0',w=.97,skin='#dca070',cz=1.1,cores=[dict(jaq='#34507a',cam='#e6dcc6',cal='#5a4434',bot='#4a2e22',det='#d4662c'),dict(jaq='#7c3038',cam='#d8c8a4',cal='#3a3a4a',bot='#3a2a2a',det='#d8a43a'),dict(jaq='#4a6a48',cam='#e6dcc6',cal='#4c4250',bot='#5a3a26',det='#8a3a8a')])}
# moradores: v0 a v13. corpo = de quem e o molde; vest = vestido ate o tornozelo; av = avental
def _m(cab,corpo,skin,cz,c0,c1,w=None,**k):
    f=lambda c:dict(zip(('jaq','cam','cal','bot','det'),c.split()));return dict(cab=cab,corpo=corpo,skin=skin,cz=cz,w=w or {'mor':.97,'loi':1.0,'car':1.2}[corpo],cores=[f(c0),f(c1)],**k)
MORA={
 'v0':_m('n4','loi','#dca888',1.02,'#5a3a5e #cbb890 #3a3040 #3a2a26 #8a6a8a','#4a5a4e #d8ccb0 #3a3640 #3a2a26 #a85a3a',vest=1),
 'v1':_m('n1','loi','#d8a080',1.02,'#5c5a66 #c8b890 #3e3a44 #3c2c26 #7a3a34','#4e4030 #d0c4a4 #3a3438 #3a2a24 #5a6a7a'),
 'v2':_m('n6','mor','#dc9c74',1.02,'#6a4a30 #d8c8a4 #4a3c36 #3c2a22 #a83a2c','#3e5a50 #e0d0ac #4a4048 #3c2a22 #c88a34',av='#c8b48c',w=1.06),
 'v3':_m('n7','loi','#96583a',1.0,'#b8802e #e6d4a8 #4a3440 #4a2e24 #9a3a34','#7a2e3a #e0c898 #3e3040 #4a2e24 #d0a040',vest=1,av='#e4d8bc'),
 'v4':_m('n9','loi','#e4ac8c',1.0,'#3e6248 #e4d8b8 #3c3440 #4a3026 #c89a4a','#4a4e7a #e0d4c0 #3c3440 #4a3026 #b85a4a',vest=1),
 'v5':_m('n5','mor','#d89a74',1.0,'#3a3648 #a89c90 #34303c #2c2226 #6a2a3a','#54382e #c8b48c #3a343a #2c2226 #4a6a6e'),
 'v6':_m('n3','mor','#8e5438',1.02,'#7a5a2c #dccca4 #4a4038 #3c2a22 #3a6a6a','#4a3a5a #d4c4a0 #3e3a40 #3c2a22 #c87a30'),
 'v7':_m('g1','loi','#eec0a0',1.1,'#2e6a66 #dccfae #3a3644 #4a3226 #2e6a66','#6a3440 #dccfae #3a3644 #4a3226 #6a3440',vest=1),
 'v8':_m('n8','car','#e0a484',1.02,'#4a4a56 #6a2a2c #3a3640 #32282a #9a8a78','#5a3a28 #3e4a5a #3c3436 #32282a #b0a088',w=1.12),
 'v9':_m('g2','mor','#7e4a40',1.1,'#8a3a34 #e2d6ba #40384a #3a2a26 #d0a048','#3a5870 #e2d6ba #44383c #3a2a26 #c8c0b0'),
 'v10':_m('d3','loi','#e4b490',1.1,'#6e5a7a #e0d4b8 #3a3444 #40302c #c8a060','#8a5a3a #e6dabc #3a3444 #40302c #5a7a6a',vest=1),
 'v11':_m('d1','loi','#d89c76',1.08,'#a84a34 #eadcb8 #463844 #4a3026 #d8a848','#3a6a7a #eadcb8 #463844 #4a3026 #d87a3a',vest=1,av='#e8dcc0'),
 'v12':_m('g0','mor','#e4b08c',1.1,'#5a6a3a #dcd0ac #4e4238 #402e26 #b8502c','#6a4a5a #dcd0ac #40404c #402e26 #4a7a6a'),
 'v13':_m('g3','loi','#8e5a50',1.1,'#d8d0c0 #8a9aa0 #4a4450 #403030 #4a8a86','#48405e #c8bca8 #3a3444 #403030 #a88ac8',vest=1)}
# Osric Breu: o guia. Manto preto ate o chao, pele sem sol
MORA['v14']=_m('os','loi','#c4a89c',1.06,'#1e1a28 #3a2230 #1a1620 #16121a #5a1c30','#1e1a28 #3a2230 #1a1620 #16121a #5a1c30',w=1.04,vest=1)
GENTE.update(MORA);CABC={'d0':(112,66,44),'g0':(74,62,60),'d1':(104,58,36),'d3':(70,48,42),'n5':(78,58,50),'n7':(58,40,36),'n3':(60,46,42)}
_H=json.loads(re.search(r'const HEADS=(\{.*?\});?\s*$',open(RZ+'js/heads.js').read(),re.S|re.M).group(1));_I=Image.open(RZ+'assets/heads.webp').convert('RGBA')
def cabeca(k,v,z,gira=0):
    """rosto desenhado -> grade de pixels do corpo. devolve rgb, alfa e o ponto do pescoco"""
    os_=k=='os';k='n5' if os_ else k
    q=_H[k+v];im=_I.crop((q[0],q[1],q[0]+q[2],q[1]+q[3]))
    if os_: # sem sol e sem sono: pele cinzenta, mechas brancas, olheiras
        A=np.asarray(im,float).copy();r,g,b=A[...,0],A[...,1],A[...,2];l=.3*r+.59*g+.11*b;pe=np.clip((r-b-20)/40,0,1)*np.clip((l-80)/40,0,1);al=np.stack([l*.62+82,l*.55+76,l*.56+80],-1);A[...,:3]=A[...,:3]*(1-pe[...,None])+np.clip(al,0,240)*pe[...,None]
        cb=np.clip((95-l)/30,0,1)*(A[...,3]>60);H_,W_=l.shape;xx=np.arange(W_)[None,:]/W_;yy=np.arange(H_)[:,None]/H_;on=.028*np.sin(yy*7+1);me=((np.abs(xx-.2-on)<.012+.02*yy)|((v!='r')&(np.abs(xx-.79-on)<.008+.016*yy)))*cb*np.clip(yy*4,0,1);A[...,:3]=A[...,:3]*(1-.75*me[...,None])+np.array([176,170,186.])*.75*me[...,None];A[...,:3]=np.where((cb*(1-me))[...,None]>.5,A[...,:3]*np.array([.8,.72,.86]),A[...,:3]);im=Image.fromarray(np.clip(A,0,255).astype(np.uint8))
    elif k in CABC: # cabelo e olhos castanhos no lugar do roxo
        A=np.asarray(im,float).copy();r,g,b=A[...,0],A[...,1],A[...,2];l=.3*r+.59*g+.11*b;m=np.clip((b-g*.98)/18,0,1)*np.clip((175-l)/50,0,1);t=np.clip(l/95,0,1.5)[...,None];alvo=np.array(CABC[k],float)*t*.95+np.array([16,8,8.]);A[...,:3]=A[...,:3]*(1-m[...,None])+np.clip(alvo,0,255)*m[...,None];im=Image.fromarray(A.astype(np.uint8))
    if k=='d2' and v=='r': # o recorte original terminava no meio do queixo: completa o maxilar
        A=np.zeros((65,56,4),np.uint8);A[:60]=np.asarray(im);A[53:60,:17,3]=0
        for y in range(54,60):A[y,:17+(y-53)*2,3]=0
        for r in range(3):x0,x1=30+r*3,43-r*2;A[60+r,x0:x1]=A[58,x0:x1];A[60+r,x0:x1,:3]=(232,150,112)
        for y,x0,x1 in((63,37,40),(62,33,37),(62,39,41),(61,30,34),(61,41,43),(60,28,31),(60,43,44)):A[y,x0:x1]=(70,26,34,255)
        im=Image.fromarray(A)
    ax,ay=q[4]*q[6],q[5]*q[6];f=.186/q[6]*D*z
    pad=int(max(im.size)*.3);b=Image.new('RGBA',(im.width+2*pad,im.height+2*pad));b.paste(im,(pad,pad));a=np.asarray(b,float).copy();a[...,:3]*=a[...,3:]/255
    b=Image.fromarray(np.clip(a,0,255).astype(np.uint8));cx,cy=ax+pad,ay+pad
    if gira:b=b.rotate(math.degrees(gira),Image.BICUBIC,center=(cx,cy))
    w,h=max(1,round(b.width*f)),max(1,round(b.height*f));a=np.asarray(b.resize((w,h),Image.LANCZOS if f<.8 else Image.BICUBIC),float)/255;al=a[...,3];rgb=np.clip(a[...,:3]/np.maximum(al,.02)[...,None],0,1)
    m1=(al>.3)[...,None];s=gaussian_filter(rgb*m1,(.8,.8,0))/np.maximum(gaussian_filter(m1.astype(float),(.8,.8,0)),.05);rgb=np.where(m1,rgb,s);rgb=np.clip(rgb+(rgb-s)*.7,0,1);return rgb,al>.5,cx*w/b.width,cy*h/b.height
def paleta(rgb,mk,n=22):
    im=Image.fromarray((rgb*255).astype(np.uint8));px=np.asarray(im)[mk];P=Image.fromarray(px[None]).quantize(n,Image.MEDIANCUT,dither=Image.NONE);pal=np.array(P.getpalette()[:n*3],float).reshape(-1,3)/255
    return pal[((rgb[...,None,:]-pal)**2).sum(-1).argmin(-1)]
def ik(a,b,l1,l2,polo):
    d=b-a;L=np.linalg.norm(d);m=(l1+l2)*.999
    if L>m:b=a+d*m/L;d=b-a;L=m
    u=un(d);x=(l1*l1-l2*l2+L*L)/(2*L);h=math.sqrt(max(0,l1*l1-x*x));p=polo-u*(polo@u);return a+u*x+un(p)*h,b
def mao(c,o,f,n,cur,lado,mt,ab=0,k=None,r=1.0):
    """o centro da palma, f direcao dos dedos, n para onde a palma olha, cur quanto fecha"""
    f=un(f);n=un(n-f*(n@f));s=np.cross(n,f)*lado;k=k or c.parte();c.ell(o,(1.12*r,1.25*r,.68*r),mt,k,np.stack([s,f,n],1),9)
    for i in range(4):
        x=(i-1.5)*.62*r;p=o+s*x+f*(.95-.12*abs(i-1.3))*r;a1=cur*.9+(i*.05);d1=un(f*math.cos(a1)+n*math.sin(a1)+s*(i-1.5)*ab);p1=p+d1*1.0*r;a2=a1+cur*1.0;d2=un(f*math.cos(a2)+n*math.sin(a2));p2=p1+d2*.85*r;kk=c.parte();c.tubo([p,p1,p2],[.43*r,.41*r,.3*r],mt,kk,n=8)
    q=o-s*.75*r+f*.0;t=un(-s*.75+f*.6+n*.75*min(1,cur+.3));kk=c.parte();c.tubo([q,q+t*.95*r,q+un(t+f*.5+n*.5*cur)*1.75*r],[.5*r,.46*r,.32*r],mt,kk,n=8)
class P:
    """pose. tudo tem um valor neutro"""
    def __init__(s,**a):
        s.h=0;s.hx=0;s.hz=0;s.ln=.03;s.ro=0;s.tw=0;s.pe=[V(2.0,0,.2),V(-2.0,0,.2)];s.gp=[0,0];s.vp=[.16,.16];s.mao=[None,None];s.cot=[None,None];s.cur=[.55,.55];s.cab=0;s.cy=0;s.inst=None;s.uso=0;s.st=0;s.nk=0;s.dl=0;s.dr=0;s.saia=V(0,0,0);s.senta=0;s.joe=[None,None];s.fer=None
        for k,v in a.items():setattr(s,k,v)
def corpo(nome,cor,p,vista):
    G=GENTE[nome];C=G['cores'][cor];w=G['w'];c=Cena();nome=G.get('corpo',nome);mats={**M0,'pele':(G['skin'],'liso',0),**{k:(v,{'jaq':'couro','cal':'jeans','bot':'couro'}.get(k,'liso'),{'jaq':1,'bot':1,'det':2 if nome=='mul' else 0}.get(k,0)) for k,v in C.items()}}
    if nome=='mor':mats['jaq']=(C['jaq'],'liso',0)
    if nome=='loi':mats['jaq']=(C['jaq'],'liso',0);mats['det']=(C['det'],'la',0);mats['cal']=(C['cal'],'liso',0)
    if nome=='car':mats['det']=(C['det'],'pelo',0);mats['cal']=(C['cal'],'liso',0)
    mats['av']=(G.get('av','#ccb890'),'liso',0);mats['tat']=('#4a3c58','chapado',0);mats['sola']=('#e4dccb' if nome=='mul' else '#241a20','liso',0);mats['joelho']=('#8fa6c4','jeans',0)
    HY=15.4;pel=V(p.hx,HY+p.h,p.hz);RT=ry(p.tw)@rz(p.ro)@rx(p.ln);T=lambda x,y,z:pel+RT@V(x,y,z);RP=ry(p.tw*.4)@rz(p.ro*.3)
    # ---- pernas
    joe=[]
    for i,sd in enumerate((1,-1)):
        f=p.pe[i];hp=pel+RP@V(sd*1.75*w,-.2,0);an=V(f[0],f[1]+2.1,f[2])+V(0,math.sin(max(0,p.gp[i]))*1.7,-math.sin(p.gp[i])*1.2);pol=p.joe[i] if p.joe[i] is not None else V(sd*.22,0,1);jo,an=ik(hp,an,6.9,6.7,pol);joe+=[jo,mix(hp,jo,.5),mix(jo,an,.4)];k=c.parte();fat=(1 if nome!='car' else 1.18)
        c.tubo([hp+V(0,.8,0),mix(hp,jo,.35),mix(hp,jo,.8),jo,mix(jo,an,.3),mix(jo,an,.75),an],[2.35*fat,2.3*fat,1.85*fat,1.75*fat,1.8*fat,1.6*fat,1.5*fat],'cal',k,ref=(1,0,0),n=16)
        if nome=='mul':
            q=un(np.cross(jo-hp,V(1,0,0)));q=q if q[2]>0 else -q;c.ell(jo+q*1.25,(1.0,.75,.7),'joelho',c.parte(),np.stack([V(1,0,0),un(jo-hp),q],1),8)
        # bota: cano, peito do pe e sola
        a=p.gp[i];Rf=ry(p.vp[i]*sd)@rx(a);O=an;cano={'mul':2.0,'car':4.2,'loi':5.4,'mor':2.8}[nome];u=un(jo-an);kb=c.parte();e=1.12 if nome=='car' else 1
        c.tubo([an+u*cano,an+u*cano*.5,an,an-V(0,.7,0)],[1.98*e,1.85*e,1.8*e,1.75*e],'bot',kb,ref=(1,0,0),n=14)
        g=lambda x,y,z:O+Rf@V(x,y,z);c.tubo([g(0,-.95,-1.5),g(0,-.6,-.6),g(0,-.72,1.2),g(0,-1.0,2.7),g(0,-1.15,3.9)],[(1.2*e,1.0),(1.62*e,1.35),(1.7*e,1.2),(1.6*e,.95),(1.0*e,.7)],'bot',kb,ref=(0,1,0),n=14)
        s0=[(math.cos(t)*1.72*e*(1 if math.sin(t)>0 else .86),math.sin(t)*2.85+1.05) for t in np.linspace(0,TAU,16,endpoint=False)];c.placa(s0,.75,g(0,-1.85,0),np.stack([Rf@V(1,0,0),Rf@V(0,0,1),Rf@V(0,-1,0)],1),'sola','sola')
        if nome=='car':c.tubo([an+u*(cano+.5),an+u*(cano-1.1)],[2.45,2.4],'det',c.parte(),ref=(1,0,0),n=14)
        if nome in('mor','loi'):c.tubo([an+u*(cano+.15),an+u*(cano-.55)],[2.12,2.12],'bot',c.parte(),ref=(1,0,0),n=14)
        if nome=='mul':
            for t in(0,.75,1.5):q=g(0,.35-t*.32,.95+t);c.caixa(q,np.stack([Rf@V(1,0,0),Rf@V(0,0,1),Rf@V(0,1,0)],1),(1.7,.32,.5),'sola',c.parte())
    # ---- tronco. aneis: altura, meia largura, frente, costas
    bar=.9 if nome=='car' else 0
    AN=[(-2.1,2.7,1.9,2.0),(-.6,3.25,2.2,2.35),(1.2,3.1,2.1+bar*.7,2.1),(3.2,2.95,2.05+bar,1.95),(6,3.45,2.45+bar*.6,2.25),(8.6,4.0,2.5,2.35),(10.4,3.7,2.1,2.1),(11.5,2.2,1.5,1.6),(12.3,1.45,1.3,1.35)]
    def anel(y,lx,zf,zt,a0=0,a1=TAU,n=24,inc=0,dz=0):
        t=np.linspace(a0,a1,n+1);x=np.sin(t)*(lx*w+inc);z=np.cos(t);z=np.where(z>0,z*(zf*(.5+.5*w)+inc),z*(zt*(.5+.5*w)+inc));return np.array([T(a,y,b+dz) for a,b in zip(x,z)])
    def loft(L,m,a0=0,a1=TAU,inc=0,k=None,n=24):
        G=np.array([anel(*q,a0,a1,n,inc) for q in L]);ce=np.array([[T(0,q[0],0)] for q in L]);uv=np.stack(np.meshgrid([q[0] for q in L],np.linspace(a0,a1,n+1)*3,indexing='ij'),-1);return c.grade(G,m,k,ce,uv)
    loft(AN[:3],'cal',inc=.05);loft(AN[2:],'cam')
    cin=[(.75,3.12,2.15+bar*.6,2.12),(1.75,3.1,2.18+bar*.75,2.1)];loft(cin,'correia',inc=.28);c.caixa(T(0,1.25,2.6*(.5+.5*w)+bar*.72),RT,(1.5 if nome!='car' else 2.2,1.25 if nome!='car' else 1.7,.35),'ouro')
    ab=lambda g:(math.radians(g),TAU-math.radians(g)) # abertura da frente
    X=lambda y0,y1:[(y0,)+tuple(np.interp(y0,[a[0] for a in AN],[a[i] for a in AN]) for i in(1,2,3))]+[a for a in AN if y0+.3<a[0]<y1-.3]+[(y1,)+tuple(np.interp(y1,[a[0] for a in AN],[a[i] for a in AN]) for i in(1,2,3))]
    sx=p.saia
    def saia(y1,ab0,lg,m,inc,onda=0):
        L=[];
        for t in np.linspace(0,1,7):
            y=1.4-(1.4-y1)*t;q=anel(y,3.1+lg*t,2.35+lg*1.15*t+bar*.5,2.15+lg*.9*t,*ab(ab0+4*t),28,inc);an=np.linspace(*ab(ab0+4*t),29);q=q+sx*(t**1.4)+np.outer(np.sin(an*3+onda)*.32*t,V(0,0,1))+np.outer(np.cos(an*4)*.22*t,V(1,0,0))
            if joe:
                for j in joe:
                    dz=q-j;al=np.abs(dz[:,0])<2.6;al&=np.abs(q[:,1]-j[1])<4.5;q[:,2]=np.where(al&(q[:,2]>pel[2])&(q[:,2]<j[2]+2.4),j[2]+2.4,q[:,2]);q[:,2]=np.where(al&(q[:,2]<pel[2])&(q[:,2]>j[2]-2.4),j[2]-2.4,q[:,2])
            L.append(q)
        G=np.array(L);G[1:]=gaussian_filter(G,(.8,1.7,0),mode='nearest')[1:]*.85+G[1:]*.15;c.grade(G,m,c.parte(),np.array([[T(0,1.4-(1.4-y1)*t,0)+sx*t**1.4] for t in np.linspace(0,1,7)]))
    def gola(y,a0,h,r,m,inc=.4):
        G=np.array([anel(y,2.6,1.75,1.8,*ab(a0),20,inc),anel(y+h*.6,2.35,1.75,1.9,*ab(a0-4),20,inc+r*.6),anel(y+h,2.5,1.9,2.1,*ab(a0-6),20,inc+r)]);c.grade(G,m,c.parte(),np.array([[T(0,y,0)]]*3))
    fr=lambda y:np.interp(y,[a[0] for a in AN],[a[2] for a in AN])*(.5+.5*w)
    def lapela(sd,pts,m,z=.55):
        c.placa(curva([(x*sd,y) for x,y in pts],3) if 0 else [(x*sd,y) for x,y in pts][::sd],.28,T(0,0,2.45*(.5+.5*w)+z),RT,m)
    if nome=='mul':
        loft(X(.4,11.3),'jaq',*ab(27),inc=.45);loft(X(-.3,.9),'jaq',*ab(25),inc=.62)
        for sd in(1,-1):lapela(sd,[(1.0,10.9),(2.9,10.3),(3.2,8.6),(1.55,6.0)],'jaq',.42)
        gola(10.5,40,1.9,.35,'jaq')
        for sd in(1,-1):
            for i in range(3):q=T(sd*(2.6+i*.75)*w,11.35-i*.42,.9);c.ell(q,(.3,.3,.3),'det',c.parte(),n=6)
            c.tubo([T(sd*1.72*w,.6,2.55),T(sd*1.5*w,4,2.75),T(sd*1.35*w,6,2.95)],[.13]*3,'det',n=6);c.tubo([T(sd*2.2*w,3.2,2.45),T(sd*3.0*w,3.9,1.95)],[.14,.14],'det',n=6)
        # raio na camiseta e corrente no cinto
        c.placa([(-.2,8.6),(.95,8.6),(.35,7.2),(1.0,7.2),(-.5,4.9),(-.05,6.5),(-.8,6.5)],.2,T(0,0,fr(7)+.12),RT,'marfim')
        c.tubo([T(-1.7,.9,2.5),T(-2.6,-1.6,2.6),T(-3.5,-1.4,1.6),T(-3.6,.8,.7)],[.17]*4,'aco',n=6)
    if nome=='car':
        loft(X(-.8,11.2),'jaq',*ab(33),inc=.5)
        c.tubo([T(-2.6,3.4,3.35),T(-2.1,8.4,3.1),T(-3.2,11.3,1.5),T(-1.8,12.2,-1.6),T(1.8,12.2,-1.6),T(3.2,11.3,1.5),T(2.1,8.4,3.1),T(2.6,3.4,3.35)],[(.55,.55),(1.05,.8),(1.55,1.1),(1.5,1.2),(1.5,1.2),(1.55,1.1),(1.05,.8),(.55,.55)],'det',n=12)
        saia(-3.0,33,.5,'jaq',.5)
        c.tubo([T(-1.5,10.6,2.4),T(0,8.2,3.35),T(1.5,10.6,2.4)],[.16]*3,'correia',n=6);q=T(0,7.7,3.55);c.placa([(-.35,.8),(.35,.8),(.55,-.2),(0,-1.4),(-.55,-.2)],.4,q,RT,'marfim')
        for sd in(1,-1):c.ell(T(sd*3.6,.7,2.2),(1.25,1.4,.8),'correia',c.parte(),RT,9)
    if nome=='loi':
        loft(X(.6,11.3),'jaq',*ab(19),inc=.5);(saia(-11.6,1,2.5,'jaq',.5),loft(X(.6,10.6),'jaq',*ab(3),inc=.42)) if G.get('vest') else saia(-6.9,13,1.7,'jaq',.55);loft([(1.0,3.12,2.15,2.12),(1.9,3.1,2.15,2.1)],'correia',inc=.75);c.caixa(T(0,1.45,3.0),RT,(1.5,1.3,.4),'ouro')
        for sd in(1,-1):
            lapela(sd,[(.75,10.6),(2.7,10.4),(2.9,8.9),(1.05,6.6)],'jaq',.5)
            for i in range(3):c.ell(T(sd*1.55,7.0-i*1.75,2.95-i*.12),(.32,.32,.25),'ouro',c.parte(),n=6)
        # cachecol: volta no pescoco e ponta caindo
        L=np.linspace(0,TAU,15);c.tubo([T(math.sin(a)*2.35,11.7+.35*math.cos(a*2),math.cos(a)*2.05+.15) for a in L],[(1.05,.95)]*15,'det',n=12,pontas=0);c.tubo([T(.9,11.2,2.6),T(1.5,9.4,3.15),T(1.75,7,3.35)+sx*.2,T(1.7,4.6,3.2)+sx*.4],[(.6,1.0),(.42,1.15),(.4,1.25),(.35,1.3)],'det',ref=(0,0,1),n=10)
        c.caixa(T(-3.1,.2,1.9),RT@ry(-.5),(2.0,1.9,1.1),'correia');c.caixa(T(-3.15,.75,2.25),RT@ry(-.5),(2.1,.8,.9),'correia')
    if nome=='mor':
        loft(X(.2,10.7),'jaq',*ab(17),inc=.35);loft(X(-1.0,.6),'jaq',*ab(24),inc=.5)
        for i in range(4):c.ell(T(.95,7.2-i*1.75,2.92-abs(i-1.5)*.08),(.28,.28,.22),'ouro',c.parte(),n=6)
        gola(10.7,24,1.2,.35,'cam',.25);L=np.linspace(0,TAU,13);c.tubo([T(math.sin(a)*1.95,11.55-.35*math.cos(a),math.cos(a)*1.8+.15) for a in L],[(.6,.6)]*13,'det',n=10,pontas=0)
        c.placa([(-1.5,.3),(1.5,.3),(.25,-2.7),(-.25,-2.7)],.35,T(0,11.2,2.35),RT@rx(-.12),'det');c.ell(T(0,11.0,2.75),(.6,.5,.45),'det',c.parte(),RT,8)
        c.tubo([T(-.9,4.6,2.75),T(-1.8,3.9,2.8),T(-2.7,4.9,2.3)],[.13]*3,'ouro',n=6)
    if G.get('av'):
        A=np.linspace(-.82,.82,15);L=[]
        for y in np.linspace(7.4,-6.2 if G.get('vest') else -3.4,9):
            lx,zf=np.interp(y,[a[0] for a in AN],[a[1] for a in AN]),np.interp(y,[a[0] for a in AN],[a[2] for a in AN]);b=max(0,1.4-y);ex=.72+(b*.33 if G.get('vest') else b*.16);e=(.62 if y>4 else 1);q=np.array([T(math.sin(a*e)*(lx*w+ex),y,math.cos(a*e)*(zf*(.5+.5*w)+ex)+.12) for a in A])
            for j in joe:
                al=(np.abs(q[:,0]-j[0])<2.8)&(np.abs(q[:,1]-j[1])<4.8);q[:,2]=np.where(al&(q[:,2]<j[2]+2.7),j[2]+2.7,q[:,2])
            L.append(q+(sx*(b/8)**1.4 if b else 0))
        c.grade(np.array(L),'av',c.parte(),np.array([[T(0,y,0)] for y in np.linspace(7.4,-6,9)]));loft([(1.1,3.12,2.15,2.12),(1.7,3.1,2.18,2.1)],'av',inc=.95)
    # ---- instrumento e bracos
    omb=[T(4.35*w,9.7,0),T(-4.35*w,9.7,0)];alvo=list(p.mao);pal=[None,None];dd=[None,None];cur=list(p.cur)
    if p.inst and p.inst!='d':
        if p.uso:F=violao(c,p,T,RT,w,p.inst);pal,dd,alvo=F['n'],F['f'],F['o'];cur=F['c']
        else:costas(c,p,T,RT,w,p.inst)
    if p.inst=='d' and not p.uso:costas(c,p,T,RT,w,'d')
    for i,sd in enumerate((1,-1)):
        a=alvo[i]
        if getattr(p,'maoW',None):a=np.asarray(p.maoW[i],float);f_=p.baq[i];dd[i]=un(np.cross(f_,V(0,1,.2))*-sd+V(0,-.1,.35)) if 0 else un(V(-sd*.55,-.15,.8));pal[i]=V(-sd*.35,-.9,-.1)
        elif a is None:a=omb[i]+V(sd*1.1,-10.4,.9)
        elif not(p.uso and p.inst!='d'):a=omb[i]+np.asarray(a,float)
        f=dd[i];n=pal[i];pol=p.cot[i] if p.cot[i] is not None else V(sd*.75,-.25,-.85)
        pul=a-un(f)*1.5 if f is not None else a;co,pu=ik(omb[i],pul,5.9,5.6,un(pol));fb=1.22 if nome=='car' else 1;k=c.parte();ks=c.parte()
        if f is None:f=un(un(pu-co)+V(0,-.15,.1));n=V(-sd,0,.15);a=pu+f*1.25
        mg={'mul':1.0,'car':0,'loi':1.0,'mor':.42}[nome];ms={'mul':'jaq','car':'pele','loi':'jaq','mor':'cam'}[nome]
        pt=[omb[i],mix(omb[i],co,.45),co,mix(co,pu,.4),pu];R=[1.75*fb,1.6*fb,1.4*fb,1.42*fb,1.02*fb]
        c.tubo(pt,[r*.98 for r in R],'pele',k,ref=(0,.3,1),n=14)
        if mg:
            g=.38;e=[omb[i]+V(-sd*.5,.25,0),mix(omb[i],co,.2),mix(omb[i],co,.65),co]+([mix(co,pu,.4),mix(co,pu,.93)] if mg==1 else [mix(co,pu,.12)]);r=[1.9,2.05,1.8,1.75]+([1.72,1.5] if mg==1 else [1.7]);c.tubo(e,[q*fb for q in r],ms,ks,ref=(0,.3,1),n=16)
            if mg==1:c.tubo([mix(co,pu,.78),mix(co,pu,.98)],[1.75,1.72],ms,c.parte(),ref=(0,.3,1),n=14)
            else:c.tubo([mix(co,pu,.0),mix(co,pu,.17)],[1.95,1.92],ms,c.parte(),ref=(0,.3,1),n=14)
        if nome=='car':
            c.ell(omb[i]+V(sd*.2,.5,0),(2.1,1.5,1.9),'det',c.parte(),n=10)
            for t in(.38,.56,.74):q=mix(omb[i],co,t);c.tubo([mix(omb[i],co,t-.035),mix(omb[i],co,t+.035)],[1.62*fb]*2,'tat',k,ref=(0,.3,1),n=14)
            c.tubo([mix(co,pu,.42),mix(co,pu,.92)],[1.55*fb,1.32*fb],'correia',c.parte(),ref=(0,.3,1),n=14)
        if nome=='mul' and i==1:c.tubo([mix(co,pu,.99),pu+f*.1],[1.2,1.2],'preto',c.parte(),n=12)
        mt='pele';mao(c,a,f,n,cur[i],sd,mt,r=1.12*(1.1 if nome=='car' else 1))
        if nome=='loi':kk=c.parte();c.tubo([a-un(f)*1.1,a+un(f)*.35],[(1.35,1.0),(1.42,1.02)],'correia',kk,ref=n,n=12)
        p.palma=getattr(p,'palma',{});p.palma[i]=(a,f,n)
    if p.inst=='d' and p.uso:bateria(c,p,T)
    # pescoco
    c.tubo([T(0,10.8,-.1),T(0,14.2,.3)],[1.55*(1.15 if nome=='car' else 1),1.45*(1.15 if nome=='car' else 1)],'pele',c.parte(),n=12)
    return c,mats,T(0,12.6+p.cy,.35)
def B3(x,n): # colunas: comprimento do braco, lado, frente do tampo
    x=un(x);n=un(n-x*(n@x));return np.stack([x,np.cross(n,x),n],1)
CORPO_V=curva([(-6.2,0),(-5.6,-2.9),(-3.4,-3.7),(-1.1,-2.75),(1.2,-2.85),(2.7,-1.9),(2.95,0),(2.7,1.9),(1.2,2.85),(-1.1,2.75),(-3.4,3.7),(-5.6,2.9)],4)
CORPO_G=curva([(-5.3,.2),(-5.1,-2.6),(-3.0,-3.45),(-.9,-2.35),(1.0,-2.75),(2.9,-3.3),(3.0,-2.2),(1.9,-1.0),(2.2,.9),(3.6,2.4),(3.1,3.35),(.9,2.65),(-1.0,2.3),(-3.1,3.35),(-5.0,2.7)],4)
def pecas(c,o,B,I,e=1.0):
    """monta o instrumento com a origem na boca do tampo"""
    g=lambda x,y,z:o+B@V(x*e,y*e,z*e)
    if I=='g':
        c.placa(CORPO_G*e,1.15*e,o,B,'gui');c.placa(curva([(-1.9,-1.9),(.9,-1.9),(1.7,-.6),(1.5,1.2),(-.6,1.7),(-2.4,1.2)],3)*e,.14,g(0,0,.62),B,'guiB')
        for x in(-1.9,-.3,1.1):c.caixa(g(x,0,.75),B,(.62*e,1.7*e,.3),'preto')
        c.caixa(g(-3.2,0,.72),B,(.7*e,1.8*e,.35),'aco')
        for q in((-3.4,-2.2),(-2.4,-2.6)):c.ell(g(*q,.75),(.34,.34,.3),'ouro',c.parte(),n=6)
        nc,na,zz=2.0,14.2,.35
    else:
        c.placa(CORPO_V*e,2.1*e,o-B[:,2]*.2*e,B,'vio' if I=='a' else 'uke','vioL' if I=='a' else 'ukeL')
        t=np.linspace(0,TAU,17)[:-1];c.placa(np.stack([np.cos(t),np.sin(t)],1)*1.5*e,.12,g(0,0,.88),B,'marfim' if I=='u' else 'vioL');c.placa(np.stack([np.cos(t),np.sin(t)],1)*1.15*e,.14,g(0,0,.93),B,'boca');c.caixa(g(-3.5,0,.95),B,(.7*e,2.5*e,.4),'escala');nc,na,zz=2.7,13.6 if I=='a' else 12.4,.62
    c.caixa(g((nc+na)/2,0,zz-.15),B,((na-nc)*e,1.15*e,.8*e),'braco');c.caixa(g((nc+na)/2-.5,0,zz+.32),B,((na-nc+1.2)*e,1.12*e,.22*e),'escala')
    for i in range(6):x=nc+1.2+i*1.75;c.caixa(g(x,0,zz+.47),B,(.16,1.05*e,.1),'aco',c.k)
    c.placa(np.array([(0,-.62),(.6,-.95),(3.0,-1.05),(3.3,0),(3.0,1.05),(.6,.95),(0,.62)])*e,.62*e,g(na,0,zz-.25),B,'gui' if I=='g' else 'braco')
    for sd in(1,-1):
        for i in range(2 if I=='u' else 3):c.ell(g(na+.8+i*.85,sd*1.25,zz-.2),(.3,.3,.3),'marfim',c.parte(),n=6)
    for y in(-.33,0,.33):c.tubo([g(-3.4,y*1.7,zz+.55 if I=='g' else 1.15),g(na,y,zz+.52)],[.085,.085],'corda',c.parte(),n=4,pontas=0)
    return g,nc,na,zz
def violao(c,p,T,RT,w,I):
    """instrumento no colo e as duas maos no lugar certo"""
    e={'g':.98,'a':1.04,'u':.74}[I];bar=1.0 if w>1.2 else 0;o=T(-1.3 if I!='u' else -.6,4.6 if I!='u' else 6.2,4.15+bar);B=B3(RT@V(.93,.40,.06),RT@V(.02,.12,1));g,nc,na,zz=pecas(c,o,B,I,e)
    if I!='u':c.tubo([g(-5.8,0,0),T(-3.6*w,6,-1.6),T(0,9.6,-2.9),T(2.7*w,11.7,-.7),T(2.7*w,10.4,2.6),g(nc+.4,.6,.2)],[(.5,.18)]*6,'correia',ref=(0,0,1),n=8)
    # direita: punho por cima da caixa, dedos sobre as cordas
    s=p.st;x=-.9 if I!='g' else -.9;d=g(x,.55-s*1.9,1.75 if I!='g' else 1.55);fd=B@V(.42,-.86,-.18);nd=B@V(-.10,-.22,-1)
    # esquerda: palma atras do braco, dedos por cima da escala
    q=min(na-2.2,nc+2.4+(5-p.nk)*1.35) if I!='u' else min(na-1.6,nc+2.2+(5-p.nk)*1.0);l=g(q,-1.35/e*.98,zz-.55);fe=B@V(.12,.72,.62);ne=B@V(-.05,.72,-.62) # dedos sobem e fecham
    ne=B@V(0,.55,-.35);fe=B@V(-.08,.42,.92)
    return dict(o=[l,d],f=[fe,fd],n=[B@V(0,.93,-.38),nd],c=[1.15,.62])
def costas(c,p,T,RT,w,I):
    if I=='d':
        for sd in(1,-1):c.tubo([T(sd*1.0,1.5,-3.0),T(-sd*3.0,13.2,-3.4)],[.33,.22],'baq',n=8);c.ell(T(-sd*3.05,13.5,-3.4),(.4,.55,.4),'baq',c.parte(),n=6)
        c.tubo([T(-2.4,4.2,-2.9),T(2.4,4.2,-2.9)],[(1.0,1.6)]*2,'correia',ref=(0,0,1),n=10);return
    e={'g':.95,'a':1.0,'u':.72}[I];B=B3(RT@V(.72,.69,-.02),RT@V(0,.05,-1));o=T(-2.3 if I!='u' else -.9,3.9 if I!='u' else 5.6,-3.6-(.5 if w>1.2 else 0));pecas(c,o,B,I,e);c.tubo([T(-3.6*w,2.6,1.0),T(-1.2,5.6,2.95+(1 if w>1.2 else 0)),T(1.6,9.0,2.95),T(2.9*w,11.4,.4)],[(.5,.2)]*4,'correia',ref=(0,0,1),n=8)
def cil(c,o,ax,r,h,m,mf,k=None):
    ax=un(ax);B=B3(np.cross(ax,V(.3,.2,1)) if abs(ax@V(.3,.2,1))<.95 else V(1,0,0),ax);t=np.linspace(0,TAU,25)[:-1];q=np.stack([np.cos(t),np.sin(t)],1);c.placa(q*r,h,o,B,mf,m)
    for z in(h/2-.15,-h/2+.15):c.placa(q*(r+.22),.4,o+ax*z,B,mf if z>0 else 'aro','aro')
def bateria(c,p,T):
    if p.senta:cil(c,V(0,2.3,9.2),V(0,1,.06),2.9,4.2,'vioL','vio');return
    cil(c,V(0,5.2,9.5),V(0,0,1),5.0,4.4,'casco','pele_t');c.placa([(-.9,1.1),(.9,1.1),(.2,-.1),(1.0,-.1),(-.6,-1.9),(-.1,-.5),(-.9,-.5)],.15,V(0,5.2,11.95),np.eye(3),'casco')
    cil(c,V(5.4,10.6,6.8),V(.05,1,.22),2.7,2.0,'casco','pele_t');cil(c,V(-3.2,13.0,8.4),V(.08,1,.34),2.5,2.6,'casco','pele_t');cil(c,V(-7.2,8.0,5.6),V(.1,1,.12),3.0,5.2,'casco','pele_t')
    for x,y,z,r,b in((9.4,14.6,6.4,2.9,p.hh),(-8.6,19.6,7.4,3.5,getattr(p,'crash',0))):
        c.tubo([V(x,0,z),V(x,y+.7,z)],[.24,.2],'aco',n=8);ax=un(V(.12+.25*b,1,.28));B=B3(np.cross(ax,V(0,0,1)),ax);t=np.linspace(0,TAU,25)[:-1];q=np.stack([np.cos(t),np.sin(t)],1);c.placa(q*r,.22,V(x,y,z),B,'prato');c.placa(q*r*.3,.5,V(x,y+.25,z),B,'prato')
        for s in(1,-1):c.tubo([V(x,2.0,z),V(x+s*1.6,0,z+.8)],[.2,.2],'aco',n=6)
    for x in(-6.9,-7.6):c.tubo([V(x,5.4,6.8),V(x-.3,0,7.2)],[.2,.2],'aco',n=6)
    c.tubo([V(5.4,9.4,6.8),V(5.4,0,6.8)],[.24]*2,'aco',n=6)
    # banco
    cil(c,V(0,10.2,-1.0),V(0,1,0),3.0,1.3,'correia','correia');c.tubo([V(0,9.5,-1),V(0,0,-1)],[.4,.4],'aco',n=8)
def baquetas(c,p):
    for i in(0,1):
        a,f,n=p.palma[i];d=un(p.baq[i]);c.tubo([a-d*1.6+un(n)*.55,a+d*6.6+un(n)*.55],[.3,.2],'baq',c.parte(),n=8);c.ell(a+d*6.8+un(n)*.55,(.36,.36,.36),'baq',c.parte(),n=6)
YAW={'d':0,'r':1.36,'u':math.pi,'p':.62}
def quadro(nome,cor,p,v,W=66,H=62,sem=0):
    G=GENTE[nome];p.hh=getattr(p,'hh',0);
    c,mats,ne=corpo(nome,cor,p,v)
    if p.inst=='d' and p.uso:baquetas(c,p)
    if p.fer is not None:ferra(c,p)
    C,al,zf,R=render(c,mats,YAW[v],W=W,H=H,luz=(-.12,.6,.79) if v=='p' else (-.44,.66,.61));h,w=al.shape;q=R@ne;nx=w/2+q[0]*D;ny=h-(q[1]+4.5)*D;vh={'d':'d','r':'r','u':'u','p':'r'}[v]
    rgb,mk,ax,ay=cabeca(G['cab'],vh,G['cz'],p.cab*(-1 if vh=='r' else 1));rgb=paleta(rgb,mk);x0,y0=round(nx-ax),round(ny-ay+0);zh=q[2]+(2.5 if v!='u' else -.5)
    hh,ww=mk.shape;ys,xs=np.where(mk);yy,xx=ys+y0,xs+x0;ok=(yy>=0)&(yy<h)&(xx>=0)&(xx<w);ys,xs,yy,xx=ys[ok],xs[ok],yy[ok],xx[ok];ok=zf[yy,xx]<zh;hm=np.zeros_like(al);hm[yy[ok],xx[ok]]=1
    # sombra do queixo no peito
    so=np.zeros_like(al);so[2:]=hm[:-2];so&=al&~hm;C[so]=C[so]*.62+INK*.18
    bd=binary_dilation(hm,np.array([[0,1,0],[1,1,1],[0,1,0]],bool))&~hm&al&(zf<zh);C[bd]=INK;C[yy[ok],xx[ok]]=rgb[ys[ok],xs[ok]];al=al|hm;C,al=contorna(C,al)
    return np.dstack([np.clip(C,0,1),al]),(w/2,h-4.5*D)
def ferra(c,p):
    a,f,n=p.palma[1];d=un(p.fer[1]);o=a+un(n)*.5
    if p.fer[0]=='caneca':cil(c,o+V(0,.6,.7),V(0,1,.12),1.25,2.3,'braco','marfim');return
    if p.fer[0]=='vassoura':c.tubo([o-d*7.5,o+d*9.5],[.36,.36],'braco',c.parte(),n=8);c.tubo([o+d*9.0,o+d*10.4,o+d*13.4],[.5,1.0,1.75],'baq',c.parte(),n=10);return
    c.tubo([o-d*2.6,o+d*9.5],[.42,.36],'braco',c.parte(),n=8);t=o+d*9.0;l=un(np.cross(np.cross(d,p.fer[2]),d));B=np.stack([l,d,np.cross(l,d)],1);k=p.fer[0]
    if k=='machado':c.placa([(-.7,-1.1),(.6,-1.0),(3.2,-2.2),(3.9,0),(3.2,2.0),(.6,1.0),(-.7,1.1)],.8,t,B,'metal')
    elif k=='picareta':c.placa([(-4.6,-1.3),(-2.4,.3),(0,.8),(2.4,.3),(4.6,-1.3),(2.6,1.3),(0,1.9),(-2.6,1.3)],.8,t,B,'metal')
    else:c.caixa(t+d*.2,B,(4.4,2.2,2.0),'metal')
