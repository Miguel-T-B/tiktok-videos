// Sets for the sunken rowing boats (v104): planked boat with real gaps, dawn lake with jetty, lakebed, boat shed, plank cutaway with filler and ribs. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, PRISM), crane_sets (rawStrut, arrow3, wh).
// ---------- boat: +X is the bow, keel at y 0, length 3.7 ----------
const BL=3.7,NST=6,hs=(u,s)=>{const b=.74*(u<.5?lp(.62,1,Math.sin(u*PI)):Math.pow(Math.max(0,Math.cos((u-.5)*PI)),.7)),k=.34*Math.pow(Math.max(0,(u-.6)/.4),2.2)+.05*Math.pow(Math.max(0,1-u/.3),2),h=.72+.24*Math.pow(Math.max(0,(u-.4)/.6),2)+.05*(1-u)*(1-u);
 return[(u-.5)*BL+.28*Math.pow(u,6)*s,k+(h-k)*(.35*s+.65*(1-Math.cos(s*PI/2))),b*Math.pow(Math.sin(s*PI/2),.9)]};
const hnorm=(u,s)=>{const e=.012,a=v3.sub(hs(Math.min(.985,u+e),s),hs(Math.max(0,u-e),s)),b=v3.sub(hs(u,Math.min(1,s+e)),hs(u,Math.max(.01,s-e)));let n=v3.norm(v3.cross(b,a));return n[1]>.2||n[2]<-.2?v3.mul(n,-1):n};
// strip of quads with outward normals; triangles are flipped to face the normal so outlines work
function strip(o,A,B,N,uv){const k=o.P.length/3,n=A.length;for(let i=0;i<n;i++){o.P.push(...A[i],...B[i]);o.N.push(...N[i],...N[i]);o.U.push(i/(n-1)*4%1,0,i/(n-1)*4%1,1)}for(let i=0;i<n-1;i++){const q=k+2*i,t=v3.cross(v3.sub(B[i],A[i]),v3.sub(A[i+1],A[i]));v3.dot(t,N[i])>0?o.I.push(q,q+1,q+2,q+1,q+3,q+2):o.I.push(q,q+2,q+1,q+1,q+2,q+3)}}
const HULLC={};
function hullM(g){const key=Math.round(g*20);if(HULLC[key])return HULLC[key];g=key/20;const mk=(j0,j1,part)=>baked(o=>{const n=26,th=.04;for(const sd of[1,-1])for(let j=j0;j<j1;j++){const w=.95/NST,s0=.05+j*w+w*(.012+.13*g),s1=.05+(j+1)*w-w*(.012+.13*g),m=v=>[v[0],v[1],v[2]*sd],sm=[0,.5,1].map(k=>lp(s0,s1,k));
   const us=[...Array(n+1)].map((_,i)=>i/n*.985),O=sm.map(s=>us.map(u=>m(hs(u,s)))),Nn=sm.map(s=>us.map(u=>m(hnorm(u,s)))),In=O.map((r,a)=>r.map((p,i)=>v3.sub(p,v3.mul(Nn[a][i],th))));
   if(part)for(let a=0;a<2;a++)strip(o,O[a],O[a+1],Nn[a]);else for(let a=0;a<2;a++)strip(o,In[a],In[a+1],Nn[a].map(v=>v3.mul(v,-1)));
   if(part){strip(o,O[0],In[0],us.map(()=>[0,-1,0]));strip(o,O[2],In[2],us.map(()=>[0,1,0]))}}});
 return HULLC[key]={paint:mk(0,NST-1,1),top:mk(NST-1,NST,1),inn:mk(0,NST,0)}}
const RIBS=baked(o=>{for(let r=0;r<7;r++){const u=.08+r*.125;for(const sd of[1,-1]){let p=null;for(let i=0;i<=7;i++){const q=hs(u,.02+i*.135),n=hnorm(u,Math.max(.05,i*.135)),t=[q[0],q[1]-n[1]*.075,(q[2]-n[2]*.075)*sd];if(p)rawStrut(o,p,t,.034);p=t}}}});
const RAIL=baked(o=>{for(const sd of[1,-1]){let p=null;for(let i=0;i<=22;i++){const q=hs(i/22*.99,1),t=[q[0],q[1]+.01,q[2]*sd];if(p)rawStrut(o,p,t,.045);p=t}}});
const KEEL=baked(o=>{let p=null;for(let i=0;i<=20;i++){const q=hs(i/20*.99,.0),t=[q[0],q[1]-.02,0];if(p)rawStrut(o,p,t,.06);p=t}for(let i=0;i<=6;i++){const q=hs(.995,i/6),t=[q[0]+.02,q[1],0];rawStrut(o,p,t,.055);p=t}});
const TRANS=baked(o=>{for(const f of[-1,1]){const k=o.P.length/3,X=-BL/2+(f<0?0:.06);o.P.push(X,.5,0);o.N.push(f,0,0);o.U.push(.5,.5);for(let i=0;i<=20;i++){const s=(i-10)/10,q=hs(0,Math.abs(s));o.P.push(X,q[1],q[2]*Math.sign(s));o.N.push(f,0,0);o.U.push(.5,.5)}for(let i=0;i<20;i++)f<0?o.I.push(k,k+2+i,k+1+i):o.I.push(k,k+1+i,k+2+i);f<0?o.I.push(k,k+1,k+21):o.I.push(k,k+21,k+1)}});
const POOLC={};const pool=s=>{const key=Math.round(s*20);return POOLC[key]||(POOLC[key]=baked(o=>{const y=hs(.4,key/20)[1],pts=[];const zAt=u=>{let z=0;for(let i=0;i<=40;i++){const q=hs(u,i/40);if(q[1]<=y)z=q[2]}return z};for(let i=0;i<=24;i++)pts.push([(i/24*.96-.5)*BL,zAt(i/24*.96)*.96]);for(const[X,Z]of pts){o.P.push(X,y,Z,X,y,-Z);o.N.push(0,1,0,0,1,0);o.U.push(0,0,0,0)}for(let i=0;i<24;i++){const q=2*i;o.I.push(q,q+2,q+1,q+1,q+2,q+3)}}))};
const BCOL=['#ff6b5e','#36b5a2','#ffc845','#6f8cf0','#f49ac1','#8fcf5a','#ff9a4a','#58c4ea','#b48be8'];
// o: {c, gap 0..1, seats, fill (hard filler in the gaps), level (water inside 0..1), wet, ry, rz, rx, s}
function boat(p,o={}){const M=hullM(o.gap??0),wood=o.inn||(o.wet?'#a8703f':'#d9a266');grp(()=>{T3(...p);RY(o.ry||0);RZ(o.rz||0);RX(o.rx||0);if(o.s)SC(o.s);
 if(o.fill){grp(()=>{D(hullM(0).paint,{c:FILLC,two:1})})}
 grp(()=>{if(o.fill)SC(1.012,1.0,1.03);D(M.paint,{c:o.c||BCOL[0],two:1})});D(M.top,{c:o.c2||'#fff4de',two:1});D(M.inn,{c:wood,two:1});D(RIBS,{c:o.inn||(o.wet?'#7d4f2a':'#b87c45')});D(RAIL,{c:o.rail||'#8a5730',ol:.02});D(KEEL,{c:'#7a4a28',ol:.02});D(TRANS,{c:o.c||BCOL[0],two:1});
 if(o.seats!==0)for(const[X,w]of[[-1.15,1.12],[-.1,1.32],[.95,.98]])box([X,.5,0],[.3,.05,w],'#e7b77a',{ol:.014});
 if(o.oars)for(const s of[-1,1])grp(()=>{T3(.35,.78,s*.72);RY(s*.25);RX(s*.32);bone([0,0,-s*.5],[0,0,s*1.3],.032,{c:'#f0cf98',ol:.014});box([0,0,s*1.45],[.2,.03,.5],'#ffffff',{ol:.014})});
 if(o.level>0){D(pool(o.level),{c:'#4cc3dc',a:.72,two:1,e:.35})}if(o.extra)o.extra()})}
const FILLC='#e0457f';
// ---------- lake ----------
const DAWN={amb:[.66,.60,.72],L:[.55,.6,.65],Lc:[1.16,1.02,.92],gnd:[.44,.44,.56],rim:[1,.85,.8],fogC:[.88,.76,.86],fog0:16,fog1:70};
const NOON={amb:[.64,.66,.70],L:[-.5,.75,.55],Lc:[1.16,1.1,.96],gnd:[.46,.50,.46],fogC:[.78,.92,.95],fog0:22,fog1:85};
const LSKY={dawn:['#8d86d8','#ffd3c2'],noon:['#3fb2dd','#e4fbf2']};
const waterT=k=>texOnce('lakew'+k,1024,1024,q=>{q.fillStyle=k?'#2fb3b8':'#7f9fd6';q.fillRect(0,0,1024,1024);for(let i=0;i<420;i++){q.fillStyle=i%2?'rgba(255,255,255,.13)':'rgba(20,60,110,.10)';q.beginPath();q.ellipse(rnd(i)*1024,rnd(i*3)*1024,10+rnd(i*5)*34,2+rnd(i*7)*3,0,0,TAU);q.fill()}});
const sandT=()=>texOnce('lsand',1024,1024,q=>{q.fillStyle='#d9c08a';q.fillRect(0,0,1024,1024);for(let i=0;i<600;i++){q.fillStyle=['rgba(120,90,50,.20)','rgba(255,245,210,.25)','rgba(90,120,110,.18)'][i%3];q.beginPath();q.ellipse(rnd(i)*1024,rnd(i*3)*1024,3+rnd(i*5)*11,2+rnd(i*7)*7,rnd(i)*3,0,TAU);q.fill()}});
function fir(p,s,c='#2f7f68'){grp(()=>{T3(...p);SC(s);cyl([0,0,0],.12,.6,'#6b4a30');for(let i=0;i<3;i++)cyl([0,.45+i*.62,0],.78-i*.2,.95,c,{m:CONE,ol:.035})})}
function hills(){for(const[X,Z,w,h,c]of[[-26,-44,24,13,'#7fa3c4'],[8,-52,30,17,'#8c95cf'],[34,-42,22,11,'#6fb0ae'],[-46,-30,22,10,'#6aa596'],[-8,-40,14,6,'#5fae8d'],[24,-34,13,4.6,'#66b58a']])grp(()=>{T3(X,-1,Z);SC(w,h,8);D(SPH,{c,ol:.05})});
 for(let i=0;i<22;i++)fir([-34+i*3.3+rnd(i)*1.4,-.2,-27-rnd(i*3)*5],1.3+rnd(i*5)*1.1,i%3?'#2f7f68':'#3f977a')}
function boathouse(p,ry=0){grp(()=>{T3(...p);RY(ry);box([0,1.5,0],[5,3,4],'#e9574f',{ol:.03});for(let i=0;i<10;i++)box([-2.25+i*.5,1.5,2.02],[.05,3,.03],'#c9433f',{ol:0});grp(()=>{T3(0,3,0);SC(5.6,1.8,4.7);D(PRISM,{c:'#4a5f8f',ol:.03})});box([0,1.1,2.05],[2.2,2.2,.08],'#5d3b33',{ol:.02});box([0,2.62,2.1],[3.1,.5,.08],'#fff4de',{ol:.02})})}
function jetty(p,L=9,W=2.4){grp(()=>{T3(...p);for(let i=0;i<L/.42;i++)box([0,0,-i*.42],[W,.1,.38],i%3?'#c99a68':'#b98652',{ol:.012});for(let i=0;i<4;i++)for(const s of[-1,1]){cyl([s*(W/2+.02),-2,-i*2.6],.11,2.65,'#7a5232');cyl([s*(W/2+.02),.55,-i*2.6],.13,.12,'#fff4de')}})}
const signT=(a,b)=>texOnce('lsign'+a+b,768,512,q=>{q.fillStyle='#fff4de';q.fillRect(0,0,768,512);q.strokeStyle='#e9574f';q.lineWidth=26;q.strokeRect(22,22,724,468);q.textAlign='center';q.fillStyle='#2c3a66';q.font='150px A';q.fillText(a,384,215);q.fillStyle='#e9574f';q.font='170px A';q.fillText(b,384,415)});
function sign(p,a,b,ry=0,s=1){grp(()=>{T3(...p);RY(ry);SC(s);for(const X of[-.6,.6])cyl([X,0,-.06],.05,1.5,'#7a5232');box([0,1.5,0],[1.62,1.1,.08],'#fff4de');grp(()=>{T3(0,1.5,.046);SC(1.56,1.04,1);D(QUAD,{t:signT(a,b),mode:3})})})}
// o: {cam, sky, extra, after, light, nojetty, clear 0..1 (see-through water)}
function lake(T,o={}){const k=o.sky||'dawn';bg2(...LSKY[k]);if(k=='dawn'){x.fillStyle='rgba(255,240,214,.9)';x.beginPath();x.arc(760,470,92,0,TAU);x.fill()}clouds2(T,'rgba(255,255,255,.6)','rgba(255,232,240,.55)',12,200,5);
 begin3({...(k=='dawn'?DAWN:NOON),...(o.light||{})});o.cam();hills();if(!o.nohouse)boathouse(o.house||[-7.6,-.2,-11],.45);
 grp(()=>{T3(0,-1.55,0);RX(-PI/2);SC(90,70,1);D(QUAD,{t:sandT(),two:1})});grp(()=>{T3(0,-1.2,-31);SC(80,1.6,6);D(SPH,{c:'#79b777'})});
 if(!o.nojetty)jetty(o.jet||[0,.42,2.2]);if(o.extra)o.extra();
 grp(()=>{RX(-PI/2);SC(120,90,1);D(QUAD,{c:'#ffffff',t:waterT(k=='dawn'?0:1),a:o.clear??.8,two:1,toon:0})});
 for(let i=0;i<34;i++){const X=(rnd(i)*2-1)*13+Math.sin(T*.5+i)*.4,Z=5-rnd(i*3)*24,a=.5+.5*Math.sin(T*2+i*2);grp(()=>{T3(X,.012,Z);SC(.25+.5*rnd(i*5),.004,.028);D(SPH,{c:'#ffffff',e:1,a:.5*a,toon:0})})}
 if(o.after)o.after()}
const ripple=(p,T,r=1,n=3)=>{for(let i=0;i<n;i++){const v=(T*.55+i/n)%1;grp(()=>{T3(p[0],.02,p[2]);RX(PI/2);SC(r*(.7+v*1.1));D(TOR3,{c:'#ffffff',e:1,a:.6*(1-v),toon:0})})}};
const TOR3=torusG(1,.022,48,6);
function mist(T,n=5,y=.5){for(let i=0;i<n;i++)bb([((i*4.3+T*.25)%20)-10,y+rnd(i)*.8,-9-i*2.4],9,1.9,{t:tex(GLOW),c:hex3('#fff1f4'),mode:3,a:.42})}
// ---------- under water ----------
const DEEP={amb:[.52,.74,.80],L:[.15,1,.35],Lc:[1.0,1.12,1.06],gnd:[.20,.42,.50],rim:[.7,1,1],fogC:[.09,.52,.62],fog0:6,fog1:27};
function fish(p,T,i=0,o={}){const c=o.c||['#ffb23e','#ff7f6a','#f7e36a','#c9f0ff'][i%4],w=Math.sin(T*9+i)*.35;grp(()=>{T3(...p);RY(o.ry??0);SC(o.s||.5);grp(()=>{SC(.52,.33,.2);D(SPH,{c,ol:.03})});grp(()=>{T3(-.45,0,0);RY(w);RZ(-PI/2);SC(.24,.36,.07);T3(0,-1,0);D(CONE,{c,ol:.03})});grp(()=>{T3(-.02,.27,0);RZ(.4);SC(.17,.17,.04);D(CONE,{c})});
 for(const s of[-1,1]){BALL([.27,.08,s*.155],.095,{c:'#ffffff',ol:.014});BALL([.32,.08,s*.215],.045,{c:'#0a0a0f'})}if(o.gasp)BALL([.5,-.05,0],.075+.02*Math.sin(T*8),{c:'#7a1f2b',ol:.02})})}
function weed(p,T,n=5,h=1.2){for(let i=0;i<n;i++){let a=[p[0]+(rnd(i*3+p[0])-.5)*.6,p[1],p[2]+(rnd(i*7+p[2])-.5)*.5];for(let k=1;k<=4;k++){const b=[a[0]+.10*Math.sin(T*1.6+i+k*.7),a[1]+h/4*(.8+.5*rnd(i)),a[2]];bone(a,b,.05*(1.3-k*.22),{c:i%2?'#2c9c6a':'#57b85c',ol:.012});a=b}}}
function bubbles(T,p,n=10,r=.8,h=4,sp=.5){for(let i=0;i<n;i++){const v=(T*sp*(.7+.6*rnd(i*3))+rnd(i))%1,q=[p[0]+(rnd(i*5)-.5)*2*r+.1*Math.sin(T*4+i),p[1]+v*h,p[2]+(rnd(i*7)-.5)*r],s=.035+.07*rnd(i*9);BALL(q,s,{c:'#e8ffff',a:.55*(1-v*v),e:.8,toon:0});}}
const ROCKS=(n=16)=>{for(let i=0;i<n;i++)grp(()=>{T3((rnd(i)*2-1)*7.5,.03,2-rnd(i*3)*14);RY(i);SC(.2+rnd(i*5)*.4,.14+rnd(i*7)*.22,.2+rnd(i*9)*.3);D(SPH,{c:['#7c94a0','#9aa58f','#6d8794'][i%3],ol:.02})})};
function deep(T,o={}){bg2('#3fd0cf','#0a6f8d');begin3({...DEEP,...(o.light||{})});o.cam();grp(()=>{RX(-PI/2);SC(90,90,1);D(QUAD,{t:sandT(),two:1})});ROCKS();
 for(const[X,Z,h]of[[-4.2,-3,1.7],[4.4,-5,2],[-6,-9,2.4],[2.8,-11,2],[5.6,-1.5,1.4]])weed([X,0,Z],T,6,h);if(o.extra)o.extra();
 if(!o.notop){grp(()=>{T3(0,o.top||5.2,0);RX(PI/2);SC(90,90,1);D(QUAD,{c:'#c9fff4',a:.5,e:1,two:1,toon:0})});for(let i=0;i<20;i++)grp(()=>{T3((rnd(i)*2-1)*9,(o.top||5.2)-.05,3-rnd(i*3)*18);SC(.5+rnd(i*5),.01,.08);D(SPH,{c:'#ffffff',e:1,a:.35+.3*Math.sin(T*2+i),toon:0})})}}
const deepPost=(T,o={})=>post({vig:.35,scrim:.28,beams:[[250,-60,120,1500,40,230,'210,255,240',.24+.05*Math.sin(T*1.2)],[620,-60,640,1650,30,200,'210,255,240',.20+.05*Math.sin(T*1.5+1)],[930,-60,1080,1400,30,170,'210,255,240',.18]],motes:[36,T,'220,255,250'],...o});
// ---------- shed ----------
const windowLk=()=>texOnce('shedwin',512,512,q=>{const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'#ffeec2');g.addColorStop(1,'#ffc98f');q.fillStyle=g;q.fillRect(0,0,512,512);q.fillStyle='#8fb9b0';q.beginPath();q.ellipse(150,520,300,150,0,0,TAU);q.fill();q.fillStyle='#6b9fae';q.beginPath();q.ellipse(420,540,260,190,0,0,TAU);q.fill()});
function trestle(p,w=1.4,h=.8){grp(()=>{T3(...p);box([0,h,0],[.16,.14,w],'#8d6238');for(const s of[-1,1])for(const q of[-1,1])bone([0,h,s*w*.36],[q*.26,0,s*w*.45],.045,{c:'#a87545',ol:.014})})}
function shed(T,o={}){bg2('#8b5a3c','#5a3626');begin3({amb:[.60,.50,.46],L:[.6,.75,.6],Lc:[1.2,1.02,.78],gnd:[.36,.25,.22],rim:[1,.85,.6],pts:[{p:[2.4,2.6,-1],c:[.55,.36,.14],r:7}]});o.cam();
 ground(30,'#b98a5c');for(let i=0;i<14;i++)box([-7+i*1.05,.002,0],[.03,.006,14],'#96693f',{ol:0});wall(-3,16,6,'#a96d47');for(let i=0;i<16;i++)box([-7.5+i,3,-2.97],[.07,6,.05],'#8a5636',{ol:0});for(let i=-1;i<2;i++)box([i*3.4,4.1,-.6],[.22,.22,6],'#7a4a2c');box([0,4.0,-2.6],[14,.24,.24],'#7a4a2c');
 windowPane([1.9,2.35,-2.9],1.7,1.5,windowLk());glow([1.9,2.35,-2.7],3.4,'#ffd08a',.35);
 for(let i=0;i<3;i++)grp(()=>{T3(-2.9+i*.42,1.2,-2.8);RZ(.04*(i-1));bone([0,-1.1,0],[0,1.5,0],.035,{c:'#f0cf98',ol:.014});box([0,1.8,0],[.24,.7,.05],BCOL[i*2+1],{ol:.014})});
 grp(()=>{T3(-.6,2.7,-2.86);D(torusG(.42,.12,36,12),{c:'#ff6b5e',ol:.02});for(let i=0;i<4;i++)grp(()=>{RZ(i*PI/2+.4);box([.42,0,0],[.27,.18,.27],'#ffffff',{r:.05,ol:.0})})});
 shelf([3.7,0,-2.5],1.3,2.1,-.25,4);crate([-3.3,0,-1.6],.7,.3);toolbox([-3.3,.7,-1.6],'#36b5a2',.3);cable(sag([-4,3.7,-2.7],[4,3.7,-2.7],.5),.025,'#e8d6a8');if(o.extra)o.extra()}
// tub of filler and a trowel
const tubT=()=>texOnce('tub',1024,256,q=>{q.fillStyle='#f7f3ea';q.fillRect(0,0,1024,256);q.fillStyle=FILLC;q.fillRect(0,0,1024,46);q.fillRect(0,210,1024,46);q.textAlign='center';q.font='130px A';q.fillStyle='#2c3a66';for(const X of[0,512,1024])q.fillText('HARD',X,178)});
const tub=(p,s=1)=>grp(()=>{T3(...p);SC(s);cyl([0,0,0],.2,.34,'#ffffff',{t:tubT(),ol:.02});grp(()=>{T3(0,.35,0);SC(.19,.09,.19);D(SPH,{c:FILLC,ol:.02})})});
const trowel=()=>{bone([0,-.05,0],[0,.16,.05],.03,{c:'#8a5730',ol:.012});box([0,.32,.09],[.17,.28,.02],'#dfe6ee',{ol:.012,rx:.2});grp(()=>{T3(0,.42,.12);SC(.1,.09,.06);D(SPH,{c:FILLC,ol:.014})})};
// ---------- plank cutaway: three planks seen end on, nailed to one rib. w 0..1 = how swollen, f 0..1 = filler in the gaps, snap 0..1 ----------
const grainT=(wet)=>texOnce('grain'+wet,512,512,q=>{q.fillStyle=wet?'#b9793f':'#e8b878';q.fillRect(0,0,512,512);q.strokeStyle=wet?'rgba(90,45,15,.45)':'rgba(150,90,40,.42)';for(let i=0;i<13;i++){q.lineWidth=5+3*rnd(i);q.beginPath();q.ellipse(256,760,120+i*62,90+i*62,0,PI,TAU);q.stroke()}});
const topT=(wet)=>texOnce('ptop'+wet,256,1024,q=>{q.fillStyle=wet?'#a8693a':'#dba86a';q.fillRect(0,0,256,1024);q.strokeStyle=wet?'rgba(80,40,15,.35)':'rgba(140,85,40,.35)';for(let i=0;i<9;i++){q.lineWidth=3+3*rnd(i);q.beginPath();for(let y=0;y<=1024;y+=64)q.lineTo(20+i*27+7*Math.sin(y*.008+i),y);q.stroke()}});
const PDX=2.16;
function cutaway(T,o={}){const w=o.w||0,wet=w>.5?1:0,f=o.f||0,W=lp(1.72,PDX-.02,w),fw=PDX-1.72,push=f>.5?w*fw:0,sn=o.snap||0,H=1.25,LZ=7,vib=o.vib?Math.sin(T*50)*.025:0;
 for(let i=-1;i<=1;i++){const X=i*(PDX+push+sn*.35)+vib*i,m=(o.moods||['happy','happy','happy'])[i+1];grp(()=>{T3(X,(i?sn*.12:0),0);RZ(-i*sn*.10);
   grp(()=>{T3(0,0,-LZ/2);SC(W,H,LZ);D(UB2,{c:wet?'#a8693a':'#dba86a',t:topT(wet),ol:.035})});grp(()=>{T3(0,0,.012);SC(W*.97,H*.96,1);D(QUAD,{t:grainT(wet),two:1})});
   if(o.faces!==0)grp(()=>{T3(0,.04,.03);SC(1.12);D(QUAD,{t:hubFace(m,((T*.31+i*.3+1)%1)<.05&&m!='dizzy'),mode:3})});
   for(const z of[-.7])cyl([0,-H/2-.55,z],.085,.75,'#5b6474')})}
 for(const s of[-1,1])if(f>0){const X=s*(PDX/2+push/2+sn*.18),y=lp(3.2,0,out(f));grp(()=>{T3(X,y,0);const g=fw-.03;box([0,-.02,-LZ/2+.02],[g,H*.98,LZ],FILLC,{r:.03,ol:.03});grp(()=>{T3(0,.78,-.35);SC(.46,.36,.42);D(SPH,{c:FILLC,ol:.03})});grp(()=>{T3(0,.80,.085);SC(.66);D(QUAD,{t:hubFace(o.fm||'squint',0),mode:3})})})}
 // the rib that holds the planks together
 const ry=-H/2-.42,RL=3.5+push*1.2;if(sn<=0){const b=o.bow||0;for(let i=0;i<8;i++){const a=(i/8*2-1),c2=((i+1)/8*2-1);bone([a*RL,ry-b*(1-a*a)*.5,-.7],[c2*RL,ry-b*(1-c2*c2)*.5,-.7],.27,{c:o.bow?mix3('#8a5730','#d9433f',.55*b):'#8a5730',ol:.03})}
  if(o.crack)for(let i=0;i<5;i++)bone([(i-2)*.09,ry-.5*(o.bow||0)+.26-i*.1,-.42],[(i%2?.12:-.1),ry-.5*(o.bow||0)+.18-i*.1,-.40],.022,{c:'#2a1408',e:1})}
 else for(const s of[-1,1])grp(()=>{T3(s*.35*(1+sn),ry-.1*sn,-.7);RZ(-s*.34*sn);bone([0,0,0],[s*RL,0,0],.27,{c:'#8a5730',ol:.03});for(let i=0;i<6;i++){const a=i*1.05;bone([0,Math.sin(a)*.15,Math.cos(a)*.15],[-s*(.25+.25*rnd(i+s)),Math.sin(a)*.2,Math.cos(a)*.2],.055,{c:'#f0c88a',ol:.014})}});
 if(sn>0)for(let i=0;i<14;i++){const v=sn*(1+rnd(i)),a=rnd(i*3)*TAU;grp(()=>{T3(Math.cos(a)*v*1.9,ry+Math.sin(a)*v*1.6+.6*v-v*v*.5,.3+rnd(i*5)*v);RZ(T*7+i);D(rbox(.26,.06,.06,.01),{c:i%2?'#f0c88a':'#8a5730',ol:.012})})}}
const mix3=(a,b,k)=>v3.lerp(hex3(a),hex3(b),k),UB2=rbox(1,1,1,.035);
// ---------- people and small props ----------
const PB={nell:{skin:'#b97a55',shirt:'#fff0d8',pants:'#1f7f86',shoe:'#ffcc33',hair:'#e4e6ee',glasses:1,seed:4,top(){BALL([0,.40,-.12],.16,{c:'#e4e6ee',ol:.018});grp(()=>{T3(0,.2,-.02);RX(-.12);SC(.375,.07,.375);D(SPH,{c:'#e9374f',ol:.016})});for(const s of[-1,1])BALL([s*.34,-.13,.02],.045,{c:'#ffd23f',ol:.01})}},
 finn:{skin:'#f6cfae',shirt:'#5a55d6',pants:'#e8d9b8',shoe:'#ffffff',hair:'#c9511f',seed:9,top(){for(let i=0;i<11;i++){const a=i/11*TAU;BALL([Math.sin(a)*.24,.27+.05*Math.sin(i*2.3),Math.cos(a)*.2-.04],.125,{c:i%2?'#d85f28':'#c9511f',ol:.016})}BALL([0,.38,-.02],.16,{c:'#d85f28',ol:.016})}}};
const mugN=()=>{cyl([0,-.03,.06],.085,.18,'#36b5a2',{ol:.014})};
function spout(p,T,h=1,i=0){for(let k=0;k<7;k++){const v=(T*1.9+k/7+i*.13)%1,s=(i%2?1:-1)*.35;BALL([p[0]+s*v*.7,p[1]+h*(2.6*v-2.6*v*v),p[2]+.25*v],.055+.05*v,{c:'#dffaff',e:.6,ol:.008})}bone(p,[p[0]+(i%2?1:-1)*.1,p[1]+h*.52,p[2]+.05],.045,{c:'#9fe6f5',e:.5})}
// arched water jet out of a hose
function jet(a,b,T,r=.05){let p=a;for(let i=1;i<=10;i++){const k=i/10,q=[lp(a[0],b[0],k),lp(a[1],b[1],k)+.45*4*k*(1-k)*.5,lp(a[2],b[2],k)];bone(p,q,r*(1+.25*Math.sin(T*30+i*2)),{c:'#a9ecf7',e:.5});p=q}}
