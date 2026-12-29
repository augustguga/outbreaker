# chao do mundo aberto: python3 ferramentas/cidade/chao.py  -> assets/chao.webp (3 x 2 quadros de 768 px = 256 unidades, sem emenda)
import cv2,numpy as np
r=np.random.default_rng(7);N=768
def ruido(esc,s):# ruido suave que emenda nas quatro bordas
    q=np.random.default_rng(s).random((esc,esc)).astype(np.float32);q=np.tile(q,(3,3));q=cv2.resize(q,(N*3,N*3),interpolation=cv2.INTER_CUBIC);return q[N:2*N,N:2*N]
def norma(a):return np.clip((a-a.min())/(a.max()-a.min()),0,1)
def grama():
    n=norma(ruido(5,1)*.5+ruido(11,2)*.32+ruido(26,3)*.18)[...,None];esc=np.array([38,58,30.]);cla=np.array([62,108,66.]);o=esc*(1-n)+cla*n;o+=(ruido(190,4)[...,None]-.5)*12
    E=2;im=cv2.resize(o.astype(np.float32),None,fx=E,fy=E);M=N*E;cor=lambda t,v:tuple(float(c) for c in (np.array(esc)*(1-t)+np.array([74,146,96.])*t)*v)
    n2=n[...,0];pts=[]
    for _ in range(5200):pts.append((r.random()*N,r.random()*N))
    pts.sort(key=lambda p:p[1])
    for X,Y in pts:
        d=n2[int(Y),int(X)];
        if r.random()>.35+d*.75:continue
        for k in range(r.integers(1,4)):
            l=r.uniform(6,15);k0=r.uniform(-5,5);x0=X+r.uniform(-4,4);t=np.clip(d*.8+r.uniform(-.25,.35),0,1);c=cor(t,r.uniform(.72,1.12));P=np.array([[x0+k0*(q**2),Y-l*q] for q in np.linspace(0,1,6)])
            for ox in(-N,0,N):
                for oy in(-N,0,N):
                    if -20<x0+ox<N+20 and -20<Y+oy<N+20:
                        Q=np.round((P+[ox,oy])*E*8).astype(np.int32);cv2.polylines(im,[Q+[8,10]],False,(22,34,18),3,cv2.LINE_AA,3);cv2.polylines(im,[Q],False,c,2,cv2.LINE_AA,3)
    return cv2.resize(im,(N,N),interpolation=cv2.INTER_AREA)
T=cv2.imread('assets/tex.webp').astype(np.float32)
def solta(x,y,s,grad):# tres copias deslocadas e espelhadas da textura, trocadas por manchas: a repeticao some
    t=cv2.resize(T[y:y+256,x:x+256],(192,192),interpolation=cv2.INTER_AREA);cam=[np.tile(t,(4,4,1)),np.tile(np.roll(t[:,::-1],(71,40),(0,1)),(4,4,1)),np.tile(np.roll(t,(113,97),(0,1)),(4,4,1))];o=cam[0]
    for i in(1,2):
        m=np.clip((ruido(7,s+i)*.7+ruido(31,s+9+i)*.3-.5)*14+.5,0,1)[...,None];o=o*(1-m)+cam[i]*m
    o=o*(.86+.28*norma(ruido(4,s+20)*.6+ruido(9,s+21)*.4))[...,None];g=o.mean(2,keepdims=True);return (g+(o-g)*grad[0])*np.array(grad[1][::-1])
Q=[grama(),solta(256,0,30,(.82,(1.0,1.02,.92))),solta(512,0,50,(1,(.98,1.03,.9))),solta(768,0,70,(1,(1,.98,.93))),solta(256,256,90,(.9,(1,1,1))),solta(0,256,110,(.95,(1,1,1)))]
o=np.vstack([np.hstack(Q[:3]),np.hstack(Q[3:])]);cv2.imwrite('assets/chao.webp',np.clip(o,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80]);cv2.imwrite('/tmp/sh/chao.png',np.clip(o,0,255).astype(np.uint8)[::2,::2])
