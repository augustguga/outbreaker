"""A trilha da cena de abertura. Uma unidade = um segundo, porque cada cena tem hora marcada (js/abertura.js usa os mesmos tempos).
Sete bardos descem tocando juntos. A cada tocha que se apaga, um instrumento some da musica. O ultimo toca sozinho, e alguma coisa responde errado."""
import sys,os
from estudio import *
CENA=[0,11,21,33,44,54,65,76,87]
def seco(P):
    tm=tempo(P);n=int((P.t+7)*SR);s=np.zeros((n,2));e=np.zeros((n,2))
    for k,E in P.ev.items():
        x=faixa(P,k,E,tm,n);pn=P.pan[k];x=x*np.array([np.cos((pn+1)*np.pi/4),np.sin((pn+1)*np.pi/4)])*1.41;s+=x;e+=x*P.mol[k]
    h=ir(P.sala);w=np.stack([fftconvolve(e[:,c],h[:,c])[:n] for c in(0,1)],1);return s+sosfilt(butter(1,150,'high',fs=SR,output='sos'),w,axis=0)*P.molhado
def bota(P,inst,L,v=70,pan=0,mol=1,tag='t'):
    "L: 'segundo:nota:duracao[:forca] ...'"
    E=P.canal(inst,pan,mol,tag)
    for w in L.split():
        q=w.split(':');E.append((float(q[0]),float(q[2]),nota(q[1]),v*(float(q[3]) if len(q)>3 else 1)*P.R.uniform(.95,1.04)))
R=np.random.default_rng(4);N=int((CENA[-1]+3)*SR);T0=np.arange(N)/SR
def banda(lo,hi,n=N,s=None):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),(s or R).normal(size=(n,2)),axis=0)
def curva(*p):return np.interp(T0,[a for a,_ in p],[b for _,b in p])[:,None]
def em(y,t,x,g=1,pan=0):
    a=int(t*SR);x=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.3;m=min(len(x),len(y)-a);y[a:a+m]+=x[:m]*g
def exp(d,k):t=np.arange(int(d*SR))/SR;return t,np.exp(-t*k)
def pulso(f=52,d=.5):t,e=exp(d,11);return np.sin(2*np.pi*(f*t+26*(1-np.exp(-t*26))/26))*e*np.clip(t/.004,0,1)
def coracao(y,t,g=1):em(y,t,pulso(50),g);em(y,t+.27,pulso(44),g*.62)
def passo(y,t,g,pan):t_,e=exp(.5,13);x=banda(60,420,len(t_))*e[:,None]*2.2;em(y,t,x*np.array([1-pan,1+pan]),g);em(y,t,pulso(38,.4),g*1.1,pan);t2,e2=exp(.16,30);em(y,t+.05,banda(1500,5200,len(t2))*e2[:,None],g*.28)
def respiro(y,t,d,g,pan=0,grave=1):
    n=int(d*SR);u=np.arange(n)/n;env=np.sin(np.pi*u)**1.4;x=(banda(260*grave,900*grave,n)+.5*banda(1300*grave,2600*grave,n))*(env*(1+.35*np.sin(2*np.pi*23*u*d*(.6+u*.4))))[:,None];em(y,t,x*np.array([1-pan,1+pan]),g)
def rangido(y,t,d,g,f0=210,f1=330):
    n=int(d*SR);u=np.arange(n)/n;f=f0+(f1-f0)*u+18*np.sin(u*31);ph=np.cumsum(f)/SR;s=((ph%1)<.12).astype(float)*(np.clip(np.sin(ph*.9)+.7,0,1));x=sosfilt(butter(2,[500,3200],'band',fs=SR,output='sos'),s-s.mean())*np.sin(np.pi*u)**.6;em(y,t,x,g,.3)
# o tema dos bardos, em re: (segundo, nota, duracao)
TA=[(0,'D4',1.2),(1.2,'F4',.6),(1.8,'G4',.6),(2.4,'A4',1.7),(4.2,'C5',.9),(5.1,'Bb4',.5),(5.6,'A4',1.1),(6.8,'G4',.6),(7.4,'F4',.6),(8,'E4',.95),(9,'D4',1.9)]
TB=[(0,'A4',1.2),(1.2,'C5',.6),(1.8,'D5',.95),(2.8,'C5',.6),(3.4,'A4',1.3),(4.8,'G4',.6),(5.4,'Bb4',.6),(6,'A4',1.2),(7.3,'F4',.6),(7.9,'G4',.6),(8.5,'E4',1),(9.3,'D4',.7)]
# a resposta: quase as mesmas notas. O quase e o que da medo
TE=[(0,'D4',1.2),(1.2,'F4',.6),(1.8,'G#4',.8),(2.6,'A4',1.5),(4.3,'C#5',1),(5.3,'Bb4',.5),(5.9,'Ab4',1.3)]
def canta(P,inst,T,t0,v,pan=0,mol=1,tag='t',o=0,ate=1e9,k=1,de=0):
    E=P.canal(inst,pan,mol,tag)
    for a,n,d in T:
        t=t0+a*k
        if t<ate and a>=de:E.append((t+P.R.uniform(-.012,.012),min(d*k*1.04,ate-t+.05),nota(n)+12*o,v*P.R.uniform(.93,1.05)))
ACR=[('D2','D3','A3','D4','F4'),('C2','C3','G3','C4','E4'),('Bb1','Bb2','F3','Bb3','D4'),('A1','A2','E3','A3','C#4')]
def dedilha(P,inst,t0,t1,v,pan,mol=1,tag='q',p=.6,orn=(1,3,2,4,2,3)):
    E=P.canal(inst,pan,mol,tag);t=t0;i=0
    while t<t1-.05:
        A=ACR[int((t-t0)/2.75)%4]
        if i%5==0:E.append((t,2.2,nota(A[1]),v*1.05))
        E.append((t+.004,p*2.2,nota(A[orn[i%6]]),v*(.86 if i%2 else .95)*P.R.uniform(.92,1.06)));t+=p;i+=1
def tambor(P,t0,t1,v,ate=1e9):
    E=P.canal('taiko',-.15,.9,'d');F=P.canal('bumbo',-.1,.9,'d');t=t0;i=0
    while t<min(t1,ate):
        if i%4==0:F.append((t,1.2,nota('D2'),v))
        elif i%4 in(2,3):E.append((t,.7,nota('A2') if i%4==2 else nota('D3'),v*(.62 if i%4==2 else .4)))
        t+=.6;i+=1
def main(dest):
    # ---- 1 a 4: sete bardos, depois seis, depois um
    P=Peca('a',1,60,sala=4.8,molhado=.5);P.t=43.8
    canta(P,'flauta',TA,.6,74,.35,1.4,'m',1);canta(P,'rabeca',TA,.6,46,-.4,1.2,'t');dedilha(P,'nylon',.3,11,62,-.2);dedilha(P,'dulcimer',.6,11,42,.45,1.4,'z',.6,(3,4,2,3,4,1));tambor(P,.6,11,72)
    bota(P,'coro','0:D3:5.4:.7 0:A3:5.4:.6 5.5:Bb2:2.8:.8 5.5:F3:2.8:.7 8.2:A2:3:.85 8.2:E3:3:.8',62,0,1.5,'p')
    bota(P,'contra','0:D2:5.5:.7 5.5:Bb1:2.7:.8 8.2:A1:2.9:.8',60,0,.8,'b')
    # Vesper: o coro abre, tudo desacelera
    canta(P,'oohs',TB,11.2,66,.1,1.9,'m');canta(P,'rabeca',TB,11.2,44,-.4,1.3,'t');dedilha(P,'nylon',11.2,21,48,-.2,1.2,'q',.6);dedilha(P,'harpa',11.2,21,40,.45,1.8,'z',.6,(2,3,4,3,2,4));tambor(P,11.2,21,44)
    bota(P,'coro','11:D3:4.9 11:F3:4.9:.9 11:A3:4.9:.9 16:G2:2.4 16:Bb3:2.4 18.4:A2:2.8 18.4:E3:2.8 18.4:C#4:2.8',72,0,1.7,'p');bota(P,'contra','11:D1:5:1 16:G1:2.4 18.4:A1:2.8',74,0,.9,'b');bota(P,'sinos','11.4:D4:4:.6 16:G3:3:.5',46,.3,2,'c')
    # as tochas: flauta em 25.2, tambor em 28.6, saltério em 31.4
    canta(P,'flauta',TA,21.4,72,.35,1.4,'m',1,25.2);canta(P,'rabeca',TA,21.4,50,-.4,1.2,'t',0,33);dedilha(P,'nylon',21.3,33,60,-.2);dedilha(P,'dulcimer',21.6,31.4,40,.45,1.4,'z',.6,(3,4,2,3,4,1));tambor(P,21.6,33,66,28.6)
    bota(P,'contra','25.3:Eb2:3.2:.55 28.7:C#2:4.2:.8',58,0,1,'b');bota(P,'trem','25.3:D4:2.6:.5 25.3:Eb4:2.6:.45 28.7:C#4:2.6:.7 28.7:D4:2.6:.65 31.4:C4:2.2:.8 31.4:Db4:2.2:.8',42,.2,1.6,'p')
    # um só. E a resposta
    canta(P,'nylon',TA,33.6,70,-.12,1.3,'m',0,41.7);bota(P,'nylon','33.6:D3:2.5:.7 36.6:Bb2:2.5:.65 39.2:A2:2.5:.65',52,-.12,1.3,'q')
    canta(P,'oohs',TE,36.9,50,.62,2.6,'u',0,41.6);canta(P,'misterio',TE,36.9,34,.6,2.2,'a')
    canta(P,'oohs',[(0,'E4',.9),(1,'Eb4',1.4)],42.1,70,.3,2.4,'u');canta(P,'coro',[(0,'E3',.9),(1,'Eb3',1.4)],42.1,60,.2,2.4,'u')
    A=seco(P);A=A/np.abs(A[:int(43*SR)]).max()*.86
    # ---- 5 a 8
    Q=Peca('b',1,60,sala=4.8,molhado=.55);Q.t=88
    bota(Q,'contra','46.4:D1:7.4:1 46.4:Eb2:7.4:.6',70,0,1,'b');bota(Q,'misterio','46.5:Eb3:7 46.5:D3:7',32,.2,1.5,'p');bota(Q,'trem','48.2:C#5:5:.7 48.2:D5:5:.7 49.6:G5:3.6:.9 49.6:Ab5:3.6:.9',62,0,1.3,'p');bota(Q,'orq','50.4:C#3:3:1',86,0,1.2,'d')
    bota(Q,'pizz',' '.join(f'{48.6+i*.42-(i*i)*.012:.2f}:{["D3","Ab3","Eb3","A3"][i%4]}:.4:{.5+i*.05}' for i in range(10)),64,-.2,1,'q')
    # a vila cai
    t,k=54.2,.6
    while t<63.6:
        bota(Q,'taiko',f'{t}:D2:1.2:{.8+.02*(t-54)} {t+k/2}:F2:.7:.5 {t+k*.75}:A2:.5:.42',84,-.1,.9,'d');t+=k;k=max(.42,k*.985)
    canta(Q,'cordasr',TA,54.2,88,-.2,1,'m',0,1e9,.84);canta(Q,'trombone',TA,54.2,64,.25,1,'t',-1,1e9,.84);bota(Q,'coro','54.2:D3:2.3 54.2:A3:2.3 54.2:F4:2.3 56.5:C3:2.3 56.5:G3:2.3 56.5:E4:2.3 58.8:Bb2:2.3 58.8:F3:2.3 58.8:D4:2.3 61.1:A2:2.6 61.1:E3:2.6 61.1:C#4:2.6',86,0,1.4,'p');bota(Q,'contra','54.2:D2:2.3 56.5:C2:2.3 58.8:Bb1:2.3 61.1:A1:3.4',84,0,.8,'b');bota(Q,'sinos','54.4:D4:3 58.8:Bb3:3 61.6:A3:3',70,.4,1.6,'c')
    # Osric: calor de fogueira. A segunda voz erra uma nota, uma vez so
    canta(Q,'cello',TA,65.6,80,-.1,1.1,'m',-1,1e9,.86);bota(Q,'nylon','65.6:D3:2.4 66.4:A3:1.6:.8 67.2:D4:1.6:.8 68:C3:2.4 68.8:G3:1.6:.8 69.6:E4:1.6:.8 70.4:Bb2:2.4 71.2:F3:1.6:.8 72:D4:1.6:.8 72.8:A2:2.6 73.6:E3:1.6:.8 74.4:C#4:1.6:.8',58,.25);bota(Q,'cordas','65.6:D3:4.6:.7 65.6:F3:4.6:.6 70.4:Bb2:2.4:.7 70.4:D3:2.4:.7 72.8:A2:3:.7 72.8:E3:3:.7',36,0,1.3,'p');bota(Q,'misterio','73.4:Ab3:2.4 73.4:G#4:2.4:.7',40,.55,2.2,'a')
    t,k=76.3,.86
    while t<84.4:bota(Q,'taiko',f'{t}:D2:1.4:{.5+.07*(t-76)}',86,0,.9,'d');t+=k;k=max(.3,k*.9)
    canta(Q,'nylon',TA,76.4,54,-.15,1.6,'q',0,83);bota(Q,'contra','76.2:D2:8.2:1',76,0,.8,'b');bota(Q,'cordasr','78:A3:6.4:.6 79:D4:5.4:.8 80:F4:4.4:.9 81:Ab4:3.4:1 82:C#5:2.4:1.15 83:E5:1.4:1.3 83.7:G5:.7:1.4',84,-.1,.9,'m');bota(Q,'coro','80:D3:4.4:.8 80:Ab3:4.4:.8 82:D4:2.4:1.1',74,0,1.2,'p')
    B=seco(Q);B=B/np.abs(B).max()*.86;g=int(84.45*SR);B[g:]=0;B[g-300:g]*=np.linspace(1,0,300)[:,None]
    y=np.zeros((N,2));y[:min(N,len(A))]+=A[:N];y[:min(N,len(B))]+=B[:N]
    # ---- ar, corpo e chao
    v=banda(120,700)*(.55+.45*np.sin(2*np.pi*.09*T0+.7)*np.sin(2*np.pi*.047*T0))[:,None]
    y+=v*curva((0,.02),(21,.014),(33,.02),(44,.03),(46,.05),(54,.02),(65,.012),(76,.012),(84.4,.045),(84.45,0),(90,0))
    # os passos dos sete na escada; depois menos
    for i in range(18):passo(y,.9+i*.6,.05,[-.4,.4][i%2])
    for i in range(12):passo(y,21.6+i*.9,.05,[-.3,.3][i%2])
    # ela respira: enorme e devagar
    for a in(11.6,16.4):respiro(y,a,2.4,.3,0,.32);respiro(y,a+2.5,2.2,.2,0,.24)
    # cada chama que morre
    for a in(25.15,28.55,31.35,41.7):
        tt,e=exp(.9,5);em(y,a,banda(300,2400,len(tt))*e[:,None],.34);em(y,a,pulso(40,.7),.3)
    for a,g in((38.4,.2),(39.6,.24),(40.6,.3),(41.3,.36),(43,.42)):coracao(y,a,g)
    respiro(y,42.2,1.9,.34,.5,.6)
    # o cervo: ossos, e um som que era um berro
    for a,p in((47.6,-.2),(48.4,.1),(49,.3),(49.5,-.1),(49.9,.2)):rangido(y,a,.5,.13,R.uniform(120,240),R.uniform(300,520))
    for i in range(14):
        a=47.8+i*.19+R.uniform(0,.06);tt,e=exp(.05,R.uniform(80,240));em(y,a,banda(900,5200,len(tt))*e[:,None],R.uniform(.1,.24),R.uniform(-.4,.4))
    n=int(2.6*SR);u=np.arange(n)/n;f=np.interp(u,[0,.2,.6,1],[360,560,240,90]);ph=np.cumsum(f*(1+.03*np.sin(2*np.pi*27*u*2.6)))/SR;z=np.tanh(3*np.sin(2*np.pi*ph)+1.6*np.sin(2*np.pi*ph*1.063))*np.sin(np.pi*u)**.5;em(y,50.4,sosfilt(butter(2,[180,2600],'band',fs=SR,output='sos'),z),.17,.1)
    # fogo da vila e fogueira de Osric
    for a0,a1,q,g in((54,65,90,.2),(65.4,76,26,.13)):
        for i in range(q):
            a=R.uniform(a0,a1);tt,e=exp(.05,R.uniform(60,220));em(y,a,banda(700,4200,len(tt))*e[:,None],R.uniform(.05,g),R.uniform(-.7,.7))
    k=76.6;p=.95
    while k<84.3:coracao(y,k,.18+.05*(k-76.6));k+=p;p=max(.42,p*.9)
    rangido(y,84.75,1.1,.12,150,230);respiro(y,85.5,1.4,.95,.55,.85)
    y=sosfilt(butter(2,26,'high',fs=SR,output='sos'),y,axis=0);y=np.tanh(y*1.1)/1.1;y=y[:int(88.2*SR)];y[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))[:,None]
    raw=dest+'.f32';y.astype(np.float32).tofile(raw);i=['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',raw];q=subprocess.run(i+['-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1])
    subprocess.run(i+['-af',f'volume={-16-L}dB,alimiter=limit=.9:level=0:latency=1','-c:a','libmp3lame','-b:a','128k',dest+'.mp3'],capture_output=True);os.remove(raw);print(L,os.path.getsize(dest+'.mp3')//1024,'KB')
    m=np.abs(y).max(1)
    for a,b in zip(CENA,CENA[1:]):z=y[int(a*SR):int(b*SR)];print(f'{a:5.1f}-{b:5.1f}  rms {20*np.log10(np.sqrt((z**2).mean())+1e-9):6.1f}  pico {np.abs(z).max():.2f}')
main(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas/abertura'))
