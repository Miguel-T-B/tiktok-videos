// tiny toon WebGL2 engine
const G=document.createElement('canvas');G.width=c.width;G.height=c.height;
const gl=G.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:false,alpha:true});
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 t;
uniform mat4 M,VP;uniform float O;out vec3 vN;out vec2 vT;out vec3 vW;
void main(){vec4 w=M*vec4(p+n*O,1.);vW=w.xyz;vN=mat3(M)*n;vT=t;gl_Position=VP*w;}`;
const FS=`#version 300 es
precision highp float;in vec3 vN;in vec2 vT;in vec3 vW;
uniform vec3 C,L,cam,amb,rimC,fogC,Lc,gnd;uniform vec3 PL[2],PLc[2];uniform float PLr[2],hemi;uniform sampler2D S;uniform float useT,emis,mode,toon,alpha,fog0,fog1;out vec4 o;
void main(){
 if(mode>.5&&mode<1.5){o=vec4(.035,.035,.06,1.);return;}
 vec4 tx=useT>.5?texture(S,vT):vec4(0.);vec3 base=mix(C,tx.rgb,tx.a);
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cam-vW);
 if(mode>1.5&&mode<2.5){float r=pow(1.-abs(dot(N,V)),2.2);o=vec4(C*r*1.6,r*alpha);return;}
 if(mode>2.5){o=vec4(base,(useT>.5?tx.a:1.)*alpha);return;}
 float d=max(dot(N,normalize(L)),0.);float s=toon>.5?(d>.45?1.:(d>.08?.74:.55)):(.5+.5*d);
 float rim=pow(1.-max(dot(N,V),0.),3.);
 vec3 A=hemi>.5?mix(gnd,amb,N.y*.5+.5):amb;vec3 col=base*(A+s*(Lc-A))+rim*.22*rimC;
 for(int i=0;i<2;i++){if(PLr[i]<=0.)continue;vec3 dl=PL[i]-vW;float ds=length(dl),at=clamp(1.-ds/PLr[i],0.,1.);at*=at;float pd=max(dot(N,dl/ds),0.);col+=base*PLc[i]*at*(toon>.5?(pd>.3?1.:.45):pd);}
 col=mix(col,base,emis);
 float f=clamp((length(cam-vW)-fog0)/(fog1-fog0),0.,1.);col=mix(col,fogC,f);
 o=vec4(col,alpha);}`;
function sh(t,s){const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(q);return q}
const PR=gl.createProgram();gl.attachShader(PR,sh(gl.VERTEX_SHADER,VS));gl.attachShader(PR,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(PR);if(!gl.getProgramParameter(PR,gl.LINK_STATUS))throw gl.getProgramInfoLog(PR);gl.useProgram(PR);
const UL={};for(const k of['M','VP','O','C','L','cam','amb','rimC','fogC','S','useT','emis','mode','toon','alpha','fog0','fog1','Lc','gnd','hemi','PL','PLc','PLr'])UL[k]=gl.getUniformLocation(PR,k);
const v3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp:(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k),lp(a[2],b[2],k)]};
const M4={id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
 mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 tr(x,y,z){const m=M4.id();m[12]=x;m[13]=y;m[14]=z;return m},sc(x,y,z){const m=M4.id();m[0]=x;m[5]=y;m[10]=z;return m},
 rx(a){const c=Math.cos(a),s=Math.sin(a),m=M4.id();m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},ry(a){const c=Math.cos(a),s=Math.sin(a),m=M4.id();m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},rz(a){const c=Math.cos(a),s=Math.sin(a),m=M4.id();m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m},
 persp(f,a,n,fa){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m},
 look(e,c,u){const z=v3.norm(v3.sub(e,c)),xx=v3.norm(v3.cross(u,z)),y=v3.cross(z,xx);return new Float32Array([xx[0],y[0],z[0],0,xx[1],y[1],z[1],0,xx[2],y[2],z[2],0,-v3.dot(xx,e),-v3.dot(y,e),-v3.dot(z,e),1])}};
let CUR=M4.id();const TORCH=[];const wpos=p=>{const m=CUR;return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]};const STK=[];const grp=f=>{STK.push(CUR);f();CUR=STK.pop()};
const T3=(x0,y0,z0)=>{CUR=M4.mul(CUR,M4.tr(x0,y0,z0))},RY=a=>{CUR=M4.mul(CUR,M4.ry(a))},RX=a=>{CUR=M4.mul(CUR,M4.rx(a))},RZ=a=>{CUR=M4.mul(CUR,M4.rz(a))},SC=(a,b,c)=>{CUR=M4.mul(CUR,M4.sc(a,b??a,c??a))};
function mesh(P,N,U,I){const vao=gl.createVertexArray(),B=[];gl.bindVertexArray(vao);for(const[a,arr,sz]of[[0,P,3],[1,N,3],[2,U,2]]){const b=gl.createBuffer();B.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,sz,gl.FLOAT,false,0,0)}const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);B.push(ib);return{vao,n:I.length,B}}
function sphereG(nu=56,nv=36){const P=[],N=[],U=[],I=[];for(let j=0;j<=nv;j++){const v=j/nv,la=PI/2-v*PI;for(let i=0;i<=nu;i++){const u=i/nu,lo=-PI+u*TAU,X=Math.cos(la)*Math.sin(lo),Y=Math.sin(la),Z=Math.cos(la)*Math.cos(lo);P.push(X,Y,Z);N.push(X,Y,Z);U.push(u,v)}}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,b,a+1,a+1,b,b+1)}return mesh(P,N,U,I)}
function cylG(r0=1,r1=1,n=40,caps=true){const P=[],N=[],U=[],I=[];const ny=r0-r1;for(let i=0;i<=n;i++){const a=i/n*TAU,X=Math.sin(a),Z=Math.cos(a),nn=v3.norm([X,ny,Z]);P.push(r0*X,0,r0*Z,r1*X,1,r1*Z);N.push(...nn,...nn);U.push(i/n,1,i/n,0)}for(let i=0;i<n;i++){const b=2*i,t=b+1,b2=b+2,t2=b+3;I.push(b,b2,t,t,b2,t2)}
 if(caps){for(const[y,r,up]of[[1,r1,1],[0,r0,-1]]){if(r<=0)continue;const c=P.length/3;P.push(0,y,0);N.push(0,up,0);U.push(.5,.5);for(let i=0;i<=n;i++){const a=i/n*TAU;P.push(r*Math.sin(a),y,r*Math.cos(a));N.push(0,up,0);U.push(.5+.5*Math.sin(a),.5+.5*Math.cos(a))}for(let i=0;i<n;i++)up>0?I.push(c,c+1+i,c+2+i):I.push(c,c+2+i,c+1+i)}}return mesh(P,N,U,I)}
const RBC={};let RBN=0; // boxes whose size changes every frame fill the GPU memory: drop the cached ones now and then (boxes made while loading stay)
function rbClean(){if(RBN<1500)return;for(const k in RBC){const m=RBC[k];if(m.keep)continue;gl.deleteVertexArray(m.vao);m.B.forEach(b=>gl.deleteBuffer(b));delete RBC[k]}RBN=0}
function rbox(w,h,d,r,seg=5){const key=[w,h,d,r].join();if(RBC[key])return RBC[key];RBN++;const P=[],N=[],U=[],I=[];const hx=w/2,hy=h/2,hz=d/2,ix=Math.max(0,hx-r),iy=Math.max(0,hy-r),iz=Math.max(0,hz-r);const s=seg*2;
 for(const[n,u,v]of[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]]){const base=P.length/3;
  for(let j=0;j<=s;j++)for(let i=0;i<=s;i++){const su=-1+2*i/s,sv=-1+2*j/s;let p=[n[0]+su*u[0]+sv*v[0],n[1]+su*u[1]+sv*v[1],n[2]+su*u[2]+sv*v[2]];p=[p[0]*hx,p[1]*hy,p[2]*hz];const q=[cl(p[0],-ix,ix),cl(p[1],-iy,iy),cl(p[2],-iz,iz)];let dd=v3.sub(p,q);let nn=v3.len(dd)>1e-6?v3.norm(dd):n;const pp=r>0?v3.add(q,v3.mul(nn,r)):p;P.push(...pp);N.push(...nn);U.push(i/s,1-j/s)}
  for(let j=0;j<s;j++)for(let i=0;i<s;i++){const a=base+j*(s+1)+i,b=a+1,c2=a+s+1,dd=c2+1;I.push(a,b,c2,b,dd,c2)}}
 const ms=mesh(P,N,U,I);ms.keep=!window.LOADED;return RBC[key]=ms}
function torusG(R=1,r=.1,nu=48,nv=12,arc=TAU){const P=[],N=[],U=[],I=[];for(let i=0;i<=nu;i++){const a=i/nu*arc;for(let j=0;j<=nv;j++){const b=j/nv*TAU,cx=Math.cos(a)*R,cy=Math.sin(a)*R,nx=Math.cos(a)*Math.cos(b),ny=Math.sin(a)*Math.cos(b),nz=Math.sin(b);P.push(cx+nx*r,cy+ny*r,nz*r);N.push(nx,ny,nz);U.push(i/nu,j/nv)}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,a+1,b,b+1)}return mesh(P,N,U,I)}
const QUAD=mesh([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,0,0,1,0],[0,1,2,1,3,2]);
const SPH=sphereG(),CYL=cylG(),CONE=cylG(1,0,40),HALFTOR=torusG(1,.09,40,10,PI);
const hex3=h=>{const v=hex(h);return[v[0]/255,v[1]/255,v[2]/255]};
const TEXC=new Map();function tex(src,upd){let t=TEXC.get(src);if(!t){t=gl.createTexture();TEXC.set(src,t);upd=true}if(upd){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}return t}
function scaleOf(m){return(Math.hypot(m[0],m[1],m[2])+Math.hypot(m[4],m[5],m[6])+Math.hypot(m[8],m[9],m[10]))/3}
function D(m,o={}){gl.uniformMatrix4fv(UL.M,false,CUR);gl.bindVertexArray(m.vao);const col=o.c?(typeof o.c=='string'?hex3(o.c):o.c):[1,1,1];gl.uniform3fv(UL.C,col);gl.uniform1f(UL.alpha,o.a??1);gl.uniform1f(UL.toon,o.toon??1);gl.uniform1f(UL.emis,o.e??0);
 if(o.t){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.uniform1i(UL.S,0);gl.uniform1f(UL.useT,1)}else gl.uniform1f(UL.useT,0);
 const blend=o.mode==2||o.mode==3||o.add||(o.a!=null&&o.a<1);if(blend){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,(o.mode==2||o.add)?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
 if(o.ol){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(UL.O,o.ol/scaleOf(CUR));gl.uniform1f(UL.mode,1);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)}
 gl.uniform1f(UL.O,0);gl.uniform1f(UL.mode,o.mode??0);if(o.two){gl.disable(gl.CULL_FACE)}else{gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK)}gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0);
 if(blend){gl.disable(gl.BLEND);gl.depthMask(true)}}
let CAMP=[0,0,5],VPM=null;function camera(eye,tgt,fov=40,up=[0,1,0],far=400){CAMP=eye;const VP=VPM=M4.mul(M4.persp(fov*PI/180,c.width/c.height,.05,far),M4.look(eye,tgt,up));gl.uniformMatrix4fv(UL.VP,false,VP);gl.uniform3fv(UL.cam,eye)}
function begin3(o={}){TORCH.length=0;gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(PR);gl.uniform3fv(UL.L,o.L||[-.5,.8,.6]);gl.uniform3fv(UL.amb,o.amb||[.55,.55,.6]);gl.uniform3fv(UL.rimC,o.rim||[1,1,1]);gl.uniform3fv(UL.fogC,o.fogC||[0,0,0]);gl.uniform1f(UL.fog0,o.fog0??1e4);gl.uniform1f(UL.fog1,o.fog1??2e4);
 gl.uniform3fv(UL.Lc,o.Lc||[1,1,1]);gl.uniform3fv(UL.gnd,o.gnd||[0,0,0]);gl.uniform1f(UL.hemi,o.gnd?1:0);const pt=o.pts||[];gl.uniform3fv(UL.PL,[...(pt[0]?.p||[0,0,0]),...(pt[1]?.p||[0,0,0])]);gl.uniform3fv(UL.PLc,[...(pt[0]?.c||[0,0,0]),...(pt[1]?.c||[0,0,0])]);gl.uniform1fv(UL.PLr,[pt[0]?.r||0,pt[1]?.r||0]);CUR=M4.id()}
function end3(){x.setTransform(1,0,0,1,0,0);x.drawImage(G,0,0)}
// bone: cylinder from a to b with radius r (in current space)
function bone(a,b,r,o){const d=v3.sub(b,a),L=v3.len(d);if(L<1e-5)return;const y=v3.mul(d,1/L);let ax=Math.abs(y[1])<.9?[0,1,0]:[1,0,0];const xx=v3.norm(v3.cross(ax,y)),z=v3.cross(xx,y);grp(()=>{CUR=M4.mul(CUR,new Float32Array([xx[0]*r,xx[1]*r,xx[2]*r,0,y[0]*L,y[1]*L,y[2]*L,0,z[0]*r,z[1]*r,z[2]*r,0,a[0],a[1],a[2],1]));D(CYL,o)})}
function ik3(S,Tg,a,b,pole){let d=v3.sub(Tg,S),L=v3.len(d);const mx=a+b-1e-3;if(L>mx){d=v3.mul(d,mx/L);L=mx}const dir=v3.norm(d),al=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-al*al));let p=v3.sub(pole,v3.mul(dir,v3.dot(pole,dir)));p=v3.norm(p);return[v3.add(v3.add(S,v3.mul(dir,al)),v3.mul(p,h)),v3.add(S,d)]}
const BALL=(p,r,o)=>grp(()=>{T3(...p);SC(r);D(SPH,o)});
function mkCanvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
const SHADOW=(()=>{const cv=mkCanvas(128,128),q=cv.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,128,128);return cv})();
function blob(X,Z,r,Y=0.004,a=1){grp(()=>{T3(X,Y,Z);RX(-PI/2);SC(r*2,r*2,1);D(QUAD,{t:tex(SHADOW),mode:3,c:[0,0,0],a})})}
// ---------- faces ----------
const FACEC=new Map();
function faceTex(skin,mood,glasses,look=0,blink=0){const key=[skin,mood,glasses,Math.round(look*4),blink].join();if(FACEC.has(key))return FACEC.get(key);const cv=mkCanvas(1024,512),q=cv.getContext('2d');q.fillStyle=skin;q.fillRect(0,0,1024,512);
 const cx=512,ey=238,ex=60,lx=look*8;q.lineCap='round';q.lineJoin='round';q.strokeStyle='#0a0a0f';q.fillStyle='#0a0a0f';
 if(blink){q.lineWidth=10;for(const s of[-1,1]){q.beginPath();q.moveTo(cx+s*ex-20,ey+4);q.quadraticCurveTo(cx+s*ex,ey+14,cx+s*ex+20,ey+4);q.stroke()}}
 else if(mood=='happy'||mood=='grin'){q.lineWidth=11;for(const s of[-1,1]){q.beginPath();q.arc(cx+s*ex,ey+12,17,PI*1.1,PI*1.9);q.stroke()}}
 else for(const s of[-1,1]){if(mood=='wide'||mood=='worried'||mood=='shock'){q.fillStyle='#fff';q.beginPath();q.ellipse(cx+s*ex,ey,22,27,0,0,TAU);q.fill();q.lineWidth=6;q.stroke();q.fillStyle='#0a0a0f';q.beginPath();q.arc(cx+s*ex+lx,ey+2,10,0,TAU);q.fill()}else{q.fillStyle='#0a0a0f';q.beginPath();q.ellipse(cx+s*ex+lx,ey,15,21,0,0,TAU);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(cx+s*ex+lx-5,ey-7,5.5,0,TAU);q.fill()}}
 if(mood=='shock'){q.lineWidth=9;for(const s of[-1,1]){q.beginPath();q.arc(cx+s*ex,ey-28,26,1.15*PI,1.85*PI);q.stroke()}}
 if(mood=='think'||mood=='squint'){q.lineWidth=9;q.beginPath();q.moveTo(cx-ex-24,ey-40);q.lineTo(cx-ex+20,ey-34);q.moveTo(cx+ex-20,ey-46);q.lineTo(cx+ex+24,ey-54);q.stroke()}
 if(mood=='worried'||mood=='sad'){q.lineWidth=9;for(const s of[-1,1]){q.beginPath();q.moveTo(cx+s*(ex+26),ey-28);q.lineTo(cx+s*(ex-20),ey-44);q.stroke()}}
 if(mood=='squint'&&!blink){q.fillStyle=skin;for(const s of[-1,1])q.fillRect(cx+s*ex-30,ey-40,60,34);q.lineWidth=8;q.strokeStyle='#0a0a0f';for(const s of[-1,1]){q.beginPath();q.moveTo(cx+s*ex-22,ey-6);q.lineTo(cx+s*ex+22,ey-6);q.stroke()}}
 if(glasses){q.lineWidth=9;q.strokeStyle='#22232b';for(const s of[-1,1]){q.beginPath();q.arc(cx+s*ex,ey,36,0,TAU);q.stroke()}q.beginPath();q.moveTo(cx-24,ey-4);q.lineTo(cx+24,ey-4);q.stroke();q.strokeStyle='#0a0a0f'}
 const my=ey+70;q.lineWidth=10;
 if(mood=='shock'){q.fillStyle='#7a1f2b';q.beginPath();q.ellipse(cx,my+14,24,32,0,0,TAU);q.fill();q.lineWidth=8;q.stroke()}
 else if(mood=='think'||mood=='squint'){q.beginPath();q.moveTo(cx-26,my+4);q.lineTo(cx+22,my-2);q.stroke()}
 else if(mood=='grin'){q.fillStyle='#fff';q.beginPath();q.moveTo(cx-48,my-16);q.quadraticCurveTo(cx,my+60,cx+48,my-16);q.closePath();q.fill();q.lineWidth=8;q.stroke()}
 else if(mood=='open'||mood=='happy'){q.fillStyle='#7a1f2b';q.beginPath();q.moveTo(cx-34,my-10);q.quadraticCurveTo(cx,my+62,cx+34,my-10);q.closePath();q.fill();q.lineWidth=8;q.stroke();q.fillStyle='#ff7a8a';q.beginPath();q.ellipse(cx,my+22,18,10,0,0,TAU);q.fill()}
 else if(mood=='worried'){q.beginPath();q.moveTo(cx-30,my+6);for(let i=1;i<=6;i++)q.lineTo(cx-30+i*10,my+6+(i%2?-8:8));q.stroke()}
 else if(mood=='sad'){q.beginPath();q.arc(cx,my+34,24,1.25*PI,1.75*PI);q.stroke()}
 else if(mood=='wide'){q.fillStyle='#7a1f2b';q.beginPath();q.ellipse(cx,my+6,13,17,0,0,TAU);q.fill();q.lineWidth=7;q.stroke()}
 else{q.beginPath();q.arc(cx,my-20,30,.2*PI,.8*PI);q.stroke()}
 q.fillStyle='rgba(255,105,125,.32)';for(const s of[-1,1]){q.beginPath();q.ellipse(cx+s*112,my-14,22,13,0,0,TAU);q.fill()}
 const t=tex(cv);FACEC.set(key,t);return t}
// ---------- people ----------
const P3A={skin:'#f1c4a0',shirt:'#3e7be0',pants:'#2b2d3a',shoe:'#1c1d24',hair:'#6b3f22',glasses:1},P3B={skin:'#9c6644',shirt:'#2fa36b',pants:'#38405a',shoe:'#1c1d24',hair:'#1d1410',headset:1};
// pose: {bob,lean,yaw,tilt,hl,hr (hand targets rel. to shoulder, body space), fl,fr (foot offsets [x,y,z]), mood, look}
function person(ch,p,T){const OL=.022,sd=ch.seed||0;const bl=p.blink??(((T*.37+sd*.29)%1+1)%1<.045);const H=.56+(p.bob||0)+.008*Math.sin(T*2.3+sd);grp(()=>{RY(p.yaw||0);
 for(const s of[-1,1]){const f=s<0?(p.fl||[0,0,0]):(p.fr||[0,0,0]),hip=[s*.13,H,0],ft=[s*.15+f[0],.09+f[1],f[2]];bone(hip,ft,.085,{c:ch.pants,ol:OL});grp(()=>{T3(ft[0],ft[1]-.03,ft[2]+.06);D(rbox(.2,.13,.3,.06),{c:ch.shoe,ol:OL})});BALL(ft,.085,{c:ch.pants})}
 blob(0,0,.42);
 grp(()=>{T3(0,H,0);RZ(p.lean||0);RX(p.pitch||0);
  grp(()=>{T3(0,.06,0);D(rbox(.6,.26,.42,.12),{c:ch.pants,ol:OL})});grp(()=>{T3(0,.36,0);D(rbox(.62,.5,.42,.17),{c:ch.shirt,ol:OL})});
  const sh=[[-.36,.52,0],[.36,.52,0]];
  for(const[i,s]of[[0,-1],[1,1]]){const hp=s<0?(p.hl||[-.05,-.45,.05]):(p.hr||[.05,-.45,.05]),S=sh[i],Tg=v3.add(S,hp);const[e,h]=ik3(S,Tg,.26,.26,[s*.8,-.6,-.4]);BALL(S,.1,{c:ch.shirt,ol:OL});bone(S,e,.075,{c:ch.shirt,ol:OL});bone(e,h,.065,{c:ch.skin,ol:OL});BALL(e,.068,{c:ch.skin});BALL(h,.095,{c:ch.gloves||ch.skin,ol:OL});if(s>0&&p.prop)grp(()=>{T3(...h);p.prop()});if(s>0&&p.torch){grp(()=>{T3(...h);RX(PI/2-(p.torchUp||0));T3(0,-.08,0);SC(.055,.34,.055);D(CYL,{c:'#2b2d3a',ol:.012})});TORCH.push(wpos(v3.add(h,[0,Math.sin(p.torchUp||0)*.27,Math.cos(p.torchUp||0)*.27])))}}
  grp(()=>{T3(0,.62,0);RY(p.yaw2||0);RZ(p.tilt||0);T3(0,.28,0);
   if(ch.headset){grp(()=>{T3(0,.02,0);SC(.4,.42,.4);D(HALFTOR,{c:'#2b2d3a'})});for(const s of[-1,1])grp(()=>{T3(s*.33,-.02,0);RZ(PI/2);SC(.09,.06,.09);T3(0,-.5,0);D(CYL,{c:'#2b2d3a',ol:OL})});bone([-.33,-.06,.04],[-.16,-.2,.28],.018,{c:'#2b2d3a'});BALL([-.15,-.2,.29],.04,{c:'#2b2d3a'})}
   grp(()=>{SC(.34);D(SPH,{c:ch.skin,t:faceTex(ch.skin,p.mood||'smile',ch.glasses,p.look??.35*Math.sin(T*.9+sd*2),bl?1:0),ol:.02})});
   if(ch.hood)grp(()=>{T3(0,.05,-.1);SC(.4,.42,.37);D(SPH,{c:ch.hood,ol:.02})});else if(ch.hair)grp(()=>{T3(0,.1,-.04);SC(.36,.3,.36);D(SPH,{c:ch.hair,ol:.02})});
   if(ch.helmet)grp(()=>{SC(.5);D(SPH,{c:'#f4f5f7',ol:.02});T3(0,0,.22);SC(.82);D(SPH,{c:'#e2a93a',toon:0,e:.3})});
   if(ch.cap)grp(()=>{T3(0,.13,-.02);SC(.37,.26,.37);D(SPH,{c:ch.cap,ol:.02});T3(0,-.05,.85);SC(.9,.12,.55);D(SPH,{c:ch.cap,ol:.02})});
   if(ch.headset)grp(()=>{T3(0,.06,-.18);SC(.37,.33,.3);D(SPH,{c:ch.hair})});
   if(!ch.hood&&!ch.helmet)for(const s of[-1,1])BALL([s*.33,-.02,0],.06,{c:ch.skin,ol:.012});
   if(ch.top)ch.top(); // extra headwear or moustache, in head space (head radius .34)
   if(ch.backpack)grp(()=>{T3(0,-.55,-.4);D(rbox(.6,.7,.3,.08),{c:'#e9eaee',ol:.02})});
  })})})}
const PZ={
 idle:T=>({bob:.01*Math.sin(T*2),hl:[-.05,-.45,.05],hr:[.05,-.45,.05],mood:'smile'}),
 work:T=>({bob:.01*Math.sin(T*7),hr:[.02,-.12+.16*Math.abs(Math.sin(T*7)),.32],hl:[.12,-.2,.3],mood:'smile',tilt:.05*Math.sin(T*7)}),
 point:T=>({hr:[.22,.3+.03*Math.sin(T*6),.1],hl:[.1,-.3,.12],mood:'open',tilt:.08}),
 proud:T=>({hl:[.16,-.32,.06],hr:[-.16,-.32,.06],mood:'happy',tilt:.06+.03*Math.sin(T*3),bob:.01*Math.sin(T*3)}),
 type:T=>({hl:[.16,-.26,.34+.02*Math.sin(T*18)],hr:[-.16,-.26,.34+.02*Math.sin(T*18+2)],mood:'smile',tilt:.04}),
 shake:(T,s)=>({hr:s>0?[-.1,-.2,.4+.03*Math.sin(T*12)]:[.05,-.45,.05],hl:s<0?[.1,-.2,.4+.03*Math.sin(T*12)]:[-.05,-.45,.05],mood:'happy'}),
 look:T=>({hl:[-.05,-.45,.05],hr:[.05,-.45,.05],mood:'wide',look:Math.sin(T*1.5),bob:.005*Math.sin(T*2)}),
 worry:T=>({hl:[.24,.12,.28],hr:[-.24,.12,.28],mood:'worried',bob:.01*Math.sin(T*40)}),
 sad:T=>({hl:[-.02,-.47,.05],hr:[.02,-.47,.05],mood:'sad',tilt:.12,bob:-.02})};
// ---------- probe ----------
const PROBEF=new Map();function probeFace(m){if(PROBEF.has(m))return PROBEF.get(m);const cv=mkCanvas(512,512),q=cv.getContext('2d');q.clearRect(0,0,512,512);q.lineCap='round';q.fillStyle='#0a0a0f';q.strokeStyle='#0a0a0f';
 if(m=='scared'){for(const s of[-1,1]){q.fillStyle='#fff';q.beginPath();q.ellipse(256+s*90,220,48,58,0,0,TAU);q.fill();q.lineWidth=12;q.stroke();q.fillStyle='#0a0a0f';q.beginPath();q.arc(256+s*90,228,18,0,TAU);q.fill()}q.fillStyle='#7a1f2b';q.beginPath();q.ellipse(256,360,30,38,0,0,TAU);q.fill();q.lineWidth=12;q.stroke()}
 else{for(const s of[-1,1]){q.fillStyle='#0a0a0f';q.beginPath();q.ellipse(256+s*90,220,30,42,0,0,TAU);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(256+s*90-10,205,11,0,TAU);q.fill()}q.lineWidth=14;q.beginPath();if(m=='worried'){q.arc(256,400,40,1.25*PI,1.75*PI);q.stroke();q.beginPath();q.moveTo(256-140,150);q.lineTo(256-60,128);q.moveTo(256+140,150);q.lineTo(256+60,128)}else q.arc(256,300,55,.2*PI,.8*PI);q.stroke()}
 const t=tex(cv);PROBEF.set(m,t);return t}
const FOIL=(()=>{const cv=mkCanvas(256,256),q=cv.getContext('2d');q.fillStyle='#e8b23a';q.fillRect(0,0,256,256);q.strokeStyle='rgba(150,95,10,.55)';q.lineWidth=4;for(let i=0;i<14;i++){q.beginPath();let px=rnd(i)*256,py=rnd(i*3)*256;q.moveTo(px,py);for(let k=0;k<3;k++){px+=(rnd(i*7+k)-.5)*110;py+=(rnd(i*5+k)-.5)*110;q.lineTo(px,py)}q.stroke()}q.strokeStyle='rgba(255,240,180,.5)';q.lineWidth=3;for(let i=0;i<8;i++){q.beginPath();q.moveTo(rnd(i+40)*256,rnd(i+50)*256);q.lineTo(rnd(i+60)*256,rnd(i+70)*256);q.stroke()}return cv})();
const PANEL=(()=>{const cv=mkCanvas(512,256),q=cv.getContext('2d');q.fillStyle='#21409e';q.fillRect(0,0,512,256);q.strokeStyle='#8fb0ff';q.lineWidth=5;for(let i=0;i<=8;i++){q.beginPath();q.moveTo(i*64,0);q.lineTo(i*64,256);q.stroke()}for(let j=0;j<=4;j++){q.beginPath();q.moveTo(0,j*64);q.lineTo(512,j*64);q.stroke()}return cv})();
function probe3(o={}){const OL=.03,T=o.T||0;grp(()=>{
 grp(()=>{T3(-.45,0,0);bone([0,0,0],[-.55,0,0],.04,{c:'#9aa0ad',ol:.015})});grp(()=>{T3(-1.75,0,0);RX(o.panel??.25);D(rbox(1.5,.05,.78,.02),{c:'#21409e',t:tex(PANEL),ol:.02})});
 bone([.2,.38,0],[.42,.82,0],.035,{c:'#9aa0ad',ol:.015});grp(()=>{T3(.47,.92,0);RZ(-.5);SC(.46,.12,.46);D(SPH,{c:'#eef0f4',ol:.03})});
 grp(()=>{T3(0,-.78,0);SC(.24,.36,.24);D(cylG(1,.55,32),{c:'#6b707c',ol:.02})});
 if(o.flame){const k=o.flame*(.85+.25*Math.sin(T*60));grp(()=>{T3(0,-.8,0);RX(PI);SC(.2,1.3*k,.2);D(CONE,{c:'#ff7a1a',e:1})});grp(()=>{T3(0,-.8,0);RX(PI);SC(.11,.85*k,.11);D(CONE,{c:'#ffe27a',e:1})})}
 D(rbox(.92,.82,.82,.09),{c:'#e8b23a',t:tex(FOIL),ol:OL});
 grp(()=>{T3(0,0,.415);SC(.7,.7,1);D(QUAD,{t:probeFace(o.mood||'happy'),mode:3})})})}
// ---------- props ----------
function boardTex(l1,c1,l2,bg){const key='b'+l1+l2;if(TEXC.has(key))return TEXC.get(key);const cv=mkCanvas(1024,640),q=cv.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,1024,640);q.textAlign='center';q.font='190px A';q.lineWidth=14;q.strokeStyle='#0a0a0f';q.fillStyle=c1;q.fillText(l1,512,300);q.font='130px A';q.fillStyle='#f4f4ea';q.fillText(l2,512,500);const t=tex(cv);TEXC.set(key,t);return t}
function screenTex(cv,draw){const q=cv.getContext('2d');draw(q);return tex(cv,true)}
const GRIDF=(c1,c2,n=8)=>{const cv=mkCanvas(512,512),q=cv.getContext('2d');q.fillStyle=c1;q.fillRect(0,0,512,512);q.strokeStyle=c2;q.lineWidth=4;for(let i=0;i<=n;i++){q.beginPath();q.moveTo(i*512/n,0);q.lineTo(i*512/n,512);q.moveTo(0,i*512/n);q.lineTo(512,i*512/n);q.stroke()}return cv};
function ground(size,col,t){grp(()=>{RX(-PI/2);SC(size,size,1);D(QUAD,{c:col,t,two:1})})}
function wall(z,w,h,col,t,y0=0){grp(()=>{T3(0,y0+h/2,z);SC(w,h,1);D(QUAD,{c:col,t})})}
function globe(img,r,rot,atm,tilt=.4){grp(()=>{SC(r);RZ(tilt);RY(rot);D(SPH,{c:'#ffffff',t:tex(im[img]),toon:0,ol:.012})});if(atm)grp(()=>{SC(r*1.07);D(SPH,{c:atm,mode:2,a:1})})}

function proj(p){const m=VPM,X=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],Y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],W=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(X/W*.5+.5)*c.width,(1-(Y/W*.5+.5))*c.height]}
