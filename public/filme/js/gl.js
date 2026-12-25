// Um quad com um fragment shader e texturas. Serve a lata, a lanterna e o retrato.
const mkProg=(g,vs,fs,tf)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}
 if(tf)g.transformFeedbackVaryings(p,tf,g.SEPARATE_ATTRIBS);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getProgramInfoLog(p));
 const c={};p.u=n=>c[n]??=g.getUniformLocation(p,n);return p};

function quad(cv,frag,srcs,maxDpr=1.75){
 const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return null;
 const p=mkProg(g,`#version 300 es
 out vec2 v;void main(){vec2 q=vec2(gl_VertexID%2,gl_VertexID/2)*2.;v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0,1);}`,'#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform vec2 res;uniform float t;\n'+frag);
 const o={ready:0,g,p,tex:[],size:[1,1],
  set(i,src){g.activeTexture(g.TEXTURE0+i);const n=!o.tex[i];if(n)o.tex[i]=g.createTexture();g.bindTexture(g.TEXTURE_2D,o.tex[i]);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);if(n){for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)}},
  draw(f){const d=Math.min(devicePixelRatio||1,maxDpr),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);g.useProgram(p);g.uniform2f(p.u('res'),w,h);g.uniform1f(p.u('t'),performance.now()/1000%1000);o.tex.forEach((_,i)=>g.uniform1i(p.u('t'+i),i));f(g,n=>p.u(n));g.drawArrays(g.TRIANGLES,0,3)}};
 let left=srcs.length;srcs.forEach((s,i)=>{const im=new Image;im.onload=()=>{o.set(i,im);o.size=[im.width,im.height];if(!--left)o.ready=1};im.src=s});if(!left)o.ready=1;return o}
