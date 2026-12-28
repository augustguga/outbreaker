"""Modos antigos. Cada frase nasce escrita e passa por aqui: a letra de cada nota fica, o acidente vira o do modo (nada de sensivel
puxando a cadencia), os acordes saem so das notas do modo, e uma segunda voz canta em organum, em quintas paralelas.
modo: dor dorico, fri frigio, eol eolio, mix mixolidio, lid lidio, hij frigio com terca maior."""
import re
from estudio import Frase,PC,nota
GR=dict(dor=(0,2,3,5,7,9,10),fri=(0,1,3,5,7,8,10),eol=(0,2,3,5,7,8,10),mix=(0,2,4,5,7,9,10),lid=(0,2,4,6,7,9,11),hij=(0,1,4,5,7,8,10))
L='CDEFGAB';LOG=[]
def escala(t,m):
    "letra -> acidente"
    i=L.index(t[0]);b=nota(t+'0')%12;o={}
    for k,g in enumerate(GR[m]):
        l=L[(i+k)%7];d=(b+g-PC[l]+6)%12-6;o[l]='#'*d if d>0 else 'b'*-d
    return o
def triades(t,m):
    e=escala(t,m);o={}
    for i,l in enumerate(L):
        p=[(nota(x+e[x]+'0'))%12 for x in(L[i],L[(i+2)%7],L[(i+4)%7],L[(i+6)%7])];q=tuple((x-p[0])%12 for x in p)
        k={(4,7):'',(3,7):'m'}.get(q[1:3])
        if k is not None:o[l]=(l+e[l],k,{('',11):'M7',('',10):'7',('m',10):'m7'}.get((k,q[3]),k),p[:3])
    return o
def MF(t,m,U,ac,me='',me2='',so=None):
    e=escala(t,m);tr=triades(t,m)
    def nt(s):return re.sub(r'([A-G])([#b]*)(-?\d\.)',lambda x:x[1]+e[x[1]]+x[3],s)
    me,me2=nt(me),nt(me2);F0=Frase(U,ac,me,me2);bars=ac.split();no=[]
    for i,b in enumerate(bars):
        ps=b.split('+');r=[]
        for h,a in enumerate(ps):
            t0=i*U+h*U/len(ps);t1=t0+U/len(ps);ns=[(max(0,min(q+d,t1)-max(q,t0))*(1.5 if abs(q-t0)<1e-6 else 1),n%12) for q,d,n in F0.mel]
            raiz=a[0];ton=raiz==t[0];best=None
            for l,(nm,k,k7,p) in tr.items():
                s=sum(w*(1 if n in p else -.7) for w,n in ns)/max(1e-6,sum(w for w,_ in ns) or 1)+(.5 if l==raiz else 0)+(.2 if l==t[0] and(ton or i==len(bars)-1) else 0)+(.12 if l==raiz and ns==[] else 0)
                if i==len(bars)-1 and l==L[(L.index(t[0])+4)%7]:s-=.1
                if best is None or s>best[0]:best=(s,l)
            nm,k,k7,p=tr[best[1]];r.append(nm+(k7 if re.search('M7|m7|9',a) and k7 in('M7','m7') else k) if not a.endswith('5') or a.endswith('b5') else nm+'5')
        no.append('+'.join(r))
    F=Frase(U,' '.join(no),me,me2);F.org=[]
    # organum: quinta do modo abaixo; onde ela seria diminuta, quarta
    esc=sorted(nota(l+e[l]+str(o)) for l in L for o in range(1,8))
    for q,d,n in F.mel:
        j=esc.index(n);v=esc[j-4]
        if n-v!=7:v=esc[j-3]
        if n-v not in(5,7):v=n-12
        F.org.append([q,d,v])
    LOG.append((t,m,' '.join(bars),' '.join(no),me));return F
