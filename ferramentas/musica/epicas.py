"""As pecas de orquestra grande, todas originais. Cada uma tem a sua melodia; a do mundo de Vesper e a dos finais nascem da cantiga dela (La Re Fa Mi)."""
import sys,os
from grande import *
D={}
def peca(f):D[f.__name__.replace('_','-')]=f;return f
COR='corof corom'
@peca
def bioma_0():
    "a Clareira de manha: violino de estrada, apito, cordas quentes e trompas ao longe. Re mixolidio"
    P=Obra('bioma-0',94,4,sala=2.3,molhado=.42,semente=11,lufs=-18)
    A='F#5.1h E5.h D5.1 A4.1|B4.1h D5.h G4.2|A4.1 D5.1 E5.1 F#5.1|E5.3 C#5.1|F#5.1h G5.h A5.1 F#5.1|E5.1 D5.1 B4.2|G4.1 B4.1 D5.1 C#5.1|D5.3 -.1'
    A2='D5.1h C#5.h A4.1 F#4.1|G4.1h B4.h D4.2|F#4.1 A4.1 C#5.1 D5.1|C#5.3 A4.1|D5.1h E5.h F#5.1 D5.1|B4.1 A4.1 G4.2|E4.1 G4.1 B4.1 A4.1|A4.3 -.1'
    ha='D G D A Bm G Em+A D'
    B='B4.1 D5.1 G5.1h F#5.h|A5.2 F#5.2|G5.1h F#5.h E5.1 B4.1|D5.3 C#5.1|B4.1 D5.1 E5.1 G5.1|F#5.1h E5.h D5.2|E5.1 G5.1 C6.1h B5.h|A5.3 -.1'
    B2='G4.1 B4.1 D5.1h D5.h|F#5.2 D5.2|B4.1h A4.h G4.1 G4.1|F#4.3 A4.1|G4.1 B4.1 B4.1 B4.1|D5.1h C#5.h A4.2|C5.1 E5.1 G5.1h G5.h|E5.3 -.1'
    hb='G D Em Bm G D C A'
    C='A4.3 D5.1|E5.3 G5.1|D5.2 B4.2|A4.3 F#4.1|B4.3 D5.1|G5.2 F#5.1 D5.1|E5.2 C5.1 E5.1|E5.4'
    hc='D C G D Bm G C A'
    vi='r . 1 2 3 2 1 2';bo='0:43:1 1h:47:.5 2:45:.75 3:47:.4 3h:47:.55'.replace('h','.5')
    def chao(h,f=.34,em=0):P.acordes('va vc',h,f,em,c=57);P.acordes('cb',h,f+.04,em,c=40,baixo=3)
    # so o violao e a harpa
    P.arpejo('nylon','D G D A',vi,62,c=57,pan=-.3,dur=2.5);P.arpejo('harpa','D G D A','r . . 2 . 3 . 4',34,c=62);P.toca('vn2 va','D4+A4.4|D4+G4.4|D4+A4.4|E4+A4.4',.2);P.anda(4)
    P.toca('solo',A,.62);P.arpejo('nylon',ha,vi,58,c=57,pan=-.3,dur=2.5);P.acordes('va vc',ha,.24,c=55);P.anda(8)
    P.toca('solo',A,.66);P.rua('apito',A,62,0,pan=.25,mol=1.4);P.toca('vn2',A2,.42);P.arpejo('nylon',ha,vi,56,c=57,pan=-.3,dur=2.5);P.arpejo('dulcimer',ha,'. 2 . 3 . 4 . 3',40,c=64,pan=.4,tag='u');chao(ha,.32);P.ruab('bumbo',bo,40,em=4,nb=4);P.anda(8)
    P.toca('vn1',B,.6,d=(.9,1.12));P.toca('solo',B,.6);P.toca('vn2',B2,.5);P.toca('flauta',B,.42,o=0,vol=-3);P.arpejo('nylon',hb,vi,58,c=57,pan=-.3,dur=2);P.arpejo('dulcimer',hb,'. 2 . 3 . 4 . 3',44,c=64,pan=.4,tag='u');chao(hb,.42);P.ruab('bumbo',bo,54,nb=8);P.ruab('bateria','1:54:.6 2.5:54:.4 3:54:.7',26,nb=8,pan=.3,tag='pn');P.anda(8)
    # o campo abre: as trompas cantam largo
    P.toca('trompas',C,.56,o=-1,d=(.9,1.15));P.toca('vn1 vn2',C,.4,o=0,em=0,d=(.5,1.1));P.toca('vc',C,.5,o=-1,em=4,d=(1,1)) if 0 else None;P.acordes('corof corof va',hc,.3,c=62,d=(.7,1.2));P.acordes('vc',hc,.44,c=52,baixo=4);P.acordes('cb',hc,.46,c=40,baixo=3);P.osti('vn2p' if 0 else 'vn1p',hc,'0 2 3 2 1 2 3 2',.34,c=66);P.arpejo('harpa',hc,'r 1 2 3 4 3 2 1',40,c=57);P.bate('timpanop','0:.5',.5,em=7,n='A1');P.bate('rufopratop','2',.42,em=7);P.anda(8)
    P.toca('vn1 solo',B,.68,d=(1.05,1));P.toca('vn2',B2,.56);P.rua('apito',B,60,0,pan=.25,mol=1.4);P.toca('trompas','G4.4|F#4.4|G4.4|F#4.4|G4.4|F#4.4|G4.4|E4.4',.36);P.arpejo('nylon',hb,vi,60,c=57,pan=-.3,dur=2);P.arpejo('dulcimer',hb,'. 2 . 3 . 4 . 3',46,c=64,pan=.4,tag='u');chao(hb,.5);P.ruab('bumbo',bo,60,nb=8);P.ruab('bateria','1:54:.6 2.5:54:.4 3:54:.7',30,nb=8,pan=.3,tag='pn');P.bate('triang','0:.5',.3,nb=4);P.anda(8)
    P.toca('solo',A,.6,d=(1,.85));P.toca('celo','D4.4|G3.4|F#3.2 A3.2|A3.4|B3.4|G3.4|E3.2 A3.2|D3.4',.4);P.arpejo('nylon',ha,vi,54,c=57,pan=-.3,dur=2.5);P.arpejo('harpa',ha,'r . . 2 . 3 . 4',32,c=62);P.acordes('vn2 va vc',ha,.24,c=57,d=(1,.7));P.rit.append((P.t+28,P.t+32,.18));P.anda(8);return P
@peca
def bioma_5():
    "o Carmesim: o chao respira. Coral de homens, metais graves e um tema que so desce. Do frigio"
    P=Obra('bioma-5',63,4,sala=3.2,molhado=.55,semente=12,lufs=-18)
    T='C5.2 Eb5.1 Db5.1|C5.3 G4.1|Ab4.2 C5.1 Eb5.1|Db5.4|F5.2 Eb5.1 Db5.1|Eb5.2 C5.2|Db5.1 C5.1 Bb4.1 Ab4.1|G4.4'
    h='Cm Cm Ab Db Bbm Cm Db G';pe='r! . r 0 r! . 1 0'
    TB='C4.4|Bb3.4|C4.4|Ab3.4|F3.4|G3.4|F3.4|G3.2 B3.2'
    def solo(f,em=0,n=8):
        P.bate('bumbao','0:1 .75:.55',f,em,n);P.bate('timpanop','0:.8 3:.35 3.5:.5',f*.9,em,n,n='C2')
    P.toca('cbt vct','C2+C3.4|C2+C3.4|Db2+Db3.4|C2+C3.4',.34,d=(.6,1.2));P.toca('corom','-.4|G3+C3.4|Ab3+Db3.4|G3+C3.4',.34);P.bate('tantam','0:.5',.5);solo(.5,0,4);P.anda(4)
    P.toca('celo',T,.66,o=-1);P.acordes('cb',h,.44,c=36,baixo=3);P.toca('corom',TB,.36);P.osti('cbs vcs',h,pe,.36,c=46,passo=.5);solo(.55);P.toca('vn1t','-.4|-.4|-.4|F5.4|-.4|-.4|-.4|D5+Eb5.4',.22);P.anda(8)
    P.toca('trompas',T,.62,o=-1);P.toca('va vc',T,.5,o=-1);P.acordes('corom corom corof',h,.44,c=58);P.acordes('cb tuba',h,.5,c=36,baixo=3);P.osti('cbs vcs',h,pe,.46,c=46);P.osti('vas',h,'. 2 . 1 . 2 . 0',.32,c=58);solo(.68);P.bate('tantam2','0:.6',.5,0);P.bate('rufoprato','2:.5',.5,7);P.anda(8)
    # o coral se levanta inteiro
    Z='Ab4.3 C5.1|G4.3 Bb4.1|F4.2 Ab4.1 Db5.1|C5.4|Bb4.2 Db5.1 F5.1|Eb5.3 C5.1|Db5.2 C5.1 Ab4.1|B4.4';hz_='Ab Eb Db Cm Bbm Cm Db G'
    P.toca('corof',Z,.78,o=0,d=(.85,1.15));P.toca('vn1 vn2',Z,.62,d=(.8,1.15));P.acordes('corom',hz_,.62,c=52);P.acordes('trombones trompasf trombones',hz_,.5,c=52,d=(.8,1.2));P.acordes('cb tuba cb',hz_,.58,c=36,baixo=3);P.osti('cbs vcs',hz_,pe,.58,c=46);P.osti('vas vn2s',hz_,'2 1 2 0 2 1 2 0',.34,c=62);solo(.85);P.ruab('taiko','0:41:1 1.5:41:.5 2:43:.7 3:45:.5 3.5:45:.6',66,nb=8);P.bate('pratos','0:.7',.6,0);P.bate('pratos','0:.7',.6,4);P.bate('carrilhao','0:.7',.5,0,n='C3');P.bate('carrilhao','0:.7',.5,4,n='C3');P.anda(8)
    P.toca('trombones trompasf',T,.66,o=-1);P.toca('corof corom',T,.6,o=0,vol=-1);P.toca('vn1',T,.5,o=1);P.acordes('va vc vn2',h,.5,c=56);P.acordes('cb tuba',h,.6,c=36,baixo=3);P.osti('cbs vcs',h,pe,.58,c=46);solo(.85);P.ruab('taiko','0:41:1 1.5:41:.5 2:43:.7 3:45:.5 3.5:45:.6',66,nb=8);P.bate('rufo','0:.8',.7,7,n='G1' if 0 else 'F#1');P.anda(8)
    P.toca('corom','C3+G3.4|C3+Ab3.4|Db3+Ab3.4|C3+G3.4',.44,d=(1,.6));P.toca('celo','C4.2 Db4.1 C4.1|G3.4|Ab3.2 Db4.2|C4.4',.5,d=(1,.7));P.toca('cbt vct','C2+C3.4|C2+C3.4|Db2+Db3.4|C2+C3.4',.34,d=(1.1,.6));solo(.55,0,4);P.bate('tantam','0:.7',.6);P.anda(4);return P
@peca
def vila():
    "musica de feira medieval: viela com corda solta, flauta doce, alaude, harpa e pandeiro. Danca em re dorico, em quintas"
    P=Obra('vila',276,6,sala=1.3,molhado=.3,semente=13,lufs=-17);I=E.I;I.setdefault('doce',(0,74,.6,'s'));I.setdefault('gaita',(0,109,.45,'s'))
    A='D5.1 E5.1 F5.1 E5.2 C5.1|D5.1 A4.1 B4.1 C5.2 A4.1|G4.1 A4.1 B4.1 C5.1 D5.1 E5.1|D5.3 A4.3|F5.2 G5.1 A5.2 F5.1|E5.1 F5.1 E5.1 C5.2 E5.1|D5.1 C5.1 B4.1 A4.2 C5.1|D5.5 -.1'
    Q='A4.1 B4.1 C5.1 B4.2 G4.1|A4.1 D4.1 E4.1 G4.2 D4.1|D4.1 D4.1 E4.1 G4.1 A4.1 B4.1|A4.3 D4.3|C5.2 D5.1 E5.2 C5.1|B4.1 C5.1 B4.1 G4.2 B4.1|A4.1 G4.1 E4.1 D4.2 G4.1|A4.5 -.1'
    B='A5.2 G5.1 F5.1 G5.1 A5.1|G5.2 E5.1 C5.3|F5.2 E5.1 D5.1 E5.1 F5.1|E5.3 A4.3|A5.2 B5.1 C6.2 A5.1|G5.1 A5.1 G5.1 E5.2 C5.1|D5.1 E5.1 F5.1 E5.1 D5.1 C5.1|D5.5 -.1'
    R='E5.2 D5.1 C5.1 B4.1 C5.1|D5.2 C5.1 B4.1 A4.1 B4.1|C5.2 B4.1 A4.1 G4.1 A4.1|B4.3 E4.3|F5.2 E5.1 D5.1 C5.1 D5.1|E5.2 D5.1 C5.1 B4.1 C5.1|D5.1 C5.1 B4.1 C5.1 B4.1 G4.1|A4.5 -.1'
    a='0:41:1 2:45:.35 3:43:.75 5:45:.45';b='0:54:.5 2:54:.35 3:54:.8 4:54:.3 5:54:.45'
    def bord(n=8,v=40):P.rua('rabeca',[(k*6,min(4,n-k)*6.1,q) for k in range(0,n,4) for q in(50,57)],v,pan=.15,tag='z');P.rua('gaita',[(k*6,min(4,n-k)*6.1,q) for k in range(0,n,4) for q in(50,57)],v-14,pan=-.2,tag='z')
    def alau(h,v=58,em=0):P.arpejo('nylon',h,'r 2 3 1 2 3',v,em,c=54,passo=1,pan=-.35,dur=1.6);P.arpejo('bandolim',h,'. . 3 . 2 4',v-14,em,c=64,passo=1,pan=.4,dur=.8,tag='u')
    hA='Dm Am G Dm F C G Dm';hB='F C Dm Am F C G Dm';hR='C G F Em Dm C G Am'
    bord(4,38);P.ruab('bumbo',a,50,nb=4);P.ruab('bateria',b,24,em=2,nb=2,pan=.3,tag='pn');P.rua('nylon','D4+A4+D5.3 D4.3|D4+A4+D5.3 C4.3|D4+A4+D5.3 D4.3|D4+A4+C5.3 A4.3',60,pan=-.2,tag='c');P.anda(4)
    P.rua('doce',A,74,0,pan=.1,mol=1.2);bord();alau(hA);P.ruab('bumbo',a,50,nb=8);P.anda(8)
    P.rua('rabeca',A,80,0,pan=-.12);P.rua('doce',Q,58,0,pan=.3,tag='t');bord();alau(hA,62);P.ruab('bumbo',a,58,nb=8);P.ruab('bateria',b,30,nb=8,pan=.3,tag='pn');P.anda(8)
    P.rua('doce',B,76,0,pan=.15,mol=1.2);P.toca('oboe',B,.5,o=-1);P.arpejo('harpa',hB,'r 1 2 3 2 1',40,c=57,passo=1);alau(hB,60);P.toca('cbp vcp','F2.3 C3.3|C2.3 G2.3|D2.3 A2.3|A2.3 E2.3|F2.3 C3.3|C2.3 G2.3|G2.3 D3.3|D2.3 A2.3',.5,curto=.5);P.ruab('bumbo',a,60,nb=8);P.ruab('bateria',b,30,nb=8,pan=.3,tag='pn');P.anda(8)
    P.rua('nylon',R,84,0,pan=-.05);P.toca('corom','E3+A3.6|D3+G3.6|C3+F3.6|B2+E3.6|D3+A3.6|C3+G3.6|D3+G3.6|A2+E3.6',.3);P.arpejo('harpa',hR,'r 1 2 3 2 1',42,c=57,passo=1);P.ruab('bumbo',a,38,nb=8);P.anda(8)
    P.rua('rabeca',A,86,0,pan=-.12);P.rua('doce',A,66,1,pan=.3,tag='t');P.toca('oboe',Q,.5,o=0);bord(8,44);alau(hA,66);P.toca('cbp vcp','D2.3 A2.3|A2.3 E2.3|G2.3 D3.3|D2.3 A2.3|F2.3 C3.3|C2.3 G2.3|G2.3 D3.3|D2.3 A2.3',.54,curto=.5);P.ruab('bumbo',a,68,nb=8);P.ruab('bateria',b,36,nb=8,pan=.3,tag='pn');P.anda(8)
    P.rua('rabeca',B,84,0,pan=-.12);P.rua('doce',B,70,0,pan=.25,tag='t');P.toca('oboe',B,.5,o=-1);bord(8,42);alau(hB,66);P.toca('cbp vcp','F2.3 C3.3|C2.3 G2.3|D2.3 A2.3|A2.3 E2.3|F2.3 C3.3|C2.3 G2.3|G2.3 D3.3|D2.3 A2.3',.56,curto=.5);P.ruab('bumbo',a,70,nb=8);P.ruab('bateria',b,38,nb=8,pan=.3,tag='pn');P.anda(8);return P
@peca
def caca():
    "ele esta atras de voce: sete tempos que nunca descansam, cordas batidas, agudo que sobe sem parar e golpes de metal"
    P=Obra('caca',300,7,sala=1.7,molhado=.36,semente=14,lufs=-15.5)
    L='r! r 1 r 1 r r! r r 1 r r! r 1'
    o='r! 0 r 0 r! 0 1'
    def motor(h,f,n,alto=0,em=0):
        P.osti('cbs vcs',h,o,f,em,c=48,passo=1,curto=.16);P.osti('vas',h,'2! 0 1 0 2! 1 0',f*.8,em,c=59,passo=1,curto=.14)
        if alto:P.osti('vn2s vn1s',h,'0! 1 2 1 3! 2 1',f*.72,em,c=69,passo=1,curto=.12)
    h1='Dm Dm Eb Dm Dm Dm Ab Gm'
    P.toca('trombs trompass cbs','C#3+D3+Ab3.7|-.7|-.7|-.7',.85,curto=.5);P.bate('tantam bumbao'.split()[0],'0:.9',.7);P.bate('bumbao','0:1',.9);P.toca('cbt','D2.7|D2.7|Eb2.7|D2.7',.46,d=(.8,1.2));P.bate('bumbinho','0:1 1:.6',.8,0,4);P.toca('vn1t','-.7|-.7|A5+Bb5.7|A5+Bb5.7',.26,d=(.4,1.3));P.osti('cbs','Dm Dm Eb Dm','r! . r . r! . .',.4,c=48,passo=1);P.anda(4)
    motor(h1,.46,8);P.bate('bumbinho','0:1 4:.7',.8,0,8);P.ruab('taiko','0:41:1 2:45:.4 4:43:.8 6:45:.5',62,nb=8);P.toca('fagotes','D3.4 Eb3.3|D3.7|Bb3.4 G3.3|A3.7|D3.4 Eb3.3|D3.4 F3.3|Eb3.4 C3.3|D3.7',.5);P.toca('vn1t','-.7|-.7|-.7|-.7|A5.7|Bb5.7|C6.7|C#6+D6.7',.34,d=(.5,1.2));P.anda(8)
    M='D4.2 D4.2 Eb4.3|D4.4 A3.3|Bb3.2 Eb4.2 G4.3|F4.4 D4.3|A4.2 A4.2 Bb4.3|A4.4 F4.3|Ab4.2 Eb4.2 C4.3|D4.7'
    motor(h1,.58,8,1);P.toca('trompasf',M,.72);P.toca('trombs','D3.2 D3.2 D3.3|-.7|Eb3.2 Eb3.2 Eb3.3|-.7|D3.2 D3.2 D3.3|-.7|Ab2.2 Ab2.2 Ab2.3|G2.7',.7,curto=.3);P.ruab('taiko','0:41:1 2:45:.5 3:45:.4 4:43:.9 5:45:.4 6:45:.6',78,nb=8);P.bate('bumbao','0:1',.7,0,8);P.bate('caixa','2:.4 4:.9 6:.5',.42,0,8);P.bate('rufoprato','0:.8',.6,7);P.anda(8)
    # o chao some: coracao, respiracao e uma nota aguda
    P.bate('bumbinho','0:1 1:.65',.95,0,4);P.toca('vn1t vn2t','E6+F6.7|E6+F6.7|F6+F#6.7|F#6+G6.7',.3,d=(.5,1.5));P.toca('cbt vct','C#2+D2.7|C#2+D2.7|D2+Eb2.7|Eb2+E2.7',.4,d=(.6,1.6));P.toca('corom','-.7|-.7|D3+Ab3.7|Eb3+A3.7',.5,d=(.4,1.4));P.bate('rufo','0:1',.9,3,n='D#1');P.bate('rufoprato','0:1',.75,3);P.anda(4)
    h2='Dm Eb Dm Ab Gm Eb Ab A'
    motor(h2,.68,8,1);P.toca('trompasf trompetes',M,.82);P.toca('corof corom','D5+A4.7|Eb5+Bb4.7|D5+A4.7|Eb5+C5.7|D5+Bb4.7|Eb5+G4.7|Eb5+C5.7|E5+C#5.7',.66,o=0);P.toca('trombones tuba','D3.7|Eb3.7|D3.7|Ab2.7|G2.7|Eb3.7|Ab2.7|A2.7',.72);P.toca('trombs trpts','D4.2 D4.2 D4.3|Eb4.7|D4.2 D4.2 D4.3|Eb4.7|D4.2 D4.2 D4.3|Eb4.7|C4.2 C4.2 C4.3|C#4.7',.66,curto=.25);P.ruab('taiko','0:41:1 1:45:.4 2:45:.7 3:45:.5 4:41:1 5:45:.5 6:43:.8',92,nb=8);P.bate('bumbao','0:1 4:.8',.85,0,8);P.bate('caixaf','2:.4 4:.9 5:.4 6:.6',.45,0,8);P.bate('timpano','0:1 4:.7',.7,0,8,n='D2');P.bate('pratos','0:1',.62,0);P.bate('pratos','0:1',.62,4);P.anda(8)
    motor('Dm Dm Eb Dm',.5,4);P.bate('bumbinho','0:1 1:.6 4:.7',.85,0,4);P.ruab('taiko','0:41:1 4:43:.8',60,nb=4);P.bate('tantam','0:.7',.6);P.toca('vn1t','A5+Bb5.7|A5+Bb5.7|A5+Bb5.7|A5+Bb5.7',.3,d=(1.2,.4));P.anda(4);return P
@peca
def lua():
    "a Lua de Sangue: coral inteiro contra a orquestra, sinos e tambores de guerra. Re menor"
    P=Obra('lua',88,4,sala=2.9,molhado=.5,semente=15,lufs=-15.5)
    S='D5.2 D5.1 E5.1|F5.3 E5.1|D5.2 C5.1 Bb4.1|A4.4|Bb4.2 D5.1 F5.1|G5.3 F5.1|E5.2 F5.1 C#5.1|D5.4'
    C='A4.2 A4.1 C5.1|D5.3 C5.1|Bb4.2 A4.1 G4.1|E4.4|G4.2 Bb4.1 D5.1|D5.3 D5.1|C#5.2 D5.1 A4.1|A4.4'
    T='F4.2 F4.1 G4.1|A4.3 A4.1|F4.2 F4.1 D4.1|C#4.4|D4.2 F4.1 Bb4.1|Bb4.3 Bb4.1|A4.2 A4.1 G4.1|F4.4'
    B='D3.2 D3.1 C3.1|D3.3 A2.1|Bb2.2 F3.1 G3.1|A2.4|G3.2 G3.1 F3.1|Eb3.3 Bb2.1|A2.2 A2.2|D3.4'
    h='Dm Dm Bb A Gm Eb A Dm'
    Z='A4.2 D5.1 F5.1|E5.2 C5.2|D5.2 F5.1 A5.1|G5.3 F5.1|F5.2 D5.1 Bb4.1|C5.2 D5.1 E5.1|F5.2 E5.1 D5.1|E5.2 C#5.2';hz_='Dm C Bb C Bb F/A Gm A'
    os_='r! 0 1 0 r! 0 2 1'
    def guerra(f,nb=8,em=0):P.ruab('taiko','0:41:1 .75:45:.45 1:45:.6 2:41:.9 2.5:45:.5 3:43:.8 3.5:45:.6 3.75:45:.45',60+f*34,em=em,nb=nb);P.bate('bumbao','0:1 2:.7',f,em,nb);P.bate('timpano','0:1 2:.6 3.5:.5',f*.85,em,nb,n='D2')
    # os sinos chamam
    P.bate('carrilhao','0:1',.8,0,n='D3' if 0 else 'D#3');P.bate('tantam','0:.9',.75);P.toca('cbt vct','D2+D3.4|D2+D3.4|Eb2+Eb3.4|D2+D3.4',.5,d=(.7,1.3));P.toca('corom','D3+A3.4|D3+A3.4|Eb3+Bb3.4|D3+A3.4',.5,d=(.8,1.3));P.bate('bumbao','0:1 2:.6',.7,0,4);P.bate('rufoprato','1:1',.6,3);P.bate('rufo','0:1',.7,3,n='D#1',vol=-3);P.anda(4)
    P.toca('corom',T,.66,o=-1);P.toca('corom',B,.7);P.toca('cb vc',B,.5,o=-1);P.osti('cbs vcs',h,os_,.52,c=50);guerra(.62);P.anda(8)
    def coro(f):P.toca('corof',S,f);P.toca('corof',C,f*.9);P.toca('corom',T,f*.85);P.toca('corom',B,f*.95)
    coro(.86);P.toca('vn1',S,.66,o=1);P.toca('vn2',S,.6);P.osti('cbs vcs',h,os_,.66,c=50);P.osti('vas vn2s',h,'2! 1 2 0 2! 1 3 2',.5,c=64);P.acordes('trombones trompasf trombones',h,.58,c=54);P.acordes('tuba cb',h,.66,c=36,baixo=3);guerra(.85);P.bate('pratos','0:1',.7,0);P.bate('pratos','0:1',.7,4);P.anda(8)
    # as trompas respondem, mais largas, e o coral segura o ceu
    P.toca('trompasf',Z,.76,o=0);P.toca('vn1 vn2',Z,.56,o=0,em=0);P.acordes('corof corof corom',hz_,.52,c=64,d=(.8,1.25));P.osti('cbs vcs',hz_,os_,.6,c=50);P.osti('vas',hz_,'2! 1 2 0 2! 1 3 2',.46,c=62);P.acordes('tuba cb',hz_,.6,c=36,baixo=3);guerra(.72);P.bate('rufoprato','1:1',.7,7);P.bate('rufo','0:1',.8,7,n='A1' if 0 else 'F#1');P.anda(8)
    # so vozes, de repente
    P.toca('corof','A4.2 D5.2|F5.3 E5.1|D5.2 Bb4.2|C#5.4',.5,d=(.9,1.25));P.toca('corof','F4.2 A4.2|D5.3 C5.1|Bb4.2 G4.2|A4.4',.44);P.toca('corom','D4.4|A3.4|G3.4|A3.4',.5);P.toca('corom','D3.4|D3.4|G2.4|A2.4',.5);P.bate('bumbao','0:.9',.6,0,4);P.bate('rufoprato','1:1',.7,3);P.bate('rufo','0:1',.8,3,n='D#1');P.anda(4)
    coro(.95);P.toca('vn1',S,.74,o=1);P.toca('vn2 trompetes',S,.68);P.toca('trompasf',T,.7);P.toca('trombones',B,.74,o=0);P.osti('cbs vcs',h,os_,.74,c=50);P.osti('vas vn2s',h,'2! 1 2 0 2! 1 3 2',.56,c=64);P.acordes('tuba cb',h,.72,c=36,baixo=3);guerra(1);P.bate('pratos','0:1',.8,0);P.bate('pratos','0:1',.75,2);P.bate('pratos','0:1',.8,4);P.bate('pratos','0:1',.75,6);P.bate('tantam','0:1',.75,0);P.anda(8);return P
@peca
def dimensao():
    "o mundo de Vesper: a cantiga dela vira esperanca. O violino marca a figura, as trompas abrem o ceu. Re menor que termina em fa maior"
    P=Obra('dimensao',100,4,sala=3.0,molhado=.5,semente=16,lufs=-17)
    # a figura do violino: sobe a quinta, toca a nona e volta
    def fig(h,f,k='spic',em=0,d=None,c=67):P.osti(k,h,'0! 2 3 4 3! 2 1 2',f,em,c=c,passo=.5,d=d,curto=.22)
    V='A4.2 D5.2|F5.3 E5.1|C5.2 D5.1 E5.1|D5.3 A4.1|Bb4.2 D5.1 F5.1|G5.2 F5.1 C5.1|A4.1 Bb4.1 C5.2|E5.4'
    hv='Dm Bb C Dm Bb C F C'
    H='C5.3 F5.1|A5.2 G5.1 F5.1|G5.3 C5.1|D5.4|F5.3 G5.1|A5.2 C6.1 A5.1|G5.2 F5.1 E5.1|F5.4'
    H2='A4.3 C5.1|F5.2 E5.1 D5.1|C5.3 C5.1|Bb4.4|D5.3 D5.1|F5.2 F5.1 F5.1|D5.2 C5.1 C5.1|C5.4'
    hh='F Dm C Bb Bb F/A Gm+C F'
    P.toca('corof','A4.4|D5.4|C5.4|A4.4',.3,d=(.6,1.1));P.toca('corof','F4.4|F4.4|E4.4|F4.4',.26);P.arpejo('harpa','Dm Bb C Dm','r 1 2 3 4 3 2 1',34,c=62);P.arpejo('celesta','Dm Bb C Dm','. . 4 . . . 3 .',34,c=74,pan=.35,mol=1.6,tag='u');P.toca('cb','D2.4|Bb1.4|C2.4|D2.4',.3);P.anda(4)
    P.toca('solo',V,.58);fig(hv,.3,'spic',4,(.7,1.1));P.arpejo('harpa',hv,'r 1 2 3 4 3 2 1',34,c=60);P.acordes('vn2 va vc',hv,.24,c=58);P.acordes('cb',hv,.3,c=36,baixo=3);P.anda(8)
    fig(hv,.52,'spic vn1s');P.osti('vas',hv,'r . 1 . 2 . 1 .',.4,c=57);P.toca('celo vc',V,.56,o=-1);P.toca('flauta',V,.42,em=0,vol=-2);P.acordes('corof corof',hv,.28,c=66,d=(.5,1.2));P.acordes('cb',hv,.44,c=36,baixo=3);P.bate('bumbinho','0:1 2:.5',.55,0,8);P.ruab('bumbo','0:41:1 1.5:45:.4 2:43:.7 3:45:.45 3.5:45:.5',46,em=4,nb=4);P.bate('rufopratop','2',.5,7);P.anda(8)
    fig(hh,.56,'spic vn1s vn2s');P.osti('vcs vas',hh,'r! . 1 1 r! . 2 1',.48,c=53);P.toca('trompas trompasf',H,.66,o=-1);P.toca('corof',H2,.44);P.acordes('trombones',hh,.34,c=50);P.acordes('cb tuba',hh,.52,c=36,baixo=3);P.ruab('taiko','0:41:1 1.5:45:.45 2:43:.8 3:45:.5 3.5:45:.5',58,nb=8);P.bate('timpano','0:.9 2:.5',.5,0,8,n='C2');P.bate('pratos','0:.7',.6,0);P.bate('rufoprato','1:.8',.6,7);P.anda(8)
    P.toca('vn1',H,.8);P.toca('vn2',H2,.66);P.toca('corof',H,.74,vol=0);P.toca('corof',H2,.6);P.acordes('corom',hh,.56,c=53);P.toca('trompasf',H,.62,o=-1);P.acordes('trompetes trombones trombones',hh,.5,c=60);P.osti('vas vcs',hh,'0! 2 3 2 1! 2 3 2',.5,c=57);P.toca('spic',[],.5) if 0 else None;P.acordes('cb tuba',hh,.64,c=36,baixo=3);P.ruab('taiko','0:41:1 1:45:.4 1.5:45:.5 2:43:.9 3:45:.6 3.5:45:.6',74,nb=8);P.bate('timpano','0:1 2:.6 3.5:.5',.66,0,8,n='C2');P.bate('pratos','0:1',.72,0);P.bate('pratos','0:.9',.66,4);P.arpejo('harpa',hh,'r 1 2 3 4 5 4 3',50,c=57);P.anda(8)
    # baixa a luz e devolve a cantiga
    P.toca('solo','A4.2 D5.2|F5.3 E5.1|C5.2 D5.1 E5.1|D5.4',.54,d=(1,.8));fig('Dm Bb C Dm',.26,'spic');P.toca('corof','A4.4|D5.4|C5.4|A4.4',.28,d=(1,.6));P.acordes('vn2 va vc','Dm Bb C Dm',.24,c=58);P.toca('cb','D2.4|Bb1.4|C2.4|D2.4',.3);P.arpejo('harpa','Dm Bb C Dm','r 1 2 3 4 3 2 1',32,c=60);P.rit.append((P.t+12,P.t+16,.15));P.anda(4);return P
@peca
def cena_fim():
    "os finais: a cantiga de Vesper, primeiro sozinha no violoncelo, depois com a orquestra e o coral inteiros, e por fim em maior"
    P=Obra('cena-fim',150,6,sala=3.2,molhado=.52,semente=17,lufs=-16)
    V1='A4.2 A4.1 D5.3|C5.2 Bb4.1 A4.3|G4.2 A4.1 C5.2 E5.1|D5.4 Bb4.2|F5.2 E5.1 D5.2 Bb4.1|C5.2 A4.1 F4.3|G4.2 A4.1 Bb4.2 D5.1|C#5.3 A4.3'
    V2='A4.2 D5.1 F5.3|E5.1 D5.1 C5.1 A4.3|G4.2 C5.1 E5.2 G5.1|F5.2 D5.1 Bb4.3|D5.2 C5.1 Bb4.2 A4.1|G4.2 Bb4.1 D5.3|C#5.2 D5.1 E5.2 C#5.1|D5.6'
    C2='F4.3 A4.3|A4.3 F4.3|E4.3 C5.3|D5.3 F4.3|F4.3 D4.3|D4.3 G4.3|A4.3 G4.3|F4.6'
    h1='Dm F C Gm Bb F Gm A';h2='Dm F C Bb Bb Gm A Dm'
    W1='A4.2 A4.1 D5.3|D5.2 C#5.1 B4.3|A4.2 B4.1 C#5.2 E5.1|D5.4 B4.2|G5.2 F#5.1 D5.2 B4.1|D5.2 A4.1 F#4.3|G4.2 A4.1 B4.2 E5.1|C#5.3 A4.3'
    W2='A4.2 D5.1 F#5.3|F#5.1 E5.1 D5.1 B4.3|A4.2 C#5.1 E5.2 A5.1|G5.2 D5.1 B4.3|D5.2 C#5.1 B4.2 A4.1|G4.2 B4.1 E5.3|C#5.2 D5.1 E5.2 C#5.1|D5.6'
    X1='F#4.3 A4.3|F#4.3 D4.3|E4.3 A4.3|G4.3 G4.3|B4.3 G4.3|A4.3 D4.3|E4.3 G4.3|E4.3 E4.3';X2='F#4.3 A4.3|G#4.3 F#4.3|E4.3 C#5.3|B4.3 G4.3|G4.3 D4.3|E4.3 G4.3|A4.3 A4.3|A4.6'.replace('G#4','G4')
    k1='D Bm A G G D Em A';k2='D Bm A G G Em A D'
    P.toca('celo',V1,.66,o=-1);P.arpejo('harpa',h1,'r 1 2 3 2 1',36,c=57,passo=1);P.acordes('vn2 va vc',h1,.2,c=58,d=(.6,1.2));P.toca('cb','D2.6|F2.6|C2.6|G2.6|Bb1.6|F2.6|G2.6|A1.6',.3,em=0);P.anda(8)
    P.toca('vn1 vn2',V2,.56,d=(.85,1.2));P.toca('corof',C2,.4,d=(.7,1.3));P.toca('celo',V2,.5,o=-1);P.acordes('va vc',h2,.44,c=55);P.acordes('cb',h2,.46,c=36,baixo=3);P.arpejo('harpa',h2,'r 1 2 3 4 3',42,c=57,passo=1);P.bate('timpanop','0:.8 5:.5',.6,4,4,n='D2');P.bate('rufoprato','0:1',.66,7);P.bate('rufo','0:1',.7,7,n='D#1');P.anda(8)
    def cheio(M,C,h,f,o=0):
        P.toca('vn1',M,f,o=1);P.toca('vn2',M,f*.9);P.toca('corof',M,f);P.toca('corof',C,f*.8);P.acordes('corom',h,f*.78,c=53);P.toca('trompasf',M,f*.86,o=-1);P.acordes('trompetes trombones trombones',h,f*.62,c=58);P.acordes('cb tuba',h,f*.84,c=36,baixo=3);P.osti('vcs vas',h,'r! 1 2 0! 1 2',f*.66,c=53,passo=1,curto=.25)
        P.ruab('taiko','0:41:1 2:45:.45 3:43:.85 4:45:.4 5:45:.6',58+f*22,nb=8);P.bate('bumbao','0:1',f,0,8)
    cheio(V1,'F4.3 A4.3|A4.3 F4.3|E4.3 G4.3|Bb4.3 G4.3|D5.3 F4.3|A4.3 C4.3|D4.3 G4.3|A4.3 E4.3'.replace('C4.3','F4.3').replace('D4.3','G4.3'),h1,.78);P.bate('timpano','0:1 3:.6 5:.5',.66,0,8,n='D2');P.bate('pratos','0:1',.74,0);P.bate('pratos','0:.9',.66,4);P.anda(8)
    cheio(V2,C2.replace('D4.3','G4.3').replace('E4.3','G4.3'),h2,.84);P.bate('timpano','0:1 3:.6 5:.5',.7,0,8,n='D2');P.bate('pratos','0:1',.74,0);P.bate('pratos','0:.9',.68,4);P.bate('rufoprato','0:1',.74,7);P.anda(8)
    # amanhece: a mesma cantiga, em re maior
    cheio(W1,X1,k1,.9);P.bate('timpano','0:1 3:.6 5:.5',.74,0,8,n='D2');P.bate('pratos','0:1',.84,0);P.bate('pratos','0:1',.76,4);P.arpejo('harpa',k1,'r 1 2 3 4 5',54,c=57,passo=1);P.anda(8)
    cheio(W2,X2,k2,.96);P.bate('timpano','0:1 3:.7 5:.6',.8,0,8,n='D2');P.bate('pratos','0:1',.84,0);P.bate('pratos','0:1',.8,4);P.bate('tantam','0:.8',.6,7);P.arpejo('harpa',k2,'r 1 2 3 4 5',54,c=57,passo=1);P.rit.append((P.t+36,P.t+48,.45));P.anda(8)
    P.toca('solo','A4.3 D5.3|F#5.4 E5.2|D5.6|~.6',.5,d=(1,.7));P.toca('corof','F#4+A4.6|G4+B4.6|F#4+A4.6|~.6',.34,d=(1,.5));P.acordes('vn2 va vc','D G D D',.28,c=58,d=(1,.6));P.toca('cb','D2.6|G1.6|D2.6|~.6',.34);P.arpejo('harpa','D G D D','r 1 2 3 4 5',36,c=57,passo=1);P.anda(4);return P
@peca
def danca_sombria():
    "candidata para um monstro: danca em seis que rola de duas em duas notas, la menor com a sensivel mordendo no fim"
    P=Obra('danca-sombria',318,6,sala=1.9,molhado=.38,semente=21,lufs=-16)
    A='A4.1 A4.1 C5.1 B4.1 E5.1 D5.1|C5.1 B4.1 A4.1 G4.1 A4.1 A4.1|A4.1 A4.1 C5.1 D5.1 E5.1 G5.1|F5.1 E5.1 D5.1 C5.1 B4.1 B4.1|A4.1 A4.1 C5.1 B4.1 E5.1 D5.1|C5.1 D5.1 E5.1 C5.1 A4.1 A4.1|F4.1 A4.1 C5.1 B4.1 A4.1 F4.1|G#4.1 A4.1 B4.1 G#4.1 A4.2'
    B='A5.1 A5.1 G5.1 E5.1 G5.1 G5.1|A5.1 G5.1 E5.1 D5.1 E5.1 E5.1|A5.1 A5.1 B5.1 A5.1 G5.1 E5.1|F5.1 E5.1 D5.1 C5.1 B4.1 B4.1|A5.1 A5.1 G5.1 E5.1 G5.1 G5.1|A5.1 B5.1 C6.1 B5.1 A5.1 G5.1|F5.1 F5.1 E5.1 D5.1 C5.1 B4.1|G#4.1 B4.1 E5.1 G#4.1 A4.2'
    L='A4.3 E5.3|C5.3 A4.3|A4.3 E5.3|F5.3 E5.3|A4.3 E5.3|E5.3 C5.3|F4.3 C5.3|B4.3 A4.3';BL='E5.3 G5.3|E5.3 C5.3|A5.3 G5.3|F5.3 E5.3|E5.3 G5.3|C6.3 B5.3|F5.3 D5.3|E5.3 E5.3'
    ha='Am C+Am Am Dm+E Am C+Am F E+Am';hb='Am+G Am+C Am+G Dm+E Am+G F+G Dm E+Am'
    m='r! . r 1 . 1';g='0:41:1 1.5:45:.4 2:45:.55 3:43:.9 5:45:.6'
    P.rua('nylon',A.split('|')[0]+'|'+A.split('|')[1]+'|'+A.split('|')[2]+'|'+A.split('|')[3],84,0,pan=-.05);P.rua('rabeca',[(0,24,45+12),(0,24,52+12)],38,pan=.15,tag='z');P.bate('bumbinho','0:1 3:.5',.7,0,4);P.anda(4)
    P.rua('nylon',A,84,0,pan=-.1);P.rua('rabeca',A,76,0,pan=.15);P.osti('cbs vcs',ha,m,.5,c=46,passo=1);P.ruab('taiko',g,60,nb=8);P.ruab('bateria','0:54:.5 2:54:.4 3:54:.8 5:54:.5',28,nb=8,pan=.3,tag='pn');P.anda(8)
    P.toca('vn1 solo',B,.72);P.toca('vn2',B,.56,o=-1);P.rua('nylon',B,70,-1,pan=-.25);P.osti('cbs vcs',hb,m,.6,c=46,passo=1);P.osti('vas',hb,'0! 1 2 0 1 2',.44,c=60,passo=1);P.toca('trompas',BL,.5,o=-1);P.ruab('taiko',g,74,nb=8);P.bate('bumbao','0:1',.75,0,8);P.bate('pratos','0:.9',.6,0);P.bate('rufoprato','0:1',.6,7);P.anda(8)
    P.toca('vn1 solo',A,.74,o=1);P.toca('vn2',A,.66);P.rua('rabeca',A,84,0,pan=.15);P.toca('corof',L,.7);P.acordes('corom',ha,.6,c=54);P.acordes('trombones trompasf trombones',ha,.5,c=54);P.acordes('tuba cb',ha,.6,c=36,baixo=3);P.osti('cbs vcs',ha,m,.7,c=46,passo=1);P.ruab('taiko',g,88,nb=8);P.bate('bumbao','0:1 3:.7',.85,0,8);P.bate('pratos','0:1',.7,0);P.bate('pratos','0:1',.7,4);P.anda(8);return P
@peca
def dimensao_adagio():
    "o mundo de Vesper em adagio: comeca num fio de cordas, sobe um degrau de cada vez, abre em orquestra e coral inteiros, e volta a calma em maior. Nasce do La Re Fa Mi dela"
    P=Obra('dimensao-adagio',56,4,sala=3.4,molhado=.56,semente=22,lufs=-18)
    # quem canta passa a linha adiante: violinos, violas, violoncelos, e todos no alto
    A='A4.4|D5.3 F5.1|E5.2 D5.1 C5.1|D5.4'
    B='Bb4.2 C5.1 D5.1|F5.3 G5.1|A5.2 G5.1 F5.1|E5.4'
    P.toca('vn1',A,.34,d=(.8,1.1));P.acordes('vn2 va vc','Dm Bb C Dm',.26,c=58);P.toca('cb','-.4|Bb1.4|C2.4|D2.4',.26);P.anda(4)
    P.toca('vn1',B,.42,d=(.9,1.2));P.acordes('vn2 va vc','Bb Dm F C',.34,c=60,d=(.9,1.15));P.toca('cb','Bb1.4|D2.4|F2.4|C2.4',.34);P.anda(4)
    P.toca('va celo','A3.4|D4.3 F4.1|E4.2 F4.1 G4.1|A4.4',.48);P.toca('vn1','F5.4|F5.4|G5.2 F5.1 E5.1|D5.2 C5.2',.3);P.toca('vn2','D5.4|Bb4.4|C5.4|A4.4',.3);P.toca('vc','D3.4|Bb2.4|C3.4|F2.4',.36);P.toca('cb','D2.4|Bb1.4|C2.4|F2.4',.34);P.anda(4)
    P.toca('celo vc','Bb3.2 C4.1 D4.1|F4.3 E4.1|D4.2 E4.1 F4.1|A4.2 G4.2',.56,d=(.9,1.2));P.toca('vn1','D5.4|F5.2 G5.2|A5.4|C#5.4',.42,d=(.9,1.2));P.toca('vn2','Bb4.4|D5.4|F5.4|A4.4',.4,d=(.9,1.2));P.toca('va','F4.4|A4.4|Bb4.4|E4.4',.4);P.toca('cb','G1.4|D2.4|Bb1.4|A1.4',.42);P.anda(4)
    # a subida: cada compasso um degrau mais alto
    P.toca('vn1','A5.3 Bb5.1|C6.3 D6.1|E6.2 D6.1 C6.1|F6.4',.62,d=(.85,1.35));P.toca('vn2','F5.3 G5.1|A5.3 Bb5.1|C6.2 Bb5.1 A5.1|A5.4',.58,d=(.85,1.35));P.toca('va','D5.3 D5.1|F5.3 F5.1|G5.4|F5.4',.56,d=(.85,1.35));P.toca('celo vc','D4.4|F4.4|E4.4|D4.4',.58,d=(.85,1.35));P.toca('corof','F4.4|A4.4|G4.4|A4.4',.4,d=(.6,1.5));P.toca('cb','Bb1.4|F2.4|C2.4|D2.4',.56,d=(.85,1.3));P.anda(4)
    P.t-=0;P.bate('rufo','0:.8',.7,-2,n='C2');P.bate('rufoprato','0:1',.7,-1)
    # o ceu abre: a mesma cantiga, agora em fa maior, com todo mundo
    H='C5.2 F5.2|A5.3 G5.1|F5.2 G5.1 A5.1|G5.4|D5.2 G5.2|Bb5.3 A5.1|G5.2 A5.1 Bb5.1|A5.4'
    C='A4.2 C5.2|F5.3 E5.1|D5.2 D5.1 F5.1|E5.4|Bb4.2 D5.2|D5.3 C5.1|D5.2 E5.1 G5.1|F5.4'
    h='F F Bb C Gm Bb C F'
    P.toca('vn1',H,.9,o=1,d=(.95,1.1));P.toca('vn2',H,.84);P.toca('corof',H,.82,d=(.9,1.15));P.toca('corof',C,.66);P.acordes('corom',h,.64,c=53,d=(.9,1.15));P.toca('trompasf',H,.8,o=-1,d=(.9,1.15));P.acordes('trombones trombones trompetes',h,.58,c=57,d=(.85,1.2));P.toca('va',C,.66);P.toca('celo vc','F3.2 A3.2|C4.3 C4.1|Bb3.4|C4.4|G3.2 Bb3.2|D4.3 F4.1|E4.2 C4.2|F4.4',.74);P.acordes('cb tuba',h,.72,c=36,baixo=3)
    P.arpejo('harpa',h,'r 1 2 3 4 5 4 3',56,c=57);P.bate('timpano','0:1 2:.5 3.5:.45',.72,0,8,n='C2');P.bate('bumbao','0:1',.7,0,8);P.ruab('taiko','0:41:1 2:45:.5 3:43:.7',66,nb=8);P.bate('pratos','0:1',.8,0);P.bate('pratos','0:.9',.72,4);P.bate('pratos','0:1',.8,7);P.bate('tantam','0:.7',.6,0);P.anda(8)
    # e cai, devagar
    P.acordes('vn2 va vc','Dm Bb Gm C',.36,c=58,d=(1,.55));P.toca('vn1','F5.3 E5.1|D5.4|Bb4.2 D5.2|C5.4',.4,d=(1,.55));P.toca('cb','D2.4|Bb1.4|G1.4|C2.4',.34,d=(1,.6));P.toca('corof','A4.4|F4.4|G4.4|G4.4',.3,d=(1,.3));P.anda(4)
    P.toca('solo','A4.4|D5.3 F5.1|G5.2 F5.1 C5.1|F5.4',.5,d=(1,.8));P.acordes('vn2 va vc','F Bb C F',.24,c=58,d=(1,.7));P.toca('cb','F2.4|Bb1.4|C2.4|F2.4',.24);P.arpejo('harpa','F Bb C F','r 1 2 3 4 3 2 1',30,c=60);P.rit.append((P.t+10,P.t+16,.25));P.anda(4);P.anda(1);return P
if __name__=='__main__':
    out=os.environ.get('SAIDA') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../musicas/pecas');os.makedirs(out,exist_ok=True)
    for k in sys.argv[1:] or D:D[k]().grava(os.path.join(out,k),kb=128)
