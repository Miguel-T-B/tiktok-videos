// Sets for the strawberry freeze story (v102): night farm, ice, sprinklers, talking flower and berry, thermometer, sinkhole cutaway. Needs gl3d, props3d, hubble_sets, pisa_sets.
// ellipsoid into a baked mesh: centre, radii, yaw, tilt
function rawEll(o,c0,r,ry=0,rx=0,nu=8,nv=5){const{P,N,U,I}=o,b=P.length/3,m=M4.mul(M4.ry(ry),M4.rx(rx)),ap=(v)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2],m[1]*v[0]+m[5]*v[1]+m[9]*v[2],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const la=PI/2-j/nv*PI,lo=i/nu*TAU,s=[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)],q=ap([s[0]*r[0],s[1]*r[1],s[2]*r[2]]);P.push(q[0]+c0[0],q[1]+c0[1],q[2]+c0[2]);N.push(...v3.norm(ap([s[0]/r[0],s[1]/r[1],s[2]/r[2]])));U.push(i/nu,j/nv)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,d=a+nu+1;I.push(a,d,a+1,a+1,d,d+1)}}
const PLN=[];for(let i=0;i<8;i++)PLN.push([(i%2-.5)*.5,(i+.5)*.375-1.5,i]);
const chunk=hi=>{const f=(g)=>baked(o=>PLN.forEach(([X,Z,i])=>g(o,X,Z,i))),nu=hi?10:6,nv=hi?6:4;return{
 leaf:f((o,X,Z,i)=>{for(let k=0;k<9;k++){const a=k*2.4+i,r=.07+.11*(k/9);rawEll(o,[X+Math.sin(a)*r,.44+.13*(1-k/9)+.03*rnd(k+i),Z+Math.cos(a)*r],[.075,.022,.12],a,.45,nu,nv)}}),
 pet:f((o,X,Z,i)=>{for(let q=0;q<2;q++){const cx=X+(q-.5)*.24,cz=Z+.1*(rnd(i*3+q)-.3),y=.63+.05*rnd(i+q*5);for(let k=0;k<5;k++)rawEll(o,[cx+Math.sin(k*1.257)*.042,y,cz+Math.cos(k*1.257)*.042],[.03,.012,.036],k*1.257,-.2,6,3)}}),
 eye:f((o,X,Z,i)=>{for(let q=0;q<2;q++)rawEll(o,[X+(q-.5)*.24,.645+.05*rnd(i+q*5),Z+.1*(rnd(i*3+q)-.3)],[.03,.024,.03],0,0,6,4)}),
 ber:f((o,X,Z,i)=>{for(let q=0;q<3;q++)rawEll(o,[X+(X>0?.2:-.2)+.05*q-.05,.36+.05*rnd(i+q),Z+(q-1)*.11],[.05,.066,.05],0,0,nu,nv)}),
 ice:f((o,X,Z,i)=>{for(let k=0;k<6;k++){const a=k*2.4+i,r=.13;rawEll(o,[X+Math.sin(a)*r,.52+.05*rnd(k+i),Z+Math.cos(a)*r],[.12,.09,.12],a,0,nu,nv)}for(let q=0;q<2;q++)rawEll(o,[X+(q-.5)*.24,.65,Z],[.075,.06,.075],0,0,nu,nv);for(let q=0;q<5;q++){const L=.07+.12*rnd(i*5+q);rawEll(o,[X+(X>0?.27:-.27),.33-L*.5,Z+(q-2)*.075],[.017,L,.017],0,0,5,4)}})}};
const CH1=chunk(1),CH0=chunk(0);
// one bed along z at x. ice 0..1, dead 0..1
function bed(X,z0,z1,ice=0,dead=0){grp(()=>{T3(X,.13,(z0+z1)/2);D(rbox(1.12,.3,z0-z1+.1,.1),{c:'#3c4152',ol:.02})});
 for(let z=z0-1.5;z>z1;z-=3)grp(()=>{T3(X,0,z);if((Math.round(z*7+X*3)&1))RY(PI);const m=z>-5?CH1:CH0,o=z>-5?.009:.012,H=q=>typeof q=='string'?hex3(q):q,mx=(a,b,k)=>v3.lerp(H(a),H(b),k);
  D(m.leaf,{c:mx(mx('#43a84a','#6b5a34',dead),'#9fdfe0',ice*.6),ol:o});D(m.pet,{c:mx('#ffffff','#8c7350',dead)});D(m.eye,{c:mx('#ffd23f','#1a1310',dead)});D(m.ber,{c:mx(mx('#f0263c','#6d3a30',dead*.7),'#ff8fa0',ice*.25),ol:o*.7});
  if(ice>.05)D(m.ice,{c:'#d3f3ff',a:.42*ice,e:.35}),D(m.ice,{c:'#bfeaff',mode:2,a:ice})})}
// sprinkler on a riser; jets are baked droplet arcs, 4 random variants
const JETS=[0,1,2,3].map(v=>baked(o=>{for(let i=0;i<110;i++){const k=(i+rnd(i+v*31))/110,t=k*1.02,X=4.6*k,y=3.9*t*.62-3.35*t*t+.0,s=.05+.42*k;rawEll(o,[X+(rnd(i*3+v)-.5)*s,Math.max(-1,y)+(rnd(i*5+v)-.5)*s*.8,(rnd(i*7+v)-.5)*s],[.012+.01*rnd(i+v),.022+.022*k,.012],0,0,5,3)}}));
function sprink(p,T,on=1,ph=0){grp(()=>{T3(...p);cyl([0,0,0],.028,1.25,'#cfd6de',{ol:.012});cyl([0,1.2,0],.055,.13,'#ff9d2e',{ol:.012});if(on>.02){T3(0,1.3,0);for(const s of[0,PI])grp(()=>{RY(T*2.3+ph+s);SC(on,lp(.35,1,on),on);D(JETS[Math.floor(T*15+ph*3)&3],{c:'#e8f8ff',e:.75,a:.85})})}})}
const drizzle=(T,n=60,a=.4)=>{x.setTransform(1,0,0,1,0,0);x.lineCap='round';for(let i=0;i<n;i++){const v=(T*(1.6+rnd(i*3))+rnd(i))%1,X=rnd(i*7+Math.floor(T*(1.6+rnd(i*3))+rnd(i))*1.7)*CW,Y=v*CH*1.1-80;x.strokeStyle=`rgba(225,245,255,${a*(.4+.6*rnd(i*5))})`;x.lineWidth=2+3*rnd(i*9);x.beginPath();x.moveTo(X,Y);x.lineTo(X-8,Y+45+40*rnd(i));x.stroke()}};
const SKY={night:['#0c1748','#4b63b8'],dead:['#0a1236','#39487f'],dawn:['#5a6fc9','#ffc08a'],day:['#ff8f6b','#ffe9b0']};
const LIT={night:{amb:[.46,.52,.74],L:[-.5,.75,.55],Lc:[.86,.94,1.14],gnd:[.20,.24,.40],rim:[.6,.75,1],fogC:[.26,.35,.66],fog0:12,fog1:52},
 dawn:{amb:[.62,.55,.62],L:[.65,.5,.35],Lc:[1.2,1.0,.82],gnd:[.42,.32,.32],rim:[1,.85,.6],fogC:[1,.76,.56],fog0:14,fog1:60}};
function house(p,ry,lit=1,s=1){grp(()=>{T3(...p);RY(ry);SC(s);box([0,1.2,0],[3.4,2.4,2.6],'#dfe8ef');grp(()=>{T3(0,2.4,0);RY(PI/2);SC(3.0,1.3,4);RY(PI/2);D(PRISM,{c:'#4a6a8f',ol:.03})});for(const X of[-.95,.95])box([X,1.35,1.31],[.6,.7,.05],lit?'#ffd879':'#7f93ad',{e:lit?1:0});box([0,.8,1.31],[.6,1.5,.05],'#b5503c')})}
function barn(p,ry){grp(()=>{T3(...p);RY(ry);box([0,1.7,0],[4.4,3.4,3.6],'#c2362f');grp(()=>{T3(0,3.4,0);SC(4.8,1.8,4);RY(0);D(PRISM,{c:'#5a3a3a',ol:.03})});box([0,1.2,1.82],[1.8,2.2,.05],'#f4e9da');box([0,1.2,1.85],[1.5,1.95,.05],'#9c2a25')})}
// farm(T,{cam,sky,light,stars,ice(i),dead(i),spr:[[x,z]..],on,extra,beds}) beds at x = +-1.3, 3.1, 4.9, 6.7
const BX=[-6.7,-4.9,-3.1,-1.3,1.3,3.1,4.9,6.7];
function farm(T,o={}){bg2(...(o.sky||SKY.night));if(o.stars!==0){stars(130,7,0,0,CW,950,.95);x.fillStyle='#fff6d6';x.beginPath();x.arc(900,215,62,0,TAU);x.fill();x.fillStyle='rgba(255,246,214,.14)';x.beginPath();x.arc(900,215,112,0,TAU);x.fill()}
 if(o.sun){const g=x.createRadialGradient(330,520,0,330,520,620);g.addColorStop(0,'rgba(255,250,210,1)');g.addColorStop(.17,'rgba(255,240,170,.95)');g.addColorStop(.2,'rgba(255,210,120,.5)');g.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=g;x.fillRect(0,0,CW,CH)}
 begin3({...LIT.night,...(o.light||{})});o.cam();
 grp(()=>{T3(0,0,(o.cut??60)-60);RX(-PI/2);SC(120,120,1);D(QUAD,{c:o.soil||'#6d5140',two:1})});
 if(!o.bare){for(let i=0;i<8;i++)bed(BX[i],o.z0??3,-21,o.ice?o.ice(i):0,o.dead?o.dead(i):0);
 for(let i=0;i<22;i++)grp(()=>{T3(-26+i*2.5,1.1,-27-rnd(i)*3);SC(1.9,1.6+1.5*rnd(i*3),1.5);D(SPH,{c:i%2?'#2f5f57':'#28524f',ol:.05})});
 house([-5.2,0,-24.5],.25,o.stars!==0);barn([5.4,0,-25],-.25);cyl([0,0,-25],.7,3.4,'#c9d2dc');BALL([0,3.4,-25],.7,{c:'#aab4c2',ol:.03})}
 for(const[i,s]of(o.spr||[]).entries())sprink([s[0],0,s[1]],T,o.on??1,i*1.3);
 if(o.extra)o.extra()}
const SPR=[[2.2,-1.5],[-2.2,-4],[2.2,-7],[-4,-9.5],[4,-12],[-2.2,-13]];
// ---------- hero flower and berry ----------
const XFACE=()=>texOnce('xface',512,512,q=>{q.strokeStyle='#d9c7a6';q.lineCap='round';q.lineWidth=24;for(const s of[-1,1]){const X=256+s*92;q.beginPath();q.moveTo(X-36,184);q.lineTo(X+36,256);q.moveTo(X+36,184);q.lineTo(X-36,256);q.stroke()}q.lineWidth=16;q.beginPath();q.arc(256,400,44,1.25*PI,1.75*PI);q.stroke()});
const iceO=a=>({c:'#cdf1ff',a:.30*a,e:.4,toon:0}),rimO=a=>({c:'#c9efff',mode:2,a});
const shell=(f,a)=>{if(a>.03){f(iceO(a));f(rimO(a))}};
// stands on y=0, head centre at y 1.25, about 1 wide, faces +z
function flower3(p,s,o={}){const T=o.T||0,I=o.ice||0,d=o.dead||0,w=.05*Math.sin(T*2.1+(o.ph||0))*(1-I*.7),mx=(a,b)=>v3.lerp(hex3(a),hex3(b),d);grp(()=>{T3(...p);SC(s);if(o.ry)RY(o.ry);if(o.shiver)T3(Math.sin(T*55)*.018*o.shiver,0,0);
 for(let k=0;k<7;k++){const a=k*TAU/7+.3;grp(()=>{RY(a);T3(0,.2,.42);RX(.25-(k%2)*.3+d*.3);SC(.24,.05,.38);D(SPH,{c:mx(k%2?'#3fa348':'#56bb52','#6b5a34'),ol:.02/s*s});});if(I>.05)grp(()=>{RY(a);T3(0,.2,.42);RX(.25-(k%2)*.3);SC(.28*I,.1*I,.43*I);shell(q=>D(SPH,q),I)})}
 const hy=1.25-.42*d,hz=.1+.3*d;bone([0,.1,0],[.04+w*.5,.75,-.04],.05,{c:mx('#56bb52','#6b5a34'),ol:.02});bone([.04+w*.5,.75,-.04],[w,hy-.05,hz-.08],.045,{c:mx('#56bb52','#6b5a34'),ol:.02});
 if(I>.05){bone([0,.1,0],[.04,.75,-.04],.05+.05*I,iceO(I));bone([.04,.75,-.04],[w,hy,hz-.08],.045+.05*I,rimO(I))}
 T3(w,hy,hz);RX(-.05+d*.65);RZ(w*1.2);
 for(let k=0;k<5;k++){const a=k*TAU/5+TAU/10;grp(()=>{RZ(a+.62);T3(0,.4,-.09);SC(.09,.22,.04);D(SPH,{c:mx('#3f9c46','#5b4b2c'),ol:.015})})}
 for(let k=0;k<5;k++){const a=k*TAU/5;grp(()=>{RZ(a);T3(0,.42,-.02);RX(-.15+d*.7);SC(.27*(1-.3*d),.31*(1-.15*d),.075);D(SPH,{c:mx('#ffffff','#94794f'),ol:.022})})}
 grp(()=>{SC(.32,.32,.2);D(SPH,{c:mx('#ffce33','#1d1512'),ol:.022})});
 const dm=d>.75;grp(()=>{T3(0,.0,.215);SC(.54);D(QUAD,{t:dm?XFACE():hubFace(o.mood||'happy',((T*.31+(o.ph||0))%1)<.05),mode:3})});
 if(I>.03){for(let k=0;k<5;k++)grp(()=>{RZ(k*TAU/5);T3(0,.5,-.04);SC(.32*lp(.7,1,I),.34*lp(.7,1,I),.17*I);shell(q=>D(SPH,q),I)});
  for(let k=0;k<5;k++)grp(()=>{RZ(k*TAU/5);T3(0,.5,0);RZ(-k*TAU/5);BALL([-.14,.16,.12],.035*I,{c:'#ffffff',e:1})});
  for(let k=0;k<6;k++){const X=-.55+k*.22,L=(.16+.26*rnd(k*3+1))*I;grp(()=>{T3(X,-.36-.16*Math.cos(X*2.4),.04);RX(PI);SC(.055*I,L,.055*I);D(CONE,{c:'#e6f8ff',a:.75,e:.5,toon:0})})}
}})}
const BERRY=(()=>{const P=[],N=[],U=[],I=[],nu=40,nv=28,R=v=>.5*Math.pow(Math.sin(PI*Math.pow(v,.62)),.72)*(1-.12*v);for(let j=0;j<=nv;j++){const v=j/nv,r=R(v),y=.5-1.15*v,dr=(R(Math.min(1,v+.01))-R(Math.max(0,v-.01)))/.023;for(let i=0;i<=nu;i++){const a=-PI+i/nu*TAU,n=v3.norm([Math.sin(a),dr,Math.cos(a)]);P.push(r*Math.sin(a),y,r*Math.cos(a));N.push(...(j==0?[0,1,0]:j==nv?[0,-1,0]:n));U.push(i/nu,v)}}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,b,a+1,a+1,b,b+1)}return mesh(P,N,U,I)})();
const BERT=()=>texOnce('bert',1024,512,q=>{const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'#ff5a50');g.addColorStop(.25,'#f3213a');g.addColorStop(1,'#d3142f');q.fillStyle=g;q.fillRect(0,0,1024,512);for(let j=0;j<8;j++)for(let i=0;i<14;i++){const X=(i+(j%2)*.5)*1024/14,Y=50+j*56;if(Math.abs(X-512)<150&&Y>110&&Y<330)continue;q.fillStyle='#a50f25';q.beginPath();q.ellipse(X,Y,10,14,0,0,TAU);q.fill();q.fillStyle='#ffd873';q.beginPath();q.ellipse(X,Y+2,6,9,0,0,TAU);q.fill()}});
// centre at p, about 1.1 tall
function berry3(p,s,o={}){const T=o.T||0,I=o.ice||0;grp(()=>{T3(...p);SC(s);if(o.ry)RY(o.ry);RZ(.05*Math.sin(T*2+1));if(o.shiver)T3(Math.sin(T*55)*.018*o.shiver,0,0);bone([0,.45,0],[.1,.8,-.1],.045,{c:'#56bb52',ol:.02});BALL([.1,.8,-.1],.06,{c:'#56bb52',ol:.02});D(BERRY,{t:BERT(),ol:.025});
 for(let k=0;k<7;k++)grp(()=>{T3(0,.5,0);RY(k*TAU/7);RX(.32);T3(0,0,.24);SC(.11,.035,.26);D(SPH,{c:k%2?'#3fa348':'#56bb52',ol:.018})});
 grp(()=>{T3(0,.06,.49);RX(-.02);SC(.66);D(QUAD,{t:hubFace(o.mood||'happy',((T*.33+.4)%1)<.05),mode:3})});
 if(I>.03){grp(()=>{SC(1+.16*I);shell(q=>D(BERRY,q),I)});grp(()=>{T3(0,.52,0);SC(.5*I,.18*I,.5*I);shell(q=>D(SPH,q),I)});for(let k=0;k<5;k++){const X=(k-2)*.15;grp(()=>{T3(X,-.36-.22*(1-Math.abs(X)*2.6),.12);RX(PI);SC(.06*I,(.22+.25*rnd(k+4))*I,.06*I);D(CONE,{c:'#e6f8ff',a:.75,e:.5,toon:0})})}for(const[X,Y,r]of[[-.3,.36,.055],[-.4,.18,.03],[.36,.3,.035]])BALL([X,Y,.42],r*I,{c:'#ffffff',e:1})}})}
// ---------- thermometer: 20 to 40 F, height 2, column to value F ----------
const THT=()=>texOnce('therm',256,1024,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,256,1024);const Y=f=>880-(f-20)/20*760;q.fillStyle='#ffd3cf';q.fillRect(0,Y(30),256,1024-Y(30));q.fillStyle='#d5f1ff';q.fillRect(0,Y(40)-90,256,Y(30)-Y(40)+90);q.strokeStyle='#20232e';q.fillStyle='#20232e';q.font='74px A';q.textAlign='right';for(let f=20;f<=40;f+=2){q.lineWidth=f%10?5:10;q.beginPath();q.moveTo(170,Y(f));q.lineTo(f%10?205:230,Y(f));q.stroke();if(f%10==0)q.fillText(f,118,Y(f)+27)}});
function therm(p,s,F,ry=0){grp(()=>{T3(...p);SC(s);RY(ry);box([0,1,0],[.62,2.2,.1],'#b5503c',{r:.05});grp(()=>{T3(0,1,.056);SC(.5,2,1);D(QUAD,{t:THT(),toon:0,e:.75})});const y=f=>.281+(f-20)/20*1.484;box([.04,(y(F)+.14)/2,.07],[.07,y(F)-.14,.04],'#ff2f3f',{ol:.01,e:.6});BALL([.04,.15,.07],.085,{c:'#ff2f3f',ol:.012,e:.6})})}
// ---------- people ----------
const FM={rosa:{skin:'#c98d62',shirt:'#ffc81f',pants:'#e0a80f',shoe:'#d8343f',hood:'#ffc81f',glasses:1,gloves:'#d8343f',seed:2,top(){for(let i=0;i<5;i++)BALL([(i-2)*.095,.23-.02*Math.abs(i-2),.245],.075,{c:'#eceef4',ol:.012})}},
 ned:{skin:'#f3c3a3',shirt:'#7fb5e6',pants:'#7fb5e6',shoe:'#e86fa0',hair:'#7a4a2a',seed:6,top(){for(const s of[-1,1])grp(()=>{T3(s*.08,-.1,.335);RZ(s*-.35);SC(.1,.04,.045);D(SPH,{c:'#7a4a2a',ol:.01})});cyl([0,.2,-.03],.335,.12,'#ffffff');grp(()=>{T3(0,.3,-.03);RZ(-.35);SC(.31,.62,.31);D(CONE,{c:'#8a5bd1',ol:.02})});BALL([.24,.9,-.03],.1,{c:'#ffffff',ol:.02})}}};
const valve=(p,rot,s=1)=>grp(()=>{T3(...p);SC(s);cyl([0,0,0],.07,.85,'#6f7a88');box([-.6,.35,0],[1.3,.13,.13],'#6f7a88');box([0,.85,0],[.26,.22,.22],'#8d99a8');grp(()=>{T3(0,.98,.2);RZ(rot);D(WHL,{c:'#e8343f',ol:.02});for(let i=0;i<3;i++)grp(()=>{RZ(i*PI/3);box([0,0,0],[.5,.05,.04],'#e8343f',{ol:.01})})});bone([0,.95,0],[0,.98,.2],.04,{c:'#444c58'})});
const WHL=torusG(.27,.04,32,10);
const steamMug=()=>{cyl([0,-.02,.05],.07,.15,'#ffffff',{ol:.012})};
// ---------- sinkhole cutaway: k = water level drop 0..1, f = collapse 0..1. Quad 8 wide, 9 tall ----------
function cutTex(k,f){return screenTexC('cut',1024,1152,(q,W,H)=>{const lay=[['#6d5140',0],['#d9b26c',.07],['#c08a55',.22],['#e9dcc0',.36]];for(const[co,y]of lay){q.fillStyle=co;q.beginPath();q.moveTo(0,H);for(let X=0;X<=W;X+=16)q.lineTo(X,H*y+(y?10*Math.sin(X*.012+y*20):0));q.lineTo(W,H);q.fill()}
 for(let i=0;i<420;i++){q.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(70,40,20,.13)';q.beginPath();q.ellipse(rnd(i)*W,rnd(i*3)*H,3+rnd(i*5)*12,2+rnd(i*7)*6,0,0,TAU);q.fill()}
 const cave=()=>{q.beginPath();q.moveTo(250,H*.62);q.bezierCurveTo(250,H*.40,420,H*.43,512,H*.42);q.bezierCurveTo(640,H*.41,790,H*.44,790,H*.64);q.bezierCurveTo(800,H*.86,650,H*.84,520,H*.86);q.bezierCurveTo(380,H*.87,240,H*.82,250,H*.62);q.closePath()};
 q.save();cave();q.fillStyle='#3a2a2c';q.fill();q.clip();const wy=H*lp(.40,.78,k);const g=q.createLinearGradient(0,wy,0,H*.87);g.addColorStop(0,'#4cc3ff');g.addColorStop(1,'#1763c4');q.fillStyle=g;q.beginPath();q.moveTo(0,H);for(let X=0;X<=W;X+=16)q.lineTo(X,wy+5*Math.sin(X*.03+k*40));q.lineTo(W,H);q.fill();
 if(f>0){q.fillStyle='#a97545';q.beginPath();q.ellipse(515,H*.86,230*f,150*f,0,0,TAU);q.fill();q.fillStyle='#6d5140';q.beginPath();q.ellipse(500,H*.80,130*f,60*f,0,0,TAU);q.fill()}q.restore();q.lineWidth=12;q.strokeStyle='#8a7657';cave();q.stroke();
 if(f>0){const w=lp(40,170,f);q.fillStyle='#3a2a2c';q.beginPath();q.moveTo(515-w*1.25,-4);q.bezierCurveTo(515-w,H*.12,515-w,H*.3,515-w*.95,H*.47);q.lineTo(515+w*.95,H*.47);q.bezierCurveTo(515+w,H*.3,515+w,H*.12,515+w*1.25,-4);q.fill()}})}
const hole=(p,r)=>{if(r<=.01)return;grp(()=>{T3(p[0],.012,p[2]);SC(r*1.18,.05,r*1.18);D(SPH,{c:'#c9965c',ol:.02})});grp(()=>{T3(p[0],.05,p[2]);SC(r,.03,r);D(SPH,{c:'#7a4d2d'})});grp(()=>{T3(p[0],.07,p[2]-r*.1);SC(r*.78,.03,r*.74);D(SPH,{c:'#24150f',toon:0})})};
