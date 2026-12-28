// O carro. Uma das luzes de Viana e' o farol dele: entra-se por la, o carro esta em pecas, monta-se e cai no chao.
// As imagens vem ja feitas (Blender); aqui mostra-se a do instante e fabrica-se o que ha entre cada duas com o movimento delas.
MUNDOS.carro={async cria(){const T=K.T,s=this.cena=new T.Scene();this.cam=new T.PerspectiveCamera(40,1,.1,10);
 await this.traz();
 // a cor final do filme passa por uma curva; estas imagens ja vem reveladas, por isso entram pela curva ao contrario
 const M1=new T.Matrix3().fromArray([.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104]).invert(),M2=new T.Matrix3().fromArray([1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116]).invert();
 const N=1024,L=new Float32Array(N*4),f=c=>{const x=c*c,y=x*x;return 15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232};for(let i=0;i<N;i++){let a=0,b=1;for(let k=0;k<24;k++){const m=(a+b)/2;f(m)<i/(N-1)?a=m:b=m}L[i*4]=(a+b)/2}
 const H=new Uint16Array(L.length);for(let i=0;i<L.length;i++)H[i]=T.DataUtils.toHalfFloat(L[i]);const lut=new T.DataTexture(H,N,1,T.RGBAFormat,T.HalfFloatType);lut.minFilter=lut.magFilter=T.LinearFilter;lut.needsUpdate=true;
 const nada=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);nada.needsUpdate=true;this.nada=nada;
 this.mv=new T.DataTexture(new Int8Array(64*36*2),64,36,T.RGFormat,T.ByteType);this.mv.internalFormat='RG8_SNORM';this.mv.minFilter=this.mv.magFilter=T.LinearFilter;this.mv.needsUpdate=true;
 this.u={A:{value:nada},B:{value:nada},F:{value:this.mv},L:{value:lut},M1:{value:M1},M2:{value:M2},t:{value:0},s:{value:0},ve:{value:new T.Vector2(1,1)},ce:{value:new T.Vector2(.5,.5)},on:{value:new T.Vector2(.5,.5)},es:{value:1},cor:{value:new T.Color(1,1,1)},preto:{value:0}};
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:this.u,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D A,B,F,L;uniform mat3 M1,M2;uniform float t,s,es,preto;uniform vec2 ve,ce,on;uniform vec3 cor;varying vec2 v;
  void main(){vec2 u=ce+(vec2(v.x,1.-v.y)-on)*ve/es;vec2 f=texture2D(F,u).xy*s,p=u-t*f,q=u+(1.-t)*f;vec3 a=texture2D(A,p).rgb,b=texture2D(B,q).rgb,d=abs(a-b);
   float k=clamp((max(d.r,max(d.g,d.b))-.10)/.16,0.,1.);vec3 c=mix(a,b,mix(t,smoothstep(.42,.58,t),k));
   c=M2*c;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(l+(c-l)/1.36,0.),vec3(1./1.32));c=vec3(texture2D(L,vec2(c.r,.5)).r,texture2D(L,vec2(c.g,.5)).r,texture2D(L,vec2(c.b,.5)).r);c=max(M1*(exp2(c*16.5-12.47393)-1.76e-4),0.);
   vec2 m=smoothstep(vec2(0.),vec2(.12),u)*smoothstep(vec2(1.),vec2(.88),u);c*=mix(1.,m.x*m.y,preto);gl_FragColor=vec4(c*cor,1.);}`}));q.frustumCulled=false;s.add(q);
 // uma imagem na placa por cada uma destas; reaproveitam-se
 this.pl=Array.from({length:7},()=>{const x=new T.Texture();x.colorSpace=T.NoColorSpace;x.generateMipmaps=false;x.minFilter=x.magFilter=T.LinearFilter;x.flipY=false;x.wrapS=x.wrapT=T.MirroredRepeatWrapping;x.i=-1;x.h=0;return x});
 // a ultima fica sempre guardada: e' a que se ve nas lentes, e o topo da pagina do projeto
 await this.abre(this.n-1);await this.abre(0)},
 // descarrega tudo de uma vez: um cabecalho com os tempos, os movimentos e as imagens
 traz(){return this.vem??=(async()=>{this.alto=innerWidth/innerHeight<.9;const u=`/filme/carro/${this.alto?'v':'h'}.bin`;let b;for(let i=0;;i++)try{const r=await fetch(u,{priority:'low'});if(!r.ok)throw Error(u);b=await r.blob();break}catch(e){if(i>2)throw e;await new Promise(r=>setTimeout(r,700*2**i))}
  const n=new DataView(await b.slice(0,4).arrayBuffer()).getUint32(0,true),c=this.c=JSON.parse(await b.slice(4,4+n).text());let o=4+n;this.n=c.t.length;const F=new Int8Array(await b.slice(o,o+(this.n-1)*4608).arrayBuffer());o+=(this.n-1)*4608;
  this.f=i=>F.subarray(i*4608,i*4608+4608);this.g=c.l.map(l=>{const x=b.slice(o,o+l,'image/webp');o+=l;return x});this.im=[];this.ped=new Set()})()},
 async abre(i){if(this.im[i]||this.ped.has(i))return;this.ped.add(i);try{const x=await createImageBitmap(this.g[i],{colorSpaceConversion:'none',premultiplyAlpha:'none'});this.im[i]=x}catch(e){try{this.im[i]=await createImageBitmap(this.g[i])}catch{}}this.ped.delete(i)},
 // em que imagem se esta no instante t (com a parte decimal a dizer quanto falta para a seguinte)
 onde(t){const T=this.c.t,x=t-K.t.carro;let a=0,b=this.n-1;if(x<=T[0])return 0;if(x>=T[b])return b;while(b-a>1){const m=a+b>>1;T[m]<=x?a=m:b=m}return a+(x-T[a])/(T[b]-T[a])},
 // chamado em todas as imagens do filme: perto da cena vai abrindo as que vem a seguir, longe larga tudo menos a ultima
 perto(t){if(!this.im)return;const z=K.t,longe=t<z.carro-6||t>z.casa+2.5;if(longe&&!this.cheio)return;const p=Math.round(this.onde(t)),d=t>=(this.ta??t)?1:-1,U=this.n-1;this.ta=t;if(longe){for(const k in this.im)if(+k!==U){this.im[k].close();delete this.im[k]}for(const x of this.pl)if(x.i!==U)x.i=-1;this.cheio=false;return}
  this.cheio=true;const f=K.leve?14:20,a=K.leve?6:9,lo=p-(d>0?a:f),hi=p+(d>0?f:a);for(const k in this.im)if(+k!==U&&(+k<lo-3||+k>hi+3)){this.im[k].close();delete this.im[k];const x=this.pl.find(x=>x.i===+k);if(x)x.i=-1}
  for(let k=0;k<=f&&this.ped.size<6;k++)for(const q of[p+k*d,p-k*d])if(q>=lo&&q<=hi&&q>=0&&q<=U)this.abre(q);
  // a seguinte sobe para a placa antes de fazer falta, uma por imagem do filme
  for(let k=1;k<4;k++){const q=p+k*d;if(this.im[q]&&!this.pl.some(x=>x.i===q)){this.placa(q);break}}},
 placa(i){let x=this.pl.find(x=>x.i===i);if(!x){x=this.pl.reduce((m,y)=>y.h<m.h?y:m);const b=this.im[i];if(x.image&&x.image.width!==b.width)x.dispose();x.image=b;x.i=i;x.needsUpdate=true;K.r.initTexture(x)}x.h=this.rel=(this.rel||0)+1;return x},
 quadro(t,dt){const z=K.t,u=this.u,c=this.c,a=K.asp,ia=c.w/c.h,x=t-z.carro;let p=this.onde(t),i=Math.floor(p),f=p-i;
  if(f>0&&!(this.im[i]&&this.im[i+1])||!this.im[i]){let m=-1;for(let k=0;k<this.n&&m<0;k++)m=this.im[i-k]?i-k:this.im[i+k]?i+k:-1;i=Math.max(0,m);f=0}
  if(this.im[i]){u.A.value=this.placa(i);u.B.value=f?this.placa(i+1):u.A.value;u.t.value=f;u.s.value=f?c.s[i]:0;if(f&&this.mi!==i){this.mv.image.data=this.f(i);this.mv.needsUpdate=true;this.mi=i}}
  // enche o ecra. No principio o farol desfocado nasce em cima da luz do monte de Santa Luzia e vem para o seu lugar
  const vx=Math.min(1,a/ia),vy=Math.min(1,ia/a),e=K.ss(-.1,2.4,x),dn=K.ss(3.4,5,x),cx=K.cl(this.foco(x),vx/2,1-vx/2),zo=1+.022*dn;
  const U=c.lente.length-1,j=K.cl(p,0,U),j0=Math.floor(j),j1=Math.min(U,j0+1),L=[0,1].map(k=>K.mix(c.lente[j0][k],c.lente[j1][k],j-j0)),n=[.5+(L[0]-cx)/vx,.5+(L[1]-.5)/vy];
  if(x<2.4){const m=MUNDOS.noite,v=m.X?new K.T.Vector3(m.X(-8.836),0,m.Z(41.7125)).project(m.cam):{x:0,y:0},es=Math.exp(K.mix(Math.log(.15),0,K.ss(-.7,2.4,x)));u.ce.value.set(L[0],L[1]);u.on.value.set(K.mix(v.x*.5+.5,n[0],e),K.mix(.5-v.y*.5,n[1],e));u.es.value=es;u.preto.value=1}
  else{const im=x-c.toque,tr=im>0?Math.exp(-im*2.6)*.006*(K.calmo?0:1):0;u.ce.value.set(cx+(K.m.sx*.006*dn)+Math.sin(im*21)*tr*.5,.5-K.m.sy*.005*dn+Math.sin(im*27)*tr);u.on.value.set(.5,.5);u.es.value=zo;u.preto.value=1-K.ss(2.4,3.2,x)}
  u.ve.value.set(vx,vy);const q=1-K.ss(-.1,1.7,x);u.cor.value.setRGB(1,1-.40*q,1-.74*q);
  // sem a ondulacao que segue o rato: entorta as linhas direitas do carro
  const fi=K.ss(z.casa-2,z.casa,t);this.exp=1;this.br=.10*fi;this.lim=2.6;this.vg=.35*fi;this.gr=.035+.025*fi;this.ca=.25+.75*fi;this.di=0},
 // para onde olha a camara quando o ecra e' mais estreito do que a imagem
 foco(x){const F=this.c.foco;if(x<=F[0][0])return F[0][1];for(let i=1;i<F.length;i++)if(x<=F[i][0])return K.mix(F[i-1][1],F[i][1],K.ss(F[i-1][0],F[i][0],x));return F.at(-1)[1]},
 // com uma pagina aberta a cena desvia-se para o texto caber
 antes(){const d=K.desl;if(d){this.u.ce.value.x+=d[0]*this.u.ve.value.x;this.u.ce.value.y+=d[1]*this.u.ve.value.y}}
};
