'use strict';
/* ================= CEU, TEMPO E LUZ =================
   Cada dia tem o seu por do sol e cada noite o seu ceu, tirados do dia e da semente do mundo: quem joga junto ve o mesmo.
   Aqui vivem o ceu (sol, lua com fases, estrelas, via lactea, auroras, redemoinho da Lua de Sangue, raio, arco-iris), a chuva em riscos e os raios de luz entre as arvores. */
const PORES=[['#3a4a80','#b8805e','#e8b060','#6a4a50','#ffd89a',[1,.62,.28]],['#2c2478','#8a42a0','#dc6480','#3e2c66','#ff8c96',[1,.46,.38]],['#201c4c','#7c2a48','#e06030','#3c1e34','#ff8c48',[1,.38,.16]],['#223e90','#7862b8','#cc7c98','#4a3e80','#ffb4c4',[1,.54,.52]]];
/* noites: zenite, meio, horizonte, nuvem, borda da nuvem | aurora (forca, cor baixa, cor alta) | via lactea */
const NOITES=[{k:'estrelas',c:['#04061c','#0c1a44','#1c3350','#0a1230','#4a6a98'],a:0,v:1},{k:'verde',c:['#050822','#0c1c40','#173c48','#0a1230','#3a7a78'],a:1,b:[.10,.95,.50],t:[.05,.45,.75],v:.45},{k:'violeta',c:['#0a0830','#1e1460','#2a2c68','#120c3c','#6a5ac0'],a:1.15,b:[.25,.85,.95],t:[.42,.22,1],v:.5},{k:'azul',c:['#03072a','#08205a','#123a5e','#081438','#3a78b0'],a:1.2,b:[.10,.85,.80],t:[.08,.28,1],v:.6},{k:'brasa',c:['#0c0a2c','#2a1a50','#4a2c50','#1a1236','#a0607a'],a:1,b:[.95,.62,.22],t:[1,.22,.34],v:.4}];
function ceuDia(dia,semente,bioma){const h=hash2(dia,7,(semente%9973)+41),g=hash2(dia,8,(semente%9973)+41),p=hash2(dia,9,(semente%9973)+41);let n=h<.36?0:h<.54?1:h<.70?2:h<.86?3:4;if(bioma==4&&!n)n=1+Math.floor(g*3);return{por:Math.floor(p*PORES.length),noi:n,cob:.34+g*.26,fase:((dia+2)%8)/8}}
M3.ceuInicia=()=>{const K=M3.K,X=K.X,ceu=K.ceu,M=ceu.material,U=M.uniforms,{sin,cos,PI,min,max,abs,floor,hypot}=Math,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
 const V=(a=0,b=0,c=0)=>new X.Vector3(a,b,c);Object.assign(U,{ab:{value:V()},at:{value:V()},vl:{value:0},fa:{value:.5},vo:{value:0},ra:{value:V()},ar:{value:0},ld:{value:V(0,1,0)},br:{value:1},px:{value:.003},hz:{value:0}});
 M.defines={PASSOS:12};M.fragmentShader=`uniform vec3 ho,me,ze,nu,nl,sol,sc,ab,at,ra,ld;uniform float tp,es,cob,lua,au,vl,fa,vo,ar,px,br;varying vec3 d;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float h3(vec3 p){return h(p.xy+p.z*17.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3)*.15+n(p*8.7)*.08;}
vec3 estrela(vec3 v,float k,float q){vec3 g=v*k,c=floor(g);float a=h3(c+k);if(a>q)return vec3(0.);vec3 o=vec3(h3(c+1.7),h3(c+5.3),h3(c+9.1))*.6+.2;float r=length(normalize(c+o)-v),m=pow(h3(c+3.3),3.);float e=smoothstep(px*(.62+.85*m),px*.25,r)*(.22+1.1*m)*(.72+.28*sin(tp*(1.5+4.*h3(c+2.))+a*900.));vec3 t=mix(vec3(.72,.84,1.),vec3(1.,.82,.66),step(.72,h3(c+6.)));return t*e;}
/* cortina: laminas de ruido empilhadas para cima viram os fios verticais */
vec3 aurora(vec3 v){vec3 s=vec3(0.);float y=max(v.y,.02);for(int i=0;i<PASSOS;i++){float f=(float(i)+fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))/float(PASSOS),k=(.62+f*.62)/(y*1.6+.34);vec2 p=v.xz*k*1.35;p+=.5*vec2(n(p*.9+tp*.021),n(p*.9+7.-tp*.017))-.25;float a=n(p*1.1+vec2(tp*.02,0.)),r=1.-abs(a*2.-1.);r=pow(smoothstep(.80,1.,r),2.)*(.25+.75*n(p*11.+3.));r*=smoothstep(.34,.62,n(p*.42+11.+tp*.006));s+=mix(ab,at,smoothstep(.05,.8,f))*r*pow(1.-f,1.15);}return s/float(PASSOS)*5.2*smoothstep(.02,.24,v.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),a=dot(v,sol);vec3 c=mix(ho,me,smoothstep(0.,.24,y));c=mix(c,ze,smoothstep(.16,.78,y));c*=mix(1.,br,smoothstep(0.,.3,y));
 /* o horizonte pega fogo so do lado do sol */
 float bx=1.-smoothstep(0.,.42,y),la=max(dot(normalize(vec3(v.x,.001,v.z)),normalize(vec3(sol.x,.001,sol.z))),0.);c+=sc*(1.-lua)*(pow(max(a,0.),7.)*.22*bx+pow(la,3.)*bx*bx*.13*(1.-smoothstep(.1,.5,sol.y)));
 vec2 p=v.xz/(y+.16);
 if(es>.01){vec3 e=estrela(v,24.,.16)+estrela(v,52.,.09)*.5;/* via lactea */vec3 ax=normalize(vec3(.55,.42,-.72));float b=dot(v,ax),w=exp(-b*b*14.)*vl*(1.-vo);if(w>.02){vec3 b1=normalize(cross(ax,vec3(0,1,0))),b2=cross(ax,b1);vec2 q=vec2(atan(dot(v,b2),dot(v,b1))*2.6,b*5.);float f=fb(q*1.7+4.),g=fb(q*3.1-2.);c+=w*es*(vec3(.20,.24,.44)*f*f*1.5+vec3(.30,.17,.30)*pow(g,3.)*1.6);e+=estrela(v,92.,.5*w)*.4;}c+=e*es*smoothstep(.02,.3,y)*1.5;
  float k=floor(tp/11.),u=fract(tp/11.)*11.;if(u<.7&&h(vec2(k,3.))>.45){float z=h(vec2(k,1.))*6.28;vec3 o=normalize(vec3(cos(z),.9,sin(z))),q=normalize(vec3(-sin(z),-.5,cos(z)));vec3 m=v-o-q*(u*.9-.1);float s=clamp(-dot(m,q),0.,.16);c+=vec3(.8,.9,1.)*smoothstep(px*1.4,0.,length(m+q*s))*(1.-s/.16)*es*sin(u/.7*3.14);}}
 if(au>.01)c+=aurora(v)*au;
 /* sol ou lua, com fase */
 float ra0=mix(.050,.078,lua);vec3 t1=normalize(cross(vec3(0,1,.001),sol)),t2=cross(sol,t1);vec2 q0=vec2(dot(v,t1),dot(v,t2))/ra0;float r=length(q0);if(a>0.&&r<1.){if(lua>.5){float zz=sqrt(1.-r*r),li=smoothstep(-.06,.22,dot(vec3(q0,zz),vec3(sin(fa*6.283),0.,-cos(fa*6.283)))),t=.58+.55*fb(q0*2.3+5.)-.25*smoothstep(.55,.75,n(q0*3.1+9.));vec3 m=mix(vec3(.84,.86,.92),sc*1.5,.35+.5*vo)*t;c=mix(c,mix(c*.55+m*.05,m,li),smoothstep(1.,.96,r));}else c=mix(c,sc*1.35+.3,smoothstep(1.,.93,r));}
 c+=sc*(pow(max(a,0.),90.)*.42+pow(max(a,0.),14.)*.07*lua);
 /* redemoinho da Lua de Sangue: gira em volta de um buraco */
 if(vo>.01){vec3 o=normalize(vec3(.30,.52,-.80)),e1=normalize(cross(vec3(0,1,0),o)),e2=cross(o,e1);vec2 q=vec2(dot(v,e1),dot(v,e2))/max(.18,dot(v,o)+.35);float l=length(q),g=2.6/(l+.22)+tp*.05;mat2 R=mat2(cos(g),-sin(g),sin(g),cos(g));vec2 w=R*q;float f=fb(w*3.2+2.),s=fb(w*6.5-tp*.02),b=smoothstep(.34,.78,f*.7+s*.4+.14*sin(l*26.-tp*.3)*exp(-l*2.2));float bu=smoothstep(.05,.15,l);vec3 k=mix(vec3(.10,.006,.016),vec3(.95,.10,.09),b*b);k+=vec3(1.,.42,.28)*pow(b,6.)*.6;k*=(.35+.65*exp(-l*.8))*.66;k+=vec3(1.,.16,.1)*exp(-pow((l-.16)*13.,2.))*.5;c=mix(c,k*bu,vo*smoothstep(.06,.34,y)*.88);}
 /* nuvens */
 vec2 q=p*.85+vec2(tp*.006,tp*.002);float k=fb(q+fb(q*.6)*.9),m=smoothstep(cob,cob+.24,k)*smoothstep(.015,.16,y),b=clamp((k-fb(q+vec2(.10,-.13)))*4.+.5,0.,1.);vec3 cl=mix(nu,nl,b*(.5+.5*max(a,0.)))*mix(1.,br*1.12,smoothstep(0.,.3,y));cl+=sc*(1.-lua)*pow(max(a,0.),6.)*.5*(1.-m*.5);c=mix(c,cl,m*.9*(1.-.45*clamp(au+vo,0.,1.)));
 /* arco-iris, do lado contrario do sol */
 if(ar>.01){vec3 o=normalize(vec3(-sol.x,-min(sol.y,.16),-sol.z));float g=(acos(clamp(dot(v,o),-1.,1.))-.70)/.075;if(g>-.3&&g<1.3){vec3 w=clamp(1.-abs(vec3(g-.88,g-.5,g-.14))*2.9,0.,1.);c+=w*ar*.55*smoothstep(0.,.08,y);}}
 /* raio: x direcao, y semente, z brilho */
 if(ra.z>.01){float z=atan(v.x,v.z)-ra.x;z=mod(z+3.1416,6.2832)-3.1416;float lx=(n(vec2(v.y*9.,ra.y))-.5)*.42+(n(vec2(v.y*34.,ra.y+4.))-.5)*.10,w=abs(z-lx*(1.-v.y));float f=step(v.y,.62)*smoothstep(-.02,.01,v.y);c+=vec3(.78,.84,1.)*(smoothstep(.012,.002,w)*2.4*f+exp(-w*7.)*.30+exp(-abs(z)*1.1)*.22)*ra.z;float gx=(n(vec2(v.y*16.,ra.y+9.))-.5)*.5+(.34-v.y)*.7;c+=vec3(.7,.78,1.)*smoothstep(.009,.002,abs(z-gx))*ra.z*step(v.y,.34)*step(.12,v.y);}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;M.needsUpdate=true;
 /* ---------- a cada quadro: que ceu e hoje ---------- */
 let atual=null,vo=0,ar=0,mol=0,cl0=0,raio=0,nv=-1,chv=0;M3.hoje=()=>atual;
 const linV=(o,c)=>o.set(...c);
 M3.ceuLuz=(dt,t,L)=>{const T=WM.data.time,n=night(),ch=rainA,b=W.biome(P.x>>4,P.y>>4),H=atual||ceuDia(WM.data.day,W.seed||0,b),N=NOITES[H.noi],q=M3.pula?1:1-Math.exp(-dt*.9);if(nv!=M3.q){nv=M3.q;M.defines.PASSOS=M3.q?M3.q>1?16:11:6;M.needsUpdate=true}
  const limpo=max(0,1-ch*1.1-(CLI.k=='neblina'||CLI.k=='nevasca'||CLI.k=='areia'?CLI.a*.85:0)),sg=blood()&&n>.25;U.au.value=mix(U.au.value,sg?0:max(N.a*n,(L.au0||0))*limpo,q);if(N.a){linV(U.ab.value,N.b);linV(U.at.value,N.t)}else{linV(U.ab.value,[.1,.9,.5]);linV(U.at.value,[.1,.4,.8])}
  vo=mix(vo,sg?n*(1-ch*.5):0,q);U.vo.value=vo;U.vl.value=N.v;U.fa.value=sg?.5:H.fase;U.es.value=n*limpo;{const k=max(0,1-abs(T-.55)/.13,1-T/.09,1-abs(T-1)/.07)*(1-n*.5);U.br.value=mix(mix(.52,.40,k),.40,n);M3.pen=mix(M3.pen||0,k,q)}U.px.value=max(.0022,1.25*(2*Math.tan(K.cam().fov*PI/360))/max(200,K.tela.value.y));
  const nub=CLI.k=='neblina'?CLI.a*.2:0;U.cob.value=mix(mix(.66-H.cob*.5,.18,ch)-nub,1.2,CLI.k=='vento'?CLI.a*.25:0);
  /* chuva que acaba de dia deixa arco-iris */mol=ch>.5?60:max(0,mol-dt);ar=mix(ar,mol>0&&ch<.45&&n<.05&&(CLI.k!='sangue')?min(1,mol/15)*(1-ch*2):0,1-Math.exp(-dt*.5));U.ar.value=ar;
  /* trovoada: o som ja avisa em Amb.clar; aqui o ceu acende */const cb=Amb.clar||0;if(cb>cl0+.25&&PF.clarao){raio=1;U.ra.value.x=M3.y+PI+(Math.random()-.5)*2.2-PI;U.ra.value.y=Math.random()*99}cl0=cb;raio=max(0,raio-dt*3.2);const pis=raio>0?raio*(.55+.45*Math.sign(sin(t*61))):0;U.ra.value.z=pis;if(pis>0){L.LZ.h.intensity+=pis*2.6;L.LZ.s.intensity+=pis*1.2}
  U.ld.value.copy(U.sol.value);chuva3(dt,t)};
 M3.paleta=(bio)=>{const H=atual=M3.ceuFixo||ceuDia(WM.data.day,W.seed||0,bio);return{cai:PORES[H.por],noi:NOITES[H.noi].c}};
 /* ---------- chuva em riscos, respingo no chao, vento com folhas ---------- */
 const NC=900,cg=new X.BufferGeometry();cg.setAttribute('position',new X.BufferAttribute(new Float32Array(NC*6),3));const CH=new X.LineSegments(cg,new X.LineBasicMaterial({color:'#9ab4d0',transparent:true,opacity:.3,depthWrite:false,fog:false}));CH.frustumCulled=false;CH.visible=false;const NR=90,rg=new X.InstancedMesh(new X.RingGeometry(.6,1,8).rotateX(-PI/2),new X.MeshBasicMaterial({color:'#b8cce0',transparent:true,opacity:.34,depthWrite:false}),NR);rg.frustumCulled=false;rg.visible=false;K.cena().add(CH,rg);
 const m4=new X.Matrix4(),w=i=>i-floor(i);M3.semChuva=()=>{CH.visible=rg.visible=false};
 function chuva3(dt,t){const neve=W.biome(P.x>>4,P.y>>4)==4,on=rainA>.04&&!neve&&!inDun(P.y>>4)&&!M3.cineOn;CH.visible=rg.visible=on;if(!on)return;const c=K.cam().position,sg=CLI.k=='sangue',tp=CLI.k=='temporal'?CLI.a:0,Nn=floor(min(NC,(M3.q?620:360)*rainA*(1+.5*tp))),a=CH.geometry.attributes.position,vx=.9+2.6*tp+.5*sin(t*.3),vz=.5+sin(t*.17)*.6,VE=19+5*tp,l=.030+.012*tp;CH.material.color.set(sg?'#a01c20':'#9ab4d0');CH.material.opacity=(sg?.5:.26)+.1*tp;rg.material.color.set(sg?'#a01c20':'#b8cce0');
  for(let i=0;i<Nn;i++){const r=i%3?9:17,f=w(hash2(i,3,9)+t*VE/13),y=c.y+6.5-f*13,x=(w(hash2(i,1,9)-c.x/(2*r)+t*vx/(2*r))-.5)*2*r+c.x,z=(w(hash2(i,2,9)-c.z/(2*r)+t*vz/(2*r))-.5)*2*r+c.z;a.setXYZ(i*2,x,y,z);a.setXYZ(i*2+1,x-vx*l,y+VE*l,z-vz*l)}CH.geometry.setDrawRange(0,Nn*2);a.needsUpdate=true;
  const px=P.x/16,pz=P.y/16,n2=floor(NR*rainA);rg.count=n2;for(let i=0;i<n2;i++){const e=t*2.6+hash2(i,7,9),k=floor(e),u=e-k,x=px+(hash2(i,k,11)-.5)*17,z=pz+(hash2(i,k,12)-.5)*17,g=W.g(floor(x),floor(z))==0,s=(g?.20:.085)*u+.01,y=g?-.105:K.altT(x,z)+.03;m4.makeScale(s,s,s);m4.setPosition(x,y,z);rg.setMatrixAt(i,m4)}rg.instanceMatrix.needsUpdate=true}
};
