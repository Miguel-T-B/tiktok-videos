// Sets for the buried bell Short (v106): bell with a face, clay and iron moulds (lathe), foundry room with a real pit, painted cross-section, water/bronze scale, 1737 fire night, bell frame on a hill. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, PRISM), crane_sets (arrow3, wh, clouds2), boat_sets (TOR3).
// ---------- lathe: profile [[r,y],...] bottom to top, arc a0..a1 (0 = +Z) ----------
const lathe=(pr,a0=0,a1=TAU,n=56)=>baked(o=>{const m=pr.length;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,s=Math.sin(a),k=Math.cos(a);for(let j=0;j<m;j++){const p=pr[Math.max(0,j-1)],q=pr[Math.min(m-1,j+1)],nr=q[1]-p[1],ny=p[0]-q[0],l=Math.hypot(nr,ny)||1;o.P.push(pr[j][0]*s,pr[j][1],pr[j][0]*k);o.N.push(nr/l*s,ny/l,nr/l*k);o.U.push(i/n,1-j/(m-1))}}
 for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;o.I.push(a,b,a+1,a+1,b,b+1)}});
const OUTP=[[.50,0],[.495,.04],[.44,.13],[.375,.26],[.335,.42],[.31,.60],[.285,.72],[.235,.81],[.14,.87],[0,.89]],
 INP=[[.455,0],[.40,.09],[.345,.20],[.30,.35],[.275,.52],[.25,.66],[.20,.75],[.10,.80],[0,.81]],
 COPE=[[.72,0],[.73,.10],[.71,.28],[.65,.50],[.57,.72],[.44,.90],[.26,1.0],[.11,1.04],[.09,1.12],[.13,1.20]];
const BE={out:lathe(OUTP),inn:lathe(INP),up:lathe(OUTP.slice(3)),upi:lathe(INP.slice(3)),lo:lathe(OUTP.slice(0,4),.95,TAU+.15,48),loi:lathe(INP.slice(0,4),.95,TAU+.15,48),ch:lathe(OUTP.slice(0,4),.15,.95,14),chi:lathe(INP.slice(0,4),.15,.95,14)};
const BRONZE='#d99a3d',HOT='#ff8a1f';
const heatC=h=>v3.lerp(hex3(BRONZE),hex3(HOT),h);
// p = centre of the lip. o:{s,ry,rz (swing about the crown),mood,h heat 0..1,chunk 0..1 (undefined = whole),clap,face:0}
function bell(p,o={}){const h=o.h||0,m={c:o.c?hex3(o.c):heatC(h),e:h*.75,ol:.022};grp(()=>{T3(...p);if(o.ry)RY(o.ry);SC(o.s||1);if(o.rz){T3(0,1,0);RZ(o.rz);T3(0,-1,0)}
 const dark={c:v3.mul(m.c,.45),two:1,e:h*.5};
 if(o.chunk==null){D(BE.out,m);D(BE.inn,dark)}else{D(BE.up,{...m,two:0});D(BE.upi,dark);D(BE.lo,m);D(BE.loi,dark);const k=o.chunk;if(k>=0)grp(()=>{T3(-.02*k,-.12*k*(o.drop??1),.42*k);RZ(-.12*k);RX(-.15*k);D(BE.ch,{...m,two:1});D(BE.chi,dark)})}
 for(const[r,y]of[[.505,.03],[.355,.35],[.325,.52],[.288,.72]])if(o.chunk==null||y>.3)grp(()=>{T3(0,y,0);RX(PI/2);SC(r);D(TOR3,{c:v3.mul(m.c,1.12),e:h*.7,ol:.008})});
 for(const s of[-1,1])grp(()=>{T3(0,.87,0);RY(s*.7);SC(.095,.13,.095);D(HALFTOR,{c:m.c,ol:.01,e:h*.6})});
 if(o.clap!=null)grp(()=>{T3(0,.75,0);RZ(o.clap);bone([0,0,0],[0,-.72,0],.02,{c:'#4b3b3a'});BALL([0,-.74,0],.075,{c:'#5b4745',ol:.014})});
 if(o.face!==0)grp(()=>{T3(0,.44,.375);RX(-.13);SC(.44,.44,1);D(QUAD,{t:hubFace(o.mood||'happy',o.blink||0),mode:3})})})}
// bulging clay mould; b 0..1 swells the bottom, cr 0..1 glowing cracks, iron:1 = bolted case
const CPC={};function copeM(b){const q=Math.round(b*16);return CPC[q]=CPC[q]||lathe(COPE.map(([r,y])=>[r+q/16*.20*Math.exp(-(((y-.16)/.22)**2)),y]))}
const CRK=[[-.42,.0,.05,.34],[.30,.02,.38,.40],[.0,.03,-.10,.26],[.62,.05,.70,.30],[-.80,.04,-.72,.36]];
function mould(p,o={}){const b=o.b||0,ir=o.iron;grp(()=>{T3(...p);if(o.ry)RY(o.ry);SC(o.s||1);D(copeM(b),{c:ir?'#5a6b86':'#c98260',ol:.022});const R=(y,x1=0)=>{let r=0;for(let i=0;i<COPE.length-1;i++)if(y>=COPE[i][1]&&y<=COPE[i+1][1])r=lp(COPE[i][0],COPE[i+1][0],(y-COPE[i][1])/(COPE[i+1][1]-COPE[i][1]));return r+b*.20*Math.exp(-(((y-.16)/.22)**2))+x1};
 for(const y of ir?[.03,.20,.80]:[.12,.42,.70])grp(()=>{T3(0,y,0);RX(PI/2);SC(R(y,.006));D(ir?TOR2S:TOR3,{c:ir?'#39465d':'#f0c78e',ol:.01})});
 if(ir)for(let i=0;i<14;i++){const a=i/14*TAU;for(const y of[.03,.80])BALL([Math.sin(a)*R(y,.055),y+.02,Math.cos(a)*R(y,.055)],.034,{c:'#ffd25e',ol:.008})}
 grp(()=>{T3(0,1.205,0);RX(-PI/2);SC(.12);D(DISC,{c:o.hot?HOT:'#3a2226',e:o.hot?1:0})});
 if(o.cr)for(const[a0,y0,a1,y1]of CRK){let prev=null;for(let i=0;i<=6;i++){const k=i/6*o.cr,a=lp(a0,a1,k)+(i%2?.05:-.05),y=lp(y0,y1,k),r=R(y,.008),q=[Math.sin(a)*r,y,Math.cos(a)*r];if(prev)bone(prev,q,.018*(1.3-k*.6),{c:'#ffd84a',e:1});prev=q}}
 if(o.face!==0)grp(()=>{T3(0,.50,.70);RX(-.26);SC(.62,.62,1);D(QUAD,{t:hubFace(o.mood||'happy',0),mode:3})})})}
const TOR2S=torusG(1,.055,48,8);
const DISC=baked(o=>{const n=48;o.P.push(0,0,0);o.N.push(0,0,1);o.U.push(.5,.5);for(let i=0;i<=n;i++){const a=i/n*TAU;o.P.push(Math.cos(a),Math.sin(a),0);o.N.push(0,0,1);o.U.push(.5+.5*Math.cos(a),.5+.5*Math.sin(a))}for(let i=1;i<=n;i++)o.I.push(0,i,i+1)});
// ---------- foundry ----------
const PR0=1.35,PDEP=2.7;
const RINGF=baked(o=>{const n=64,Rs=[PR0,2.4,5,14];for(let i=0;i<=n;i++){const a=i/n*TAU;for(const r of Rs){o.P.push(Math.sin(a)*r,0,Math.cos(a)*r);o.N.push(0,1,0);o.U.push((Math.sin(a)*r/14+1)/2,(Math.cos(a)*r/14+1)/2)}}for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+4;o.I.push(a,a+1,b,a+1,b+1,b)}});
const brickT=(k,a,b,c1)=>texOnce('brk'+k,1024,512,(q,W,H)=>{q.fillStyle=c1;q.fillRect(0,0,W,H);for(let j=0;j<16;j++)for(let i=-1;i<17;i++){const v=rnd(i*7+j*13);q.fillStyle=v>.78?b:a;q.globalAlpha=.75+.25*rnd(i*3+j*5);q.beginPath();q.roundRect(i*64+(j%2)*32+3,j*32+3,58,26,5);q.fill()}q.globalAlpha=1});
const tileT=()=>texOnce('nicotile',1024,512,(q,W,H)=>{q.fillStyle='#d9fff0';q.fillRect(0,0,W,H);for(let j=0;j<8;j++)for(let i=0;i<16;i++){q.fillStyle=(i+j)%2?'#aef0d6':'#c9f9e6';q.beginPath();q.roundRect(i*64+2,j*64+2,60,60,6);q.fill()}});
const dirtFT=()=>texOnce('dirtfloor',1024,1024,q=>{q.fillStyle='#8f5a6b';q.fillRect(0,0,1024,1024);for(let i=0;i<900;i++){q.fillStyle=['#a56a76','#7d4c60','#b87a7c'][i%3];q.globalAlpha=.6;q.beginPath();q.ellipse(rnd(i)*1024,rnd(i*3)*1024,4+rnd(i*5)*12,3+rnd(i*7)*6,0,0,TAU);q.fill()}q.globalAlpha=1});
const checkT=()=>texOnce('nicofloor',1024,1024,q=>{for(let j=0;j<28;j++)for(let i=0;i<28;i++){q.fillStyle=(i+j)%2?'#ffffff':'#ff8fb4';q.fillRect(i*36.6,j*36.6,37,37)}});
const pitT=()=>texOnce('pitwall',1024,512,q=>{['#9a5b52','#84484c','#6e3a48','#572d42'].forEach((k,i)=>{q.fillStyle=k;q.fillRect(0,i*128,1024,130)});for(let i=0;i<220;i++){q.fillStyle=i%2?'#c98a6a':'#4a2438';q.globalAlpha=.6;q.beginPath();q.ellipse(rnd(i)*1024,rnd(i*3)*512,5+rnd(i*5)*12,4+rnd(i*7)*7,0,0,TAU);q.fill()}q.globalAlpha=1});
const signB=(a,b,bg,c1)=>texOnce('sgn'+a+b,1024,512,(q,W,H)=>{q.fillStyle=bg;q.fillRect(0,0,W,H);q.strokeStyle=c1;q.lineWidth=20;q.strokeRect(24,24,W-48,H-48);q.textAlign='center';q.fillStyle=c1;q.font='190px A';q.fillText(a,W/2,b?245:320,W-120);if(b){q.font='120px A';q.fillText(b,W/2,415,W-120)}});
const bboard=(p,w,h,t,ry=0)=>grp(()=>{T3(...p);RY(ry);box([0,0,0],[w+.14,h+.14,.10],'#4a2a3a');grp(()=>{T3(0,0,.056);SC(w,h,1);D(QUAD,{t,mode:3})})});
const flame=(p,s,T,i=0)=>{for(const[c1,k,z]of[['#ff5a1f',1,0],['#ffb52e',.66,.17],['#fff0a0',.36,.28]])grp(()=>{T3(p[0]+.05*s*Math.sin(T*9+i),p[1],p[2]+z*s);SC(.34*s*k,s*k*(1+.18*Math.sin(T*13+i*2)),.34*s*k);D(CONE,{c:c1,e:1,toon:0})})};
function furnace(p,T,c1='#a3485a'){grp(()=>{T3(...p);cyl([0,0,0],1.15,1.9,c1,{t:brickT('f','#b8505a','#d0705e','#6d2f48')});grp(()=>{T3(0,1.9,0);SC(1.15,.8,1.15);D(SPH,{c:c1,ol:.02})});cyl([0,2.5,0],.36,3.4,'#7c3a52');box([0,.95,1.08],[1.0,.95,.2],'#4a2438',{r:.1});box([0,.95,1.15],[.78,.72,.14],'#ffb02e',{e:1,r:.08,toon:0});flame([-.18,.62,1.24],.5,T);flame([.18,.62,1.24],.6,T,3)});glow([p[0],p[1]+.95,p[2]+1.6],4.2+.3*Math.sin(T*11),'#ff9a3a',.55)}
const chain=(a,b)=>{const L=v3.len(v3.sub(b,a)),n=Math.max(2,Math.round(L/.16));for(let i=0;i<n;i++)grp(()=>{T3(...v3.lerp(a,b,(i+.5)/n));RY(i%2*PI/2);SC(.055,.10,.055);D(TOR2,{c:'#5c6480',ol:.006})})};
// o:{k:'otto'|'nico'|'eng', pit (default 1 except nico), fill: earth level y or null, cam, extra, light}
function foundry(T,o={}){const k=o.k||'otto',N=k=='nico',E1=k=='eng',pit=o.pit??!N;bg2(N?'#8fe8cc':'#3b2350',N?'#d9fff0':'#6b3a5c');
 begin3(N?{amb:[.72,.74,.76],L:[-.35,.8,.6],Lc:[1.08,1.05,1.0],gnd:[.62,.50,.55],pts:o.pts||[]}:{amb:[.60,.52,.72],L:[.45,.8,.6],Lc:[1.12,1.0,.88],gnd:[.42,.28,.38],pts:[{p:[-2.6,1.4,-2.2],c:[.75,.36,.10],r:6},...(o.pts||[])]});o.cam();
 if(pit){D(RINGF,{c:'#8f5a6b',t:dirtFT(),two:1});grp(()=>{T3(0,-PDEP,0);SC(PR0,PDEP,PR0);D(PWALL,{t:pitT(),two:1})});grp(()=>{T3(0,-PDEP,0);RX(-PI/2);SC(PR0);D(DISC,{c:'#4a2438'})});for(let i=0;i<22;i++){const a=i/22*TAU;box([Math.sin(a)*(PR0+.1),.05,Math.cos(a)*(PR0+.1)],[.36,.13,.24],i%3?'#c46a62':'#e08a6c',{ry:a,r:.03,ol:.014})}
  if(o.fill!=null)grp(()=>{T3(0,o.fill,0);RX(-PI/2);SC(PR0-.01);D(DISC,{c:'#c07f5c',t:texOnce('ramd',512,512,q=>{q.fillStyle='#b87654';q.fillRect(0,0,512,512);for(let i=0;i<160;i++){q.fillStyle=i%2?'#cf9068':'#9d6048';q.beginPath();q.ellipse(rnd(i)*512,rnd(i*3)*512,8+rnd(i*5)*16,6+rnd(i*7)*10,0,0,TAU);q.fill()}})})})}
 else grp(()=>{RX(-PI/2);SC(28,28,1);D(QUAD,{t:N?checkT():dirtFT(),two:1})});
 const wt=N?tileT():E1?brickT('e','#c9604f','#e0806a','#7d3a40'):brickT('o','#6d4580','#855596','#472c5e');wall(-5.5,18,9,'#ffffff',wt);for(const s of[-1,1])grp(()=>{T3(s*5.2,4.5,-1);RY(-s*PI/2);SC(12,9,1);D(QUAD,{t:wt,two:1})});
 const W=N?'#ff6f9c':E1?'#2f7a5c':'#8a5136';for(const X of[-4.6,0,4.6].filter(v=>v||!N))box([X,4.4,-5.25],[.36,9,.36],W);for(const z of[-5.1,-1.6])box([0,6.6,z],[11,.42,.42],W);
 // window
 if(!o.nowin)grp(()=>{T3(2.35,3.7,-5.38);box([0,0,0],[2.0,2.7,.16],W,{r:.08});grp(()=>{T3(0,0,.1);SC(1.66,2.36,1);D(QUAD,{t:texOnce('win'+k,256,384,q=>{const g=q.createLinearGradient(0,0,0,384);g.addColorStop(0,N?'#6cc8ff':'#ffb36b');g.addColorStop(1,N?'#dff5ff':'#ffe9b0');q.fillStyle=g;q.fillRect(0,0,256,384);q.fillStyle=N||E1?'#7bc46a':'#a05a7c';q.beginPath();q.ellipse(80,400,170,110,0,0,TAU);q.fill();q.fillStyle=N||E1?'#5fae5a':'#7f4470';q.beginPath();q.ellipse(230,410,130,90,0,0,TAU);q.fill()}),toon:0,e:1})});box([0,0,.14],[.09,2.4,.05],W);box([0,0,.14],[1.7,.09,.05],W)});
 if(!o.nofurn)furnace([-2.9,0,-4.0],T,N?'#ff9fbe':'#a3485a');
 // shelf of little bells, barrels, tools
 box([2.5,1.75,-5.0],[2.5,.1,.6],W);for(let i=0;i<4;i++)bell([1.6+i*.6,1.80,-4.95],{s:.42+.10*(i%2),c:['#e0b04a','#b9c4d6','#d98a5a','#e0b04a'][i],mood:['happy','joy','smile','squint'][i]});
 if(!N){for(const[X,Z,h]of[[3.6,-3.6,1.1],[2.8,-4.3,1.1],[-4.4,-1.6,1.0]]){cyl([X,0,Z],.42,h,'#9b5f3c');for(const y of[.2,.8])cyl([X,y*h,Z],.44,.08,'#4d3a4c')}crate([3.9,0,-2.1],.8,.3,'#b0714a');for(let i=0;i<3;i++){const X=-1.1+i*.42;bone([X,.1,-5.0],[X+.12,2.2,-5.2],.035,{c:'#c08a55',ol:.012});box([X,.25,-4.98],[.30,.36,.05],'#8f9ab5',{r:.04})}
  const hp=(X,Z,s,i)=>grp(()=>{T3(X,0,Z);SC(s*1.2,s*.75,s);D(SPH,{c:i?'#c07f5c':'#a86a54',ol:.02})});if(pit&&!o.noheap){hp(-2.5,-1.3,.9,1);hp(-3.2,-.5,.6,0);hp(2.4,-1.7,.7,1)}}
 else{for(let i=0;i<3;i++)plant([-1.3+i*5,0,-4.6],1.1);cart([3.5,0,-3.2],.2,'#ff8fb4');crate([4.0,0,-1.6],.7,.2,'#ffd25e')}
 if(o.lamp!==0)for(const X of[-1.3,1.3]){bone([X,6.6,-1.6],[X,5.2,-1.6],.02,{c:'#332244'});cyl([X,4.9,-1.6],.34,.3,N?'#ff6f9c':'#ffcf5e',{m:CONE});BALL([X,4.88,-1.6],.12,{c:'#fff4c4',e:1})}
 if(o.extra)o.extra()}
const PWALL=cylG(1,1,48,false);
// dirt thrown out of the pit
const dirtFly=(p,T,dx=1,n=16,h=2.4)=>{for(let i=0;i<n;i++){const v=(T*1.1+rnd(i))%1;BALL([p[0]+dx*v*(1.4+rnd(i*3)*1.1),p[1]+h*4*v*(1-v)*(.6+.4*rnd(i*5)),p[2]+(rnd(i*7)-.5)*1.0*v],.05+.09*rnd(i*9),{c:i%3?'#c98a62':'#8d5447',ol:.014})}};
const steam=(p,T,n=9,h=1.6,r=.5,c1='#ffffff')=>{for(let i=0;i<n;i++){const v=(T*.8+rnd(i))%1;BALL([p[0]+(rnd(i*3)-.5)*r*(1+v),p[1]+v*h,p[2]+(rnd(i*5)-.5)*r],(.08+.22*v),{c:c1,a:.65*(1-v),e:.7,toon:0})}};
const spade=()=>{bone([0,-.55,.1],[0,.55,-.1],.028,{c:'#c08a55',ol:.012});box([0,-.72,.13],[.26,.36,.05],'#aab6cf',{r:.05,ol:.014})};
const ladle=(p,rz,T,s=1)=>grp(()=>{T3(...p);RZ(rz);SC(s);cyl([0,-.55,0],.42,.75,'#5a5570');grp(()=>{T3(0,.205,0);RX(-PI/2);SC(.36);D(DISC,{c:'#ffc63a',e:1})});for(const s2 of[-1,1])bone([0,.1,s2*.42],[0,.95,0],.035,{c:'#39364e',ol:.01})});
const stream=(a,b,T,r=.06)=>{bone(a,b,r*(1+.12*Math.sin(T*31)),{c:'#ffb52e',e:1});bone(a,b,r*.5,{c:'#fff3b0',e:1});glow(v3.lerp(a,b,.5),1.5,'#ff9a3a',.5)};
const sparks=(p,T,n=18,h=1.2,s=1)=>{for(let i=0;i<n;i++){const v=(T*(1.6+rnd(i))+rnd(i*3))%1,a=rnd(i*7)*TAU;BALL([p[0]+Math.cos(a)*v*s,p[1]+h*4*v*(1-v)*rnd(i*5),p[2]+Math.sin(a)*v*s*.6],.032*(1-v*.5),{c:'#ffe27a',e:1,toon:0})}};
// ---------- painted cross-section on a quad (front face z=0). Ground level y=0. o:{pit,fill,b bulge,cr,h heat,mood,sleep} ----------
const QW=6.4,QH=7.4,QB=-3.9,PPU=160;
function sectT(o,T){return screenTexC('bellsec',QW*PPU,QH*PPU,(q,W,H)=>{q.clearRect(0,0,W,H);const cx=W/2,Yw=y=>H-(y-QB)*PPU,S=2.35*PPU,by=o.pit?-2.85:0,B=Yw(by),b=o.b||0;const wob=t=>b*.20*Math.exp(-(((t-.16)/.22)**2));
 if(o.pit){['#a9635a','#93525a','#7a4154','#61334c','#4b2743'].forEach((c1,i)=>{q.fillStyle=c1;q.beginPath();const y0=Yw(0)+i*140;q.moveTo(0,y0);if(i)for(let X=0;X<=W;X+=32)q.lineTo(X,y0+12*Math.sin(X/110+i*2));else q.lineTo(W,y0);q.lineTo(W,H);q.lineTo(0,H);q.fill()});for(let i=0;i<110;i++){q.fillStyle=i%2?'rgba(255,190,150,.35)':'rgba(50,15,45,.35)';q.beginPath();q.ellipse(rnd(i)*W,Yw(0)+20+rnd(i*3)*(H-Yw(0)),4+rnd(i*5)*11,3+rnd(i*7)*7,0,0,TAU);q.fill()}
  // packed earth in the pit
  const pw=2.35*PPU;q.fillStyle='#c98a5e';q.fillRect(cx-pw,Yw(0),pw*2,B-Yw(0)+16);q.strokeStyle='#a56a48';q.lineWidth=5;for(let j=1;j<9;j++){q.beginPath();for(let X=-pw;X<=pw;X+=24)q.lineTo(cx+X,Yw(0)+j*52+7*Math.sin(X/40+j));q.stroke()}q.fillStyle='#b27450';for(let i=0;i<70;i++){q.beginPath();q.ellipse(cx+(rnd(i)*2-1)*pw*.97,Yw(0)+12+rnd(i*3)*(B-Yw(0)-16),6+rnd(i*5)*9,5+rnd(i*7)*5,0,0,TAU);q.fill()}q.lineWidth=11;q.strokeStyle='#1d1020';q.beginPath();q.moveTo(cx-pw,Yw(0));q.lineTo(cx-pw,B+16);q.lineTo(cx+pw,B+16);q.lineTo(cx+pw,Yw(0));q.stroke()}
 const path=(P,ex=0)=>{q.beginPath();P.forEach(([r,t],i)=>q[i?'lineTo':'moveTo'](cx-(r+ex*wob(t))*S,B-t*S));[...P].reverse().forEach(([r,t])=>q.lineTo(cx+(r+ex*wob(t))*S,B-t*S));q.closePath()};q.lineJoin='round';
 path(COPE,1);q.fillStyle='#d98f68';q.fill();q.lineWidth=11;q.strokeStyle='#1d1020';q.stroke();
 const met=()=>{const g=q.createLinearGradient(0,B-S,0,B);const h=o.h??1;const m=(a,c2)=>mixc(a,c2,h);g.addColorStop(0,m('#d9a24a','#ffb52e'));g.addColorStop(1,m('#b87a30','#ff5a1f'));return g};
 q.fillStyle='#3a1c2c';q.fillRect(cx-.055*S,B-1.19*S,.11*S,.34*S);path(OUTP,1);q.fillStyle='#3a1c2c';q.fill();q.lineWidth=8;q.stroke();
 const f=o.fill??1;if(f>0){q.save();path(OUTP,1);q.clip();q.fillStyle=met();q.fillRect(0,B-.9*S*Math.min(1,f),W,S);if((o.h??1)>.5){q.fillStyle='rgba(255,245,170,.55)';for(let i=0;i<20;i++){const v=(T*.4+rnd(i))%1,t=rnd(i*3)*.8;q.beginPath();q.arc(cx+(i%2?1:-1)*(.47-.2*t)*S,B-t*S-v*20,5+rnd(i)*5,0,TAU);q.fill()}}q.restore();if(o.pour||f>=1){q.fillStyle=met();q.fillRect(cx-.045*S,B-(o.pour?1.2:1.1)*S,.09*S,.30*S)}}
 path(INP);q.fillStyle='#e8ab80';q.fill();q.lineWidth=8;q.strokeStyle='#1d1020';q.stroke();
 q.strokeStyle='#1d1020';q.lineWidth=11;q.beginPath();q.moveTo(cx-.80*S,B);q.lineTo(cx+.80*S,B);q.stroke();
 // face on the clay core
 const fy=B-.36*S,E2=.105*S,m=o.mood||'happy';q.fillStyle=q.strokeStyle='#1d1020';q.lineCap='round';q.lineWidth=10;for(const s of[-1,1]){if(m=='sleep'){q.beginPath();q.arc(cx+s*E2,fy-6,20,.15*PI,.85*PI);q.stroke()}else if(m=='scared'){q.fillStyle='#fff';q.beginPath();q.ellipse(cx+s*E2,fy,25,31,0,0,TAU);q.fill();q.lineWidth=7;q.stroke();q.fillStyle='#1d1020';q.beginPath();q.arc(cx+s*E2,fy+3,10,0,TAU);q.fill()}else{q.beginPath();q.ellipse(cx+s*E2,fy,16,22,0,0,TAU);q.fill()}}
 q.lineWidth=9;q.beginPath();if(m=='scared'){q.ellipse(cx,fy+72,17,22,0,0,TAU);q.fillStyle='#7a1f2b';q.fill();q.stroke()}else if(m=='sleep'){q.arc(cx,fy+58,10,0,TAU);q.stroke()}else{q.arc(cx,fy+32,32,.15*PI,.85*PI);q.stroke()}
 if(o.cr){q.strokeStyle='#ffe14a';q.lineWidth=13;for(const s of[-1,1])for(const t of[.08,.24]){q.beginPath();for(let i=0;i<=5;i++){const k=i/5*o.cr;q.lineTo(cx+s*(lp(.45,.74+.18*b,k))*S,B-(t+(i%2?.035:-.02))*S)}q.stroke()}}
})}
function section(T,o,cam,extra){const N=!o.pit;bg2(N?'#bff5e2':'#4a2b62',N?'#e9fff7':'#a35a72');begin3({amb:[.68,.64,.74],L:[-.3,.8,.6],Lc:[1.08,1.02,.96],gnd:[.4,.32,.4]});cam();
 grp(()=>{T3(0,0,-7);RX(-PI/2);SC(40,14,1);D(QUAD,{t:N?null:dirtFT(),c:N?'#ff9fbe':'#8f5a6b',two:1})});if(N){grp(()=>{T3(0,-3,-.02);SC(40,6,1);D(QUAD,{c:'#e87a9f'})});box([0,-.06,-.1],[14,.14,.3],'#ffffff')}else grp(()=>{T3(0,-6.05,-.02);SC(40,12,1);D(QUAD,{c:'#4b2743'})});
 wall(-9,26,12,'#ffffff',N?tileT():brickT('o','#6d4580','#855596','#472c5e'));
 grp(()=>{T3(0,QB+QH/2,.0);SC(QW,QH,1);D(QUAD,{t:sectT(o,T),mode:3})});if(extra)extra();end3()}
// ---------- fire night, 1737 (generic domes, no landmark copy) ----------
function fireNight(T,o={}){const day=o.day;bg2(day?'#7fb4e8':'#2a0b2e',day?'#f6e3cf':'#e2452c');if(day)clouds2(T,'rgba(255,255,255,.8)','rgba(255,244,236,.7)',12,170,6);else clouds2(T,'rgba(60,14,48,.75)','rgba(120,30,40,.55)',45,60,12);
 x.fillStyle=day?'#b9c3dc':'#3d1034';const dome=(X,w,h)=>{x.fillRect(X-w/2,900-h,w,h+400);x.beginPath();x.moveTo(X-w*.5,900-h);x.bezierCurveTo(X-w*1.0,900-h-w*.7,X-w*.25,900-h-w*.9,X,900-h-w*1.7);x.bezierCurveTo(X+w*.25,900-h-w*.9,X+w*1.0,900-h-w*.7,X+w*.5,900-h);x.fill();x.fillRect(X-3,900-h-w*2.1,6,w*.5)};for(const[X,w,h]of[[120,110,180],[290,80,90],[830,120,230],[985,90,120],[650,70,60]])dome(X,w,h);x.fillRect(0,860,1080,500);
 if(!day){x.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const X=i*135,g=x.createRadialGradient(X,900,0,X,900,260+40*Math.sin(T*7+i));g.addColorStop(0,'rgba(255,140,40,.55)');g.addColorStop(1,'rgba(255,60,20,0)');x.fillStyle=g;x.fillRect(X-320,580,640,640)}x.globalCompositeOperation='source-over'}
 begin3(day?{amb:[.68,.68,.74],L:[.5,.8,.5],Lc:[1.08,1.03,.95],gnd:[.5,.46,.46]}:{amb:[.62,.36,.46],L:[-.4,.7,.7],Lc:[1.15,.80,.62],gnd:[.5,.18,.16],pts:[{p:[-2.6,1.2,1.5],c:[.8,.3,.08],r:6},{p:[2.8,1.2,1.0],c:[.8,.3,.08],r:6}]});o.cam();
 if(day)grp(()=>{RX(-PI/2);SC(40,40,1);D(QUAD,{c:'#c9b7a8',two:1})});else{grp(()=>{SC(2,1,2);D(RINGF,{c:'#5b2438',two:1})});grp(()=>{T3(0,-3.4,0);SC(PR0*2,3.4,PR0*2);D(PWALL,{t:pitT(),two:1})});grp(()=>{T3(0,-3.4,0);RX(-PI/2);SC(PR0*2);D(DISC,{c:'#3a1530'})})}
 if(o.extra)o.extra();
 if(!day)for(let i=0;i<26;i++){const v=(T*.35+rnd(i))%1;BALL([(rnd(i*3)*2-1)*4+.3*Math.sin(T*3+i),v*6-.5,-2+rnd(i*5)*4],.03+.03*rnd(i),{c:'#ffb040',e:1,toon:0})}}
// ---------- bell frame on a green hill above red roofs ----------
function hill(T,o={}){bg2('#8a7bff','#ffd0c2');clouds2(T,'rgba(255,255,255,.85)','rgba(255,226,238,.8)',18,150,7);begin3({amb:[.68,.64,.76],L:[.5,.8,.6],Lc:[1.12,1.04,.92],gnd:[.46,.52,.40]});o.cam();
 grp(()=>{T3(0,-6,-1);SC(9,6,7);D(SPH,{c:'#7fce7a',ol:.02})});for(const[X,Z,s,cc]of[[-13,-24,9,'#a9a2e8'],[11,-27,11,'#9a96dd'],[0,-32,10,'#b9aeea']])grp(()=>{T3(X,-6,Z);SC(s,s*.95,5);D(SPH,{c:cc})});
 for(let i=0;i<9;i++){const X=(i-4)*2.5+(rnd(i)-.5),Z=-11-rnd(i*3)*4,h=1.6+rnd(i*5)*1.6;box([X,-3+h/2,Z],[1.7,h,1.7],['#fff1dc','#ffd9c9','#f6e6ff'][i%3]);grp(()=>{T3(X,-3+h,Z);SC(2.1,1.1,2.0);D(PRISM,{c:i%2?'#f0605a':'#d94f6e',ol:.03})});for(const s of[-1,1])box([X+s*.38,-3+h*.62,Z+.87],[.34,.42,.04],'#5b4a8a',{ol:.01})}
 for(const s of[-1,1]){bone([s*1.55,-.4,-.5],[s*1.25,3.6,0],.13,{c:'#a4623c',ol:.02});bone([s*1.55,-.4,.5],[s*1.25,3.6,0],.13,{c:'#a4623c',ol:.02})}box([0,3.62,0],[3.3,.3,.34],'#8a4f32');grp(()=>{T3(0,3.8,0);SC(3.8,.8,1.5);D(PRISM,{c:'#f0605a',ol:.03})});if(o.extra)o.extra()}
const ringW=(p,u,n=4)=>{for(let i=0;i<n;i++){const v=u*1.5-i*.28;if(v>0&&v<1.4)grp(()=>{T3(...p);SC(.7+v*3);D(TOR3,{c:'#fff3a0',e:1,a:Math.max(0,.9-v*.65),toon:0})})}};
// ---------- cast ----------
const PF={rosa:{skin:'#f2bd98',shirt:'#0fa38a',pants:'#7a2f8f',shoe:'#3a1a44',hair:'#e8622c',seed:4,top(){BALL([0,.42,-.06],.17,{c:'#e8622c',ol:.018});for(const s of[-1,1]){BALL([s*.30,.02,-.1],.14,{c:'#e8622c',ol:.014});BALL([s*.36,-.13,.04],.045,{c:'#ffe14a',ol:.01})}grp(()=>{T3(0,-.40,.0);RX(PI/2);SC(.24);D(TOR2,{c:'#ffe9c9',ol:.012})})}},
 otto:{skin:'#e9b08c',shirt:'#8fb4ff',pants:'#4a3558',shoe:'#2b1c30',seed:8,top(){grp(()=>{T3(0,.17,-.03);SC(.37,.23,.37);D(SPH,{c:'#31407f',ol:.02})});grp(()=>{T3(0,.13,0);RX(PI/2);SC(.335);D(TOR2,{c:'#222e60',ol:.01})});for(let i=0;i<7;i++){const a=(i-3)*.40;BALL([Math.sin(a)*.27,-.24-.10*Math.cos(a),Math.cos(a)*.26],.125,{c:'#f6f3f7',ol:.014})}BALL([0,-.42,.20],.13,{c:'#f6f3f7',ol:.014});box([0,-.72,.215],[.44,.62,.05],'#a8663a',{ol:.014,r:.02})}},
 nico:{skin:'#c98a5e',shirt:'#ffd93b',pants:'#ffffff',shoe:'#ff4f8a',hair:'#1b1630',seed:12,top(){grp(()=>{T3(.05,.36,.10);RZ(-.25);SC(.33,.19,.27);D(SPH,{c:'#1b1630',ol:.018})});for(const s of[-1,1])grp(()=>{T3(s*.065,-.075,.335);RZ(s*.35);SC(.075,.022,.03);D(SPH,{c:'#1b1630'})});box([0,-.52,.225],[.10,.34,.03],'#ff4f8a',{ol:.01})}},
 may:{skin:'#8a5636',shirt:'#ff7a2e',pants:'#2f5a8c',shoe:'#2b2440',hair:'#2a1626',seed:15,top(){grp(()=>{T3(0,.14,-.01);SC(.38,.27,.38);D(SPH,{c:'#ffffff',ol:.02})});grp(()=>{T3(0,.13,.1);SC(.40,.04,.44);D(SPH,{c:'#ffffff',ol:.014})});for(const y of[-.45,-.62])box([0,y,.21],[.62,.06,.04],'#fff27a',{ol:0,e:.5})}}};
