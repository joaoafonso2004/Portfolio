// A pagina branca e um fotograma: a camara le-a de perto, recua, e a pelicula comeca a andar.
MUNDOS.fita={async cria(){const T=K.T,s=this.cena=new T.Scene(),D=DADOS.v,z=K.t;this.cam=new T.PerspectiveCamera(40,1,.05,200);s.background=new T.Color(.001,.0011,.0014);
 const tx=await Promise.all(['jarvis','mog','pizza','3d','radar'].map(k=>K.tex(D['p-'+k],{an:16})));const PASSO=this.PASSO=10.6;
 this.jan=[0,1,2,3].map(()=>K.rt(K.leve?384:704,K.leve?192:352,{depthBuffer:true,samples:2}));this.vista=[['terra',16],['terra',46.6],['latas',66.35],['noite',z.noite+2.3]];this.jx=[1,1,1,1];this.vez=0;
 const U=this.u={pg:{value:null},...Object.fromEntries(tx.map((t,i)=>['f'+i,{value:t}])),...Object.fromEntries(this.jan.map((t,i)=>['w'+i,{value:t.texture}])),wr:{value:[0,1,2,3].map(()=>new T.Vector4)},wx:{value:new T.Vector4(1,1,1,1)},cheio:{value:null},cx:{value:1},tD:{value:null},rs:{value:new T.Vector2},off:{value:0},vel:{value:0},t:{value:0},luz:{value:0},pag:{value:1},folga:{value:0},ed:{value:null},olh:{value:new T.Vector3}};
 {const c=document.createElement('canvas');c.width=1024;c.height=32;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,32);x.fillStyle='#fff';x.font='700 23px Archivo,sans-serif';x.fillText('JOÃO AFONSO      ONE TAKE      VIANA DO CASTELO',10,24);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=8;U.ed.value=t}
 this.pagina();
 const g=new T.PlaneGeometry(56,72,74,240);const m=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`uniform float off,vel,t,luz;varying vec2 q;varying vec3 p,n;void main(){float y=position.y,R=21.,a=y/R;q=vec2(position.x,off*${PASSO}-y);float x=position.x*(1.-min(abs(vel)*.012,.06)*cos(a));float on=luz*(sin(y*.42+t*1.3)*.22+sin(position.x*.3+y*.2-t)*.16)*smoothstep(3.,16.,abs(y));p=vec3(x,R*sin(a),R*(1.-cos(a))+on);n=vec3(0.,-sin(a),cos(a));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:K.ruido+`uniform sampler2D pg,f0,f1,f2,f3,f4,w0,w1,w2,w3,cheio,tD,ed;uniform vec4 wr[4],wx;uniform vec2 rs;uniform vec3 olh;uniform float off,vel,t,luz,pag,cx,folga;varying vec2 q;varying vec3 p,n;const float P=${PASSO};
  float rr(vec2 a,vec2 b,float r){vec2 d=abs(a)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
  vec3 img(int i,vec2 u){vec3 r;if(i==1)r=texture2D(f0,u).rgb*3.4;else if(i==2)r=texture2D(f1,u).rgb*1.35;else if(i==3)r=texture2D(f2,u).rgb*1.5;else if(i==4)r=texture2D(f3,u).rgb*1.6;else r=texture2D(f4,u).rgb*1.35;return r;}
  void jan(sampler2D w,vec4 r,float x,vec2 l,vec2 pa,inout vec3 c){vec2 d=l-r.xy;float s=rr(d-vec2(.05,-.09),r.zw,.34);c*=1.-.35*smoothstep(.35,-.1,s);float e=rr(d,r.zw,.34);vec2 u=(d+pa)/(r.zw*1.10)*.5+.5;c=mix(c,texture2D(w,u).rgb*x*1.25,smoothstep(.012,-.012,e));}
  void main(){float id=floor(q.y/P+.5);vec2 l=vec2(q.x,id*P-q.y);
   // antes de se ver que e um fotograma, o papel nao tem fim
   vec2 meio=vec2(8.,4.5);if(folga>.001){float s=rr(vec2(q.x,-q.y),meio+folga,.28);if(s<.02){id=0.;l=vec2(q.x,-q.y);meio+=folga;}}
   int i=int(id);vec2 sc=gl_FragCoord.xy/rs;float ti=texture2D(tD,sc).x;float fl=1.-.10*hash(vec2(floor(t*24.),3.))*luz;
   float feixe=exp(-p.y*p.y*.010)*fl;vec3 V=normalize(cameraPosition-p);
   vec3 c=vec3(.010,.0085,.0075)*(1.+2.*pow(1.-abs(dot(normalize(n),V)),2.));c+=vec3(.05,.045,.04)*smoothstep(.55,1.,fbm(vec2(q.x*2.,q.y*.15)))*.4;
   // letras na margem
   {vec2 e=vec2(mod(q.y,8.)/8.,(abs(q.x)-10.05)/.30);if(e.y>0.&&e.y<1.){float k=texture2D(ed,vec2(q.x>0.?e.x:1.-e.x,q.x>0.?1.-e.y:e.y)).r;c+=vec3(1.,.42,.08)*k*.55*(.3+feixe);}}
   // furos
   {float py=mod(q.y+P/16.,P/8.)-P/16.;float d=rr(vec2(abs(q.x)-9.3,py),vec2(.52,.37),.16);float h=smoothstep(.02,-.02,d);c=mix(c,vec3(1.,.86,.66)*(.05+3.2*exp(-p.y*p.y*.022))*fl*(.25+.75*luz),h);c+=vec3(.12,.1,.08)*smoothstep(.06,.0,abs(d))*feixe;}
   // fotograma
   if(abs(q.x)>10.5&&meio.x<8.01)discard;float fr=rr(l,meio,.28),dentro=smoothstep(.015,-.015,fr);
   if(dentro>0.&&i>=0&&i<=5){vec3 k=vec3(0.);vec2 u=l/vec2(16.,9.)+.5;
    if(i==0){float gr=fbm(l*vec2(5.,5.))*.05;vec3 pa=vec3(4.7,4.55,4.3)*(1.-gr);float tn=smoothstep(.10,.22,ti+(vn(l*3.5)-.5)*.14)*pag;float tk=texture2D(pg,u).r;k=mix(pa,vec3(.010),tk);vec3 mundo=texture2D(cheio,sc).rgb*cx;vec3 inv=mix(mundo,vec3(3.2),tk);k=mix(k,inv,tn);k+=vec3(1.,.6,.25)*exp(-pow((tn-.5)*5.,2.))*step(.02,tn)*step(tn,.98)*.7;
     vec2 par=(olh.xy-p.xy)/max(olh.z,1.)*-.16;jan(w0,wr[0],wx.x,l,par,k);jan(w1,wr[1],wx.y,l,par,k);jan(w2,wr[2],wx.z,l,par,k);jan(w3,wr[3],wx.w,l,par,k);k*=mix(1.,.55+.45*feixe,luz);}
    else{float b=clamp(vel*.010,-.11,.11);for(int j=0;j<7;j++){float o=(float(j)-3.)/3.;k+=img(i,clamp(vec2(u.x,u.y+o*b),.002,.998));}k/=7.;k=mix(vec3(dot(k,vec3(.3,.6,.1)))*vec3(1.,.72,.45),k,smoothstep(.15,.8,feixe));k*=.08+1.05*feixe;
     float r1=hash(vec2(floor(l.x*22.),floor(t*13.)));k+=vec3(.5)*step(.996,r1)*smoothstep(.3,0.,abs(fract(l.x*22.)-.5))*feixe;
     // queimar a pelicula com o rato
     float nb=fbm(l*1.6+floor(t*6.)*.01)*.55+vn(l*7.)*.12;float qm=ti*1.25-nb*.55;float bo=smoothstep(.02,.30,qm);k=mix(k,k*vec3(1.,.42,.12)*.55,bo);k+=vec3(6.,1.9,.35)*exp(-pow((qm-.36)*16.,2.));k=mix(k,vec3(5.5,4.6,3.4)*(.8+.2*nb),smoothstep(.38,.46,qm));}
    c=mix(c,k,dentro);}
   gl_FragColor=vec4(c,1.);}`});this.m=m;const f=new T.Mesh(g,m);f.frustumCulled=false;s.add(f);
 const n=K.leve?160:520,Pp=new Float32Array(n*3);for(let i=0;i<n;i++){Pp[i*3]=(Math.random()-.5)*34;Pp[i*3+1]=(Math.random()-.5)*20;Pp[i*3+2]=1+Math.random()*26}const gp=new T.BufferGeometry();gp.setAttribute('position',new T.BufferAttribute(Pp,3));this.po=new T.Points(gp,new T.PointsMaterial({size:.05,color:new T.Color(.9,.75,.55),transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending}));this.po.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,4.);')};s.add(this.po);
 // de fotograma em fotograma: puxa, trava, assenta
 this.puxa=t=>{let o=0;for(let i=1;i<=5;i++){const u=K.lin(z.peli+.2+(i-1)*2.6,z.peli+1.35+(i-1)*2.6,t);if(u>0)o+=u<1?1-Math.pow(2,-9*u)*Math.cos(u*7.5)*(1-u):1;}return o};this.o0=0;
 },
 // a frase, com janelas para os outros mundos no lugar das palavras
 pagina(){const T=K.T,E=K.leve?128:256,c=document.createElement('canvas');c.width=16*E;c.height=9*E;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.scale(E,E);
  const F=[[['I make',300],0,['games,',800]],[1,['apps,',800],['sites',800],2],[['tools',800],3,['and',300]],[['whatever',800],['is next.',300]]];
  const f=(z,p)=>{x.font=`${p} ${z}px Archivo,sans-serif`;try{x.fontStretch=p>500?'expanded':'semi-expanded';x.letterSpacing=(-.035*z)+'px'}catch{}};const J=2.05,G=.30,A=15.1;let zs=F.map(l=>{let n=0;l.forEach((k,i)=>{n+=i?G:0;if(typeof k==='number')n+=J;else{f(100,k[1]);n+=x.measureText(k[0]).width/100}});return Math.min(A/n,3)});
  const ca=.70,ent=.42;let h=zs.reduce((a,b)=>a+b*ca,0)+ent*3;const q=Math.min(1,8.1/h);zs=zs.map(k=>k*q);h=zs.reduce((a,b)=>a+b*ca,0)+ent*3;let y=(9-h)/2;this.ly=[];this.xi=0;
  F.forEach((l,r)=>{const z=zs[r];let X=.45;y+=z*ca;this.ly.push(4.5-(y-z*ca/2));l.forEach((k,i)=>{X+=i?G*z:0;if(typeof k==='number'){const L=J*z,H=z*(ca+.06);this.u.wr.value[k].set(X+L/2-8,4.5-(y-z*ca/2),L/2,H/2);X+=L}else{f(z,k[1]);x.fillText(k[0],X,y);if(!r&&!i)this.xi=X+x.measureText(k[0]).width/2-8;X+=x.measureText(k[0]).width}});y+=ent});
  const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=16;this.u.pg.value?.dispose();this.u.pg.value=t;const z=K.t,[a,b,d,e]=this.ly;
  this.pos=K.trilho([[z.folha-1.9,-1.6,a-.4,13],[z.folha,-3.3,a-.25,8.6],[z.folha+.7,-3.1,a-.25,8.6],[z.folha+2.6,2.9,a-.45,8.6],[z.folha+4,-2.6,b,8.9],[z.folha+6,3.2,b-.1,8.9],[z.folha+7.6,-3,d,8.8],[z.folha+9.3,2.2,d-.1,9],[z.folha+10.9,.3,e+.7,12.5],[z.peli-.6,0,0,20.5],[z.peli+.6,0,0,22.5],[z.radar-1.2,0,0,21.5],[z.radar,.6,.6,14],[z.noite,1.6,1.4,2.2]])},
 mede(){},
 antes(t){const z=K.t,u=this.u;u.rs.value.set(K.W,K.H);u.tD.value=K.tinta();if(t<z.peli+2.2){const i=this.vez=(this.vez+1)%4,[n,a]=this.vista[i];this.jx[i]=K.janela(n,a+Math.sin(K.tempo*.5+i)*.35,this.jan[i]);u.wx.value.set(...this.jx);if(t<z.peli&&(K.tintaA>.02||!u.cheio.value)&&(!K.leve||i%2)){K.desenha('terra',28.6+Math.sin(K.tempo*.2),.0001,K.C);u.cx.value=K.exp('terra')}u.cheio.value=K.C.texture;this.quadro(t,0)}},
 quadro(t,dt){const z=K.t,c=this.cam,sx=K.m.sx,sy=K.m.sy,al=K.alto,u=this.u;K.fov(c,40,1);c.fov=40;c.updateProjectionMatrix();const[x,yy,w0]=this.pos(t),y=yy*(1-al*.65*(1-K.ss(z.folha+8.6,z.folha+12.6,t))),f=Math.tan(20*Math.PI/180);
  const q=t-z.lim,pt=q<18.3,kp=K.ss(15.6,18.3,q);u.folga.value=26*(1-K.ss(z.folha+8.4,z.peli-.6,t));const lei=1-K.ss(z.folha+10.6,z.peli,t),w=w0*K.mix(1,K.mix(.56,K.mix(1,.86,1-lei),K.ss(8.9,12.6,w0)),al);const d=w/(2*f*K.asp);const fi=K.ss(z.peli,z.peli+3,t)*(1-K.ss(z.radar-1.5,z.radar-.2,t));const ya=(Math.sin((t-z.peli)*.42)*.20+sx*.16+K.cl(K.g.x,-1.2,1.2)*.6)*fi+sx*.05*(1-fi),pi=(Math.sin((t-z.peli)*.31)*.07-sy*.10-K.cl(K.g.y,-.8,.8)*.4)*fi-sy*.03*(1-fi);
  let px=x*(al>.3?1.16:1),D=Math.min(d,46);
  // a mesma camara que vem a andar da sala, so que medida em papel
  if(pt){const Q=MUNDOS.quartos,[X,Y]=Q.pos(q),esc=1.5,d0=w0*K.mix(1,.56,al)/(2*f*K.asp)+1.1,kx=K.ss(14.7,16.2,q),na=t<z.sai,qc=Q.cam;K.fov(c,56,1.22);c.fov=K.mix(na?qc.fov:c.fov,40,kp);c.updateProjectionMatrix();
   const Px=K.mix(K.mix(this.xi+(na?qc.position.x:X)*esc,K.mix(-1.4,-3.1,al),kx),px,kp),Py=K.mix(K.mix(this.ly[0]+1.5,K.mix(this.ly[0]-1.75,.4,al),kx),y,kp),Pd=K.mix(Math.max(3,d0+(30.1-(na?-qc.position.z:Y))*esc),D,kp);
   c.up.set(0,1,0);c.position.set(Px,Py,Pd);if(na)c.quaternion.copy(qc.quaternion);else{c.lookAt(Px,Py-Math.tan(.012*(1-kp))*Pd,0)}c.updateMatrixWorld();}
  else{c.position.set(px+Math.sin(ya)*D,y+Math.sin(pi)*D,Math.cos(ya)*Math.cos(pi)*D);c.up.set(Math.sin(t*.35)*.05*fi,1,0);c.lookAt(px,y,0);c.updateMatrixWorld()}
  const o=this.puxa(t);if(dt>.001){const v=(o-this.o0)/dt*this.PASSO;u.vel.value+=(K.cl(v,-60,60)-u.vel.value)*Math.min(1,dt*18);if(Math.floor(o+.02)>Math.floor(this.o0+.02)&&o-this.o0<1)SOM.toque(90,.25,.12);this.o0=o}u.off.value=o;u.t.value=K.tempo;u.luz.value=K.ss(z.peli-1.4,z.peli+.6,t);u.pag.value=K.ss(z.folha-.6,z.folha+.6,t)*(1-K.ss(z.peli-1.6,z.peli-.6,t));u.olh.value.copy(c.position);
  const g=1-u.luz.value;this.exp=1;this.br=K.mix(.12,.012,g);this.lim=K.mix(1.5,9,g);this.vg=K.mix(.55,.08,g);this.gr=K.mix(.055,.03,g);this.ca=K.mix(1.4,.6,g);this.di=1.1;this.po.visible=g<.8;
 }};
