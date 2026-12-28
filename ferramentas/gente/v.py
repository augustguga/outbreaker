import sys,time;from corpo import *
def folha(L,out,z=3,cols=6,bg=(74,70,88)):
    t=time.time();F=[quadro(*q)[0] for q in L];h,w=F[0].shape[:2];R=(len(F)+cols-1)//cols;o=Image.new('RGB',(w*z*min(cols,len(F)),h*z*R),bg)
    for i,f in enumerate(F):im=Image.fromarray((f*255).astype(np.uint8)).resize((w*z,h*z),0);o.paste(im,(i%cols*w*z,i//cols*h*z),im)
    o.save(out);print(o.size,round(time.time()-t,1),'s')
if __name__=='__main__':
    folha([(n,0,P(),v) for n in GENTE for v in 'dru'],'/tmp/sh/g1.png',2,6)
