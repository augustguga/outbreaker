"""Monta o atlas da cidade (assets/cidade.webp + js/atlas2.js) e o calcamento (assets/calcada.webp).
ARTE=pasta com a.png e b.png (as duas telas de direcao de arte do Guga) e arena.jpg, tocas.jpg, props.jpg (Magnific).
O que o personagem tapava nas telas foi refeito espelhando o outro lado, que e simetrico."""
import os,json,numpy as np,cv2
A=os.environ['ARTE']+'/';R0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');a=cv2.imread(A+'a.png').astype(np.float32);b=cv2.imread(A+'b.png').astype(np.float32);S={};K=1.5
def poli(im,P,suave=.6):
    m=np.zeros((im.shape[0]*4,im.shape[1]*4),np.uint8);cv2.fillPoly(m,[np.round(np.array(P)*4).astype(np.int32)],255);return cv2.GaussianBlur(cv2.resize(m,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_AREA),(0,0),suave).astype(np.float32)/255
def guarda(n,im,m,k=K,claro=1,nit=.7,esc=0):
    y,x=np.nonzero(m>.03);y0,y1,x0,x1=y.min(),y.max()+1,x.min(),x.max()+1;c=im[y0:y1,x0:x1]*claro;q=m[y0:y1,x0:x1];w,h=round((x1-x0)*k),round((y1-y0)*k);f=cv2.INTER_CUBIC if k>=1 else cv2.INTER_AREA
    # a cor da borda se estende para fora: sem halo do fundo
    d=q>.6;_,lb=cv2.distanceTransformWithLabels((~d).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.nonzero(d);mp=np.zeros(lb.max()+1,int);mp[lb[ys,xs]]=np.arange(len(ys));t=mp[lb];c=c[ys[t],xs[t]]
    c=cv2.resize(c,(w,h),interpolation=f);q=cv2.resize(q,(w,h),interpolation=f);c=c+nit*(c-cv2.GaussianBlur(c,(0,0),1.3));S[n]=np.dstack([np.clip(c,0,255),np.clip((q-.12)/.76,0,1)*255]).astype(np.uint8);S[n+'@']=(x0,y0,x1,y1);return S[n]
TEL=dict(casa1=([(225,302),(484,302),(524,411.5),(184,411.5)],[(420,300),(368,399),(472,399)],(449,260,477,325)),casa2=([(780,133),(1044,133),(1084.5,244.5),(737.5,244.5)],[(842,128),(785,231),(900,231)],(1007,90,1038,164)))
def matiz(n,novo,h,sat,val=1,base=None):
    "muda a cor so das telhas: a agua-furtada, a chamine e as paredes ficam"
    s=S[n].copy();x0,y0,x1,y1=S[base+'@'];t,d,c=TEL[base];f=lambda P:[np.round((np.array(P)-[x0,y0])*K).astype(np.int32)];m=np.zeros(s.shape[:2],np.uint8);cv2.fillPoly(m,f(t),255);cv2.fillPoly(m,f(d),0);cv2.fillPoly(m,f([(c[0],c[1]),(c[2],c[1]),(c[2],c[3]),(c[0],c[3])]),0);m=cv2.GaussianBlur(m,(0,0),1)[...,None]/255.
    H=cv2.cvtColor(s[...,:3],cv2.COLOR_BGR2HSV).astype(np.float32);H[...,0]=h;H[...,1]=np.clip(H[...,1]*.35+sat,0,255);H[...,2]=np.clip(H[...,2]*val,0,255);q=cv2.cvtColor(H.astype(np.uint8),cv2.COLOR_HSV2BGR);s[...,:3]=s[...,:3]*(1-m)+q*m;S[novo]=s
H1=[(226,292.5),(450,293.5),(450.3,265),(475.8,265),(475.8,293.7),(484,294),(485,303),(525.3,413),(523.8,419),(501,419),(501,512.5),(386,512.5),(386,521.3),(318.5,521.3),(318.5,512.5),(205.5,514),(205.5,487),(207.5,487),(207.5,419),(183.3,419),(183.3,411.5),(224.5,303)]
H2=[(366,122.7),(624.5,122.7),(624,113),(624,96),(630,95),(630,87),(626,85),(637.5,71),(651,85),(646,87),(646,95),(654.5,97),(654,114),(651,122.7),(682,122.7),(682.5,133),(723.3,245),(721.5,251),(704,251.5),(697.5,268),(697.5,324),(700.5,324),(700.5,350),(558.3,350),(558.3,366),(486.7,366),(486.7,350),(481,350),(479,362),(469,364.7),(455,363),(448.7,350),(346,350),(346,323),(349,323),(349,266),(341,257),(332,251.3),(326,251),(324.7,244),(365.5,133)]
H3=[(779,122.7),(1011.3,122.7),(1011,113),(1008.7,112),(1008.7,93),(1037.3,93),(1037.3,112),(1034.7,122.7),(1044.2,122.7),(1044.2,133),(1085.3,245),(1084,250.7),(1075,251.3),(1062,264),(1060.5,323),(1062.7,323),(1062.7,349.5),(945.8,349.5),(945.8,365.3),(875.3,365.3),(875.3,350),(865,350),(863,364),(833,363),(827,361),(802,360),(802,349),(759,349),(759,323),(762,323),(762,265),(749,251.5),(738.3,251),(736.7,245),(779,134)]
# ---- casas
guarda('casa1',a,poli(a,H1),claro=1.06);c=b.copy();xs=np.arange(604,712);
for x in xs:
    if 604<=x: c[286:352,x]=b[286:352,int(round(2*521.5-x))] if x>=612 else c[286:352,x]
guarda('cura',c,poli(b,H2));guarda('casa2',b,poli(b,H3))
matiz('casa1','casa1a',108,48,1.05,'casa1');matiz('casa1','casa1r',140,38,1,'casa1');matiz('casa2','casa2v',66,38,.95,'casa2')
# placas: nota para a oficina, lua para a pousada
def placa(n,novo,des):
    s=S[n].copy();x0,y0,_,_=S['casa2@'];cx,cy=int((964-x0)*K),int((298-y0)*K);cv2.circle(s,(cx,cy),int(14.2*K),(58,84,118,255),-1,cv2.LINE_AA);cv2.circle(s,(cx,cy),int(14.2*K),(30,44,66,255),2,cv2.LINE_AA);des(s,cx,cy);S[novo]=s
C=(196,226,240,255)
def nota(s,x,y):cv2.ellipse(s,(x-6,y+9),(7,5),-20,0,360,C,-1,cv2.LINE_AA);cv2.line(s,(x,y+8),(x,y-13),C,3,cv2.LINE_AA);cv2.ellipse(s,(x+4,y-9),(6,5),30,180,360,C,3,cv2.LINE_AA)
def lua(s,x,y):cv2.circle(s,(x,y),12,C,-1,cv2.LINE_AA);cv2.circle(s,(x+6,y-3),10,(58,84,118,255),-1,cv2.LINE_AA)
def moeda(s,x,y):cv2.circle(s,(x,y),11,(80,190,245,255),-1,cv2.LINE_AA);cv2.circle(s,(x,y),8,(50,140,210,255),2,cv2.LINE_AA)
matiz('casa2','casa2b',12,46,1.1,'casa2');placa('casa2','merc',moeda);placa('casa2v','ofi',nota);matiz('casa2','_p',138,48,.95,'casa2');placa('_p','pous',lua)
lisa=lambda s,x,y:None
for k in('casa2b',):
    # casa de morador: placa vira escudo de madeira liso
    placa(k,'casa2c',lisa)
def grab(im,P,fora=5,dentro=7,it=6):
    m0=(poli(im,P)>.5).astype(np.uint8);y,x=np.nonzero(m0);p=14;Y0,Y1,X0,X1=max(0,y.min()-p),y.max()+p,max(0,x.min()-p),x.max()+p;s=im[Y0:Y1,X0:X1].astype(np.uint8);q=m0[Y0:Y1,X0:X1];g=np.full(q.shape,cv2.GC_BGD,np.uint8);e=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1));g[cv2.dilate(q,e(fora))>0]=cv2.GC_PR_BGD;g[q>0]=cv2.GC_PR_FGD;g[cv2.erode(q,e(dentro))>0]=cv2.GC_FGD
    cv2.grabCut(s,g,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK);o=((g==1)|(g==3)).astype(np.uint8);o=cv2.morphologyEx(o,cv2.MORPH_CLOSE,e(1));n,l,st,_=cv2.connectedComponentsWithStats(o);o=(l==1+np.argmax(st[1:,4])).astype(np.float32);r=np.zeros(im.shape[:2],np.float32);r[Y0:Y1,X0:X1]=cv2.GaussianBlur(o,(0,0),.6);return r
# ---- portais. px na tela a: x=500+X/3, y=180+Y/3
E_=[(180,135),(238,135),(243,150),(243,298),(262,283),(300,243),(338,229),(345,198),(400,192),(400,745),(330,738),(275,718),(272,718),(212,718),(212,708),(178,708),(172,690),(128,688),(92,676),(108,610),(82,580),(64,540),(80,490),(126,462),(126,258),(176,256),(176,150)]
L_=[(500+x/3,180+y/3) for x,y in E_];eixo=633.2;p=a.copy();mir=lambda im:im[:,np.clip(np.round(2*eixo-np.arange(im.shape[1])).astype(int),0,im.shape[1]-1)]
esp=mir(a);y0c=283;p[y0c:,672:]=esp[y0c:,672:]
# a runa do espelho nao pode ficar ao contrario onde o original existe
m=poli(a,[(x+(.8 if x>633 else 0),y) for x,y in L_]);gm=m;guarda('dirge',p,np.where(np.arange(a.shape[1])[None]<=eixo,gm,mir(gm)),claro=1.1)
G=[(1034,64),(1046,70),(1030,120),(1026,170),(1050,235),(1100,268),(1160,250),(1218,268),(1262,240),(1292,180),(1290,120),(1282,72),(1300,70),(1326,110),(1340,170),(1334,230),(1310,280),(1300,310),(1340,360),(1366,440),(1370,495),(1380,502),(1380,532),(1360,545),(1376,600),(1370,680),(1404,720),(1384,760),(1420,790),(1452,860),(1420,872),(1390,896),(1310,896),(1280,868),(1040,868),(1020,882),(960,880),(900,880),(884,850),(920,790),(950,770),(925,690),(945,650),(946,540),(944,500),(962,480),(970,420),(1000,350),(1028,310),(990,250),(980,190),(990,120)]
guarda('vesper',a,grab(a,[(500+x/3,180+y/3) for x,y in G],3,5),claro=1.06)
M=[(1000+x/3,220+(y-410)/3) for x,y in[(268,444),(468,535),(464,560),(444,568),(446,748),(430,748),(430,842),(386,842),(386,748),(148,748),(148,842),(102,842),(102,748),(88,748),(90,566),(72,560),(66,535)]];guarda('mural',a,poli(a,M),claro=1.08)
# ---- Magnific: fundo quase branco
def fundo(f,cx,claro=1,k=1.5,cor=1):
    im=cv2.imread(A+f).astype(np.float32);g=im.min(2);sat=im.max(2)-g;bg=((g>222)&(sat<16)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(bg);B=np.zeros(bg.shape,bool)
    for i in range(1,n):
        if st[i,4]>5:B|=l==i
    al=(~B).astype(np.float32);ed=cv2.dilate(B.astype(np.uint8),np.ones((3,3),np.uint8))>0;al=np.where(ed&~B,np.clip((238-im.mean(2))/150,0,1),al)
    g3=im.mean(2,keepdims=True);im=g3+(im-g3)*cor
    for nm,x0,y0,x1,y1 in cx:
        q=np.zeros_like(al);q[y0:y1,x0:x1]=al[y0:y1,x0:x1];n,l,st,_=cv2.connectedComponentsWithStats((q>.4).astype(np.uint8));keep=np.isin(l,[i for i in range(1,n) if st[i,4]>60]);q*=cv2.dilate(keep.astype(np.uint8),np.ones((3,3),np.uint8));guarda(nm,im,q,k,claro,.35)
fundo('arena.jpg',[('arena',200,95,825,420)],1.35,1.5,.5);fundo('tocas.jpg',[('goela',40,170,300,460),('cortume',355,150,655,440),('espiral',730,190,960,445)],1.12,1.2,.85);fundo('props.jpg',[('fonte',165,85,325,275),('banco',385,155,520,270),('poste',600,75,650,270),('barril',740,150,835,270),('caixas',165,340,305,470),('carroca',370,350,530,470),('poco',575,310,685,470),('vaso',745,360,850,470)],1.05,1.3)
# ---- moveis e criptas (moveis.jpg, Magnific)
fundo('moveis.jpg',[('lareira',22,20,152,128),('candelabro',185,0,249,122),('sarcofago',350,5,480,120),('estante',520,0,640,128),('guarda',665,0,775,132),('cama',352,145,476,254),('livros',516,143,640,252),('ervas',24,270,122,478),('jaula',178,268,308,534),('prateleira',22,479,134,592),('luthier',165,645,332,784),('mesa',348,645,492,784),('cadeira',535,518,618,632),('esqueleto',362,398,474,514),('cranios',360,533,482,604),('braseiro',40,645,120,768),('coluna',686,488,755,628),('gargula',684,638,758,782),('feira',530,262,628,365)],1.08,1.25)
# janela da casa 1, para as paredes de dentro
_w=a[420:464,243:278];S['janela']=np.dstack([np.clip(cv2.resize(_w,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC),0,255),np.full((66,round(35*1.5)),255.)]).astype(np.uint8)
# ---- muralha: tijolo de frente (uma casa de largura por peca) e o topo visto de cima
def bloco(n,im,x0,y0,x1,y1,w=72,h=126,cl=1):
    c=cv2.resize(im[y0:y1,x0:x1]*cl,(w,h),interpolation=cv2.INTER_CUBIC);c=c+.5*(c-cv2.GaussianBlur(c,(0,0),1.2));S[n]=np.dstack([np.clip(c,0,255),np.full((h,w),255.)]).astype(np.uint8)
for i,x in enumerate((396,446,496,546)):bloco(f'mf{i}',a,x,54,x+50,144,cl=1.25)
bloco('mf4',a,686,54,736,144,cl=1.25)
for i,y in enumerate((138,190,242,294,346)):bloco(f'mv{i}',b,137,y,188,y+52,72,72,1.45)
# ---- calcamento 768x768 = 256 unidades do mundo, sem emenda e sem repeticao visivel: colcha de retalhos com corte pelo caminho mais escuro
def calca():
    r=np.random.default_rng(12);s=b[374:652,805:1192];s=cv2.resize(s,None,fx=.97,fy=.97,interpolation=cv2.INTER_AREA);g=s.mean(2);mu=cv2.GaussianBlur(g,(0,0),21);sd=np.sqrt(np.maximum(cv2.GaussianBlur((g-mu)**2,(0,0),21),1));n=(g-mu)/sd*sd.mean()+mu.mean();cr=s/np.maximum(g,6)[...,None];cm=cv2.GaussianBlur(cr,(0,0),50);cr=cr/cm*cm.mean((0,1));s=np.clip(cr*np.clip(n,4,235)[...,None],0,255)
    # tira as faiscas azuis
    q=((s[...,0]>s[...,2]*1.25)&(s[...,0]>120)).astype(np.uint8);q=cv2.dilate(q,np.ones((9,9),np.uint8));s=cv2.inpaint(np.clip(s,0,255).astype(np.uint8),q,4,cv2.INPAINT_TELEA).astype(np.float32);Hs,Ws=s.shape[:2]
    N=768;P=96;V=36;T=P+V;o=np.zeros((N,N,3),np.float32);f=np.zeros((N,N),bool);ix=lambda v,n:(np.arange(n)+v)%N;usos=[]
    def corte(e):# e: custo H x V -> mascara
        c=e.copy()
        for y in range(1,len(c)):
            l=np.pad(c[y-1],1,constant_values=1e12);c[y]+=np.minimum(np.minimum(l[:-2],l[1:-1]),l[2:])
        m=np.zeros(e.shape,np.float32);x=int(np.argmin(c[-1]))
        for y in range(len(c)-1,-1,-1):
            m[y,x+1:]=1;m[y,x]=.5
            if y:z=max(0,x-1);x=z+int(np.argmin(c[y-1,z:x+2]))
        return m
    for j in range(0,N,P):
        for i in range(0,N,P):
            Y,X=np.meshgrid(ix(j,T),ix(i,T),indexing='ij');jt,jf=o[Y,X],f[Y,X];best=None
            for _ in range(420):
                y,x=r.integers(0,Hs-T),r.integers(0,Ws-T);c=s[y:y+T,x:x+T];e=(((c-jt)**2).sum(2)*jf).sum()/max(1,jf.sum())+sum(900*np.exp(-((y-u)**2+(x-v)**2)/900) for u,v in usos[-9:])
                if best is None or e<best[0]:best=(e,y,x)
            _,y,x=best;usos.append((y,x));c=s[y:y+T,x:x+T];e=((c-jt)**2).sum(2)+c.sum(2)*1.5;m=np.ones((T,T),np.float32)
            for lado in range(4):
                ee=np.rot90(e,-lado) if 0 else [e[:,:V],e[:V].T,e[:,-V:][:,::-1],e[-V:].T[:,::-1]][lado];ff=[jf[:,:V],jf[:V].T,jf[:,-V:][:,::-1],jf[-V:].T[:,::-1]][lado]
                if ff.mean()<.5:continue
                z=corte(ee)
                if lado==0:m[:,:V]=np.minimum(m[:,:V],z)
                elif lado==1:m[:V]=np.minimum(m[:V],z.T)
                elif lado==2:m[:,-V:]=np.minimum(m[:,-V:],z[:,::-1])
                else:m[-V:]=np.minimum(m[-V:],z[:,::-1].T)
            m=np.where(jf,m,1)[...,None];o[Y,X]=jt*(1-m)+c*m;f[Y,X]=True
    o=o+.45*(o-cv2.GaussianBlur(o,(0,0),1.2));return np.clip(o,0,255).astype(np.uint8)
c=calca();cv2.imwrite('/tmp/calc.png',c)
from PIL import Image
sv=lambda im,f,q:Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGRA2RGBA if im.shape[2]==4 else cv2.COLOR_BGR2RGB)).save(R0+'assets/'+f,quality=q,method=6)
sv(c,'calcada.webp',86)
N=[k for k in S if k[-1]!='@' and k not in('_p','casa2b')];N.sort(key=lambda k:-S[k].shape[0]);W=2048;x=y=h=2;h=0;ix={}
for k in N:
    q=S[k]
    if x+q.shape[1]+3>W:x=2;y+=h+3;h=0
    ix[k]=[x,y,q.shape[1],q.shape[0]];x+=q.shape[1]+3;h=max(h,q.shape[0])
at=np.zeros((y+h+2,W,4),np.uint8)
for k,(x,y,w,h) in ix.items():at[y:y+h,x:x+w]=S[k]
sv(at,'cidade.webp',88);open(R0+'js/atlas2.js','w').write("'use strict';\n// feito por ferramentas/cidade/atlas.py: pecas da cidade em assets/cidade.webp [x, y, largura, altura]\nconst ATC="+json.dumps(ix,separators=(',',':'))+";\nif(typeof module!='undefined')module.exports={ATC};\n");print(at.shape,{k:v[2:] for k,v in ix.items()})
z=at[...,:3]*(at[...,3:]/255.)+np.array([90,110,60])*(1-at[...,3:]/255.);cv2.imwrite('/tmp/at.png',z)
