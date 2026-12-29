/* Logo als gepraegtes Goldrelief (WebGL, ohne fremde Bibliothek).
   Hoehenkarte + Farbe -> echte Tiefe, spiegelndes Gold, bewegtes Licht. */
(function(){
const VS=`attribute vec2 p;varying vec2 uv;varying vec3 vp;uniform vec2 rot;uniform vec2 fit;uniform float asp;
void main(){uv=p*.5+.5;vec3 q=vec3(p.x*asp,p.y,0.);float a=rot.x,b=rot.y;
q=vec3(q.x*cos(a),q.y,-q.x*sin(a));q=vec3(q.x,q.y*cos(b)-q.z*sin(b),q.y*sin(b)+q.z*cos(b));vp=q;
float d=5.2;float w=(d-q.z)/d;gl_Position=vec4(q.x*fit.x,q.y*fit.y,0.,w);}`;
const FS=`precision highp float;varying vec2 uv;varying vec3 vp;uniform sampler2D H,C;uniform vec2 rot,px,L;uniform float asp,intro,sweep,lod;
float h(vec2 u){return texture2D(H,vec2(u.x,1.-u.y),lod).r;}
mat3 R(){float a=rot.x,b=rot.y;return mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b))*mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));}
float box(vec3 r,vec3 d,vec2 s){float z=dot(r,normalize(d));vec3 x=normalize(cross(vec3(0.,1.,0.),d)),y=normalize(cross(d,x));vec2 q=abs(vec2(dot(r,x),dot(r,y)))/max(z,.001);
return z>0.?smoothstep(s.x+.28,s.x-.06,q.x)*smoothstep(s.y+.28,s.y-.06,q.y):0.;}
vec3 env(vec3 r){vec3 c=mix(vec3(.05,.035,.02),vec3(.22,.17,.11),smoothstep(-.6,.9,r.y));
c+=vec3(1.9,1.65,1.3)*box(r,vec3(L.x*1.1-.25,.75+L.y*.6,.8),vec2(.55,.16));
c+=vec3(1.1,.78,.42)*box(r,vec3(-1.2+L.x*.6,.1,.55),vec2(.14,.8));
c+=vec3(.55,.62,.75)*box(r,vec3(1.3+L.x*.6,-.15,.5),vec2(.1,.9));
c+=vec3(.5,.3,.14)*box(r,vec3(0.,-1.,.7),vec2(.9,.12));return c;}
void main(){mat3 m=R();vec3 v=normalize(vec3(0.,0.,5.2)-vp);vec3 tv=v*m;
// Tiefe: Strahl durch die Hoehenkarte verfolgen
const float D=.055;vec2 st=-tv.xy/max(tv.z,.35)*D/vec2(2.*asp,2.);vec2 u=uv-st*.5;float l=1.;u=uv;
vec2 s0=uv+tv.xy/max(tv.z,.35)*D*.35/vec2(2.*asp,2.);u=s0;float hh=h(u);
for(int i=0;i<26;i++){if(hh>=l)break;l-=1./26.;u=s0+st*(1.-l);hh=h(u);}
vec4 c=texture2D(C,vec2(u.x,1.-u.y),lod);float al=smoothstep(.04,.16,hh);if(al<.01)discard;
vec2 e=px*1.2;float dx=h(u+vec2(e.x,0.))-h(u-vec2(e.x,0.)),dy=h(u+vec2(0.,e.y))-h(u-vec2(0.,e.y));
vec3 n=normalize(vec3(-dx*3.1,-dy*3.1,1.));vec3 N=m*n;vec3 r=reflect(-v,N);
float g=smoothstep(.28,.4,hh);float white=smoothstep(.12,.05,c.r-c.b)*smoothstep(.55,.8,c.b);
vec3 E=env(r);float f=pow(1.-max(dot(N,v),0.),5.);
vec3 au=mix(vec3(1.,.70,.31),vec3(1.,.86,.6),f);
vec3 G=E*au*1.32*mix(.55,1.25,smoothstep(.1,.75,dot(c.rgb,vec3(.4,.4,.2))))+c.rgb*c.rgb*.42;
G=mix(G,vec3(.86,.84,.78)*(.8+E*.4),white);
// Schatten der Praegung auf der Platte
float sh=0.;for(int i=1;i<5;i++){sh=max(sh,h(u+vec2(-L.x*.6+.15,.5+L.y*.3)*float(i)*.0035)-hh-.06*float(i));}
vec3 P=c.rgb*.8+E*vec3(.055,.05,.045);P*=1.-clamp(sh*1.5,0.,.75);
vec3 o=mix(P,G,g);
// Lichtkante, die einmal ueber das Logo laeuft
float b=uv.x+uv.y*.35;o+=G*g*1.6*exp(-pow((b-sweep)*9.,2.));
float w=smoothstep(0.,.18,intro*1.6-b);o*=mix(.02,1.,w);float hot=exp(-pow((b-intro*1.6+.03)*26.,2.))*step(intro,.999);o+=vec3(2.6,1.35,.42)*hot*(g+.06);
o=o*(2.3*o+.05)/(o*(2.1*o+.6)+.12);
gl_FragColor=vec4(o*al,al);}`;
window.LogoRelief=function(cv,o){
  const op={alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'},g2=cv.getContext('webgl2',op),gl=g2||cv.getContext('webgl',op);if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);gl.useProgram(P);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(P,n),un={};['rot','fit','asp','px','L','intro','sweep','lod','H','C'].forEach(n=>un[n]=U(n));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const load=(src,unit)=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,g2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(g2)gl.generateMipmap(gl.TEXTURE_2D);res(i)};i.onerror=rej;i.src=src});
  const me={rot:[0,0],L:[0,0],intro:1,sweep:-1,
    ready:Promise.all([load(o.height,0),load(o.color,1)]).then(([i])=>{me.asp=i.width/i.height;me.px=[1/i.width,1/i.height]}),
    draw(){const w=cv.width,h=cv.height,k=.93;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      const f=Math.min(w/h/me.asp,1)*k;gl.uniform2f(un.rot,me.rot[0],me.rot[1]);gl.uniform2f(un.fit,f/(w/h),f);gl.uniform1f(un.asp,me.asp);gl.uniform2f(un.px,me.px[0],me.px[1]);
      gl.uniform2f(un.L,me.L[0],me.L[1]);gl.uniform1f(un.intro,me.intro);gl.uniform1f(un.sweep,me.sweep);gl.uniform1f(un.lod,g2?Math.max(0,Math.log2(1/(me.px[0]*w*k*.95)))*.0:0);gl.uniform1i(un.H,0);gl.uniform1i(un.C,1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}};
  return me;
};
})();
