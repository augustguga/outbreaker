"""A trilha do OUTBREAKER. Tudo original. Um unico tema (La-Re-Fa-Mi, a cantiga de Vesper) aparece disfarcado em varias pecas:
inteiro na abertura, em re maior na fogueira, aos pedacos na noite e virado para maior no despertar."""
import sys,os
from estudio import *
D={}
def peca(fn):D[fn.__name__.replace('_','-')]=fn;return fn
# ---- a cantiga (6/8, re menor)
CA=Frase(6,'Dm Bb F C Gm Dm/F Em7b5 A7','A4.2 D5.1 F5.2 E5.1|D5.4 C5.1 Bb4.1|A4.2 C5.1 F5.2 G5.1|E5.5 C5.1|D5.2 G5.1 Bb5.2 A5.1|F5.3 E5.2 D5.1|E5.2 F5.1 G5.2 E5.1|C#5.3 A4.3',
 'F4.3 A4.3|F4.3 D4.3|C4.3 A4.3|G4.3 E4.3|Bb4.3 D5.3|A4.3 F4.3|G4.3 Bb4.3|A4.3 G4.3')
CB=Frase(6,'Dm Bb F C Gm A7 Dm Dsus2','A4.2 D5.1 F5.2 E5.1|D5.3 F5.2 Bb5.1|A5.3 G5.2 F5.1|G5.4 E5.2|F5.2 G5.1 D5.2 Bb4.1|E5.2 F5.1 E5.2 C#5.1|D5.6|D5.3 -.3',
 'F4.3 A4.3|Bb4.3 D5.3|C5.6|E5.3 C5.3|Bb4.3 G4.3|A4.3 G4.3|F4.3 A4.3|A4.3 E4.3')
CC=Frase(6,'BbM7 C F Dm Bb F/A Gm A7','D5.3 F5.3|E5.2 F5.1 G5.3|A5.4 G5.1 F5.1|A5.3 D6.3|D6.2 C6.1 Bb5.2 A5.1|A5.3 F5.3|G5.2 A5.1 Bb5.2 G5.1|A5.6',
 'Bb4.3 A4.3|G4.3 C5.3|C5.3 A4.3|F5.3 A5.3|F5.3 D5.3|C5.3 A4.3|Bb4.3 D5.3|C#5.3 E5.3')
@peca
def intro():
    P=Peca('intro',6,168,sala=3.4,molhado=.42);V=Frase(6,'Dm Dm Bb A7')
    P.sec(V,arp('caixinha',[0,2,4,3,2,1],c=74,v=58,pan=.2),pad('coro',c=50,v=30,so=(2,4)),toque('contra','1:0:D2:12 3:0:Bb1:6 4:0:A1:6',52))
    P.sec(CA,mel('nylon',96,0,-.1,mol=.8),arp('harpa',[9,2,1,3,2,1],c=55,v=44,pan=.3,dur=3),pad('cordas',c=53,v=34,so=(4,8)),baixo('contra',[(0,6,0,.75)],so=(2,8)))
    P.sec(CB,mel('cello',100,-12//12,0),mel('oohs',42,0,.3,de='mel2'),arp('nylon',[9,2,3,1,3,2],c=57,v=58,pan=-.3,dur=3),pad('cordas',c=55,v=42),baixo('contra',[(0,6,0,.85)]),perc('bumbo',[(0,40,1)],56,cada=2),rit=.1)
    P.sec(CC,mel('flauta',84,0,.15),mel('trompa',74,-1,-.25,de='mel2'),mel('cello',74,-1,-.1,de='mel2'),arp('nylon',[9,2,3,4,3,2],c=57,v=62,pan=-.35,dur=2.5),arp('harpa',[0,1,2,3,4,5],c=62,v=50,pan=.4,dur=3),pad('cordas',c=58,v=56),baixo('contra',[(0,3,0,1),(3,3,5,.8)]),perc('bumbo',[(0,40,1),(4.5,43,.45)],74),perc('taiko',[(3,45,.6),(5,45,.4)],58,so=(4,8)),toque('orq','8:3:C#3:3',50))
    P.sec(CA,mel('cordasr',96,0,-.15),mel('trompa',86,-1,.2),mel('coro',62,0,0,de='mel2'),arp('nylon',[9,2,3,4,3,2],c=57,v=66,pan=-.4,dur=2.5),pad('coro',c=57,v=58),pad('cordas',c=52,v=58,tag='p2'),baixo('contra',[(0,3,0,1),(3,2,8,.8),(5,1,5,.7)]),perc('taiko',[(0,41,1),(2,45,.45),(3,41,.8),(5,45,.55)],78),perc('timpano',[(0,38,1)],70,cada=2),toque('orq','1:0:C#3:6',72))
    P.sec(CB,mel('cello',98,-1,0),mel('ocarina',62,0,.3),arp('harpa',[9,2,3,4,3,2],c=57,v=54,pan=.3,dur=3),arp('nylon',[-1,2,-1,1,-1,2],c=57,v=46,pan=-.3,dur=3),pad('cordas',c=55,v=44),baixo('contra',[(0,6,0,.85)]),rit=.18)
    return P
@peca
def fogueira():
    P=Peca('fogueira',8,148,sala=1.8,molhado=.22,swing=.16)
    A=Frase(8,'GM7 F#m7 Em7 A7 DM7 Bm7 Em7+A7 D6','F#4.1 A4.1 D5.3 C#5.1 B4.2|A4.3 C#5.1 E5.4|D5.2 B4.1 G4.1 B4.2 D5.2|C#5.5 -.1 A4.1 B4.1|A4.2 D5.1 F#5.2 E5.1 D5.2|D5.3 C#5.1 B4.4|G4.1 B4.1 D5.2 C#5.2 E5.2|D5.6 -.2')
    B=Frase(8,'Em9 A7 F#m7 Bm7 GM7 Gm6 D/F# Em7+A7','-.2 G5.2 F#5.2 E5.2|E5.1 F#5.1 E5.2 C#5.4|-.2 E5.2 C#5.1 A4.1 C#5.2|D5.6 -.2|B4.1 D5.1 F#5.3 E5.1 D5.2|E5.3 D5.1 Bb4.4|A4.3 D5.1 F#5.4|E5.3 D5.1 C#5.2 -.2')
    bat=perc('vassoura',[(0,36,.9),(2,38,.6),(3,42,.35),(4.6,36,.6),(6,38,.65),(1,42,.4),(5,42,.35),(7,42,.4)],64,mol=.5);bx=baixo('baixo',[(0,3,0,1),(3.2,.8,0,.5),(4,2.5,5,.8),(7,1,-1,.45)],v=78);cor=arp('nylon',[9,2,3,1,4,3,2,1],c=57,v=54,pan=-.3,dur=3)
    P.sec(A,mel('nylon',80,0,.15,mol=.9),cor,bx);P.sec(A,mel('rhodes',72,0,.1),cor,pad('quente',c=57,v=32),bx,bat);P.sec(B,mel('flauta',58,0,.2),cor,pad('rhodes',c=57,v=40,pan=.1),bx,bat);P.sec(A,mel('nylon',82,0,.15),mel('vibra',34,1,.4),cor,pad('oohs',c=60,v=28),bx,bat,rit=.08)
    return P
@peca
def cidade():
    P=Peca('cidade',6,318,sala=1.3,molhado=.2)
    A=Frase(6,'Dm Dm C Dm F C Dm+Am Dm','D5.2 E5.1 F5.2 G5.1|A5.2 F5.1 D5.3|E5.2 C5.1 G4.2 C5.1|D5.2 F5.1 A5.3|C6.2 A5.1 F5.2 A5.1|G5.2 E5.1 C5.2 E5.1|F5.1 E5.1 D5.1 E5.1 C5.1 A4.1|D5.3 D5.2 -.1')
    B=Frase(6,'F C G Dm Bb F Gm A7','A5.2 A5.1 C6.2 A5.1|G5.2 E5.1 C5.3|B4.2 D5.1 G5.2 B5.1|A5.3 F5.2 D5.1|Bb5.2 A5.1 G5.2 F5.1|A5.2 F5.1 C5.3|Bb4.1 C5.1 D5.1 G5.2 F5.1|E5.3 C#5.2 A4.1')
    C=Frase(6,'Dm Gm C F Bb Gm A7 Dm','D6.3 A5.3|Bb5.2 A5.1 G5.3|E5.2 G5.1 C6.3|A5.4 F5.2|D5.2 F5.1 Bb5.2 D6.1|C6.1 Bb5.1 A5.1 G5.3|A5.2 G5.1 E5.2 C#5.1|D5.5 -.1')
    ac=arp('aco',[9,-1,2,3,-1,2],c=57,v=60,pan=-.35,dur=1.6);un=arp('uke',[-1,-1,3,-1,-1,4],c=64,v=48,pan=.4,dur=.8,tag='u');bx=baixo('contra',[(0,2,0,1),(3,2,5,.85)],v=70);tb=perc('bumbo',[(0,43,1),(3,45,.6),(5,47,.4)],62);pn=perc('bateria',[(0,54,.5),(2,54,.35),(3,54,.55),(5,54,.35)],40,pan=.3,tag='pn');pa=perc('bateria',[(3,39,.7)],50,pan=-.2,tag='pa')
    P.sec(A,mel('bandolim',84,0,.2),ac,bx);P.sec(A,mel('acordeao',80,0,.15),ac,un,bx,tb);P.sec(B,mel('apito',72,0,-.1),mel('acordeao',56,-1,.2),ac,un,bx,tb,pn);P.sec(A,mel('bandolim',80,0,.25),mel('apito',58,0,-.2),ac,un,bx,tb,pn,pa)
    P.sec(C,mel('acordeao',88,-1,.1),mel('flauta',62,0,-.2),ac,un,pad('cordas',c=57,v=34),bx,tb,pn);P.sec(B,mel('rabeca',66,-1,-.15),mel('acordeao',60,0,.2),ac,un,bx,tb,pn,pa);P.sec(C,mel('apito',70,0,-.1),mel('bandolim',78,0,.25),ac,un,pad('acordeao',c=57,v=38,pan=.1),bx,tb,pn,pa);P.sec(A,mel('nylon',90,0,.1),ac,bx)
    return P
@peca
def vila():
    P=Peca('vila',6,186,sala=1.9,molhado=.26)
    A=Frase(6,'G Em C D G/B C Am7 D','B4.2 D5.1 G5.3|F#5.2 G5.1 E5.3|E5.2 D5.1 C5.2 E5.1|D5.4 B4.1 A4.1|B4.2 D5.1 G5.2 A5.1|G5.3 E5.3|C5.2 E5.1 A5.2 G5.1|F#5.4 D5.2')
    B=Frase(6,'Em Bm C G Am Em C+D G','G5.2 A5.1 B5.3|F#5.2 D5.1 B4.3|E5.2 F#5.1 G5.2 C6.1|B5.4 G5.2|A5.2 G5.1 E5.2 C5.1|B4.2 E5.1 G5.3|E5.2 D5.1 A4.2 C5.1|B4.2 A4.1 G4.3')
    g=arp('nylon',[9,2,3,1,3,2],c=57,v=58,pan=-.25,dur=3);b=baixo('contra',[(0,4,0,.9),(5,1,5,.4)],v=60)
    P.sec(A,mel('ocarina',72,0,.15),g);P.sec(B,mel('flauta',72,0,.15),g,b,pad('cordas',c=57,v=30));P.sec(A,mel('nylon',88,0,.1),arp('harpa',[9,2,3,4,3,2],c=60,v=48,pan=.35,dur=3),g,b);P.sec(B,mel('clarinete',66,-1,-.1),mel('ocarina',50,0,.25),g,b,pad('cordas',c=57,v=36),rit=.1)
    return P
@peca
def bioma_0():
    P=Peca('bioma-0',6,150,sala=2.8,molhado=.34)
    A=Frase(6,'Am G F Em F C/E Dm7 E7','E5.3 A4.2 B4.1|C5.2 B4.1 G4.3|A4.2 C5.1 F5.3|E5.4 B4.2|C5.2 F5.1 A5.2 G5.1|G5.3 E5.3|F5.2 E5.1 D5.2 C5.1|B4.6')
    B=Frase(6,'C G/B Am Em F G Am Am','G5.3 E5.2 C5.1|D5.3 G4.3|C5.2 D5.1 E5.2 A5.1|B5.4 G5.2|A5.2 G5.1 F5.2 E5.1|D5.2 E5.1 B4.3|A4.6|-.6')
    h=arp('harpa',[9,2,3,4,3,2],c=57,v=50,pan=.3,dur=3.5);p=pad('cordas',c=55,v=36);b=baixo('contra',[(0,6,0,.8)],v=62)
    P.sec(A,mel('ocarina',68),h);P.sec(B,mel('oboe',72,0,.1),h,p,b);P.sec(A,mel('cello',84,-1),mel('pan',44,0,.3),h,p,b,perc('bumbo',[(0,40,1)],44,cada=2));P.sec(B,mel('flauta',70,0,.15),h,arp('nylon',[-1,2,1,-1,2,1],c=57,v=44,pan=-.35,dur=2),p,b,rit=.12)
    return P
@peca
def bioma_1():
    P=Peca('bioma-1',6,132,sala=3,molhado=.36)
    A=Frase(6,'Em Em C B7 Em Am6 F#m7b5 B7','E4.1 G4.1 B4.1 A#4.3|B4.2 G4.1 E4.3|E4.1 G4.1 C5.1 B4.3|A4.2 F#4.1 D#4.3|G4.1 B4.1 E5.1 D#5.3|E5.2 C5.1 A4.3|A4.1 C5.1 E5.1 D5.2 C5.1|B4.6')
    B=Frase(6,'C G Am Em F Dm6 B7 Em','E5.3 G5.3|F#5.2 D5.1 B4.3|C5.2 E5.1 A5.3|G5.4 E5.2|F5.2 E5.1 C5.2 A4.1|B4.2 D5.1 F5.3|D#5.2 C5.1 B4.3|E5.6')
    m=arp('marimba',[9,-1,2,-1,3,2],c=52,v=56,pan=-.3,dur=1);z=baixo('pizz',[(0,1,0,1),(3,1,5,.8),(5,1,0,.5)],o=2,v=66,mol=1);c=pad('trem',c=52,v=26)
    P.sec(A,mel('clarinete',74,-1,.1),m);P.sec(A,mel('fagote',82,-1,.1),mel('celesta',42,1,.35),m,z);P.sec(B,mel('oboe',66,0,.1),m,z,c);P.sec(A,mel('clarinete',70,0,-.1),mel('fagote',56,-1,.2),m,z,c,perc('orq',[(2,37,.6),(5,37,.4)],36,pan=.3),rit=.1)
    return P
@peca
def bioma_2():
    P=Peca('bioma-2',8,118,sala=3.2,molhado=.4)
    A=Frase(8,'Cm Ab Fm G7 Cm Db Ab/C G7','C4.3 Eb4.1 G4.4|Ab4.3 G4.1 Eb4.4|F4.2 Ab4.2 C5.3 B4.1|G4.6 -.2|G4.3 C5.1 Eb5.4|F5.3 Eb5.1 Db5.4|C5.2 Ab4.2 Eb4.2 F4.2|G4.6 -.2')
    B=Frase(8,'Ab Eb Fm Cm Db Ab G7 Cm','C5.4 Eb5.4|D5.2 Bb4.2 G4.4|Ab4.2 C5.2 F5.4|Eb5.5 D5.1 C5.2|Db5.3 F5.1 Ab5.4|G5.2 Eb5.2 C5.4|B4.3 D5.1 F5.2 D5.2|C5.6 -.2')
    b=baixo('contra',[(0,3,0,1),(4,3,5,.7)],v=74);k=arp('kalimba',[-1,3,-1,2,-1,-1,4,-1],c=62,v=44,pan=.35,dur=2);g=arp('nylon',[9,-1,2,-1,1,-1,3,-1],c=52,v=44,pan=-.3,dur=3)
    P.sec(A,mel('fagote',84,0,.05),b,k);P.sec(B,mel('shaku',70,0,.1),b,k,g,pad('quente',c=52,v=32));P.sec(A,mel('cello',86,0),b,k,g,pad('oohs',c=55,v=26));P.sec(B,mel('clarinete',74,0,.1),mel('fagote',52,-1,-.2),b,k,g,pad('quente',c=52,v=34),rit=.1)
    return P
@peca
def bioma_3():
    P=Peca('bioma-3',8,184,sala=2.4,molhado=.3)
    A=Frase(8,'D D Eb D Gm Cm Eb+Cm D','A4.2 Bb4.1 A4.1 F#4.2 G4.2|A4.6 -.2|Bb4.2 C5.1 Bb4.1 G4.2 Eb4.2|F#4.6 -.2|G4.2 Bb4.1 D5.1 C5.2 Bb4.2|Eb5.3 D5.1 C5.4|Bb4.1 C5.1 Bb4.1 A4.1 G4.2 Eb4.2|D4.6 -.2')
    B=Frase(8,'Gm F Eb D Gm Bb Cm D','D5.3 Eb5.1 D5.2 Bb4.2|C5.3 D5.1 C5.2 A4.2|Bb4.2 G4.2 Eb5.4|D5.4 C5.1 Bb4.1 A4.2|G4.1 A4.1 Bb4.1 C5.1 D5.4|F5.3 Eb5.1 D5.4|Eb5.2 D5.1 C5.1 Bb4.2 G4.2|A4.6 -.2')
    t=perc('taiko',[(0,41,1),(3,45,.5),(4,41,.7),(6,45,.6),(7,45,.35)],62);x=arp('xilo',[0,-1,2,1,-1,2,-1,1],c=64,v=34,pan=.4,dur=.6);d=pad('cordas',c=50,v=38,n=2);b=baixo('contra',[(0,7,0,1)],v=66);s=arp('koto',[9,2,-1,3,2,-1,3,-1],c=55,v=50,pan=-.35,dur=2)
    P.sec(A,mel('shaku',78),s,b);P.sec(A,mel('oboe',80,0,.1),s,b,t,d);P.sec(B,mel('cello',88,0),mel('oohs',36,0,.2),s,b,t,d,x);P.sec(A,mel('oboe',74,0,.1),mel('sitar',56,-1,-.25),s,b,t,x,d);P.sec(B,mel('trompa',78,-1,0),mel('shaku',54,0,.2),s,b,t,d,rit=.1)
    return P
@peca
def bioma_4():
    P=Peca('bioma-4',6,120,sala=4,molhado=.5)
    A=Frase(6,'Em C G D Em C Am B7','B4.3 E5.3|G5.4 F#5.1 E5.1|D5.3 B4.3|A4.6|B4.2 E5.1 G5.2 B5.1|C6.3 B5.3|A5.2 G5.1 E5.2 C5.1|D#5.6')
    B=Frase(6,'C D Bm Em C G/B Am+B7 Em','E5.3 G5.3|F#5.2 G5.1 A5.3|B5.3 F#5.3|G5.6|E5.2 G5.1 C6.3|B5.3 D5.3|C5.2 E5.1 D#5.2 F#5.1|E5.6')
    c=arp('celesta',[0,2,3,4,3,2],c=72,v=36,pan=.35,dur=2.5);k=pad('coro',c=56,v=38);p=arp('piano',[9,2,3,-1,3,2],c=57,v=46,pan=-.2,dur=4);b=baixo('contra',[(0,6,0,.8)],v=58)
    P.sec(A,mel('piano',74,0,.1),p);P.sec(B,mel('oohs',74,0,0),p,c,k,b);P.sec(A,mel('cello',84,-1),c,p,k,b);P.sec(B,mel('flauta',70,0,.1),mel('trompa',46,-1,-.2),c,p,k,pad('cordas',c=53,v=34,tag='p2'),b,rit=.12)
    return P
@peca
def bioma_5():
    P=Peca('bioma-5',8,150,sala=3,molhado=.36,grave=1)
    A=Frase(8,'Cm Cm Db Cm Fm Cm Ab G','C4.2 Db4.2 C4.2 G3.2|Eb4.6 D4.2|F4.2 Eb4.1 Db4.1 Ab4.4|G4.6 -.2|Ab4.2 C5.2 F5.3 Eb5.1|D5.2 Eb5.2 C5.4|Ab4.2 Bb4.1 C5.1 Eb5.4|D5.3 C5.1 B4.4')
    B=Frase(8,'Ab Eb Fm Cm Db Ab/C Dm7b5 G7','Eb5.4 C5.4|G5.5 F5.1 Eb5.2|F5.2 Ab5.2 C6.4|G5.6 -.2|F5.2 Db5.2 Ab5.4|Eb5.4 C5.4|F5.2 D5.2 Ab4.4|B4.4 D5.4')
    h=perc('coracao',[(0,60,1)],60,mol=.3);o=arp('cello',[9,9,2,9,1,9,2,9],c=48,v=50,pan=-.25,dur=.8,tag='o');b=baixo('contra',[(0,8,0,1)],v=74);t=perc('bumbo',[(0,38,1),(.8,38,.6)],66)
    P.sec(A,mel('fagote',78,0),b,t);P.sec(A,mel('cello',90,0),b,t,o,pad('trem',c=55,v=30));P.sec(B,mel('coro',84,0,0),mel('trompa',62,-1,.2),b,t,o,pad('cordas',c=52,v=44));P.sec(A,mel('trompa',84,0,.1),mel('oohs',44,0,-.2),b,t,o,pad('cordas',c=52,v=38),perc('taiko',[(0,41,1),(4,43,.6),(6,45,.5)],62),rit=.1)
    return P
@peca
def bioma_6():
    P=Peca('bioma-6',6,156,sala=3.6,molhado=.46)
    A=Frase(6,'DM7 A/C# Bm7 GM7 DM7 F#m Em7 A7','F#5.2 A5.1 E5.3|C#5.2 E5.1 A4.3|D5.2 F#5.1 B5.3|A5.4 F#5.2|F#5.2 A5.1 D6.3|C#6.2 A5.1 F#5.3|G5.2 F#5.1 E5.2 B4.1|C#5.6')
    B=Frase(6,'GM7 A F#m7 Bm Em7 F#m GM7 A7','B5.3 D6.3|C#6.2 B5.1 A5.3|A5.2 E5.1 C#5.3|D5.4 F#5.2|G5.2 B5.1 E6.3|C#6.3 A5.3|B5.2 A5.1 F#5.2 D5.1|E5.6')
    k=arp('kalimba',[0,2,3,4,3,2],c=62,v=52,pan=-.3,dur=2.5);q=pad('fantasia',c=57,v=32);b=baixo('baixo',[(0,5,0,.8)],v=54);c=arp('vibra',[-1,3,-1,-1,4,-1],c=69,v=36,pan=.4,dur=3)
    P.sec(A,mel('kalimba',80,0,.1),arp('nylon',[9,2,3,1,3,2],c=54,v=46,pan=-.3,dur=3));P.sec(B,mel('ocarina',62,-1,.1),k,q,b);P.sec(A,mel('vibra',74,0,.15),mel('oohs',38,-1,-.2),k,q,b);P.sec(B,mel('flauta',68,-1,.1),mel('celesta',38,0,.35),k,c,q,b,pad('cordas',c=57,v=30),rit=.1)
    return P
@peca
def bioma_7():
    P=Peca('bioma-7',6,144,sala=3.8,molhado=.44)
    A=Frase(6,'F#m D E F#m Bm F#m/A G#m7b5 C#7','C#5.3 F#5.3|A5.2 G#5.1 F#5.3|E5.2 G#5.1 B5.3|A5.6|B5.2 A5.1 D6.3|C#6.2 A5.1 F#5.3|G#5.2 A5.1 B5.2 D5.1|C#5.3 E#5.3'.replace('E#5','F5'))
    B=Frase(6,'D A Bm F#m G D E C#7','F#5.2 A5.1 D6.3|C#6.3 E5.3|D5.2 F#5.1 B5.3|A5.4 C#5.2|B4.2 D5.1 G5.3|F#5.3 A5.3|G#5.2 F#5.1 E5.2 B4.1|C#5.6')
    d=arp('dulcimer',[9,2,3,4,3,2],c=57,v=48,pan=-.3,dur=3);g=arp('glock',[-1,-1,4,-1,3,-1],c=76,v=32,pan=.45,dur=3);q=pad('misterio',c=57,v=34);b=baixo('contra',[(0,6,0,.8)],v=58)
    P.sec(A,mel('harpa',86,0,.1),d);P.sec(B,mel('oboe',66,-1,.05),d,g,q,b);P.sec(A,mel('cello',80,-1),d,g,q,b,pad('oohs',c=57,v=28,tag='p2'));P.sec(B,mel('pan',66,0,.1),mel('vibra',44,0,-.2),d,g,q,b,rit=.1)
    return P
@peca
def bioma_9():
    P=Peca('bioma-9',8,140,sala=4.6,molhado=.55)
    A=Frase(8,'D A/C# Bm F#m G D/F# Em7 A','F#4.2 A4.2 D5.4|E5.3 D5.1 C#5.4|B4.2 D5.2 F#5.4|E5.2 C#5.2 A4.4|B4.2 D5.2 G5.4|F#5.3 E5.1 D5.4|E5.2 G5.2 B4.2 D5.2|C#5.8')
    B=Frase(8,'Bm G D A Em Bm G+A D','D5.4 F#5.4|B5.5 A5.1 G5.2|A5.4 F#5.4|E5.8|G5.3 F#5.1 E5.4|F#5.2 D5.2 B4.4|B4.2 D5.2 E5.2 C#5.2|D5.8')
    o=pad('orgao',c=55,v=34);h=arp('harpa',[9,1,2,3,4,3,2,1],c=57,v=44,pan=.3,dur=4);b=baixo('contra',[(0,8,0,.9)],v=58)
    P.sec(A,mel('oohs',84,0),o);P.sec(B,mel('coro',88,0),o,h,b);P.sec(A,mel('trompa',72,0,.1),mel('coro',48,0),h,pad('cordas',c=55,v=42),b,toque('sinos','1:0:D4:8 5:0:G4:8',40));P.sec(B,mel('flauta',72,0,.1),mel('coro',62,0),h,pad('cordas',c=55,v=44),b,rit=.15)
    return P
@peca
def noite():
    P=Peca('noite',6,108,sala=4.2,molhado=.5);V=Frase(6,'Dm Dm Bb Gm')
    A=Frase(6,'Dm Bb Gm A7 Dm C Bb A7','A4.2 D5.1 F5.3|E5.2 D5.1 Bb4.3|G4.2 Bb4.1 D5.3|C#5.6|A4.2 D5.1 F5.3|G5.2 E5.1 C5.3|D5.2 F5.1 A5.2 G5.1|E5.6')
    p=arp('piano',[9,-1,2,-1,3,-1],c=50,v=40,pan=-.2,dur=5);b=baixo('contra',[(0,6,0,.8)],v=52)
    P.sec(V,p,pad('solar',c=50,v=26));P.sec(A,mel('piano',66,0,.15),p,b);P.sec(CC,mel('cello',80,-1),p,b,pad('oohs',c=55,v=28));P.sec(A,mel('caixinha',46,1,.3),mel('shaku',52,0,-.1),p,b,pad('cordas',c=52,v=30),rit=.15)
    return P
@peca
def cripta():
    P=Peca('cripta',8,104,sala=5.5,molhado=.65);V=Frase(8,'Bm Bm C Bm')
    A=Frase(8,'Bm C Bm F#7 Em Bm C F#7','B3.4 D4.3 C#4.1|C4.6 -.2|F#4.4 D4.4|C#4.6 -.2|G4.3 F#4.1 E4.4|D4.3 E4.1 F#4.4|G4.2 E4.2 C4.4|A#3.6 -.2')
    d=baixo('contra',[(0,8,0,1)],v=66);s=toque('sinos','1:0:B3:8 3:0:C4:8',34);t=perc('bumbo',[(0,36,1),(5,36,.4)],58);r=toque('vibra','2:3:F#5:3 2:6:G5:3 4:5:A#5:3',26,pan=.5)
    P.sec(V,d,pad('solar',c=47,v=30),s,r);P.sec(A,mel('coro',72,0),d,t,toque('harpa','2:4:G5:4 4:4:F#5:4 6:4:D5:4 8:4:A#4:4',36,pan=.4));P.sec(V,d,pad('misterio',c=50,v=28),s,r,t);P.sec(A,mel('fagote',70,0,-.1),mel('oohs',44,1,.2),d,t,pad('trem',c=50,v=22),rit=.1)
    return P
@peca
def lua():
    P=Peca('lua',8,272,sala=2.6,molhado=.3)
    A=Frase(8,'Em Em C D Em G Am B7','E5.3 B4.1 E5.2 F#5.2|G5.5 F#5.1 E5.2|E5.3 C5.1 G5.4|F#5.4 D5.4|E5.3 G5.1 B5.4|D6.3 C6.1 B5.4|C6.2 B5.2 A5.2 E5.2|F#5.4 D#5.4')
    B=Frase(8,'C D Bm Em C G/B F#m7b5 B7','G5.4 E5.4|A5.3 G5.1 F#5.4|D5.2 F#5.2 B5.4|G5.6 -.2|C6.3 B5.1 G5.4|B5.4 D5.4|C5.2 E5.2 A5.4|B5.4 A5.2 F#5.2')
    o=arp('cordasr',[9,2,9,1,9,2,3,2],c=52,v=66,pan=-.25,dur=.7,tag='o');t=perc('taiko',[(0,41,1),(1,45,.4),(3,43,.7),(4,41,.8),(6,43,.75),(7,45,.5)],88);b=baixo('contra',[(0,1.6,0,1),(3,.8,0,.7),(4,1.6,0,.9),(6,1.6,5,.8)],v=88);tr=pad('trombone',c=50,v=48)
    P.sec(A,o,t,b);P.sec(A,mel('trompa',98,-1,.1),o,t,b);P.sec(B,mel('coro',94,0),mel('cordasr',72,0,-.15),o,t,b,tr);P.sec(A,mel('cordasr',100,0,-.1),mel('trompa',84,-1,.2),o,t,b,tr,pad('coro',c=57,v=56),toque('orq','1:0:C#3:8 5:0:C#3:8',74));P.sec(B,mel('trompa',92,-1,.1),mel('coro',80,0),o,t,b,tr,perc('timpano',[(0,40,1),(6,35,.7)],74))
    return P
@peca
def caca():
    P=Peca('caca',8,296,sala=1.8,molhado=.24)
    A=Frase(8,'Dm Dm Eb Dm Gm Dm Eb A','D4.1 D4.1 Eb4.1 D4.1 A4.2 Ab4.2|G4.2 F4.1 Eb4.1 D4.4|Eb4.1 Eb4.1 G4.1 Bb4.1 Eb5.2 D5.2|C#5.2 A4.2 F4.4|G4.1 Bb4.1 D5.1 Bb4.1 G5.2 F5.2|E5.2 F5.1 D5.1 A4.4|Bb4.1 G4.1 Eb4.1 G4.1 Bb4.2 Eb5.2|E5.2 C#5.2 A4.4')
    o=arp('contra',[9]*8,c=50,v=70,dur=.6,tag='o');z=arp('pizz',[0,2,-1,1,2,-1,2,1],c=60,v=60,pan=.3,dur=.5);t=perc('taiko',[(0,41,1),(2,45,.6),(3,45,.5),(4,43,.9),(6,45,.7),(7,45,.6)],84);k=perc('orq',[(1,37,.6),(3,37,.7),(5,37,.6),(7,37,.7)],50,pan=-.3)
    P.sec(A,o,t,mel('fagote',84,-1,.1));P.sec(A,o,t,k,z,mel('cordasr',90,0,-.1));P.sec(A,o,t,k,z,mel('trompa',94,0,.1),mel('cordasr',70,1,-.2),pad('trem',c=57,v=44));P.sec(A,o,t,k,z,pad('trombone',c=48,v=48))
    return P
@peca
def dimensao():
    P=Peca('dimensao',6,120,sala=5.5,molhado=.6)
    B=Frase(6,'Dm Db Bb A Gm Eb Bb A7','A5.3 F5.3|Ab5.3 F5.3|D5.2 F5.1 Bb5.3|A5.6|G5.2 Bb5.1 D6.3|Bb5.2 G5.1 Eb5.3|F5.2 D5.1 Bb4.3|C#5.6')
    c=arp('caixinha',[0,2,4,3,2,1],c=74,v=40,pan=.35,dur=3);q=pad('misterio',c=55,v=36);b=baixo('contra',[(0,6,0,.9)],v=62)
    P.sec(CA,mel('caixinha',62,0,.1),q);P.sec(B,mel('oohs',84,0),c,q,b);P.sec(CB,mel('cello',88,-1),mel('vibra',44,1,.3),c,b,pad('coro',c=55,v=38));P.sec(B,mel('coro',84,0),mel('shaku',52,0,.25),c,q,b,perc('bumbo',[(0,36,1)],58),rit=.15)
    return P
@peca
def desperta():
    P=Peca('desperta',6,168,sala=3.4,molhado=.42)
    A=Frase(6,'D G D/F# A Bm G Em7 A7','A4.2 D5.1 F#5.2 E5.1|D5.4 C#5.1 B4.1|A4.2 D5.1 F#5.2 A5.1|E5.5 C#5.1|D5.2 F#5.1 B5.2 A5.1|G5.3 F#5.2 D5.1|E5.2 F#5.1 G5.2 E5.1|C#5.3 A4.3')
    B=Frase(6,'D G D/F# A G A D D','A4.2 D5.1 F#5.2 E5.1|D5.3 G5.2 B5.1|A5.3 F#5.3|E5.2 F#5.1 A5.3|B5.2 D6.1 G5.2 F#5.1|E5.2 F#5.1 E5.2 C#5.1|D5.6|~.6')
    h=arp('harpa',[9,2,3,4,3,2],c=57,v=54,pan=.3,dur=3);n=arp('nylon',[9,2,3,1,3,2],c=57,v=56,pan=-.3,dur=3);b=baixo('contra',[(0,3,0,1),(3,3,5,.7)],v=72)
    P.sec(A,mel('nylon',94,0),h);P.sec(A,mel('flauta',80,0,.1),mel('cello',72,-1,-.1),h,n,b,pad('cordas',c=55,v=44));P.sec(B,mel('cordasr',94,0,-.1),mel('trompa',84,-1,.2),h,n,b,pad('coro',c=57,v=60),perc('timpano',[(0,38,1),(5,45,.5)],66),toque('orq','1:0:C#3:6',66),rit=.25)
    return P
if __name__=='__main__':
    out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas');os.makedirs(out,exist_ok=True)
    for k in sys.argv[1:] or D:
        grava(D[k](),os.path.join(out,k),laco=k!='desperta',lufs={'caca':-16,'lua':-16,'cripta':-20,'noite':-20}.get(k,-18 if k.startswith('bioma') else -17))
