"""node nenhum: python3 assa.py saida [nomes]. moradores: python3 assa.py saida v0,v1 0 m. Gera uma folha por personagem, cor e instrumento, em pixel art, com indice"""
import sys,os,json;from multiprocessing import Pool;from poses import *
OUT=sys.argv[1]
def faz(a):
    n,cor,I=a;F=[];ix={};S=[];vis={}
    for nm,v,p in(morador() if I=='m' else quadros(I)):
        f,(cx,by)=quadro(n,cor,p,v);im=(f*255).round().astype(np.uint8);ys,xs=np.where(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;c=im[y0:y1,x0:x1];h=c.tobytes()+bytes(c.shape[1]);ch=(v+nm)
        if h in vis:ix[ch]=[vis[h],int(round(cx-x0)),int(round(by-y0))];continue
        vis[h]=len(F);ix[ch]=[len(F),int(round(cx-x0)),int(round(by-y0))];F.append(c)
    # empacota em prateleiras
    o=sorted(range(len(F)),key=lambda i:-F[i].shape[0]);W=1024;x=y=0;hl=0;pos={}
    for i in o:
        h,w=F[i].shape[:2]
        if x+w+1>W:x=0;y+=hl+1;hl=0
        pos[i]=(x,y,w,h);x+=w+1;hl=max(hl,h)
    A=np.zeros((y+hl,W,4),np.uint8)
    for i,(x,y,w,h) in pos.items():A[y:y+h,x:x+w]=F[i]
    k=f'{n}{cor}{I}';Image.fromarray(A).save(f'{OUT}/{k}.webp',lossless=True,quality=100,method=6);json.dump({q:[*pos[v[0]],v[1],v[2]] for q,v in ix.items()},open(f'{OUT}/{k}.json','w'),separators=(',',':'));print(k,len(ix),len(F),A.shape,os.path.getsize(f'{OUT}/{k}.webp')//1024,'KB',flush=True)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);T=[(n,c,I) for n in(sys.argv[2].split(',') if len(sys.argv)>2 else [k for k in GENTE if k not in MORA]) for c in(range(3) if len(sys.argv)<4 else [int(sys.argv[3])]) for I in(sys.argv[4] if len(sys.argv)>4 else 'gaud')]
    with Pool(2) as p:p.map(faz,T,1)
