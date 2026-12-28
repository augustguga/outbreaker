"""Grava as notas soltas que o jogo toca ao vivo (musicas/banda.mp3) e o indice js/amostras.js"""
import json,os,subprocess,numpy as np
from estudio import *
L=dict(nylon=(40,78,4,2.2),bandolim=(55,86,4,1.3),rabeca=(52,86,4,2.4),acordeao=(48,82,4,2.4),flauta=(60,90,4,2.2),contra=(26,52,4,1.7),dulcimer=(52,82,4,1.9),oohs=(45,72,4,2.6),rhodes=(44,78,4,2.4))
P_=[('bumbo',43,.9),('bumbo',45,.7),('bumbo',47,.6),('taiko',41,1.2),('bateria',36,.5),('bateria',40,.4),('bateria',54,.4),('bateria',39,.4),('vassoura',38,.4),('vassoura',42,.25)]
s=sint();out=[np.zeros(int(.2*SR))];t=.2;IX={}
c=np.zeros(int(.3*SR));c[:12]=.9;out.append(c);t+=.3
def nota1(inst,m,d):
    bk,pr,_,tp=I[inst];s.sounds_off(0);s.program_select(0,s.id,bk,pr,tp=='d');s.control_change(0,7,110);s.control_change(0,11,118);s.noteon(0,m,92)
    a=np.frombuffer(bytes(s.generate(int(SR*d))),np.float32).reshape(-1,2).mean(1).copy();s.sounds_off(0)
    q=np.abs(a)>np.abs(a).max()*.02;i=max(0,int(np.argmax(q))-40);a=np.concatenate([a[i:],np.zeros(i)]);n=int(.05*SR);a[-n:]*=np.linspace(1,0,n);return a
for k,(a,b,p,d) in L.items():
    N=[(m,nota1(k,m,d)) for m in range(a,b,p)];r=np.mean([np.sqrt((x[:int(.6*SR)]**2).mean()) for _,x in N])
    for m,x in N:
        x=x*(.11/(.5*r+.5*np.sqrt((x[:int(.6*SR)]**2).mean())));x=np.tanh(x*1.0);IX.setdefault(k,[]).append([m,round(t,4),d]);out+=[x,np.zeros(int(.06*SR))];t+=(len(x)+int(.06*SR))/SR
for k,m,d in P_:
    x=nota1(k,m,d);x*=.7/np.abs(x).max();IX.setdefault(k,[]).append([m,round(t,4),d]);out+=[x,np.zeros(int(.06*SR))];t+=(len(x)+int(.06*SR))/SR
y=np.concatenate(out);R='../../';y.astype(np.float32).tofile('/tmp/b.f32')
subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/b.f32','-c:a','libmp3lame','-b:a','80k',R+'musicas/banda.mp3'])
open(R+'js/amostras.js','w').write("'use strict';\n// feito por ferramentas/musica/amostras.py: [nota, inicio, duracao]. Ha um estalo em 0.2 s para acertar o relogio\nconst AMO="+json.dumps(IX,separators=(',',':'))+";\nif(typeof module!='undefined')module.exports={AMO};\n");print(round(t,1),'s',os.path.getsize(R+'musicas/banda.mp3')//1024,'KB')
