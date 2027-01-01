"""variedade do mundo aberto: arvores, pedras, veios, moitas, tumulos, cristais e entradas de cripta por bioma.
python3 mundo.py -> assets/mundo.webp e js/atlas4.js. Folhas pintadas no Magnific, em fontes/."""
import numpy as np,json,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from recorta import A
from montar import prateleira,tom
R=A+'/../..'
# folha: {nome: centro aproximado na folha}
F=dict(
 arv_clareira=dict(betula=(262,165),macieira=(265,485),hera=(518,490),choupo=(768,475),oco=(765,178)),
 arv_carvalho=dict(carv1=(175,160),carv2=(513,160),carv3=(848,160),carv4=(172,505),carv5=(515,505),tilia=(850,510)),
 arv_pinho=dict(pin1=(152,170),pin2=(498,195),pin3=(842,180),pin4=(157,505),pin5=(505,515),pin6=(833,510)),
 arv_pantano=dict(mangue=(142,165),cipreste=(400,165),chorao=(655,170),forca=(900,180),orelha=(142,505),garra=(580,510)),
 arv_neve=dict(nev1=(200,195),nev2=(507,160),nev3=(817,165),nev4=(188,490),nev5=(495,520),nev6=(810,505)),
 arv_carne=dict(car1=(385,130),car2=(650,130),car3=(383,348),car4=(643,360),car5=(385,555),car6=(640,580)),
 arv_luz=dict(luz1=(195,185),luz2=(505,180),luz3=(815,185),luz4=(200,500),luz5=(517,495),luz6=(823,508)),
 arv_fungo=dict(fun1=(170,172),fun2=(520,172),fun3=(860,175),fun4=(167,505),fun5=(512,505),fun6=(850,505)),
 arv_cristal=dict(cri1=(178,175),cri2=(502,215),cri3=(820,175),cri4=(177,505),cri5=(503,508),cri6=(824,532)),
 arv_jardim=dict(jar1=(178,165),jar2=(508,165),jar3=(838,170),anjo=(172,500),rosa=(510,507),arco=(838,505)),
 arv_morta=dict(mor1=(165,172),mor2=(505,170),mor3=(840,168),mor4=(168,512),mor5=(500,515),mor6=(840,510)),
 pedras2=dict(pmusgo=(145,173),pruna=(527,157),pcarne=(888,163),pneve=(115,447),pcranio=(331,443),plodo=(528,445),pmarm=(713,443),ppilha=(914,463)),
 tumulos=dict(tcruz=(110,80),tcapuz=(395,75),testela=(122,265),tsarc=(395,281),tcaveiras=(661,263),tcoluna=(908,260),tchifre=(130,466),tcova=(392,468),telmo=(661,460)),
 veios=dict(cob1=(115,90),cob2=(375,92),cob3=(636,92),fer1=(893,92),fer2=(638,284),fer3=(374,285),moi1=(115,285),moi2=(894,283),moi3=(115,477),moi4=(375,473),moi5=(635,478),moi6=(895,478)),
 entradas=dict(eraiz=(192,287),ecaveira=(520,292),eboca=(835,294),egelo=(193,528),emarm=(511,524),etijolo=(836,530)),
 cristais=dict(toco1=(142,165),poco=(637,178),tora=(880,184),res1=(145,410),res2=(396,420),res3=(632,428),toco2=(877,418)))
def corta(folha,pts,sombra=True):
    a=np.asarray(Image.open(f'{A}/fontes/{folha}.jpg').convert('RGB')).astype(np.float32);k=np.median(np.concatenate([a[:5].reshape(-1,3),a[-5:].reshape(-1,3)]),0);ku=k/np.linalg.norm(k)
    d=np.sqrt(((a-k)**2).sum(2));m=np.linalg.norm(a,axis=2);cs=(a@ku)/np.maximum(m,1)
    al=np.clip((d-58)/62,0,1)
    # sombra pintada sobre o fundo: a mesma cor, mais escura
    al[(cs>.985)&(m>46)]=0
    al[(cs>.965)&(m>95)&(d<150)]=0
    # a beirada perde a cor do fundo
    dist=nd.distance_transform_edt(al>.02);mancha=(al>0)&(dist<3.4)&(cs>.80)&(m>34)
    ok=(al>.98)&~mancha;ix=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);c=a.copy();q=(al>0)&~ok;c[q]=c[ix[0][q],ix[1][q]]
    # copa rala guarda a cor do fundo entre as folhas: nas arvores ela sai da peca toda
    if folha.startswith('arv_'):
        r,g,b=c[...,0],c[...,1],c[...,2]
        if k[0]>150 and k[2]>150:x=np.clip(np.minimum(r,b)-g,0,None);f=.95 if folha!='arv_neve' else .6;c[...,0]-=x*f;c[...,2]-=x*f
        elif k[0]>150 and folha!='arv_morta':c[...,0]=np.minimum(r,np.maximum(g,b))
        elif k[0]>150:c[...,0]=np.minimum(r,np.maximum(g,b)*1.14+5)
    al=np.where(al<.4,0,np.where(al>.8,1,al));lb,n=nd.label(nd.binary_dilation(al>.3,iterations=3));o={}
    tam=nd.sum(al>.3,lb,range(n+1))
    for nome,(x,y) in pts.items():
        # a peca e a ilha grande mais perto do centro dado; migalhas dentro da caixa dela vao junto
        best=None
        for i,s in enumerate(nd.find_objects(lb),1):
            if tam[i]<900:continue
            cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;e=np.hypot(cx-x,cy-y)
            if best is None or e<best[0]:best=(e,i,s)
        e,i,s=best;assert e<70,(folha,nome,e);g=lb==i
        for j,z in enumerate(nd.find_objects(lb),1):
            if j!=i and tam[j]<900 and tam[j]>12 and z[0].start>=s[0].start and z[0].stop<=s[0].stop and z[1].start>=s[1].start and z[1].stop<=s[1].stop:g|=lb==j
        v=np.dstack([c,np.where(g,al,0)*255])[s];yy,xx=np.where(v[...,3]>40);v=v[yy.min():yy.max()+1,xx.min():xx.max()+1];o[nome]=Image.fromarray(v.clip(0,255).astype(np.uint8),'RGBA')
    return o
if __name__=='__main__':
    P={}
    for f,pts in F.items():P.update(corta(f,pts))
    # acerto de tom: (giro de cor, saturacao, luz) para cada peca morar no chao dela
    T={**{f'car{i}':(0,.82,.70) for i in range(1,7)},'eboca':(0,.78,.62),'pcarne':(0,.85,.8),'pcranio':(0,.42,.9),'tilia':(4,.8,.82),'carv3':(-4,.8,.8),'choupo':(0,.85,.9),'jar1':(0,.85,.92),'tcova':(0,.7,.85),**{f'cri{i}':(0,.85,.92) for i in range(1,7)},'moi6':(0,.85,.88),'mor4':(0,.25,.9)}
    for n,(h,sa,v) in T.items():P[n]=tom(P[n],h,sa,v)
    im,Q=prateleira(P,2048);im.save(f'{R}/assets/mundo.webp',quality=90,method=6);print(im.size,len(P),os.path.getsize(f'{R}/assets/mundo.webp')//1024,'KB')
    open(f'{R}/js/atlas4.js','w').write("'use strict';\n// feito por ferramentas/repagina/mundo.py: [x, y, largura, altura]\nconst ATW="+json.dumps(Q,separators=(',',':'))+";\n")
    if 'ver' in sys.argv:
        b=Image.new('RGBA',im.size,(96,120,86,255));b.alpha_composite(im);b.convert('RGB').save(sys.argv[-1])
