import sys,time,importlib;from PIL import Image;from motor import *
def quadro(b,an,p):
    q=Q(b['w']*1.35+8,b['h']*1.4+8,5,an,p,b['h']);b['f'](q);return q.fecha(b['rim'])
if __name__=='__main__':
    mod=importlib.import_module(sys.argv[1]);ks=sys.argv[3:] or list(mod.B);t=time.time();L=[]
    for k in ks:
        b=mod.B[k];L.append([Image.fromarray(quadro(b,*f)) for f in((('idle',0),('walk',.3),('atk',.55)) if len(ks)<13 else (('idle',0),('atk',.55)))])
    w=max(sum(i.width for i in r) for r in L);cols=2 if len(L)>2 else 1;hs=[max(r[0].height for r in L[i:i+cols]) for i in range(0,len(L),cols)];o=Image.new('RGB',(w*cols+20,sum(hs)),(58,74,78));y=0
    for i in range(0,len(L),cols):
        for c,r in enumerate(L[i:i+cols]):
            x=c*(w+20)
            for im in r:o.paste(im,(x,y+hs[i//cols]-im.height),im);x+=im.width
        y+=hs[i//cols]
    o.save(sys.argv[2]);print(o.size,round(time.time()-t,1),'s')
