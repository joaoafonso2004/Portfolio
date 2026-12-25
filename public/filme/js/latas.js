// Red Bull Editions: o botao do leitor passa a tampa, a tampa passa a lata, e cada lata pinta a sala.
MUNDOS.latas={async cria(){const T=K.T,s=this.cena=new T.Scene(),D=DADOS.v;this.cam=new T.PerspectiveCamera(34,1,.02,120);s.environment=K.amb;
 this.nomes=['blue','red','yellow','green','lime','orange'];this.cores=[['#2f4fd0','#0a1550'],['#e8283a','#5a0713'],['#ffc414','#a85a00'],['#9ad21c','#2f6a08'],['#0fbf5a','#04502c'],['#ff6a1c','#8c2300']].map(c=>c.map(x=>new T.Color(x)));
 const tx=await Promise.all(this.nomes.map(k=>K.tex(D['lata-'+k],{an:16})));
 this.fu={a:{value:this.cores[0][0].clone()},a2:{value:this.cores[0][1].clone()},b:{value:this.cores[1][0].clone()},b2:{value:this.cores[1][1].clone()},k:{value:0},c:{value:new T.Vector2(.5,.5)},asp:{value:1},t:{value:0},es:{value:0}};
 const fundo=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:this.fu,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader:K.ruido+`uniform vec3 a,a2,b,b2;uniform float k,asp,t,es;uniform vec2 c;varying vec2 u;vec3 g(vec3 x,vec3 y,vec2 q){float d=length((q-vec2(.5,.56))*vec2(asp,1.));vec3 z=mix(x*1.5,y,smoothstep(.0,.95,d));z+=x*.5*exp(-d*d*9.);return z;}
  void main(){float d=length((u-c)*vec2(asp,1.));float ang=atan(u.y-c.y,(u.x-c.x)*asp);float r=k*(1.25*max(asp,1.))+.05*sin(ang*7.+t*2.)*k*(1.-k)*4.+(vn(vec2(ang*2.4,t*1.1))-.5)*.22*sin(k*3.14);float m=smoothstep(r,r-.012,d);vec3 z=mix(g(a,a2,u),g(b,b2,u),m*step(.001,k));z+=smoothstep(.03,.0,abs(d-r))*step(.002,k)*step(k,.995)*b*1.2;gl_FragColor=vec4(z*(1.-es),1.);}`}));fundo.renderOrder=-2;fundo.frustumCulled=false;s.add(fundo);
 // perfil da lata
 const L=(p,n=96)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);const A=2.62;this.A=A;
 const corpo=L([[.80,-A-.02],[.90,-A+.05],[.965,-A+.16],[1,-A+.30],[1,A-.62],[.985,A-.52],[.94,A-.36],[.885,A-.20],[.872,A-.13]]);
 // a fotografia da lata, de frente, volta a enrolar-se no cilindro
 {const p=corpo.attributes.position,u=corpo.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,0,K.lin(-A,A-.12,p.getY(i)))}
 const alu=new T.MeshStandardMaterial({color:'#d3d6db',metalness:1,roughness:.24,envMapIntensity:1.15}),escuro=new T.MeshStandardMaterial({color:'#8f949c',metalness:1,roughness:.4});
 const borda=L([[.872,A-.13],[.885,A-.09],[.90,A-.02],[.905,A+.03],[.893,A+.055],[.872,A+.05],[.862,A+.02],[.852,A-.09],[.835,A-.135],[.812,A-.13],[.80,A-.085],[.785,A-.075]]);
 const fundoL=L([[0,-A+.12],[.5,-A+.10],[.70,-A],[.74,-A-.035],[.80,-A-.02]],64);
 const tampa=new T.CircleGeometry(.79,96);tampa.rotateX(-Math.PI/2);tampa.translate(0,A-.075,0);
 // argola
 const an=new T.Shape();an.absellipse(0,0,.185,.30,0,Math.PI*2);const f1=new T.Path();f1.absellipse(0,-.115,.115,.125,0,Math.PI*2);an.holes.push(f1);const ga=new T.ExtrudeGeometry(an,{depth:.018,bevelEnabled:true,bevelThickness:.014,bevelSize:.016,bevelSegments:4,curveSegments:40});ga.rotateX(-Math.PI/2);ga.translate(0,A-.045,.17);
 const reb=new T.SphereGeometry(.062,24,12,0,Math.PI*2,0,Math.PI/2);reb.scale(1,.55,1);reb.translate(0,A-.022,-.0);
 const boca=new T.Shape();boca.absellipse(0,0,.225,.265,0,Math.PI*2);const gb=new T.ShapeGeometry(boca,48);gb.rotateX(-Math.PI/2);gb.translate(0,A-.068,-.40);const gr=new T.TorusGeometry(.245,.012,10,64);gr.scale(1,1.17,1);gr.rotateX(-Math.PI/2);gr.translate(0,A-.068,-.40);
 this.latas=tx.map((t,i)=>{const g=new T.Group();const m=new T.MeshStandardMaterial({map:t,metalness:.42,roughness:.27,envMapIntensity:.85});m.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
   h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <map_fragment>',`float th=atan(vO.x,vO.z);if(abs(th)>1.5708)th=th>0.?th-3.14159:th+3.14159;float ys=(vO.y+${A.toFixed(2)})/${(2*A-.12).toFixed(2)};float cu=(1.-cos(th))*.012*(ys*2.-1.);vec2 q=vec2(.522+sin(th*.94)*.392,mix(.052,.945,ys)+cu);vec4 tc=texture2D(map,q);tc.rgb=pow(tc.rgb,vec3(1.12));diffuseColor*=tc;`)};
  g.add(new T.Mesh(corpo,m),new T.Mesh(borda,alu),new T.Mesh(fundoL,escuro));const to=new T.Mesh(tampa,new T.ShaderMaterial({uniforms:{m:K.metal.uniforms.m,lu:{value:1.1}},vertexShader:'varying vec3 q;varying vec3 vn_,vp;void main(){q=position;vp=(modelMatrix*vec4(position,1.)).xyz;vn_=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(vp,1.);}',
   fragmentShader:K.ruido+'uniform vec2 m;uniform float lu;varying vec3 q,vn_,vp;void main(){vec2 p=q.xz/.79;float r=length(p),a=atan(-p.y,p.x);vec3 V=normalize(cameraPosition-vp);float ri=vn(vec2(r*230.,a*.7))*.55+vn(vec2(r*90.,a*.4+4.))*.45;float w=a+m.x*.9+V.x*1.6;float l=pow(abs(cos(w-.55)),7.)+pow(abs(cos(w+.75+m.y*.5+V.y)),16.)*.85+pow(abs(cos(w*1.5+2.1)),24.)*.25;float v=.17+l*(.62+.4*ri)+(ri-.5)*.16;v*=1.-smoothstep(.02,.0,abs(r-.955))*.6;v+=smoothstep(.015,.0,abs(r-.925))*.4;vec2 b=(q.xz-vec2(0.,-.06))/vec2(.40,.66);float o=length(b);v*=1.-smoothstep(.035,.0,abs(o-1.))*.45;v+=smoothstep(.03,.0,abs(o-1.05))*.25;gl_FragColor=vec4(vec3(1.,.985,.965)*v*lu,1.);}'}));
  const ar=new T.Mesh(ga,alu);const bo=new T.Mesh(gb,new T.MeshBasicMaterial({color:'#000'}));g.add(to,ar,new T.Mesh(reb,alu),bo,new T.Mesh(gr,escuro));g.ar=ar;g.bo=bo;const p=new T.Group();p.add(g);p.g=g;s.add(p);return p});
 // o verso da tampa e' o botao do Duotone
 {const m=K.metal.clone();m.uniforms={t:K.metal.uniforms.t,m:K.metal.uniforms.m,ic:{value:1},o:{value:1},lu:{value:1.37}};this.moeda=new T.Mesh(new T.CircleGeometry(.905,96),m);const p=this.moeda.geometry.attributes.position,q=new Float32Array(p.count*3);m.vertexShader=m.vertexShader.replace('q=position.xy','q=position.xy/.905');this.moeda.rotation.x=Math.PI/2;this.moeda.position.y=A-.14;this.latas[0].g.add(this.moeda)}
 // gotas de luz
 const n=K.leve?140:420,P=new Float32Array(n*3),R=new Float32Array(n);for(let i=0;i<n;i++){P[i*3]=(Math.random()-.5)*26;P[i*3+1]=(Math.random()-.5)*16;P[i*3+2]=(Math.random()-.5)*20-3;R[i]=Math.random()}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('r',new T.BufferAttribute(R,1));
 this.go=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:this.fu.t,h:{value:900},o:{value:0}},vertexShader:'attribute float r;uniform float t,h;varying float q;void main(){vec3 p=position;p.y=mod(p.y+t*(.25+r*.5)+8.,16.)-8.;p.x+=sin(t*.5+r*30.)*.3;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(h*.055*(.25+r)/-v.z,60.);q=smoothstep(.6,2.5,-v.z);}',fragmentShader:'uniform float o;varying float q;void main(){vec2 c=gl_PointCoord*2.-1.;float d=length(c);if(d>1.)discard;float a=smoothstep(.72,.96,d)*smoothstep(1.,.95,d)*.5+smoothstep(.30,.0,length(c-vec2(-.4,-.42)))*.9+smoothstep(.5,.0,length(c-vec2(.35,.45)))*.18;gl_FragColor=vec4(vec3(1.25),a*o*q);}'}));this.go.frustumCulled=false;s.add(this.go);
 },
 quadro(t,dt){const z=K.t,T=K.T,c=this.cam,sx=K.m.sx,sy=K.m.sy,F=this.fu;K.fov(c,34,1.5);F.t.value=K.tempo;F.asp.value=K.asp;this.go.material.uniforms.h.value=K.H;
  const f=Math.tan(c.fov*Math.PI/360),A=this.A;
  // 1: a tampa de frente; 2: roda e mostra-se; 3: as seis passam; 4: a ultima inclina-se e entra-se
  const ro=K.ss(z.lata+.5,z.roda+1.0,t),i0=64.6,pa=1.72,q=K.cl((t-i0)/pa,0,5),n=Math.min(4,Math.floor(q)),fr=K.ss(.35,1,q-n),v=n+fr,fim=K.ss(z.boca-2.6,z.boca-.9,t),mer=K.ss(z.boca-1.4,z.boca+.7,t);
  const d0=.872/f/(.60*Math.min(1,K.asp)),d1=(K.alto>.3?8.6:7.7)/f*.5;const al=K.alto;
  // a moeda: sai do ecra do telemovel, da volta e meia no ar e aterra como tampa
  const mo=t<z.lata+.4,uv=K.lin(58.3,59.75,t),vo=1-Math.pow(1-uv,1.9),th=-Math.PI/2+Math.PI*3*vo,sa=Math.sin(Math.PI*uv)*1.15;const m1=.60*Math.min(1,K.asp),fq=K.mix(Math.min(MUNDOS.terra.rb||m1,m1*1.04),m1*1.038,K.ss(58.2,59.6,t)),of=.14*(1-uv);
  const cz0=t<z.lata?A+of+.905/(f*fq):d0+A;const cz=K.mix(cz0,d1,ro);
  {const fn=.905/(f*Math.max(.05,cz0-A-of-sa)),e=K.lin(58.42,59.7,t);this.raio=Math.max(fn*(uv>0?1.015:.998),K.mix(fn,Math.hypot(K.asp,1)*1.35,e*e*(1.6-.6*e)))}
  this.moeda.visible=mo;this.moeda.material.uniforms.lu.value=1.37*(uv>0&&uv<1?.62+.55*Math.abs(Math.sin(th)):1);
  {const G=this.latas[0].g.children,k=K.ss(60.35,61.9,t),es=t<z.lata?0:Math.max(.02,k*(1+.10*Math.sin(k*Math.PI)));for(const i of[0,2]){G[i].visible=es>0;G[i].scale.y=es||1;G[i].position.y=(A-.13)*(1-(es||1))}}
  const gx=K.g.x,gy=K.g.y;c.up.set(0,1,0);c.position.set(sx*.5*ro*(1-fim),sy*.3*ro*(1-fim),cz);c.lookAt(0,0,0);
  this.latas.forEach((p,i)=>{let d=i-v;const fr0=i===0;const x=d*(al>.3?3.5:4.6)*K.mix(1,1.0,ro),zz=-Math.pow(Math.abs(d),1.3)*2.5;const vis=(Math.abs(d)<2.6)&&(ro>.35||fr0);p.visible=vis;const en=fr0?1:K.ss(.45,1,ro);const lg=al>.3?0:K.mix(0,1.55,ro)*(1-fim);
   p.position.set(x+(1-en)*(6+i*2)+lg,Math.sin(K.tempo*.7+i*1.3)*.07*ro,zz);p.scale.setScalar(1);
   const cen=1-K.cl(Math.abs(d));p.rotation.set(0,0,0);p.g.rotation.set(0,0,0);
   if(fr0&&ro<1){if(t<z.lata){p.rotation.x=th;p.position.set(0,-A*Math.cos(th),A-A*Math.sin(th)+sa)}else p.rotation.x=K.mix(Math.PI/2,0,ro);p.g.rotation.y=K.mix(.0,Math.PI*2+.12,K.ss(0,1,ro))}
   else p.g.rotation.y=.12+d*1.35+sx*.5*cen+Math.sin(K.tempo*.4+i)*.06;
   p.rotation.z=(-.10-d*.05)*ro*(i===5?1-fim:1);if(ro>=1){p.rotation.x=sy*.10*cen+gy*.5*cen;p.g.rotation.y+=gx*cen}
   if(i===5&&fim>0){p.rotation.x=K.mix(p.rotation.x,Math.PI/2,fim);p.g.rotation.y=K.mix(p.g.rotation.y,Math.PI*0,fim)}
   p.g.bo.visible=i===5&&fim>.0||false;
  });
  if(mer>0||fim>0){const u=this.latas[5];const by=.40;const dz=K.mix(d1,A+.02,K.ss(0,1,mer));c.position.set(K.mix(c.position.x,0,fim),K.mix(c.position.y,by,fim),K.mix(cz,dz,mer));c.lookAt(K.mix(0,0,fim),K.mix(0,by,fim),-10)}
  this.mer=mer;F.es.value=0;
  // cor da sala
  F.a.value.copy(this.cores[n][0]);F.a2.value.copy(this.cores[n][1]);F.b.value.copy(this.cores[n+1][0]);F.b2.value.copy(this.cores[n+1][1]);F.k.value=K.ss(.30,.95,q-n);F.c.value.set(al>.3?.5:K.mix(.5,.63,ro),.5);
  if(t<z.roda){const g=K.ss(57.6,58.9,t);F.a.value.multiplyScalar(g);F.a2.value.multiplyScalar(g)}
  this.go.material.uniforms.o.value=K.ss(.6,1,ro)*(1-fim)*.55;K.metal.uniforms.m.value.set(sx,sy);
  this.exp=.92;this.br=.07;this.vg=.32;this.gr=.035;this.ca=.9;this.di=.9;this.lim=1.6;
 }};
