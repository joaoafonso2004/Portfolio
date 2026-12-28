// O retrato. As lentes mostram os outros mundos; entra-se por uma e sai-se pela outra.
MUNDOS.cabeca={async cria(){const T=K.T,s=this.cena=new T.Scene(),D=DADOS.v;this.cam=new T.PerspectiveCamera(27,1,.02,80);s.background=null;s.environment=K.amb;
 const S=100,ZE=.55,X=x=>(x-384)/S,Y=y=>-(y-512)/S,Z=z=>z*ZE/S;
 const[tR,tZ]=await Promise.all([K.tex(D.retrato,{an:16}),K.tex(D.relevo,{dados:1,semMip:1})]);
 const U=this.u={tR:{value:tR},tZ:{value:tZ},luz:{value:new T.Vector3(-4,3,6)},t:{value:0},rim:{value:1},cor:{value:new T.Color(1,.95,.88)},amb:{value:.2},tW:{value:null},tF:{value:null},exF:{value:1},pas:{value:1},lado:{value:1},eixo:{value:new T.Vector3},cal:{value:K.calmo?1:0},tD:{value:null},rs:{value:new T.Vector2},dia:{value:0},c0:{value:new T.Vector2(.5,.5)},asp:{value:1},tin:{value:0}};
 const fun=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:U,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float dia,asp;uniform vec2 c0;varying vec2 v;void main(){float d=length((v-c0)*vec2(asp,1.)),R=dia*dia*(asp+.6);float m=smoothstep(R,R-.02-R*.25,d);vec3 c=vec3(5.2,5.1,4.95)*m+vec3(8.,6.,3.8)*exp(-pow((d-R)*6.,2.))*smoothstep(0.,.22,dia)*(1.-dia);gl_FragColor=vec4(c,1.);}'}));fun.frustumCulled=false;fun.renderOrder=-5;s.add(fun);
 const ret=new T.Mesh(new T.PlaneGeometry(7.68,10.24,220,292),new T.ShaderMaterial({uniforms:U,transparent:true,
  vertexShader:`uniform sampler2D tZ;varying vec2 u;varying vec3 p;void main(){u=uv;vec3 q=position;q.z=texture2D(tZ,uv).r*2.2513*${ZE};p=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
  fragmentShader:K.ruido+`uniform sampler2D tR,tZ;uniform vec3 luz,cor;uniform sampler2D tD;uniform vec2 rs;uniform float rim,amb,t,dia,tin;varying vec2 u;varying vec3 p;
  void main(){vec2 e=vec2(1./768.,1./1024.);float hx=0.,hy=0.;for(int i=-3;i<=3;i++){float f=float(i)*4.;hx+=texture2D(tZ,u+vec2(11.,f)*e).r-texture2D(tZ,u+vec2(-11.,f)*e).r;hy+=texture2D(tZ,u+vec2(f,11.)*e).r-texture2D(tZ,u+vec2(f,-11.)*e).r;}hx/=7.;hy/=7.;vec3 n=normalize(vec3(-hx*2.25/.22,-hy*2.25/.22,1.));
   float m=texture2D(tZ,u).g,l=texture2D(tR,u).r;l=l*l;vec3 L=normalize(luz-p);float d=clamp(dot(n,L)*.72+.28,0.,1.);d*=d;
   float g=l*(amb+3.1*d);vec3 c=vec3(g)*cor;float r=pow(1.-clamp(n.z,0.,1.),2.2);c+=vec3(1.,.62,.30)*r*rim*(.02+l)*smoothstep(-.2,.9,n.x)*1.5;
   float f=smoothstep(1.,.80,u.x)*smoothstep(0.,.12,u.y)*smoothstep(0.,.07,u.x);c*=f;
   vec3 dc=vec3(pow(l,.92)*3.1*(.80+.35*d));c=mix(c,dc,dia);f=mix(f,1.,dia);
   // onde o rato passa ve-se o relevo por baixo da pele
   float ti=smoothstep(.10,.24,texture2D(tD,gl_FragCoord.xy/rs).x+(vn(u*vec2(90.,120.))-.5)*.10)*tin;if(ti>.001){float h=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)h+=texture2D(tZ,u+vec2(i,j)*e*3.).r;h=h/25.*44.;float w=fwidth(h);float li=1.-smoothstep(.0,1.6,abs(fract(h)-.5)/max(w,1e-4));li*=smoothstep(.9,.25,w);vec2 gd=abs(fract(u*vec2(48.,64.))-.5)/fwidth(u*vec2(48.,64.));float gl=1.-smoothstep(0.,1.2,min(gd.x,gd.y));vec3 wi=vec3(1.,.70,.32)*(li*1.7+gl*.10)+vec3(.02,.015,.01);c=mix(c,wi,ti);}
   gl_FragColor=vec4(c,smoothstep(mix(.12,.42,dia),mix(.88,.92,dia),m)*mix(1.,f,.6));}`}));ret.renderOrder=2;s.add(ret);
 // titulo, atras da cabeca
 const tit=this.tit=[['João','Afonso'],['What are we','building?']].map((l,i)=>{const t=K.letra(l,{w:2048,h:800,alt:.92,esp:-.045,peso:700,larg:'semi-expanded'});const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},o:{value:0},w:{value:0},tk:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform sampler2D t;uniform float o,w,tk;varying vec2 u;void main(){float l=u.y>.5?0.:1.;float y=u.y-(1.-smoothstep(0.,1.,clamp(w*1.7-l*.35-u.x*.35,0.,1.)))*.5;float a=texture2D(t,vec2(u.x,y)).r*step(l>.5?0.:.5,y);gl_FragColor=vec4(mix(vec3(.97,.95,.92)*1.7,vec3(.006),tk),a*o);}'}));m.renderOrder=1;m.raz=t.razao;s.add(m);return m});
 // oculos
 const ouro=new T.MeshStandardMaterial({color:'#e2ae62',transparent:true,metalness:1,roughness:.17,envMapIntensity:1.25});this.ouro=ouro;
 const grupo=this.oculos=new T.Group();s.add(grupo);const dz=.05;
 const fio=(P,r,f)=>{const c=new T.CatmullRomCurve3(P,f,'centripetal');const m=new T.Mesh(new T.TubeGeometry(c,f?240:60,r,12,f),ouro);m.renderOrder=4;grupo.add(m);return c};
 this.lentes=['e','d'].map((k,ix)=>{const P=D.lentes[k];
  // plano que melhor passa pelos pontos
  let a=0,b=0,c=0;{let n=P.length,sx=0,sy=0,sz=0;P.forEach(p=>{sx+=X(p[0]);sy+=Y(p[1]);sz+=Z(p[2])});sx/=n;sy/=n;sz/=n;let xx=0,yy=0,xy=0,xz=0,yz=0;P.forEach(p=>{const x=X(p[0])-sx,y=Y(p[1])-sy,z=Z(p[2])-sz;xx+=x*x;yy+=y*y;xy+=x*y;xz+=x*z;yz+=y*z});const q=xx*yy-xy*xy;a=(xz*yy-yz*xy)/q*.5;b=(yz*xx-xz*xy)/q*.5;c=sz-a*sx-b*sy}
  const pl=(x,y)=>a*x+b*y+c+dz+.10,V=P.map(p=>new T.Vector3(X(p[0]),Y(p[1]),pl(X(p[0]),Y(p[1])))),cur=fio(V,.021,true),Q=cur.getSpacedPoints(160);
  const sh=new T.Shape(Q.slice(0,-1).map(p=>new T.Vector2(p.x,p.y))),g=new T.ShapeGeometry(sh);const pos=g.attributes.position;for(let i=0;i<pos.count;i++)pos.setZ(i,pl(pos.getX(i),pos.getY(i)));
  const bb=new T.Box2().setFromPoints(Q.map(p=>new T.Vector2(p.x,p.y))),ce=bb.getCenter(new T.Vector2),si=bb.getSize(new T.Vector2);
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{tW:U.tW,tF:U.tF,exF:U.exF,pas:U.pas,lado:U.lado,eixo:U.eixo,cal:U.cal,c:{value:ce},s:{value:si},k:{value:0},rs:{value:new T.Vector2},mo:{value:new T.Vector2},ex:{value:1},on:{value:1},t:U.t,var_:{value:0},lid:{value:0},dil:{value:0},ola:{value:new T.Vector2}},side:T.DoubleSide,transparent:true,
   vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:K.ruido+`uniform sampler2D tW,tF;uniform vec3 eixo;uniform float exF,pas,lado,cal;uniform vec2 c,s,rs,mo;uniform float k,ex,on,t,var_,lid,dil;uniform vec2 ola;varying vec2 p;
   void main(){vec2 q=(p-c)/s*2.;float a=-.27;q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;float r=dot(q,q);vec2 u=.5+q*(.36+.075*r)+mo*.045;vec2 w=gl_FragCoord.xy/rs;u=mix(u,w,k);float h=(1.-k)*.0035*(.4+r);
    // a caminho da lente: um reflexo atravessa os dois vidros e deixa atras o mundo onde se vai entrar
    float a1=1.,lz=0.;if(pas<1.){float e=mix(-.20,1.20,pas),x=dot(p,eixo.xy)+eixo.z-e;a1=mix(smoothstep(.17,-.17,x),pas,cal);lz=(exp(-x*x*420.)+.13*exp(-x*x*40.))*(1.-cal);u+=normalize(eixo.xy)*.022*lz*(1.-k);}
    vec3 b=vec3(texture2D(tW,u+vec2(h,0)).r,texture2D(tW,u).g,texture2D(tW,u-vec2(h,0)).b)*ex;
    if(pas<1.)b=mix(vec3(texture2D(tF,u+vec2(h,0)).r,texture2D(tF,u).g,texture2D(tF,u-vec2(h,0)).b)*exF,b,mix(1.-a1,a1,lado));b*=on;
    float v=1.-smoothstep(.55,1.75,r)*.75;vec3 z=b*v*1.15;
    // o olho: a pupila dilata ate a lente inteira ser o mundo la dentro
    vec2 pp=ola*.40*(1.-dil);float pd=length((q-pp)*vec2(1.,.94)),rp=mix(.47,2.4,dil*dil);vec3 bra=vec3(2.6,2.5,2.35)*(1.-.45*smoothstep(.5,1.5,r))*(1.-.35*smoothstep(.2,1.,q.y));vec3 pu=mix(vec3(.004),z,smoothstep(.02,.35,dil));z=mix(pu,bra,smoothstep(rp-.025,rp+.025,pd));z+=vec3(5.)*smoothstep(.13,.09,length(q-pp-vec2(.17,.19)))*(1.-smoothstep(.0,.3,dil));float br=smoothstep(.0,.6,q.y*.8+q.x*.25-.32)*.05+pow(max(0.,1.-abs(q.x*.9+q.y*.5-.75+mo.x*.4)*7.),2.)*.10;z+=vec3(1.,.86,.68)*br*(.6+.4*on)+vec3(1.,.88,.70)*lz*.55*on;
    // palpebra
    float ho=(1.-lid)*1.45*(1.-.16*q.x*q.x*lid),yy=abs(q.y+.12*lid);float ab=smoothstep(ho,ho-.03,yy);z=mix(vec3(.010,.008,.006)+vec3(.10,.07,.035)*smoothstep(1.6,.0,yy)*lid,z,ab)+vec3(1.,.74,.42)*.9*smoothstep(.035,.0,abs(yy-ho))*smoothstep(.0,.2,lid);
    gl_FragColor=vec4(mix(z,b,k),1.);}`}));m.renderOrder=3;if(!ix)m.onBeforeRender=q=>q.clearDepth();grupo.add(m);return{m,ce,z:pl(ce.x,ce.y),si}});
 // por onde corre o reflexo: 0 na ponta da lente esquerda, 1 na ponta da direita
 {const q=['e','d'].flatMap(k=>D.lentes[k].map(p=>X(p[0])*.93-Y(p[1])*.37)),lo=Math.min(...q),g=1/(Math.max(...q)-lo);U.eixo.value.set(.93*g,-.37*g,-lo*g)}
 this.copia=K.passe('uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}',{t:null});
 const zf=(x,y,k)=>new T.Vector3(X(x),Y(y),k);const ze=this.lentes[0].z,zd=this.lentes[1].z,zm=(ze+zd)/2+.02;
 fio([[229,472.5,ze+.0],[250,464,zm],[272,455,zm+.03],[292,447.5,zm+.02],[312,440.5,zd],[326,436.5,zd]].map(p=>zf(...p)),.014,false);
 fio([[268.5,483,ze],[277,478.5,zm+.03],[288,475,zm+.03],[298.5,473.5,zd]].map(p=>zf(...p)),.013,false);
 fio([[415,447,zd-.0],[424,443,zd+.01],[442,437,zd-.02],[470,424,zd-.14],[498,410,zd-.32]].map(p=>zf(...p)),.02,false);
 K.pisca=()=>{if(this.tr===0)this.tr=.001};this.ordem=[['terra',12.2],['terra',31.2],['terra',46],['latas',67.4],['noite',K.t.noite+4],['carro',K.t.casa-1]];this.i=0;this.tr=0;this.des=0;this.dil=0;this.lid=1;
 },
 mede(){const f=document.getElementById('fim');this.livre1=K.alto>.3?f.offsetTop/innerHeight:1;if(!this.ro){this.livre=this.livre1;this.ro=new ResizeObserver(()=>this.mede());this.ro.observe(f)}},
 // o que se ve nas lentes
 antes(t){const z=K.t,U=this.u,d=this.lentes[1].m.material.uniforms,e=this.lentes[0].m.material.uniforms;let n,tt,lado=1;
  if(t<z.dentro){if(t>z.lente-.8&&MUNDOS.terra.feito){n='terra';tt=Math.max(6,t)}else{lado=0;
    // o que se ve so muda com o olho fechado, mesmo que entretanto chegue outra cena
    const o=this.vista??=this.ordem.find((x,i)=>i>=this.i&&MUNDOS[x[0]].feito)||this.ordem.find(x=>MUNDOS[x[0]].feito);if(!o)return;[n,tt]=o;tt+=Math.sin(K.tempo*.35)*.5}}else{
   // a volta ve-se o carro. Quem salta logo para o contacto ve Portugal ate ele chegar, e a troca faz-se de olho fechado
   if(MUNDOS.carro.feito&&(t<z.volta+3||this.lid>.9||!this.lv))this.lv='carro';n=this.lv??='noite';tt=n==='carro'?z.casa:z.noite+4}if(!MUNDOS[n].feito)return;
  this.passa(lado,t);K.desenha(n,tt,.016,K.C);U.tW.value=K.C.texture;d.ex.value=e.ex.value=K.exp(n)},
 // passar de uma vista a outra: guarda-se a ultima imagem da que sai, e so a que entra continua viva
 passa(lado,t){const U=this.u,C=K.C;if(this.dt<.001)return;
  const segue=this.alvoC===C&&K.tempo-this.visto<.3&&this.lado!==undefined;this.visto=K.tempo;this.alvoC=C;
  if(!segue){this.lado=lado;this.an=lado}
  else if(lado!==this.lado){const F=this.F;if(!F||F.width!==C.width||F.height!==C.height){F?.dispose();this.F=K.rt(C.width,C.height)}
   this.copia.uniforms.t.value=C.texture;K.corre(this.copia,this.F);U.tF.value=this.F.texture;U.exF.value=this.lentes[0].m.material.uniforms.ex.value;this.lado=lado}
  const v=this.dt/.95;this.an=lado?Math.max(Math.min(1,this.an+v),K.lin(4.8,6.4,t)):Math.max(0,this.an-v);
  // sem nada a passar, `pas` fica em 1 e a lente so le a vista viva
  const fim=this.an===lado;U.lado.value=fim?1:lado;U.pas.value=fim?1:Math.min(.9999,K.ss(0,1,this.an))},
 quadro(t,dt){this.dt=dt;this.livre+=(this.livre1-this.livre)*(1-Math.exp(-dt*7));const T=K.T,z=K.t,ida=t<20,c=this.cam,al=K.alto;K.fov(c,27,1);
  const p=ida?K.lin(1.6,z.dentro,t):1-K.lin(z.casa,z.fim-4.5,t);const L=this.lentes[ida?1:0],f=Math.tan(c.fov*Math.PI/360);
  // enquadramento de repouso: cabeca a direita, titulo a esquerda (ao alto: cabeca em cima)
  const dia=ida?0:K.ss(z.volta+.6,z.volta+4.2,t);this.dia=dia;const visH=al>.3?(ida?9.6:11):(ida?8.3:7.9),dist=visH/2/f,visW=visH*K.asp;const rx=al>.3?(ida?-.15:Math.min(-.15,3.76-visW/2)):(ida?-.25-visW*.165:Math.min(-1.6,2.95-visW/2)),ry=al>.3?(ida?-.75:-.35-Math.max(0,.55-(this.livre||1))*11*K.ss(z.volta,z.fim-4,t)):(ida?-.02:-.6);
  const df=Math.min(L.si.x*.62/K.asp,L.si.y*.52)/2/f;   // aqui a lente enche o ecra
  const e=p*p*(3-2*p),q=Math.pow(p,1.25),lg=Math.exp(K.mix(Math.log(dist),Math.log(df),q)),k=K.ss(0,1,1-(lg-df)/(dist-df));
  const w=1-K.ss(.25,.9,p),sx=K.m.sx,sy=K.m.sy;
  const ax=K.mix(rx,L.ce.x,1-Math.pow(1-k,1.0)),ay=K.mix(ry,L.ce.y,k),az=L.z*k;
  c.position.set(ax+sx*1.25*w+Math.sin(K.tempo*.22)*.18*w,ay+sy*.6*w,az+lg);c.up.set(Math.sin(e*3.14)*.10*(ida?1:-1),1,0);c.lookAt(ax-(sx*.10)*w,ay,az);
  this.u.t.value=K.tempo;const ent=ida?K.ss(0,2.6,K.aberto||0):1;
  this.u.luz.value.set(-3.4+sx*5+Math.sin(K.tempo*.3)*1.2,2.4+sy*4,5.2);this.u.amb.value=.10+.16*ent;this.u.rim.value=1.2*ent;this.ouro.envMapIntensity=.3+1.1*ent;
  c.updateMatrixWorld();
  for(const l of this.lentes){const u=l.m.material.uniforms;u.rs.value.set(K.W,K.H);u.mo.value.set(sx,sy);u.k.value=l===L?K.ss(.86,1,p):0;u.on.value=ent;u.lid.value=this.lid;u.dil.value=this.dil;u.ola.value.set(this.ox||0,this.oy||0)}
  // o olhar
  {const pi=!ida&&K.olhar?K.olhar:null,lx=pi?pi[0]:K.m.lx,ly=pi?pi[1]:K.m.ly;let ax_=K.cl((lx-(this.ex||0))*1.5,-1,1),ay_=K.cl((ly-(this.ey||0))*1.5,-1,1);const g=1-Math.exp(-dt*10);this.ox=K.mix(this.ox||0,ax_,g);this.oy=K.mix(this.oy||0,ay_,g);const v=new T.Vector3((this.lentes[0].ce.x+this.lentes[1].ce.x)/2,(this.lentes[0].ce.y+this.lentes[1].ce.y)/2,.6).project(c);this.ex=v.x;this.ey=v.y;const perto=Math.hypot((K.m.lx-v.x)*K.asp,K.m.ly-v.y)<.42&&K.rato;
   const ol=ida?((K.aberto||0)<2.1||(perto&&p<.08)?0:1):(t>z.fim-3.2?0:1);const ha=ida?this.ordem.some(x=>MUNDOS[x[0]].feito):MUNDOS.noite.feito||MUNDOS.carro.feito,al_=!ha?0:p>.12&&ida?1:ol;this.dil+=(al_-this.dil)*(1-Math.exp(-dt*(al_?2.6:6)));if(p>.3)this.dil=Math.max(this.dil,K.ss(.3,.5,p))}
  this.u.tD.value=K.tinta();this.u.rs.value.set(K.W,K.H);this.u.tin.value=(1-K.ss(.05,.25,p))*(K.aberto>2?1:0);this.u.dia.value=dia;this.u.asp.value=K.asp;{const v=new T.Vector3(L.ce.x,L.ce.y,L.z).project(c);this.u.c0.value.set(v.x*.5+.5,v.y*.5+.5)}
  // piscar troca o reflexo
  if((K.aberto||0)<.05)this.lid=1;else if((ida&&t<z.lente-1)||(!ida&&t>z.fim-3)){this.des+=dt;if(this.des>(this.esp||2.6)&&this.tr===0)this.tr=.001;if(this.tr>0){const a=this.tr;this.tr=Math.min(1,this.tr+dt*3.4);if(a<.5&&this.tr>=.5&&this.dil>.5&&ida){this.i=(this.i+1)%this.ordem.length;this.vista=null}if(this.tr>=1){this.tr=0;this.des=0;this.esp=Math.random()<.22?.12:2+Math.random()*1.8}}const l=this.tr>0?Math.pow(Math.sin(this.tr*Math.PI),.6):0;this.lid=Math.max(l,1-K.ss(.05,.5,K.aberto))}else{this.tr=0;this.lid*=Math.exp(-dt*14)}
  // titulos
  this.tit.forEach((m,i)=>{const lig=i?(ida?0:K.ss(z.fim-4.9,z.fim-2.4,t)):(ida?1:0),u=m.material.uniforms;m.visible=lig>0&&p<.75&&!(i&&(al>.3||innerHeight<520));if(!m.visible)return;u.tk.value=i?1:0;u.w.value=i?lig:K.cl((K.aberto-.5)/1.9);u.o.value=i?1:1-K.ss(.12,.5,p);
   const zz=al>.3?2.6:-.25,vh=2*f*(dist-zz),vw=vh*K.asp,larg=al>.3?vw*.88:vw*(innerHeight<520?(i?.40:.46):i?Math.min(.47,innerHeight*.72/innerWidth):.565);m.scale.set(larg,larg/m.raz,1);m.renderOrder=al>.3?5:1;
   if(al>.3&&i){const z2=-.25,v2=2*f*(dist-z2),l2=Math.min(v2*K.asp*.86,v2*.165*m.raz);m.scale.set(l2,l2/m.raz,1);m.renderOrder=1;m.position.set(rx-v2*K.asp/2+l2/2+v2*K.asp*.038,ry+v2*(.5-64/innerHeight)-l2/m.raz/2-.12,z2)}
   else if(al>.3)m.position.set(rx-vw/2+larg/2+vw*.036,ry-vh/2+vh*((innerWidth<821?64:K.cl(innerHeight*.09,56,84))+128)/innerHeight+larg/m.raz*.5,zz);else m.position.set(rx-vw/2+larg/2+vw*.019,i?ry+vh*(.5-(K.cl(innerHeight*.09,56,84)+innerHeight*.012)/innerHeight)-larg/m.raz/2:ry+vh*(innerHeight<520?.17:.065),zz)});
  this.exp=1.0;this.di=1.1*(t<100?1:K.ss(z.casa+.4,z.volta+2.5,t));this.vg=.35*(1-dia);this.ca=1;this.br=.10*(1-dia*.8);this.lim=2.6+dia*8;this.gr=.06-dia*.025;
 }};
