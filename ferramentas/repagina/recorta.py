# recorta as folhas pintadas (fundo magenta) em pecas com transparencia
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import os,sys
A=os.path.dirname(os.path.abspath(__file__))
def limpa(nome):
    a=np.asarray(Image.open(f'{A}/fontes/{nome}.jpg').convert('RGB')).astype(np.float32)
    h,w,_=a.shape
    bd=np.concatenate([a[:6].reshape(-1,3),a[-6:].reshape(-1,3)]);k=np.median(bd,0)
    # magenta = vermelho e azul altos e parecidos, verde muito baixo
    m=np.minimum(a[...,0],a[...,2])-a[...,1]; km=min(k[0],k[2])-k[1]
    d=np.sqrt(((a-k)**2).sum(2))
    al=np.clip((d-50)/60,0,1)
    # so vale como fundo o que toca o fundo de fora, ou buraco de cor igual a do fundo
    dentro=d<62
    lb,n=nd.label(d<110)
    keep=np.zeros(n+1,bool)
    for i,s in enumerate(nd.sum(dentro,lb,range(1,n+1)),1): keep[i]=s>12
    al=np.where(keep[lb],al,1.)
    # tira o tom magenta so na beirada
    dist=nd.distance_transform_edt(al>.02)
    bei=(dist<3.2)&(al>0)
    c=a.copy();ex=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1],0,None)
    pintado=bei&(ex>18)&(ex>.16*km)
    # troca a cor da beirada pela do vizinho de dentro
    ok=(al>.98)&~pintado
    ix=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True)
    c[pintado]=c[ix[0][pintado],ix[1][pintado]]
    al=np.where(al<.35,0,np.where(al>.8,1,al))
    return np.dstack([c,al*255]).clip(0,255).astype(np.uint8)
def pecas(nome,junta=5,minimo=700):
    b=limpa(nome);m=b[...,3]>60;lb,n=nd.label(nd.binary_dilation(m,iterations=junta))
    out=[]
    for i,s in enumerate(nd.find_objects(lb),1):
        q=(lb[s]==i)&m[s]
        if q.sum()<minimo: continue
        ys,xs=np.where(q);p=b[s].copy();p[~q]=0
        p=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
        out.append((s[1].start+xs.min(),s[0].start+ys.min(),Image.fromarray(p,'RGBA')))
    out.sort(key=lambda t:(t[1]+t[2].height/2))
    # linhas por salto de altura
    L=[];
    for t in out:
        cy=t[1]+t[2].height/2
        if L and cy-L[-1][0]<70: L[-1][1].append(t)
        else: L.append([cy,[t]])
    r=[]
    for _,l in L: r+=sorted(l,key=lambda t:t[0])
    return [t[2] for t in r]
if __name__=='__main__':
    for n in sys.argv[1:]:
        P=pecas(n);W=1200;c=Image.new('RGBA',(W,((len(P)+6)//7)*190),(92,120,80,255));d=ImageDraw.Draw(c)
        for i,p in enumerate(P):
            q=p.copy();q.thumbnail((160,165));x,y=i%7*171+5,i//7*190+18;c.alpha_composite(q,(x,y));d.text((x,y-14),f'{i} {p.size}',fill='white')
        c.save(f'/tmp/pc_{n}.png');print(n,len(P))
