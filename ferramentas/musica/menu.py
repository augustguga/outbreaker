"""A trilha do menu: medieval sombrio em do grave, original. O riff rola de tres em tres: a corda grave anda e duas cordas soltas (sol e do) ficam soando.
Sem distorcao: alaude grave, contrabaixo e violoncelo no riff; monges, coro, viela, sino, orgao e tambores de couro.
Alaude, monges, bigorna, tambores e vento saem de contas; o resto usa os instrumentos do estudio.py. Fecha em laco.
python3 menu.py  -> musicas/pecas/intro.mp3"""
import sys,os,re,subprocess
from estudio import *
from scipy.signal import lfilter,resample_poly
R=np.random.default_rng(66);U=.2;BAR=12*U
SEC=dict(I=(0,8),R=(8,8),S=(16,8),A=(24,8),T=(32,8),B=(40,8),C=(48,8),E=(56,8),F=(64,4));NB=68;FIM=int(NB*BAR*SR);N=FIM+int(6*SR)
def filt(x,t,f,o=2):return sosfilt(butter(o,f,t,fs=SR,output='sos'),x,axis=0)
def pico(x,f,Q,dB):
    w=2*np.pi*f/SR;A=10**(dB/40);s=np.sin(w)/(2*Q);c=np.cos(w);a0=1+s/A
    return lfilter(np.array([1+s*A,-2*c,1-s*A])/a0,[1,-2*c/a0,(1-s/A)/a0],x,axis=0)
hz=lambda m:440*2**((m-69)/12)
def pan(x,p):return np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.41
def soma(y,t,x,g=1):
    a=int(t*SR)
    if a<0:x=x[-a:];a=0
    m=min(len(x),len(y)-a)
    if m>0:y[a:a+m]+=x[:m]*g
def corda(f,d,mudo=0,brilho=.6,pal=.12,cauda=7):
    n=int(d*SR);S=.5 if mudo else .3;D=SR/f-S;k=int(D);a=D-k;e=lfilter([brilho],[1,brilho-1],R.uniform(-1,1,k+2));p=max(1,int(k*pal));e[p:]-=.9*e[:-p].copy();e-=e.mean()
    x=np.zeros(n);m=min(n,len(e));x[:m]=e[:m];ro=.001**(1/(f*(.30 if mudo else cauda)))
    den=np.zeros(k+3);den[0]=1;den[k]=-ro*(1-S)*(1-a);den[k+1]=-ro*((1-S)*a+S*(1-a));den[k+2]=-ro*S*a
    return lfilter([1],den,x)/np.sqrt((e**2).mean())
# ---------- harmonia: fundamental de cada compasso (do = 36) e melodia
H=dict(R='C C Db C C Ab Db C',S='C Ab Bb Eb Ab F G G',C='C Ab Eb Bb F C Db G',F='C C Db G')
for a,b in('IR','AR','BR','ER','TS'):H[a]=H[b]
# casas da corda grave, um numero por grupo de tres notas
R1=[[0,7,8,7],[0,3,5,3],[1,0,1,5],[3,1,0,0],[0,7,8,10],[12,10,8,7],[5,3,1,3],[0,0,1,2]]
R2=[[12,12,15,14],[12,8,7,8],[10,10,14,12],[10,7,5,7],[8,8,12,10],[8,5,3,5],[7,8,11,8],[7,7,7,7]]
RI=dict(I=R1,R=R1,A=R1,B=R1,E=R1,S=R2,T=R2)
G0=dict(C=36,Db=37,Eb=39,F=41,Gb=42,G=43,Ab=44,Bb=46)
TRI=dict(C='C Eb G',Db='Db F Ab',Eb='Eb G Bb',F='F Ab C',Gb='Gb Bb Db',G='G B D',Ab='Ab C Eb',Bb='Bb D F')
MA='G4.6 Eb4.3 F4.3|G4.3 Ab4.3 G4.6|F4.6 Db4.3 Eb4.3|C4.9 -.3|G4.6 C5.3 Bb4.3|Ab4.3 G4.3 Eb4.6|F4.6 Ab4.3 F4.3|G4.6 C4.6'
MS='C5.6 Eb5.3 D5.3|C5.3 Ab4.3 C5.6|D5.6 F5.3 D5.3|Eb5.3 D5.3 Bb4.6|C5.6 Eb5.3 C5.3|Ab4.3 C5.3 F5.6|D5.3 Eb5.3 D5.3 B4.3|G4.6 B4.3 D5.3'
MSt='G4.6 C5.3 Bb4.3|Ab4.3 Eb4.3 Ab4.6|Bb4.6 D5.3 Bb4.3|G4.3 Bb4.3 G4.6|Ab4.6 C5.3 Ab4.3|F4.3 Ab4.3 C5.6|B4.3 C5.3 B4.3 G4.3|D4.6 G4.3 B4.3'
MC='C5.6 Bb4.2 C5.1 G4.3|Ab4.4 Bb4.1 C5.1 Eb5.6|Eb5.4 D5.1 C5.1 Bb4.6|D5.3 C5.2 Bb4.1 F4.6|Ab4.4 G4.1 F4.1 C5.6|C5.2 Bb4.1 G4.3 Eb4.6|F4.3 Ab4.3 Db5.4 C5.1 Bb4.1|B4.6 G4.3 D5.3'
MCt='Eb4.6 D4.2 Eb4.1 Eb4.3|C4.4 D4.1 Eb4.1 Ab4.6|G4.4 F4.1 Eb4.1 G4.6|F4.3 Eb4.2 D4.1 D4.6|F4.4 Eb4.1 C4.1 Ab4.6|Eb4.2 D4.1 Eb4.3 C4.6|Db4.3 F4.3 Ab4.4 Ab4.1 F4.1|G4.6 D4.3 B4.3'
MF_='C4.3 Eb4.3 G4.4 F4.1 Eb4.1|F4.2 Eb4.1 D4.3 C4.6|Db4.3 F4.3 Ab4.6|G4.3 D4.3 B3.6'
def le(m):
    o=[]
    for i,b in enumerate(m.split('|')):
        t=0
        for w in b.split():
            a,d=w.split('.')
            if a!='-':o.append((i*12+t,int(d),nota(a)))
            t+=int(d)
        assert t==12,(b,t)
    return o
# ---------- guitarras de base: (tempo em unidades, duracao, abafada, forca)
CAV=[(0,3,0,1),(3,1,1,1),(4,1,1,.8),(5,1,1,.9),(6,3,0,.95),(9,1,1,1),(10,1,1,.8),(11,1,1,.9)]
def golpes():
    b0=SEC['C'][0]
    for i,r in enumerate(H['C'].split()):
        for t,d,m,v in CAV:yield (b0+i)*12+t,d,m,v,G0[r]
    yield SEC['F'][0]*12,20,0,1,36
def rola(secs,solto=0):
    "(tempo, duracao, nota, forca, corda): a grave anda, sol e do ficam soando"
    for s in secs:
        for i,c in enumerate(RI[s]):
            for g,f in enumerate(c):
                t=(SEC[s][0]+i)*12+g*3;yield t,3.05+solto,36+f,1.12 if g%2==0 else 1,0;yield t+1,2.9+solto,43,.72,1;yield t+2,2.9+solto,48,.78,2
def toca(L,brilho,cauda,ab=0):
    y=np.zeros(N)
    for t,d,m,v,c in L:
        z=corda(hz(m)*(1+R.normal(0,.0007)),d*U+.03,0,brilho,.1+R.uniform(0,.05),cauda);k=int(.025*SR);z[-k:]*=np.linspace(1,0,k);soma(y,t*U+R.normal(0,.0035)+.004,z,v*R.uniform(.93,1.05))
    return y
def base(lado):
    "alaude grave de tripa: corda escura, caixa de madeira, sem amplificador"
    x=toca(rola('IRSATBE',1.2),.34,5.5)
    for t,d,m,v,g in golpes():
        for j,iv in enumerate((0,7,12)):
            if m and j==2:continue
            z=corda(hz(g+iv)*(1+R.normal(0,.0007)),d*U+.35,0,.34,.13,4);z[-2000:]*=np.linspace(1,0,2000);soma(x,t*U+j*.012+R.normal(0,.003),z,v*(.8 if m else 1)*(1-.12*j))
    x=pico(pico(pico(x,112,1.6,4),215,1.8,3),1500,.8,-2.5);x=filt(x,'low',2900 if lado<0 else 3300);return x/np.percentile(abs(x[abs(x)>1e-4]),97)
def baixao():
    y=np.zeros(N)
    for t,d,m,v,g in golpes():
        if not m:z=corda(hz(g-12),d*U,0,.25,.25,6);z[-900:]*=np.linspace(1,0,900);soma(y,t*U,z,v)
    for t,d,m,v,c in rola('RSATBE'):
        if c==0:z=corda(hz(m-12),d*U,0,.25,.25,6);z[-900:]*=np.linspace(1,0,900);soma(y,t*U,z,v*.95)
    return filt(y,'low',420)
# ---------- monges: pregas vocais desencontradas e a boca em 'o' que abre para 'a'
def monges(L):
    "L: (compasso, compassos, notas, forca)"
    o=np.zeros((N,2))
    for b,k,ns,v in L:
        d=k*BAR+.5;n=int(d*SR);q=np.arange(n)/SR;env=np.clip(q/.5,0,1)**1.2*np.clip((d-q)/.7,0,1)
        for m in ns:
            for j in range(5):
                f=hz(m)*(1+R.normal(0,.0035))*(1+.0045*np.clip(q-.5,0,1)*np.sin(2*np.pi*R.uniform(4.3,5.5)*q+R.uniform(0,6))+.004*np.interp(q,np.arange(0,d+1,.25),R.normal(size=len(np.arange(0,d+1,.25)))));ph=np.cumsum(f)/SR+R.uniform();u=ph%1
                g=np.where(u<.6,np.sin(np.pi*u/.6)**2*(1-u*.3),0);g=np.diff(g,prepend=0)*SR/hz(m)/6+R.normal(size=n)*.012;ab=.5+.5*np.sin(np.pi*np.clip(q/d,0,1));x=np.zeros(n);tam=R.uniform(.94,1.05)
                for(fo,fa,bw,w)in((400,640,80,1),(780,1050,100,.62),(2450,2500,170,.16),(2900,2950,200,.12)):
                    for F,peso in((fo,1-ab*.75),(fa,ab*.75)):
                        r=np.exp(-np.pi*bw/SR);x+=lfilter([1-r],[1,-2*r*np.cos(2*np.pi*F*tam/SR),r*r],g)*w*peso
                soma(o,b*BAR-.12+R.uniform(0,.09),pan(x*env,R.uniform(-.75,.75)),v)
    return o
def nz(d):return R.normal(size=int(d*SR))
def surdo(f):q=np.arange(int(.9*SR))/SR;return np.sin(2*np.pi*(f*q+1.8*(1-np.exp(-q*22))))*np.exp(-q*5.2)+filt(nz(.9),'band',[300,2500])*np.exp(-q*45)*.5
def bigorna():
    q=np.arange(int(1.6*SR))/SR;return sum(np.sin(2*np.pi*f*q+R.uniform(0,6))*np.exp(-q*k)*w for f,k,w in((623,5,.5),(1187,6,1),(1741,8,.8),(2689,10,.7),(3907,15,.5),(5230,22,.35)))*.4+filt(nz(1.6),'high',3000)*np.exp(-q*120)
def sino(f=65.4,d=9):
    q=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*f*r*q*(1+e)+R.uniform(0,6))*np.exp(-q*k)*w for r,k,w in((1,.35,.8),(2,.5,1),(2.4,.7,.85),(3,.9,.45),(4,1.2,.55),(5.35,1.9,.35),(6.8,2.7,.22),(8.2,3.8,.15)) for e in(0,.0011))*np.clip(q/.003,0,1)*.4
def bateria():
    seco=np.zeros((N,2));sala=np.zeros((N,2))
    def b(t,x,g,p=0,s=.3):x=pan(x,p);soma(seco,t*U+R.normal(0,.002),x,g);soma(sala,t*U,x,g*s)
    # tambores de couro: (tempo, nota, forca)
    TB=dict(R=((0,50,1),(9,64,.45)),S=((0,50,1),(6,64,.5),(9,82,.35)),A=((0,50,1),(3,82,.3),(6,58,.75),(9,82,.4),(11,82,.3)),T=((0,50,1),(3,82,.35),(5,82,.25),(6,58,.8),(9,82,.45),(11,82,.35)),C=((0,48,1.1),(3,58,.5),(6,50,.95),(9,64,.6),(10,82,.4),(11,82,.45)),E=((0,48,1.1),(2,82,.3),(3,64,.6),(5,82,.35),(6,50,1),(8,82,.35),(9,64,.7),(10,82,.4),(11,82,.5)))
    for s in TB:
        b0,n=SEC[s]
        for i in range(n):
            t=(b0+i)*12;vira=i%8==7
            for k,f,g in TB[s]:
                if not(vira and k>6):b(t+k,surdo(f),g,0 if f<60 else .3 if k%2 else -.3,.55)
            if vira:
                for j,(k,f) in enumerate(((7,96),(8,84),(9,72),(10,64),(11,56))):b(t+k,surdo(f),.5+.09*j,.4-.2*j,.6)
            if s in'RE' and i%2:b(t+9,bigorna(),.12,.4,.9)
    for i in range(8):
        t=(SEC['B'][0]+i)*12
        for k,f,g in((0,62,.8),(5,84,.3),(6,62,.55),(9,84,.42),(11,84,.3)):b(t+k,surdo(f),g,-.1 if f<70 else .25,.6)
    for i in(4,5,6,7):
        for k,g in((0,.6),(9,.3),(11,.4)):b(i*12+k,surdo(58),g,0,.9)
    return seco,sala
def orquestra():
    P=Peca('intro',12,240,sala=3.4,molhado=.4,semente=66)
    P.t=NB*12
    def ev(inst,L,b0,v,pn=0,mol=1,tag='t',o=0,leg=1):
        E=P.canal(inst,pn,mol,tag)
        for t,d,m in L:E.append((max(0,b0*12+t+R.normal(0,.03)),d*leg,m+12*o,v*R.uniform(.93,1.05)))
    def ac(inst,s,v,pn,c,tag='p',mol=1.2):
        ant=None;E=P.canal(inst,pn,mol,tag);b0=SEC[s][0]
        for i,r in enumerate(H[s].split()):
            ant=voz([nota(x+'0')%12 for x in TRI[r].split()],c,ant)
            for m in ant:E.append(((b0+i)*12,12.3,m,v))
    def alaude(s,v,pn=.3):
        E=P.canal('nylon',pn,1,'a');b0=SEC[s][0];ant=None
        for i,r in enumerate(H[s].split()):
            ant=voz([nota(x+'0')%12 for x in TRI[r].split()],55,ant);bx=G0[r]
            for k,p in enumerate((bx,ant[1],ant[2],ant[0],ant[2],ant[1])*2):E.append(((b0+i)*12+k+R.normal(0,.02),3,p if k!=6 else bx+7,v*(1.15 if k%6==0 else .9)))
    ev('contra',[(12*i,12,G0[r]-(0 if G0[r]<43 else 12)) for i,r in enumerate(H['I'].split())][4:],0,56,0,.6,'o');ev('rabeca',[(48,48,48),(48,48,55)],0,40,-.2,1,'z')
    ac('cordas','S',56,.2,58,'p2');ac('coro','S',50,0,55)
    ev('trombone',le(MA),24,92,.2,1,'m',-1);ev('coro',le(MA),24,104,0,1.3,'m',-1);ev('cello',le(MA),24,86,-.2,1,'t',-1);ev('rabeca',le(MA),24,74,-.1,1,'t2');ac('orgao','A',50,.1,50)
    ac('orgao','T',58,.1,50);ac('coro','T',56,0,55);ac('cordasr','T',48,-.2,52,'p2')
    # as mesmas voltas do riff, agora em alaude e bandolim, com a viela cantando
    E=P.canal('nylon',.3,1,'a')
    for q,d,m,v,c in rola('B'):E.append((q+R.normal(0,.03),4,m+12 if c==0 else m,72*v))
    ev('rabeca',le(MA),40,98,-.15,1,'m');ev('bandolim',[(q-480,2,m+12) for q,d,m,v,c in rola('B') if c==0],40,64,-.35,1,'t');ev('apito',[x for x in le(MA) if x[0]>=48],40,46,.4,1.4,'t2',1);ev('rabeca',[(0,96,48),(0,96,55)],40,44,.1,1,'z')
    ev('coro',le(MC),48,108,0,1.3,'m',-1);ev('trompa',le(MC),48,90,-.3,1.2,'t',-1);ev('cordas',le(MC),48,76,.25,1.1,'t2');ev('cello',le(MC),48,84,.15,1,'t4',-1);ac('orgao','C',62,.1,50);ac('cordasr','C',50,-.2,52,'p2')
    ev('coro',le(MA),56,110,0,1.3,'m',-1);ev('trombone',le(MA),56,92,.25,1.1,'m',-1);ev('cordas',le(MA),56,84,-.3,1.1,'t2');ac('orgao','E',60,.1,50);ac('cordasr','E',50,-.2,52,'p2')
    for q in'RSATE':
        L=[(t,d,m) for t,d,m,v,c in rola(q) if c==0];ev('cello',L,0,84,-.35,.9,'g');ev('contra',L,0,80,.3,.7,'g',-1 if q in'ST' else 0)
    L=[(t,d,g) for t,d,m,v,g in golpes()];ev('cello',L,0,88,-.35,.9,'g');ev('contra',L,0,80,.3,.7,'g',0)
    # o solo do riff 2: viela, com oboe uma terca abaixo
    ev('rabeca',le(MS),32,100,-.1,1.2,'m');ev('oboe',le(MSt),32,70,.3,1.2,'t')
    ev('timpano',[(12*b+t,3,m) for b in(15,31,47,55,63) for t,m in((9,43),(10,43),(11,43))]+[(12*b,6,36) for b in(8,16,24,32,48,56,64)],0,76,.1,1.3,'o2')
    ev('rabeca',[(0,48,48),(0,48,55)],64,42,-.2,1,'z');ev('contra',[(0,24,36),(24,12,37),(36,12,43)],64,58,0,.6,'o')
    tm=lambda u:np.asarray(u)*U;y=np.zeros((N,2));e=np.zeros((N,2))
    for k,Ev in P.ev.items():
        if not Ev:continue
        x=faixa(P,k,Ev,tm,N).astype(float);x=pan(x.mean(1),P.pan[k])*.6+x*.5
        if I[k[0]][3]!='d' and k[1]!='o':x=filt(x,'high',110,1)
        y+=x;e+=x*P.mol[k]
    return y,e
rms=lambda x:np.sqrt((x[abs(x).max(-1)>1e-3]**2).mean()) if x.ndim>1 else np.sqrt((x[abs(x)>1e-3]**2).mean())
if __name__=='__main__':
    db=lambda d:10**(d/20)
    gl,gr=base(-1),base(1);g=pan(gl,-.6)/rms(gl)+pan(gr,.6)/rms(gr)
    bx=baixao();bx=pan(bx/rms(bx),0)
    mo=monges([(4+i,1,(G0[r]+12-(12 if G0[r]>42 else 0),G0[r]+7),1) for i,r in enumerate(H['I'].split()[4:])]+[(8+i,1,(G0[r],G0[r]+12),1) for i,r in enumerate(H['R'].split())]+[(64,2,(36,43),1),(66,1,(37,44),1),(67,1,(43,50),.9)]);mo/=rms(mo)
    d,ds=bateria();o,oe=orquestra()
    be=np.zeros((N,2))
    for b in(0,4,8,16,24,40,44,64,66):soma(be,b*BAR,pan(sino(),-.1),.5)
    t=np.arange(N)/SR;w=filt(R.normal(size=(N,2)),'band',[180,900]);w*=(.55+.45*np.sin(2*np.pi*t/13+[[0],[1]]).T)*np.interp(t/BAR,[0,7.5,8.5,63,65,68,76],[1,1,.1,.1,1,1,1])[:,None]
    # o bumbo abre espaco no grave das guitarras e do baixo
    y=g*db(-22)+bx*db(-22.5)+mo*db(-24.5)+d*db(-8.5)+o*db(1.5)+be*db(-15)+w*db(-41)
    ev=oe*db(1.5)*.8+mo*db(-24.5)*1.3+ds*db(-8.5)+be*db(-15)*.9+g*db(-22)*.3
    h=ir(3.8);rv=np.stack([fftconvolve(ev[:,c],h[:,c])[:N] for c in(0,1)],1);y+=filt(rv,'high',170,1)*.34
    y[:N-FIM]+=y[FIM:];y=y[:FIM];y=filt(np.vstack([y[-SR:],y]),'high',30)[SR:]
    y=pico(pico(y,95,.6,2.5),3200,.6,-2)
    # cola: compressor lento e saturacao leve
    e=np.sqrt(np.maximum(1e-9,lfilter([1-np.exp(-1/(.06*SR))],[1,-np.exp(-1/(.06*SR))],(y**2).mean(1))));al=np.percentile(e,60);y*=(np.maximum(1,e/al)**-.38)[:,None]
    y*=.16/np.sqrt((y**2).mean());y=np.tanh(y*1.15)/1.15
    out=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas/intro.mp3')
    raw=out+'.f32';y.astype(np.float32).tofile(raw);i=['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
    q=subprocess.run(i+['-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1])
    subprocess.run(i+['-af',f'volume={-17-L}dB,alimiter=limit=.89:level=0:latency=1','-c:a','libmp3lame','-b:a','128k',out]);os.remove(raw);print(round(FIM/SR,1),'s',os.path.getsize(out)//1024,'KB',L)
    for n,x in(('alaude',g*db(-22)),('baixo',bx*db(-22.5)),('monges',mo*db(-24.5)),('bat',d*db(-8.5)),('orq',o*db(1.5)),('sino',be*db(-15)),('eco',rv*.34)):print(n,[round(20*np.log10(np.sqrt((x[int(b*BAR*SR):int((b+k)*BAR*SR)]**2).mean())+1e-9),1) for b,k in SEC.values()])
