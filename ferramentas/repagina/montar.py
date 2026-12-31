# monta tudo a partir das folhas em fontes/: icones, atlas do acampamento e do mapa, instrumentos e fundos de luta
import re,json,colorsys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
from recorta import pecas,A
R=A+'/../..'
def hsv(p): 
    a=np.asarray(p).astype(np.float32);h=np.asarray(Image.fromarray(a[...,:3].astype(np.uint8)).convert('HSV')).astype(np.float32);return a,h
def sombra(p,agua=.42):
    """sombra pintada em cima do magenta vira sombra de verdade; fumaca rosa vira cinza"""
    a,h=hsv(p);H,S,V=h[...,0],h[...,1],h[...,2]           # 0..255; magenta ~ 200-222
    r,g,b=a[...,0],a[...,1],a[...,2]
    mg=(H>196)&(H<236)&(S>95)&(np.abs(r-b)<75)&(g<np.minimum(r,b)*.62)
    esc=mg&(V<215)&(V>70);cla=mg&~esc&(V>=215)
    a[esc,:3]=(14,8,20);a[esc,3]=255*agua
    cz=(H>190)&(H<250)&(V>=150)&(S>40)&~esc
    m=a[...,:3].mean(-1)
    a[cz,0]=m[cz]*.8;a[cz,1]=m[cz]*.78;a[cz,2]=m[cz]*.86;a[cz,3]*=.6
    return Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
def tom(p,dh=0,s=1,v=1,s0=0):
    a,h=hsv(p);h=h.copy();h[...,0]=(h[...,0]+dh*255/360)%256;h[...,1]=(h[...,1]*s+s0*(h[...,2]>40)).clip(0,255);h[...,2]=(h[...,2]*v).clip(0,255)
    o=np.asarray(Image.fromarray(h.astype(np.uint8),'HSV').convert('RGB'));return Image.fromarray(np.dstack([o,a[...,3].astype(np.uint8)]),'RGBA')
def justa(p):
    a=np.asarray(p);ys,xs=np.where(a[...,3]>24);return p.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
def tira(p,f): # apaga onde f(x,y,a) e verdade
    a=np.asarray(p).copy();y,x=np.mgrid[:a.shape[0],:a.shape[1]];a[f(x,y,a.astype(np.int32))]=0;return justa(Image.fromarray(a,'RGBA'))
def prateleira(D,W,pad=2):
    X=Y=pad;h=0;P={}
    for k,p in sorted(D.items(),key=lambda t:-t[1].height):
        if X+p.width+pad>W: X=pad;Y+=h+pad;h=0
        P[k]=[X,Y,p.width,p.height];X+=p.width+pad;h=max(h,p.height)
    im=Image.new('RGBA',(W,Y+h+pad))
    for k,(x,y,_,_) in P.items(): im.alpha_composite(D[k],(x,y))
    return im,P
re_,it,cp,ca,mp,ex=[pecas(n) for n in('recursos','itens','camp','carrocas','mapa','extras')]
cp=[justa(sombra(p)) for p in cp];ca=[justa(p) for p in ca]
# ---- instrumentos: a folha saiu com pecas grudadas, aqui elas se separam
i0=pecas('instrumentos',2,500)
def meio(p,eixo):
    a=np.asarray(p)[...,3]>60;c=a.sum(eixo);n=len(c);j=int(n*.35)+int(np.argmin(c[int(n*.35):int(n*.65)]))
    return [justa(p.crop((0,0,p.width,j) if eixo==1 else (0,0,j,p.height))),justa(p.crop((0,j,p.width,p.height) if eixo==1 else (j,0,p.width,p.height)))]
if __name__=='__main__':
    import sys
    if 'ver' in sys.argv:
        from PIL import ImageDraw
        c=Image.new('RGBA',(1400,1000),(92,120,80,255));d=ImageDraw.Draw(c)
        L=cp+ca+i0
        for i,p in enumerate(L):
            q=p.copy();q.thumbnail((130,175));c.alpha_composite(q,(i%10*140,i//10*195+14));d.text((i%10*140,i//10*195),f'{i} {p.size}',fill='white')
        c.save('/tmp/ver.png');print(len(cp),len(ca),len(i0))

    g=lambda k:i0[k]
    # numeracao de i0: 0-5 guitarras, 6-11 violoes, 13-16 ukuleles, 17 tambor, 18-22 baterias (12 e a beirada da folha)
    musgo=tira(g(9),lambda x,y,a:x>94)
    kit=lambda p:justa(sombra(p,.0))
    INST={'g0':g(0),'g1':tom(g(1),0,.35,1),'g2':g(2),'g3':tom(g(4),-18,.85,.9),'g4':tom(g(5),40,.8,.9),
     'a0':g(6),'a1':g(7),'a2':tom(g(7),6,.55,.8),'a3':g(8),'a4':g(10),
     'u0':g(13),'u1':tom(g(15),-24,.62,1),'u2':g(16),'u3':tom(g(14),-110,.55,.72),
     'd0':kit(g(18)),'d1':tom(g(22),-32,.75,.85),'d2':kit(g(20)),'d3':tom(kit(g(21)),170,.22,.95),'d4':g(22)}
    im,PI=prateleira(INST,640);im.save(f'{R}/assets/ui/instrumentos.webp',quality=92,method=6)
    # ---- mapa e acampamento
    M={'bau':cp[0],'tronco':cp[1],'estacas':cp[2],'palco':cp[3],'lampiao':cp[4],'brasas':cp[5],'ruina':cp[6],'tenda':cp[7],'fogo':cp[8],'panela':cp[9],'saco':cp[10],'bigorna':cp[11],
     'carr1':ca[0],'carr2':ca[1],'carr3':ca[2],'tenda2':ca[3],'barricada':ca[4],'mural':ca[5],'musgo':mp[6],'penhasco':mp[7],'seca':mp[3]}
    # magenta que ficou preso entre galhos
    def galho(p):
        a,h=hsv(p);q=(h[...,0]>200)&(h[...,0]<240)&(h[...,1]>120)&(h[...,2]>110);a[q]=0;return Image.fromarray(a.astype(np.uint8),'RGBA')
    M['seca']=galho(M['seca'])
    # a poca de luz rosa do lampiao nao existe de dia
    M['lampiao']=tira(M['lampiao'],lambda x,y,a:(y>138)&(x>34))
    # ---- segunda rodada: moveis que eram desenho de codigo e enfeites do chao
    m1,m2,e1,e2=[[justa(p) for p in pecas(n)] for n in('moveis','moveis2','enfeites','enfeites2')]
    def solta(p):
        a,h=hsv(p);q=(h[...,0]>196)&(h[...,0]<242)&(h[...,1]>85);cl=q&(h[...,2]>105);es=q&~cl;a[cl]=0;a[es,:3]=(22,14,28);return justa(Image.fromarray(a.astype(np.uint8),'RGBA'))
    print('pecas',len(m1),len(m2),len(e1),len(e2))
    def linha(p): # a linha da vara saiu rosa: vira fio de verdade
        a,h=hsv(p);q=((h[...,0]>196)|(h[...,0]<3))&(h[...,1]>85)&(h[...,2]>60);a[q]=0;x=np.arange(a.shape[1])[None];y=np.arange(a.shape[0])[:,None]
        q=(x>=17)&(x<20)&(y>4)&(y<101);a[q]=(214,208,196,255);return justa(tom(Image.fromarray(a.astype(np.uint8),'RGBA'),0,1,1.3))
    mv={i:solta(p) for i,p in enumerate(m1)};mw={i:(p if i==6 else linha(p) if i==0 else solta(p)) for i,p in enumerate(m2)}
    M.update({'m26':mv[4],'m50':mv[10],'m51':mv[11],'m53':mv[12],'m55':mv[13],'m56':mv[14],'m58':mv[15],'m62':mv[16],'m64':mv[17],'m65':mv[18],'m68':mw[5],'m69':mw[6],'m70':mw[7],'m71':mw[8]})
    E1=dict(flor=0,sino=1,samamb=2,cranfungo=3,espinho=4,costela=5,espada=6,cranio=7,ossos=8,roda=9,olho=10,tentac=11,dentes=12,mao=13,gelo=14,junco=16,corvo=18);E2=dict(vela=0,tora=1,pedras=2,luz=3,gelocr=4,arbneve=5,maoesp=6,rocneve=7,ovo=8,olhos=9,coracao=10,florboca=11,chifre=12,cruz=13,urna=14,gaiola=15)
    M.update({'e_'+k:solta(e1[i]) for k,i in E1.items()});M.update({'e_'+k:solta(e2[i]) for k,i in E2.items()})
    im,PM=prateleira(M,1600);im.save(f'{R}/assets/acampamento.webp',quality=92,method=6);print(im.size)
    open(f'{R}/js/atlas3.js','w').write("'use strict';\n// feito por ferramentas/repagina/montar.py: [x, y, largura, altura]\nconst ATQ="+json.dumps(PM,separators=(',',':'))+",ATI="+json.dumps(PI,separators=(',',':'))+";\n")
    # ---- icones
    js=open(f'{R}/js/telas.js').read();K=json.loads(re.search(r'const ICN=(\[.*?\])',js).group(1))
    V=Image.open(A+'/icones_v37.webp').convert('RGBA')
    gira=lambda p:justa(p.resize((p.width*2,p.height*2),3).rotate(-42,expand=True,resample=3))
    NI={'carne':re_[0],'baga':re_[1],'cogumelo':re_[2],'junco':re_[3],'ambar':re_[4],'areia':re_[5],'cobre':re_[6],'ferro':re_[7],'carvao':re_[8],'barra_cobre':tom(re_[9],-12,.92,.9),'barra_ferro':re_[10],'aco':re_[11],'cristal':re_[12],'gelo':re_[13],'resina':re_[14],'sangue_lunar':re_[16],'tecido':re_[17],'madeira':re_[18],'corda':re_[20],'couro':re_[21],'osso':re_[23],
     'fibra':ex[4],'pedra':ex[10],'vidro':ex[14],'o72':ex[18],
     'ensopado':it[0],'sopa':it[1],'cha':it[2],'pocao':it[4],'tonico':it[5],'tocha':it[7],'fumaca':it[9],'isca':it[10],'caixinha':it[11],'colofonia':it[13],'t:machado':it[14],'t:picareta':it[15],'t:faca':it[16],'prego':it[17],'baquetas':it[18],'moedas':it[19],'manto':it[20],'amuleto':it[21],'mochila':it[22],'mapa':it[23],'caderno':it[24],'partitura':it[25],
     'o54':cp[0],'o59':cp[1],'o57':cp[2],'o61':cp[3],'o23':M['lampiao'],'o24':cp[8],'o52':cp[9],'o191':cp[10],'o27':cp[11],
     'guitarra':gira(INST['g0']),'violao':gira(INST['a0']),'ukulele':gira(INST['u0'])}
    NI['oleo']=tom(it[6],-32,1,1.25);NI['folhas']=ex[3]
    NI.update({'o20':mv[0],'o21':mv[1],'o22':mv[2],'o26':mv[4],'o50':mv[10],'o51':mv[11],'o53':mv[12],'o55':mv[13],'o56':mv[14],'o58':mv[15],'o62':mv[16],'o64':mv[17],'o65':mv[18],'o68':mw[5],'o69':mw[6],'o70':mw[7],'o71':mw[8],'g7':mw[10],'g11':mw[11],'r1':mw[12],'r2':mw[13],'t:martelo':mw[1],'bandagem':mw[2],'assado':mw[3],'livro':mw[4],'vara':mw[0]})
    # no quadradinho escuro da mochila as pecas de ferro e madeira escura precisam de mais luz
    for k,v in dict(o54=1.3,o59=1.45,o57=1.55,o61=1.35,o52=1.35,o27=1.4,o191=1.2,prego=1.7,barra_ferro=1.45,carvao=1.3,ferro=1.25,manto=1.35,fumaca=1.25,o20=1.3,o21=1.25,o22=1.25,o50=1.35,o51=1.35,o53=1.2,o26=1.2,o58=1.4,o64=1.25,o55=1.2,o56=1.25,o62=1.6,o65=1.2,o71=1.5).items(): NI[k]=tom(NI[k],0,.4 if k=='prego' else .9,v)
    for k in('aco','t:faca','o191','oleo','folhas','vara'):
        if k not in K:K.append(k)
    F=Image.new('RGBA',(1152,96*((len(K)+11)//12)))
    for i,k in enumerate(K):
        X,Y=i%12*96,i//12*96
        if k in NI:
            p=NI[k];z=min(90/p.width,90/p.height);q=p.resize((max(1,round(p.width*z)),max(1,round(p.height*z))),Image.LANCZOS)
            F.alpha_composite(q,(X+(96-q.width)//2,Y+(96-q.height)//2))
        else: F.alpha_composite(V.crop((X,Y,X+96,Y+96)),(X,Y))
    F.save(f'{R}/assets/ui/icones.webp',quality=92,method=6)
    js=re.sub(r'const ICN=\[.*?\]',lambda m:'const ICN='+json.dumps(K,separators=(',',':')),js,1);open(f'{R}/js/telas.js','w').write(js)
    print('icones novos',len(NI),'de',len(K),'| ficaram:',[k for k in K if k not in NI])
    # ---- fundos
    for n in('caravana','sotao','orgao','barriga','floresta','pantano','ossario','neve','carmesim','fungos','cripta','cortume'):
        p=Image.open(f'{A}/fontes/{n}.jpg').convert('RGB');w,h=p.size
        if n=='ossario':  # rabisco no canto
            p.paste(p.crop((w-150,h-20,w-90,h)),(w-60,h-20))
        p=p.crop((3,3,w-3,h-3));al=900 if n=='caravana' else 830  # nas lutas a pista cobre o pe da imagem: a cena sobe e o chao continua espelhado
        p=p.resize((1600,al),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,70,2))
        if al<900:
            q=Image.new('RGB',(1600,900));q.paste(p,(0,0));q.paste(p.crop((0,al-70,1600,al)).transpose(Image.FLIP_TOP_BOTTOM),(0,al));p=q
        p.save(f'{R}/assets/fundos/{n}.webp',quality=84,method=6)
