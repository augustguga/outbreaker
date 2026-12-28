"""Estudio do OUTBREAKER: le uma partitura, toca com instrumentos gravados (GeneralUser GS), humaniza, mistura e fecha o laco.
Precisa: pip install tinysoundfont numpy scipy; npm pack generaluser (GeneralUser.sf2); ffmpeg.
SF2=/caminho/GeneralUser.sf2 python3 partituras.py [nome ...]"""
import os,re,subprocess,numpy as np,tinysoundfont as T
from scipy.signal import fftconvolve,butter,sosfilt
SR=44100;SF=os.environ.get('SF2','/tmp/sf/package/GeneralUser.sf2')
# nome: (banco, programa, volume, tipo) — s sustenta com arco/sopro, p dedilha
I=dict(piano=(0,0,.8,'p'),rhodes=(0,4,.8,'p'),celesta=(0,8,.7,'p'),glock=(0,9,.4,'p'),caixinha=(0,10,.8,'p'),vibra=(0,11,.7,'p'),marimba=(0,12,.9,'p'),xilo=(0,13,.5,'p'),sinos=(0,14,.6,'p'),dulcimer=(0,15,.7,'p'),acordeao=(8,21,.5,'s'),nylon=(0,24,1,'p'),aco=(0,25,.8,'p'),uke=(8,24,.9,'p'),bandolim=(16,25,.6,'p'),baixo=(0,32,1,'p'),cello=(0,42,.95,'s'),contra=(0,43,1,'s'),pizz=(0,45,.8,'p'),harpa=(0,46,.9,'p'),timpano=(0,47,.9,'p'),cordas=(0,49,.62,'s'),cordasr=(0,48,.65,'s'),trem=(0,44,.6,'s'),coro=(0,52,.55,'s'),oohs=(0,53,.5,'s'),trompa=(0,60,.7,'s'),trombone=(0,57,.6,'s'),oboe=(0,68,.55,'s'),fagote=(0,70,.7,'s'),clarinete=(0,71,.6,'s'),flauta=(0,73,.65,'s'),pan=(0,75,.6,'s'),shaku=(0,77,.65,'s'),apito=(0,78,.45,'s'),ocarina=(0,79,.5,'s'),orgao=(8,19,.4,'s'),fantasia=(0,88,.45,'s'),quente=(0,89,.5,'s'),voz=(0,91,.45,'s'),misterio=(11,96,.4,'s'),solar=(11,89,.35,'s'),sitar=(0,104,.6,'p'),koto=(0,107,.7,'p'),kalimba=(0,108,.9,'p'),rabeca=(0,110,.5,'s'),taiko=(0,116,1,'p'),bumbo=(8,116,1,'p'),coracao=(4,126,1,'p'),bateria=(120,0,.8,'d'),vassoura=(120,40,.8,'d'),orq=(120,48,.8,'d'))
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def nota(s):
    m=re.match(r'([A-G])([#b]*)(-?\d)$',s);assert m,s
    return PC[m[1]]+m[2].count('#')-m[2].count('b')+12*(int(m[3])+1)
QL={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'m7b5':(0,3,6,10),'dim':(0,3,6),'dim7':(0,3,6,9),'sus4':(0,5,7),'sus2':(0,2,7),'add9':(0,4,7,14),'m9':(0,3,7,14),'6':(0,4,7,9),'m6':(0,3,7,9),'5':(0,7,12),'mM7':(0,3,7,11),'7b9':(0,4,7,13),'aug':(0,4,8),'M9':(0,4,7,11,14),'9':(0,4,7,10,14),'m11':(0,3,7,10,17),'13':(0,4,10,14,21)}
def acorde(s):
    s,_,b=s.partition('/');m=re.match(r'([A-G][#b]*)(.*)$',s);r=nota(m[1]+'0')%12
    return r,[(r+i)%12 for i in QL[m[2]]],(nota(b+'0')%12 if b else r)
def voz(pcs,centro,ant=None):
    "abre o acorde perto do centro, andando o minimo possivel a partir do acorde anterior"
    best=None;n=len(pcs)
    for inv in range(n):
        for o in range(-2,3):
            v=[];x=None
            for k in range(n):
                p=pcs[(inv+k)%n];q=p+12*((centro//12)+o)
                while x is not None and q<=x:q+=12
                v.append(q);x=q
            c=abs(np.mean(v)-centro)*(.6 if ant else 1.5)+(sum(abs(a-b) for a,b in zip(v,ant)) if ant and len(ant)==n else 0)
            if best is None or c<best[0]:best=(c,v)
    return best[1]
class Frase:
    def __init__(s,U,ac,mel='',mel2=''):
        s.U=U;s.ac=[b.split('+') for b in ac.split()];s.n=len(s.ac);s.mel=s.le(mel);s.mel2=s.le(mel2)
    def le(s,m):
        if not m.strip():return[]
        o=[];bs=[b for b in m.split('|')];assert len(bs)==s.n,(len(bs),s.n,m)
        for i,b in enumerate(bs):
            t=0
            for w in b.split():
                a,_,d=w.partition('.');d=float(eval(d.replace('h','.5'))) if d else 1
                if a[0]=='~':o[-1][1]+=d
                elif a!='-':o.append([i*s.U+t,d,nota(a)])
                t+=d
            assert abs(t-s.U)<1e-6,(i+1,t,b)
        return o
class Peca:
    def __init__(s,nome,U,upm,sala=2.6,molhado=.28,swing=0,grave=0,semente=7):
        s.__dict__.update(nome=nome,U=U,upm=upm,sala=sala,molhado=molhado,swing=swing,grave=grave);s.t=0;s.ev={};s.pan={};s.mol={};s.amb=[];s.rit=[];s.R=np.random.default_rng(semente)
    def canal(s,inst,pan=0,mol=1,tag=''):
        k=(inst,tag);s.ev.setdefault(k,[]);s.pan[k]=pan;s.mol[k]=mol;return s.ev[k]
    def sec(s,F,*cam,rit=0):
        for c in cam:c(s,F,s.t)
        if rit:s.rit.append((s.t+(F.n-1)*F.U,s.t+F.n*F.U,rit))
        s.t+=F.n*F.U
# ---------- camadas ----------
def mel(inst,v=90,o=0,pan=0,de='mel',leg=1.02,mol=1,so=None):
    def f(P,F,t0):
        L=getattr(F,de);E=P.canal(inst,pan,mol,'m')
        if not L:return
        hi=max(n[2] for n in L);lo=min(n[2] for n in L)
        for i,(t,d,m) in enumerate(L):
            if so and not(so[0]<=t//F.U<so[1]):continue
            ph=(t%(F.U*4))/(F.U*4);arco=.86+.2*np.sin(np.pi*min(1,ph*1.15));alt=.92+.14*(m-lo)/max(1,hi-lo);ac=1.05 if t%F.U==0 else 1
            E.append((t0+t+P.R.normal(0,.018),d*leg,m+12*o,v*arco*alt*ac*P.R.uniform(.95,1.04)))
    return f
def arp(inst,pat,passo=1,c=57,v=62,pan=0,dur=2,mol=1,bx=False,tag='a',so=None):
    "pat: indices das notas do acorde (-1 cala, 9 = baixo); passo em unidades"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag);ant=None;N=int(round(F.U/passo))
        for i,b in enumerate(F.ac):
            if so and not(so[0]<=i<so[1]):continue
            for k in range(N):
                a=b[min(len(b)-1,k*len(b)//N)];r,pcs,bs=acorde(a)
                if k==0 or len(b)>1 and k*len(b)%N<len(b):ant=voz(pcs,c,ant)
                p=pat[k%len(pat)] if not isinstance(pat[0],list) else pat[i%len(pat)][k%len(pat[0])]
                if p<0:continue
                m=(bs+12*((c-14)//12) if p==9 else ant[p%len(ant)]+12*(p//len(ant)))
                s=P.swing*passo if k%2 else 0
                E.append((t0+i*F.U+k*passo+s+P.R.normal(0,.02),dur,m,v*(1.12 if k==0 else .9+.1*((k*2)%N==0))*P.R.uniform(.88,1.06)))
    return f
def pad(inst,c=58,v=58,pan=0,mol=1.2,tag='p',leg=1.04,so=None,n=None):
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag);ant=None
        for i,b in enumerate(F.ac):
            if so and not(so[0]<=i<so[1]):continue
            for j,a in enumerate(b):
                r,pcs,bs=acorde(a);ant=voz(pcs[:n] if n else pcs,c,ant);d=F.U/len(b)
                for m in ant:E.append((t0+i*F.U+j*d,d*leg,m,v*(.9+.16*np.sin(np.pi*(i%4)/4+.4))))
    return f
def baixo(inst,pat,o=2,v=80,pan=0,mol=.5,tag='b',so=None):
    "pat: lista de (tempo,duracao,grau,forca) com grau 0 fundamental, 5 quinta, 8 oitava, 3 terca"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag)
        for i,b in enumerate(F.ac):
            if so and not(so[0]<=i<so[1]):continue
            for t,d,g,x in pat:
                a=b[min(len(b)-1,int(t*len(b)//F.U))];r,pcs,bs=acorde(a);m=bs+12*o
                if m>12*o+9:m-=12
                if g==5:m+=(pcs[2]-r)%12
                if g==3:m+=(pcs[1]-r)%12
                if g==8:m+=12
                if g==-1:m-=1
                E.append((t0+i*F.U+t+P.R.normal(0,.012),d,m+12,v*x*P.R.uniform(.93,1.05)))
    return f
def perc(inst,pat,v=80,pan=0,mol=1,tag='d',cada=1,em=0,so=None):
    "pat: lista de (tempo,nota,forca)"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag)
        for i in range(F.n):
            if i%cada!=em or so and not(so[0]<=i<so[1]):continue
            for t,m,x in pat:E.append((t0+i*F.U+t+P.R.normal(0,.012),1.5,m,v*x*P.R.uniform(.88,1.06)))
    return f
def toque(inst,notas,v=70,pan=0,mol=1.4,tag='t',o=0):
    "notas soltas: 'compasso:tempo:nota:dur ...'"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag)
        for w in notas.split():
            b,t,n,d=w.split(':');E.append((t0+(float(b)-1)*F.U+float(t),float(d),nota(n)+12*o,v*P.R.uniform(.93,1.05)))
    return f
def comp(inst,golpes,c=58,v=60,pan=0,mol=1,tag='c',arr=.03,so=None):
    "acorde batido: golpes=(tempo,duracao,forca), com as notas levemente arpejadas"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag);ant=None
        for i,b in enumerate(F.ac):
            if so and not(so[0]<=i<so[1]):continue
            for t,d,x in golpes if not isinstance(golpes[0],list) else golpes[i%len(golpes)]:
                a=b[min(len(b)-1,int(t*len(b)//F.U))];r,pcs,bs=acorde(a);ant=voz(pcs,c,ant)
                for j,m in enumerate(ant):E.append((t0+i*F.U+t+j*arr+P.R.normal(0,.012),d,m,v*x*P.R.uniform(.88,1.05)))
    return f
def bordao(inst,notas,v=46,pan=0,mol=1,tag='z'):
    "nota pedal continua, como a viela de roda e a gaita"
    def f(P,F,t0):
        E=P.canal(inst,pan,mol,tag)
        for k in range(0,F.n,4):
            for n in notas.split():E.append((t0+k*F.U,min(4,F.n-k)*F.U*1.03,nota(n),v))
    return f
# ---------- render ----------
ALVO=dict(m=(-25,82),a=(-32,52),p=(-34,36),b=(-31,68),d=(-32,62),o=(-31,66),t=(-34,40),u=(-34,48),c=(-32,56),z=(-36,46))
def nivela(x,k,E):
    "mesa de som: cada papel tem um volume alvo, e a forca escrita na partitura desloca dai"
    ref=abs(x).max(1);z=x[ref>ref.max()*.03]
    if not len(z):return x
    r=20*np.log10(np.sqrt((sosfilt(butter(1,140,'high',fs=SR,output='sos'),z,axis=0)**2).mean())+1e-9);a,v0=ALVO.get(k[1],ALVO['d' if I[k[0]][3]=='d' else 'p']);v=max(np.mean([e[3] for e in E[i:i+24]]) for i in range(0,len(E),24))
    if k[1]=='d' and k[0] in('taiko','bumbo','timpano','coracao'):a-=2
    if k[0] in('apito','glock','xilo','celesta','caixinha','bandolim'):a-=2.5
    return x*10**((a+(v-v0)*.17-r)/20)
_S=None
def sint():
    global _S
    if _S is None:_S=T.Synth(gain=-3,samplerate=SR);_S.id=_S.sfload(SF)
    return _S
def tempo(P):
    "mapa de tempo com respiro no fim das frases"
    N=int(P.t*8)+1;g=np.ones(N)
    for a,b,r in P.rit:
        i=np.arange(N)/8;g*=1+r*np.clip((i-a)/(b-a),0,1)*(i<b)
    c=np.concatenate([[0],np.cumsum(g)])/8*60/P.upm
    return lambda u:np.interp(u,np.arange(N+1)/8,c)
def faixa(P,k,E,tm,n):
    s=sint();s.sounds_off(0);inst=k[0];bk,pr,vol,tp=I[inst];s.program_select(0,s.id,bk if tp!='d' else 128 if False else bk,pr,tp=='d');s.control_change(0,7,110);s.control_change(0,11,127);s.pitchbend(0,8192);s.control_change(0,64,0)
    solo=tp=='s' and k[1]=='m';A=[]
    for t,d,m,v in E:
        a=max(0,tm(t));b=tm(t+d) if t+d<=P.t else tm(P.t)+(t+d-P.t)*60/P.upm
        A+=[(int(a*SR),1,int(round(m)),int(np.clip(v,8,126)),(b-a)*SR),(int(max(b,a+.05)*SR),0,int(round(m)),0,0)]
    A.sort(key=lambda e:(e[0],e[1]));out=np.zeros((n,2),np.float32);p=0;i=0;B=512;ini=0;dur=1;ativo={}
    while p<n:
        while i<len(A) and A[i][0]<p+B:
            _,on,m,v,d=A[i];i+=1
            if on:
                if ativo.get(m,0)>0:s.noteoff(0,m)
                ativo[m]=ativo.get(m,0)+1;s.noteon(0,m,v);ini=p;dur=d
            else:
                ativo[m]=ativo.get(m,1)-1
                if ativo[m]<=0:s.noteoff(0,m);ativo[m]=0
        if solo:
            u=(p-ini)/SR;x=min(1,(p-ini)/max(1,dur))
            # cada nota longa cresce e recolhe; o vibrato so chega depois
            s.control_change(0,11,int(92+34*np.sin(np.pi*min(1,x*.9+.12))))
            s.pitchbend(0,int(8192+np.clip((u-.25)*2.2,0,1)*330*np.sin(2*np.pi*5.1*u)))
        q=min(B,n-p);out[p:p+q]=np.frombuffer(bytes(s.generate(B)),np.float32).reshape(-1,2)[:q];p+=q
    s.sounds_off(0);return nivela(out,k,E)
def ir(sec,seed=3):
    R=np.random.default_rng(seed);n=int(sec*1.3*SR);t=np.arange(n)/SR;o=np.zeros((n,2))
    for lo,hi,k in((60,400,1.1),(400,1800,1),(1800,4500,.62),(4500,9000,.33)):
        w=R.normal(size=(n,2));o+=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),w,axis=0)*np.exp(-6.9*t/(sec*k))[:,None]
    o*=np.clip((t-.018)/.03,0,1)[:,None]
    for d,g in((.021,.5),(.034,.4),(.047,.34),(.063,.26)):o[int(d*SR),R.integers(0,2)]+=g*8
    return o/np.sqrt((o**2).sum(0)).mean()
def fita(y,P,tm):
    n=len(y);t=np.arange(n)/SR;R=np.random.default_rng(11);T_=n/SR
    # oscila em ciclos inteiros, para o laco fechar
    w=.0011*np.sin(2*np.pi*round(.55*T_)/T_*t)+.0004*np.sin(2*np.pi*round(3.1*T_)/T_*t+1);p=np.arange(n)+w*SR
    y=np.stack([np.interp(p%n,np.arange(n),y[:,c]) for c in(0,1)],1)
    y=np.tanh(y*2.1)/2.1;z=np.vstack([y[-SR:],y]);y=sosfilt(butter(2,4200,'low',fs=SR,output='sos'),z,axis=0)[SR:]
    d=np.ones(n)
    for u in P.bumbos:
        a=int(tm(u)*SR);q=np.arange(int(.34*SR));q=q[a+q<n];d[a+q]=np.minimum(d[a+q],1-.42*np.exp(-q/SR/.11))
    y=y*d[:,None];r=np.sqrt((y**2).mean())
    po=np.zeros((n,2))
    for _ in range(int(T_*9)):
        a=R.integers(0,n-400);po[a:a+90,R.integers(0,2)]+=R.normal(size=90)*np.exp(-np.arange(90)/R.uniform(3,16))*R.uniform(.1,1)**2
    po=sosfilt(butter(2,[900,6500],'band',fs=SR,output='sos'),po,axis=0);ch=sosfilt(butter(1,[300,5000],'band',fs=SR,output='sos'),R.normal(size=(n,2)),axis=0)
    fo=np.zeros((n,2))# estalos do fogo
    for _ in range(int(T_*1.6)):
        a=R.integers(0,n-6000);l=R.integers(500,2600);fo[a:a+l]+=(R.normal(size=l)*np.exp(-np.arange(l)/R.uniform(80,500))*R.uniform(.2,1))[:,None]*R.uniform(.3,1,2)
    fo=sosfilt(butter(2,[250,2600],'band',fs=SR,output='sos'),fo,axis=0)
    return y+po*r*1.5+ch*r*.028+fo*r*.55
def grava(P,dest,lufs=-17,kb=112,laco=True):
    tm=tempo(P);fim=int(tm(P.t)*SR);ca=int(max(3.5,P.sala*1.4)*SR);n=fim+ca;sec=np.zeros((n,2));env=np.zeros((n,2))
    for k,E in P.ev.items():
        if not E:continue
        x=faixa(P,k,E,tm,n);pn=P.pan[k];x=x*np.array([np.cos((pn+1)*np.pi/4),np.sin((pn+1)*np.pi/4)])*1.41
        if I[k[0]][3]!='d' and k[1]!='b':x=sosfilt(butter(1,90,'high',fs=SR,output='sos'),x,axis=0)
        sec+=x;env+=x*P.mol[k]
    for fn in P.amb:sec+=fn(n)
    h=ir(P.sala);w=np.stack([fftconvolve(env[:,c],h[:,c])[:n] for c in(0,1)],1);w=sosfilt(butter(1,170,'high',fs=SR,output='sos'),w,axis=0);y=sec+w*P.molhado
    if laco:y[:ca]+=y[fim:fim+ca];y=y[:fim]
    else:y[-SR:]*=np.linspace(1,0,SR)[:,None]
    y=sosfilt(butter(2,32,'high',fs=SR,output='sos'),y,axis=0);y=fita(y,P,tm) if getattr(P,'lofi',0) else y+.55*sosfilt(butter(1,3200,'high',fs=SR,output='sos'),y,axis=0);r=np.sqrt((y**2).mean());y*=.12/r;y=np.tanh(y*1.05)/1.05
    raw=dest+'.f32';y.astype(np.float32).tofile(raw);i=['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
    q=subprocess.run(i+['-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1])
    subprocess.run(i+['-af',f'volume={lufs-L}dB,alimiter=limit=.89:level=0:latency=1','-c:a','libmp3lame','-b:a',f'{kb}k',dest+'.mp3'],capture_output=True);os.remove(raw)
    print(f'{P.nome:12s} {fim/SR:6.1f}s  {os.path.getsize(dest+".mp3")//1024} KB  {L:.1f}->{lufs} LUFS  {len(P.ev)} faixas',flush=True)
