"""Grava a orquestra dos chefes (musicas/orquestra.mp3) e o indice js/amostras2.js. Mesmo formato de amostras.py"""
import json,os,subprocess,numpy as np
from estudio import *
I.update(gaita=(0,109,.6,'s'),charamela=(0,111,.6,'s'),tuba=(0,58,.8,'s'))
# instrumento: (grave, agudo, passo, segundos)
L=dict(cello=(36,64,5,4.3),cordas=(50,80,6,4.3),coro=(50,76,5,4.3),trompa=(43,71,5,3.4),orgao=(36,78,7,4.3),gaita=(57,77,5,3.2),oboe=(60,82,5,2.6),harpa=(45,86,6,2.2),sinos=(50,75,6,3.4),celesta=(69,91,7,1.8),clarinete=(52,76,6,2.6))
P_=[('timpano',38,2.0),('timpano',45,1.8),('taiko',41,1.3),('taiko',45,1.0),('orq',38,.5),('orq',57,2.6),('bateria',49,2.4)]
s=sint();out=[np.zeros(int(.2*SR))];t=.2;IX={};c=np.zeros(int(.3*SR));c[:12]=.9;out.append(c);t+=.3
def nota1(inst,m,d):
    bk,pr,_,tp=I[inst];s.sounds_off(0);s.program_select(0,s.id,bk,pr,tp=='d');s.control_change(0,7,110);s.control_change(0,11,118);s.noteon(0,m,96)
    a=np.frombuffer(bytes(s.generate(int(SR*d))),np.float32).reshape(-1,2).mean(1).copy();s.sounds_off(0)
    q=np.abs(a)>np.abs(a).max()*.02;i=max(0,int(np.argmax(q))-40);a=np.concatenate([a[i:],np.zeros(i)]);n=int(.05*SR);a[-n:]*=np.linspace(1,0,n);return a
for k,(a,b,p,d) in L.items():
    N=[(m,nota1(k,m,d)) for m in range(a,b,p)];f=lambda x:np.sqrt((x[:int(1.0*SR)]**2).mean());r=np.mean([f(x) for _,x in N])
    for m,x in N:
        x=np.tanh(x*(.11/(.5*r+.5*f(x))));IX.setdefault(k,[]).append([m,round(t,4),d]);out+=[x,np.zeros(int(.06*SR))];t+=(len(x)+int(.06*SR))/SR
for k,m,d in P_:
    x=nota1(k,m,d);x*=.7/np.abs(x).max();IX.setdefault(k+'2' if k in('taiko','bateria') else k,[]).append([m,round(t,4),d]);out+=[x,np.zeros(int(.06*SR))];t+=(len(x)+int(.06*SR))/SR
y=np.concatenate(out);R='../../';y.astype(np.float32).tofile('/tmp/b.f32')
subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/b.f32','-c:a','libmp3lame','-b:a','72k',R+'musicas/orquestra.mp3'])
open(R+'js/amostras2.js','w').write("'use strict';\n// feito por ferramentas/musica/orquestra.py: [nota, inicio, duracao]. Estalo em 0.2 s para acertar o relogio\nconst AMO2="+json.dumps(IX,separators=(',',':'))+";\nif(typeof module!='undefined')module.exports={AMO2};\n");print(round(t,1),'s',os.path.getsize(R+'musicas/orquestra.mp3')//1024,'KB',{k:len(v) for k,v in IX.items()})
