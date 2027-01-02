'use strict';
/* ================= DELIRIO: o mundo atras do monstro enlouquece =================
   Roda dentro da pelicula (js/m3luz.js), por ponto da tela, com a profundidade: so o que esta atras dele entorta e pinta.
   O monstro, voce e as notas ficam nitidos. Tambem desenha no chao, em volta dele.
   Modos: 1 espiral (HYPNOGOAT), 2 garganta (ECHOMAW), 3 tendoes (DRUMHIDE), 4 eclipse de asas (CARNIPTERA), 5 tubos (DIRGEPIPE), 6 caleidoscopio (os outros, so na furia). */
M3.DELIRIO={modo:{hypnogoat:1,gorge:2,flayling:3,carniptera:4,dread:5},
 un:X=>({dm:{value:0},da:{value:0},dg:{value:0},dp:{value:0},dt:{value:0},df:{value:0},dd0:{value:9},dc:{value:new X.Vector2(.5,.5)},dw:{value:new X.Vector3()},d1:{value:new X.Color()},d2:{value:new X.Color()},d3:{value:new X.Color()}}),
 glsl:`uniform float dm,da,dg,dp,dt,df,dd0;uniform vec2 dc;uniform vec3 dw,d1,d2,d3;
vec2 gira(vec2 v,float a){float s=sin(a),c=cos(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
/* p: centro 0; 1 = altura da tela. x: desenho principal, y: segundo, z: escuro */
vec3 desenho(vec2 p){float r=length(p)+1e-4,a=atan(p.y,p.x);
 if(dm<1.5){float l=log(r+.02),e=sin(a*2.+l*6.2-dt*2.1),g=sin(a*3.-l*4.4+dt*3.1);return vec3(smoothstep(-.12,.16,e),smoothstep(.5,.72,g)*(.2+.8*df),smoothstep(.16,-.12,e)*.6);}
 if(dm<2.5){float z=-log(r+.03)*3.4-dt*.9-.25*dp,k=fract(z),d=abs(sin(a*9.+floor(z)*1.7));return vec3(smoothstep(.35,.05,k+.34*d),smoothstep(.1,.0,abs(k-.62))*.7,smoothstep(.45,.95,k)*.7);}
 if(dm<3.5){float w=.055*sin(r*34.-dt*17.)*(.3+dp),s=pow(abs(cos((a+w)*7.)),26.),f=pow(abs(cos((a-w*1.6)*11.+1.)),46.);return vec3(s*(.55+.7*dp),f*.8,smoothstep(.2,1.,r)*.45);}
 if(dm<4.5){vec2 q=vec2(abs(p.x),p.y);float co=smoothstep(.56,.5,abs(r-.27))*.0+exp(-abs(r-.30)*13.),ra=pow(.5+.5*sin(a*14.+n(vec2(a*3.,dt*.6))*5.),3.)*exp(-max(r-.3,0.)*2.1)*step(.3,r);vec2 o=q-vec2(.62,.06);float oa=length(o*vec2(1.,1.35)),an=smoothstep(.03,.0,abs(oa-.17-.012*dp))+smoothstep(.02,.0,abs(oa-.10))+smoothstep(.05,.0,oa-.03);float ve=smoothstep(.06,.0,abs(fract(atan(o.y,o.x)*4.+r*3.)-.5)-.02)*smoothstep(.9,.25,oa)*.35;return vec3(co+ra*(.5+.5*dp),an+ve,smoothstep(.3,.26,r)+smoothstep(.5,1.3,r)*.4);}
 if(dm<5.5){float x=p.x*15.,i=floor(x),f=abs(fract(x)-.5),h0=.18+.55*h(vec2(i,3.))+.16*sin(dt*1.3+i*1.9)+.14*dp,t=smoothstep(.42,.30,f)*smoothstep(h0+.05,h0-.08,abs(p.y+.02));return vec3(t*(.35+.65*smoothstep(.34,.0,f)),smoothstep(.05,.0,abs(abs(p.y+.02)-h0))*smoothstep(.42,.3,f),.35);}
 float m=6.2831853/10.,b=abs(mod(a+dt*.18,m)-m*.5);vec2 q=vec2(cos(b),sin(b))*r;float k=n(q*6.5-vec2(dt*.5,0.)),l=n(q*13.+vec2(0.,dt*.7));return vec3(smoothstep(.56,.74,k),smoothstep(.66,.84,l)*.8,smoothstep(.5,.2,k)*.3);}`,
 corpo:`
 /* ---- delirio ---- */float at2=0.;
 if(da>.004||dg>.004){vec4 q0=pi*vec4(u*2.-1.,z*2.-1.,1.);q0.xyz/=q0.w;float l0=length(q0.xyz-cp);vec2 pc=(u-dc)*vec2(as,1.);float atras=z>.99995?1.:smoothstep(dd0+.9,dd0+2.4,l0);
  if(atras>0.&&da>.004){float r=length(pc),tw=(dm<1.5?.85:dm<2.5?.0:.22)*da*exp(-r*1.5)*sin(dt*.55+r*3.),zo=dm<2.5&&dm>1.5?.09*da*sin(dt*2.+r*9.):0.;vec2 v=gira(pc*(1.+zo),tw)/vec2(as,1.)+dc;v=clamp(v,.002,.998);float zv=texture2D(tz,v).r;if(dz(zv)>dd0*.96)c=mix(c,texture2D(tc,v).rgb,atras);
   vec3 k=desenho(pc);float y0=dot(c,vec3(.3,.6,.1)),b0=da*atras,lim=smoothstep(1.35,.35,r);/* o lugar continua la: a tinta pega na luz e na forma dele */
   at2=atras*min(1.,da*1.2);float y1=clamp(pow(y0,1.35)*1.1,0.,1.);vec3 noite=mix(d3*.10,mix(d3,d1,.6)*.40,y1);c=mix(c,noite,min(1.,b0*1.15));c*=1.-b0*k.z*.55;c+=(d1*k.x*(.13+.42*y1+.13*dp)+d2*k.y*(.07+.3*y1+.09*dp))*b0*(.35+.65*lim);}
  if(dg>.004&&z<.99995){vec2 w=q0.xz-dw.xz;float R=length(w),no=smoothstep(.42,.12,abs(q0.y-dw.y))*smoothstep(8.5,1.,R)*smoothstep(.25,1.,R);if(no>0.){vec3 k=desenho(dm>4.5&&dm<5.5?vec2(R*.12,.1):w*.14);c=mix(c,c*(1.-.5*k.z)+(d1*k.x+d2*k.y)*(.10+.12*dp+.3*dot(c,vec3(.33))),dg*no);}}
 }
`};
/* chamado a cada quadro da luta (js/m3luta.js). o: q show ou nulo, k chave, cor, pm pe do monstro, hm altura, C camera, pul batida, forte, fase 0..1, tr transformacao, o hipnose 0..1 */
M3.delira=(dt,t,o)=>{const U=M3.U;if(!U||!U.dm)return;const L=M3.DELIRIO,S=L.S||(L.S={a:0,g:0,f:0});if(!o){S.a=S.g=S.f=0;U.da.value=U.dg.value=0;return}
 const m=L.modo[o.k]||6,sh=m<6,Q=PF.tremor?1:.35,forca=PF.psico??1,al=sh?Math.min(1,.62+.3*o.o+.2*o.forte+.3*o.fase):Math.min(.85,(o.r>=2?.5:o.r==1?.3:.2)+.45*o.fase+.2*o.forte),k=1-Math.exp(-dt*1.6);
 S.a+=((o.ko?0:al)*forca-S.a)*k;S.g+=((o.ko?0:sh?.75:al)*forca-S.g)*k;S.f+=((o.tr?1:.0)-S.f)*k;S.t=(S.t||0)+dt*(1+.9*S.f+(o.reto?-.7:0))*(.4+.6*Q);
 const v=L.v||(L.v=new M3.K.X.Vector3());v.set(o.pm[0],o.pm[1]+o.hm*.66,o.pm[2]);U.dd0.value=o.C.position.distanceTo(v);v.project(o.C);U.dc.value.set(v.x*.5+.5,v.y*.5+.5);U.dw.value.set(...o.pm);U.dm.value=m;U.da.value=S.a;U.dg.value=S.g;U.dt.value=S.t;U.dp.value=o.pul*(.4+.6*Q);U.df.value=S.f;const c=L.cor[o.k]||[o.cor[0],o.cor[1],'#0a0612'];U.d1.value.set(c[0]);U.d2.value.set(c[1]);U.d3.value.set(c[2])};
M3.DELIRIO.cor={hypnogoat:['#ff1f48','#22e8c0','#3a0458'],gorge:['#a8c020','#ff5a30','#16240a'],flayling:['#ff2410','#ffb070','#2a0204'],carniptera:['#ff8a1e','#ffd890','#1c0402'],dread:['#1ec8a8','#b8ffe8','#04141c']};
