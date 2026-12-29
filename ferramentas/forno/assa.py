import sys,os,json,numpy as np;from PIL import Image;from multiprocessing import Pool;from bichos4 import B as B4;from bichos5 import B as B5;from bichos6 import B as B6;from bichos7 import B as B7;from bichos8 import B as B8;from bichos9 import B as B9;from bichos10 import B as B10;from bichos11 import B as B11;B={**B4,**B5,**B6,**B7,**B8,**B9,**B10,**B11};from prova import quadro
AN=[('idle',6),('walk',8),('atk',7),('dor',1),('morte',5)];OUT=sys.argv[1]
def faz(k):
    b=B[k];F=[]
    for an,n in AN:
        for i in range(n):F.append(quadro(b,an,i/n if an in('idle','walk') else (i+.5)/n))
    al=np.max([f[...,3] for f in F],0)>8;ys,xs=np.where(al);x0,x1,y0,y1=max(0,xs.min()-1),xs.max()+2,max(0,ys.min()-1),ys.max()+2;H,W=F[0].shape[:2];w,h=x1-x0,y1-y0;c=7;R=(len(F)+c-1)//c;im=Image.new('RGBA',(int(w*c),int(h*R)))
    for i,f in enumerate(F):im.paste(Image.fromarray(f[y0:y1,x0:x1]),(int(i%c*w),int(i//c*h)))
    im.save(f'{OUT}/{k}.webp',quality=80,method=6,alpha_quality=88);base=H-5*3.4
    return k,[int(w),int(h),round(float(W/2-x0),1),round(float(base-y0),1),b['h']],os.path.getsize(f'{OUT}/{k}.webp')
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);ks=sys.argv[2:] or list(B)
    with Pool(2) as p:r=p.map(faz,ks,1)
    json.dump({k:m for k,m,_ in r},open(OUT+'/_m.json','w'));print(len(r),sum(s for *_,s in r)/1e6,'MB',max((s,k) for k,_,s in r))
