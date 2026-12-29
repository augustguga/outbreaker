"""Sons da natureza do OUTBREAKER, feitos de gravacoes em dominio publico (CC0). Creditos em musicas/natureza/CREDITOS.md
ESC=pasta com os .wav do ESC-50; GSE=pasta public/sounds do pacote npm game-sound-effects; KIT=saida
Lacos: graos longos de varias gravacoes, sorteados e cruzados em circulo, para o ouvido nao achar a emenda.
Bichos e passos: um arquivo so (bichos.mp3) e o indice js/amostras4.js: nome -> [inicio, duracao, altura MIDI ou 0]"""
import os,sys,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;ESC=os.environ['ESC'];GSE=os.environ['GSE'];R0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');OUT=R0+'musicas/natureza/';os.makedirs(OUT,exist_ok=True)
R=np.random.default_rng(21);C={}
def le(n):
    if n in C:return C[n]
    f=f'{GSE}/{n}.mp3' if '/' in n else f'{ESC}/{n}.wav'
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).astype(float);assert len(a),f;C[n]=a;return a
def fi(x,lo=0,hi=0,o=2):
    if lo:x=sosfilt(butter(o,lo,'high',fs=SR,output='sos'),x,axis=0)
    if hi:x=sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x,axis=0)
    return x
rms=lambda x:np.sqrt((x**2).mean())+1e-9
def tapete(fontes,seg,grao,lo=60,hi=9000,largo=.6,doma=.7,rate=(.94,1.06)):
    """fontes: [(nome,peso)]; doma: quanto iguala o volume dos graos (1 = todos iguais)"""
    n=int(seg*SR);L=[(fi(le(f),lo,hi)[int(.05*SR):],p) for f,p in fontes];ps=np.array([p for _,p in L],float);ps/=ps.sum();y=np.zeros((n,2));ref=np.mean([rms(a) for a,_ in L])
    def linha():
        o=np.zeros(n);k=int(round(seg/(grao*.5)));P=n/k;ult=-1
        for i in range(k):
            j=R.choice(len(L),p=ps)
            if j==ult and len(L)>1:j=R.choice(len(L),p=ps)
            ult=j;a=L[j][0];r=R.uniform(*rate);g=int(P*2);q=int(g*r)
            if q>=len(a)-2:q=len(a)-2;r=q/g
            s=R.integers(0,len(a)-q);z=np.interp(np.arange(g)*r+s,np.arange(len(a)),a)*np.sin(np.pi*(np.arange(g)+.5)/g);z*=(ref/rms(a))*(rms(a)/max(rms(z)*1.41,rms(a)*.25))**doma
            o[(int(i*P)+np.arange(g))%n]+=z
        return o
    m,a,b=linha(),linha(),linha();y[:,0]=m*(1-largo)+a*largo;y[:,1]=m*(1-largo)+b*largo;return y
def solta(y,n,t,v,pan=0,lo=80,hi=8000,a=0,b=None,longe=0,rate=1):
    "um som sozinho dentro do laco, com distancia"
    x=le(n);x=fi(x[int(a*SR):int(b*SR) if b else None],lo,hi);x=np.interp(np.arange(int(len(x)/rate))*rate,np.arange(len(x)),x);f=min(len(x)//4,int(.06*SR));x=x.copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);x*=.1/rms(x)*v
    p=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)
    if longe:
        h=eco(1.8);w=np.stack([fftconvolve(x,h[:,c]) for c in(0,1)],1);p=np.vstack([p,np.zeros((len(w)-len(p),2))])*(1-longe)+w*longe
    y[(int(t*SR)+np.arange(len(p)))%len(y)]+=p
_e={}
def eco(s):
    if s not in _e:
        n=int(s*SR);t=np.arange(n)/SR;q=np.random.default_rng(5).normal(size=(n,2))*np.exp(-6.9*t/s)[:,None];q=fi(q,250,3800);_e[s]=q/np.sqrt((q**2).sum(0)).mean()
    return _e[s]
def limpa(x,k=1.6,pc=18,so=.12):
    "tira o chiado de fundo da gravacao: o que nunca para de soar em cada faixa sai"
    from scipy.signal import stft,istft
    f,t,Z=stft(x,SR,nperseg=1024,noverlap=768);m=abs(Z);fl=np.percentile(m,pc,axis=1,keepdims=True)*k;g=np.clip((m-fl)/np.maximum(m,1e-9),so,1)
    for _ in range(2):g=(np.roll(g,1,1)+2*g+np.roll(g,-1,1))/4
    return istft(Z*g,SR,nperseg=1024,noverlap=768)[1][:len(x)]
def pisa(x,tau=.11,corpo=.5,f0=82):
    "da forma de passo: ataque, queda e o peso do corpo por baixo"
    t=np.arange(len(x))/SR;w=np.convolve(x**2,np.ones(400)/400,'same');p=min(np.argmax(w),int(.09*SR))/SR;e=np.where(t<p,(t/max(p,.004))**.7,np.exp(-(t-p)/tau));y=x*e;b=np.sin(2*np.pi*(f0*t+24*(1-np.exp(-t*30))/30*2))*np.exp(-t/.045)*np.clip(t/.003,0,1);return y/np.sqrt(np.convolve(y**2,np.ones(1764)/1764,'same').max())+b*corpo*1.41
def onda(n,ciclos,lo,hi,f=0):return (lo+(hi-lo)*(.5+.5*np.sin(2*np.pi*ciclos*np.arange(n)/n+f)))[:,None]
KB=dict(chuva=80,folhas=72)
def laco(k,y,alvo=-26):
    y=np.tanh(y*(10**(alvo/20)/rms(y))*1.0);y*=10**(alvo/20)/rms(y);p=int(.35*SR);z=np.vstack([y[-p:],y,y[:p]]);z=np.clip(z,-.97,.97);z.astype(np.float32).tofile('/tmp/n.f32')
    subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/n.f32','-c:a','libmp3lame','-b:a',f'{KB.get(k,64)}k',OUT+k+'.mp3']);w=y[:len(y)//2205*2205].reshape(-1,2205,2);e=np.sqrt((w**2).mean((1,2)))
    print(f'{k:9s} {len(y)/SR:5.1f}s {os.path.getsize(OUT+k+".mp3")//1024:4d} KB pico {abs(y).max():.2f} variacao {20*np.log10(np.percentile(e,95)/np.percentile(e,5)):.1f} dB',flush=True);return round(len(y)/SR,4)
def lacos():
    T={};G='opengameart/'
    y=tapete([('3-117504-A',2),('3-117504-B',2),(G+'wind-4',.6)],24,4,70,2600);T['vento']=laco('vento',y*onda(len(y),2,.55,1))
    y=tapete([('5-179496-A',1.4),(G+'wind-4',1),('3-117504-B',1)],24,4,110,3000,.7);T['gelo']=laco('gelo',y*onda(len(y),3,.45,1,1))
    y=tapete([('1-29532-A',1)],22,2.2,500,8000,.75,.8,(.8,1.08));T['folhas']=laco('folhas',y*onda(len(y),2,.4,1))
    y=tapete([(G+'water_flow-2',1.5),(G+'water_flow-3',1.5),(G+'water_flow-1',.5)],20,3,150,7000,.6);T['rio']=laco('rio',y)
    y=tapete([('5-208810-A',1),('5-208810-B',1),('4-182613-B',.6)],24,4.6,120,5000,.5,.2);T['margem']=laco('margem',y)
    y=tapete([('1-17367-A',1),('1-21189-A',1),('1-26222-A',1),('2-101676-A',1),('5-198321-A',1),('5-181766-A',.8),(G+'rain-1',1)],22,3,160,9000,.8);T['chuva']=laco('chuva',y)
    y=tapete([('2-117625-A',1.4),('2-72970-A',1),('2-82367-A',1)],18,3,90,5200,.6);T['teto']=laco('teto',y)
    y=tapete([(G+'campfire-1',1)],22,4,60,1600,.4)*.8;z=tapete([('4-182369-A',1),('4-181563-A',1),('4-182368-A',.7),('5-189212-A',.6),(G+'campfire-2',.7)],22,3,420,8000,.7,.35);T['fogo']=laco('fogo',y*.055/rms(y)+z*.05/rms(z))
    y=tapete([('3-129678-A',1.6),('4-163697-A',1.2),('4-202749-A',1.3)],24,4.4,1500,6200,.6,.9,(.97,1.03));T['grilos']=laco('grilos',y*onda(len(y),3,.6,1))
    # manha: um chao bem baixo de mata e passaros espalhados, com espaco entre eles
    y=tapete([('4-187769-B',1),('4-223127-A',1)],30,4.4,1100,6500,.6,.3)*.35;y*=.03/rms(y)
    for t,n,v,p,l,r in((1,'2-122616-A',.5,-.6,.4,1),(5.6,G+'bird-1',.32,.5,.55,.97),(10,'4-182795-A',.3,-.2,.5,1),(14,G+'bird-3',.34,.75,.6,1),(18,'3-181132-A',.3,-.75,.5,1),(21,G+'bird-2',.32,.15,.6,.94),(26,G+'bird-5',.24,-.4,.6,.9)):solta(y,n,t,v,p,900,7500,longe=l,rate=r)
    T['manha']=laco('manha',y)
    y=tapete([('5-187201-A',1)],24,4.6,350,4200,.6,.6,(.93,1.03));y*=.05/rms(y)
    for i in range(16):solta(y,G+f'frog-{R.integers(1,5)}',R.uniform(0,24),R.uniform(.15,.4),R.uniform(-.8,.8),300,4000,longe=R.uniform(.3,.6),rate=R.uniform(.62,.95))
    T['brejo']=laco('brejo',y)
    y=tapete([('5-198278-B',1),('5-198278-C',1),('5-198278-A',.8)],16,4,180,4200,.8,.7,(.8,1.1));T['moscas']=laco('moscas',y*onda(len(y),4,.25,1))
    # gruta: ar parado, gotas com eco
    n=26*SR;b=np.cumsum(R.normal(size=(n,2)),axis=0);b=fi(np.vstack([b[-SR:],b]),38,190)[SR:];f=int(.5*SR);u=np.linspace(0,1,f)[:,None];b[:f]=b[:f]*np.sqrt(u)+fi(np.cumsum(R.normal(size=(f,2)),axis=0),38,190)*0;b[-f:]*=np.sqrt(1-u);b*=.05/rms(b);y=b*onda(n,2,.6,1)
    for i in range(11):
        nm,a,z=[('3-166326-A',.2,.7),('3-166326-A',1.3,1.78),('freesound/drip-1',0,1),('freesound/drip-2',0,1.1),('freesound/drip-4',0,1)][R.integers(0,5)];solta(y,nm,i*2.3+R.uniform(0,1.4),R.uniform(.08,.26),R.uniform(-.8,.8),300,5000,a,z,longe=R.uniform(.5,.8),rate=R.uniform(.75,1.2))
    T['gruta']=laco('gruta',y)
    return T
def eventos(a,quer,lo,mn=.3):
    b=fi(a,max(lo,150));w=220;e=np.sqrt((b[:len(b)//w*w].reshape(-1,w)**2).mean(1));e=np.convolve(e,np.ones(5)/5,'same');o=[];g=e.max()
    for i in np.argsort(-e):
        if e[i]<g*.16 or len(o)>=quer:break
        if all(abs(i-j)*w>mn*SR for j in o) and .06*SR<i*w<len(a)-.3*SR:o.append(i)
    r=[]
    for i in sorted(o):
        j=i
        while j>0 and e[j]>e[i]*.14 and i-j<14:j-=1
        r.append(j*w)
    return r
def bichos():
    S={};G='opengameart/';I='impact-sounds/'
    def add(k,x,alvo=.12,m=0,at=.004,rel=.05):
        x=x.copy();f=int(at*SR)+1;x[:f]*=np.linspace(0,1,f);f=min(len(x)//2,int(rel*SR));x[-f:]*=np.linspace(1,0,f)**1.5;w=max(441,min(len(x),int(.08*SR)));e=np.sqrt(np.convolve(x**2,np.ones(w)/w,'valid').max())+1e-9;x*=alvo/e;x=np.tanh(x*1.2)/1.2;S.setdefault(k,[]).append((x,m))
    def passos(k,n,q,lo,hi,d=.34,alvo=.12,mn=.3,r=1,tau=.1,corpo=.5):
        a=limpa(fi(le(n),90),1.5)
        for i in eventos(a,q,lo,mn):
            x=fi(a[max(0,i-300):i+int(d*SR)],lo,hi)
            if r!=1:x=np.interp(np.arange(int(len(x)/r))*r,np.arange(len(x)),x)
            add(k,pisa(x,tau,corpo),alvo)
    ar=lambda n,lo=70,hi=0:fi(le(n),lo,hi)
    corta=lambda x:x[:np.nonzero(abs(x)>abs(x).max()*.012)[0][-1]+200]
    for i in range(5):
        # grama: o corpo do passo com um pouco de folha por cima
        x=corta(ar(I+f'footstep_grass_00{i}',70,7000))[:int(.42*SR)];add('grama',x);y=corta(ar(I+f'footstep_snow_00{i}',90,8000));add('neve',y)
        add('madeira',corta(ar(I+f'footstep_wood_00{i}',55,5000)));add('tapete',corta(ar(I+f'footstep_carpet_00{i}',55,4000)))
    passos('neve','5-263490-A',3,120,7500);passos('neve','5-263501-A',4,120,7500);passos('madeira','4-198962-B',5,70,6000,.3);passos('range','5-51149-A',3,90,6500,.42)
    passos('folha','3-94342-A',8,160,9000,.36);passos('folha','4-117630-A',2,180,8000,.36);passos('cascalho','3-94344-A',7,150,8500,.34);passos('cascalho','4-218304-A',4,150,8500,.34)
    passos('terra','4-218304-B',6,90,3600,.3);passos('pedra','1-155858-B',5,110,6500,.4);passos('pedra','1-155858-D',4,110,6500,.4);passos('gelo','5-263491-A',4,150,8000,.3)
    passos('lama','1-51147-A',6,70,2400,.3,r=.8,tau=.09,corpo=.8)
    for i in(1,2,4,5):add('agua',corta(ar(G+f'splash-{i}',120,8000))[:int(.6*SR)])
    passos('agua','1-51147-A',3,200,7000,.34)
    # roçar no mato: folha gravada, em graos curtos, com o gesto de quem passa
    L=fi(le('3-94342-A'),900,8500);W=fi(le('1-29532-A'),900,8500);L/=rms(L);W/=rms(W)
    def roca(k,hz,q,d0,seco):
        for _ in range(q):
            d=R.uniform(*d0);n=int(d*SR);x=np.zeros(n+4000);t=0
            while t<n:
                g=int(R.uniform(.03,.11)*SR);B=L if R.random()<seco else W;s=R.integers(0,len(B)-int(g*1.6)-2);r=hz*R.uniform(.8,1.25);z=np.interp(np.arange(g)*min(r,1.55)+s,np.arange(len(B)),B)*np.hanning(g);u=t/n;e=np.sin(np.pi*min(1,u**.6))*(.45+.55*R.random());m=min(g,len(x)-t);x[t:t+m]+=z[:m]*e;t+=int(g*R.uniform(.35,.8))
            add(k,x[:n+2000],.1,at=.02,rel=.12)
    roca('mato',1,8,(.3,.5),.55);roca('junco',1.35,5,(.4,.62),.25);roca('seco',1.5,5,(.22,.36),.85)
    for i in range(3):x=corta(ar(I+f'impactWood_light_00{i}',300,7000));add('graveto',np.interp(np.arange(int(len(x)/1.5))*1.5,np.arange(len(x)),x),.1)
    seg=lambda n,a,b,lo,hi:fi((limpa(le(n),2,22) if lo>40 else le(n))[int(a*SR):int(b*SR)],lo,hi)
    F='freesound/'
    for n,a,b,m in((F+'owl-1',.38,1.5,80.4),(F+'owl-1',3.6,4.98,80.4),(F+'owl-3',.34,1.75,77.8),(F+'owl-3',3.3,4.3,77.8),(F+'owl-2',.05,2.6,65.9)):add('coruja',seg(n,a,b,220,2600),.1,m,.03,.15)
    add('lobo',seg(F+'wolf_howl-1',.2,4.95,180,3000),.1,74.4,.15,.6);add('lobo',seg(F+'wolf_howl-2',.05,4.9,150,3000),.1,69.1,.1,.7)
    for i,m in((1,84.9),(2,82.9),(3,90.5),(4,84.7)):add('sapo',corta(limpa(ar(G+f'frog-{i}',250,5000),2,20)),.1,m,.01,.04)
    for n,a,b in(('1-56233-A',.05,.6),('1-56233-A',1.3,2.3),('4-138344-A',.02,1.7),('3-117293-A',.5,1.25)):add('corvo',seg(n,a,b,350,5500),.1,0,.01,.12)
    for i,(a,b) in enumerate(((0,2.6),(0,2),(1,3.4),(0,1.7),(.5,2.4)),1):add('passaro',seg(G+f'bird-{i}',a,b,900,7500),.08,0,.03,.15)
    for n,a,b in(('3-166326-A',.2,.72),('3-166326-A',1.32,1.78),(F+'drip-1',0,1.1),(F+'drip-2',0,1.2),(F+'drip-4',0,1.2)):add('gota',seg(n,a,b,250,6000),.08,0,.002,.12)
    for n,a,b in(('3-94355-A',.2,2.4),('1-51805-D',.05,1.3),('5-191497-A',.15,2.1),('2-91912-B',.4,1.3),('2-91912-B',2.5,3.5)):add('range2',seg(n,a,b,120,4500),.08,0,.03,.15)
    for n,a,b in(('4-156993-A',.6,4.95),('4-161519-A',.6,4.95),('3-144891-A',.7,4.95),('1-101296-B',.9,4.95)):add('trovao',seg(n,a,b,32,2600),.2,0,.05,1.2)
    add('sino',seg('5-219044-A',.12,1.6,300,5000),.1,92.5,.004,.4);add('galinha',seg('4-232495-A',.05,2,350,5000),.07,0,.02,.2);add('galinha',seg('4-200330-A',.05,1.8,350,5000),.07,0,.02,.2);add('galo',seg('1-26806-A' if os.path.exists(ESC+'/1-26806-A.wav') else '3-171281-A',0,3,350,4500),.07,0,.03,.3)
    add('cao',seg('2-122104-A',0,3.5,250,3500),.07,0,.03,.4);add('ovelha',seg(OV,0,1.8,300,4000),.07,0,.03,.3)
    for i in range(3):add('martelo',corta(ar(I+f'impactMetal_medium_00{i}',500,5500))[:int(.5*SR)],.07,0,.001,.2)
    out=[np.zeros(int(.1*SR))];t=.1;IX={};c=np.zeros(int(.2*SR));c[:10]=.9;out.append(c);t+=.2
    for k in S:
        for x,m in S[k]:IX.setdefault(k,[]).append([round(t,4),round(len(x)/SR,3)]+([m] if m else []));out+=[x,np.zeros(int(.05*SR))];t+=(len(x)+int(.05*SR))/SR
    y=np.concatenate(out);y.astype(np.float32).tofile('/tmp/b4.f32');subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/b4.f32','-c:a','libmp3lame','-b:a','72k',OUT+'bichos.mp3']);print('bichos',round(t),'s',os.path.getsize(OUT+'bichos.mp3')//1024,'KB',{k:len(v) for k,v in IX.items()});return IX
if __name__=='__main__':
    OV=json.load(open(ESC+'/../cc0.json'))['Sheep'][0][0];T=lacos() if 'so' not in sys.argv else json.loads(open(R0+'js/amostras4.js').read().split(',LACO=')[1].split(';')[0]);X=bichos()
    open(R0+'js/amostras4.js','w').write("'use strict';\n// feito por ferramentas/som/natureza.py. AMO4: nome -> [inicio, duracao, altura MIDI]. Estalo em 0.1 s para acertar o relogio. LACO: segundos de cada laco, com 0.35 s de folga em cada ponta\nconst AMO4="+json.dumps(X,separators=(',',':'))+",LACO="+json.dumps(T,separators=(',',':'))+";\nif(typeof module!='undefined')module.exports={AMO4,LACO};\n")
