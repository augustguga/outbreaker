from corpo import *
sin,cos,pi=math.sin,math.cos,math.pi
def pe(ph,S,d,lift,kick):
    ph%=1
    if ph<d:u=ph/d;return S*(1-2*u),max(0,(u-.72))*5,(-.35*(1-u/.16) if u<.16 else max(0,(u-.62))*2.2)
    v=(ph-d)/(1-d);e=v*v*(3-2*v);return -S+2*S*e,1.4*(1-v)+lift*sin(pi*v)+kick*sin(pi*min(1,v*1.7))*(1-v),mix(.85,-.35,min(1,max(0,(v-.12)/.83)))
def corre(ph,I,ag=0,v='d'):
    """um passo inteiro: contato, apoio, impulso e voo"""
    S,d,l,k=(6.4,.37,3.6,4.2) if not ag else(4.6,.62,1.9,.6);A=pe(ph,S,d,l,k);B=pe(ph+.5,S,d,l,k);c=cos(TAU*(ph-.02));b=cos(2*TAU*(ph-d/2));am=5.2 if not ag else 2.6;y=-7.0 if not ag else -7.4;fx=1.25 if not ag else 2.0
    la=1 if not ag else 0
    p=P(h=(-.7-b*.85) if not ag else(-4.2-b*.35),ln=.20 if not ag else .42,tw=-c*.16 if not ag else -c*.09,ro=c*.035,hx=c*.25,pe=[V(fx,A[1],A[0]),V(-fx,B[1],B[0])],gp=[A[2],B[2]],vp=[.05,.05],inst=I,cab=.03*b,saia=V(0,.4 if not ag else 0,-1.7*la-.5+b*.35),
      mao=[V(.5-max(0,-c)*1.6,y+max(0,-c)*2.2*la,-c*am+1.6),V(-.5+max(0,c)*1.6,y+max(0,c)*2.2*la,c*am+1.6)],cot=[V(.7,-.2,-1),V(-.7,-.2,-1)],cur=[.95,.95]);return p
def parado(i,I,ag=0):
    b=sin(TAU*i/4);p=P(inst=I,h=b*.16,cab=.012*cos(TAU*i/4),mao=[V(1.15,-10.2+b*.22,.9),V(-1.15,-10.2+b*.22,.9)],pe=[V(2.25,0,.3),V(-2.25,0,-.1)],saia=V(b*.12,0,0))
    if ag:p.h=-5.0+b*.15;p.ln=.5;p.pe=[V(2.5,0,2.2),V(-2.5,0,-1.8)];p.gp=[0,.35];p.mao=[V(.4,-6.6,3.8),V(-.4,-6.6,3.8)];p.saia=V(0,.6,-1.2)
    return p
def golpe(k,I,f):
    """0 arma, 1 desce, 2 bate, 3 volta"""
    t=[(.10,-1.0,V(-1.2,4.2,.4),V(.1,.85,-.75)),(.12,-1.2,V(-.2,1.2,5.2),V(.1,.95,.5)),(.42,-2.9,V(.6,-5.2,6.6),V(.05,-.25,1)),(.22,-1.5,V(.0,-3.6,5.8),V(.05,.4,.95))][k];e=t[2]
    return P(inst=I,ln=t[0],h=t[1],mao=[e+V(-7.4,.7+(-.8 if k==0 else 0),.4),e],cur=[1.1,1.1],pe=[V(2.6,0,2.6),V(-2.7,0,-2.2)],gp=[0,.25],fer=(f,t[3],V(0,-.6,1) if k!=0 else V(0,.3,-1)),cab=.05*(k==2),saia=V(0,0,-.5))
def toca(I,st,nk,bob,sen=0):
    p=P(inst=I,uso=1,st=st,nk=nk,h=-.25-bob*.55,ro=(.02 if bob else -.015),cab=(.045 if bob else -.02),pe=[V(2.9,0,1.0),V(-2.7,0,-.5)],vp=[.3,.25],hx=.3 if bob else -.1)
    if sen:sentado(p)
    return p
def sentado(p):
    p.h=-10.4+(p.h+.25)*.3;p.hz=-1.5;p.ln=.06;p.pe=[V(3.4,0,6.6),V(-3.4,0,6.6)];p.joe=[V(.35,1,.35),V(-.35,1,.35)];p.vp=[.35,.35];p.saia=V(0,3.2,-.6);p.senta=1;p.pe[0][0]+=(.9 if p.inst=='d' and p.uso else 0);p.pe[1][0]-=(.9 if p.inst=='d' and p.uso else 0);return p
def tambor(L,R,bob,sen=0):
    """L e R: onde cada baqueta esta. 0 no alto"""
    alvo={'sn':V(4.6,12.6,7.0),'hh':V(8.6,15.6,6.6),'tm':V(-2.6,15.4,8.6),'cy':V(-7.6,20.9,7.6),'':None};p=P(inst='d',uso=1,h=-4.0-bob*.3,hz=-1.0,ln=.10,ro=.02 if bob else -.02,cab=.05 if bob else -.02,pe=[V(4.4,0,6.2),V(-3.4,0,7.0)],joe=[V(.5,.9,.6),V(-.5,.9,.6)],vp=[.35,.2],saia=V(0,1.6,-1),hh=1 if 'hh' in(L,R) else 0,crash=1 if 'cy' in(L,R) else 0)
    if sen:
        sentado(p);alvo={k:(V(1.2,5.4,9.0) if k in('sn','hh') else V(-1.2,5.4,9.0)) if v is not None else None for k,v in alvo.items()}
    ob=[V(4.4,21 if not sen else 14.8,-.4),V(-4.4,21 if not sen else 14.8,-.4)];m=[];bq=[]
    for i,(q,sd) in enumerate(((L,1),(R,-1))):
        t=alvo.get(q)
        if t is None:h=V(sd*3.6,17.6 if not sen else 11.2,5.0);d=un(V(-sd*.35,1,.35))
        else:o=ob[i];u=un(t-o);h=t-un(u+V(0,-.05,.5)*.3)*6.6+V(0,1.1,0);h=o+un(h-o)*min(10.6,np.linalg.norm(h-o));d=un(t-h)
        m.append(h);bq.append(d)
    p.mao=[None,None];p.maoW=m;p.baq=bq;p.cur=[1.15,1.15];p.cot=[V(1,-.6,-.3),V(-1,-.6,-.3)];return p
def quadros(I):
    """lista de (nome, vista, pose)"""
    L=[]
    for v in 'dru':
        L+=[(f'idle{i}',v,parado(i,I)) for i in range(4)]+[(f'run{i}',v,corre(i/8,I,0,v)) for i in range(8)]+[(f'agi{i}',v,parado(i*2,I,1)) for i in range(2)]+[(f'agw{i}',v,corre(i/6,I,1,v)) for i in range(6)]
        L+=[('up0',v,P(inst=I,h=.8,ln=.1,pe=[V(1.8,3.6,2.6),V(-1.8,1.6,-2.6)],gp=[.3,.8],mao=[V(3.4,-3.0,2.5),V(-3.4,-3.0,2.5)],saia=V(0,-1,0))),('fall0',v,P(inst=I,h=.6,ln=.02,pe=[V(2.4,1.0,2.4),V(-2.4,2.0,-2.2)],gp=[-.1,.4],mao=[V(5.2,1.6,1.4),V(-5.2,1.6,1.4)],saia=V(0,2.6,0),cot=[V(.2,-1,-.4),V(-.2,-1,-.4)])),('land0',v,P(inst=I,h=-4.2,ln=.3,pe=[V(2.9,0,1.4),V(-2.9,0,-.6)],mao=[V(3.0,-6.4,2.6),V(-3.0,-6.4,2.6)],saia=V(0,1.2,0)))]
        L+=[(f'{f}{k}',v,golpe(k,I,f)) for f in('machado','picareta','martelo') for k in range(4)]
        L+=[('pick0',v,P(inst=I,h=-3.2,ln=.5,pe=[V(2.4,0,1.8),V(-2.4,0,-1.6)],gp=[0,.3],mao=[V(-.6,-9.2,3.8),V(.6,-9.6,4.2)],saia=V(0,.3,-1))),('pick1',v,P(inst=I,h=-6.0,ln=.72,pe=[V(2.6,0,2.4),V(-2.6,0,-2.0)],gp=[0,.45],mao=[V(-.8,-8.6,4.4),V(.8,-9.0,4.8)],saia=V(0,1.0,-1.6))),('reach0',v,P(inst=I,ln=.12,mao=[V(1.1,-10,.6),V(1.0,-2.6,9.2)],cur=[.5,.35])),('hurt0',v,P(inst=I,ln=-.32,h=-1.1,hz=-.8,pe=[V(2.4,0,1.8),V(-2.6,0,-2.8)],mao=[V(3.0,-4.6,4.2),V(-3.4,-5.4,3.0)],cab=-.16,saia=V(0,0,.8))),('sit0',v,sentado(P(inst=I,mao=[V(-.3,-6.6,5.4),V(.3,-6.6,5.4)]))),('sit1',v,sentado(P(inst=I,h=.6,mao=[V(-.3,-6.4,5.4),V(.3,-6.4,5.4)])))]
        L+=[(f'viva{k}',v,P(inst=I,h=-.2-k*.8,ln=-.05,pe=[V(2.4,0,.4),V(-2.4,0,0)],mao=[V(3.2,10.8-k*1.8,1.0),V(-3.2,10.8-k*1.8,1.0)],cot=[V(1,-.2,.2),V(-1,-.2,.2)],cur=[1.2,1.2],cab=.05*(1-2*k))) for k in(0,1)]
    for v in 'dp':
        if I!='d':
            L+=[(f't{a}{b}{k}',v,toca(I,a-1,b*2.5,k)) for a in range(3) for b in range(3) for k in range(2)]+[(f's{a}{b}0',v,toca(I,a-1,b*2.5,0,1)) for a in range(3) for b in range(3)]
        else:
            L+=[(f'b{n}{k}',v,tambor(l,r,k)) for k in(0,1) for n,l,r in(('00','',''),('sn','sn',''),('hh','','hh'),('hs','sn','hh'),('tm','','tm'),('cy','','cy'),('cs','sn','cy'))]+[(f'c{n}0',v,tambor(l,r,0,1)) for n,l,r in(('00','',''),('sn','sn',''),('tm','','tm'))]
    return L
def morador():
    """o que os moradores fazem o dia inteiro"""
    L=[];I=None
    def anda(ph):
        S,d,l,k=3.7,.6,1.5,.4;A=pe(ph,S,d,l,k);B=pe(ph+.5,S,d,l,k);c=cos(TAU*(ph-.02));b=cos(2*TAU*(ph-.3))
        return P(h=-.35-b*.3,ln=.05,tw=-c*.09,ro=c*.02,pe=[V(1.7,A[1],A[0]),V(-1.7,B[1],B[0])],gp=[A[2]*.7,B[2]*.7],saia=V(0,.1,-.4+c*.2),mao=[V(1.0,-9.9,-c*2.9+.6),V(-1.0,-9.9,c*2.9+.6)],cab=.015*b)
    for v in 'dru':L+=[(f'idle{i}',v,parado(i,I)) for i in range(4)]+[(f'run{i}',v,anda(i/6)) for i in range(6)]
    for v in 'dr':
        L+=[(f'fala{k}',v,P(h=k*.2,cab=.05*(1-2*k),mao=[V(1.1,-10,.8),V(.3,-4.6+k*1.6,5.2+k*.6)],cot=[None,V(-1,-.5,-.4)],cur=[.5,.25])) for k in(0,1)]
        L+=[(f'sit{k}',v,sentado(P(h=.6*k,mao=[V(-.3,-6.6+k*.2,5.4),V(.3,-6.6+k*.2,5.4)]))) for k in(0,1)]
    for k in(0,1):
        p=sentado(P(mao=[V(-.3,-6.6,5.4),V(1.4,(-5.6 if k==0 else 1.2),(6.2 if k==0 else 4.4))],cur=[.5,1.1]));p.fer=('caneca',V(0,1,0),V(0,0,1));p.cab=0 if k==0 else -.12;L.append((f'bebe{k}','d',p))
        L.append((f'varre{k}','r',P(ln=.2,h=-.6,tw=.12*(1-2*k),pe=[V(2.4,0,1.4),V(-2.4,0,-1.2)],mao=[V(-1.0,-3.2,4.6+k*1.2),V(1.6,-6.4,5.0+k*2.2)],cur=[1.1,1.1],fer=('vassoura',V(.1,-1,.28+k*.5),V(0,.1,1)))))
        L.append((f'chora{k}','d',P(ln=.2,h=-.6-k*.25,cab=.1*(1 if k else .6),mao=[V(-2.6,3.6-k*.2,3.5),V(2.6,3.6-k*.2,3.5)],cot=[V(1,-.8,.2),V(-1,-.8,.2)],cur=[.5,.5])))
        L.append((f'reza{k}','u',P(ln=.32,h=-.5-k*.15,mao=[V(-3.6,-3.4,4.4),V(3.6,-3.4,4.4)],cur=[.3,.3])))
    for k in range(4):
        a=TAU*k/4;L.append((f'danca{k}','d',P(h=-.4-.7*abs(sin(a)),ro=.07*cos(a),hx=.7*cos(a),pe=[V(2.4+.5*cos(a),max(0,sin(a))*1.8,.6),V(-2.4+.5*cos(a),max(0,-sin(a))*1.8,.6)],mao=[V(3.6,1+5*cos(a),2),V(-3.6,1-5*cos(a),2)],cot=[V(1,-.3,0),V(-1,-.3,0)],cur=[.9,.9],cab=.06*cos(a),saia=V(cos(a)*.8,.3,0))))
    L+=[(f'martelo{k}','r',golpe(k,I,'martelo')) for k in range(4)]
    return L
if __name__=='__main__':
    import sys;from v import folha
    n,I=sys.argv[1],sys.argv[2];Q=quadros(I);sel=sys.argv[3].split(',');folha([(n,int(sys.argv[5]) if len(sys.argv)>5 else 0,p,v) for nm,v,p in Q if any(nm.startswith(s.split(':')[0]) and (':' not in s or v in s.split(':')[1]) for s in sel)],sys.argv[4],2,8)
