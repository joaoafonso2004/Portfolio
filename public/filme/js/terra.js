// Corredor (Quiet Hours), deserto (Siroco) e seda (Duotone): um so espaco, uma so camara.
{let u=0;window.SOM_BOTAO=t=>{if(u<57.35&&t>=57.35&&t<58)SOM.toque(150,.5,.18);if(u<59.7&&t>=59.7&&t<60.5)SOM.toque(420,.28,.9);u=t}}
MUNDOS.terra={async cria(){const T=K.T,s=this.cena=new T.Scene(),D=DADOS.v,z=K.t;this.cam=new T.PerspectiveCamera(62,1,.05,900);
 const C=D.corredor,E=D.deserto,OY=20.15;this.OY=OY;
 const dt=u=>K.tex(u,{dados:1,semMip:1});
 const[la,lb,lc,pa,pc,le,ar,ar0]=await Promise.all([C.a,C.b,C.c,C.pa,C.pc,E.l,E.areia,D.areia0].map(dt));
 const tx=await Promise.all(['player','home','library','discover','eq'].map(k=>K.tex(D['d-'+k],{an:16})));const tRui=await K.tex(D.rui.t,{dados:1});
 const chaoT=this.pintaChao=(w0=>{const c=document.createElement('canvas');c.width=512;c.height=4096;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,512,4096);x.fillStyle='#fff';x.textAlign='center';x.font='800 300px Archivo,"Arial Black",sans-serif';try{x.fontStretch='condensed'}catch{}
  const w=(t,y0,h)=>{x.save();const m=x.measureText(t),W=m.width,H=m.actualBoundingBoxAscent;x.translate(256,y0+h);x.scale(470/W,h/H);x.fillText(t,0,0);x.restore()};if(w0){w(w0,2350,1150);w(w0,850,1150)}else{w('HOURS',2260,1560);w('QUIET',300,1560)}const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=16;return t});
 const U=this.u={la:{value:la},lb:{value:lb},lc:{value:lc},ka:{value:1},kb:{value:0},kc:{value:1},to:{value:0},tp:{value:new T.Vector3},td:{value:new T.Vector3(0,0,-1)},t:{value:0},chao:{value:chaoT()},re:{value:null},rs:{value:new T.Vector2},esp:{value:0},ab:{value:0},kt:{value:1},rp:{value:new T.Vector3(.05,0,-14.7)},rv:{value:0},si:{value:null},cab:{value:new T.Vector3}};
 const cor=o=>new T.ShaderMaterial({uniforms:{...U,...o},side:T.DoubleSide,vertexShader:'attribute float aM;varying float m;varying vec3 p,n;varying vec2 u;void main(){m=aM;p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
  fragmentShader:K.ruido+`uniform sampler2D la,lb,lc,chao,re;uniform float ka,kb,kc,to,t,esp,ab,kt;uniform vec3 tp,td,rp;uniform float rv;uniform sampler2D si;uniform vec2 rs;varying float m;varying vec3 p,n;varying vec2 u;
  float som(vec3 P,vec3 L,float bl){vec3 d=L-P;float k=(rp.z-P.z)/d.z;if(rv<.5||P.z>rp.z-.02||k<0.||k>1.)return 1.;vec3 q=P+d*k;vec2 w=vec2((q.x-rp.x)/1.2+.5,q.y/2.);if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)return 1.;return 1.-textureLod(si,w,bl).r;}
  void main(){vec3 P=p,N=normalize(n);if(esp>.5){P.y=-P.y;N.y=-N.y;}if(!gl_FrontFacing)N=-N;int M=int(m+.5);if(esp>.5&&M==1)discard;
   vec3 A=texture2D(la,u).rgb,B=texture2D(lb,u).rgb,Cc=texture2D(lc,u).rgb;vec3 I=A*A*1.6*ka+B*B*8.*kb+Cc*Cc*2.*kc;if(rv>.5){float s=som(P,vec3(0.,2.07,-12.6),2.6);I*=mix(1.,.30+.70*s,min(1.,ka*2.));if(M==1){vec2 a=(P.xz-rp.xz-vec2(-.10,.03))/vec2(.17,.24),b=(P.xz-rp.xz-vec2(.11,.03))/vec2(.17,.24);I*=1.-.80*exp(-dot(a,a)*1.1)-.0;I*=1.-.80*exp(-dot(b,b)*1.1);}}
   vec3 a=vec3(.5);float br=0.;vec3 bn=vec3(0.);
   if(M==0){vec2 q=abs(N.x)>.5?P.zy:P.xy;float f=fbm(q*vec2(3.,2.)),g=fbm(q*30.);a=vec3(.70,.68,.63)*(.90+.14*f)*(.975+.05*g);a*=mix(.62,1.,smoothstep(.0,.55,q.y+f*.3-.08));a*=1.-.25*smoothstep(.62,.8,fbm(q*1.3+4.))*smoothstep(1.2,2.7,q.y);bn=vec3(g-.5)*.10;}
   else if(M==1){float w=.155,i=floor(P.x/w),fx=fract(P.x/w),o=hash(vec2(i,3.))*1.7,j=floor((P.z+o)/1.7),fz=fract((P.z+o)/1.7);float id=hash(vec2(i,j));vec2 g=vec2(P.x*26.+id*40.,P.z*1.6+id*9.);float v=fbm(g+fbm(g*.6)*1.5),v2=fbm(g*vec2(5.,2.));
    a=mix(vec3(.27,.165,.09),vec3(.50,.335,.20),v*.8+id*.3)*(.82+.3*v2);float gap=smoothstep(0.,.018,min(fx,1.-fx))*smoothstep(0.,.0022,min(fz,1.-fz));a*=mix(.16,1.,gap);br=.55*gap*(.7+.5*v2);bn=vec3((id-.5)*.018+(v2-.5)*.02,0.,(v-.5)*.02);
    vec2 q=vec2(P.x/1.72+.5,1.-(-P.z-.75)/13.6);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float l=texture2D(chao,vec2(q.x,1.-q.y)).r;float ga=smoothstep(.30,.52,fbm(P.xz*vec2(7.,5.))+.30*vn(P.xz*vec2(60.,9.)));l*=mix(.25,1.,ga)*gap;a=mix(a,vec3(.84,.82,.76),l*.88);br*=1.-l*.5;}}
   else if(M==2)a=vec3(.36,.40,.45)*(.9+.15*fbm(P.xz*3.));
   else if(M==3){vec2 q=vec2(abs(N.x)>.5?P.z:P.x,P.y);vec2 g=vec2(q.x*30.,q.y*1.5+floor(q.x*5.4)*3.);float v=fbm(g+fbm(g*.7)*1.4);a=mix(vec3(.20,.115,.06),vec3(.42,.27,.155),v)*(.85+.25*vn(g*4.));br=.12;}
   else if(M==4){a=vec3(.035);br=.5;}else if(M==5)a=vec3(.78,.77,.74);else if(M==6)a=vec3(.075,.09,.12)*(.8+.4*vn(P.zy*220.));else if(M==7)a=vec3(.45,.30,.17)*(.85+.3*fbm(P.xz*vec2(4.,60.)));else {a=vec3(.42);br=.6;}
   vec3 c=a*I;
   // lanterna
   vec3 L=tp-P;float d=length(L);L/=d;float cs=dot(-L,normalize(td));float an=smoothstep(.90,.985,cs)*(.62+.38*smoothstep(.985,.998,cs))*(1.+.05*sin(cs*420.));float nl=max(dot(N+bn,L),0.);vec3 lt=vec3(1.,.93,.80)*to*an*7./(1.+d*d*.16);lt*=som(P,tp,1.+min(2.5,(rp.z-P.z)*1.2));c+=a*lt*nl*.32;
   vec3 V=normalize(cameraPosition-p);
   if(M==1&&esp<.5){float F=.05+.75*pow(1.-max(dot(V,N),0.),4.);vec2 w=gl_FragCoord.xy/rs+vec2(bn.x*.9,bn.z*.6)*1.2;float bl=.0025+.006*(1.-br);vec3 r=vec3(0);for(int i=0;i<5;i++){float f=float(i)-2.;r+=texture2D(re,w+vec2(f*bl*.7,f*bl*2.2)).rgb;}c+=r/5.*F*(.35+br*1.1);}
   else if(br>.0){vec3 H=normalize(L+V);c+=lt*pow(max(dot(N+bn,H),0.),90.)*br*.5;}
   if(M==5&&P.y>1.98&&P.y<2.31&&length(P.xz-vec2(0.,-3.4))<.3||M==5&&P.y>1.98&&P.y<2.31&&abs(P.x)<.3)c+=a*vec3(1.,.72,.42)*ka*.10*smoothstep(2.3,2.02,P.y);
   gl_FragColor=vec4(c,1.);}`});
 const mc=cor({}),gc=K.geo(C.g),gp=K.geo(C.pg,[3,4,8]);const me=cor({esp:{value:1}}),mp=cor({la:{value:pa},lc:{value:pc},lb:{value:lc}}),mpe=cor({la:{value:pa},lc:{value:pc},lb:{value:lc},esp:{value:1}});
 const casa=this.casa=new T.Group(),esp=this.esp=new T.Group();s.add(casa,esp);casa.add(new T.Mesh(gc,mc));const me1=new T.Mesh(gc,me);esp.add(me1);esp.scale.y=-1;
 const dob=(m,g)=>{const h=new T.Group();h.position.set(-.46,0,-16.045);const q=new T.Mesh(gp,m);q.position.set(.46,0,16.045);h.add(q);g.add(h);return h};this.portas=[dob(mp,casa),dob(mpe,esp)];
 const lam=this.lam=new T.MeshBasicMaterial({color:'#ffd9a0'});for(const y of[3.4,8,12.6])for(const g of[casa,esp]){const b=new T.Mesh(new T.SphereGeometry(.058,20,14),lam);b.position.set(0,2.07,-y);g.add(b)}
 const vao=this.vao=new T.Mesh(new T.PlaneGeometry(.92,2.08),new T.MeshBasicMaterial({color:new T.Color(5,3.6,2.2)}));vao.position.set(0,1.04,-16.3);esp.add(vao);
 // Rui
 {const g=K.geo(D.rui.g),mat=e=>new T.ShaderMaterial({uniforms:{...U,tx:{value:tRui},esp:{value:e}},vertexShader:`attribute float aM;uniform vec3 cab,rp;uniform float t;varying vec3 p,n;varying vec2 u;varying float ao;varying vec3 lo;
   void main(){lo=position;vec3 q=position,N=normal;float h=smoothstep(1.46,1.60,q.y);vec3 c=vec3(0.,1.52,-.02);float a=cab.x*h,b=cab.y*h,r=cab.z*h;q-=c*step(.0001,h);
    mat3 M=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b))*mat3(cos(r),sin(r),0.,-sin(r),cos(r),0.,0.,0.,1.);q=M*q+c*step(.0001,h);N=M*N;
    float pe=exp(-pow((q.y-1.28)/.17,2.));q+=N*pe*.0045*sin(t*1.5);q.x+=.006*sin(t*.5)*q.y*q.y*.3;
    ao=aM/255.;u=uv;p=(modelMatrix*vec4(q,1.)).xyz;n=normalize(mat3(modelMatrix)*N);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:K.ruido+`uniform sampler2D tx;uniform float ka,kb,to,esp,t;uniform vec3 tp,td,rp;varying vec3 p,n;varying vec2 u;varying float ao;varying vec3 lo;
   void main(){vec3 P=p,N=normalize(n);if(esp>.5){P.y=-P.y;N.y=-N.y;}vec3 a=texture2D(tx,u).rgb;a*=a;float l=dot(a,vec3(.3,.6,.1)),pele=smoothstep(.02,.07,a.r-a.b);
    // tecido: trama e pregas a partir da propria textura
    vec2 px=vec2(1.6/1024.,0.);float hx=dot(texture2D(tx,u+px.xy).rgb-texture2D(tx,u-px.xy).rgb,vec3(.33)),hy=dot(texture2D(tx,u+px.yx).rgb-texture2D(tx,u-px.yx).rgb,vec3(.33));vec3 dx=dFdx(p),dy=dFdy(p);vec2 ux=dFdx(u),uy=dFdy(u);vec3 Tn=normalize(dx*uy.y-dy*ux.y+1e-7),Bn=normalize(dy*ux.x-dx*uy.x+1e-7);if(esp<.5)N=normalize(N-(Tn*hx+Bn*hy)*mix(4.5,1.6,pele));
    float cb=smoothstep(1.735,1.765,lo.y+max(0.,.06-lo.z)*.9)*step(1.55,lo.y);if(lo.y>1.5)pele=max(pele,.8*smoothstep(.02,.06,l));float ca=step(lo.y,1.02);
    a=mix(a*1.5+vec3(.0065,.0068,.0075),a*vec3(.80,.80,.80),pele);a=mix(a,mix(vec3(dot(a,vec3(.33))),a,.45)*vec3(.62,.52,.44),cb);a=mix(a,mix(vec3(dot(a,vec3(.33))),a,.50)*.62,ca*(1.-pele));
    {vec2 e=vec2(abs(lo.x-.0187)-.0337,lo.y-1.7075)/vec2(.021,.017);float o=exp(-dot(e,e))*step(.03,lo.z)*step(1.6,lo.y);a*=1.-.66*o;
     float bx=lo.x-.0165,by=lo.y-1.6320+abs(bx)*.10;if(lo.z>.03&&lo.y>1.6&&lo.y<1.66){vec2 b=vec2(bx/.023,by/.0095);float k=exp(-pow(dot(b,b),2.));vec3 lab=vec3(.40,.17,.135)*(.85+.3*smoothstep(-.006,.006,-by));a=mix(a,lab,k*.92);a*=1.-.80*exp(-pow(by/.0014,2.))*smoothstep(.026,.018,abs(bx));}}
    vec3 V=normalize(cameraPosition-p);if(esp>.5)V.y=-V.y;float fr=pow(1.-max(dot(N,V),0.),3.);
    // candeeiro por cima e a frente: orbitas, queixo e bracos ficam na sombra
    vec3 c=vec3(0.),A=vec3(0.,2.07,-12.6)-P;float d=length(A);A/=d;float w=max(dot(N,A)*.85+.15,0.);w*=w*.6+.4;float oc=smoothstep(.10,.85,ao);
    float pal=smoothstep(.35,.75,1.-P.y/2.6)*.2+1.;vec3 la=vec3(1.,.72,.42)*ka*2.6/(.6+d*d*.32);
    c+=a*la*w*mix(.35,1.,oc)*pal;c+=a*vec3(1.,.80,.58)*ka*.16*ao*ao*(.6+.4*N.y);
    // o que sobra da noite, para nunca ficar um recorte preto
    c+=a*vec3(.45,.55,.75)*.035*ao*mix(.12,1.,min(1.,ka*3.));
    vec3 L=tp-P;d=length(L);L/=d;float cs=dot(-L,normalize(td)),an=smoothstep(.90,.985,cs)*(.62+.38*smoothstep(.985,.998,cs));vec3 lt=vec3(1.,.93,.80)*to*an*7./(1.+d*d*.16);
    c+=a*lt*(max(dot(N,L),0.)*.42)*mix(.45,1.,ao);
    vec3 H=normalize(L+V);c+=lt*pow(max(dot(N,H),0.),mix(14.,34.,pele))*mix(.006,.035,pele)*ao;c+=(lt*.010+la*.020)*fr*ao;H=normalize(A+V);c+=la*pow(max(dot(N,H),0.),24.)*mix(.010,.05,pele)*oc;
    gl_FragColor=vec4(c,1.);}`});
  const mr=this.rui=new T.Mesh(g,mat(0)),mr2=this.rui2=new T.Mesh(g,mr.material.clone());mr2.material.uniforms={...U,tx:{value:tRui},esp:{value:1}};for(const m of[mr,mr2]){m.position.copy(U.rp.value);m.frustumCulled=false}casa.add(mr);esp.add(mr2);
  // a silhueta dele, vista de frente, para a sombra na porta e no chao
  const rt=new T.WebGLRenderTarget(256,512,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false}),cs=new T.Scene(),co=new T.OrthographicCamera(-.6,.6,2,0,-3,3),mm=new T.Mesh(g,new T.MeshBasicMaterial({color:'#fff',side:T.DoubleSide}));mm.frustumCulled=false;cs.add(mm);const av=K.r.getRenderTarget();K.r.setRenderTarget(rt);K.r.setClearColor(0,1);K.r.clear();K.r.render(cs,co);K.r.setRenderTarget(av);U.si.value=rt.texture}
 // po no ar
 {const n=K.leve?260:700,p=new Float32Array(n*3),r=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*1.9;p[i*3+1]=Math.random()*2.6;p[i*3+2]=-Math.random()*16;r[i]=Math.random()}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('r',new T.BufferAttribute(r,1));
  this.po=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...U,h:{value:900}},vertexShader:`attribute float r;uniform float t,h,ka,kb,to;uniform vec3 tp,td;varying float a;varying vec3 c;void main(){vec3 q=position;q.x+=sin(t*.21+r*40.)*.10;q.y=mod(q.y+t*.012*(r-.3)+sin(t*.3+r*20.)*.03,2.6);q.z+=sin(t*.17+r*70.)*.12;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(h*.0045*(.4+r)/-v.z,9.);vec3 L=q-tp;float d=length(L);float an=smoothstep(.94,.985,dot(L/d,normalize(td)));float la=exp(-min(min(abs(q.z+3.4),abs(q.z+8.)),abs(q.z+12.6))*2.2)*exp(-abs(q.x)*1.5);
   float su=kb*smoothstep(-3.,-16.,q.z);c=vec3(1.,.9,.75)*to*an*1.6/(1.+d*.6)+vec3(1.,.7,.4)*(la*ka*.35+su*.9);a=smoothstep(.15,.7,-v.z);}`,fragmentShader:'varying float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*smoothstep(.5,.0,d)*.5,1.);}'}));casa.add(this.po);this.po.frustumCulled=false}

 /* ---- deserto e seda ---- */
 const SOL=this.sol=new T.Vector3(Math.sin(.25307)*Math.cos(.1501),Math.sin(.1501),-Math.cos(.25307)*Math.cos(.1501)).normalize();
 const nx=E.nx,ny=E.ny,H=K.b64(E.h,Uint16Array),hf=new Uint16Array(nx*ny),hh=this.hh=new Float32Array(nx*ny);for(let i=0;i<H.length;i++){hh[i]=E.lo+(E.hi-E.lo)*H[i]/65535;hf[i]=T.DataUtils.toHalfFloat(hh[i])}
 const tH=new T.DataTexture(hf,nx,ny,T.RedFormat,T.HalfFloatType);tH.minFilter=tH.magFilter=T.LinearFilter;tH.needsUpdate=true;
 const X0=E.x[0],X1=E.x[1],Y0=E.y[0],Y1=E.y[1];this.chao=(x,y)=>{const u=K.cl((x-X0)/(X1-X0))*(nx-1),v=K.cl((y-Y0)/(Y1-Y0))*(ny-1),i=Math.min(nx-2,u|0),j=Math.min(ny-2,v|0),a=u-i,b=v-j,k=j*nx+i;return (hh[k]*(1-a)+hh[k+1]*a)*(1-b)+(hh[k+nx]*(1-a)+hh[k+nx+1]*a)*b};
 const cfg=K.leve?[300,256]:[600,510],gt=new T.PlaneGeometry(X1-X0,Y1-Y0,...cfg);
 const faz=this.fazSeda=w=>K.letra(w,{w:1024,h:256,al:'center',enc:.9,peso:800,borra:0}),emb=faz('DUOTONE');
 const V=this.v={tH:{value:tH},ar:{value:ar},sol:{value:SOL},t:U.t,fr:{value:-1},emb:{value:emb},mp:{value:new T.Vector3(0,0,-1e3)},vto:{value:1},c1:{value:new T.Color('#1222e6')},c2:{value:new T.Color('#ff3b3f')},c3:{value:new T.Color('#5dffae')},op:{value:new T.Vector3(30,0,-(96+OY))},oy:{value:OY},tel:{value:0},lw:{value:1},ms:{value:this.vazio=new T.DataTexture(new Uint8Array(4),1,1)},mb:{value:new T.Vector4(0,0,1,1)},mz:{value:-(96+OY)},son:{value:0},en:{value:30},am:{value:1},ab2:{value:1},ka:U.ka,to:U.to,tp:U.tp,td:U.td};
 const comum=K.ruido+`uniform sampler2D tH,ar,emb,ms;uniform vec4 mb;uniform float mz,son;uniform float t,fr,oy,vto,tel,lw;uniform vec3 sol,mp,c1,c2,c3,op,tp,td;uniform float en,am,ab2,ka,to;
  float casa(vec2 w){return smoothstep(-16.7,-16.0,w.y);}
  vec2 uvd(vec2 w){return vec2((w.x-(${X0.toFixed(2)}))/${(X1-X0).toFixed(2)},((-w.y-oy)-(${Y0.toFixed(2)}))/${(Y1-Y0).toFixed(2)});}
  float hs(vec2 w){return texture2D(tH,uvd(w)).r;}
  float dob(float x){return 1.-sqrt(x*x+.012);}
  float letras(vec2 w){vec2 q=vec2((w.x-30.)/(46.*lw)+.5,(-w.y-oy-133.5)/(14.*lw));if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return texture2D(emb,q).r;}
  float seda(vec2 w){vec2 q=(w-vec2(30.,-172.))*.052;float T=t*.55;q+=.5*vec2(sin(q.y*1.35+T*.22),cos(q.x*1.15-T*.18));q+=.22*vec2(sin(q.y*2.9-T*.2),cos(q.x*2.4+T*.17));
   float a=dob(sin(q.x*1.55+q.y*.95+1.3*sin(q.y*.8+T*.14))),b=dob(sin(q.x*2.7-q.y*2.3+1.7*sin(q.x*.9-T*.16)+T*.12)),c=dob(sin(q.x*5.2+q.y*3.1+2.3*sin(q.y*1.7+T*.1)));
   float d=distance(w,vec2(30.,-(150.+oy)));float vale=smoothstep(3.,34.,d);float h=(a*3.1+b*1.35*a+c*.42*b)*mix(.42,1.,vale)*mix(1.,.55,smoothstep(40.,8.,d));
   h+=1.1*exp(-dot(w-mp.xz,w-mp.xz)*.028)*-1.5;return h+.6;}
  float frente(vec2 w){return smoothstep(0.,1.,(fr-distance(w,op.xz)+(vn(w*.16)-.5)*7.)/9.);}
 `;
 const mt=new T.ShaderMaterial({uniforms:V,vertexShader:comum+`varying vec3 p;varying float k;void main(){vec3 q=position;vec2 w=vec2(q.x,-(q.y+${((Y0+Y1)/2).toFixed(2)}+oy));k=frente(w);float h=k<.999?hs(w):0.;h-=casa(w)*.62*smoothstep(en-2.4,en+.6,w.y+(vn(w*vec2(1.7,.9))-.5)*1.1);if(k>.001)h=mix(h,seda(w),k)+sin(k*3.1416)*1.6;p=vec3(w.x,h,w.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:comum+`varying vec3 p;varying float k;
  vec3 est(vec3 r,float ru){float a=smoothstep(.55-ru,.98,dot(r,normalize(vec3(-.55,.62,-.45)))),b=smoothstep(.72-ru,1.,dot(r,normalize(vec3(.75,.45,-.35)))),c=smoothstep(.75-ru,1.,dot(r,normalize(vec3(.1,.35,.95))));return vec3(1.,.98,.95)*a*a*3.4+vec3(.75,.86,1.)*b*b*2.2+vec3(1.,.9,.85)*c*c*.9;}
  void main(){vec2 w=p.xz;vec3 V=normalize(cameraPosition-p);float D=distance(cameraPosition,p);vec3 c=vec3(0);
   if(k<.999){float e=.42;vec3 N=normalize(vec3(hs(w-vec2(e,0))-hs(w+vec2(e,0)),2.*e,hs(w-vec2(0,e))-hs(w+vec2(0,e))));vec3 I=texture2D(ar,uvd(w)).rgb;I=I*I*3.;
    if(son>.5){float sh=0.;for(int i=0;i<5;i++){float k=(mz+(float(i)-2.)*1.1-p.z)/sol.z;if(k>0.){vec2 q=(p.xy+sol.xy*k-mb.xy)/mb.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)sh=max(sh,texture2D(ms,q,log2(1.+k*.22)).r);}}I=mix(I,I*vec3(.24,.36,.56),sh);}
    float lit=clamp((I.r-I.b*1.12)*1.5,0.,1.);
    // ondinhas do vento
    vec2 dir=normalize(vec2(.94,.34));float wr=fbm(w*.55)*2.6+fbm(w*.12)*5.;float ph=dot(w,vec2(dir.x,dir.y))*7.4+wr;float fd=1./(1.+D*D*.0042);float rp=cos(ph)*.55+cos(ph*2.+.8)*.18;vec2 gr=dir*rp*fd*.62;float ph2=dot(w,vec2(.2,1.))*2.1+wr*.7;gr+=vec2(.2,1.)*cos(ph2)*.10/(1.+D*.02);
    float gz=(hash(floor(w*60.))-.5)*fd;float so=dot(gr,normalize(sol.xz));vec3 a=vec3(.71,.445,.235)*(.90+.2*fbm(w*.9))*(1.+gz*.35);
    c=a*I*(1.+so*lit*1.5+dot(gr,vec2(.5,-.4))*.25*(1.-lit));
    // graos que brilham
    vec2 g=w*34.;vec2 id=floor(g);float s1=hash(id+floor(dot(V.xz,vec2(31.,17.))*6.));c+=vec3(1.,.85,.6)*step(.9965,s1)*lit*fd*4.*smoothstep(.5,.1,length(fract(g)-.5));
    // luz rasante
    c+=vec3(1.,.55,.22)*lit*pow(1.-max(dot(N,V),0.),5.)*.35;
    // areia a correr
    vec2 q=vec2(dot(w,dir),dot(w,vec2(-dir.y,dir.x)));float st=fbm(vec2(q.x*.09-t*1.5,q.y*.75+fbm(q*.05)*3.));st=smoothstep(.52,.86,st)*smoothstep(.0,.6,fbm(vec2(q.x*.02-t*.25,q.y*.05))*1.3);c+=vec3(1.,.66,.36)*st*(.10+.5*lit)*.75*vto;
    vec3 vd=-V;float hz=1.-exp(-max(0.,D-12.)*.0062);float sa=max(dot(vd,sol),0.);vec3 hc=mix(vec3(.60,.40,.29),vec3(1.65,.92,.42),pow(sa,5.))*(.75);c=mix(c,hc,hz*.86);c*=am;
    // a areia que entra em casa: orla roida, e so a luz que la chega
    float cs=casa(w);if(cs>.01&&en<20.){if(p.y<.004+.030*fbm(w*7.)*fbm(w*31.)*2.)discard;}
    if(cs>.001){vec3 L=tp-p;float d=length(L);L/=d;float an=smoothstep(.90,.985,dot(-L,normalize(td)));vec3 z=c*mix(ab2*exp(-max(0.,w.y+16.)*.30),1.,ab2*ab2)+a*(vec3(1.,.72,.42)*ka*.34+vec3(1.,.93,.80)*to*an*2.2/(1.+d*d*.16)*max(.15,dot(N,L)))*(1.-ab2);c=mix(c,z,cs);}}
   if(k>.001){float e=.16;float h0=seda(w),hx=seda(w+vec2(e,0)),hy=seda(w+vec2(0,e));vec3 N=normalize(vec3(h0-hx,e,h0-hy));vec3 G=normalize(cross(N,normalize(vec3(.35,0.,1.))));
    // fio do tecido
    float fi=(vn(vec2(dot(w,vec2(.94,.34))*26.,dot(w,vec2(-.34,.94))*1.6))-.5)*.10/(1.+D*.03);N=normalize(N+G*fi);
    vec2 q=w*.021;float n1=fbm(q+vec2(0.,t*.012)),n2=fbm(q*1.4+9.);vec3 b=mix(c1,c2,smoothstep(.42,.62,n1+(w.x-30.)*.004));b=mix(b,c3,smoothstep(.62,.72,n2)*.75);b=mix(b,c1*.6,smoothstep(.55,.35,n2)*.4);
    vec3 R=reflect(-V,N);float f=pow(1.-max(dot(N,V),0.),3.);vec3 l1=est(R,.30),l2=est(R,.06);float df=max(dot(N,normalize(vec3(-.5,.75,-.4))),0.);
    float le_=smoothstep(.42,.58,letras(w));vec3 b2=mix(mix(c2,c1,smoothstep(.42,.62,n1+(w.x-30.)*.004)),vec3(1.),.72);b=mix(b*b*1.25+b*.05,b2,le_);vec3 z=b*(.014+.34*df*df)+b*l1*.40+mix(b,vec3(1.),.35)*l2*l2*.055+b*f*.16;z*=.16+.84*smoothstep(-.2,3.0,h0);float dd=distance(w,vec2(30.,-(150.+oy)));z*=mix(1.,.12,smoothstep(26.,88.,dd));z*=1.-tel*.0;
    float bd=smoothstep(0.,.25,k)*smoothstep(1.,.35,k);c=mix(c,z,smoothstep(.25,.75,k))+vec3(1.,.72,.42)*bd*.9;}
   gl_FragColor=vec4(c,1.);}`});
 const terra=this.terra=new T.Mesh(gt,mt);terra.frustumCulled=false;s.add(terra);
 // letras
 const gl=K.geo(E.g);const ml=new T.ShaderMaterial({uniforms:{...V,l:{value:le},some:{value:0}},side:T.DoubleSide,vertexShader:'varying vec3 p,n;varying vec2 u;void main(){vec3 q=position;q.z-=20.15;p=q;n=normal;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}',
  fragmentShader:comum+`uniform sampler2D l;varying vec3 p,n;varying vec2 u;void main(){vec3 V=normalize(cameraPosition-p);float D=distance(cameraPosition,p);vec3 I=texture2D(l,u).rgb;I=I*I*3.;vec2 q=abs(n.z)>.6?p.xy:(abs(n.x)>.5?p.zy:p.xz);float h=p.y-hs(p.xz);float cam=fbm(vec2(q.x*.25,q.y*1.9));vec3 a=vec3(.60,.38,.215)*(.74+.4*cam)*(.86+.28*fbm(q*2.6));a*=.86+.2*vn(q*17.);a=mix(a,vec3(.71,.445,.235),smoothstep(1.4,.0,h+cam*1.2));vec3 c=a*I;
   vec3 vd=-V;float sa=max(dot(vd,sol),0.);float ri=pow(1.-abs(dot(normalize(n),V)),3.);c+=vec3(1.4,.75,.32)*ri*pow(sa,3.)*.5;float hz=1.-exp(-max(0.,D-12.)*.0062);vec3 hc=mix(vec3(.60,.40,.29),vec3(1.65,.92,.42),pow(sa,5.))*.75;c=mix(c,hc,hz*.86);gl_FragColor=vec4(c*am,1.);}`});const le1=this.letras=new T.Mesh(gl,ml);s.add(le1);le1.frustumCulled=false;
 this.mp=new T.ShaderMaterial({uniforms:ml.uniforms,side:T.DoubleSide,vertexShader:'varying vec3 p,n;varying vec2 u;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;n=normalize(mat3(modelMatrix)*normal);u=uv;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:ml.fragmentShader.replace('vec3 I=texture2D(l,u).rgb;I=I*I*3.;','vec3 nn=normalize(n);float ao=.45+.55*smoothstep(0.,7.,p.y-hs(p.xz));vec3 I=vec3(.34,.27,.25)*(.6+.4*nn.y)*ao+vec3(1.72,1.17,.65)*max(dot(nn,sol),0.)+vec3(.26,.14,.07)*(.6-.4*nn.y)*(1.2-.5*ao);')});this.ar=[ar,ar0];
 // ceu
 const ceu=this.ceu=new T.Mesh(new T.SphereGeometry(700,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{...V,k:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',
  fragmentShader:K.ruido+`uniform vec3 sol;uniform float k,t,am;varying vec3 d;void main(){vec3 v=normalize(d);float sa=max(dot(v,sol),0.),y=max(v.y,0.);vec3 c=mix(vec3(.60,.40,.29),vec3(.17,.20,.27),smoothstep(0.,.55,y));c=mix(c,vec3(1.65,.92,.42),pow(sa,5.)*(1.-smoothstep(0.,.8,y)*.6))*.75;c+=vec3(1.,.55,.22)*pow(sa,40.)*1.1+vec3(1.,.8,.5)*pow(sa,900.)*7.+vec3(1.,.9,.7)*smoothstep(.99955,.99975,sa)*60.;
   float n=fbm(vec2(atan(v.x,-v.z)*5.,y*16.)+vec2(t*.006,0.));c+=vec3(1.,.6,.35)*smoothstep(.5,.85,n)*.10*smoothstep(.03,.14,y)*(1.-smoothstep(.2,.5,y));
   vec3 z=vec3(.006,.007,.012)+vec3(.05,.07,.20)*pow(max(0.,1.-abs(v.y-.05)*2.2),3.)*.35;c=mix(c,z,k);gl_FragColor=vec4(c*am,1.);}`}));ceu.renderOrder=-1;ceu.frustumCulled=false;s.add(ceu);
 // areia no ar
 {const n=K.leve?1200:4200,p=new Float32Array(n*3),r=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=Math.random();p[i*3+1]=Math.random();p[i*3+2]=Math.random();r[i]=Math.random()}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('r',new T.BufferAttribute(r,1));
  this.areia=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...V,h:{value:900},o:{value:1}},vertexShader:`attribute float r;uniform float t,h;uniform vec3 sol;varying float a;void main(){vec3 b=vec3(46.,9.,46.);vec3 q=position*b;q+=vec3(-t*(3.5+r*6.),sin(t*.9+r*50.)*.5,t*(1.+r*2.));vec3 c=cameraPosition+vec3(0.,1.2,-16.);q=mod(q-c+b*.5,b)-b*.5+c;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(h*.020*(.25+r*r)/-v.z,1.,7.);vec3 d=normalize(q-cameraPosition);a=(.25+3.*pow(max(dot(d,sol),0.),6.))*smoothstep(.5,3.,-v.z)*smoothstep(26.,12.,-v.z)*step(-(1e3),q.y);}`,fragmentShader:'uniform float o;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.66,.34)*a*o*smoothstep(.5,.1,d)*.30,1.);}'}));this.areia.frustumCulled=false;s.add(this.areia)}

 /* ---- telemovel ---- */
 const tel=this.tel=new T.Group();s.add(tel);const HT=24,WT=HT*.4602,R=WT*.155;this.HT=HT;this.WT=WT;
 const caixa=(w,h,r,d,b)=>{const q=new T.Shape(),x=-w/2,y=-h/2;q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.absarc(x+w-r,y+r,r,-Math.PI/2,0);q.lineTo(x+w,y+h-r);q.absarc(x+w-r,y+h-r,r,0,Math.PI/2);q.lineTo(x+r,y+h);q.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);q.lineTo(x,y+r);q.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);if(!d)return new T.ShapeGeometry(q,24);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:24});g.translate(0,0,-d-b);return g};
 s.environment=K.amb;tel.add(new T.Mesh(caixa(WT+.18,HT+.18,R+.09,.75,.16),new T.MeshStandardMaterial({color:'#b9bcc4',metalness:1,roughness:.24,envMapIntensity:1.1})));
 const vid=new T.Mesh(caixa(WT+.16,HT+.16,R+.08),new T.MeshStandardMaterial({color:'#020203',metalness:.2,roughness:.08}));vid.position.z=.012;tel.add(vid);
 // as costas
 {const f=-1.07,W=new T.MeshStandardMaterial({color:'#101116',metalness:.55,roughness:.34,envMapIntensity:1.2}),co=new T.Mesh(caixa(WT-.1,HT-.1,R-.03),W);co.rotation.y=Math.PI;co.position.z=f-.012;tel.add(co);const il=new T.Mesh(caixa(4.9,5.1,1.25,.16,.07),new T.MeshStandardMaterial({color:'#191b21',metalness:.6,roughness:.25}));il.rotation.y=Math.PI;il.position.set(WT/2-3.1,HT/2-3.2,f-.26);tel.add(il);const vi=new T.MeshStandardMaterial({color:'#050609',metalness:.3,roughness:.04}),an=new T.MeshStandardMaterial({color:'#8b8f98',metalness:1,roughness:.25});for(const[x,y]of[[1.15,1.2],[1.15,-1.2],[-1.1,0]]){const a=new T.Mesh(new T.CylinderGeometry(.98,1.02,.34,48),an),b=new T.Mesh(new T.CylinderGeometry(.80,.80,.36,48),vi);for(const m of[a,b]){m.rotation.x=Math.PI/2;m.position.set(WT/2-3.1+x,HT/2-3.2+y,f-.42);tel.add(m)}}
  const lt=K.letra('duotone',{w:1024,h:256,alt:.62,esp:-.045,peso:700,larg:'semi-expanded'}),lo=new T.Mesh(new T.PlaneGeometry(7,1.75),new T.ShaderMaterial({transparent:true,uniforms:{t:{value:lt}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(vec3(.62,.63,.68),texture2D(t,u).r);}'}));lo.rotation.y=Math.PI;lo.position.set(0,-1,f-.03);tel.add(lo)}
 const ge=caixa(WT-.28,HT-.28,R-.12);{const p=ge.attributes.position,u=ge.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/(WT-.28)+.5,p.getY(i)/(HT-.28)+.5)}
 this.ecra=new T.ShaderMaterial({uniforms:{a:{value:tx[0]},b:{value:tx[1]},k:{value:0},m:{value:new T.Vector2},g:{value:1.25}},vertexShader:'varying vec2 u;varying vec3 n,p;void main(){u=uv;p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
  fragmentShader:'uniform sampler2D a,b;uniform float k,g;uniform vec2 m;varying vec2 u;varying vec3 n,p;void main(){vec3 c;float s=k;vec2 q=u;if(q.x<1.-s)c=texture2D(a,vec2(q.x+s*.32,q.y)).rgb*(1.-s*.75);else c=texture2D(b,vec2(q.x-(1.-s),q.y)).rgb;vec3 V=normalize(cameraPosition-p);float f=pow(1.-max(dot(n,V),0.),4.);c=c*g+vec3(.8,.88,1.)*f*.35;float l=smoothstep(.10,.0,abs(q.x*.8+q.y*.35-.75+m.x*.5))*.025;gl_FragColor=vec4(c+l,1.);}'});const ec=new T.Mesh(ge,this.ecra);ec.position.z=.03;tel.add(ec);this.tx=tx;
 // o botao de metal, em geometria, para se poder chegar perto
 this.bot=new T.Mesh(new T.CircleGeometry(1,96),K.metal=new T.ShaderMaterial({transparent:true,uniforms:{t:U.t,m:{value:new T.Vector2},ic:{value:1},o:{value:1},lu:{value:1.2},co:{value:new T.Vector3}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:K.ruido+`uniform float t,ic,o,lu;uniform vec2 m;uniform vec3 co;varying vec2 q;void main(){float r=length(q),a=atan(q.y,q.x);float ri=vn(vec2(r*230.,a*.7))*.55+vn(vec2(r*90.,a*.4+4.))*.45;float w=a+m.x*.9;float l=pow(abs(cos(w*1.-.55)),7.)*1.0+pow(abs(cos(w*1.+.75+m.y*.5)),16.)*.85+pow(abs(cos(w*1.5+2.1)),24.)*.25;float v=.17+l*(.62+.4*ri)+(ri-.5)*.16;v*=mix(1.,.62,smoothstep(.0,.12,abs(r-.905)-.0)*step(.905,r));v+=smoothstep(.02,.0,abs(r-.955))*.55*(.4+l);v*=1.-smoothstep(.015,.0,abs(r-.90))*.75;
   vec2 b=abs(vec2(abs(q.x)-.095,q.y))-vec2(.042,.225);float d=length(max(b,0.))+min(max(b.x,b.y),0.)-.018;v=mix(v,.012,smoothstep(.008,-.004,d)*ic);gl_FragColor=vec4(vec3(1.,.985,.965)*v*lu,o*smoothstep(1.,.985,r)*(co.y>0.?step(co.x+q.x*co.y,co.z):1.));}`}));
 const RB=(126/780/2)*(WT-.28)*1.02;this.RB=RB;this.bot.scale.setScalar(RB);this.bx=(460/921-.5)*(WT-.28);this.bot.position.set(this.bx,(.5-1643.5/2001)*(HT-.28),.06);tel.add(this.bot);

 this.ronda={n:0,l:0,f:0,h:0,e:0,s:0};
 // ate onde ja entrou a areia no corredor
 this.enche=K.trilho([[19.5,-18],[20.2,-16.2],[21.0,-14.6],[21.7,-13.2],[22.7,-11],[23.6,-5],[24.4,30]]);
 // trilhos: [t, x, y(altura), profundidade] e para onde olha
 const d=y=>-(y+OY);
 this.pos=K.trilho([[5,0,1.62,.38],[z.dentro,0,1.6,-.35],[12.5,.12,1.56,-3.6],[z.apaga,.04,1.52,-5.6],[17.6,-.06,1.5,-8.4],[z.porta,0,1.5,-11.3],[z.fora-1.2,0,1.56,-14.9],[z.fora,0,1.68,-16.6],[27.5,.6,2.6,d(6)],[31,5,4.3,d(26)],[35,18,5.0,d(56)],[37.6,27.5,7.0,d(80)],[z.o,30,8.9,d(96)],[41,30.2,9.6,d(105)],[z.telefone,33,11.6,d(112)],[48,27,10.4,d(117)],[52,34.5,12.0,d(122)],[55,30,9.6,d(130)],[z.botao,30,0,d(143)],[z.lata,30,0,d(147)]]);
 this.olha=K.trilho([[5,0,1.45,-12],[z.dentro,0,1.42,-14],[z.apaga,0,1.32,-18],[17,-.25,1.35,-20],[z.porta,0,1.3,-24],[z.fora,0,1.75,-34],[27.5,-6,6.5,d(70)],[31,2,8.2,d(96)],[35,28,8.6,d(100)],[37.6,30,8.7,d(118)],[z.o,30,9.0,d(138)],[z.telefone,30,10.5,d(150)],[48,30,11.4,d(151)],[52,30,12.4,d(151)],[55,30,9,d(151)],[z.botao,30,0,d(152)]]);
 this.rr=K.rt(8,8,{depthBuffer:true});this.ba=new T.Vector3;this.at=new T.Vector3;
 },
 mede(){this.rr.setSize(K.W>>1,K.H>>1)},
 antes(t){if(!this.casa.visible)return;const c=this.casa.visible,tv=this.terra.visible;this.casa.visible=false;this.terra.visible=false;const lv=this.letras.visible;this.letras.visible=false;this.ceu.visible=false;this.areia.visible=false;this.tel.visible=false;this.esp.visible=true;this.u.re.value=null;K.r.setRenderTarget(this.rr);K.r.render(this.cena,this.cam);this.esp.visible=false;this.casa.visible=c;this.terra.visible=tv;this.ceu.visible=tv;this.letras.visible=lv;this.areia.visible=this.vaA;this.u.re.value=this.rr.texture},
 quadro(t,dt){const z=K.t,u=this.u,v=this.v,c=this.cam,T=K.T;u.t.value=K.tempo;const sx=K.m.sx,sy=K.m.sy;
  const P=this.pos(t),L=this.olha(t),d=y=>-(y+this.OY);
  // o telemovel sobe da seda
  const sobe=K.ss(z.o+.3,z.telefone+1.2,t);this.tel.visible=sobe>0;const by=K.mix(-13,12.6,1-Math.pow(1-sobe,2.2));this.tel.position.set(30,by,d(150));this.tel.rotation.set(0,Math.sin(K.tempo*.3)*.03*(1-K.ss(53,56,t))+sx*.06*(1-K.ss(53,56,t)),0);if(t>43){const s=1-K.ss(52.8,54.6,t);this.tel.rotation.y+=K.g.x*s;this.tel.rotation.x=K.g.y*.5*s}this.bot.position.x=this.bx;this.bot.getWorldPosition(this.ba);
  // aproximacao ao botao
  const zb=K.ss(54.5,z.lata,t);const pp=this.at.set(P[0],P[1],P[2]);if(t>54){const f=Math.tan(c.fov*Math.PI/360),dist=this.RB/f/(.60*Math.min(1,K.asp*1.0));const lg=Math.exp(K.mix(Math.log(20),Math.log(dist),K.ss(54,z.lata-.4,t)));pp.lerp(new T.Vector3(this.ba.x,this.ba.y,this.ba.z+lg),K.ss(54,56.5,t));L[0]=K.mix(L[0],this.ba.x,K.ss(54,56.5,t));L[1]=K.mix(L[1],this.ba.y,K.ss(54,56.5,t));L[2]=K.mix(L[2],this.ba.z,K.ss(54,56.5,t))}
  const den=t<z.fora,mao=(1-K.ss(54,57,t));
  // passo e respiracao
  if(den){const an=-P[2],pa=1-K.ss(z.fora-1,z.fora,t);pp.x+=Math.sin(an*2.1)*.022*pa;pp.y+=Math.abs(Math.sin(an*2.1))*.026*pa}else pp.y=Math.max(pp.y,t<z.o+1?this.chao(pp.x,-pp.z-this.OY)+1.5:0);
  const sai=K.ss(z.fora-.4,z.fora+4.6,t);pp.x+=(sx*K.mix(.10,1,sai)+Math.sin(K.tempo*.4)*K.mix(.012,.10,sai))*mao;pp.y+=(sy*K.mix(.06,.5,sai)+Math.sin(K.tempo*.53)*K.mix(.01,.07,sai))*mao;c.position.copy(pp);
  const dl=Math.hypot(L[0]-pp.x,L[2]-pp.z)*mao;const rol=t>z.fora&&t<54?Math.sin((t-z.fora)*.33)*.045:0;c.up.set(Math.sin(rol+sx*.012*mao),1,0);const yg=t>26&&t<40?K.cl(K.g.x,-.9,.9)*.7:0;c.lookAt(L[0]+sx*dl*.085+Math.tan(yg)*dl,L[1]+sy*dl*.06,L[2]);
  K.fov(c,t<53?K.mix(K.mix(58,64,K.ss(z.porta,z.fora-.6,t)),56,K.ss(z.fora-.6,z.fora+5.4,t)):K.mix(56,34,K.ss(53,z.lata,t)),1.32);
  // luzes da casa
  const T0=K.tempo;let ka=1;const f=(a,b)=>t>a&&t<b;if(f(12.2,12.45)||f(13.1,13.2)||f(13.9,14.2))ka=.12+.5*(Math.sin(T0*70)>.2);if(t>z.apaga&&t<16.6)ka=0;if(t>=16.6&&t<17.15)ka=(Math.sin(T0*47)>-.1&&t>16.7)?.85:.0;if(t>=17.15&&t<18.6)ka=0;if(t>=18.6)ka=.22*K.ss(19.02,19.8,t)*(1-K.ss(z.porta,z.porta+2,t));
  this.ka=ka;const ab=K.ss(z.porta-.3,z.porta+3.0,t),kb=ab*ab;u.ka.value=ka;u.kb.value=kb*.62;u.kc.value=(.7+.3*Math.sin(T0*9)*Math.sin(T0*5.3))*(t>12.6?1:.8)*(1-kb*.7);u.ab.value=ab;
  const es=(t>z.apaga-.1&&t<z.porta+2)?1-K.ss(z.porta,z.porta+2,t):0;this.lt=(this.lt||0)+((es>0?es*1:.0)-(this.lt||0))*(dt<.001?1:Math.min(1,dt*14));u.to.value=this.lt*(f(18.70,18.76)||f(18.80,19.0)?0:1);
  u.tp.value.copy(c.position).add(new T.Vector3(.12,-.16,.05));const dir=new T.Vector3(sx*.92,sy*.80,-1);{const h=Math.tan(c.fov*Math.PI/360);dir.set(K.m.lx*h*K.asp,K.m.ly*h,-1)}dir.applyQuaternion(c.quaternion);u.td.value.lerp(dir,(dt<.001?1:Math.min(1,dt*9)));
  for(const p of this.portas)p.rotation.y=ab*1.95;this.vao.visible=ab>.05;this.vao.material.color.setRGB(5*ab,3.4*ab,1.9*ab);{const e=.004+.05*u.to.value;this.lam.color.setRGB(9*ka+e,6.2*ka+e*.8,3.3*ka+e*.6)}
  // desde que a luz falha, o Rui esta no corredor: so se ve onde a lanterna aponta. Se a luz o larga, ele chega-se
  const rv=t>z.apaga+.04&&t<18.9,R=this.ronda;this.rui.visible=this.rui2.visible=rv;u.rv.value=rv?1:0;
  if(!rv){R.n=R.l=R.f=R.h=R.e=R.s=0;u.rp.value.set(.05,0,-14.7)}
  else{const rp=u.rp.value,lp=u.tp.value,v0=this.at.set(rp.x-lp.x,1.35-lp.y,rp.z-lp.z).normalize(),cs=v0.dot(dir.copy(u.td.value).normalize()),ve=(cs>.968&&u.to.value>.4)||ka>.4;
   R.e=Math.max(0,R.e-dt);if(ve){if(!R.s&&dt>.001){R.s=1;SOM.toque(R.n?52:64,.75,1.5);R.e=.34}R.l+=dt;R.f=0}else if(R.l>.4){R.f+=dt;if(R.f>.55&&ka<.1){R.n++;R.l=R.f=R.s=0;const lon=R.n===1?5:3.1;rp.set(R.n%2?-.30:.26,0,Math.max(-14.7,c.position.z-lon))}}
   if(c.position.z-rp.z<2.2){rp.set(.05,0,-14.7);R.n=R.l=R.f=R.s=0;R.e=.6}
   if(R.e>.42)u.to.value=0;else if(R.e>0)u.to.value*=Math.sin(R.e*62)>-.25?1:.12;
   R.h+=((R.l>.5?1:0)-R.h)*(1-Math.exp(-dt*3));this.rui.position.copy(rp);this.rui2.position.copy(rp)}
  // primeiro olha para o chao; depois levanta a cabeca e segue quem anda
  {const k=Math.max(K.ss(16.85,17.75,t),R.h),rp=u.rp.value,dx=c.position.x-rp.x,dz=c.position.z-rp.z;u.cab.value.set(K.cl(Math.atan2(dx,dz),-.5,.5)*k+.10*(1-k),K.mix(.42,.10,k),K.mix(.03,.11,k))}
  this.po.material.uniforms.h.value=this.areia.material.uniforms.h.value=K.H;
  const casa=t<z.fora+1.2,fora=t>z.porta-.6;this.casa.visible=casa;this.esp.visible=false;this.terra.visible=this.ceu.visible=fora;this.letras.visible=fora&&t<z.o+2;this.vaA=this.areia.visible=t>z.porta+1&&t<z.o+3;this.areia.material.uniforms.o.value=K.ss(z.porta+1,z.porta+2.8,t)*(1-K.ss(z.o,z.o+2.5,t));v.en.value=t>24.4?30:this.enche(t)[0];v.am.value=K.ss(19.5,20.7,t);v.ab2.value=ab*ab;
  u.rs.value.set(K.W,K.H);
  // onda de seda a sair do O
  v.fr.value=t<z.o-1.2?-20:Math.pow(K.lin(z.o-1.2,z.telefone+1,t),1.5)*150;this.ceu.material.uniforms.k.value=K.ss(z.o-.4,z.telefone-1.4,t);v.vto.value=1;v.lw.value=K.mix(1,.52,K.alto);
  {const q=new T.Vector3(K.m.lx,K.m.ly,.5).unproject(c).sub(c.position).normalize();if(q.y<-.02&&t>z.o+2){const k=(2-c.position.y)/q.y;v.mp.value.set(c.position.x+q.x*k,0,c.position.z+q.z*k)}else v.mp.value.set(0,0,1e4)}
  // ecras: leitor, casa, biblioteca, descobrir, equalizador, leitor
  const sq=[0,1,3,2,4,0],i0=46.2,pa=1.55,q=K.cl((t-i0)/pa,0,sq.length-1),n=Math.min(sq.length-2,Math.floor(q)),fr=K.ss(.55,1,q-n),e=this.ecra.uniforms;e.a.value=this.tx[sq[n]];e.b.value=this.tx[sq[n+1]];e.k.value=fr;e.m.value.set(sx,sy);const bu=K.metal.uniforms;
  // o botao vai agarrado ao ecra do leitor: desliza, escurece e corta-se com ele
  const en=sq[n+1]===0,LE=this.WT-.28,ds=en?1-fr:-fr*.32;this.bot.visible=en?fr>0:sq[n]===0&&fr<1;this.bot.position.x=this.bx+ds*LE;bu.o.value=1;bu.co.value.set(460/921+ds,this.RB/LE,en?1:1-fr);bu.m.value.set(sx,sy);bu.ic.value=1;const pr=K.ss(57.2,57.45,t)*(1-K.ss(57.5,57.8,t));this.bot.scale.setScalar(this.RB*(1-.10*pr));bu.lu.value=(1.2-.35*pr)*(en?1:1-fr*.75);this.rb=this.bot.scale.x/Math.tan(c.fov*Math.PI/360)/Math.max(.01,c.position.z-this.ba.z);if(t>45)SOM_BOTAO(t);
  // olho a habituar-se a luz
  this.exp=t<z.fora?K.mix(1.12,1.7,K.ss(z.apaga,z.apaga+1,t))-K.ss(z.porta+.5,z.fora,t)*.75:K.mix(.95,.86,K.ss(z.fora,z.fora+2.4,t));if(t>z.o)this.exp=K.mix(.86,1.05,K.ss(z.o,z.telefone,t));
  this.ne=0;this.br=K.mix(.10,.16,K.ss(z.porta,z.fora,t));{const k=K.ss(z.fora-1.6,z.fora+1.8,t);this.vg=K.mix(.75,.45,k);this.gr=K.mix(.06,.045,k);this.ca=K.mix(1.8,1.1,k);this.di=K.mix(.9,1,k);this.lim=K.mix(1,1.35,k)}
 }};
