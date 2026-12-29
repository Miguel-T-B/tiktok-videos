// Sets for the weep holes Short (v107): two garden walls on a hillside street (bulge, lean, crack, collapse, 12 leaking holes), soil cross-section with water level, gravel and filter, dirt heap / water shove stage, garage, flamingo. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, PRISM), crane_sets (arrow3, wh, clouds2, rain2), boat_sets (TOR3), bell_sets (DISC).
const WW=3.2,WH=3.0; // garden wall size
const wbump=(X,y,b)=>b*Math.cos(X/WW*PI*.92)*Math.exp(-(((y/WH-.36)/.34)**2));
const RWC={};
// wall mesh: front at z +.18, swells towards +Z by b
function rwallM(b){const q=Math.round(b*20);if(RWC[q])return RWC[q];b=q/20;return RWC[q]=baked(o=>{const nx=16,ny=14;for(const f of[1,-1]){const k=o.P.length/3;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const X=(i/nx-.5)*WW,y=j/ny*WH,e=.02,dx=(wbump(X+e,y,b)-wbump(X-e,y,b))/(2*e),dy=(wbump(X,y+e,b)-wbump(X,y-e,b))/(2*e);o.P.push(X,y,f*.18+wbump(X,y,b));o.N.push(...v3.mul(v3.norm([-dx,-dy,1]),f));o.U.push(f>0?i/nx:1-i/nx,1-j/ny)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=k+j*(nx+1)+i,c2=a+nx+1;f>0?o.I.push(a,a+1,c2,a+1,c2+1,c2):o.I.push(a,c2,a+1,a+1,c2,c2+1)}}
  for(const s of[-1,1]){const k=o.P.length/3;for(let j=0;j<=ny;j++){const y=j/ny*WH,z=wbump(s*WW/2,y,b);o.P.push(s*WW/2,y,z+.18,s*WW/2,y,z-.18);o.N.push(s,0,0,s,0,0);o.U.push(0,1-j/ny,0,1-j/ny)}for(let j=0;j<ny;j++){const a=k+2*j;s>0?o.I.push(a,a+1,a+2,a+1,a+3,a+2):o.I.push(a,a+2,a+1,a+1,a+2,a+3)}}})}
const HOLES=[];for(let i=0;i<5;i++)HOLES.push([(i-2)*.6,.42]);for(let i=0;i<5;i++)HOLES.push([(i-2)*.6+(i<2?-.05:i>2?.05:0),1.0]);HOLES.push([-1.22,1.85],[1.22,1.85]); // 12
const blockT=()=>texOnce('w7blk',1024,960,q=>{q.fillStyle='#4a62e8';q.fillRect(0,0,1024,960);for(let j=0;j<10;j++)for(let i=-1;i<7;i++){q.fillStyle=['#5b75f7','#5069ee','#6681ff'][(i*5+j*3+9)%3];q.beginPath();q.roundRect(i*160+(j%2)*80+5,j*96+5,150,86,14);q.fill()}});
const glossT=()=>texOnce('w7gls',1024,960,q=>{const g=q.createLinearGradient(0,0,0,960);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#eef3ee');q.fillStyle=g;q.fillRect(0,0,1024,960);q.fillStyle='#b6e84a';q.fillRect(0,800,1024,60);q.fillStyle='rgba(190,215,230,.35)';for(const X of[90,190,760]){q.beginPath();q.moveTo(X+260,0);q.lineTo(X+320,0);q.lineTo(X+40,790);q.lineTo(X-20,790);q.fill()}});
const stoneT=()=>texOnce('w7stn',1024,960,q=>{q.fillStyle='#5d5a72';q.fillRect(0,0,1024,960);for(let j=0;j<8;j++){let X=-60*rnd(j);while(X<1024){const w=110+rnd(X+j*7)*110;q.fillStyle=['#a7a3b8','#938fa8','#b9b2bd','#8d93a3'][Math.floor(rnd(X*3+j)*4)];q.beginPath();q.roundRect(X+6,j*120+6,w-12,108,34);q.fill();X+=w}}for(let i=0;i<60;i++){q.fillStyle=i%2?'#7fae4f':'#5f9446';q.globalAlpha=.8;q.beginPath();q.ellipse(rnd(i)*1024,940-rnd(i*3)*rnd(i*5)*760,14+rnd(i*7)*30,8+rnd(i*9)*14,0,0,TAU);q.fill()}q.globalAlpha=1});
// one stream from a hole at local [X,y,z]; f = strength 0..1.4
function weep(X,y,z,f,T,i=0){if(f<=.02)return;const R=.30+.42*f,R0=(.036+.022*f)*(1+.08*Math.sin(T*23+i*2));let p=[X,y,z];const tE=Math.sqrt(y/2.6);for(let k=1;k<=7;k++){const v=k/7*tE,q=[X+.012*Math.sin(T*19+i+k),y-2.6*v*v,z+R*v*1.25];bone(p,q,R0,{c:'#9fe4ff',e:.45,toon:0});BALL(q,R0,{c:'#9fe4ff',e:.45,toon:0});bone([p[0],p[1],p[2]+R0*.7],[q[0],q[1],q[2]+R0*.7],R0*.4,{c:'#e9fbff',e:.7,toon:0});p=q}
 for(let k=0;k<4;k++){const v=(T*2.6+k/4+i*.17)%1,a=k*1.9+i;BALL([p[0]+Math.cos(a)*v*.22,.03+.5*v*(1-v)*f,p[2]+Math.sin(a)*v*.16],.035*(1-v*.5),{c:'#e4fbff',e:.6,toon:0})}}
// o:{k:'gloss'|'block'|'stone', n holes, b bulge 0..1, lean, cr cracks 0..1, mood, flow 0..1.4, clog, T, face, shake}
function rwall(p,o={}){const b=o.b||0,T=o.T||0,k=o.k||'gloss';grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.lean)RX(o.lean);if(o.shake)T3(Math.sin(T*60)*o.shake,0,0);
 D(rwallM(b),{c:'#ffffff',t:k=='gloss'?glossT():k=='block'?blockT():stoneT(),ol:.026});
 box([0,WH+.08,wbump(0,WH,b)],[WW+.16,.2,.56],k=='gloss'?'#b6e84a':k=='block'?'#ffd23f':'#c9c2cf',{r:.05,ol:.022});
 const n=o.n||0;for(let i=0;i<n;i++){const[X,y]=HOLES[i],z=.185+wbump(X,y,b);grp(()=>{T3(X,y,z);SC(.105);D(DISC,{c:'#1b1433',e:1})});grp(()=>{T3(X,y,z+.01);SC(.115);D(TOR2,{c:k=='stone'?'#6b677f':'#ff8a2b',ol:.012})});
   if(o.clog)for(let j=0;j<5;j++)bone([X+(j-2)*.03,y-.02,z],[X+(j-2)*.085,y+.05+.10*rnd(i*3+j)-.06*(j%2),z+.16],.022,{c:j%2?'#6fa544':'#8a5a36',ol:.006});
   if(o.flow&&!o.clog)weep(X,y,z,o.flow*(.8+.3*rnd(i*7)),T,i)}
 if(o.cr)for(const pts of[[[0,1.0],[.25,1.35],[.12,1.7],[.5,2.2],[.42,2.7]],[[-.1,1.0],[-.45,.8],[-.62,1.15],[-1.1,1.0],[-1.4,1.3]],[[.1,.95],[.4,.6],[.75,.72],[1.0,.35],[1.35,.45]],[[-.05,.9],[-.2,.5],[-.05,.2],[-.2,0]]]){for(let i=0;i<pts.length-1;i++){const g=cl(o.cr*(pts.length-1)-i);if(g<=0)break;const A=pts[i],B=[lp(A[0],pts[i+1][0],g),lp(A[1],pts[i+1][1],g)];bone([...A,.19+wbump(A[0],A[1],b)],[...B,.19+wbump(B[0],B[1],b)],.03,{c:'#241a3a',e:1})}}
 if(o.face!==0){const m=o.mood||'happy',bl=((T*.31+(k=='block'?.4:0))%1)<.05&&m!='dizzy';grp(()=>{T3(0,2.08,.20+.09*b+wbump(0,2.08,b));RX(-Math.atan(.71*b));SC(1.5,1.5,1);D(QUAD,{t:hubFace(m,o.blink||bl),mode:3})})}})}
// ---------- props ----------
function flamingo(p,o={}){grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.rz)RZ(o.rz);SC(o.s||1);for(const s of[-1,1])bone([s*.06,0,0],[s*.05,.62,0],.022,{c:'#ffb52e',ol:.01});grp(()=>{T3(0,.78,0);SC(.32,.22,.2);D(SPH,{c:'#ff5fa8',ol:.022})});grp(()=>{T3(-.3,.84,0);RZ(.5);SC(.2,.1,.12);D(SPH,{c:'#ff8cc4',ol:.016})});let q=[.22,.84,0];for(const r of[[.36,1.02,0],[.30,1.24,0],[.38,1.42,0]]){bone(q,r,.055,{c:'#ff5fa8',ol:.016});BALL(r,.055,{c:'#ff5fa8'});q=r}BALL([.42,1.46,0],.12,{c:'#ff5fa8',ol:.018});grp(()=>{T3(.55,1.42,0);RZ(-2.1);SC(.05,.2,.05);D(CONE,{c:'#2a1a3a',ol:.01})});for(const s of[-1,1]){BALL([.46,1.5,s*.09],.05,{c:'#ffffff',ol:.008});BALL([.48,1.5,s*.125],.025,{c:'#111111'})}if(o.band)box([.02,.8,0],[.12,.48,.44],'#ffffff',{r:.04,ol:.012})})}
const lounger=p=>grp(()=>{T3(...p);RY(.5);box([0,.28,0],[1.3,.1,.55],'#ffffff');grp(()=>{T3(-.72,.52,0);RZ(.7);box([0,0,0],[.7,.1,.55],'#b6e84a')});for(const s of[-.5,.5])box([s,.12,0],[.06,.26,.5],'#9aa0b5')});
function lemonTree(p,s=1){grp(()=>{T3(...p);SC(s);cyl([0,0,0],.09,.9,'#8a5a36');for(const[X,y,Z,r]of[[0,1.35,0,.55],[-.38,1.15,.1,.38],[.4,1.2,.05,.4],[.05,1.75,-.05,.38]])BALL([X,y,Z],r,{c:'#3fae5c',ol:.03});for(let i=0;i<9;i++){const a=i*2.4;BALL([Math.sin(a)*.5,1.05+rnd(i)*.75,.32+.18*Math.cos(a)],.085,{c:'#ffe23f',ol:.012})}})}
function lampP(p,on){grp(()=>{T3(...p);cyl([0,0,0],.06,3.3,'#3a2f5f');box([.28,3.3,0],[.62,.07,.07],'#3a2f5f');BALL([.52,3.16,0],.17,{c:on?'#fff2b0':'#fff8e0',e:on?1:.2,ol:.02})});if(on)glow([p[0]+.52,3.16,p[2]+.1],3.2,'#ffd98a',.7)}
const umbrella=(c1='#ff4f6d')=>()=>{bone([0,-.1,0],[0,1.35,0],.022,{c:'#3a2f5f',ol:.01});grp(()=>{T3(0,1.02,0);SC(.78,.36,.78);D(UMB,{c:c1,ol:.02,two:1})})};
const UMB=baked(o=>{const n=32,m=8;for(let j=0;j<=m;j++){const a=j/m*PI/2;for(let i=0;i<=n;i++){const t=i/n*TAU,r=Math.cos(a),y=Math.sin(a);o.P.push(r*Math.sin(t),y,r*Math.cos(t));o.N.push(r*Math.sin(t),y,r*Math.cos(t));o.U.push(0,0)}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;o.I.push(a,a+1,b,a+1,b+1,b)}});
const drillGun=()=>{box([0,.02,.12],[.16,.2,.42],'#ff8a2b',{r:.05});box([0,-.14,.0],[.13,.24,.14],'#2a2348',{r:.04});bone([0,.02,.3],[0,.02,.85],.03,{c:'#cfd6e6',ol:.012})};
function carM(p,c1,o={}){grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.rz)RZ(o.rz);SC(o.s||1);D(rbox(1.7,.62,2.6,.2),{c:c1,ol:.03});box([0,.52,-.25],[1.4,.6,1.5],'#c9f0ff',{r:.2,ol:.025});box([0,.84,-.25],[1.3,.1,1.4],c1,{r:.04});for(const s of[-1,1]){for(const z of[-.8,.8])cyl([s*.72+(s>0?0:-.18),-.3,z],.3,.18,'#2a2348',{rz:-PI/2});BALL([s*.55,.08,1.3],.15,{c:'#fff4c0',e:.7,ol:.018})}grp(()=>{T3(0,-.02,1.315);SC(.75);D(QUAD,{t:hubFace(o.mood||'scared',0),mode:3})})})}
// ---------- the street ----------
const SKY7={day:['#ffd84f','#ff9d8a'],storm:['#1a1446','#6a4fb0'],morn:['#7fd8d2','#fff3b8']};
const LIT7={day:{amb:[.66,.60,.66],L:[-.45,.75,.65],Lc:[1.16,1.05,.92],gnd:[.50,.44,.42],fogC:[1,.72,.60],fog0:20,fog1:60},storm:{amb:[.50,.46,.74],L:[.4,.8,.6],Lc:[.80,.78,1.06],gnd:[.24,.20,.42],rim:[.7,.7,1],fogC:[.34,.26,.58],fog0:14,fog1:46},morn:{amb:[.64,.68,.68],L:[.5,.75,.6],Lc:[1.14,1.10,.96],gnd:[.46,.52,.42],fogC:[.86,.95,.80],fog0:20,fog1:60}};
const laneT=()=>texOnce('w7lane',1024,1024,q=>{q.fillStyle='#8a6d8f';q.fillRect(0,0,1024,1024);for(let j=0;j<26;j++)for(let i=-1;i<20;i++){q.fillStyle=['#d9b8b8','#cfa9b4','#e3c5bd','#c49cae'][Math.floor(rnd(i*7+j*3)*4)];q.beginPath();q.roundRect(i*54+(j%2)*27+3,j*40+3,48,34,12);q.fill()}});
const MUD='#9a5a3c';
function house7(p,w,h,d,c1,roof,seed=0){grp(()=>{T3(...p);box([0,h/2,0],[w,h,d],c1,{r:.03,ol:.03});if(roof)grp(()=>{T3(0,h,0);SC(w*1.16,h*.42,d*1.16);D(PRISM,{c:roof,ol:.03})});else box([0,h+.07,0],[w+.3,.16,d+.3],'#b6e84a',{ol:.02});for(const s of[-1,1])box([s*w*.26,h*.58,d/2+.02],[w*.24,h*.3,.05],SKN=='storm'?'#ffe08a':'#7fd3ff',{ol:.018,e:SKN=='storm'?1:.2});box([0,h*.24,d/2+.03],[w*.17,h*.48,.05],'#6a3f86',{ol:.018})})}
let SKN='day';
// o:{sky, cam, bram, lola: wall options or null, noTerr, extra, after, wet, rain}
function street7(T,o={}){const s=SKN=o.sky||'day';bg2(...SKY7[s]);if(s=='storm')clouds2(T,'rgba(22,14,58,.85)','rgba(58,40,110,.75)',120,20,13);else{x.fillStyle='rgba(255,250,214,.9)';x.beginPath();x.arc(s=='day'?830:240,330,95,0,TAU);x.fill();clouds2(T,'rgba(255,255,255,.75)','rgba(255,238,228,.75)',16,170,5)}
 begin3({...LIT7[s],pts:s=='storm'?[{p:[0,3.0,2.4],c:[.42,.32,.12],r:6}]:[]});o.cam();
 grp(()=>{T3(0,0,8);RX(-PI/2);SC(50,17,1);D(QUAD,{t:laneT(),two:1})});
 if(o.wet||s=='storm')for(let i=0;i<9;i++)grp(()=>{T3(-5+i*1.3+rnd(i)*.6,.012,1.6+rnd(i*3)*3);SC(.5+rnd(i*5)*.6,.012,.22);D(SPH,{c:'#a9d8ff',e:.5,a:.55,toon:0})});
 // far hill with rows of houses
 for(const[X,Z,w,h,c1]of[[-12,-26,16,13,'#7bbf5a'],[10,-30,20,17,'#63ac62'],[0,-22,14,8.5,'#94cc58']])grp(()=>{T3(X,-2,Z);SC(w,h,8);D(SPH,{c:c1,ol:.04})});
 for(let i=0;i<16;i++){const X=-10+(i%8)*2.9+rnd(i),r=Math.floor(i/8);house7([X,5.6+r*2.6+rnd(i*3)*.6,-14-r*2.4],1.7,1.5+rnd(i*5)*.6,1.4,['#ff8f6b','#fff0c9','#e86a9a','#8f7be8','#ffc34d'][i%5],['#a83f5c','#5b3f8f','#d9543f'][i%3])}
 // terraces
 const G='#8fd14a',ter=(X,w,h=WH)=>{box([X,h/2-.04,-3.9],[w,h,7.4],G,{r:.05,ol:.024});};
 if(!o.noTerr)ter(-1.75,3.3);else{grp(()=>{T3(-1.75,.7,-5.9);D(rbox(3.3,4.4,4.0,.05),{c:MUD,ol:.02})});}
 ter(1.75,3.3);ter(6.2,5.4,3.5);ter(-9.6,6.0,3.6);
 rwall([5.1,0,-.05],{k:'stone',face:0,T});
 // garage left of Bram's wall
 if(!o.nogar){box([-5.0,3.35,-2.2],[3.1,.3,4.6],'#fff0f4',{ol:.024});for(const q of[-1,1])box([-5.0+q*1.45,1.6,-2.2],[.22,3.3,4.4],'#fff0f4',{ol:.02});box([-5.0,1.6,-4.2],[2.8,3.2,.1],'#4b3a7a');if(!o.garOpen)for(let i=0;i<5;i++)box([-5.0,.3+i*.6,-.12],[2.7,.57,.08],i%2?'#b6e84a':'#c8f06a',{ol:.012})}
 box([0,1.75,.04],[.3,3.5,.6],'#ff7d5c',{ol:.024});BALL([0,3.7,.04],.24,{c:'#ffd23f',ol:.022});
 if(!o.noTerr){house7([-2.0,WH-.05,-5.2],2.3,2.0,1.8,'#ffffff',0);lounger([-2.45,WH-.04,-1.6]);if(!o.noflam)flamingo([-1.0,WH-.04,-.9],{s:1,ry:-.3,...(o.flam||{})})}
 house7([1.9,WH-.05,-5.3],2.2,1.9,1.8,'#ff9a5c','#7a4fd0');lemonTree([2.6,WH-.05,-1.6],.95);for(let i=0;i<4;i++)grp(()=>{T3(.55+i*.36,WH-.02,-1.0);SC(.15,.2,.15);D(SPH,{c:i%2?'#5fd06a':'#ff6fae',ol:.016})});
 if(o.bram!==null)rwall([-1.75,0,0],{T,k:'gloss',...(o.bram||{})});if(o.lola!==null)rwall([1.75,0,0],{T,k:'block',n:12,mood:'squint',...(o.lola||{})});
 if(!o.nolamp)lampP([-3.42,0,.7],s=='storm');
 for(const[X,c1]of[[3.75,'#ff6fae'],[4.3,'#ffd23f']]){cyl([X,0,.65],.2,.34,'#ff8a5c');BALL([X,.55,.65],.26,{c:'#4fb85c',ol:.02});for(let i=0;i<5;i++)BALL([X+.2*Math.sin(i*1.3),.55+.14*Math.cos(i*2),.85],.06,{c:c1})}
 if(o.extra)o.extra();end3();if(s=='storm'&&o.rain!==0)rain2(T,o.rain||85,.42,.16)}
// water running along the lane to the left (-X)
function runoff(T,x0,x1,z=1.35,w=.55){const L=Math.abs(x1-x0),m=(x0+x1)/2;grp(()=>{T3(m,.02,z);SC(L/2+.2,.03,w);D(rbox(2,1,2,.3),{c:'#6fc6f5',e:.35,a:.85,toon:0})});for(let i=0;i<26;i++){const v=(T*.9*(.8+.4*rnd(i))+rnd(i*3))%1;grp(()=>{T3(lp(x0,x1,v),.06,z+(rnd(i*5)*2-1)*w*.8);SC(.22,.02,.035);D(SPH,{c:'#ffffff',e:1,a:.8*Math.sin(v*PI),toon:0})})}}
// ---------- collapse, u seconds since it let go (Bram's side) ----------
function collapse(u,T){const g=out(u/.75);for(let i=0;i<34;i++){const v=g*(1.4+2.8*rnd(i)),X=-1.75+(rnd(i*3)*2-1)*1.2,y=Math.max(.0,lp(2.4*rnd(i*5),.1,cl(u*1.5)));grp(()=>{T3(X,y,-1.2+v);SC(.5+.45*rnd(i*7),.30+.32*rnd(i*9)*(1.2-g*.4),.5+.3*rnd(i));D(SPH,{c:i%3?MUD:'#7d452f',ol:.022})})}
 grp(()=>{T3(-1.75,.0,-2.6);SC(1.75,2.9-.9*g,2.6+1.2*g);D(SPH,{c:MUD,ol:.022})});
 for(let i=0;i<20;i++){const X0=(i%5-2)*.62,y0=.38+Math.floor(i/5)*.72,vz=1.6+y0*1.1+rnd(i)*1.0,tt=Math.min(u,.95),y=Math.max(.16,y0+(.6+rnd(i*3))*tt-5.2*tt*tt);grp(()=>{T3(-1.75+X0*(1+.45*tt),y,.1+vz*tt);const r=tt*(3+3*rnd(i*5));RX(r+(tt>=.95?rnd(i):0));RZ(r*.4*(i%2?1:-1));D(rbox(.6,.68,.34,.05),{c:i%4==0?'#b6e84a':'#f8fbf6',ol:.02})})}
 for(let i=0;i<26;i++){const v=u*(1.2+rnd(i)),y=.6+v*2.2*rnd(i*3)-4*u*u*.6;if(y>0)BALL([-1.75+(rnd(i*5)*2-1)*1.7,y,.4+v*2],.05+.08*rnd(i*7),{c:i%2?MUD:'#8fd0f5',ol:.01})}}
// ---------- cross-section. World: wall foot at x .7, soil to the left, ground y 0 ----------
const SX0=-4.2,SW7=7.4,SY0=-1.9,SH7=6.6,S7=150;
// o:{lvl water level 0..3, front (0..1 wet front from the top), tilt, soil 1|0, heap, tank, gravel, filt highlight, noGrass}
function secT(o,T){return screenTexC('sec7',SW7*S7,SH7*S7,(q,W,H)=>{q.clearRect(0,0,W,H);const X=v=>(v-SX0)*S7,Y=v=>H-(v-SY0)*S7,tl7=o.tilt||0,back7=y=>.7+Math.tan(tl7)*Math.max(0,y);q.lineJoin='round';
 const clipB=()=>{q.beginPath();q.moveTo(X(SX0),Y(0));q.lineTo(X(SX0),Y(WH));q.lineTo(X(back7(WH)),Y(WH));q.lineTo(X(.7),Y(0));q.closePath()};
 ['#7a4a52','#653b4c','#502d45'].forEach((c1,i)=>{q.fillStyle=c1;q.beginPath();q.moveTo(0,H);for(let v=0;v<=W;v+=30)q.lineTo(v,Y(-i*.62)+(i?10*Math.sin(v/90+i):0));q.lineTo(W,H);q.fill()});for(let i=0;i<60;i++){q.fillStyle=i%2?'rgba(255,190,160,.3)':'rgba(40,10,40,.3)';q.beginPath();q.ellipse(rnd(i)*W,Y(-.12)+rnd(i*3)*(H-Y(0)),5+rnd(i*5)*12,4+rnd(i*7)*7,0,0,TAU);q.fill()}
 const lvl=o.lvl||0;
 if(o.soil){q.save();clipB();q.clip();q.fillStyle='#d99a55';q.fillRect(0,0,W,H);for(let i=0;i<170;i++){q.fillStyle=['#c47f42','#eab574','#b06c3b'][i%3];q.beginPath();q.ellipse(rnd(i)*W*.72,Y(0)-rnd(i*3)*WH*S7,6+rnd(i*5)*15,5+rnd(i*7)*10,rnd(i)*3,0,TAU);q.fill()}
  if(o.front){const f=Y(WH)+o.front*WH*S7;q.fillStyle='rgba(60,70,170,.42)';q.beginPath();q.moveTo(0,Y(WH));for(let v=0;v<=W;v+=24)q.lineTo(v,f+16*Math.sin(v/55+T*2)+12*Math.sin(v/23));q.lineTo(W,Y(WH));q.fill();for(let i=0;i<46;i++){const v=(T*.55+rnd(i))%1;q.fillStyle='#8fe0ff';q.beginPath();q.ellipse(rnd(i*3)*W*.68,Y(WH)+v*o.front*WH*S7,6,11,0,0,TAU);q.fill()}}
  if(lvl>0){q.fillStyle='rgba(40,120,235,.60)';q.beginPath();q.moveTo(0,H);for(let v=0;v<=W;v+=20)q.lineTo(v,Y(lvl)+7*Math.sin(v/45+T*4));q.lineTo(W,H);q.fill();q.strokeStyle='#bdf0ff';q.lineWidth=9;q.beginPath();for(let v=0;v<=W;v+=20)q.lineTo(v,Y(lvl)+7*Math.sin(v/45+T*4));q.stroke()}
  if(o.gravel){const g0=X(.7)-.95*S7;q.fillStyle='#6f6a92';q.fillRect(g0,Y(WH),1.0*S7,WH*S7);for(let j=0;j<17;j++)for(let i=0;i<6;i++){q.fillStyle=['#d8d3ec','#b9b3d6','#f0ecfa'][Math.floor(rnd(i*5+j*11)*3)];q.beginPath();q.ellipse(g0+14+i*26+(j%2)*12,Y(WH)+15+j*27,12.5,11,rnd(i+j)*3,0,TAU);q.fill();q.strokeStyle='#3d3860';q.lineWidth=3;q.stroke()}
   for(let i=0;i<34;i++){const v=(T*(.7+.5*rnd(i))+rnd(i*3))%1;q.fillStyle='#5cc8ff';q.strokeStyle='#ffffff';q.lineWidth=3;q.beginPath();q.ellipse(g0+10+rnd(i*7)*130+5*Math.sin(v*20),Y(WH)+v*WH*S7,8,14,0,0,TAU);q.fill();q.stroke()}
   const h=o.filt||0;q.strokeStyle='#2a1a3a';q.lineWidth=20+12*h;q.beginPath();q.moveTo(g0,Y(WH));q.lineTo(g0,Y(0));q.stroke();q.strokeStyle=h>.3?'#ffe14a':'#ffffff';q.lineWidth=11+10*h;q.setLineDash([24,9]);q.stroke();q.setLineDash([])}
  q.restore();q.strokeStyle='#241433';q.lineWidth=11;q.beginPath();q.moveTo(X(SX0),Y(0));q.lineTo(X(.7),Y(0));q.stroke();if(!o.noGrass){q.fillStyle='#7ecb42';q.strokeStyle='#241433';q.lineWidth=8;q.beginPath();q.roundRect(-20,Y(WH)-26,X(back7(WH))+20,44,16);q.fill();q.stroke()}}
 if(o.heap){const k=o.heap;q.fillStyle='#d99a55';q.strokeStyle='#241433';q.lineWidth=12;q.beginPath();q.moveTo(X(-3.9),Y(0));q.quadraticCurveTo(X(-3.0),Y(1.5*k),X(-2.1),Y(2.5*k));q.quadraticCurveTo(X(-1.55),Y(2.95*k),X(-1.0),Y(2.45*k));q.quadraticCurveTo(X(-.1),Y(1.3*k),X(.68),Y(0));q.closePath();q.fill();q.stroke();q.save();q.clip();for(let i=0;i<90;i++){q.fillStyle=['#c47f42','#eab574','#b06c3b'][i%3];q.beginPath();q.ellipse(X(-3.9)+rnd(i)*4.6*S7,Y(0)-rnd(i*3)*2.8*S7,6+rnd(i*5)*13,5+rnd(i*7)*9,0,0,TAU);q.fill()}q.restore()}
 if(o.tank){const h=o.tank;q.fillStyle='#3f9cf5';q.strokeStyle='#241433';q.lineWidth=12;q.beginPath();q.moveTo(X(-3.5),Y(0));q.lineTo(X(-3.5),Y(h));for(let i=0;i<=20;i++){const v=lp(-3.5,back7(h),i/20);q.lineTo(X(v),Y(h)+9*Math.sin(v*4+T*7))}q.lineTo(X(.7),Y(0));q.closePath();q.fill();q.stroke();q.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){const v=(T*.4+rnd(i))%1;q.beginPath();q.arc(X(-3.3+rnd(i*3)*3.7),Y(v*h*.9),5+rnd(i)*8,0,TAU);q.fill()}}
})}
// o also: {bg:[a,b], wall:'gloss'|'block', holes, flow, shift, mood, extra, cam}
function sec7(T,o={}){bg2(...(o.bg||['#bfa4ff','#ffd9ec']));begin3({amb:[.68,.65,.76],L:[-.3,.8,.65],Lc:[1.08,1.03,.96],gnd:[.45,.38,.48]});o.cam();
 grp(()=>{T3(0,-.02,-3.2);RX(-PI/2);SC(40,6.3,1);D(QUAD,{c:'#e6a7d0',two:1})});if(o.soil){box([SX0/2+.30,WH/2,-3.0],[SX0*-1+.7,WH-.02,5.8],'#8fd14a',{r:.04,ol:.02});if(o.gard)o.gard()}
 for(const[y0,h,c2]of[[0,.63,'#7a4a52'],[-.62,.63,'#653b4c'],[-1.24,9,'#502d45']])grp(()=>{T3(0,y0-h/2,-.03);SC(60,h,1);D(QUAD,{c:c2,e:1})});
 grp(()=>{T3(SX0+SW7/2,SY0+SH7/2,0);SC(SW7,SH7,1);D(QUAD,{t:secT(o,T),mode:3})});
 const c1=o.wall=='block'?'#5b75f7':'#fbfdf8',c2=o.wall=='block'?'#ffd23f':'#b6e84a';grp(()=>{T3(.7+(o.shift||0),0,0);RZ(-(o.tilt||0));box([.24,WH/2+.05,-.9],[.46,WH+.25,2.4],c1,{r:.05,ol:.026});box([.24,WH+.22,-.9],[.68,.18,2.6],c2,{r:.05,ol:.022});
  if(o.holes)for(const y of[.45,1.25,2.05]){bone([-.12,y+.05,.32],[.62,y-.06,.32],.105,{c:'#ff8a2b',ol:.02});grp(()=>{T3(.625,y-.06,.32);RY(PI/2);SC(.075);D(DISC,{c:'#1b1433',e:1})});if(o.flow)for(let k=0;k<9;k++){const v=(T*1.7+k/9+y)%1,tt=v*Math.sqrt((y+.05)/3.2);BALL([.68+tt*1.5*o.flow,y-.08-3.2*tt*tt,.32],.07+.02*Math.sin(k*3),{c:k%2?'#6fd0ff':'#b9ecff',e:.4,ol:.012})}}
  if(o.mood)grp(()=>{T3(.24,2.35,.33);SC(.62);D(QUAD,{t:hubFace(o.mood,0),mode:3})})});
 if(o.holes&&o.flow)for(let i=0;i<4;i++)grp(()=>{T3(1.7+i*.7,.03,.2);SC(.6,.04+.01*Math.sin(T*8+i),.3);D(SPH,{c:'#6fc6f5',e:.4,toon:0})});
 if(o.extra)o.extra();end3()}
const faceQ=(p,s,m,bl=0)=>grp(()=>{T3(...p);SC(s,s,1);D(QUAD,{t:hubFace(m,bl),mode:3})});
// ---------- cast ----------
const PW={lola:{skin:'#c68557',shirt:'#fff2e0',pants:'#ff5a4a',shoe:'#5b3f8f',hair:'#20142e',seed:3,top(){grp(()=>{T3(0,.20,.05);RX(-.25);SC(.365,.06,.365);D(SPH,{c:'#5b3f8f',ol:.012})});for(const s of[-1,1])grp(()=>{T3(s*.13,.25,.30);RX(-.45);SC(.115,.115,.2);D(TOR2,{c:'#ffd23f',ol:.012});SC(1,1,.4);D(SPH,{c:'#8fe8ff',e:.3})});let p=[.24,-.05,-.22];for(let i=0;i<5;i++){p=[.30+.02*i,-.12-.14*i,-.16+.05*i];BALL(p,.115-.012*i,{c:'#20142e',ol:.016})}BALL([.39,-.78,.06],.06,{c:'#ff5a4a',ol:.012});box([0,-.50,.215],[.40,.36,.05],'#ff5a4a',{ol:.014});for(const s of[-1,1])box([s*.17,-.34,.21],[.08,.32,.06],'#ff5a4a',{ol:.008})}},
 bram:{skin:'#f7cdb0',shirt:'#8fd62f',pants:'#fff6e8',shoe:'#2fb7c9',seed:9,top(){grp(()=>{T3(0,.15,-.0);RX(PI/2);SC(.335);D(torW,{c:'#ffffff',ol:.012})});grp(()=>{T3(0,.13,.30);RX(.12);SC(.30,.035,.24);D(SPH,{c:'#ffffff',ol:.014})});for(const s of[-1,1])grp(()=>{T3(s*.12,.065,.325);RZ(-s*.12);SC(.085,.03,.04);D(SPH,{c:'#d9742b'})});for(let i=0;i<9;i++){const a=(i-4)*.36;BALL([Math.sin(a)*.27,-.19-.12*Math.cos(a),Math.cos(a)*.245],.095,{c:'#e2803a',ol:.012})}for(const s of[-1,1])box([s*.10,-.34,.20],[.18,.08,.05],'#ffffff',{ol:.01,rz:-s*.35})}}};
const torW=torusG(1,.13,40,10);
