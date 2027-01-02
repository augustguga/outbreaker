'use strict';
/* ================= ACABAMENTO DE FILME E MUNDO QUE REAGE =================
   Toda a cena 3D passa por um unico acerto de cor: por isso modelo, foto em pe e ceu ficam no mesmo tom.
   Paleta: musgo frio, madeira escura, pedra azulada, osso. Cor viva so em fogo, magia e sangue. */
M3.filmeInicia=()=>{const K=M3.K,X=K.X,ren=K.ren;if(!ren.extensions.has('EXT_color_buffer_half_float')&&!ren.extensions.has('EXT_color_buffer_float'))return;
let rt=null;const sz=new X.Vector2(),q=new X.Scene(),c=new X.OrthographicCamera(-1,1,1,-1,0,1),pv=new X.Matrix4(),sv=new X.Vector3();
const U={vi:{value:.72},tc:{value:null},tz:{value:null},sl:{value:new X.Vector3()},sc:{value:new X.Color()},pi:{value:pv},cp:{value:new X.Vector3()},nv:{value:0},nc:{value:new X.Color()},tp:K.tempo,ho:{value:0},tr:{value:new X.Color(0,0,0)},te:{value:0},as:{value:1},gr:{value:1},ab:{value:0},ex:{value:1.2},rt:{value:0},sm:{value:null},sM:{value:new X.Matrix4()},sd:{value:0},so:{value:new X.Vector3(0,1,0)},nq:{value:0},mo:{value:0},ao:{value:0},tx:{value:new X.Vector2()},...M3.DELIRIO.un(X)};
const m=new X.ShaderMaterial({uniforms:U,defines:{RAIOS:1,NEVOA:1,FEIXE:12},depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D tc,tz;uniform vec3 sl,sc,cp,nc,tr;uniform mat4 pi;uniform float vi,nv,tp,ho,te,as,gr,ab,ex,rt,sd,nq,mo,ao;uniform sampler2D sm;uniform mat4 sM;uniform vec3 so;uniform vec2 tx;
float dz(float z){return .1*260./(260.-z*259.9);}float up(vec4 v){return dot(v,vec4(1./16777216.,1./65536.,1./256.,1.)*(255./256.));}varying vec2 u;
float by(vec2 p){p=mod(floor(p),4.);vec2 a=mod(p,2.),b=floor(p*.5);return((a.x*2.+a.y*3.-4.*a.x*a.y)*4.+(b.x*2.+b.y*3.-4.*b.x*b.y))/16.;}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
${M3.DELIRIO.glsl}
void main(){vec3 c=texture2D(tc,u).rgb;if(ab>.001){vec2 e=(u-.5)*ab;c.r=texture2D(tc,u+e).r;c.b=texture2D(tc,u-e).b;}float z=texture2D(tz,u).r;${M3.DELIRIO.corpo}#if FEIXE
 bool ceu=z>.99995;vec4 w0=pi*vec4(u*2.-1.,z*2.-1.,1.);w0.xyz/=w0.w;vec3 vv=w0.xyz-cp;float di=length(vv);vec3 dd=vv/di;
 if(!ceu){
  /* canto e pe das coisas: onde a luz nao entra */
  if(ao>.01&&di<34.){float d0=dz(z),s=0.,an=h(gl_FragCoord.xy)*6.28;for(int i=0;i<8;i++){float f=(float(i)+.5)/8.;an+=2.4;vec2 o=vec2(cos(an)/as,sin(an))*f*.62/max(d0,1.2);float q=d0-dz(texture2D(tz,u+o).r);s+=smoothstep(.03,.22,q)*smoothstep(1.3,.5,q);}c*=1.-ao*s/8.*smoothstep(34.,16.,di);}
  /* sombra de nuvem passando */
  if(nq>.01){float k=n(w0.xz*.035+tp*vec2(.05,.02))*.65+n(w0.xz*.09+tp*.06)*.35;c*=1.-nq*smoothstep(.42,.66,k);}
  /* terra molhada escurece */
  c*=1.-mo*.24*smoothstep(-1.,3.,cp.y-w0.y+1.5);
 }
 /* feixes: anda pelo ar e pergunta ao mapa de sombra se ali bate luz */
 if(sd>.005){float l=min(di,24.),a=0.,j=by(gl_FragCoord.xy);for(int i=0;i<FEIXE;i++){vec3 q=cp+dd*l*(float(i)+j)/float(FEIXE);vec4 s=sM*vec4(q,1.);s.xyz/=s.w;if(s.x<.01||s.x>.99||s.y<.01||s.y>.99||s.z>1.){a+=.25;continue;}float po=.6+.7*n(q.xz*.8+vec2(tp*.12,q.y*.7));a+=step(s.z-.002,up(texture2D(sm,s.xy)))*po;}
  float g=max(dot(dd,so),0.);c+=sc*a/float(FEIXE)*l/24.*sd*(1.-da*.9)*(.16+.55*g*g+1.5*pow(g,8.));}
#endif
#if NEVOA
 if(nv>.01){vec4 w=pi*vec4(u*2.-1.,z*2.-1.,1.);w.xyz/=w.w;vec3 v=w.xyz-cp;float l=min(length(v),42.);vec3 dr=normalize(v);float a=0.;for(int i=1;i<=5;i++){vec3 q=cp+dr*l*(float(i)-h(u*731.+float(i))*.9)/5.;float b=n(q.xz*.16+vec2(tp*.05,tp*.03))*.65+n(q.xz*.47-tp*.06)*.35;a+=exp(-max(0.,q.y-ho+.2)*1.5)*smoothstep(.28,.8,b);}c=mix(c,nc,1.-exp(-a*l*.02*nv*(1.-da*.9)));}
#endif
#if RAIOS
 if(sl.z>.01){vec2 d=(sl.xy-u)/14.,q=u+d*h(u*517.)*.9;float a=0.,k=1.;for(int i=0;i<14;i++){a+=step(.99995,texture2D(tz,q).r)*k*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);k*=.93;q+=d;}float r=length((sl.xy-u)*vec2(as,1.));c+=sc*a*.032*sl.z*exp(-r*1.9)*(1.-da);}
#endif
 // o acerto de cor
 float y=dot(c,vec3(.2126,.7152,.0722)),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),s=(mx-mn)/(mx+1e-4);
 float vivo=smoothstep(.34,1.05,mx)*smoothstep(.45,.8,s);/* fogo, magia, olhos: ficam como sao */
 vivo=max(vivo,at2);
 float verde=smoothstep(.0,.35,(c.g-max(c.r,c.b))/(mx+1e-4)),verm=smoothstep(.25,.7,(c.r-max(c.g,c.b))/(mx+1e-4)),azul=smoothstep(.1,.5,(c.b-max(c.g,c.r))/(mx+1e-4));
 vec3 g=mix(vec3(y),c,mix(vi-.18*verde-.02*verm-.26*azul,1.,vivo));g*=mix(vec3(1.),vec3(1.0,.965,.86),verde*.6);
 g=mix(g*vec3(.82,.95,1.06),g*vec3(1.07,1.0,.90),smoothstep(.03,.5,y));g=mix(c,g,gr*(z>.99995?.45:1.));
 g=mix(g,g*tr*3.+tr*y*.6,te);
 g=max(g-.0035,0.)*ex;g=g/(1.+max(0.,max(g.r,max(g.g,g.b))-.75)*.55);
 g=mix(g*12.92,1.055*pow(max(g,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,g));g=mix(g,g*g*(3.-2.*g),.30);
 vec2 e=(u-.5)*vec2(1.,.92);g*=1.-smoothstep(.36,.86,length(e))*.48;g+=(h(u*913.+fract(tp))-.5)*.014;if(rt>.5)g=floor(clamp(g,0.,1.)*19.+by(gl_FragCoord.xy)*.92+.04)/19.;gl_FragColor=vec4(g,1.);}`});
const ms=new X.Mesh(new X.PlaneGeometry(2,2),m);ms.frustumCulled=false;q.add(ms);
M3.U=U;let niv=-1;
// a mesma pelicula para outras cenas (escolha de personagem)
M3.filmeDe=(ce,cam,o={})=>{U.rt.value=PF.retro?1:0;ren.getDrawingBufferSize(sz);if(!rt||rt.width!=sz.x||rt.height!=sz.y){rt&&(rt.depthTexture.dispose(),rt.dispose());rt=new X.WebGLRenderTarget(sz.x,sz.y,{type:X.HalfFloatType,minFilter:X.LinearFilter,magFilter:X.LinearFilter,depthTexture:new X.DepthTexture(sz.x,sz.y,X.UnsignedIntType)});U.tc.value=rt.texture;U.tz.value=rt.depthTexture;U.as.value=sz.x/sz.y}if(niv<0){niv=0;m.defines.RAIOS=0;m.defines.NEVOA=1;m.defines.FEIXE=0;m.needsUpdate=true}ren.setRenderTarget(rt);ren.render(ce,cam);ren.setRenderTarget(null);pv.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse);U.cp.value.copy(cam.position);U.ho.value=0;U.nv.value=o.nv??.5;U.nc.value.set(o.nc||'#2a3440');U.sl.value.z=0;U.te.value=0;U.ab.value=0;U.ex.value=o.ex||1.6;ren.render(q,c)};
/* cada terra com a sua cor: quanto da cor original fica */const VIV={0:.76,1:.8,2:.74,3:.74,4:.8,5:.84,6:.9,7:.92,9:.86};
M3.filme=(dt,t)=>{{const a=P&&W&&!inDun(P.y>>4)?VIV[W.biome(P.x>>4,P.y>>4)]??.76:.76;U.vi.value+=(a-U.vi.value)*Math.min(1,dt*1.5)}U.rt.value=PF.retro?1:0;ren.getDrawingBufferSize(sz);if(!rt||rt.width!=sz.x||rt.height!=sz.y){rt&&(rt.depthTexture.dispose(),rt.dispose());rt=new X.WebGLRenderTarget(sz.x,sz.y,{type:X.HalfFloatType,minFilter:X.LinearFilter,magFilter:X.LinearFilter,depthTexture:new X.DepthTexture(sz.x,sz.y,X.UnsignedIntType)});U.tc.value=rt.texture;U.tz.value=rt.depthTexture;U.as.value=sz.x/sz.y}
 if(niv!=M3.q){niv=M3.q;m.defines.RAIOS=niv>0?1:0;m.defines.NEVOA=niv>0?1:0;m.defines.FEIXE=niv>1?14:niv>0?9:0;m.needsUpdate=true}
 const cam=K.cam(),a=K.atm,T=WM.data.time,den=inDun(P.y>>4),no=den?.7:night(),b=den?-1:W.biome(P.x>>4,P.y>>4);ren.setRenderTarget(rt);ren.render(K.cena(),cam);ren.setRenderTarget(null);
 pv.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse);U.cp.value.copy(cam.position);U.ho.value=K.altT(P.x/16,P.y/16);
 // nevoa baixa: madrugada, brejo e chuva
 const ma=Math.max(0,1-Math.abs(T-.97)/.09)+Math.max(0,1-T/.1),al=Math.min(1,ma)*.5+(b==2||b==5?.28:0)+(b==6?.16:0)+no*.08+rainA*.16+(CLI.k=='neblina'&&!den?CLI.a*1.1:0)+(den?.35:0);U.nv.value+=(al-U.nv.value)*Math.min(1,dt*.6);U.nc.value.copy(K.COR()).multiplyScalar(1.12);
 sv.set(a.sol[0],a.sol[1],a.sol[2]).multiplyScalar(150).add(cam.position).project(cam);const ok=!den&&sv.z<1&&Math.abs(sv.x)<1.5&&Math.abs(sv.y)<1.7;U.sl.value.set(sv.x*.5+.5,sv.y*.5+.5,M3.luzf=(M3.luzf||0)+((ok?(1-rainA)*(no>.5?.55:1.15):0)-(M3.luzf||0))*Math.min(1,dt*4));U.sc.value.setRGB(...a.sc,X.SRGBColorSpace);
 /* luz que atravessa as arvores: forte no nascer e no por do sol, fina ao meio-dia, fria com a lua */
 {const LS=K.LZ.s,sh=LS.shadow,dia=1-Math.min(1,no),bx=Math.max(0,1-a.sol[1]/.55),mata=[0,1,2,6,9].includes(b)?1:.55,pa=(1-rainA*.85)*(CLI.k=='areia'||CLI.k=='nevasca'?1-CLI.a*.8:1),al2=den||!LS.castShadow||!sh.map?0:(dia*(.24+.72*bx)+no*.13)*mata*pa*(1+.5*Math.min(1,U.nv.value));U.sd.value+=((al2||0)-U.sd.value)*Math.min(1,dt*1.5);if(sh.map){U.sm.value=sh.map.texture;U.sM.value.copy(sh.matrix)}else U.sd.value=0;U.so.value.set(...a.sol).normalize();
  U.nq.value+=((den?0:dia*.34*(1-rainA)*(1-bx*.5))-U.nq.value)*Math.min(1,dt);U.mo.value+=((den||b==4?0:rainA)-U.mo.value)*Math.min(1,dt*(rainA>U.mo.value?.25:.04));U.ao.value=niv>0?(D?.35:.62):0}
 U.ex.value=(M3.expo||(2.05-.62*no)*(1-.37*(M3.pen||0)))*(b==3||b==4?.8:1);M3.info={...ren.info.render};ren.render(q,c)}};
/* ---------- mundo que reage ---------- */
M3.reage=()=>{const K=M3.K,X=K.X,{altT,por,faz}=K,A=(x,y)=>altT(x/16,y/16),{sin,cos,PI,hypot,max,min}=Math,TO=[],FOL=[],AVE=[];let io=0,px=0,py=0,ag=20,lv=0;
 // folha solta e passaro: poucas faces
 {const g=new X.PlaneGeometry(.16,.1);reg3('folhaS',g,'#ffffff',140)}
 {const g=new X.BufferGeometry();g.setAttribute('position',new X.Float32BufferAttribute([0,0,.16, 0,0,-.16, .42,.0,-.05, 0,0,.16, -.42,0,-.05, 0,0,-.16],3));g.setAttribute('uv',new X.Float32BufferAttribute(Array(12).fill(0),2));g.computeVertexNormals();reg3('ave',g,'#ffffff',40)}
 function reg3(k,g,c,n){K.reg(k,g,new X.MeshLambertMaterial({color:c,side:X.DoubleSide}),n,0);M3.vivos.add(k)}
 const co=new X.Color(),arv=o=>[1,2,10,45,46,118].includes(o);
 // arvore cortada tomba e solta folhas
 const s0=World.prototype.set;World.prototype.set=function(x,y,g,o,n){const v=this==W&&M3.on&&o===0?W.o(x,y):0;if(v&&arv(v)&&K.MOLD[v]&&hypot(x*16-P.x,y*16-P.y)<500){const z=y+.5,X0=x+.5,L=K.grava(()=>K.MOLD[v](X0,altT(X0,z),z,W.g(x,y),hash2(x,y,8),hash2(x,y,10),hash2(x,y,12),v,x,y)),a=Math.atan2(X0-P.x/16,z-P.y/16),G=new X.Group();
   for(const[k,,,,s,ry,c]of L)for(const m of K.IN[k]){const i=new X.InstancedMesh(m.geometry,m.material,1);i.setMatrixAt(0,new X.Matrix4().compose(new X.Vector3(),new X.Quaternion().setFromEuler(new X.Euler(0,ry,0)),new X.Vector3(s,s,s)));i.setColorAt(0,c&&m.userData.cor!==0?c:co.setRGB(1,1,1));i.frustumCulled=false;i.castShadow=true;G.add(i)}
   G.position.set(X0,altT(X0,z)-.05,z);K.cena().add(G);TO.push({G,a,t0:tick});if(v!=2)for(let i=0;i<46;i++)FOL.push({x:X0+rnd(-1.6,1.6)+sin(a)*rnd(0,2),y:altT(X0,z)+rnd(3,6.5),z:z+rnd(-1.6,1.6)+cos(a)*rnd(0,2),t0:tick+rnd(0,.9),s:rnd(.7,1.4),r:rnd(0,6),c:L[0][6]})}
  return s0.call(this,x,y,g,o,n)};
 const revoa=(n,x,y,a)=>{const no=night()>.5;for(let i=0;i<n;i++)AVE.push({x:x+rnd(-1.5,1.5),z:y+rnd(-1.5,1.5),y:0,a:a+rnd(-.5,.5),v:rnd(4.5,7),s:rnd(.7,1.15),t0:tick+rnd(0,.5),no,f:rnd(0,6)});for(let i=0;i<7;i++)Au.nz(Au.t+.05+i*.085+rnd(0,.02),.06,.07*(1-i/9),'bandpass',520,Au.sfx,1)};
 const so=M3.soltos;M3.soltos=t=>{so&&so(t);const v=hypot(P.rvx||0,P.rvy||0),n=W.g(P.x>>4,P.y>>4)==0;
  // ondas na agua a cada passo
  if(n&&hypot(P.x-px,P.y-py)>11){px=P.x;py=P.y;const u=K.agua.uniforms.on.value[io++%8];u.set(P.x/16,P.y/16,t)}
  if(n&&v<5&&t-lv>1.7){lv=t;K.agua.uniforms.on.value[io++%8].set(P.x/16,P.y/16,t)}
  for(let i=TO.length-1;i>=0;i--){const q=TO[i],u=(t-q.t0)/1.15,k=min(1,u),e=k*k*k*1.5;q.G.rotation.set(0,0,0);q.G.quaternion.setFromAxisAngle(new X.Vector3(cos(q.a),0,-sin(q.a)),min(1.5,e)-(u>1?max(0,.06*sin((u-1)*9)*Math.exp(-(u-1)*5)):0));if(u>1&&!q.b){q.b=1;shake=max(shake,5);Au.nz(Au.t,.35,.5,'lowpass',260,Au.sfx);for(let i=0;i<14;i++){const d=rnd(.5,5);FOL.push({x:q.G.position.x+sin(q.a)*d,y:q.G.position.y+.5,z:q.G.position.z+cos(q.a)*d,t0:t,s:1,r:rnd(0,6),up:rnd(1,2.4)})}}if(u>1.5)q.G.position.y-=.012;if(u>3.2){K.cena().remove(q.G);q.G.children.forEach(m=>m.dispose());TO.splice(i,1)}}
  for(let i=FOL.length-1;i>=0;i--){const f=FOL[i],u=t-f.t0;if(u<0)continue;const y=f.y+(f.up?f.up*u-2.2*u*u*.5:0)-u*.85,x=f.x+sin(u*2+f.r)*.45,z=f.z+cos(u*1.6+f.r)*.4,g=altT(x,z)+.03;if(y<g&&u>7||u>12){FOL.splice(i,1);continue}por('folhaS',x,max(g,y),z,f.s,f.r+u,f.c||co.set('#8a7a4a'),0,y<g?0:sin(u*3+f.r)*1.2+PI/2,y<g?0:u*2)}
  // passaros levantam voo quando voce passa correndo; de noite, morcegos
  if((ag-=.016*(v>66?2.2:v>20?1:0))<0){ag=rnd(26,60);const b=W.biome(P.x>>4,P.y>>4);if(!D&&rainA<.4&&b!=5&&!inDun(P.y>>4)){const a=Math.atan2(P.rvx||1,P.rvy||0)+rnd(-.7,.7),d=rnd(5,9);revoa(rint(5,10),P.x/16+sin(a)*d,P.y/16+cos(a)*d,a+rnd(-.6,.6))}}
  for(let i=AVE.length-1;i>=0;i--){const q=AVE[i],u=t-q.t0;if(u<0)continue;if(u>6){AVE.splice(i,1);continue}const d=q.v*u,x=q.x+sin(q.a+sin(u+q.f)*.15)*d,z=q.z+cos(q.a+sin(u+q.f)*.15)*d,y=altT(q.x,q.z)+.4+u*2.6+sin(u*3+q.f)*.2;por('ave',x,y,z,q.s,q.a,co.set(q.no?'#16121c':'#2a2a30'),q.s,-.25,sin(t*(q.no?26:19)+q.f)*.0);M3.K.bate('ave',sin(t*(q.no?26:19)+q.f))}};
 // asas: a altura da ponta vem da escala vertical, entao cada ave precisa de geometria com ponta fora do plano
 {const g=K.IN.ave[0].geometry,p=g.attributes.position;p.setY(2,.34);p.setY(4,.34);p.needsUpdate=true}
 const m4=new X.Matrix4();K.bate=(k,f)=>{const o=K.IN[k][0],i=o.count-1;if(i<0)return;o.getMatrixAt(i,m4);const e=m4.elements;e[4]*=f;e[5]*=f;e[6]*=f;o.setMatrixAt(i,m4)}};
