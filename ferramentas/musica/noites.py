"""As noites do OUTBREAKER: uma para cada bioma. A melodia do dia (partituras.py) volta uma oitava abaixo e num modo mais escuro,
sobre um riff grave que rola com cordas soltas. Os instrumentos sao os do menu: alaude, arco grave, monges, sino e tambor de couro.
python3 noites.py [bioma ...] -> musicas/pecas/noite-N.mp3"""
import sys,os,re,subprocess
import menu as M
from menu import *
from modos import MF,LOG,GR
import partituras as PT
ORD=('I',4),('A',8),('B',8),('C',6),('D',8),('E',2)
# tom, modo, segundos por unidade, desenho (L grave, 5 e 8 soltas), riff em graus, instrumento do riff, quem canta, resposta, tambor, extras
B={0:('G',31,'eol',.235,'L58L58','0454 0232 5424 3210','alaude',('rabeca','cello'),'oohs',((0,50,1),(6,64,.5),(9,82,.3)),()),
 1:('E',28,'fri',.255,'L-5L8-','0010 3210 0012 4310','alaude',('clarinete','fagote'),'pizz',((0,54,.9),(7,70,.4),(8,70,.3)),('madeira',)),
 2:('C',36,'fri',.3,'L--5-8','0010 0031 4431 1100','kalimba',('shaku','cello'),'fagote',((0,46,.9),(9,56,.35)),('gota',)),
 3:('D',38,'hij',.225,'LL8L58','0121 0434 5432 1210','koto',('oboe','rabeca'),'coro',((0,50,1),(3,74,.4),(6,58,.7),(8,82,.3),(9,74,.45),(11,82,.35)),('osso',)),
 4:('E',28,'eol',.28,'L58585','0054 0024 3354 2210','piano',('oohs','cello'),'celesta',((0,46,.55),),('gelo',)),
 5:('C',24,'fri',.27,'LL-L-L','0001 0001 0003 1100','cello',('coro','trombone'),'trem',((0,44,1),(1.6,44,.65),(6,44,.8),(7.6,44,.5)),('garra',)),
 6:('D',38,'fri',.29,'L85-85','0044 5544 1122 1100','vibra',('ocarina','cello'),'kalimba',((0,52,.6),),('gota','vidro')),
 7:('F#',30,'eol',.285,'L8-5-8','0242 5421 0264 3210','harpa',('cello','oboe'),'glock',((0,48,.7),(9,60,.3)),('vidro',)),
 9:('D',26,'eol',.32,'L-5-8-','0055 3344 0022 1100','harpa',('coro','oohs'),'orgao',((0,44,.8),),())}
LUFS={5:-20,3:-20}
def tema(b,modo):
    n=len(LOG);PT.D[f'bioma-{b}']();t,m,ac,_,me=LOG[n];del LOG[n:];U0=8 if b in(0,3,5,9) else 6;bars=ac.split()[:8];mm='|'.join(me.split('|')[:8])
    F=MF(t,modo,U0,' '.join(bars),mm);k=12/U0;return[(a*k,d*k,n) for a,d,n in F.mel],[(a*k,d*k,n) for a,d,n in F.org]
def faz(b,out):
    tom,g0,modo,U,fig,rf,ins,(canta1,canta2),resp,TB,ex=B[b];R=np.random.default_rng(900+b);M.R=R;NB=sum(n for _,n in ORD);BAR=12*U;FIM=int(NB*BAR*SR);N=FIM+int(6*SR);M.U,M.BAR,M.N,M.NB,M.FIM=U,BAR,N,NB,FIM
    S={};a=0
    for k,n in ORD:S[k]=(a,n);a+=n
    E=GR[modo];gr=lambda d,base:base+E[d%7]+12*(d//7);R4=[[int(c) for c in x] for x in rf.split()];RF=R4+R4[:3]+[[1,1,1,0]];MEL,ORG=tema(b,modo);mm=np.mean([x[2] for x in MEL]);ob=int(round((57-mm)/12));oa=int(round((50-mm)/12))
    P=Peca(f'noite-{b}',12,60/U,sala=4.4,molhado=.5,semente=70+b);P.t=NB*12;baixa=g0+12 if g0<36 else g0
    def ev(inst,L,b0,v,pn=0,mol=1,tag='t',o=0,leg=1):
        Q=P.canal(inst,pn,mol,tag)
        for t,d,m in L:Q.append((max(0,b0*12+t+R.normal(0,.03)),d*leg,m+12*o,v*R.uniform(.93,1.05)))
    grave=[];solta=[]
    for s in('I','A','B','D'):
        b0,n=S[s]
        for i in range(n):
            if s=='I' and i<2:continue
            for k in range(12):
                c=fig[k%6];q=RF[i%8][k//3]
                if c=='L':grave.append((s,(b0+i)*12+k,3 if s!='I' else 4,gr(q,baixa)))
                elif c in'58':solta.append((s,(b0+i)*12+k,3,baixa+(7 if c=='5' else 12)))
    al=None
    if ins=='alaude':
        al=np.zeros((N,2))
        for p in(-.5,.5):
            y=np.zeros(N)
            for L,v in((grave,1.1),(solta,.72)):
                for s,t,d,m in L:
                    z=corda(hz(m)*(1+R.normal(0,.0007)),(d+1.2)*U,0,.32,.12+R.uniform(0,.04),5.5);z[-1200:]*=np.linspace(1,0,1200);soma(y,t*U+R.normal(0,.004)+.004,z,v*R.uniform(.9,1.05)*(.7 if s=='I' else 1))
            y=filt(pico(pico(pico(y,112,1.6,4),215,1.8,3),1500,.8,-2.5),'low',2800+400*p);al+=pan(y/rms(y),p)
        al/=rms(al)
    else:
        ev(ins,[(t,d+1,m) for s,t,d,m in grave],0,76,-.2,1,'g');ev(ins,[(t,d+1,m) for s,t,d,m in solta],0,56,.2,1.1,'a',1 if ins in('vibra','kalimba') and baixa<40 else 0)
    # o arco grave segue o riff; o contrabaixo segura o chao
    forte=[(t,3,m) for s,t,d,m in grave if s in'BD' and t%3==0]
    if ins!='cello':ev('cello',forte,0,62,-.3,1,'g')
    ev('contra',[(12*i,12.4,g0+12 if g0<28 else g0) for i in range(2,NB)],0,58,0,.6,'o');ev('rabeca',[(0,4*12+.5,baixa+12),(0,4*12+.5,baixa+19)],0,36,-.2,1.2,'z')
    ev(canta1,MEL,S['B'][0],86,.1,1.4,'m',ob);ev(canta2,MEL,S['D'][0],90,-.1,1.2,'m',oa);ev(canta1,ORG,S['D'][0],54,.3,1.4,'t2',ob)
    # no meio tudo para: so um pedaco do tema, longe, e a resposta
    c0=S['C'][0];frag=[(t*1.5,d*1.6,m) for t,d,m in MEL if t<36];ev(resp,[x for x in frag if x[0]<60],c0,62,.35,1.8,'t3',ob+(1 if resp in('celesta','glock','kalimba') else 0))
    pd=[baixa+12,baixa+12+E[2],baixa+19];ev('cordasr' if b in(4,6,7) else 'oohs' if b in(0,1,2) else 'coro',[(12*i,12.3,m) for i in range(8) for m in pd[::2]],S['D'][0],44,.2,1.4,'p');ev('trem' if b!=4 else 'quente',[(12*i,12.3,m) for i in range(6) for m in(baixa+12,baixa+12+E[1])],c0,34,-.3,1.4,'p2')
    if b==9:ev('orgao',[(12*i,12.3,m) for i in range(16) for m in pd],S['A'][0],50,0,1.3,'p3')
    o=np.zeros((N,2));oe=np.zeros((N,2));tm=lambda u:np.asarray(u)*U
    for k,Q in P.ev.items():
        x=faixa(P,k,Q,tm,N).astype(float);x=pan(x.mean(1),P.pan[k])*.6+x*.5
        if I[k[0]][3]!='d' and k[1]!='o':x=filt(x,'high',90,1)
        o+=x;oe+=x*P.mol[k]
    mo=monges([(c0,3,(baixa,baixa+7),1),(c0+3,2,(gr(1,baixa),gr(1,baixa)+7),1),(c0+5,1,(baixa,baixa+12),1)]+([(S['D'][0]+i,2,(baixa,baixa+12),.6) for i in(0,2,4,6)] if b in(0,1,3,5,9) else [])+[(0,2,(baixa,baixa+7),.6)]);mo/=rms(mo)
    d=np.zeros((N,2));ds=np.zeros((N,2))
    def bt(t,x,g,p=0,s=.6):x=pan(x,p);soma(d,t*U+R.normal(0,.003),x,g);soma(ds,t*U,x,g*s)
    for s,f in(('A',.55),('B',.8),('D',1)):
        b0,n=S[s]
        for i in range(n):
            for k,h,v in TB:
                if s=='A' and v<.5:continue
                bt((b0+i)*12+k,surdo(h),v*f*.85,0 if h<56 else .35*(-1)**int(k))
    for i in range(6):
        if i%2==0:bt((c0+i)*12,surdo(44),.5,0,.9)
    # pequenos sustos, cada lugar com os seus
    for j in range(int(NB/2.2)):
        t=R.uniform(6,NB*12-12);p=R.uniform(-.85,.85)
        for e in ex:
            if R.uniform()>.55:continue
            q=np.arange(int(.9*SR))/SR
            if e=='madeira':x=filt(R.normal(size=len(q)),'band',[280,900])*(np.sin(2*np.pi*(13+9*q)*q)>.55)*np.exp(-q*3)*.5
            elif e=='osso':x=sum(np.where(q>z,np.sin(2*np.pi*f*q)*np.exp(-np.maximum(q-z,0)*60),0) for z,f in((0,1150),(.07,980),(.16,1320),(.3,900)))*.16
            elif e=='gota':x=np.sin(2*np.pi*(700*q+900*q*q*4))*np.exp(-q*26)*.22
            elif e=='gelo':x=filt(R.normal(size=len(q)),'band',[2600,5200])*np.exp(-q*30)*.35
            elif e=='vidro':x=(np.sin(2*np.pi*hz(baixa+48+E[int(R.integers(0,5))])*q)+.3*np.sin(2*np.pi*hz(baixa+60.2)*2*q))*np.exp(-q*4)*.07
            else:x=filt(R.normal(size=len(q)),'band',[90,420])*np.sin(np.pi*q/.9)**2*(1+np.sin(2*np.pi*31*q))*.4
            soma(ds,t*U,pan(x,p),1);soma(d,t*U,pan(x,p),.3)
    be=np.zeros((N,2))
    if b!=6:
        for k in(0,S['B'][0],c0,S['D'][0],S['E'][0]):soma(be,k*BAR,pan(sino(hz(baixa+12) if baixa<40 else hz(baixa)),-.1),.5)
    t=np.arange(N)/SR;w=filt(R.normal(size=(N,2)),'band',[180,900] if b!=4 else [500,1900]);w*=(.55+.45*np.sin(2*np.pi*t/13+[[0],[1.3]]).T)
    db=lambda v:10**(v/20);y=(al*db(-23) if al is not None else 0)+mo*db(-26)+d*db(-10)+o*db(1.5)+be*db(-17)+w*db(-42 if b!=4 else -38);e=oe*db(1.5)*.9+mo*db(-26)*1.4+ds*db(-10)+be*db(-17)+(al*db(-23)*.35 if al is not None else 0)
    h=ir(4.4);rv=np.stack([fftconvolve(e[:,c],h[:,c])[:N] for c in(0,1)],1);y=y+filt(rv,'high',150,1)*.42
    y[:N-FIM]+=y[FIM:];y=y[:FIM];y=filt(np.vstack([y[-SR:],y]),'high',30)[SR:];y=pico(y,95,.6,1.5);y=filt(y,'low',7000,1)
    y*=.13/np.sqrt((y**2).mean());y=np.tanh(y*1.1)/1.1;raw=out+'.f32';y.astype(np.float32).tofile(raw);i=['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
    q=subprocess.run(i+['-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1]);alvo=LUFS.get(b,-20.5)
    subprocess.run(i+['-af',f'volume={alvo-L}dB,alimiter=limit=.89:level=0:latency=1','-c:a','libmp3lame','-b:a','112k',out],capture_output=True);os.remove(raw);print('noite',b,round(FIM/SR,1),'s',os.path.getsize(out)//1024,'KB',flush=True)
if __name__=='__main__':
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas')
    for b in([int(x) for x in sys.argv[1:]] or B):faz(b,os.path.join(p,f'noite-{b}.mp3'))
