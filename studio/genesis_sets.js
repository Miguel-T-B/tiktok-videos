// Sets for the Genesis story (v16 Part 1, v17 Part 2). Needs gl3d.js, props3d.js, hubble_sets.js (poses, rooms).
let SAND;
function mkTexG(){SAND=(()=>{const cv=mkCanvas(512,512),q=cv.getContext('2d');q.fillStyle='#d9b98a';q.fillRect(0,0,512,512);for(let i=0;i<900;i++){q.fillStyle=`rgba(${i%3?120:255},${i%3?90:240},${i%3?60:210},${.06+rnd(i)*.1})`;q.beginPath();q.arc(rnd(i*3)*512,rnd(i*7)*512,2+rnd(i*5)*9,0,TAU);q.fill()}return cv})()}
// Genesis return capsule (original cartoon build from NASA photos): blunt heat shield below, silver back shell above, ~1.5 m wide
function capsule(o={}){const T=o.T||0;grp(()=>{
 grp(()=>{RX(PI);SC(.75,.28,.75);D(CONE,{c:'#6b5644',ol:.025})});
 grp(()=>{SC(.75,.42,.75);D(cylG(1,.42,40),{c:'#d5dae2',t:tex(FOILS),ol:.025})});
 cyl([0,.42,0],.3,.08,'#9aa1ad');
 if(o.face!==0)grp(()=>{T3(0,.2,.62);RX(-.6);SC(.55,.55,1);D(QUAD,{t:hubFace(o.mood||'happy',((T*.31%1)+1)%1<.05&&!['dizzy','squint'].includes(o.mood)),mode:3})})})}
function parafoil(o={}){const T=o.T||0;grp(()=>{T3(0,3.2,0);for(let i=0;i<7;i++)grp(()=>{const a=(i-3)*.16;T3(Math.sin(a)*2.4,Math.cos(a)*2.4-2.4,0);RZ(-a);D(rbox(.72,.18,1.2,.08),{c:i%2?'#ff7a1a':'#f4f1e6',ol:.02})})});
 for(const sx of[-1.6,-.6,.6,1.6])for(const sz of[-.5,.5])bone([sx,2.95-Math.abs(sx)*.12,sz],[0,.45,0],.006,{c:'#333'})}
function heli(o={}){const T=o.T||0,c=o.c||'#d63a3a';grp(()=>{
 grp(()=>{T3(0,0,-.55);SC(.85,.72,.8);D(SPH,{c,ol:.025})});if(o.pilot)grp(()=>{T3(0,-.52,.42);SC(.45);o.pilot()});grp(()=>{T3(0,.05,.42);SC(.72,.62,.72);D(SPH,{c:'#bfe6ff',toon:0,a:.3,two:0})});
 bone([0,.15,-.9],[0,.4,-3.0],.13,{c,ol:.02});grp(()=>{T3(0,.65,-3.0);D(rbox(.08,.7,.5,.04),{c,ol:.02})});grp(()=>{T3(.1,.55,-3.05);RX(T*50);for(const a of[0,PI/2])grp(()=>{RX(a);D(rbox(.02,.75,.08,.01),{c:'#333',ol:0})})});
 for(const s of[-1,1]){box([s*.55,-.85,0],[.06,.06,1.9],'#333',{ol:.01});bone([s*.4,-.5,.5],[s*.55,-.83,.5],.03,{c:'#333'});bone([s*.4,-.5,-.5],[s*.55,-.83,-.5],.03,{c:'#333'})}
 cyl([0,.72,0],.08,.25,'#333');grp(()=>{T3(0,.98,0);RY(T*40);for(let i=0;i<2;i++)grp(()=>{RY(i*PI/2);D(rbox(5.2,.03,.16,.02),{c:'#2b2d3a',ol:.01})})});grp(()=>{T3(0,.98,0);SC(2.7,.01,2.7);D(SPH,{c:'#cfd6e0',a:.18,toon:0})});
 // long pole with a hook in front
 if(o.pole!==0){bone([0,-.2,.9],[0,-.9,3.4],.035,{c:'#e8e4d8',ol:.01});grp(()=>{T3(0,-.95,3.45);RZ(PI/2);SC(.22);D(HALFTOR,{c:'#ffcf33',ol:.02})})}})}
function desert(T,o={}){bg2(o.sky1||'#5a95dc',o.sky2||'#f3d9b4');begin3({amb:[.6,.58,.58],L:[.5,.8,.4],Lc:[1.12,1.04,.9],gnd:[.5,.42,.32],fogC:[.95,.86,.74],fog0:20,fog1:90,...(o.light||{})});o.cam();
 ground(400,'#d6b483',tex(SAND));for(let i=0;i<9;i++){const a=-1.2+i*.32,R=60+rnd(i)*10;grp(()=>{T3(Math.sin(a)*R,0,-Math.cos(a)*R);SC(14+rnd(i*3)*10,8+rnd(i*5)*9,12);D(CONE,{c:i%2?'#a77b5a':'#b98d68',ol:.05})})}
 for(let i=0;i<40;i++){const px=(rnd(i*3)-.5)*40,pz=-rnd(i*7)*34+6;BALL([px,.2,pz],.25+rnd(i)*.25,{c:i%3?'#8a9a63':'#a0a96f',ol:.012})}
 for(let i=0;i<12;i++)grp(()=>{T3((rnd(i*11)-.5)*30,.15,-rnd(i*13)*28+4);RY(i);SC(.5+rnd(i)*.6,.3+rnd(i*2)*.3,.4+rnd(i*3)*.5);D(SPH,{c:'#8c7560',ol:.015})});
 if(o.extra)o.extra()}
// tracking camera on a tripod
function trackCam(p,yaw=0,pitch=.4){grp(()=>{T3(...p);for(const a of[0,2.1,4.2])grp(()=>{RY(a);bone([0,1.1,0],[0,0,.45],.025,{c:'#333'})});grp(()=>{T3(0,1.2,0);RY(yaw);RX(-pitch);box([0,0,0],[.35,.3,.5],'#2b2d3a');cyl([0,0,.25],.13,.6,'#1b1d24',{rx:PI/2});grp(()=>{T3(0,0,.86);SC(.12,.12,1);D(QUAD,{c:'#5fa8ff',e:.8,toon:0})})})})}
// Genesis spacecraft in space: body, two solar wings, capsule on top open toward the Sun with hexagon collector tiles
function genesisCraft(o={}){const T=o.T||0;grp(()=>{box([0,0,0],[1.2,.8,1.2],'#d8b04a',{t:tex(FOIL)});for(const s of[-1,1])grp(()=>{T3(s*.6,0,0);bone([0,0,0],[s*.3,0,0],.04,{c:'#9aa0ad'});T3(s*1.3,0,0);D(rbox(1.9,.04,1.0,.01),{c:'#2a3a8c',t:tex(SOLAR),ol:.015})});
 grp(()=>{T3(0,.42,0);capsule({T,face:o.face??1,mood:o.mood});const lid=o.lid??1;grp(()=>{T3(0,.42,-.3);RX(-1.6*lid);T3(0,0,.3);cyl([0,0,0],.32,.04,'#c9ced6')});
  if(o.tiles)for(let i=0;i<7;i++){const a=i/6*TAU,r=i?.17:0;grp(()=>{T3(Math.cos(a)*r,.5+o.tiles*.15,Math.sin(a)*r);SC(.09,.02,.09);D(cylG(1,1,6),{c:i%2?'#f2c94c':'#cfd8e6',e:.4,toon:0,ol:.004})})}})})}
function sunBall(p,r){glow(p,r*5,'#ffcf6a',.9);glow(p,r*2.4,'#fff3c4',1);grp(()=>{T3(...p);SC(r);D(SPH,{c:'#fff1b0',e:1,toon:0})})}
// g-switch: small can with a plunger and an arrow decal. flip: 0 upright, 1 upside down
const ARROWT=()=>texOnce('arrow',128,256,(q)=>{q.fillStyle='#e9eef5';q.fillRect(0,0,128,256);q.fillStyle='#1d6fe0';q.beginPath();q.moveTo(64,20);q.lineTo(118,100);q.lineTo(84,100);q.lineTo(84,236);q.lineTo(44,236);q.lineTo(44,100);q.lineTo(10,100);q.closePath();q.fill()});
function gswitch(o={}){grp(()=>{RZ(PI*(o.flip||0));cyl([0,-.5,0],.28,1,'#e9eef5',{ol:.015});grp(()=>{T3(0,0,.281);SC(.3,.9,1);D(QUAD,{t:ARROWT(),toon:0,e:.15})});cyl([0,.5,0],.1,.25+(o.push||0)*-.15,'#c9a227');BALL([0,.78-(o.push||0)*.15,0],.1,{c:'#e0b93a',ol:.01});cyl([0,-.58,0],.32,.1,'#5d6676')})}
