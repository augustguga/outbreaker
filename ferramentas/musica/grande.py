"""Orquestra grande: toca partituras com a Sonatina Symphonic Orchestra (Mattias Westlund e colaboradores, CC Sampling Plus 1.0),
gravacoes de verdade de cordas, metais, madeiras, coral e percussao; os instrumentos de rua continuam vindo do GeneralUser GS (estudio.py).
SSO=/caminho/Samples SF2=/caminho/GeneralUser.sf2 python3 epicas.py [nome ...]"""
import os,re,glob,subprocess,hashlib,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.ndimage import map_coordinates
import estudio as E
from estudio import nota,acorde,SR
SSO=os.environ.get('SSO','/tmp/amo/sso/Sonatina Symphonic Orchestra/Samples');CA=os.environ.get('SSOCACHE','/tmp/amo/cache');os.makedirs(CA,exist_ok=True)
# nome: (padrao dos arquivos, lugar no palco -1..1, largura, profundidade, volume dB, ataque s, soltura s, sustenta)
N='[a-gA-G]#?[0-9]'
IN=dict(
 vn1=('1st Violins/1st-violins-sus-N',-.55,.5,.5,0,.05,.35,1),vn2=('2nd Violins/2nd-violins-sus-N',-.25,.5,.55,-1,.05,.35,1),va=('Violas/violas-sus-N',.2,.5,.55,0,.05,.35,1),vc=('Celli/celli-sus-N',.45,.5,.5,1,.05,.35,1),cb=('Basses/basses-sus-N',.65,.45,.55,1,.05,.4,1),
 vn1s=('1st Violins/1st-violins-stc-rrX-N',-.55,.5,.4,0,0,.2,0),vn2s=('2nd Violins/2nd-violins-stc-rrX-N',-.25,.5,.45,0,0,.2,0),vas=('Violas/violas-stc-rrX-N',.2,.5,.45,0,0,.2,0),vcs=('Celli/celli-stc-rrX-N',.45,.5,.4,1,0,.2,0),cbs=('Basses/basses-stc-rrX-N',.65,.45,.45,1,0,.25,0),
 vn1p=('1st Violins/1st-violins-piz-rrX-N',-.5,.5,.5,0,0,.3,0),vcp=('Celli/celli-piz-rrX-N',.4,.5,.5,0,0,.3,0),cbp=('Basses/basses-piz-rrX-N',.6,.45,.5,1,0,.3,0),
 vn1t=('1st Violins/1st-violins-trm-N',-.5,.55,.6,-1,.1,.4,1),vn2t=('2nd Violins/2nd-violins-trm-N',-.1,.55,.6,-1,.1,.4,1),vat=('Violas/violas-trm-N',.3,.5,.6,-1,.1,.4,1),vct=('Celli/celli-trm-N',.5,.5,.6,0,.1,.4,1),cbt=('Basses/basses-trm-N',.65,.4,.6,0,.1,.4,1),
 solo=('Violin/violin-N',-.12,.25,.34,2,.03,.25,1),spic=('Violin/violin-spiccato-N',-.15,.25,.35,1,0,.2,0),celo=('Cello/cello-N',.2,.25,.38,2,.04,.3,1),
 trompas=('Horns/horns-sus-mp-N-PB-loop',-.3,.5,.75,1,.05,.5,1),trompasf=('Horns/horns-sus-ff-N-PB-loop',-.3,.5,.7,1,.03,.5,1),trompa=('Horn/horn-N',-.25,.3,.6,1,.04,.4,1),trompetes=('Trumpets/trumpets-sus-N',.25,.4,.75,-1,.03,.35,1),trombones=('Trombones/trombones-sus-N',.45,.45,.75,0,.03,.4,1),trombs=('Trombones/trombones-stc-rrX-N',.45,.45,.7,1,0,.3,0),trompass=('Horns/horns-stc-rrX-N',-.3,.5,.7,1,0,.3,0),trpts=('Trumpets/trumpets-stc-rrX-N',.25,.4,.7,-1,0,.3,0),tuba=('Tuba/tuba-sus-N',.55,.3,.7,0,.04,.35,1),
 flauta=('Flute/flute-N',.05,.25,.45,0,.04,.25,1),oboe=('Oboe/oboe-N',.12,.25,.5,-1,.03,.25,1),fagotes=('Bassoons/bassoons-sus-N',.2,.35,.55,0,.04,.3,1),harpa=('Harp/harp-N',-.6,.4,.5,0,0,1.6,0),
 corof=('Chorus/chorus-female-N',-.25,.7,.85,1,.09,.7,1),corom=('Chorus/chorus-male-N',.25,.7,.85,2,.09,.7,1),
 timpano=('Percussion/timpani-f-rh-N',.35,.3,.7,-3,0,1.5,0),timpanop=('Percussion/timpani-p-lh-N',.35,.3,.7,-3,0,1.5,0),rufo=('Percussion/timpani-roll-crsc-N',.35,.3,.75,-5,0,1,0),carrilhao=('Percussion/chimes-N',-.4,.3,.8,0,0,2.5,0))
PE=dict(bumbao='bass_drum-f',bumbinho='bass_drum-p',pratos='piatti',rufoprato='cymbal_roll-a-f',rufopratop='cymbal_roll-a-p',tantam='tamtam-a',tantam2='tamtam-b',caixa='snare-rh-mf',caixaf='snare-rh-ff',caixar='snare-roll',pandeiro='tambourine-hit-mf',pandeirof='tambourine-hit-f',triang='triangle-opn-rr1')
def abre(f):
    k=os.path.join(CA,hashlib.md5(f.encode()).hexdigest()+'.npy')
    if not os.path.exists(k):
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2);a=np.abs(x).max(1);on=np.argmax(a>a.max()*.012);x=x[max(0,on-60):];np.save(k,x)
    return np.load(k)
def altura(x,esp):
    "confere em que nota a gravacao esta de verdade, perto da esperada (qualquer oitava)"
    n=len(x);z=x[int(n*.25):int(n*.25)+32768].mean(1)
    if len(z)<16384:z=x[int(.06*SR):int(.06*SR)+16384].mean(1)
    if len(z)<4000:return None
    z=z*np.hanning(len(z));S=np.abs(np.fft.rfft(z,1<<18));f=np.fft.rfftfreq(1<<18,1/SR);best=None
    for o in(-12,0,12):
        for c in np.arange(-60,61,4):
            h=440*2**((esp+o+c/100-69)/12);i=(h*np.arange(1,9)*(1<<18)/SR).astype(int);i=i[i<len(S)];
            s=sum(S[max(0,j-3):j+4].max()/(1+.0*k) for k,j in enumerate(i))-.9*sum(S[max(0,j-3):j+4].max() for j in (i[:6]-int(h*.5*(1<<18)/SR)) if j>0)
            if best is None or s>best[0]:best=(s,o+c/100)
    return best[1]
_B={}
def banco(k):
    if k in _B:return _B[k]
    pt=IN[k][0];d,b=pt.split('/');rx=re.compile('^'+re.escape(b).replace('rrX','rr([12])').replace('N','('+N+')',1).replace('rrX','rr[12]')+r'\.(wav|flac)$') if 'N' in b else None;L=[]
    for f in sorted(os.listdir(os.path.join(SSO,d))):
        m=rx.match(f)
        if not m:continue
        g=[q for q in m.groups() if q and re.fullmatch(N,q)][0];L.append([nota(g[0].upper()+g[1:]),os.path.join(SSO,d,f)])
    assert L,k;D=[]
    for n,f in L:
        x=abre(f);D.append([n,x,f])
    # a oitava do nome varia entre as pastas: decide pela maioria
    PX=d=='Percussion';ds=[None if PX else altura(x,n) for n,x,_ in D];ok=[q for q in ds if q is not None];ot=int(np.median(np.round(np.array(ok)/12))*12) if ok else 0
    S=IN[k][7];R=[]
    for (n,x,_),q in zip(D,ds):
        c=(q-ot) if q is not None and abs(q-ot)<(.5 if IN[k][7] else .3) else 0
        a=int((.35 if S else .0)*SR);z=x[a:a+int((1.5 if S else .35)*SR)];z=x if k=='rufo' else z;R.append([n+ot+c,x/(np.sqrt((z**2).mean())+1e-6)*.1])
    _B[k]=sorted(R,key=lambda r:r[0]);return _B[k]
def toca1(k,m,dur,v,R,leg=0,suave=0):
    "uma nota: dur em segundos, v 0..1"
    B=banco(k);S=IN[k][7];at,so=IN[k][5],IN[k][6];ds=sorted((abs(b[0]-m),i) for i,b in enumerate(B));pr=ds[0][0];C=[i for q,i in ds if q<=pr+.6][:2];n0,x=B[C[int(R.integers(0,len(C)))]];r=2**((m-n0)/12)*2**(R.normal(0,3)/1200)
    L=int((dur+so)*SR)
    if S:
        tot=len(x);ini=int(min(.06 if leg else 0,.1)*SR*r);need=int(L*r)+ini+4
        if need>tot*.86:
            # estica com emendas suaves no miolo da nota
            a,b=int(tot*.28),int(tot*.8);z=x[:b];cf=min(int(.35*SR),(b-a)//3);w=np.sqrt(np.linspace(0,1,cf))[:,None]
            while len(z)<need:z=np.vstack([z[:-cf],z[-cf:]*w[::-1]+x[a:a+cf]*w,x[a+cf:b]])
            x=z
    else:ini=0;L=min(L if k in('harpa','timpano','timpanop','carrilhao') else max(L,int(.45*SR)),int(len(x)/r)-2)
    p=ini+np.arange(L)*r;p=p[p<len(x)-2];i=p.astype(int);f=(p-i)[:,None].astype(np.float32);y=x[i]*(1-f)+x[i+1]*f;n=len(y);t=np.arange(n)/SR;e=np.ones(n)
    if S:
        A=max(.012,at*(1.9-1.3*v)+suave+(.05 if leg else 0));e=np.sin(np.clip(t/A,0,1)*np.pi/2);q=np.clip(t/max(dur,.05),0,1);e*=.84+.22*np.sin(np.pi*np.minimum(1,q*.92+.1)) if dur>.5 else 1
    fim=np.clip((t-dur)/so,0,1);e*=np.cos(fim*np.pi/2)**1.5 if S or k in('harpa','timpano','timpanop','carrilhao') else 1
    if not S:e[-400:]*=np.linspace(1,0,min(400,n))[-400:]
    y=y*e[:,None]
    # mais forte, mais brilho
    fc=900+9500*v**1.3
    if fc<8500:y=sosfilt(butter(1,fc,'low',fs=SR,output='sos'),y,axis=0)
    return y*(10**((-20+20*v)/20))
class Obra:
    def __init__(s,nome,bpm,U,sala=2.4,molhado=.5,semente=5,lufs=-17):s.nome,s.bpm,s.U,s.sala,s.molhado,s.lufs=nome,bpm,U,sala,molhado,lufs;s.R=np.random.default_rng(semente);s.N=[];s.P=[];s.t=0;s.rit=[];s.gu={}
    def le(s,m,F=None):
        o=[];bs=m.strip().strip('|').split('|')
        for i,b in enumerate(bs):
            t=0
            for w in b.split():
                a,_,d=w.partition('.');d=float(eval(re.sub(r'^h$','.5',d).replace('h','.5').replace('q','.25'))) if d else 1
                if a[0]=='~':o[-1][1]+=d
                elif a!='-':
                    for n in a.split('+'):o.append([i*s.U+t,d,nota(n)])
                t+=d
            assert abs(t-s.U)<1e-6,(s.nome,i+1,t,b)
        return o
    def toca(s,ins,m,v=.6,o=0,em=0,d=None,leg=1,curto=None,vol=0):
        "escreve uma voz. v forca; d=(inicio,fim) cresce ou recolhe ao longo do trecho; em: compasso a partir daqui"
        L=s.le(m) if isinstance(m,str) else m;T=max(q[0]+q[1] for q in L);tem=sorted(set(round(q[0],4) for q in L))
        for k in ins.split():
            for t,du,n in L:
                f=v*(1 if d is None else d[0]+(d[1]-d[0])*t/T);f*=1.06 if t%s.U<.01 else 1;f*=s.R.uniform(.94,1.05);lig=leg and any(abs(q[0]+q[1]-t)<.01 for q in L);s.N.append((k,s.t+em*s.U+t,du if curto is None else curto,n+12*o,min(1,f),lig,vol))
    def acordes(s,ins,ac,v=.5,em=0,c=60,d=None,por=1,baixo=0,vol=0,abre=0):
        "acordes sustentados, uma nota por instrumento quando ha varios, com as vozes andando pouco"
        A=ac.split();ant=None;I=ins.split();L=[]
        for i,a in enumerate(A):
            H=a.split('+')
            for j,h in enumerate(H):
                r,pc,bs=acorde(h);ant=E.voz(pc[:3] if len(pc)<4 else pc,c,ant);V=ant[:]
                if abre and len(V)>=3:V=[V[0],V[2],V[1]+12]
                if baixo:V=[bs+12*baixo]
                L.append((i*por*s.U+j*por*s.U/len(H),por*s.U/len(H),V))
        T=len(A)*por*s.U
        for t,du,V in L:
            f=v*(1 if d is None else d[0]+(d[1]-d[0])*t/T)
            for q,n in enumerate(V):
                ks=[I[q%len(I)]] if len(I)>=len(V) and len(V)>1 else I
                for k in ks:s.N.append((k,s.t+em*s.U+t,du,n,min(1,f*s.R.uniform(.95,1.05)),1,vol))
    def osti(s,ins,ac,pat,v=.5,em=0,c=60,passo=.5,d=None,por=1,ac1=(1,),vol=0,curto=.2):
        "figura repetida: pat com indices do acorde (r=baixo, .=cala, maiuscula A..=acento)"
        A=ac.split();ant=None;P=pat.split();n=int(round(por*s.U/passo));T=len(A)*n
        for i,a in enumerate(A):
            H=a.split('+')
            for q in range(n):
                h=H[q*len(H)//n];r,pc,bs=acorde(h)
                if q==0 or q*len(H)%n<len(H):ant=E.voz(pc,c,ant)
                p=P[(i*n+q)%len(P)]
                if p=='.':continue
                ace=p.endswith('!');p=p.rstrip('!');m=bs+12*(c//12-1) if p=='r' else ant[int(p)%len(ant)]+12*(int(p)//len(ant))
                f=v*(1.25 if ace else .85 if q%2 else 1)*(1 if d is None else d[0]+(d[1]-d[0])*(i*n+q)/T)
                for k in ins.split():s.N.append((k,s.t+em*s.U+(i*n+q)*passo,curto,m,min(1,f*s.R.uniform(.92,1.06)),0,vol))
    def bate(s,k,pat,v=.7,em=0,nb=1,d=None,n='D2',vol=0):
        "percussao: 'tempo:forca ...' por compasso, nb repeticoes"
        for i in range(nb):
            for w in pat.split():
                t,_,f=w.partition(':');f=float(f or 1)*v*(1 if d is None else d[0]+(d[1]-d[0])*i/max(1,nb-1));s.P.append((k,s.t+(em+i)*s.U+float(t),min(1,f*s.R.uniform(.94,1.05)),n,vol))
    def rua(s,ins,m,v=70,o=0,em=0,pan=0,mol=1,tag='m'):
        "instrumento do GeneralUser (alaude, apito, rabeca, taiko...). m: texto ou lista"
        L=s.le(m) if isinstance(m,str) else m;s.gu.setdefault((ins,tag),[[],pan,mol])[0].extend((s.t+em*s.U+t+s.R.normal(0,.012),d*1.0,n+12*o,v*(1.06 if t%s.U<.01 else 1)*s.R.uniform(.92,1.05)) for t,d,n in L)
    def ruab(s,ins,pat,v=70,em=0,nb=1,pan=0,mol=1,tag='d'):
        s.rua(ins,[(i*s.U+float(a),1.2,int(n)) for i in range(nb) for a,n,f in [w.split(':') for w in pat.split()]],v,0,em,pan,mol,tag) if 0 else s.gu.setdefault((ins,tag),[[],pan,mol])[0].extend((s.t+(em+i)*s.U+float(a)+s.R.normal(0,.01),1.2,int(n),v*float(f)*s.R.uniform(.9,1.05)) for i in range(nb) for a,n,f in [w.split(':') for w in pat.split()])
    def arpejo(s,ins,ac,pat,v=60,em=0,c=57,passo=.5,pan=0,mol=1,tag='a',dur=2,por=1):
        A=ac.split();ant=None;P=pat.split();n=int(round(por*s.U/passo));L=[]
        for i,a in enumerate(A):
            H=a.split('+')
            for q in range(n):
                r,pc,bs=acorde(H[q*len(H)//n])
                if q==0 or q*len(H)%n<len(H):ant=E.voz(pc,c,ant)
                p=P[(i*n+q)%len(P)]
                if p!='.':L.append(((i*n+q)*passo,dur,bs+12*(c//12-1) if p=='r' else ant[int(p)%len(ant)]+12*(int(p)//len(ant))))
        if ins in IN:
            for t,d,m in L:s.N.append((ins,s.t+em*s.U+t,d,m,min(1,v/100*s.R.uniform(.88,1.06)),0,0))
        else:s.rua(ins,L,v,0,em,pan,mol,tag)
    def anda(s,n):s.t+=n*s.U
    def mapa(s):
        M=int(s.t*8)+1;g=np.ones(M)
        for a,b,r in s.rit:i=np.arange(M)/8;g*=1+r*np.clip((i-a)/(b-a),0,1)*(i<b)
        c=np.concatenate([[0],np.cumsum(g)])/8*60/s.bpm
        return lambda u:np.interp(u,np.arange(M+1)/8,c)+max(0,0)
    def grava(s,dest,laco=True,kb=128,stems=False):
        tm=s.mapa();fim=int(tm(s.t)*SR);ca=int((s.sala*1.5+3)*SR);n=fim+ca;G={};R=s.R
        for k,t,d,m,v,lg,vol in s.N:
            lat=.045 if IN[k][7] and not lg else .02;a=tm(t)+R.normal(0,.007)-lat if t>0 else tm(t);b=tm(min(t+d,s.t))+max(0,t+d-s.t)*60/s.bpm
            y=toca1(k,m,max(.08,b-a+(.06 if lg else 0)),v,R,lg)*10**(vol/20);i=max(0,int(a*SR));g=G.setdefault(k,np.zeros((n,2),np.float32));y=y[:n-i];g[i:i+len(y)]+=y
        for k,t,v,nn,vol in s.P:
            if k in PE:x=abre(os.path.join(SSO,'Percussion',PE[k]+('.flac' if k=='triang' else '.wav')));x=x/np.abs(x).max()*.5
            else:x=toca1(k,nota(nn),6,1,R)*3
            y=x*10**((-22+22*v+vol)/20);i=max(0,int((tm(t)+R.normal(0,.004))*SR));g=G.setdefault(k,np.zeros((n,2),np.float32));y=y[:n-i];g[i:i+len(y)]+=y
        seco=np.zeros((n,2));env=np.zeros((n,2));niv={}
        for k,g in G.items():
            pa,la,pr,db=IN[k][1:5] if k in IN else (.1,.6,.7,0)
            me=g.mean(1);di=(g[:,0]-g[:,1])/2*la;p=(pa+1)*np.pi/4;x=np.stack([me*np.cos(p)*1.41+di,me*np.sin(p)*1.41-di],1)*10**(db/20)
            if k not in('cb','cbs','cbp','cbt','tuba','bumbao','bumbinho','timpano','timpanop','rufo','tantam','tantam2'):x=sosfilt(butter(1,95,'high',fs=SR,output='sos'),x,axis=0)
            seco+=x*(1-.55*pr);env+=x*(.45+.8*pr);niv[k]=20*np.log10(np.sqrt((x[np.abs(x).max(1)>1e-4]**2).mean())+1e-9)
        class Q:pass
        q=Q();q.t=s.t;q.upm=s.bpm
        for (ins,tag),(L,pan,mol) in s.gu.items():
            x=E.faixa(q,(ins,tag),L,tm,n).astype(float);x=x*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.41*(1.15 if ins=='taiko' else .62)
            seco+=x;env+=x*mol*.55;niv[ins+'/'+tag]=20*np.log10(np.sqrt((x[np.abs(x).max(1)>1e-4]**2).mean())+1e-9)
        h=sala(s.sala);w=np.stack([fftconvolve(env[:,c],h[:,c])[:n] for c in(0,1)],1);w=sosfilt(butter(2,130,'high',fs=SR,output='sos'),w,axis=0);y=seco+w*s.molhado
        if laco:y[:ca]+=y[fim:fim+ca];y=y[:fim]
        else:y[-3*SR:]*=np.linspace(1,0,3*SR)[:,None]**1.5
        z=np.vstack([y[-SR:],y]) if laco else np.vstack([np.zeros((SR,2)),y]);z=sosfilt(butter(2,30,'high',fs=SR,output='sos'),z,axis=0)
        # cor de sala de cinema: corpo no medio-grave, topo macio
        z=z-.38*sosfilt(butter(1,4200,'high',fs=SR,output='sos'),z,axis=0)+.14*sosfilt(butter(1,[180,520],'band',fs=SR,output='sos'),z,axis=0);y=z[SR:]
        # cola: compressor lento e leve
        e=np.sqrt(np.maximum(1e-9,fftconvolve((y**2).mean(1),np.ones(int(.25*SR))/int(.25*SR),'same')));r=np.sqrt((y**2).mean());y*=(.13/r);e=e*.13/r;gr=np.minimum(1,(e/.14)**-.3);y*=gr[:,None];y=np.tanh(y*1.05)/1.05
        raw=dest+'.f32';y.astype(np.float32).tofile(raw);i=['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',raw];qq=subprocess.run(i+['-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;Lf=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',qq)[-1])
        subprocess.run(i+['-af',f'volume={s.lufs-Lf}dB,alimiter=limit=.89:level=0:latency=1','-c:a','libmp3lame','-b:a',f'{kb}k',dest+'.mp3'],capture_output=True);os.remove(raw);print(f'{s.nome:12s} {len(y)/SR:6.1f}s {os.path.getsize(dest+".mp3")//1024} KB {Lf:.1f}->{s.lufs}',' '.join(f'{k}:{v:.0f}' for k,v in sorted(niv.items(),key=lambda z:-z[1])),flush=True)
def sala(sec,seed=3):
    R=np.random.default_rng(seed);n=int(sec*1.4*SR);t=np.arange(n)/SR;o=np.zeros((n,2))
    for lo,hi,k,g in((70,300,1.15,1),(300,1200,1,1),(1200,3200,.75,.8),(3200,7500,.42,.5)):o+=g*sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),R.normal(size=(n,2)),axis=0)*np.exp(-6.9*t/(sec*k))[:,None]
    o*=np.clip((t-.024)/.05,0,1)[:,None]
    for d,g in((.019,.5),(.027,.45),(.038,.4),(.051,.32),(.069,.25),(.083,.2)):o[int(d*SR),int(R.integers(0,2))]+=g*7
    return o/np.sqrt((o**2).sum(0)).mean()
if __name__=='__main__':
    for k in IN:
        try:B=banco(k);print(k,len(B),'de',round(B[0][0],1),'a',round(B[-1][0],1),'seg',round(np.median([len(b[1]) for b in B])/SR,1),'desvios',' '.join(f'{b[0]-round(b[0]):+.2f}' for b in B)[:120])
        except Exception as e:print('ERRO',k,repr(e)[:200])
