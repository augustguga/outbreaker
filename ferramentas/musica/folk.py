"""Grava os instrumentos dos 60 arranjos (musicas/folk.mp3) e o indice js/amostras3.js. Mesmo formato de amostras.py"""
import json,os,subprocess,numpy as np
from estudio import *
I.update(cravo=(0,6,.8,'p'),pizz=(0,45,.8,'p'),tremolo=(0,44,.8,'s'),peso=(0,30,.8,'s'),abafa=(0,28,.8,'p'),koto=(0,107,.8,'p'),shamisen=(0,106,.8,'p'),kalimba=(0,108,.8,'p'),pan=(0,75,.8,'s'),shaku=(0,77,.8,'s'),assobio=(0,78,.8,'s'),ocarina=(0,79,.8,'s'),fagote=(0,70,.8,'s'),trombone=(0,57,.8,'s'),marimba=(0,12,.9,'p'),sitar=(0,104,.8,'p'),violino=(0,40,.8,'s'),serrote=(0,100,.7,'s'),caixinha=(0,10,.8,'p'))
# instrumento: (grave, agudo, passo, segundos)
L=dict(cravo=(48,79,6,1.6),pizz=(43,80,7,.8),tremolo=(48,80,6,3.6),peso=(38,60,5,2.6),abafa=(38,60,7,.5),koto=(50,82,6,1.8),shamisen=(48,76,6,1.3),kalimba=(57,87,7,1.2),pan=(57,82,6,2.0),shaku=(57,82,6,2.4),assobio=(62,87,7,2.2),ocarina=(60,82,6,2.0),fagote=(36,63,6,2.2),trombone=(38,66,6,2.4),marimba=(45,82,7,1.1),sitar=(48,76,6,2.0),violino=(56,86,6,2.4),caixinha=(64,90,8,1.6))
P_=[('bateria',36,.5),('bateria',38,.4),('bateria',76,.25),('bateria',77,.25),('bateria',67,.5),('bateria',83,.6),('bateria',62,.3),('bateria',64,.5),('bateria',75,.2),('bateria',58,1.0),('bateria',73,.3),('bateria',46,.5),('bateria',51,1.4),('bateria',84,1.6)]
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
    x=nota1(k,m,d);x*=.7/np.abs(x).max();IX.setdefault('kit',[]).append([m,round(t,4),d]);out+=[x,np.zeros(int(.06*SR))];t+=(len(x)+int(.06*SR))/SR
y=np.concatenate(out);R='../../';y.astype(np.float32).tofile('/tmp/b3.f32')
subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/b3.f32','-c:a','libmp3lame','-b:a','64k',R+'musicas/folk.mp3'])
open(R+'js/amostras3.js','w').write("'use strict';\n// feito por ferramentas/musica/folk.py: [nota, inicio, duracao]. Estalo em 0.2 s para acertar o relogio\nconst AMO3="+json.dumps(IX,separators=(',',':'))+";\nif(typeof module!='undefined')module.exports={AMO3};\n");print(round(t,1),'s',os.path.getsize(R+'musicas/folk.mp3')//1024,'KB',{k:len(v) for k,v in IX.items()})
