// Um filme num so plano. Aqui vive o que os mundos partilham: tempo, camara, fluido, brilho e cor.
window.DADOS=(n,v)=>{DADOS.v[n]=v};DADOS.v={};
window.MUNDOS={};
const K=window.K={};
K.cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
K.ss=(a,b,x)=>{x=K.cl((x-a)/(b-a));return x*x*(3-2*x)};
K.mix=(a,b,t)=>a+(b-a)*t;
K.lin=(a,b,x)=>K.cl((x-a)/(b-a));
K.calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
K.rato=matchMedia('(hover:hover) and (pointer:fine)').matches;
K.leve=!K.rato||Math.min(innerWidth,innerHeight)<700;

// cortes do filme, em segundos
K.t={lente:4.2,dentro:9,apaga:14.6,porta:20,fora:25,o:39.2,telefone:44,botao:58,lata:60,roda:63,boca:75.5,lim:76.2,sai:92.1,folha:93,peli:106.6,radar:121.2,noite:123,carro:133,casa:153,volta:155,fim:165};

 K.m={x:0,y:0,sx:0,sy:0,px:.5,py:.5,dx:0,dy:0,lx:.5,ly:.5,ha:0};
 addEventListener('pointermove',e=>{K.m.px=e.clientX/innerWidth;K.m.py=e.clientY/innerHeight;K.m.x=K.m.px*2-1;K.m.y=1-K.m.py*2;K.m.ha=performance.now()},{passive:true});
// pegar nas coisas: arrasta-se, roda, e volta devagar ao sitio
K.g={x:0,y:0,vx:0,vy:0,on:false,solto:0,livre:false};
K.roda=dt=>{const g=K.g;if(!g.on){g.x+=g.vx*dt;g.y+=g.vy*dt;g.vx*=Math.exp(-dt*2.2);g.vy*=Math.exp(-dt*4);g.solto+=dt;const V=Math.PI*2,a=Math.round(g.x/V)*V;if(g.solto>(g.livre?2.2:.5))g.x+=(a-g.x)*(1-Math.exp(-dt*(g.livre?.9:2.4)));g.y*=Math.exp(-dt*2.4)}};
// trilho: chaves [t,...valores], curva suave sem ressaltos
K.trilho=k=>{const n=k.length,d=k[0].length-1,m=k.map((p,i)=>{const a=k[Math.max(0,i-1)],b=k[Math.min(n-1,i+1)];return Array.from({length:d},(_,j)=>{
  if(i===0||i===n-1)return 0;const h0=p[0]-a[0],h1=b[0]-p[0],s0=(p[j+1]-a[j+1])/h0,s1=(b[j+1]-p[j+1])/h1;if(s0*s1<=0)return 0;const w0=2*h1+h0,w1=h1+2*h0;return (w0+w1)/(w0/s0+w1/s1)})});
 return t=>{if(t<=k[0][0])return k[0].slice(1);if(t>=k[n-1][0])return k[n-1].slice(1);let i=0;while(t>k[i+1][0])i++;const a=k[i],b=k[i+1],h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u;
  return Array.from({length:d},(_,j)=>(2*u3-3*u2+1)*a[j+1]+(u3-2*u2+u)*h*m[i][j]+(-2*u3+3*u2)*b[j+1]+(u3-u2)*h*m[i+1][j])}};

K.ruido=`
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`;

// com o filme ja a andar, o trabalho de preparar as outras cenas faz-se aos bocadinhos, entre uma imagem e a seguinte
// (se alguem esta parado a espera de uma cena, `urge`, trabalha-se de seguida)
{let m=0,fatia=9;let c;const L=[],ja=()=>new Promise(r=>{if(!c){c=new MessageChannel();c.port1.onmessage=()=>L.shift()?.()}L.push(r);c.port2.postMessage(0)});
 K.folga=async(todas)=>{const h=performance.now();if(K.urge||!K.pronto)return ja();if(todas!==1&&h-m<fatia)return;await Promise.race([new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),new Promise(r=>setTimeout(r,120))]);m=performance.now();fatia=K.cl((m-h)*.6,9,36)};
 K.respira=async()=>{if(!K.pronto||performance.now()-m<fatia)return;await K.folga(1);while(K.cede&&!K.urgeNoite)await new Promise(r=>setTimeout(r,30))}}

// que cenas se veem em cada instante, e como passam de uma para a outra
K.plano=t=>{const z=K.t;if(t>=z.lim&&t<z.lim+13.86)return['quartos'];if(t>=z.lim+13.86&&t<z.sai)return['quartos','fita',0,0,3];if(t>=z.sai&&t<z.radar)return['fita'];if(t>=z.radar&&t<z.radar+1.3)return['fita','noite',K.ss(z.radar,z.radar+1.3,t),1];if(t<z.dentro)return['cabeca'];if(t<z.botao)return['terra'];if(t<z.lata)return['terra','latas',K.lin(z.botao+.2,z.lata-.25,t),0,2];if(t<z.lim)return['latas'];if(t>=z.carro-.7&&t<z.carro+1.7)return['noite','carro',K.lin(z.carro-.7,z.carro+1.7,t),0,4];if(t<z.carro)return['noite'];if(t<z.casa)return['carro'];return['cabeca']};
K.arranca=async(T,avisa)=>{
 K.T=T;const tela=document.getElementById('tela');
 const r=K.r=new T.WebGLRenderer({canvas:tela,antialias:false,powerPreference:'high-performance',alpha:false});
 r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=true;r.info.autoReset=true;
 const HF=T.HalfFloatType;
 const rt=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:HF,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...o});
 K.rt=rt;
 // texturas a partir dos dados
 K.tex=(u,o={})=>new Promise((ok,ko)=>{const i=new Image();i.onload=async()=>{try{await i.decode()}catch{}if(K.pronto)await(K.vez=(K.vez||Promise.resolve()).then(K.folga));const t=new T.Texture(i);t.colorSpace=o.dados?T.NoColorSpace:T.SRGBColorSpace;t.anisotropy=o.an??8;if(o.rep)t.wrapS=t.wrapT=T.RepeatWrapping;if(o.semMip){t.generateMipmaps=false;t.minFilter=T.LinearFilter}t.needsUpdate=true;r.initTexture(t);ok(t)};i.onerror=ko;i.src=u});
 K.b64=(s,C)=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new C(a.buffer)};
 K.geo=(g,mapa)=>{const p=K.b64(g.p,Uint16Array),n=K.b64(g.n,Int8Array),uv=K.b64(g.uv,Uint16Array),m=K.b64(g.m,Uint8Array),N=p.length/3,P=new Float32Array(N*3),M=new Float32Array(N);
  for(let i=0;i<N;i++){for(let j=0;j<3;j++)P[i*3+j]=g.lo[j]+g.s[j]*p[i*3+j]/65535;M[i]=mapa?mapa[m[i]]:m[i]}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(n,3,true));G.setAttribute('uv',new T.BufferAttribute(uv,2,true));G.setAttribute('aM',new T.BufferAttribute(M,1));G.setIndex(new T.BufferAttribute(K.b64(g.i,Uint16Array),1));return G};
 K.letra=(linhas,o={})=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=o.w||2048;c.height=o.h||1024;const L=[].concat(linhas);x.fillStyle=o.fundo||'#000';if(o.fundo!==null)x.fillRect(0,0,c.width,c.height);x.fillStyle=o.cor||'#fff';x.textBaseline='alphabetic';x.textAlign=o.al||'left';
  const f=z=>{x.font=`${o.peso||800} ${z}px Archivo,"Arial Black",sans-serif`;try{x.fontStretch=o.larg||'expanded';x.letterSpacing=(o.esp??-.03)*z+'px'}catch{}};f(100);const mw=Math.max(...L.map(l=>x.measureText(l).width)),alt=o.alt||.9;let z=Math.min(100*(c.width*(o.enc||.98))/mw,(c.height*.98)/((L.length-1)*alt+.76));f(z);
  const h=((L.length-1)*alt+.72)*z,y0=(c.height-h)/2+.72*z;L.forEach((l,i)=>x.fillText(l,o.al==='center'?c.width/2:o.x||c.width*.005,y0+i*alt*z));if(o.borra){x.filter=`blur(${o.borra}px)`;x.drawImage(c,0,0)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=8;t.razao=c.width/c.height;t.usado=Math.max(...L.map(l=>x.measureText(l).width))/c.width;return t};

 // contorno de uma letra: do desenho para geometria
 K.contorno=(ch,H)=>{const z=220,c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});const f=()=>{x.font=`800 ${z}px Archivo,"Arial Black",sans-serif`;try{x.fontStretch='expanded'}catch{}};f();const adv=x.measureText(ch).width,cap=x.measureText('H').actualBoundingBoxAscent;const W=c.width=Math.ceil(adv+40),A=c.height=Math.ceil(z*1.7);f();x.fillStyle='#fff';x.fillText(ch,20,z*1.25);const d=x.getImageData(0,0,W,A).data,g=(i,j)=>d[(j*W+i)*4+3]/255-.5;
  const seg=new Map(),pt={};const P=(k,i,j,a,b,h)=>{const u=a/(a-b);pt[k]=h?[i+u,j]:[i,j+u];return k};
  for(let j=0;j<A-1;j++)for(let i=0;i<W-1;i++){const a=g(i,j),b=g(i+1,j),e=g(i+1,j+1),q=g(i,j+1),m=(a>0)|(b>0)<<1|(e>0)<<2|(q>0)<<3;if(!m||m===15)continue;
   const t=()=>P(`h${i},${j}`,i,j,a,b,1),r=()=>P(`v${i+1},${j}`,i+1,j,b,e,0),bo=()=>P(`h${i},${j+1}`,i,j+1,q,e,1),l=()=>P(`v${i},${j}`,i,j,a,q,0);
   const S={1:[[l,t]],2:[[t,r]],3:[[l,r]],4:[[r,bo]],5:[[l,t],[r,bo]],6:[[t,bo]],7:[[l,bo]],8:[[bo,l]],9:[[bo,t]],10:[[t,r],[bo,l]],11:[[bo,r]],12:[[r,l]],13:[[r,t]],14:[[t,l]]}[m];for(const[u,v]of S)seg.set(u(),v())}
  const cam=[];while(seg.size){const k0=seg.keys().next().value;let k=k0;const L=[];while(seg.has(k)){L.push(pt[k]);const n=seg.get(k);seg.delete(k);k=n}if(L.length>8)cam.push(L)}
  const rdp=(L,e)=>{if(L.length<3)return L;const[a,b]=[L[0],L.at(-1)];let m=0,k=0;const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1e-6;for(let i=1;i<L.length-1;i++){const h=n<1e-3?Math.hypot(L[i][0]-a[0],L[i][1]-a[1]):Math.abs(dy*(L[i][0]-a[0])-dx*(L[i][1]-a[1]))/n;if(h>m){m=h;k=i}}return m>e?rdp(L.slice(0,k+1),e).slice(0,-1).concat(rdp(L.slice(k),e)):[a,b]};
  const s=H/cap,C=cam.map(L=>{const h=L.length>>1,l=rdp(L.slice(0,h+1),.35).slice(0,-1).concat(rdp(L.slice(h).concat([L[0]]),.35).slice(0,-1));return l.map(p=>new T.Vector2((p[0]-20)*s,(z*1.25-p[1])*s))});
  const den=(p,L)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++)if((L[i].y>p.y)!==(L[j].y>p.y)&&p.x<(L[j].x-L[i].x)*(p.y-L[i].y)/(L[j].y-L[i].y)+L[i].x)c=!c;return c};
  const niv=C.map((L,i)=>C.filter((M,j)=>j!==i&&den(L[0],M)).length);const F=[];C.forEach((L,i)=>{if(niv[i]%2)return;const S=new T.Shape(L);C.forEach((M,j)=>{if(niv[j]===niv[i]+1&&den(M[0],L))S.holes.push(new T.Path(M))});F.push(S)});return{formas:F,adv:adv*s}};

 // passes de ecra inteiro
 const quad=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)));quad.frustumCulled=false;const cq=new T.Camera(),sq=new T.Scene();sq.add(quad);
 const passes=[];K.passe=(...a)=>{const m=passe(...a);passes.push(m);return m};const passe=(frag,u={})=>new T.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;'+frag,depthTest:false,depthWrite:false});
 K.corre=(m,alvo)=>{quad.material=m;r.setRenderTarget(alvo||null);r.render(sq,cq)};

 // ambiente para os metais: um estudio de paineis de luz
 {const s=new T.Scene();const pan=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};s.background=new T.Color(.018,.018,.02);
  pan(3,9,-7,2,3,'#ffffff',9);pan(1.2,9,-4.5,1,7,'#ffffff',4);pan(2.2,9,7,1,2,'#ffe2c4',7);pan(9,2.4,0,8,2,'#ffffff',8);pan(7,1.2,0,-7,3,'#9db4d8',1.6);pan(5,5,0,2,-9,'#ffd2a0',2.2);pan(.5,8,3,0,8,'#ffffff',6);
  const g=new T.PMREMGenerator(r);K.amb=g.fromScene(s,.015).texture;g.dispose()}

 // fluido do rato
 const FW=144,FH=80,o={type:HF,depthBuffer:false};let va=rt(FW,FH,o),vb=rt(FW,FH,o),pa=rt(FW,FH,o),pb=rt(FW,FH,o),dv=rt(FW,FH,o);const px=new T.Vector2(1/FW,1/FH);
 const mAdv=K.passe('uniform sampler2D tV;uniform vec2 px,m,dm;uniform float dt,asp,f;void main(){vec2 c=texture2D(tV,v).xy;vec2 q=texture2D(tV,v-c*dt*vec2(1./asp,1.)).xy*exp(-dt*1.35);vec2 d=(v-m)*vec2(asp,1.);q+=dm*exp(-dot(d,d)*f);gl_FragColor=vec4(clamp(q,-3.,3.),0.,1.);}',{tV:null,px,m:new T.Vector2,dm:new T.Vector2,dt:0,asp:1,f:170});
 const mDiv=K.passe('uniform sampler2D tV;uniform vec2 px;void main(){float d=texture2D(tV,v+vec2(px.x,0)).x-texture2D(tV,v-vec2(px.x,0)).x+texture2D(tV,v+vec2(0,px.y)).y-texture2D(tV,v-vec2(0,px.y)).y;gl_FragColor=vec4(d*.5,0,0,1);}',{tV:null,px});
 const mP=K.passe('uniform sampler2D tP,tD;uniform vec2 px;void main(){float s=texture2D(tP,v+vec2(px.x,0)).x+texture2D(tP,v-vec2(px.x,0)).x+texture2D(tP,v+vec2(0,px.y)).x+texture2D(tP,v-vec2(0,px.y)).x-texture2D(tD,v).x;gl_FragColor=vec4(s*.25,0,0,1);}',{tP:null,tD:null,px});
 const mG=K.passe('uniform sampler2D tP,tV;uniform vec2 px;void main(){vec2 g=vec2(texture2D(tP,v+vec2(px.x,0)).x-texture2D(tP,v-vec2(px.x,0)).x,texture2D(tP,v+vec2(0,px.y)).x-texture2D(tP,v-vec2(0,px.y)).x)*.5;gl_FragColor=vec4(texture2D(tV,v).xy-g,0,1);}',{tP:null,tV:null,px});
 let tia=rt(FW*2,FH*2,o),tib=rt(FW*2,FH*2,o);const mT=K.passe('uniform sampler2D tV,tD;uniform vec2 m,m0;uniform float dt,asp,a,dec;void main(){vec2 c=texture2D(tV,v).xy;float q=texture2D(tD,v-c*dt*vec2(1./asp,1.)).x*exp(-dt*dec);vec2 s=vec2(asp,1.),p=(v-m0)*s,l=(m-m0)*s;float k=clamp(dot(p,l)/max(dot(l,l),1e-6),0.,1.);float d=length(p-l*k);q=min(1.2,q+a*exp(-d*d*150.));gl_FragColor=vec4(q,0.,0.,1.);}',{tV:null,tD:null,m:new T.Vector2,m0:new T.Vector2,dt:0,asp:1,a:0,dec:.75});K.tinta=()=>tia.texture;K.tintaA=0;
 K.fluido=()=>va.texture;
 const flui=dt=>{const a=innerWidth/innerHeight;mAdv.uniforms.tV.value=va.texture;mAdv.uniforms.asp.value=a;mAdv.uniforms.dt.value=dt;mAdv.uniforms.m.value.set(K.m.px,1-K.m.py);mAdv.uniforms.dm.value.set(K.cl(K.m.dx*a*26,-1.4,1.4),K.cl(-K.m.dy*26,-1.4,1.4));K.corre(mAdv,vb);[va,vb]=[vb,va];
  mDiv.uniforms.tV.value=va.texture;K.corre(mDiv,dv);mP.uniforms.tD.value=dv.texture;for(let i=0;i<9;i++){mP.uniforms.tP.value=pa.texture;K.corre(mP,pb);[pa,pb]=[pb,pa]}mG.uniforms.tP.value=pa.texture;mG.uniforms.tV.value=va.texture;K.corre(mG,vb);[va,vb]=[vb,va];
  const u=mT.uniforms,sp=Math.hypot(K.m.dx*a,K.m.dy);u.tV.value=va.texture;u.tD.value=tia.texture;u.dt.value=dt;u.asp.value=a;u.m.value.set(K.m.px,1-K.m.py);u.m0.value.set(K.m.px-K.m.dx,1-K.m.py+K.m.dy);u.a.value=K.cl(sp*14,0,.5);K.corre(mT,tib);[tia,tib]=[tib,tia];K.tintaA=Math.max(K.tintaA*Math.exp(-dt*.6),K.cl(sp*40))};

 // brilho
 const mD=K.passe('uniform sampler2D t;uniform vec2 px;uniform float lim;void main(){vec3 s=vec3(0);float w=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec3 c=min(texture2D(t,v+vec2(x,y)*px*1.5).rgb,vec3(40.));float l=max(c.r,max(c.g,c.b));if(lim>0.)c*=smoothstep(lim*.55,lim*1.9,l);float k=(x==0?2.:1.)*(y==0?2.:1.)/(1.+(lim>0.?l*.25:0.));s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}',{t:null,px:new T.Vector2,lim:0});
 const mU=K.passe('uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture2D(t,v+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(s/16.*k+texture2D(b,v).rgb,1.);}',{t:null,b:null,px:new T.Vector2,k:.9});
 let ni=[],nu=[],A,B;
 const mF=K.passe(K.ruido+`uniform sampler2D tA,tB,tL,tV;uniform float ra,mx,t,ex,exB,ca,gr,vg,di,br,zo,asp,ne,mo,pal,fv;uniform vec2 mg;uniform vec4 tr;uniform sampler2D tT;uniform vec3 bc;uniform vec3 po,pf,pr,pu;uniform vec4 pt;
 vec3 agx(vec3 c){c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*c;c=clamp(log2(max(c,1e-7)),-12.47393,4.026069);c=(c+12.47393)/16.5;vec3 x=c*c,y=x*x;c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;
  float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.32));l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*1.36;return mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;}
 vec3 le(sampler2D s,vec2 u,vec2 d){vec3 a=texture2D(s,u+d).rgb,b=texture2D(s,u+d*.5).rgb,c=texture2D(s,u).rgb,e=texture2D(s,u-d*.5).rgb,f=texture2D(s,u-d).rgb;return vec3((a.r*2.+b.r*2.+c.r)*.2,(b.g+c.g*2.+e.g)*.25,(c.b+e.b*2.+f.b*2.)*.2);}
 void main(){vec2 q0=v;vec2 v=q0;float rasgo=0.,fvk=1.;if(fv>.001){vec2 k=v-.5;v+=k*dot(k,k)*.035*fv;float s=floor(t*2.),y=fract(hash(vec2(s,3.))+t*.07);rasgo=smoothstep(.014,0.,abs(v.y-y))*step(.90,hash(vec2(s,7.)))*fv;v.x+=rasgo*(hash(vec2(floor(t*60.),floor(v.y*240.)))-.5)*.05;}vec2 f=texture2D(tV,v).xy,c=v-.5;float r2=dot(c*vec2(asp,1.),c*vec2(asp,1.));
  vec2 u=v-f*di*vec2(1./asp,1.)*.055;vec2 d=c*r2*ca*.0062+f*di*.0035;
  vec2 pm=(u-.5)*vec2(asp,1.)*2.;float dm=length(pm),Rm=ra;
  if(mo>1.5&&mo<2.5){float an=atan(pm.y,pm.x),so=smoothstep(.0,.35,mx);Rm*=1.+so*(.05*sin(an*3.+t*1.7)+.34*(vn(vec2(cos(an),sin(an))*1.5+vec2(9.,t*.8))-.5));u-=normalize(pm+1e-5)/vec2(asp,1.)*.045*so*exp(-max(dm-Rm,0.)*7.);}
  vec3 a=le(tA,.5+(u-.5)*(1.-zo*mx*.35),d)*ex;float vao=0.;
  // a porta do Liminal: do outro lado esta a folha, com a mesma camara. A cassete fica na sala
  // a luz de Viana que afinal e' um farol: as duas imagens somam-se, como duas luzes no mesmo vidro
  if(mo>3.5)a=a*(1.-smoothstep(.40,1.,mx))+le(tB,u,d)*exB*smoothstep(0.,.30,mx);
  else if(mo>2.5){vec2 s=u*2.-1.;vec3 D=pf+pr*s.x+pu*s.y;float k=(pt.x-po.z)/min(D.z,-1e-4);vec2 h=po.xy+D.xy*k;float e=max(abs(h.x)-.55,max(h.y-pt.y,-h.y)),w=max(fwidth(e),1e-5);vao=po.z<pt.x+.06?1.:smoothstep(w,-w,e)*step(0.,k);
   vec2 ub=mix(v,q0,pt.w)-f*di*vec2(1./asp,1.)*.055;vec3 b=le(tB,ub,d)*exB;b+=vec3(4.6,4.45,4.1)*pt.z*(1.-.25*length(ub-.5));a=mix(a,b,vao);fvk=1.-vao*pt.w;}
  else if(mo>1.5){vec3 b=le(tB,v-f*di*vec2(1./asp,1.)*.055,d)*exB;float so=smoothstep(.0,.25,mx);a*=1.-.55*so*exp(-max(dm-Rm,0.)*5.);a=mix(a,b,smoothstep(Rm+.004,Rm-.004,dm));a+=so*(1.-smoothstep(.75,1.,mx))*vec3(.5,1.,3.4)*exp(-pow((dm-Rm)*70.,2.));}else if(mx>.001){vec3 b=le(tB,.5+(u-.5)*(1.+zo*(1.-mx)*.35),d)*exB;if(mo>.5){float R=mx*mx*(1.05*asp*.5+.62),dd=length(c*vec2(asp,1.));a=mix(a,b,smoothstep(R,R-.03-R*.10,dd));a+=vec3(7.)*exp(-pow((dd-R)*9.,2.))*(1.-mx)*step(.001,mx);}else a=mix(a,b,mx);}
  a+=texture2D(tL,u).rgb*br*mix(ex,exB,mx)*(1.-vao);a*=1.-vg*smoothstep(.12,1.15,r2);a=mix(a,bc,ne);
  vec3 o=agx(a);float n=hash(gl_FragCoord.xy+fract(t*7.13)*431.)+hash(gl_FragCoord.yx*1.7+fract(t*3.7)*217.)-1.;o+=n*gr*(1.-.55*dot(o,vec3(.33)));
  // a televisao velha do Liminal, a partir do filtro do proprio jogo
  if(fv>.001){vec2 p=vec2(v.x,(v.y-mg.x)/(1.-mg.x-mg.y));vec3 g=max(o,0.);g=mix(g,vec3(dot(g,vec3(.299,.587,.114))),.30)*vec3(.99,1.,.91);g=pow(g,vec3(1.06));
   g*=1.-.10*(sin(gl_FragCoord.y*2.0944)*.5+.5);g*=.95+.07*smoothstep(0.,.35,abs(fract(p.y*.7-t*.04)-.5));g+=(hash(floor(v*vec2(640.,360.))+fract(t)*91.7)-.5)*(.012+rasgo*.3);
   g*=1.-smoothstep(.28,.75,distance(p,vec2(.5)))*.62;vec2 b=(.5-abs(p-.5))*vec2(asp,1.-mg.x-mg.y),z=max(.022-b,0.);g*=smoothstep(.022,.010,length(z));
   vec2 q=(v-tr.xy)/tr.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 l=texture2D(tT,q);g=mix(g,l.rgb*.86,l.a);}o=mix(o,g,fv*fvk);}
  o=max(o,0.);if(pal>.001){float h=(1.-pal)*(.66-.55*c.x*c.x*pal);float y=abs(c.y+.05*pal);o*=smoothstep(h,h-.012,y);o+=vec3(.95,.72,.40)*smoothstep(.0045,.0,abs(y-h))*smoothstep(.0,.35,pal)*(1.-smoothstep(.42,.5,abs(c.x)))*.8;}gl_FragColor=vec4(o,1.);}`,{tA:null,tB:null,tL:null,tV:null,mx:0,t:0,ex:1,exB:1,ca:1,gr:.045,vg:.5,di:1,br:.5,zo:0,asp:1,ne:0,mo:0,ra:0,pal:0,fv:0,mg:new T.Vector2,tr:new T.Vector4(0,0,1,1),tT:null,bc:new T.Color(1,1,1),po:new T.Vector3,pf:new T.Vector3(0,0,-1),pr:new T.Vector3,pu:new T.Vector3,pt:new T.Vector4});
 K.f=mF.uniforms;
 // a data no canto, letra de camara de video desenhada ponto a ponto
 K.relogio=f=>{if(!f.tT.value){const L={'0':'0E11131519110E','1':'040C040404040E','2':'0E11010204081F','4':'02060A121F0202','5':'1F101E0101110E','8':'0E11110E11110E','J':'0702020202120C','A':'0E11111F111111','N':'11191513111111','.':'00000000000C0C',':':'000C0C000C0C00'},c=document.createElement('canvas');c.width=86;c.height=20;const x=c.getContext('2d');['18:05','JAN. 02 2004'].forEach((s,r)=>[...s].forEach((h,i)=>{const g=L[h];if(g)for(let y=0;y<7;y++){const b=parseInt(g.substr(y*2,2),16);for(let k=0;k<5;k++)if(b>>(4-k)&1){x.fillStyle='#000';x.fillRect(i*7+k+1,r*10+y+1,1,1)}}}));['18:05','JAN. 02 2004'].forEach((s,r)=>[...s].forEach((h,i)=>{const g=L[h];if(g)for(let y=0;y<7;y++){const b=parseInt(g.substr(y*2,2),16);for(let k=0;k<5;k++)if(b>>(4-k)&1){x.fillStyle='#eeeade';x.fillRect(i*7+k,r*10+y,1,1)}}}));const t=new T.CanvasTexture(c);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.premultiplyAlpha=false;f.tT.value=t}
  const h=innerHeight,w=innerWidth,b=document.querySelector('.barra').offsetHeight/h,e=innerWidth<820?1.5:Math.max(1.5,Math.round(h/430)),m=innerWidth<820?26:Math.max(30,w*.034);f.mg.value.set(window.FICHA&&FICHA.aberta?0:b,b);f.tr.value.set(m/w,1-b-(m*.86+20*e)/h,86*e/w,20*e/h)};

 // rato


 // tamanho, com qualidade que se ajusta a maquina
 K.q=K.leve?.9:1;let W=0,H=0;
 K.mede=()=>{const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,K.leve?1.6:1.5)*K.q;W=Math.round(w*d);H=Math.round(h*d);r.setPixelRatio(1);r.setSize(W,H,false);K.asp=w/h;K.alto=K.cl((1.25-K.asp)/.8);K.W=W;K.H=H;
  [A,B,K.C,...ni,...nu].forEach(x=>x&&x.dispose());const o={samples:K.leve?2:4,depthBuffer:true};A=rt(W,H,o);B=rt(W,H,o);K.C=rt(W,H,o);ni=[];nu=[];let a=W>>1,b=H>>1;for(let i=0;i<6&&a>7&&b>7;i++){ni.push(rt(a,b));nu.push(rt(a,b));a>>=1;b>>=1}
  for(const m of Object.values(MUNDOS))if(m.cena&&m.cam)m.feito&&m.mede?.()};
 // campo de visao: em ecras ao alto abre para nao cortar a cena
 K.fov=(cam,v,alto=1.35)=>{const a=K.asp;let f=v;if(a<1.3){const h=2*Math.atan(Math.tan(v*Math.PI/360)*1.3);f=Math.min(2*Math.atan(Math.tan(h/2)/a)*180/Math.PI,v*alto)}cam.fov=f;cam.aspect=a;cam.updateProjectionMatrix()};

 // desenha um mundo numa janela pequena, sem estragar as medidas do ecra
 K.janela=(n,t,a)=>{const g=[K.W,K.H,K.asp,K.alto];K.W=a.width;K.H=a.height;K.asp=a.width/a.height;K.alto=K.cl((1.25-K.asp)/.8);K.desenha(n,t,.0001,a);[K.W,K.H,K.asp,K.alto]=g;return K.exp(n)};
 K.desenha=(n,T0,dt,alvo)=>{const m=MUNDOS[n];if(m.cam.view)m.cam.clearViewOffset();m.quadro(T0,dt);if(K.desl&&(alvo===A||alvo===B))m.cam.setViewOffset(K.W,K.H,K.desl[0]*K.W,K.desl[1]*K.H,K.W,K.H);m.antes?.(T0);r.setRenderTarget(alvo);r.render(m.cena,m.cam)};
 // que mundo esta no ecra em cada momento, e como se passa ao seguinte
 // pede os efeitos de uma cena, objeto a objeto, e a placa vai-os preparando em paralelo por tras do filme
 K.compila=async(n,ts,folga)=>{K.tempo=K.tempo||0;const pede=(o,c,cena)=>{const v=r.getRenderTarget();r.setRenderTarget(A);r.compile(o,c,cena);r.setRenderTarget(v)};
  if(!n){const s=new T.Scene();for(const m of passes)s.add(new T.Mesh(quad.geometry,m));pede(s,cq,s);return}
  const m=MUNDOS[n];for(const t of ts){m.quadro(t,.0001);for(const o of[...m.cena.children]){pede(o,m.cam,m.cena);if(folga)await folga()}}};
 K.compilado=async(avisa,ms=16)=>{const P=r.info.programs,h=performance.now();for(;;){const k=P.filter(p=>p.isReady()).length;avisa?.(k/P.length);if(k===P.length||performance.now()-h>12000)return;await new Promise(o=>setTimeout(o,ms))}};
 // primeiro desenho de uma cena, fora do ecra: e' aqui que as formas e as imagens sobem para a placa
 K.aquece=async(n,t,aos)=>{if(aos){const m=MUNDOS[n];m.quadro(t,.0001);const V=m.cena.children.filter(o=>o.visible);for(const x of V){V.forEach(o=>o.visible=o===x);r.setRenderTarget(B);r.render(m.cena,m.cam);r.setRenderTarget(null);await K.folga()}V.forEach(o=>o.visible=true)}K.desenha(n,t,.0001,B);r.setRenderTarget(null)};
 K.exp=n=>MUNDOS[n].exp??1;
 K.pinta=(t,dt)=>{K.tempo=(K.tempo||0)+dt;MUNDOS.carro.perto(t);flui(Math.min(dt,.033));const[a,b,mx=0,zo=0,mo=0]=K.plano(t);
  K.desenha(a,t,dt,A);if(b)K.desenha(b,t,dt,B);
  const f=K.f,ma=MUNDOS[a],mb=MUNDOS[b||a];let src=(b&&mx>.5?B:A).texture;const lim=(b&&mx>.5?mb:ma).lim??1.1;
  ni.forEach((x,i)=>{mD.uniforms.t.value=src;mD.uniforms.px.value.set(1/x.width*.5,1/x.height*.5);mD.uniforms.lim.value=i?0:lim;K.corre(mD,x);src=x.texture});
  let up=ni[ni.length-1];for(let i=ni.length-2;i>=0;i--){mU.uniforms.t.value=up.texture;mU.uniforms.b.value=ni[i].texture;mU.uniforms.px.value.set(1/up.width,1/up.height);K.corre(mU,nu[i]);up=nu[i]}
  const g=(k,d)=>K.mix(ma[k]??d,mb[k]??d,mx);f.tA.value=A.texture;f.tB.value=(b?B:A).texture;f.tL.value=up.texture;f.tV.value=va.texture;f.mx.value=mx;f.zo.value=zo;f.mo.value=mo;if(mo===3)MUNDOS.quartos.porta(f);f.ra.value=mo===2?MUNDOS.latas.raio:0;f.pal.value=K.pal||0;f.t.value=K.tempo;f.ex.value=ma.exp??1;f.exB.value=mb.exp??1;f.ca.value=g('ca',1);f.gr.value=g('gr',.05);f.vg.value=g('vg',.5);f.fv.value=g('tv',0);if(f.fv.value>0)K.relogio(f);K.lq=K.mix(K.lq??1,K.g.on||K.g.solto<.5&&Math.abs(K.g.vx)>.2?0:1,.12);f.di.value=g('di',1)*(K.calmo?0:K.lq);f.br.value=g('br',.12)*(mo===4?Math.abs(mx*2-1):1);f.asp.value=K.asp;f.ne.value=Math.max(ma.ne||0,b?mb.ne||0:0);
  K.corre(mF,null)};
};
