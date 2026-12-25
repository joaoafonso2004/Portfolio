// Liminal: do escuro acendem-se as salas, a palavra esta recortada na parede, e entra-se pelo I.
MUNDOS.quartos={async cria(){const T=K.T,s=this.cena=new T.Scene(),D=DADOS.v.quartos;this.cam=new T.PerspectiveCamera(42,1,.04,120);s.background=new T.Color(0,0,0);
 const dt=u=>K.tex(u,{dados:1,semMip:1}),[la,lb,lc,fa]=await Promise.all([D.a,D.b,D.c,D.fa].map(dt)),pr=new T.DataTexture(new Uint8Array(4),1,1);pr.needsUpdate=true;
 const U=this.u={ba:{value:new T.Vector4(0,0,0,0)},kb:{value:0},kc:{value:0},ne:{value:0},t:{value:0},fz:{value:0}};
 const mat=o=>new T.ShaderMaterial({uniforms:{...U,...o},side:T.DoubleSide,vertexShader:'attribute float aM;varying float m;varying vec3 p,n;varying vec2 u;void main(){m=aM;p=position;n=normal;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
  fragmentShader:K.ruido+`uniform sampler2D la,lb,lc;uniform vec4 ba;uniform float kb,kc,ne,t,fz;varying float m;varying vec3 p,n;varying vec2 u;const vec2 LT[5]=vec2[5](vec2(-.75,-6.6),vec2(-3.1,-10.8),vec2(-1.1,-15.3),vec2(.9,-20.4),vec2(1.7,-26.6));
  // as luzes vao abaixo aos bocados, do principio para o fim das salas
  float banco(float y){float a=smoothstep(6.6,8.6,y),b=smoothstep(13.6,15.6,y),c=smoothstep(21.,23.,y);return mix(mix(mix(ba.x,ba.y,a),ba.z,b),ba.w,c);}
  void main(){int M=int(m+.5);vec3 P=p,N=normalize(n);float y=-P.z,k=banco(y);vec3 A=texture2D(la,u).rgb,B=texture2D(lb,u).rgb,C=texture2D(lc,u).rgb;vec3 I=A*A*ESC*k+B*B*ESB*kb*vec3(1.12,.55,.62)+C*C*ESD*kc;
   vec3 a=vec3(.5);vec3 e=vec3(0.);float d=length(cameraPosition-P);I+=vec3(.95,.93,.62)*.018*k*step(.45,y);I*=mix(vec3(1.),vec3(1.42),step(.45,y));
   // as mesmas superficies do jogo: papel verde-amarelo liso, alcatifa entrancada, placas de 1,5 por 1 m com rachas
   if(M==MPAR||M==MVER){vec2 q=vec2(abs(N.x)>.5?P.z:P.x,P.y);float f=fbm(q*vec2(.8,.6)+3.),h=fbm(q*7.),w=fwidth(q.x)+fwidth(q.y);a=vec3(.45,.415,.075)*(.88+.22*f)*(.96+.08*h);
    a*=1.-.06*smoothstep(.60,.70,fbm(q*3.1+11.))*smoothstep(.62,.5,fbm(q*.7+5.));a*=1.-.34*smoothstep(.5,.0,q.y)*smoothstep(.35,.7,fbm(q*vec2(5.,2.2)));a*=mix(1.,.95+.10*hash(floor(q*150.)),smoothstep(.02,.004,w));}
   else if(M==MCHA){float f=fbm(P.xz*.8),h=fbm(P.xz*9.),w=fwidth(P.x)+fwidth(P.z);a=vec3(.37,.325,.10)*(.86+.24*f)*(.93+.14*h);vec2 g=P.xz*52.;float tr=sin(g.x*3.14159)*sin(g.y*3.14159);a*=mix(1.,.80+.36*abs(tr)*(.8+.4*hash(floor(g))),smoothstep(.055,.008,w));}
   else if(M==MTEC){vec2 T=vec2(1.5,1.),id=floor(P.xz/T+.5),g=abs(fract(P.xz/T+.5)-.5)*T;g=T*.5-g;float w=fwidth(P.x)+fwidth(P.z),l=min(g.x,g.y),f=fbm(P.xz*1.2+2.),h=fbm(P.xz*21.),r=hash(id+3.);a=vec3(.40,.335,.15)*(.78+.34*f)*(.88+.22*h)*(.9+.16*r);
    a*=1.-.15*smoothstep(.05,.0,abs(length(P.xz-id*T-(r-.5)*.8)-.18-.2*hash(id+9.)))*step(.55,hash(id+5.));a*=mix(.42,1.,smoothstep(.006,.020+w*.5,l));float cr=abs(vn(P.xz*1.3+20.)+.16*vn(P.xz*9.)-.58);a*=1.-.72*smoothstep(.010+w*.3,.0,cr)*step(.78,hash(id+1.));}
   else if(M==MPAI){float id=hash(floor(P.xz/2.+40.)),fl=id>.86?.72+.28*step(.25,hash(vec2(floor(t*17.),id))):1.;e=vec3(1.,.985,.80)*4.6*(.7+.3*id)*k*fl;a=vec3(.3);}
   else if(M==MLAT){vec2 b=vec2(9.);for(int i=0;i<5;i++){vec2 o=P.xz-LT[i];if(dot(o,o)<dot(b,b))b=o;}float r=length(b);a=N.y>.7?mix(vec3(.74,.73,.62),vec3(.06),max(smoothstep(.090,.094,r),step(abs(b.y+.004),.022)*step(abs(b.x),.066)*step(.4,fract(b.x*48.+floor(b.y*90.)*.4)))):vec3(.10,.10,.08)+.3*step(abs(P.y-.052),.004);}
   else if(M==MCAX)a=vec3(.74,.53,.05)*(.85+.25*fbm(P.xy*30.));else if(M==MCIN){a=vec3(.30,.29,.25);if(N.y<-.5)e=vec3(1.,.30,.16)*1.9*kb*(.82+.18*step(.3,hash(vec2(floor(t*11.),2.))));}else a=vec3(.045);
   vec3 c=a*I+e;c=mix(c,vec3(.075,.072,.030)*k,pow(clamp((d-9.)/33.,0.,1.),1.8)*step(.45,y)*.9);
   // po no ar das salas: de longe a palavra e' uma so mancha de luz
   float dentro=smoothstep(.2,1.4,y);c=mix(c,vec3(3.3,2.85,1.05)*k,dentro*ne*(1.-exp(-y*.16)));
   c+=vec3(.010,.0085,.0035)*k*(1.-dentro)*a;
   c*=mix(1.-smoothstep(3.5,8.5,P.y),1.,dentro);gl_FragColor=vec4(c,1.);}`});
 const def=(m,L,esc)=>{for(const[k,n]of Object.entries({MPAR:'parede',MCHA:'chao',MTEC:'teto',MPAI:'painel',MVER:'vermelho',MLAT:'lata',MCAX:'caixa',MCIN:'cinza'})){const i=L.indexOf(n);m.fragmentShader=m.fragmentShader.replaceAll(k,i<0?'99':i)}['ESC','ESB','ESD'].forEach((q,i)=>m.fragmentShader=m.fragmentShader.replace(q,(+esc[i]).toFixed(4)));return m};
 const g=new T.Mesh(K.geo(D.g),def(mat({la:{value:la},lb:{value:lb},lc:{value:lc}}),D.ng,D.e)),f=new T.Mesh(K.geo(D.f),def(mat({la:{value:fa},lb:{value:pr},lc:{value:pr}}),D.nf,[D.e[3],0,0]));g.frustumCulled=f.frustumCulled=false;s.add(g,f);
 // porta de correr, a luz por tras, o letreiro e o botao
 const luz=this.luz=new T.Mesh(new T.PlaneGeometry(1.1,2.14),new T.MeshBasicMaterial({color:0}));luz.position.set(0,1.07,-30.17);
 const po=this.po=new T.Mesh(new T.BoxGeometry(1.1,2.14,.05),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 q,n;void main(){q=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float kb,kc,ne;uniform vec4 ba;varying vec3 q,n;void main(){float r=smoothstep(.0,.10,abs(fract(q.y/.19)-.5));vec3 a=vec3(.20,.19,.17)*(.55+.45*r);vec3 c=a*(vec3(1.,.13,.07)*kb*.22*(1.+.5*q.y)+vec3(1.,.97,.8)*ba.w*.12);c=mix(c,vec3(3.3,2.85,1.05)*ba.w,ne);gl_FragColor=vec4(c,1.);}'}));
 const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#120302';x.fillRect(0,0,256,96);x.fillStyle='#fff';x.font='800 78px Archivo,sans-serif';try{x.fontStretch='expanded'}catch{}x.textAlign='center';x.fillText('EXIT',128,76,236);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 this.ex=new T.Mesh(new T.BoxGeometry(.52,.195,.05),new T.MeshBasicMaterial({map:tx,transparent:true}));this.ex.position.set(0,2.43,-29.94);
 this.bt=new T.Group();const cor=this.cb=new T.MeshStandardMaterial({color:'#c8140c',roughness:.32,metalness:0,envMapIntensity:.4,emissive:'#ff1a08',emissiveIntensity:.6});const pe=new T.Mesh(new T.CylinderGeometry(.05,.05,.07,28),new T.MeshStandardMaterial({color:'#222',roughness:.5,envMapIntensity:.4})),ca=new T.Mesh(new T.LatheGeometry([[0,.045],[.05,.042],[.085,.028],[.095,.006],[.092,-.01],[0,-.012]].map(p=>new T.Vector2(...p)),40),cor);ca.position.y=.06;this.cog=ca;this.bt.add(pe,ca);this.bt.rotation.x=Math.PI/2;this.bt.position.set(1.23,1.32,-29.86);
 s.environment=K.amb;s.add(luz,po,this.ex,this.bt);
 // Captain Clark, o monstro do jogo, na pose de espreitar dele: desliza de tras da parede, fixa quem olha e recolhe-se
 {const C=DADOS.v.clark,tc=await K.tex(C.t,{dados:1}),V='varying vec3 p,n;varying vec2 u;void main(){u=uv;n=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
  const cl=this.cl=new T.Mesh(K.geo(C.g),new T.ShaderMaterial({uniforms:{...U,tx:{value:tc}},side:T.DoubleSide,vertexShader:V,fragmentShader:`uniform sampler2D tx;uniform vec4 ba;varying vec3 p,n;varying vec2 u;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 a=pow(texture2D(tx,u).rgb,vec3(2.2));float k=ba.y;
   // paineis no teto a frente dele, e a parede amarela a devolver luz do lado direito
   float c=max(0.,dot(N,normalize(vec3(.35,1.,.75)))),b=max(0.,dot(N,normalize(vec3(.9,.1,.5)))),h=.5+.5*N.y;vec3 I=vec3(1.,.97,.70)*(.95*c+.16*h)+vec3(.62,.58,.16)*.30*b;I*=mix(.45,1.,smoothstep(.0,2.4,p.y))*mix(.38,1.,smoothstep(-4.62,-4.05,p.x));
   vec3 o=a*I*k*.92;float d=length(cameraPosition-p);o=mix(o,vec3(.075,.072,.030)*k,pow(clamp((d-9.)/33.,0.,1.),1.8)*.9);gl_FragColor=vec4(o,1.);}`}));
  cl.scale.setScalar(3.5/C.g.s[1]);cl.visible=false;
  const so=this.cs=new T.Mesh(new T.PlaneGeometry(2.2,1.7),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){gl_FragColor=vec4(0.,0.,0.,min(.85,.50*pow(max(0.,1.-length(u)),1.4)+.75*pow(max(0.,1.-length((u-vec2(0.094,-0.004))*vec2(5.,4.5))),1.2)));}'}));so.rotation.x=-Math.PI/2;so.visible=false;s.add(cl,so)}
 // po a flutuar
 const n=K.leve?120:360,Q=new Float32Array(n*3);for(let i=0;i<n;i++){Q[i*3]=(Math.random()-.5)*7-1;Q[i*3+1]=Math.random()*2.6;Q[i*3+2]=-Math.random()*27-1}const gp=new T.BufferGeometry();gp.setAttribute('position',new T.BufferAttribute(Q,3));this.pp=new T.Points(gp,new T.PointsMaterial({size:.011,color:new T.Color(1,.95,.7),transparent:true,opacity:.10,depthWrite:false,blending:T.AdditiveBlending}));this.pp.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,3.);')};s.add(this.pp);
 // caminho: [segundos, x, y, olhar x, olhar y]
 this.pos=K.trilho([[3.2,0,-4.2],[5.1,0,-.55],[6.7,-.25,4.2],[8.1,-2.1,8.7],[9.5,-2.5,13.3],[10.8,-1.4,17.9],[11.9,-.15,21.6],[13.3,.12,25.4],[14.4,.05,27.4],[15.9,0,30.1],[17,0,31.2],[18.6,0,31.9]]);
 this.olha=K.trilho([[4.6,0,12],[6.2,-.4,14],[7.4,-3.2,17],[8.8,-2.4,21],[10,-1.4,27],[11.4,.1,30],[12.6,.55,30],[13.5,.75,30],[14.3,.1,30],[15,0,36],[18.6,0,40]]);
 },
 mede(){},
 // onde fica a abertura da porta no ecra, para o motor por la a folha
 porta(f){const c=this.cam,e=c.matrixWorld.elements,g=Math.tan(c.fov*Math.PI/360),q=this.q;f.po.value.copy(c.position);f.pf.value.set(-e[8],-e[9],-e[10]);f.pr.value.set(e[0],e[1],e[2]).multiplyScalar(g*c.aspect);f.pu.value.set(e[4],e[5],e[6]).multiplyScalar(g);f.pt.value.set(-30.035,Math.min(2.12,2.1*this.ab),1-K.ss(14.0,15.1,q),K.ss(14.0,14.8,q))},
 // cada passo do escuro ao fim: quem acende e quem apaga
 quadro(t,dt){const z=K.t,q=t-z.lim,c=this.cam,U=this.u,sx=K.m.sx,sy=K.m.sy,al=K.alto,ss=K.ss;K.fov(c,K.mix(K.mix(42,72,ss(3.4,6,q)),56,ss(13.3,15,q)),1.22);const f=Math.tan(c.fov*Math.PI/360);
  const pisca=q<.35?0:q<.47?.55:q<.72?.03:q<.80?.8:q<1.02?.06:q<1.10?.5:K.mix(.75,1,ss(1.1,1.5,q)),ap=10.7,cai=i=>{const s0=ap+i*.26;return q<s0?1:q<s0+.05?.15:q<s0+.12?.7:0};U.ba.value.set(pisca*cai(0),pisca*cai(1),pisca*cai(2),pisca*cai(3));
  // os tempos sao os do jogo: .4 s a sair, .48 a olhar, .32 a recolher. A luz da sala treme enquanto ele olha
  const le=ss(7.45,7.85,q)*(1-ss(8.33,8.65,q)),cv=this.cl.visible=this.cs.visible=le>.002;
  if(cv)U.ba.value.y*=1-.22*le*(Math.sin(K.tempo*31)*Math.sin(K.tempo*13.7)>.25?1:0);
  U.kb.value=ss(.9,1.4,q)*K.mix(2.3,3.1,ss(ap+.5,ap+1.7,q));const ab=1-Math.pow(1-K.lin(13.85,14.75,q),3);U.kc.value=ab;U.t.value=K.tempo;
  const w=[-7.56,9.09],mw=(w[0]+w[1])/2,D0=(w[1]-w[0])/2*(K.asp<1?1.2:1.12)/(f*K.asp),u=K.lin(1.7,5,q);const e=Math.pow(u,1.55),d=Math.exp(K.mix(Math.log(D0*(1.05-.05*ss(.3,1.7,q))),Math.log(.62),e)),k=ss(4.5,5.2,q);
  const P=this.pos(q),L=this.olha(q),cx=K.mix(mw,0,ss(0,.62,e)),X=K.mix(cx,P[0],k),Y=K.mix(-d,P[1],k),an=ss(5,6.5,q)*(1-ss(13.4,14.4,q)),ps=Math.sin(Y*2.1)*an;
  const lv=(1-an)*Math.min(1,d*.08),h=K.mix(1.30,1.68,ss(2.9,6,q))+ps*.018;
  c.position.set(X+sx*(1.1*lv+.05*an)+Math.sin(Y*1.05)*.022*an,h+sy*(.25*lv+.03*an),-Y);
  const dx=L[0]-P[0],dy=Math.max(.6,L[1]-P[1]),ya=Math.atan2(dx,dy)*k+sx*.30*an+(K.cl(K.g.x,-1,1))*.5*an,pi=sy*.13*an-.012*k,R=10;c.up.set(Math.sin(K.tempo*.9)*.006*an+K.cl(ya-(this.y0??ya),-.03,.03)*-.6*an,1,0);this.y0=ya;
  c.lookAt(X+K.mix(0,Math.sin(ya)*R,1),c.position.y+Math.tan(pi)*R-(1-k)*sy*.05,-Y-Math.cos(ya)*R);
  if(cv){const m=this.cl,x=K.mix(-5.45,-4.42,le),z0=-14.25;m.position.set(x,0,z0);m.rotation.set(0,Math.atan2(c.position.x-x,c.position.z-z0),-.05*le,'YXZ');this.cs.position.set(x,.006,z0);this.cs.rotation.z=m.rotation.y}
  U.ne.value=K.mix(.985,.72,ss(.05,.42,e))*(1-ss(.35,.86,e));
  this.po.position.set(0,1.07+2.1*ab,-30.06);this.luz.material.color.setRGB(1,.98,.93).multiplyScalar(ab>0?9:0);this.ex.material.opacity=1-U.ne.value;this.ex.material.color.setRGB(1,.16,.07).multiplyScalar(3.2);
  const pr=ss(13.35,13.5,q);this.cog.position.y=.06-.032*pr;this.cb.emissiveIntensity=(.35+.45*Math.pow(Math.sin(K.tempo*3.4)*.5+.5,2))*(1-pr)+pr*2.4;this.bt.visible=q>5;this.pp.position.y=Math.sin(K.tempo*.3)*.05;this.pp.visible=q>3&&q<11.2;
  if(dt>.001){const v=this.q0??q,p=a=>v<a&&q>=a&&q-v<.6;if(p(.36)||p(.72)||p(1.1))SOM.toque(210,.16,.10);for(let i=0;i<4;i++)if(p(ap+i*.26))SOM.toque(58-i*4,.7,.55);if(p(13.4))SOM.toque(160,.5,.16);if(p(13.85))SOM.toque(44,.8,1.3);this.q0=q}
  this.q=q;this.ab=ab;const br=ss(14.3,15.7,q);this.exp=K.mix(K.mix(1.36,1.5,ss(ap+.5,ap+2,q)),1.62,br);this.br=K.mix(.075,.16,br);this.lim=1.5;this.vg=K.mix(.62,.2,br);this.gr=K.mix(.075-.04*this.tv,.035,br);this.ca=K.mix(1.9,.7,br);this.tv=ss(4.7,5.5,q)*(q<16?1:0);this.di=1;
 }};
