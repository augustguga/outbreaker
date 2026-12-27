from bichos2 import *
def serpe(q,H,mt,cab,mv,olho,tipo='cao'):
    k=H/24;a=q.atk;q.push(-a*4*k,-q.morte*H*.25,-q.dor*.12)
    P=[]
    for i in range(20):t=i/19;an=t*TAU*1.55+.4;r=(10.5-t*4.4)*k;P.append(((3+math.cos(an)*r/k*1.05)*k+q.osc(t)*.4*k,(3+t*3.6+math.sin(an)*2.6*(1-t*.5))*k,-math.sin(an)*5*k))
    q.fio([(17*k,3.4*k,3*k),(15*k,2.4*k,3*k),P[0]],[.15*k,1*k,1.6*k],mt);q.fio(P,[1.7*k]+[2.5*k]*18+[2.3*k],mt)
    for c in range(cab):
        s=c-(cab-1)/2;b=P[-1];N=[b]
        for i in range(1,9):t=i/8;N.append((b[0]+(-abs(s)*-2*t-(6+7*max(0,a)-3*max(0,-a))*t*t+math.sin(t*4+q.osc(.2*c)*.5)*1.8)*k,b[1]+(12.5+s*6.5+q.osc(.1+c*.3)*.6-4*max(0,a))*t*k,b[2]*(1-t)+(2+s*2)*k*t))
        q.fio(N,[2.4*k]+[2*k]*6+[1.7*k,1.6*k],mt);e=N[-1]
        for i in range(2,8):n=N[i];q.pol([(n[0]+1*k,n[1]+.6*k),(n[0]+3.6*k,n[1]+1.8*k),(n[0]+1.2*k,n[1]-1.2*k)],n[2]-1*k,mv,.3)
        for i in range(5):t=i/4;q.pol([(e[0]+.4*k,e[1]),(e[0]+(2.5+math.cos(t*3.6-1.2)*3.4)*k,e[1]+math.sin(t*4.2-2.1)*4.4*k),(e[0]+(2.5+math.cos(t*3.6-.6)*3)*k,e[1]+math.sin(t*4.2-1.4)*4*k)],e[2]-.8*k,mv,.3,.0,i)
        g=q.cranio((e[0]-1.4*k,e[1]+.8*k,e[2]+.6*k),1.75*k,-.1+a*.2,tipo,'osso',None,olho,3,carne=mt);q.tent(g(1.6,-.45,.2),math.pi+.2,3.6*k*(1+q.boca),.22*k,'sangue',c*.3,1.4,6)
    # algo dentro do vidro
    q.luz((3*k,5*k),9*k,olho,.3);q.pop()
@bicho('vibora',24,50,'#7affd8')
def vib(q):serpe(q,24,'vidro',1,'asav','#c8ff4a')
@bicho('vitralha',44,84,'#7affd8')
def vit(q):serpe(q,42,'vidro',3,'asal','#ff5a3a')
@bicho('lira',24,46,'#ff5a7a')
def lira(q):
    a=q.atk;q.push(-a*5,-q.morte*5,-q.dor*.12);P=[]
    for i in range(12):t=i/11;P.append((16-t*22,3.6+math.sin(t*3.1+.4)*5*(1+.25*q.osc(t*.5))+t*4+max(0,a)*t*2,0))
    q.fio(P,[1.2,2.6,3.4,3.8,4,4,3.9,3.8,3.7,3.6,3.5,3.4],'verme');[q.fio([(p[0],p[1]+3,1),(p[0]-.4,p[1],3.8),(p[0]-.2,p[1]-3,1)],[.3,.42,.3],'sangue',.2) for p in P[2:11]]
    e=P[-1];g=q.cranio((e[0]-3,e[1]+.6,1),4.3,0,'larva','verme',None,carne='sangue')
    for s in(-1,1):q.fio([(e[0]-1+s,e[1]+3,s*2),(e[0]-3.4+s*2.8,e[1]+7,s*2.6),(e[0]-.4+s*3,e[1]+11.4,s*2.4),(e[0]+1+s*2.4,e[1]+13.6,s*2)],[1.1,1,.7,.2],'osso')
    q.fio([(e[0]-2.6,e[1]+11.2,-1),(e[0]+3,e[1]+11.4,1)],.55,'osso')
    for i in range(5):x=e[0]-2+i*1.1;v=q.osc(i*.2,3)*.35*(1+2*max(0,a));q.fio([(x,e[1]+3,.6),(x+v,e[1]+7,.8),(x+.1,e[1]+11.2,.4)],.24,'sangue',.1)
    for i in range(4):q.olho((e[0]+.4+i*1.5,e[1]+2.4-i*.2,3.2),.6,'#ff3a5a')
    q.pop()
@bicho('escorpiao',32,60,'#ffe45c')
def esc(q):
    a=q.atk;b=q.res*.3;q.push(-a*3,-q.morte*6,a*.06-q.dor*.12)
    for s in(-1,1):
        for i in range(4):fx,fy=passo(q,i*.25+(.5 if s>0 else 0),2.6);x=-4+i*4;f=(x-3+i*1.8-fx,.8+fy,s*9);q.fio([(x,7+b,s*2.6),(x-1+i*.8,11.5+b,s*6),f],[1,.85,.2],'quit')
    for i in range(6):x=-5+i*2.8;q.ell((x,7.4+b,0),2.4,3-(i*.12),5.2-i*.3,'quit');q.cap((x,10+b,0),(x+1.2,11.4+b,0),.7,.1,'garra')
    T=[(10,8+b,0)];an=.5
    for i in range(6):an+=.42-(.25*max(0,a) if i>2 else 0)+q.osc(i*.1)*.03;T.append((T[-1][0]+math.cos(an)*4.4,T[-1][1]+math.sin(an)*4.4,.4*i))
    for i in range(6):q.ell(((T[i][0]+T[i+1][0])/2,(T[i][1]+T[i+1][1])/2,T[i][2]),2.6,2-(i*.08),1.9,'quit',math.atan2(T[i+1][1]-T[i][1],T[i+1][0]-T[i][0]))
    e=T[-1];v=q.osc(0,3)*.25*(1+2*max(0,a));q.ell(e,2.1,2.1,2,'sangue')
    for s in(-1,1):q.fio([(e[0],e[1],e[2]+1),(e[0]-2.4,e[1]+s*1.5+.4,e[2]+1),(e[0]-9,e[1]+s*(1.5+v)-1.6,e[2]+1)],[.7,.65,.5],'ouro')
    q.luz((e[0]-6,e[1]-.6),8,'#ffe45c',.5+.3*max(0,a))
    for s in(-1,1):
        c=(-14-4*max(0,a),8+s*1.2+3*max(0,a)+b,s*5);q.fio([(-5,7+b,s*4),(-9,10+b,s*6),c],[1.3,1.2,1.3],'quit');q.ell((c[0]-2.4,c[1],c[2]),3.4,2.3,1.9,'quit',-.2);o=.25+q.boca*.8
        for d in(1,-1):q.fio([(c[0]-4,c[1]+d*.9,c[2]+.4),(c[0]-7,c[1]+d*(1.6+o*1.6),c[2]+.6),(c[0]-10,c[1]+d*(.4+o*1.6),c[2]+.6)],[1.4,1,.12],'quit')
        q.dentes((c[0]-5,c[1]-.6-o),(c[0]-9,c[1]-.4-o),4,1.1,(0,1),c[2]+1.3)
    g=q.cranio((-8.6-max(0,a),8+b,3.4),2.6,.1,'humano','palido',None,'#ffe45c',2);[q.olho((-6.6+i*1.2,10.6+b,3.6),.5,'#ffe45c') for i in range(4)];q.pop()
def golem(q,H,mt,rei):
    k=H/44;a=q.atk;b=q.res*.35*k;q.push(-a*3*k,-q.morte*H*.32,a*.12-q.dor*.1)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,4*k);X=(1.5+s*3)*k-fx;q.fio([((1.5+s*1.4)*k,17*k+b,s*3*k),(X+.6*k,9*k+fy,s*4*k),(X,3*k+fy,s*4*k)],[3.6*k,3.2*k,3.4*k],'pedra',.4);q.ell((X-1.4*k,1.9*k+fy,s*4*k+k),4.4*k,2*k,3*k,'pedra')
    q.ell((1*k,20*k+b,0),6.4*k,5*k,5*k,'pedra');q.ell((0,28*k+b,0),10*k,8*k,7*k,'pedra')
    # fenda no peito: coracao preso no cristal
    q.ell((-3*k,27*k+b,5.6*k),3.4*k,4.6*k,1.6*k,'boca');q.ell((-3.2*k,27*k+b,6.4*k),(1.9+.25*q.osc(0,2))*k,(2.3+.25*q.osc(0,2))*k,1.5*k,'sangue');q.luz((-3*k,27*k+b),9*k,'#ff6ad8' if not rei else '#c88aff',.4)
    for i in range(6):t=i*TAU/6;q.cap((-3*k+math.cos(t)*4*k,27*k+b+math.sin(t)*5.2*k,5.4*k),(-3*k+math.cos(t)*2.2*k,27*k+b+math.sin(t)*3*k,8*k),.9*k,.08*k,mt,.1)
    for i in range(15):t=i*2.4;x=(4+math.cos(t)*7)*k;y=(31+math.sin(t)*6)*k+b;an=1.1+math.cos(t)*-.5;l=(4+(i*5%4)*1.8+(3 if rei else 0))*k;q.cap((x,y,(2-i*.3)*k),(x+math.cos(an)*l,y+math.sin(an)*l,(1.6-i*.3)*k),1.5*k,.08*k,mt,.1)
    for s in(-1,1):
        m=((-9-(5 if s<0 else -4)-7*max(0,a)+(4 if a<0 else 0)*abs(a))*k,(9+18*max(0,a)*(1 if s>0 else .4)+14*max(0,-a))*k+b);j=((-6 if s>0 else -3)*k,21*k+b+6*k*abs(a));q.ell((-1*k+s*2*k,33*k+b,s*6*k),4.4*k,4*k,4*k,'pedra');q.fio([(-1*k+s*2*k,32*k+b,s*7*k),(j[0],j[1],s*8*k),(m[0],m[1],s*8*k+k)],[3*k,3*k,3.4*k],'pedra',.4);q.ell((m[0]-.6*k,m[1]-1*k,s*8*k+1.4*k),4.2*k,3.8*k,3.6*k,'pedra')
        for i in range(4):q.cap((m[0]-2*k,m[1]+(i-1.5)*1.6*k-k,s*8*k+3*k),(m[0]-6.4*k,m[1]+(i-1.5)*2.2*k-2*k,s*8*k+3.4*k),1*k,.08*k,mt,.1)
        for i in range(3):q.cap((j[0]+k,j[1]+(i-1)*2.4*k,s*8*k+k),(j[0]+5*k,j[1]+(i-.4)*3.4*k,s*8*k),1.2*k,.08*k,mt,.1)
    g=q.cranio((-6.6*k-max(0,a)*2*k,36*k+b,3*k),3.5*k,-.05+a*.15,'humano','osso',None,'#ff8af0' if not rei else '#e0c0ff',2)
    for i in range(7 if rei else 4):q.cap(g(.35-i*.24,.75,.15),g(.4-i*.42,(3.4 if rei else 2)-abs(i-2.5)*.35,.1),.7*k,.05*k,mt,.1)
    if rei:
        for x,h in((8,20),(12,15),(3,24)):q.fio([(x*k,33*k+b,-4*k),(x*k,(33+h*.5)*k+b,-4*k),((x+.3)*k,(33+h*.8)*k+b,-4*k)],[2*k,1.7*k,.1*k],mt,.1);[q.olho((x*k,(35+i*3)*k+b,-2.2*k),.55*k,'#ffd27a') for i in range(int(h/8))]
    q.pop()
@bicho('golem',44,60,'#c88aff')
def gol(q):golem(q,44,'quartzo',0)
@bicho('quartzarca',60,84,'#e0a8ff')
def qua(q):golem(q,56,'quartzo',1)
def corujao(q,H,n):
    k=H/28;a=q.atk;b=q.res*.35*k;f=max(0,a)*1.1+max(0,-a)*.5+(.25*abs(q.osc(0)) if q.anda else 0);q.push(-a*3*k,-q.morte*H*.25+max(0,a)*2*k,a*.12-q.dor*.13)
    for s in(-1,1):fx,fy=passo(q,.5 if s<0 else 0,2*k);q.fio([((.6+s*1.6)*k,6*k+b,s*2*k),((.2+s*1.9)*k-fx,3*k+fy,s*2.4*k),((-.4+s*2.1)*k-fx,1*k+fy,s*2.6*k)],[1.2*k,.75*k,.7*k],'garra');q.garra(((-.4+s*2.1)*k-fx,1*k+fy,s*2.8*k),math.pi+.2,3.2*k,3)
    for s in(-1,1): # asas de dedos
        o=(1.6*k,15.6*k+b,(s*3.6)*k)
        for i in range(8):t=i/7;an=-1.75+f*(1.3+t)+t*.5;l=(12-i*.7+f*4)*k;e=(o[0]+(math.cos(an) if s>0 else math.cos(an)*.6)*l,o[1]+math.sin(an)*l,o[2]-(i*.3)*k);q.fio([o,((o[0]+e[0])/2+.6*k,(o[1]+e[1])/2,o[2]),e],[1.3*k,1.25*k,.25*k],'pena' if i%2 else 'penab',.4)
    q.ell((0,10*k+b,0),5.6*k,7*k,4.8*k,'pena');q.ell((-1.8*k,9.4*k+b,2*k),4*k,5.4*k,3.4*k,'penab')
    # relogio de carne no peito
    q.ell((-2.4*k,10*k+b,4.6*k),2.9*k,3.2*k,1*k,'ouro');q.ell((-2.6*k,10*k+b,5.2*k),2.2*k,2.5*k,.8*k,'boca');t=TAU*q.p;q.cap((-2.6*k,10*k+b,6.2*k),(-2.6*k+math.sin(q.osc(0)*.8)*1.9*k,10*k+b+math.cos(q.osc(0)*.8)*1.9*k,6.3*k),.3*k,.14*k,'ouro',.1);[q.cap((-2.6*k+math.cos(u)*2.1*k,10*k+b+math.sin(u)*2.4*k,5.8*k),(-2.6*k+math.cos(u)*1.6*k,10*k+b+math.sin(u)*1.9*k,6*k),.2*k,.1*k,'dente',.1) for u in np.arange(0,TAU,.7)]
    for h in range(n):
        s=h-(n-1)/2;hx=(-1.4+s*5)*k-max(0,a)*1.6*k;hy=(20-abs(s)*1.5)*k+b;gi=q.osc(h*.3)*.35
        if n>1:q.fio([(0,15*k+b,0),(hx,hy-2*k,s*k)],[2.6*k,2*k],'pena')
        q.push(a=gi,piv=(hx,hy));q.ell((hx,hy,.6*k),4.6*k,4.2*k,4*k,'pena')
        for d,r in((-1,2.05),(1,1.8)):
            c=(hx-.6*k+d*1.9*k,hy+.3*k,3.4*k);[q.cap((c[0],c[1],c[2]),(c[0]+math.cos(u)*r*1.5*k,c[1]+math.sin(u)*r*1.5*k,c[2]-.3*k),.42*k,.12*k,'penab',.2) for u in np.arange(0,TAU,.45)];q.globo((c[0],c[1],c[2]+.2*k),r*.88*k,'#ffb020' if n<2 else '#ff5a2a',(-.2,0))
        o=q.boca;q.fio([(hx-.8*k,hy-.8*k,5*k),(hx-1.6*k,hy-1.6*k,6*k),(hx-1.3*k,hy-3*k,6*k)],[.8*k,.7*k,.06*k],'garra');q.ell((hx-.8*k,hy-2.5*k-o*k,4.2*k),1*k,(.3+o)*k,.6*k,'boca')
        for d in(-1,1):q.fio([(hx+d*2.4*k,hy+3*k,.6*k),(hx+d*3.8*k,hy+5.4*k,.4*k),(hx+d*3.4*k,hy+7.4*k,.2*k)],[1.1*k,.8*k,.08*k],'pena')
        q.pop()
    q.pop()
@bicho('coruja',28,40,'#ffcf6b')
def cor(q):corujao(q,28,1)
@bicho('cronocoruja',44,70,'#ffcf6b')
def cron(q):corujao(q,42,3)
@bicho('aranha',36,66,'#ff4a5a')
def ara(q):
    a=q.atk;b=q.res*.5;q.push(-a*4,-q.morte*9,a*.1-q.dor*.12)
    for s in(-1,1):
        for i in range(4):
            fx,fy=passo(q,i*.27+(.5 if s>0 else 0),3.4);x=-6+i*4;tx=(-19+i*13)-fx-(6*max(0,a) if i==0 else 0);ty=.6+fy+(13*max(0,a) if i==0 else 0);jx=(-13+i*8.6);q.fio([(x,14+b,s*3),(jx,27-abs(i-1.5)*2+b,s*8),(tx,ty,s*11)],[1.5,1.25,.12],'quitv');[q.cap((jx+(tx-jx)*t,27-abs(i-1.5)*2+(ty-27)*t,s*(8+3*t)),(jx+(tx-jx)*t+2.2,27-abs(i-1.5)*2+(ty-27)*t+1.4,s*(8+3*t)),.4,.05,'garra',.1) for t in(.15,.35,.55)]
    q.ell((9,18+b,0),9.4,8.4,7.6,'quitv',.3)
    q.ell((8,18+b,6),4.2,4,2.4,'palido');[q.ell((8+d*1.5-.4,19+b,8),.75,.9,.5,'oco') for d in(-1,1)];q.ell((7.6,15.9+b,7.9),1.4,.5+.9*q.boca+.3*q.osc(0),.6,'oco')
    for i in range(11):t=-.3+i*.31;q.cap((9+math.cos(t)*8,18+math.sin(t)*7+b,0),(9+math.cos(t)*12.6,18+math.sin(t)*11.4+b,0),1.1,.06,'garra',.2)
    q.ell((-3,14+b,1),5.4,4.4,4.6,'quitv');g=q.cranio((-8-max(0,a)*2,14.6+b,2.2),3.8,.05,'humano','palido',None,'#ff2a3a',2)
    for i in range(5):q.olho(g(-.1+.18*i-.3,.62+.12*math.sin(i*1.7),.45),.42,'#ff2a3a')
    for s in(-1,1):q.fio([g(.4,-.5,.2+s*.3),g(1.3,-.9-.2*q.boca,.2+s*.4),g(1.0,-1.9-.3*q.boca,.2+s*.2)],[.9,.7,.06],'garra')
    q.pop()
@bicho('devorador',30,46,'#c86aff')
def dev(q):
    a=q.atk;b=q.res*.5;o=q.boca;q.push(-a*5,-q.morte*8,a*.1-q.dor*.13)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,4);q.perna((3+s,9+b,s*3),(2-fx+s*2,1.2+fy,s*4),2.4,'verme',-1,.42,1.3);q.garra((1-fx+s*2,1.2+fy,s*4.4),math.pi+.1,4,3)
    q.ell((2,17+b,0),10,9.4,8,'verme');[q.cap((6+math.cos(t)*6,18+math.sin(t)*8+b,0),(6+math.cos(t)*10.6,18+math.sin(t)*12.6+b,-1),1.5,.08,'garra',.2) for t in np.arange(-.6,2.0,.42)]
    # boca vertical gigante
    q.ell((-5,16.4+b,3.4),4.6+o*2.2,8.6,4.6,'sangue');q.ell((-5.6,16.4+b,5.4),2.6+o*2.6,7.4,3.4,'oco')
    for i in range(8):
        y=22.4-i*1.75+b;w=(1-abs(i-3.5)/5.4);[q.cap((-5.6+d*(3.2*w+o*2.4*w+1),y,7.4),(-5.6+d*(.6+o*2*w),y-.3,8.2),.75,.05,'dente',.1) for d in(-1,1)]
    q.tent((-5.6,14+b,7),math.pi-.2-.3*q.osc(0),8+9*max(0,a),1.3,'sangue',0,1.2,9,.3,'verruga')
    for x,y,r in((-.4,24.4,1.7),(3.6,23.2,1.3),(5.6,18.6,1.5),(2.4,11.4,1.2)):q.globo((x,y+b,6.6-abs(x)*.4),r,'#d84aff',(-.35,-.1*q.osc(x*.1)))
    for i in range(4):q.tent((8,20-i*3+b,2),.4-i*.35,9,1,'verme',i*.2,1.3,7)
    q.pop()
def cavaloL(q,H):
    a,b,y,k=quad(q,dict(H=H*.78,L=20,m='penab',r=2.3,t=4.4,y=.56,g=0));k=H/44;q.fio([(-6*k,20*k+b,0),(-10*k,27*k+b,0),(-12*k,31*k+b,.6)],[4*k,2.7*k,2.2*k],'penab')
    for i in range(12):q.tent(((-5-i*.62)*k,(22+i*.95)*k+b,-.5*k),.25-i*.06,(10+(i%3)*2)*k,.9*k,'ouro' if i%3==0 else 'noiva',i*.1,.8,7,-.4)
    for i in range(6):q.tent((9*k,(18-i*.3)*k+b,0),-.5-i*.12,13*k,.9*k,'noiva',i*.13,.8,8)
    # olhos abertos pelo corpo
    for i,(x,yy,r) in enumerate(((-4,21,1.5),(0,19,1.9),(4,21,1.4),(7,18,1.7),(-9.4,26,1.2),(-7,24,1))):q.globo((x*k,yy*k+b,(4.4-abs(x)*.1 if x>-6 else 2.6)*k),r*k,'#ffb020',(-.3,.2*q.osc(i*.17)))
    g=q.cranio(((-14.6-max(0,a)*2)*k,33*k+b,1.4*k),3*k,-.4+a*.3,'cao','osso',None,'#ffe08a',3,carne='penab');p=g(.35,.55,.2);q.fio([p,(p[0]-5*k,p[1]+7*k,p[2]),(p[0]-8.6*k,p[1]+13.6*k,p[2])],[1.1*k,.7*k,.06*k],'ouro');q.luz((p[0]-6*k,p[1]+9*k),9*k,'#ffe8a0',.6)
    # aureola quebrada
    c=(-9*k,41*k+b);[q.cap((c[0]+math.cos(t)*7*k,c[1]+math.sin(t)*3*k,-2*k),(c[0]+math.cos(t+.3)*7*k,c[1]+math.sin(t+.3)*3*k,-2*k),.55*k,.55*k,'brilho',.1) for t in np.arange(0,TAU,.35) if int(t*3)%5];q.pop()
@bicho('unicornio',44,64,'#ffe49a')
def uni(q):cavaloL(q,44)
@bicho('fada',24,44,'#ffe49a')
def fada(q):
    a=q.atk;y=13+q.osc(0)*1.1-q.morte*7;f=q.osc(.1,2)*.28;q.push(-a*4,0,-q.dor*.2)
    for s in(-1,1):
        for j,(an,l) in enumerate(((1.15,14),(.45,13),(-.35,10))):
            A=an+f*(1-j*.4);X=lambda r,d=0:(s*math.cos(A+d)*r+.5,y+math.sin(A+d)*r)
            for i in range(7):t=.3+i*.1;e=X(l*(t+.05),(i-3)*.05);w=(e[0]+s*1.8,e[1]-2.6);q.fio([X(l*t)+(-1-j*.3,),w+(-1.2-j*.3,)],[1.15,.2],'penab',.3)
            q.fio([X(0)+(-.6,),X(l*.6)+(-.6,),X(l)+(-.8,)],[.9,.8,.15],'penab')
            e=X(l*.55);q.globo((e[0],e[1],.5),1.15,'#5ab0ff' if j%2 else '#ffb020',(-.2*s,.1))
    q.ell((0,y,1),3.6,4,3.2,'noiva');q.globo((-.3,y+.4,2.6),3.1,'#ffb020',(-.25,.1*q.osc(.2)))
    for t in np.arange(0,TAU,.3):q.cap((math.cos(t+q.p*.3)*5.2,y+math.sin(t+q.p*.3)*5.2,-1.6),(math.cos(t+.3+q.p*.3)*5.2,y+math.sin(t+.3+q.p*.3)*5.2,-1.6),.38,.38,'brilho',.1)
    for i in range(5):q.tent(((i-2)*1.1,y-3.4,1),-1.57+(i-2)*.12-max(0,a)*.6,7+(i%2)*2,.6,'noiva',i*.17,.8,7)
    q.luz((0,y),12,'#ffe49a',.45);q.pop()
@bicho('morcego',24,56,'#ff4a4a')
def mor(q):
    a=q.atk;y=14+q.osc(0)*1.6-q.morte*8;f=q.osc(.2)*.5-max(0,a)*.5+max(0,-a)*.5;q.push(-a*5,0,-q.dor*.2)
    for s in(-1,1):
        sx=s*(1 if s>0 else .85);J=(sx*7+.6,y+4+f*7);F=[(sx*20,y+6+f*12),(sx*18,y-1+f*8),(sx*13.6,y-5.4+f*5),(sx*7.6,y-6.6+f*2)];o=(sx*1.6+.4,y+1)
        for i in range(3):A,B2=F[i],F[i+1];m=((A[0]+B2[0])/2*.86,(A[1]+B2[1])/2+1.6);q.pol([J,A,m,B2],-1.2*(1 if s<0 else .4),'asav',.5,.18,i+s)
        q.pol([J,F[3],(sx*3.4,y-3.4),o],-1,'asav',.5,.18,7)
        q.fio([o+(0,),J+(.3,),F[0]+(0,)],[1.3,.9,.12],'quitv');[q.fio([J+(.2,),e+(0,)],[.6,.1],'quitv',.2) for e in F[1:]];q.garra(J+(.6,),1.4,2.6,2)
    q.ell((0,y-1,0),3.6,4.6,3.2,'couro');[q.fio([(-1.4+d*1.6,y-4.6,1),(-1.6+d*2,y-7,1.4)],[.7,.5],'quitv') or q.garra((-1.6+d*2,y-7,1.6),-1.9,2.4,3) for d in(-1,1)]
    for i in range(3):q.fio([(1,y+1-i*1.6,2),(-1.4,y+.6-i*1.6,3.2),(-3,y-.2-i*1.6,1.6)],[.35,.35,.1],'osso',.2)
    g=q.cranio((-2.2-max(0,a)*2,y+4,2),2.8,a*.2,'larva','couro',None,carne='sangue')
    for s,z in((-.35,.2),(.45,-.2)):q.fio([g(s*.6-.1,.6,z),g(s*1.6-.4,1.9,z),g(s*2-.5,3.1,z)],[1.2,1,.1],'couro')
    for i in range(4):q.olho(g(-.45+i*.3,.95-abs(i-1.5)*.1,.45),.45,'#ff2a2a')
    q.pop()
@bicho('noiva',46,56,'#ff3a4a')
def noi(q):
    a=q.atk;b=q.osc(0)*.6;q.push(-a*4,b-q.morte*12,a*.1-q.dor*.12)
    for i in range(13):t=(i-6)/6;q.tent((t*2.6+.6,18,(i%3)-1+abs(t)*-1),-1.57+t*.62,18.5+(i%3),2.6,'noiva' if i%3 else 'rubro',i*.09,.28,8)
    for i in range(5):q.tent((1+(i-2)*1.4,16,3),-1.57+(i-2)*.2,15+(i%2)*2,1.4,'rubro',i*.2,.35,7)
    q.fio([(.8,17,0),(.2,23,0),(0,29,0)],[3.2,2.2,3.2],'noiva');q.ell((-1.6,26.6,2.4),1.7,2.4,1,'boca');[q.fio([(0,28.6-i*1.5,3),(-2.6,28.2-i*1.5,3.6),(-3.6,27.4-i*1.5,2)],[.36,.4,.1],'osso',.2) for i in range(4)]
    for j,(o,m) in enumerate((((0,30),(-7-7*max(0,a),26+6*max(0,a))),((0,29),(-9-4*max(0,a),19+4*max(0,a))),((1,28),(7,20)),((1,30),(8,31+3*a)))):
        z=(3 if j%2==0 else -2.6);q.perna((o[0],o[1],z),(m[0],m[1]+q.osc(j*.21)*.8,z+1),1.1,'palido',(1 if j<2 else -1),.44,.6);q.garra((m[0],m[1]+q.osc(j*.21)*.8,z+1.2),math.pi if j<2 else 0,5,5,'rubro',1,.28)
    q.fio([(-.2,30,.3),(-1.6,34,.6)],[1.3,1.1],'palido');g=q.cranio((-2.6-max(0,a)*2,36.6,1.2),3.4,a*.2,'humano','palido',min(1,.3+q.boca),'#ff2a3a',2)
    # veu ensanguentado e coroa de ossos
    for i in range(9):q.tent(g(-.05-i*.1,1.05-i*.14,.8-i*.18),-.85-i*.09,24-i*.8,1.9,'noiva' if i%4 else 'rubro',i*.08,.45,9,-.35)
    for i in range(7):q.cap(g(.5-i*.24,.85-abs(i-3)*.04,.3),g(.7-i*.38,2.4-abs(i-3)*.2,.3),.42,.05,'osso',.1)
    q.pop()
@bicho('arauto',52,66,'#ff6a2a')
def arau(q):
    a=q.atk;b=q.res*.45;q.push(-a*5,-q.morte*14,a*.12-q.dor*.1)
    for s,f in((-1,.5),(1,0)):fx,fy=passo(q,f,5);X=2-fx+s*2.4;j=q.perna((2,22+b,s*2.6),(X,3+fy,s*3.4),3,'brasa',1,.5,1.7);q.cap(j,(j[0]-4.4,j[1]+2.6,j[2]+1),1.1,.06,'garra');q.ell((X-1,1.8+fy,s*3.6+.4),3.2,1.8,2.2,'garra')
    for i in range(7):q.tent((2+(i-3)*1.2,24+b,2-(i%3)*2),-1.57+(i-3)*.12,15+(i%3)*3,1.6,'rubro',i*.14,.5,7)
    q.ell((0,33+b,0),8,8.4,6.4,'brasa');q.ell((-2.2,28+b,2),5,5,4,'brasa')
    for i in range(9):t=i*2.4;x,y=-2+math.cos(t)*(1+i*.6),31+math.sin(t)*(1+i*.75)+b;q.fio([(x,y,6.6-i*.25),(x+1.8*math.cos(t*3),y+1.8*math.sin(t*3),6.5-i*.25),(x+3*math.cos(t*3+.8),y+3*math.sin(t*3+.8),6-i*.3)],[.32,.26,.1],'fogo',.1)
    q.luz((-2,31+b),15,'#ff6a2a',.4)
    for s in(-1,1):q.ell((-.4+s*1.6,40+b,s*6),4.4,3.6,3.8,'garra');[q.cap((s*1.6+(i-1)*2.2,42+b,s*6),(s*1.6+(i-1)*3.6+1,47.4+b-abs(i-1),s*6.4),1.1,.06,'garra',.2) for i in range(3)]
    m=(-12-6*max(0,a),27+13*max(0,a)+8*max(0,-a)+b);q.perna((-1,38+b,-6),(-7,22+b,-6),2.6,'brasa',1,.42,1.5);q.garra((-7,22+b,-5.4),math.pi,5,4)
    # trombeta de osso e carne
    q.perna((1,38+b,6),(m[0],m[1],7.4),2.8,'brasa',1,.44,1.6);q.garra((m[0],m[1],8.4),math.pi,3.4,4);A=(m[0]+5,m[1]+4.6,8.8);Bq=(m[0]-13,m[1]-3+4*a,9.6);q.fio([A,(m[0],m[1]+1.6,9),(m[0]-7,m[1]-.6+2*a,9.4),Bq],[.7,1,1.7,4],'osso');q.ell((Bq[0]-.9,Bq[1],Bq[2]+1.4),3.1,3.6,2.4,'boca');q.luz(Bq,6+9*max(0,a),'#ff7a2a',.3+.6*max(0,a));[q.cap((Bq[0]-.6+math.cos(t)*3.4,Bq[1]+math.sin(t)*4,Bq[2]+2.4),(Bq[0]-1+math.cos(t)*1.9,Bq[1]+math.sin(t)*2.2,Bq[2]+4),.55,.06,'dente',.1) for t in np.arange(0,TAU,.6)]
    g=q.cranio((-4.4-max(0,a)*2,45.4+b,1.4),3.8,a*.15,'humano','osso',None,'#ff7a1a',2)
    for s in(-1,1):q.fio([g(-.1,.5,s*.4),g(.2,1.7,s*.9),g(1.1,2.5,s*1),g(2,2.4,s*.8)],[1.4,1.1,.8,.06],'garra')
    for i in range(6):q.tent(g(-.3-i*.1,.6-i*.12,.3-i*.15),1.9-i*.2,7,.9,'fogo',i*.17,1.4,6)
    q.pop()
