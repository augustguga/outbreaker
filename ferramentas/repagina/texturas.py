# texturas que se repetem sem emenda: chao do mundo, piso e parede das criptas, moldura e tabua das janelas
import numpy as np,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from recorta import A,limpa
R=A+'/../..'
le=lambda n:np.asarray(Image.open(f'{A}/fontes/{n}.jpg').convert('RGB')).astype(np.float32)
im=lambda a:Image.fromarray(a.clip(0,255).astype(np.uint8))
def emenda(a,e,v=True):
    """tira e px de cada eixo e mistura a sobra na outra ponta"""
    w=a.shape[1]-e;m=(np.arange(e)/e)[None,:,None];m=m*m*(3-2*m);b=a[:,:w].copy();b[:,:e]=a[:,w:]*(1-m)+a[:,:e]*m
    return emenda(b.transpose(1,0,2),e,False).transpose(1,0,2) if v else b
def plana(a,s=90):
    l=a.mean(2);g=nd.gaussian_filter(l,s,mode='reflect');return a*(l.mean()/np.maximum(g,4))[...,None]
def cor(a,ref,forca=1,dp=1.15):
    """traz a cor media da textura antiga, para o mundo continuar com a mesma luz"""
    o=a.copy()
    for c in range(3):
        d=min(2.6,ref[...,c].std()*dp/max(1,a[...,c].std()));o[...,c]=(a[...,c]-a[...,c].mean())*max(1,d)+a[...,c].mean()*(1-forca)+ref[...,c].mean()*forca
    return o
if __name__=='__main__':
    T=np.asarray(Image.open(R+'/assets/tex.webp').convert('RGB')).astype(np.float32);F=Image.new('RGB',(1536,512+240*3))
    # pisos de 8 por 8 ladrilhos
    p=lambda n,e=32:emenda(plana(le(n)),e)
    luz=lambda a,v:a*(v/a.mean())
    cr=p('piso_cripta',20);cr=cr*.8+np.array([38,44,72])*.35
    for i,a in enumerate((luz(cr,62),luz(p('piso_tabua'),62),luz(p('piso_carne'),58))): F.paste(im(a).resize((512,512),Image.LANCZOS),(i*512,0))
    # paredes: 4 ladrilhos de largura por 20 de altura
    def par(n,y,v,hh=320):
        a=le('parede_'+n)[y:y+hh];a=emenda(a,48,True) if 0 else (lambda b:b)(a)
        e=56;m=(np.arange(e)/e)[None,:,None];m=m*m*(3-2*m);w=a.shape[1]-e;b=a[:,:w].copy();b[:,:e]=a[:,w:]*(1-m)+a[:,:e]*m
        return im(luz(b,v)).resize((768,240),Image.LANCZOS)
    for i,(n,y,v,hh) in enumerate((('cripta',36,70,320),('cripta',256,64,256),('orgao',192,66,320),('goela',66,72,330),('cortume',44,66,330),('asas',0,60,320))): F.paste(par(n,y,v,hh),(i%2*768,512+i//2*240))
    F.save(R+'/assets/masmorra.webp',quality=88,method=6);F.save('/tmp/masm.png')
    # moldura: 2x, canto de 34 px na tela
    m=Image.fromarray(limpa('moldura'),'RGBA');b=m.getbbox();print('moldura',b);z=.237*2;m=m.crop(b);m=m.resize((round(m.width*z),round(m.height*z)),Image.LANCZOS);a=np.asarray(m).copy();n=61  # a ponta do chifre passa do canto: sem isto ela se repetia pela borda
    for t in(a,a[:,::-1],a[::-1],a[::-1,::-1]): t[:n,n:n+10]=t[:n,n+10:n+20]
    a=a.transpose(1,0,2)
    for t in(a,a[:,::-1],a[::-1],a[::-1,::-1]): t[:n,n:n+10]=t[:n,n+10:n+20]
    m=Image.fromarray(a.transpose(1,0,2).copy(),'RGBA');m.save(R+'/assets/ui/moldura.webp',quality=94,method=6);print(m.size);m.save('/tmp/mold.png')
    # tabua: as ripas claras e escuras ficam do mesmo tom para o texto continuar legivel
    a=emenda(le('tabua'),24);l=a.mean((1,2),keepdims=True);a=a*(a.mean()/l)**.8;v=np.asarray(Image.open(A+'/tabua_v38.webp').convert('RGB')).astype(np.float32);a=cor(a,v,1,.9);im(a).resize((512,512),Image.LANCZOS).save(R+'/assets/ui/tabua.webp',quality=86,method=6);im(a).save('/tmp/tab.png')
