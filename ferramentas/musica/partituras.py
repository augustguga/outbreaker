"""A trilha do OUTBREAKER. Tudo original. Um unico tema (La-Re-Fa-Mi, a cantiga de Vesper) aparece disfarcado em varias pecas:
inteiro na abertura, em re maior na fogueira, aos pedacos na noite e virado para maior no despertar."""
import sys,os
from estudio import *
from modos import MF,LOG
D={}
def so_b(v=52):return baixo('contra',[(0,5.4,0,1)],v=v)
def peca(fn):D[fn.__name__.replace('_','-')]=fn;return fn
# ---- a balada de Vesper (6/8, re menor antigo, com o mi bemol que escurece a cadencia)
VA=MF('D','dor',6,'Dm Dm C Dm Bb C Dm A Dm Dm C Dm Gm Eb A Dm','D4.3 A4.2 G4.1|F4.2 E4.1 D4.3|E4.2 F4.1 G4.2 E4.1|F4.1 E4.1 D4.1 A3.3|Bb3.2 D4.1 F4.2 G4.1|E4.2 G4.1 C5.2 Bb4.1|A4.2 G4.1 F4.2 E4.1|E4.3 C#4.3|D4.3 A4.2 G4.1|F4.2 G4.1 A4.3|C5.2 Bb4.1 G4.2 E4.1|A4.1 G4.1 F4.1 D4.3|Bb4.2 A4.1 G4.2 D4.1|G4.2 F4.1 Eb4.3|E4.2 F4.1 E4.2 C#4.1|D4.6',
 'A3.3 D4.3|A3.6|C4.3 G3.3|A3.3 F3.3|F3.3 Bb3.3|G3.3 E4.3|F4.3 D4.3|A3.6|A3.3 D4.3|A3.3 F4.3|G4.3 C4.3|D4.3 A3.3|D4.3 Bb3.3|Bb3.6|A3.3 A3.3|A3.6')
VB=MF('D','eol',6,'Dm F C Gm Bb F Gm A Dm F C Bb Bb Gm A Dm','A4.2 A4.1 D5.3|C5.2 Bb4.1 A4.3|G4.2 A4.1 C5.2 E5.1|D5.4 Bb4.2|F5.2 E5.1 D5.2 Bb4.1|C5.2 A4.1 F4.3|G4.2 A4.1 Bb4.2 D5.1|C#5.3 A4.3|A4.2 D5.1 F5.3|E5.1 D5.1 C5.1 A4.3|G4.2 C5.1 E5.2 G5.1|F5.2 D5.1 Bb4.3|D5.2 C5.1 Bb4.2 A4.1|G4.2 Bb4.1 D5.3|C#5.2 D5.1 E5.2 C#5.1|D5.6',
 'F4.3 A4.3|A4.3 F4.3|E4.3 G4.3|Bb4.3 G4.3|D5.3 F4.3|A4.3 C4.3|D4.3 G4.3|A4.3 E4.3|F4.3 A4.3|A4.3 F4.3|E4.3 C5.3|D5.3 F4.3|F4.3 D4.3|D4.3 G4.3|A4.3 G4.3|F4.6')
VC=MF('D','fri',6,'Dm Eb Dm Cm Gm Eb A Dm','D4.4 F4.2|G4.3 Eb4.3|F4.4 D4.2|C4.3 Eb4.3|D4.3 G4.3|Bb4.3 G4.3|A4.3 E4.2 C#4.1|D4.6','A3.4 D4.2|Eb4.3 Bb3.3|D4.4 A3.2|G3.3 C4.3|Bb3.3 D4.3|G4.3 Eb4.3|E4.3 A3.3|A3.6')
VI=MF('D','fri',6,'Dm5 Dm5 Dm5 Dm5 Dm Eb Dm A'.replace('Dm5','D5'),'-.6|A4.3 G4.2 F4.1|E4.2 F4.1 D4.3|-.6|D5.3 C5.2 A4.1|Bb4.2 G4.1 Eb4.3|F4.2 E4.1 D4.3|C#4.6')
# a mesma balada em maior: so aparece quando o mundo desperta
WA=MF('D','mix',6,'D D A D G A D A D D A D G Em A D','D4.3 A4.2 G4.1|F#4.2 E4.1 D4.3|E4.2 F#4.1 A4.2 E4.1|F#4.1 E4.1 D4.1 A3.3|B3.2 D4.1 G4.3|E4.2 A4.1 C#5.2 B4.1|A4.2 G4.1 F#4.2 D4.1|E4.3 C#4.3|D4.3 A4.2 G4.1|F#4.2 G4.1 A4.3|C#5.2 B4.1 A4.2 E4.1|A4.1 G4.1 F#4.1 D4.3|B4.2 A4.1 G4.2 D4.1|G4.2 F#4.1 E4.3|E4.2 F#4.1 E4.2 C#4.1|D4.6')
WB=MF('D','mix',6,'D Bm A G G D Em A D Bm A G G Em A D D','A4.2 A4.1 D5.3|D5.2 C#5.1 B4.3|A4.2 B4.1 C#5.2 E5.1|D5.4 B4.2|G5.2 F#5.1 D5.2 B4.1|D5.2 A4.1 F#4.3|G4.2 A4.1 B4.2 E5.1|C#5.3 A4.3|A4.2 D5.1 F#5.3|F#5.1 E5.1 D5.1 B4.3|A4.2 C#5.1 E5.2 A5.1|G5.2 D5.1 B4.3|D5.2 C#5.1 B4.2 A4.1|G4.2 B4.1 E5.3|C#5.2 D5.1 E5.2 C#5.1|D5.6|~.6')
AD=lambda x=1,**k:perc('bumbo',[(0,43,1),(2,45,.35),(3,45,.75),(5,47,.4)],62*x,**k)
@peca
def intro():
    P=Peca('intro',6,212,sala=3,molhado=.36)
    lu=arp('nylon',[9,2,3,-1,3,2],c=50,v=58,pan=-.3,dur=2.2);du=arp('dulcimer',[9,-1,2,3,-1,2],c=57,v=46,pan=.35,dur=2);ba=arp('bandolim',[-1,3,2,-1,3,4],c=62,v=42,pan=.45,dur=.9,tag='u');bx=baixo('contra',[(0,2.6,0,1),(3,2.4,5,.75)],v=72);bo=bordao('rabeca','D3 A3',44,-.15);bz=bordao('acordeao','D3',40,.2,tag='z2');si=toque('sinos','1:0:D3:6 5:0:A2:6',42);tt=perc('timpano',[(0,38,1),(5,33,.5)],58,cada=4,em=3,tag='tp')
    P.sec(VI,bo,mel('nylon',86,0,.05),si,perc('bumbo',[(0,41,1)],50,cada=2))
    P.sec(VA,mel('nylon',94,0,.05),du,bo,bx,perc('bumbo',[(0,41,1),(3,41,.4)],52,so=(8,16)))
    P.sec(VB,mel('rabeca',86,0,-.1),lu,du,bx,AD(.9),mel('acordeao',48,-1,.3,de='mel2'))
    P.sec(VA,mel('oohs',56,0,-.3,de='org'),mel('bandolim',86,1,.2),mel('oboe',72,0,-.15),lu,du,bz,bx,AD(),tt)
    P.sec(VC,mel('coro',92,-1,0),mel('trombone',58,-1,.15),mel('oohs',50,-1,-.2,de='mel2'),bo,bx,si,perc('taiko',[(0,41,1),(3,41,.55),(4,43,.4),(5,43,.5)],72),pad('cordas',c=48,v=34))
    P.sec(VB,mel('apito',66,0,.15),mel('rabeca',84,0,-.15),lu,ba,du,bx,AD(1.1),pad('cordas',c=53,v=38),pad('coro',c=50,v=34,tag='p2',so=(8,16)),tt)
    P.sec(VA,mel('oboe',84,0,-.1),mel('bandolim',78,1,.25),mel('cello',60,-1,.05,de='mel2'),lu,du,ba,bz,bx,AD(1.1),tt)
    P.sec(VC,mel('nylon',90,0,.05),bo,si,du,perc('bumbo',[(0,41,1)],46,cada=2),rit=.1)
    return P
@peca
def fogueira():
    P=Peca('fogueira',8,152,sala=1.1,molhado=.16);P.lofi=1;S=.34
    A=Frase(8,'GM9 F#m7 Em9 Bm9 GM9 A9 DM9 Bm9 GM9 F#m7 Em9 Bm9 Em9 F#m7 Bm9 Bm9','-.1 F#4.1 A4.1 B4.2 D5.3|C#5.2 A4.1 F#4.3 -.2|-.1 G4.1 B4.1 D5.2 E5.1 D5.2|B4.5 -.3|-.1 B4.1 D5.1 F#5.2 E5.1 D5.2|E5.2 C#5.1 B4.1 A4.2 -.2|-.1 A4.1 C#5.1 E5.2 F#5.3|D5.4 -.4|-.1 F#4.1 A4.1 B4.2 D5.1 F#5.2|E5.2 C#5.1 A4.3 -.2|-.1 G4.1 B4.1 D5.2 G5.1 F#5.2|D5.5 -.3|-.1 E5.1 D5.1 B4.2 G4.3|A4.2 C#5.2 E5.2 -.2|D5.2 C#5.1 B4.5|-.8')
    B=Frase(8,'Em9 A9 F#m7 Bm9 Em9 A9 F#m7 Em9','B4.3 G5.3 F#5.2|E5.4 C#5.2 -.2|A4.3 E5.3 C#5.2|D5.5 -.3|D5.2 F#5.2 A5.2 F#5.2|E5.4 D5.1 B4.3|C#5.3 A4.2 E5.3|E5.2 D5.2 B4.2 -.2')
    V=Frase(8,'GM9 F#m7 Em9 Bm9')
    K=[(0,36,1),(3+S,36,.55),(5,36,.8)];K2=[(0,36,1),(2.5+S/2,36,.6),(5,36,.75),(7+S,36,.45)]
    def bat(P,F,t0):
        E=P.canal('bateria',0,.45,'d');H=P.canal('vassoura',.15,.3,'d')
        for i in range(F.n):
            for t,m,x in(K if i%2==0 else K2):E.append((t0+i*8+t+.03,1.4,m,92*x));P.bumbos.append(t0+i*8+t+.03)
            for t in(2,6):E.append((t0+i*8+t+.07+P.R.normal(0,.012),1.4,40,70));H.append((t0+i*8+t+.09,1.4,38,52))
            for k in range(8):H.append((t0+i*8+k+(S if k%2 else 0)+P.R.normal(0,.014),.6,42,(46 if k%2==0 else 30)*P.R.uniform(.8,1.15)))
            if i%8==7:E.append((t0+i*8+7+S,1,40,48))
    P.bumbos=[];ro=comp('rhodes',[[(0,3.2,1),(3+S,1.4,.6),(5,2.6,.7)],[(0,2.4,.95),(2.5+S/2,1.8,.6),(6,1.8,.55)]],c=57,v=58,pan=-.12,arr=.05);bx=baixo('baixo',[(0,2.6,0,1),(3+S,1.2,0,.6),(5,1.8,5,.8),(7+S,.6,-1,.5)],v=82);vl=arp('nylon',[-1,2,-1,3,-1,1,4,-1],c=57,v=36,pan=.35,dur=2.2)
    P.sec(V,ro);P.sec(A,mel('nylon',84,0,.12,mol=.9),ro,bx,bat);P.sec(B,mel('vibra',66,0,.2),ro,bx,bat,vl);P.sec(A,mel('rhodes',74,0,.1),ro,bx,bat,vl,pad('quente',c=57,v=24));P.sec(B,mel('nylon',82,0,.12),mel('oohs',34,0,-.25),ro,bx,bat)
    return P
@peca
def acampamento():
    "perto do fogo, em pe: tecla macia, violao com surdina e quase nenhuma batida. O espaco e da noite"
    P=Peca('acampamento',8,132,sala=1.3,molhado=.2,semente=41);P.lofi=1;P.bumbos=[]
    A=Frase(8,'DM9 Bm9 GM9 A9 DM9 F#m7 GM9 GM9','-.2 F#4.2 A4.4|-.2 D5.3 B4.3|-.8|-.2 E4.2 C#5.4|-.2 A4.2 F#5.4|-.2 E5.3 C#5.3|B4.5 -.3|-.8')
    B=Frase(8,'Em9 A9 F#m7 Bm9 GM9 A9 DM9 DM9','-.2 G4.2 B4.4|-.4 E5.4|-.2 C#5.3 A4.3|B4.5 -.3|-.2 B4.2 D5.4|E5.3 C#5.5|A4.6 -.2|-.8')
    ro=comp('rhodes',[[(0,5,.9)],[(0,3,.8),(5,2.6,.5)]],c=56,v=50,pan=-.1,arr=.07);bx=baixo('baixo',[(0,4.5,0,1),(6,1.6,5,.5)],v=62);su=perc('bateria',[(0,36,.8),(4.3,37,.5)],50,mol=.4)
    P.sec(A,mel('nylon',70,0,.15),ro);P.sec(B,mel('vibra',52,0,.2),ro,bx);P.sec(A,mel('nylon',72,0,.15),ro,bx,su);P.sec(B,mel('rhodes',62,0,.1),ro,bx,su);return P
@peca
def cidade():
    P=Peca('cidade',6,318,sala=1.3,molhado=.2)
    A=MF('D','dor',6,'Dm Dm C Dm F C Dm+Am Dm','D5.2 E5.1 F5.2 G5.1|A5.2 F5.1 D5.3|E5.2 C5.1 G4.2 C5.1|D5.2 F5.1 A5.3|C6.2 A5.1 F5.2 A5.1|G5.2 E5.1 C5.2 E5.1|F5.1 E5.1 D5.1 E5.1 C5.1 A4.1|D5.3 D5.2 -.1')
    B=MF('D','eol',6,'F C G Dm Bb F Gm A7','A5.2 A5.1 C6.2 A5.1|G5.2 E5.1 C5.3|B4.2 D5.1 G5.2 B5.1|A5.3 F5.2 D5.1|Bb5.2 A5.1 G5.2 F5.1|A5.2 F5.1 C5.3|Bb4.1 C5.1 D5.1 G5.2 F5.1|E5.3 C#5.2 A4.1')
    C=MF('D','eol',6,'Dm Gm C F Bb Gm A7 Dm','D6.3 A5.3|Bb5.2 A5.1 G5.3|E5.2 G5.1 C6.3|A5.4 F5.2|D5.2 F5.1 Bb5.2 D6.1|C6.1 Bb5.1 A5.1 G5.3|A5.2 G5.1 E5.2 C#5.1|D5.5 -.1')
    ac=arp('aco',[9,-1,2,3,-1,2],c=57,v=60,pan=-.35,dur=1.6);un=arp('uke',[-1,-1,3,-1,-1,4],c=64,v=48,pan=.4,dur=.8,tag='u');bx=baixo('contra',[(0,2,0,1),(3,2,5,.85)],v=70);tb=perc('bumbo',[(0,43,1),(3,45,.6),(5,47,.4)],62);pn=perc('bateria',[(0,54,.5),(2,54,.35),(3,54,.55),(5,54,.35)],40,pan=.3,tag='pn');pa=perc('bateria',[(3,39,.7)],50,pan=-.2,tag='pa')
    P.sec(A,mel('bandolim',84,0,.2),ac,bx);P.sec(A,mel('acordeao',80,0,.15),ac,un,bx,tb);P.sec(B,mel('apito',72,0,-.1),mel('acordeao',56,-1,.2),ac,un,bx,tb,pn);P.sec(A,mel('rabeca',46,0,-.3,de='org'),mel('bandolim',80,0,.25),mel('apito',58,0,-.2),ac,un,bx,tb,pn,pa)
    P.sec(C,mel('acordeao',88,-1,.1),mel('flauta',62,0,-.2),ac,un,pad('cordas',c=57,v=34),bx,tb,pn);P.sec(B,mel('rabeca',66,-1,-.15),mel('acordeao',60,0,.2),ac,un,bx,tb,pn,pa);P.sec(C,mel('apito',70,0,-.1),mel('bandolim',78,0,.25),ac,un,pad('acordeao',c=57,v=38,pan=.1),bx,tb,pn,pa);P.sec(A,mel('nylon',90,0,.1),ac,bx)
    return P
def banda(P,brilho=1):
    "a turma da taverna: violao de aco, ukulele, contrabaixo, bumbo de mao, pandeiro e palma"
    return dict(ac=arp('aco',[9,-1,2,3,-1,2],c=57,v=60,pan=-.35,dur=1.6),un=arp('uke',[-1,-1,3,-1,-1,4],c=64,v=48,pan=.4,dur=.8,tag='u'),bx=baixo('contra',[(0,2,0,1),(3,2,5,.85)],v=70),tb=perc('bumbo',[(0,43,1),(3,45,.6),(5,47,.4)],62),pn=perc('bateria',[(0,54,.5),(2,54,.35),(3,54,.55),(5,54,.35)],40*brilho,pan=.3,tag='pn'),pa=perc('bateria',[(3,39,.7)],50*brilho,pan=-.2,tag='pa'))
@peca
def cidade_2():
    P=Peca('cidade-2',6,330,sala=1.3,molhado=.2);q=banda(P);ac,un,bx,tb,pn,pa=q.values()
    A=MF('G','dor',6,'Gm Gm F Gm Bb F C Dm Gm Gm F Gm Bb F D Gm','G4.2 A4.1 Bb4.2 C5.1|D5.2 Bb4.1 G4.3|A4.2 F4.1 C5.2 A4.1|Bb4.1 A4.1 G4.1 D4.3|D5.2 D5.1 F5.2 D5.1|C5.2 A4.1 F4.3|E4.2 G4.1 C5.2 E5.1|D5.3 A4.3|G4.2 A4.1 Bb4.2 C5.1|D5.2 G5.1 F5.2 D5.1|C5.2 A4.1 F5.2 C5.1|D5.1 C5.1 Bb4.1 G4.3|F5.2 D5.1 Bb4.2 D5.1|C5.1 D5.1 C5.1 A4.2 F4.1|F#4.2 A4.1 D5.2 C5.1|Bb4.1 A4.1 G4.4')
    B=MF('G','eol',6,'Bb F Gm D Eb Bb Cm D Bb F Gm D Eb F D Gm','F5.2 F5.1 D5.2 F5.1|C5.2 D5.1 C5.3|Bb4.2 D5.1 G5.2 F5.1|F#5.3 D5.3|G5.2 F5.1 Eb5.2 G5.1|F5.2 D5.1 Bb4.3|C5.2 Eb5.1 G5.2 Eb5.1|D5.4 A4.2|F5.2 F5.1 Bb5.2 F5.1|A5.2 G5.1 F5.2 C5.1|D5.2 G5.1 Bb5.2 G5.1|A5.3 F#5.3|G5.2 Eb5.1 Bb4.2 Eb5.1|F5.2 C5.1 A4.3|D5.1 Eb5.1 D5.1 C5.2 A4.1|G4.6')
    P.sec(A,mel('nylon',90,0,.1),ac,bx,perc('bumbo',[(0,43,1)],50,so=(8,16)));P.sec(B,mel('rabeca',74,0,-.15),ac,un,bx,tb);P.sec(A,mel('rabeca',46,0,-.3,de='org'),mel('acordeao',84,0,.15),mel('bandolim',60,1,.3),ac,un,bx,tb,pn);P.sec(B,mel('apito',68,0,-.1),mel('rabeca',60,-1,.15),ac,un,bx,tb,pn,pa);P.sec(A,mel('bandolim',84,1,.25),mel('rabeca',66,0,-.2),ac,un,bx,tb,pn,pa,pad('acordeao',c=55,v=36,pan=.1));return P
@peca
def cidade_noite():
    P=Peca('cidade-noite',6,196,sala=1.9,molhado=.28)
    A=MF('A','eol',6,'Am Am Dm Am F C E7 Am Dm G C F Dm Am E7 Am','E5.4 D5.1 C5.1|B4.2 C5.2 A4.2|D5.3 E5.1 F5.2|E5.6|A5.4 G5.1 F5.1|E5.3 D5.1 C5.2|B4.2 D5.2 G#4.2|A4.6|F5.4 E5.1 D5.1|G5.3 F5.1 D5.2|E5.3 C5.1 G4.2|A4.4 C5.2|D5.2 F5.2 A5.2|E5.4 C5.2|B4.2 E5.2 D5.1 B4.1|A4.6')
    B=MF('A','eol',6,'F C Dm Am F C E E7 F G Am F Dm Am E7 Am','C5.4 A4.2|G4.2 C5.2 E5.2|F5.3 E5.1 D5.2|C5.6|A5.4 F5.2|G5.3 E5.1 C5.2|B4.4 E5.2|G#5.6|A5.4 F5.1 C5.1|D5.2 G5.2 B5.2|C6.3 B5.1 A5.2|A5.4 F5.2|F5.3 E5.1 D5.2|C5.3 B4.1 A4.2|G#4.2 B4.2 D5.2|C5.1 B4.1 A4.4')
    vz=arp('nylon',[9,-1,2,-1,3,-1],c=57,v=56,pan=-.3,dur=2);vz2=arp('aco',[-1,-1,3,-1,4,-1],c=60,v=38,pan=.35,dur=1.6,tag='u');bx=baixo('contra',[(0,2.2,0,1)],v=66);va=perc('vassoura',[(0,36,.5),(2,38,.5),(4,38,.6)],36,tag='pn')
    P.sec(A,mel('acordeao',80,-1,.1),vz,bx);P.sec(B,mel('rabeca',74,-1,-.1),vz,vz2,bx,va,pad('cordas',c=55,v=28));P.sec(A,mel('oohs',46,0,-.3,de='org'),mel('clarinete',72,-1,.1),mel('acordeao',44,-1,.3),vz,vz2,bx,va);P.sec(B,mel('acordeao',82,-1,.1),mel('rabeca',54,-1,-.25),vz,vz2,bx,va,pad('cordas',c=55,v=32),rit=.12);return P
@peca
def vila():
    P=Peca('vila',6,252,sala=1.6,molhado=.23);q=banda(P,.7);ac,un,bx,tb,pn,pa=q.values()
    A=MF('G','mix',6,'G Em C D G/B C Am7 D G Em C D Em C D G','B4.2 D5.1 G5.3|F#5.2 G5.1 E5.3|E5.2 D5.1 C5.2 E5.1|D5.4 B4.1 A4.1|B4.2 D5.1 G5.2 A5.1|G5.3 E5.3|C5.2 E5.1 A5.2 G5.1|F#5.4 D5.2|B4.2 D5.1 G5.3|F#5.2 G5.1 E5.3|E5.2 G5.1 C6.2 G5.1|A5.4 F#5.2|G5.2 F#5.1 E5.2 B4.1|C5.2 E5.1 G5.2 E5.1|F#5.2 E5.1 D5.2 A4.1|G4.6')
    B=MF('G','mix',6,'Em Bm C G Am Em C D Em Bm C G Am C D G','G5.2 A5.1 B5.3|F#5.2 D5.1 B4.3|E5.2 F#5.1 G5.2 C6.1|B5.4 G5.2|A5.2 G5.1 E5.2 C5.1|B4.2 E5.1 G5.3|E5.2 D5.1 C5.2 E5.1|D5.6|G5.2 A5.1 B5.3|D6.2 B5.1 F#5.3|G5.2 E5.1 C5.2 E5.1|D5.2 B4.1 G4.3|A4.2 C5.1 E5.2 A5.1|G5.2 E5.1 C5.3|D5.2 A4.1 F#4.2 A4.1|G4.6')
    P.sec(A,bordao('acordeao','G3 D4',34,.2,tag='z3'),mel('nylon',88,0,.1),ac,bx);P.sec(B,mel('flauta',72,0,.15),ac,un,bx,tb);P.sec(A,mel('oohs',46,0,-.3,de='org'),mel('bandolim',80,0,.2),mel('rabeca',54,-1,-.2),ac,un,bx,tb,pn);P.sec(B,bordao('rabeca','G3 D4',34,.25,tag='z3'),mel('rabeca',74,-1,-.1),mel('flauta',54,0,.2),ac,un,bx,tb,pn,rit=.08);return P
@peca
def bioma_0():
    P=Peca('bioma-0',6,232,sala=2.2,molhado=.28)
    A=MF('A','dor',6,'Am Am G Am C G Em Am Am Am G Am F G E7 Am','A4.2 B4.1 C5.2 D5.1|E5.3 C5.2 A4.1|B4.2 G4.1 D5.2 B4.1|C5.1 B4.1 A4.1 E4.3|G4.2 C5.1 E5.2 G5.1|F#5.1 E5.1 D5.1 B4.3|G4.2 B4.1 E5.2 D5.1|C5.2 B4.1 A4.3|A4.2 B4.1 C5.2 D5.1|E5.2 A5.1 G5.2 E5.1|D5.2 B4.1 G5.2 D5.1|E5.1 D5.1 C5.1 A4.3|F4.2 A4.1 C5.2 F5.1|E5.1 D5.1 B4.1 G4.3|E4.2 G#4.1 B4.2 D5.1|C5.1 B4.1 A4.4')
    B=MF('A','eol',6,'F C G Am F C Dm E F C G Am Dm F E7 Am','A5.2 A5.1 G5.2 F5.1|E5.3 C5.3|D5.2 E5.1 D5.2 B4.1|C5.2 B4.1 A4.3|A4.2 C5.1 F5.2 A5.1|G5.3 E5.3|F5.2 E5.1 D5.2 A4.1|B4.3 G#4.3|A5.2 A5.1 C6.2 A5.1|G5.2 E5.1 C5.3|B4.2 D5.1 G5.2 F5.1|E5.4 C5.2|D5.2 F5.1 A5.2 F5.1|A4.2 C5.1 F5.2 E5.1|D5.2 B4.1 G#4.2 B4.1|A4.6')
    n=arp('nylon',[9,2,3,1,3,2],c=57,v=54,pan=-.3,dur=2.4);d=arp('dulcimer',[-1,3,-1,2,-1,4],c=62,v=38,pan=.4,dur=2);b=baixo('contra',[(0,2.6,0,1),(3,2,5,.7)],v=64);t=perc('bumbo',[(0,43,1),(3,45,.5),(5,47,.35)],50);bo=bordao('acordeao','A3 E4',30,.2)
    P.sec(A,mel('ocarina',68,0,.1),n,bo);P.sec(B,mel('rabeca',74,-1,-.1),n,d,b,t);P.sec(A,mel('coro',54,0,-.3,de='org'),mel('bandolim',78,0,.2),mel('flauta',52,0,-.2),n,d,b,t);P.sec(B,bordao('rabeca','A3 E4',34,.25,tag='z3'),mel('oboe',72,-1,.1),n,d,b,t,pad('cordas',c=55,v=32),rit=.1);return P
@peca
def bioma_1():
    P=Peca('bioma-1',6,178,sala=2.6,molhado=.32)
    A=MF('E','fri',6,'Em Em C B7 Em Am6 F#m7b5 B7 Em Em C B7 C Am B7 Em','E4.1 G4.1 B4.1 A#4.3|B4.2 G4.1 E4.3|E4.1 G4.1 C5.1 B4.3|A4.2 F#4.1 D#4.3|G4.1 B4.1 E5.1 D#5.3|E5.2 C5.1 A4.3|A4.1 C5.1 E5.1 D5.2 C5.1|B4.6|E4.1 G4.1 B4.1 A#4.3|B4.2 E5.1 G5.3|G5.1 E5.1 C5.1 E5.3|D#5.2 B4.1 F#4.3|G4.2 C5.1 E5.3|C5.2 A4.1 E4.3|F#4.1 A4.1 B4.1 D#5.2 B4.1|E4.6')
    B=MF('E','eol',6,'C G Am Em F Dm6 B7 Em C G Am Em F Am B7 Em','E5.3 G5.3|D5.2 B4.1 G4.3|C5.2 E5.1 A5.3|G5.4 E5.2|F5.2 E5.1 C5.2 A4.1|B4.2 D5.1 F5.3|D#5.2 C5.1 B4.3|E5.6|G5.2 E5.1 C5.3|B4.2 D5.1 G5.3|A5.2 G5.1 E5.2 C5.1|B4.4 G4.2|A4.2 C5.1 F5.3|E5.2 C5.1 A4.3|B4.2 C5.1 D#5.2 F#5.1|E5.6')
    m=arp('marimba',[9,-1,2,-1,3,2],c=52,v=52,pan=-.3,dur=1);z=baixo('pizz',[(0,1,0,1),(3,1,5,.8),(5,1,0,.5)],o=2,v=66,mol=1);bo=bordao('rabeca','E3 B3',36,.15);t=perc('bumbo',[(0,41,1),(3,45,.4),(4,45,.3)],48);d=arp('dulcimer',[-1,4,-1,-1,3,-1],c=64,v=34,pan=.4,dur=2)
    P.sec(A,mel('clarinete',74,-1,.1),m,bo);P.sec(B,mel('rabeca',74,-1,-.1),m,z,t,d);P.sec(A,mel('coro',56,0,-.3,de='org'),mel('fagote',80,-1,.1),mel('bandolim',50,1,.3),m,z,t,bo);P.sec(B,bordao('rabeca','E3 B3',34,.25,tag='z3'),mel('oboe',70,-1,.1),mel('nylon',58,0,-.2),m,z,t,d,rit=.1);return P
@peca
def bioma_2():
    P=Peca('bioma-2',6,176,sala=2.8,molhado=.36)
    A=MF('C','dor',6,'Cm Ab Fm G7 Cm Db Ab G7 Cm Eb Bb Cm Fm Db G7 Cm','C4.2 D4.1 Eb4.2 G4.1|Ab4.3 G4.2 Eb4.1|F4.2 Ab4.1 C5.3|B4.2 G4.1 D4.3|Eb4.2 G4.1 C5.2 Eb5.1|F5.2 Eb5.1 Db5.3|C5.2 Ab4.1 Eb4.2 F4.1|G4.6|C5.2 D5.1 Eb5.2 C5.1|Bb4.2 G4.1 Eb4.3|F4.2 Bb4.1 D5.2 F5.1|Eb5.1 D5.1 C5.1 G4.3|Ab4.2 C5.1 F5.3|Ab4.2 F4.1 Db4.3|D4.2 F4.1 B4.2 G4.1|C4.6')
    B=MF('C','mix',6,'Ab Eb Fm Cm Db Ab G7 G7 Ab Eb Fm Cm Db Fm G7 Cm','C5.3 Eb5.3|G5.2 F5.1 Eb5.3|Ab4.2 C5.1 F5.3|Eb5.2 D5.1 C5.3|Db5.2 F5.1 Ab5.3|G5.2 Eb5.1 C5.3|B4.2 D5.1 F5.2 D5.1|G5.6|Ab5.3 Eb5.3|G5.2 Eb5.1 Bb4.3|C5.2 F5.1 Ab5.2 F5.1|Eb5.4 G4.2|F5.2 Db5.1 Ab4.3|C5.2 Ab4.1 F4.3|G4.2 B4.1 D5.2 F5.1|Eb5.1 D5.1 C5.4')
    n=arp('nylon',[9,-1,2,3,-1,2],c=52,v=50,pan=-.3,dur=2.4);k=arp('kalimba',[-1,3,-1,-1,4,-1],c=62,v=40,pan=.4,dur=2);b=baixo('contra',[(0,2.7,0,1),(3,2,5,.7)],v=70);t=perc('bumbo',[(0,38,1),(3,41,.5),(4.5,41,.3)],54);bo=bordao('acordeao','C3 G3',32,.2)
    P.sec(A,mel('fagote',80,0,.05),n,bo);P.sec(B,mel('rabeca',74,-1,-.1),n,k,b,t);P.sec(A,mel('coro',56,0,-.3,de='org'),mel('cello',84,0),mel('bandolim',46,1,.3),n,k,b,t);P.sec(B,mel('shaku',70,-1,.1),mel('acordeao',48,-1,-.2),n,k,b,t,bo,rit=.1);return P
@peca
def bioma_3():
    P=Peca('bioma-3',8,212,sala=2.2,molhado=.27)
    A=MF('D','hij',8,'D D Eb D Gm Cm Eb+Cm D D D Cm D Gm Eb Cm D','A4.2 Bb4.1 A4.1 F#4.2 G4.2|A4.4 -.2 A4.1 Bb4.1|C5.2 Bb4.1 G4.1 Bb4.2 Eb4.2|F#4.6 -.2|G4.2 Bb4.1 D5.1 C5.2 Bb4.2|Eb5.3 D5.1 C5.4|Bb4.1 C5.1 Bb4.1 A4.1 G4.2 Eb4.2|D4.6 -.2|A4.2 Bb4.1 A4.1 F#4.2 A4.2|D5.4 C5.2 Bb4.2|C5.2 Eb5.1 D5.1 C5.2 G4.2|A4.4 F#4.4|Bb4.2 D5.2 G5.2 F5.1 Eb5.1|D5.2 Eb5.1 D5.1 Bb4.2 G4.2|C5.1 D5.1 C5.1 Bb4.1 Eb4.4|D4.6 -.2')
    B=MF('D','fri',8,'Gm F Eb D Gm Bb Cm D Gm F Eb D Cm Gm Eb D','D5.3 Eb5.1 D5.2 Bb4.2|C5.3 D5.1 C5.2 A4.2|Bb4.2 G4.2 Eb5.4|D5.4 C5.1 Bb4.1 A4.2|G4.1 A4.1 Bb4.1 C5.1 D5.4|F5.3 Eb5.1 D5.4|Eb5.2 D5.1 C5.1 G4.4|A4.6 -.2|G5.3 F5.1 D5.2 Bb4.2|A4.2 C5.2 F5.4|G5.2 Eb5.1 D5.1 Bb4.4|F#5.3 G5.1 A5.4|G5.2 Eb5.2 C5.2 Eb5.2|D5.3 C5.1 Bb4.4|G4.1 Bb4.1 Eb5.1 D5.1 Bb4.2 G4.2|D5.6 -.2')
    t=perc('taiko',[(0,41,1),(3,45,.5),(4,41,.7),(6,45,.6),(7,45,.35)],58);bo=bordao('rabeca','D3 A3',38,.1);s=arp('koto',[9,2,-1,3,2,-1,3,-1],c=55,v=50,pan=-.35,dur=2);pn=perc('bateria',[(0,54,.6),(2,54,.35),(3,54,.45),(4,54,.55),(6,54,.5),(7,54,.35)],34,pan=.35,tag='pn');b=baixo('contra',[(0,3,0,1),(4,3,5,.6)],v=64)
    P.sec(A,mel('oboe',80,0,.1),s,bo);P.sec(B,mel('rabeca',78,-1,-.1),s,b,t,pn);P.sec(A,mel('coro',56,0,-.3,de='org'),mel('bandolim',82,0,.2),mel('shaku',54,0,-.2),s,bo,b,t,pn);P.sec(B,mel('oboe',80,-1,.1),mel('rabeca',62,-1,-.25),s,b,t,pn,bo,rit=.08);return P
@peca
def bioma_4():
    P=Peca('bioma-4',6,120,sala=4,molhado=.5)
    A=MF('E','eol',6,'Em C G D Em C Am B7','B4.3 E5.3|G5.4 F#5.1 E5.1|D5.3 B4.3|A4.6|B4.2 E5.1 G5.2 B5.1|C6.3 B5.3|A5.2 G5.1 E5.2 C5.1|D#5.6')
    B=MF('E','dor',6,'C D Bm Em C G/B Am+B7 Em','E5.3 G5.3|F#5.2 G5.1 A5.3|B5.3 F#5.3|G5.6|E5.2 G5.1 C6.3|B5.3 D5.3|C5.2 E5.1 D#5.2 F#5.1|E5.6')
    c=arp('celesta',[0,2,3,4,3,2],c=72,v=36,pan=.35,dur=2.5);k=pad('coro',c=56,v=38);p=arp('piano',[9,2,3,-1,3,2],c=57,v=46,pan=-.2,dur=4);b=baixo('contra',[(0,6,0,.8)],v=58)
    P.sec(A,bordao('acordeao','E3 B3',34,.2,tag='z3'),mel('piano',74,0,.1),p);P.sec(B,mel('oohs',74,0,0),p,c,k,b);P.sec(A,mel('coro',54,0,-.3,de='org'),mel('cello',84,-1),c,p,k,b);P.sec(B,bordao('rabeca','E3 B3',34,.25,tag='z3'),mel('flauta',70,0,.1),mel('trompa',46,-1,-.2),c,p,k,pad('cordas',c=53,v=34,tag='p2'),b,rit=.12)
    return P
@peca
def bioma_5():
    P=Peca('bioma-5',8,150,sala=3,molhado=.36,grave=1)
    A=MF('C','fri',8,'Cm Cm Db Cm Fm Cm Ab G','C4.2 Db4.2 C4.2 G3.2|Eb4.6 D4.2|F4.2 Eb4.1 Db4.1 Ab4.4|G4.6 -.2|Ab4.2 C5.2 F5.3 Eb5.1|D5.2 Eb5.2 C5.4|Ab4.2 Bb4.1 C5.1 Eb5.4|D5.3 C5.1 B4.4')
    B=MF('C','eol',8,'Ab Eb Fm Cm Db Ab/C Dm7b5 G7','Eb5.4 C5.4|G5.5 F5.1 Eb5.2|F5.2 Ab5.2 C6.4|G5.6 -.2|F5.2 Db5.2 Ab5.4|Eb5.4 C5.4|F5.2 D5.2 Ab4.4|B4.4 D5.4')
    h=perc('coracao',[(0,60,1)],60,mol=.3);o=arp('cello',[9,9,2,9,1,9,2,9],c=48,v=50,pan=-.25,dur=.8,tag='o');b=baixo('contra',[(0,8,0,1)],v=74);t=perc('bumbo',[(0,38,1),(.8,38,.6)],66)
    P.sec(A,bordao('acordeao','C3 G3',34,.2,tag='z3'),mel('fagote',78,0),b,t);P.sec(A,mel('cello',90,0),b,t,o,pad('trem',c=55,v=30));P.sec(B,mel('coro',60,0,-.3,de='org'),mel('coro',84,0,0),mel('trompa',62,-1,.2),b,t,o,pad('cordas',c=52,v=44));P.sec(A,bordao('rabeca','C3 G3',34,.25,tag='z3'),mel('trompa',84,0,.1),mel('oohs',44,0,-.2),b,t,o,pad('cordas',c=52,v=38),perc('taiko',[(0,41,1),(4,43,.6),(6,45,.5)],62),rit=.1)
    return P
@peca
def bioma_6():
    P=Peca('bioma-6',6,156,sala=3.6,molhado=.46)
    A=MF('D','lid',6,'DM7 A/C# Bm7 GM7 DM7 F#m Em7 A7','F#5.2 A5.1 E5.3|C#5.2 E5.1 A4.3|D5.2 F#5.1 B5.3|A5.4 F#5.2|F#5.2 A5.1 D6.3|C#6.2 A5.1 F#5.3|G5.2 F#5.1 E5.2 B4.1|C#5.6')
    B=MF('D','lid',6,'GM7 A F#m7 Bm Em7 F#m GM7 A7','B5.3 D6.3|C#6.2 B5.1 A5.3|A5.2 E5.1 C#5.3|D5.4 F#5.2|G5.2 B5.1 E6.3|C#6.3 A5.3|B5.2 A5.1 F#5.2 D5.1|E5.6')
    k=arp('kalimba',[0,2,3,4,3,2],c=62,v=52,pan=-.3,dur=2.5);q=pad('fantasia',c=57,v=32);b=baixo('baixo',[(0,5,0,.8)],v=54);c=arp('vibra',[-1,3,-1,-1,4,-1],c=69,v=36,pan=.4,dur=3)
    P.sec(A,bordao('acordeao','D3 A3',34,.2,tag='z3'),mel('kalimba',80,0,.1),arp('nylon',[9,2,3,1,3,2],c=54,v=46,pan=-.3,dur=3));P.sec(B,mel('ocarina',62,-1,.1),k,q,b);P.sec(A,mel('oohs',48,0,-.3,de='org'),mel('vibra',74,0,.15),mel('oohs',38,-1,-.2),k,q,b);P.sec(B,bordao('rabeca','D3 A3',34,.25,tag='z3'),mel('flauta',68,-1,.1),mel('celesta',38,0,.35),k,c,q,b,pad('cordas',c=57,v=30),rit=.1)
    return P
@peca
def bioma_7():
    P=Peca('bioma-7',6,144,sala=3.8,molhado=.44)
    A=MF('F#','eol',6,'F#m D E F#m Bm F#m/A G#m7b5 C#7','C#5.3 F#5.3|A5.2 G#5.1 F#5.3|E5.2 G#5.1 B5.3|A5.6|B5.2 A5.1 D6.3|C#6.2 A5.1 F#5.3|G#5.2 A5.1 B5.2 D5.1|C#5.3 E5.3')
    B=MF('F#','dor',6,'D A Bm F#m G D E C#7','F#5.2 A5.1 D6.3|C#6.3 E5.3|D5.2 F#5.1 B5.3|A5.4 C#5.2|B4.2 D5.1 G5.3|F#5.3 A5.3|G#5.2 F#5.1 E5.2 B4.1|C#5.6')
    d=arp('dulcimer',[9,2,3,4,3,2],c=57,v=48,pan=-.3,dur=3);g=arp('glock',[-1,-1,4,-1,3,-1],c=76,v=32,pan=.45,dur=3);q=pad('misterio',c=57,v=34);b=baixo('contra',[(0,6,0,.8)],v=58)
    P.sec(A,bordao('acordeao','F#3 C#4',34,.2,tag='z3'),mel('harpa',86,0,.1),d);P.sec(B,mel('oboe',66,-1,.05),d,g,q,b);P.sec(A,mel('oohs',52,0,-.3,de='org'),mel('cello',80,-1),d,g,q,b,pad('oohs',c=57,v=28,tag='p2'));P.sec(B,bordao('rabeca','F#3 C#4',34,.25,tag='z3'),mel('pan',66,0,.1),mel('vibra',44,0,-.2),d,g,q,b,rit=.1)
    return P
@peca
def bioma_9():
    P=Peca('bioma-9',8,140,sala=4.6,molhado=.55)
    A=MF('D','mix',8,'D A/C# Bm F#m G D/F# Em7 A','F#4.2 A4.2 D5.4|E5.3 D5.1 C#5.4|B4.2 D5.2 F#5.4|E5.2 C#5.2 A4.4|B4.2 D5.2 G5.4|F#5.3 E5.1 D5.4|E5.2 G5.2 B4.2 D5.2|C#5.8')
    B=MF('D','mix',8,'Bm G D A Em Bm G+A D','D5.4 F#5.4|B5.5 A5.1 G5.2|A5.4 F#5.4|E5.8|G5.3 F#5.1 E5.4|F#5.2 D5.2 B4.4|B4.2 D5.2 E5.2 C#5.2|D5.8')
    o=pad('orgao',c=55,v=34);h=arp('harpa',[9,1,2,3,4,3,2,1],c=57,v=44,pan=.3,dur=4);b=baixo('contra',[(0,8,0,.9)],v=58)
    P.sec(A,bordao('acordeao','D3 A3',34,.2,tag='z3'),mel('oohs',84,0),o);P.sec(B,mel('coro',88,0),o,h,b);P.sec(A,mel('coro',56,0,-.3,de='org'),mel('trompa',72,0,.1),mel('coro',48,0),h,pad('cordas',c=55,v=42),b,toque('sinos','1:0:D4:8 5:0:G4:8',40));P.sec(B,bordao('rabeca','D3 A3',34,.25,tag='z3'),mel('flauta',72,0,.1),mel('coro',62,0),h,pad('cordas',c=55,v=44),b,rit=.15)
    return P
@peca
def noite():
    P=Peca('noite',6,138,sala=3.8,molhado=.45)
    n=arp('nylon',[9,-1,2,-1,3,-1],c=50,v=48,pan=-.2,dur=4);b=baixo('contra',[(0,5.6,0,.8)],v=52);bo=bordao('rabeca','D3 A3',30,.1)
    P.sec(VI,bo,mel('shaku',62,0,.1));P.sec(VA,mel('oohs',46,0,-.3,de='org'),mel('nylon',76,0,.15),n,b);P.sec(VC,mel('oohs',66,0,0),n,b,bo);P.sec(VB,mel('cello',80,-1,0),n,b,pad('oohs',c=55,v=26));P.sec(VA,bordao('rabeca','D3 A3',34,.25,tag='z3'),mel('dulcimer',56,1,.3),mel('shaku',56,0,-.1),n,b,pad('cordas',c=50,v=28),rit=.15);return P
@peca
def cripta():
    P=Peca('cripta',8,104,sala=5.5,molhado=.65);V=MF('B','fri',8,'Bm Bm C Bm')
    A=MF('B','fri',8,'Bm C Bm F#7 Em Bm C F#7','B3.4 D4.3 C#4.1|C4.6 -.2|F#4.4 D4.4|C#4.6 -.2|G4.3 F#4.1 E4.4|D4.3 E4.1 F#4.4|G4.2 E4.2 C4.4|A#3.6 -.2')
    d=baixo('contra',[(0,8,0,1)],v=66);s=toque('sinos','1:0:B3:8 3:0:C4:8',34);t=perc('bumbo',[(0,36,1),(5,36,.4)],58);r=toque('vibra','2:3:F#5:3 2:6:G5:3 4:5:A#5:3',26,pan=.5)
    P.sec(V,bordao('acordeao','B2 F#3',34,.2,tag='z3'),d,pad('solar',c=47,v=30),s,r);P.sec(A,mel('coro',72,0),d,t,toque('harpa','2:4:G5:4 4:4:F#5:4 6:4:D5:4 8:4:A#4:4',36,pan=.4));P.sec(V,d,pad('misterio',c=50,v=28),s,r,t);P.sec(A,bordao('rabeca','B2 F#3',34,.25,tag='z3'),mel('coro',60,0,-.3,de='org'),mel('fagote',70,0,-.1),mel('oohs',44,1,.2),d,t,pad('trem',c=50,v=22),rit=.1)
    return P
@peca
def lua():
    P=Peca('lua',8,272,sala=2.6,molhado=.3)
    A=MF('E','eol',8,'Em Em C D Em G Am B7','E5.3 B4.1 E5.2 F#5.2|G5.5 F#5.1 E5.2|E5.3 C5.1 G5.4|F#5.4 D5.4|E5.3 G5.1 B5.4|D6.3 C6.1 B5.4|C6.2 B5.2 A5.2 E5.2|F#5.4 D#5.4')
    B=MF('E','dor',8,'C D Bm Em C G/B F#m7b5 B7','G5.4 E5.4|A5.3 G5.1 F#5.4|D5.2 F#5.2 B5.4|G5.6 -.2|C6.3 B5.1 G5.4|B5.4 D5.4|C5.2 E5.2 A5.4|B5.4 A5.2 F#5.2')
    o=arp('cordasr',[9,2,9,1,9,2,3,2],c=52,v=66,pan=-.25,dur=.7,tag='o');t=perc('taiko',[(0,41,1),(1,45,.4),(3,43,.7),(4,41,.8),(6,43,.75),(7,45,.5)],88);b=baixo('contra',[(0,1.6,0,1),(3,.8,0,.7),(4,1.6,0,.9),(6,1.6,5,.8)],v=88);tr=pad('trombone',c=50,v=48)
    P.sec(A,bordao('acordeao','E3 B3',34,.2,tag='z3'),o,t,b);P.sec(A,mel('trompa',98,-1,.1),o,t,b);P.sec(B,mel('coro',94,0),mel('cordasr',72,0,-.15),o,t,b,tr);P.sec(A,mel('coro',62,0,-.3,de='org'),mel('cordasr',100,0,-.1),mel('trompa',84,-1,.2),o,t,b,tr,pad('coro',c=57,v=56),toque('orq','1:0:C#3:8 5:0:C#3:8',74));P.sec(B,bordao('rabeca','E3 B3',34,.25,tag='z3'),mel('trompa',92,-1,.1),mel('coro',80,0),o,t,b,tr,perc('timpano',[(0,40,1),(6,35,.7)],74))
    return P
@peca
def caca():
    P=Peca('caca',8,296,sala=1.8,molhado=.24)
    A=MF('D','fri',8,'Dm Dm Eb Dm Gm Dm Eb A','D4.1 D4.1 Eb4.1 D4.1 A4.2 Ab4.2|G4.2 F4.1 Eb4.1 D4.4|Eb4.1 Eb4.1 G4.1 Bb4.1 Eb5.2 D5.2|C#5.2 A4.2 F4.4|G4.1 Bb4.1 D5.1 Bb4.1 G5.2 F5.2|E5.2 F5.1 D5.1 A4.4|Bb4.1 G4.1 Eb4.1 G4.1 Bb4.2 Eb5.2|E5.2 C#5.2 A4.4')
    o=arp('contra',[9]*8,c=50,v=70,dur=.6,tag='o');z=arp('pizz',[0,2,-1,1,2,-1,2,1],c=60,v=60,pan=.3,dur=.5);t=perc('taiko',[(0,41,1),(2,45,.6),(3,45,.5),(4,43,.9),(6,45,.7),(7,45,.6)],84);k=perc('orq',[(1,37,.6),(3,37,.7),(5,37,.6),(7,37,.7)],50,pan=-.3)
    P.sec(A,bordao('acordeao','D3 A3',34,.2,tag='z3'),o,t,mel('fagote',84,-1,.1));P.sec(A,o,t,k,z,mel('cordasr',90,0,-.1));P.sec(A,mel('trombone',60,0,-.3,de='org'),o,t,k,z,mel('trompa',94,0,.1),mel('cordasr',70,1,-.2),pad('trem',c=57,v=44));P.sec(A,bordao('rabeca','D3 A3',34,.25,tag='z3'),o,t,k,z,pad('trombone',c=48,v=48))
    return P
@peca
def dimensao():
    P=Peca('dimensao',6,132,sala=5.5,molhado=.6)
    c=arp('caixinha',[0,2,4,3,2,1],c=74,v=40,pan=.35,dur=3);q=pad('misterio',c=55,v=36);b=baixo('contra',[(0,6,0,.9)],v=62)
    P.sec(VA,bordao('acordeao','D3 A3',34,.2,tag='z3'),mel('caixinha',62,1,.1),q);P.sec(VC,mel('oohs',84,0),c,q,b);P.sec(VB,mel('cello',88,-1),mel('vibra',44,0,.3),c,b,pad('coro',c=50,v=38));P.sec(VC,bordao('rabeca','D3 A3',34,.25,tag='z3'),mel('coro',58,0,-.3,de='org'),mel('coro',84,0),mel('shaku',52,1,.25),c,q,b,perc('bumbo',[(0,36,1)],58),rit=.15);return P
@peca
def desperta():
    P=Peca('desperta',6,212,sala=2.8,molhado=.34);n=arp('nylon',[9,2,3,1,3,2],c=57,v=56,pan=-.3,dur=2.2);d=arp('dulcimer',[9,-1,2,3,-1,4],c=62,v=44,pan=.35,dur=2);b=baixo('contra',[(0,2.6,0,1),(3,2.4,5,.7)],v=72);ba=arp('bandolim',[-1,3,2,-1,3,4],c=64,v=42,pan=.45,dur=.9,tag='u')
    P.sec(WA,mel('nylon',92,0),d,b);P.sec(WB,mel('oohs',48,0,-.3,de='org'),mel('rabeca',88,0,-.1),mel('apito',56,0,.2),n,d,ba,b,AD(1.1),pad('cordas',c=57,v=44),pad('coro',c=57,v=44,tag='p2',so=(8,17)),toque('sinos','1:0:D4:6 9:0:D4:6 16:0:D4:9',44),rit=.2);return P
# ---- as cenas curtas (js/render.js, Cut): cada tipo de cena tem a sua peca, e nenhuma e a do menu
@peca
def cena_medo():
    "a chegada a casa de um monstro: a cantiga de Vesper em pedacos, e um coracao por baixo"
    P=Peca('cena-medo',6,112,sala=5,molhado=.6,semente=31)
    A=MF('D','fri',6,'D5 D5 Eb D5 Cm D5 Eb A','A3.4 Bb3.2|A3.6|G3.3 Bb3.3|A3.5 -.1|C4.4 Eb4.2|D4.3 A3.3|G3.2 F3.1 Eb3.3|E3.5 -.1')
    bo=bordao('contra','D2',50,0,tag='z');h=perc('coracao',[(0,36,1),(1.1,36,.6)],64,cada=2);q=toque('trem','3:0:Eb5:5 7:0:Eb5:5 7:0:D5:5',40,pan=.3);g=toque('vibra','2:3:A5:3 4:2:Bb5:3 6:4:Ab5:2 8:2:C#5:4',30,pan=.45);z=toque('pizz','1:4:D3:1 1:5:Eb3:1 5:4:D3:1 5:5:Ab3:1',52,pan=-.3)
    P.sec(A,bo,h,mel('cello',76,0,-.1),g);P.sec(A,bo,h,mel('oohs',58,1,.2),mel('fagote',62,0,-.2),q,z,pad('misterio',c=50,v=28));return P
@peca
def cena_queda():
    "o Rei e Ulric: uma valsa de corte, polida, com uma nota que nao devia estar ali"
    P=Peca('cena-queda',6,126,sala=3.4,molhado=.44,semente=32)
    A=MF('G','fri',6,'Gm Ab Gm Cm Gm Ab Cm D','D5.3 Eb5.2 D5.1|C5.3 Ab4.3|Bb4.2 C5.1 D5.3|Eb5.5 -.1|G5.3 F5.2 D5.1|Eb5.2 C5.1 Ab4.3|C5.2 Bb4.1 Ab4.2 C5.1|D5.5 -.1')
    B=MF('G','eol',6,'Eb Cm Gm D Eb Cm Ab D','G5.4 F5.2|Eb5.3 C5.3|D5.4 Bb4.2|A4.5 -.1|Bb4.2 Eb5.1 G5.3|F5.2 Eb5.1 C5.3|Eb5.3 C5.3|F#5.5 -.1')
    b=baixo('contra',[(0,1.6,0,1),(3,1.6,5,.7)],v=62);v=comp('pizz',[(1,.5,.7),(2,.5,.6),(4,.5,.7),(5,.5,.6)],c=57,v=46,pan=-.25)
    P.sec(A,mel('caixinha',66,0,.15),b);P.sec(A,mel('oboe',72,0,-.1),mel('caixinha',44,0,.3),b,v);P.sec(B,mel('cello',82,-1,.05),b,v,pad('cordas',c=55,v=34),perc('timpano',[(0,43,1),(5,43,.4)],50,cada=4,em=3));P.sec(A,mel('coro',58,-1,-.2),mel('caixinha',52,1,.3),b,pad('trem',c=62,v=24),rit=.12);return P
@peca
def cena_sonho():
    "o sono de Vesper: a cantiga dela inteira, sem chao"
    P=Peca('cena-sonho',6,104,sala=6,molhado=.7,semente=33);h=arp('harpa',[9,1,2,3,2,1],c=57,v=40,pan=-.3,dur=4);c=arp('celesta',[-1,-1,3,-1,4,-1],c=74,v=32,pan=.4,dur=3,tag='u')
    P.sec(VA,mel('oohs',74,0,0),h,c,pad('voz',c=55,v=26),so_b());return P
@peca
def cena_lar():
    "gente: taverna, obra, viajante. Violao, flauta e quase nada mais"
    P=Peca('cena-lar',6,148,sala=2,molhado=.3,semente=34);n=arp('nylon',[9,2,3,1,3,2],c=54,v=54,pan=-.2,dur=2.4)
    A=MF('G','mix',6,'G D Em C G Am D G','D4.2 G4.1 B4.3|A4.2 G4.1 F#4.3|G4.2 B4.1 E5.3|D5.2 C5.1 G4.3|B4.2 A4.1 G4.2 D4.1|E4.2 G4.1 C5.3|B4.2 A4.1 F#4.2 A4.1|G4.5 -.1')
    B=MF('G','mix',6,'C G Am Em C G Am D','E5.3 G5.2 E5.1|D5.4 B4.2|C5.3 E5.2 C5.1|B4.4 G4.2|E5.2 D5.1 C5.2 E5.1|D5.2 B4.1 G4.3|A4.2 B4.1 C5.3|D5.5 -.1')
    P.sec(A,mel('nylon',84,0,.1),n);P.sec(A,mel('flauta',70,1,.15),n,pad('cordas',c=55,v=22));P.sec(B,mel('rabeca',58,0,-.15),n,so_b(58),pad('cordas',c=55,v=26));P.sec(A,mel('oboe',62,0,.1),mel('nylon',56,0,-.2),n,so_b(58),rit=.12);return P
@peca
def cena_fim():
    "os finais: a parte B da cantiga, devagar, com a orquestra segurando a mao de quem ouve"
    P=Peca('cena-fim',6,138,sala=3.8,molhado=.46,semente=35);n=arp('nylon',[9,2,3,1,3,2],c=52,v=46,pan=-.25,dur=2.6);h=arp('harpa',[9,-1,2,3,4,3],c=57,v=40,pan=.35,dur=3,tag='u')
    P.sec(VB,mel('cello',88,-1,0),n,so_b(64));P.sec(WA,mel('oohs',62,0,-.2),mel('oboe',66,0,.15),n,h,so_b(70),pad('cordas',c=55,v=40),pad('coro',c=52,v=28,tag='p2',so=(8,16)),rit=.15);return P
if __name__=='__main__':
    out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas');os.makedirs(out,exist_ok=True)
    for k in sys.argv[1:] or D:
        grava(D[k](),os.path.join(out,k),laco=k!='desperta',lufs={'caca':-16,'lua':-16,'cripta':-20,'noite':-20,'fogueira':-18,'acampamento':-21,'cena-medo':-19,'cena-sonho':-19}.get(k,-18 if k.startswith('bioma') else -17))
