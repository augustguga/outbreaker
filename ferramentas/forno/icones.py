"""Recorta as folhas de icones feitas por IA (fundo magenta) em icones soltos de 96 px.
uso: python3 icones.py folha.jpg colunasxlinhas saida nome1,nome2,..."""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
src,g,out,nomes=sys.argv[1:5];C,R=map(int,g.split('x'));nomes=nomes.split(',')
im=Image.open(src).convert('RGB');a=np.asarray(im).astype(float);H,W=a.shape[:2]
# quanto cada ponto puxa para o magenta do fundo: r e b altos com g baixo
bg=np.median(a[:6].reshape(-1,3),0);mag=np.minimum(a[...,0],a[...,2])-a[...,1];ref=min(bg[0],bg[2])-bg[1]
al=np.clip((1-mag/ref)*1.35-.12,0,1)
# brilho rosado em volta tambem e fundo
al[al<.42]=0;al=np.where(al>0,np.clip((al-.42)/.4,0,1),0)
rgb=(a-bg*(1-al[...,None]))/np.maximum(al[...,None],.2);ex=np.clip(np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1]-40,0,None)*(mag>60);rgb[...,0]-=ex*.8;rgb[...,2]-=ex*.8;rgb=np.clip(rgb,0,255)
lab,n=nd.label(nd.binary_dilation(al>.3,iterations=5));fat=nd.find_objects(lab);area=nd.sum(al>.3,lab,range(1,n+1))
ob=[(s,i+1) for i,s in enumerate(fat) if area[i]>250]
ob=sorted(ob,key=lambda q:-area[q[1]-1])[:C*R]
cy=lambda q:(q[0][0].start+q[0][0].stop)/2;cx=lambda q:(q[0][1].start+q[0][1].stop)/2
ob.sort(key=cy);L=[]
for r in range(R):L+=sorted(ob[r*C:r*C+C],key=cx)
print(n,len(L))
for (s,i),k in zip(L,nomes):
    m=(lab[s]==i);A=al[s]*m;p=np.dstack([rgb[s],A*255]).astype('uint8');t=Image.fromarray(p);b=t.getbbox();t=t.crop(b);z=90/max(t.size);t=t.resize((max(1,round(t.width*z)),max(1,round(t.height*z))),Image.LANCZOS);o=Image.new('RGBA',(96,96));o.paste(t,((96-t.width)//2,(96-t.height)//2));o.save(f'{out}/{k}.webp',quality=90,method=6)
