// Sets for the Hubble story (v14 Part 1, v15 Part 2). Needs gl3d.js + props3d.js.
const PZ2={
 polish:(T,s=0)=>({hl:[.16+.07*Math.cos(T*4+s),-.3,.34+.07*Math.sin(T*4+s)],hr:[-.16+.07*Math.cos(T*4+s),-.3,.34+.07*Math.sin(T*4+s)],pitch:.25,mood:'smile'}),
 torch:(T,s=0,up=0)=>({hr:[.02,.0,.42],hl:[-.05,-.42,.08],torch:1,torchUp:up+.04*Math.sin(T*1.3+s),yaw2:.25*Math.sin(T*.8+s),mood:'think',pitch:.06}),
 wait:(T,s=0)=>({hl:[.2,-.12,.25],hr:[-.2,-.12,.25],mood:'smile',yaw2:.12*Math.sin(T*.7+s),bob:.006*Math.sin(T*3+s)}),
 cheer:(T,s=0)=>({hl:[-.25,.55+.05*Math.sin(T*9+s),.05],hr:[.25,.55+.05*Math.sin(T*9+s+1),.05],mood:'grin',bob:.05*Math.abs(Math.sin(T*6+s))}),
 shock:(T,s=0)=>({hl:[-.1,.36,.16],hr:[.1,.36,.16],mood:'shock',pitch:-.12,bob:.01*Math.sin(T*30+s)}),
 point:(T,s=0)=>({hr:[.25,.3+.03*Math.sin(T*5+s),.3],hl:[-.05,-.45,.05],mood:'open',tilt:.06}),
 talk:(T,s=0)=>({hl:[.12+.06*Math.sin(T*5+s),-.18,.3],hr:[-.12-.06*Math.sin(T*4+s),-.15,.3],mood:Math.sin(T*9+s)>0?'open':'smile',tilt:.05*Math.sin(T*3+s)}),
 sweat:(T,s=0)=>({hl:[.2,-.18,.3],hr:[-.05,.4,.25],mood:'worried',tilt:.08*Math.sin(T*2),bob:.006*Math.sin(T*20)}),
 lookUp:(T,s=0)=>({hl:[-.05,-.45,.05],hr:[.05,-.45,.05],mood:'wide',yaw2:.15*Math.sin(T*.6+s),pitch:-.08}),
 hold:(T,s=0,prop)=>({hr:[.05,.12,.38],hl:[-.05,-.42,.08],prop,mood:'wide',pitch:-.05,yaw2:.1*Math.sin(T+s)})};
const pz=(base,o)=>Object.assign(base,o);
// ---------- textures ----------
let TILE,DARKTILE,SCR,GAL,GALB,BLOBS,CONC;
function mkTex(){TILE=GRIDF('#e6eaef','#cfd5de',12);DARKTILE=GRIDF('#2c3140','#232733',10);CONC=GRIDF('#3a3833','#33312d',6);SCR=mkCanvas(1024,640);
 // own procedural galaxy, sharp and blurred
 GAL=mkCanvas(1024,1024);{const q=GAL.getContext('2d');q.fillStyle='#02030a';q.fillRect(0,0,1024,1024);for(let i=0;i<500;i++){q.fillStyle=`rgba(255,255,255,${rnd(i)*.8})`;q.fillRect(rnd(i*3)*1024,rnd(i*7)*1024,1.6,1.6)}
  q.translate(512,512);q.rotate(-.5);q.scale(1,.55);q.globalCompositeOperation='lighter';
  for(let i=0;i<5200;i++){const arm=i%2,t=rnd(i*1.3)*3.6,r=26+t*95,a=t*1.55+arm*PI+(rnd(i*5)-.5)*.5,rr=r+(rnd(i*9)-.5)*40;const c=rnd(i*11)<.25?'150,180,255':rnd(i*13)<.15?'255,140,190':'255,236,210';q.fillStyle=`rgba(${c},${.18+rnd(i*17)*.35})`;q.beginPath();q.arc(Math.cos(a)*rr,Math.sin(a)*rr,1+rnd(i*19)*2.6,0,TAU);q.fill()}
  const g=q.createRadialGradient(0,0,0,0,0,130);g.addColorStop(0,'rgba(255,240,210,1)');g.addColorStop(.4,'rgba(255,200,140,.5)');g.addColorStop(1,'rgba(255,180,120,0)');q.fillStyle=g;q.beginPath();q.arc(0,0,130,0,TAU);q.fill();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over'}
 GALB=mkCanvas(1024,1024);{const q=GALB.getContext('2d');q.filter='blur(22px)';q.drawImage(GAL,0,0);q.filter='none';q.globalAlpha=.5;q.filter='blur(60px)';q.drawImage(GAL,0,0);q.filter='none';q.globalAlpha=1}
 BLOBS=mkCanvas(1024,640);{const q=BLOBS.getContext('2d');q.fillStyle='#03040a';q.fillRect(0,0,1024,640);for(let i=0;i<16;i++){const px=60+rnd(i*3)*900,py=60+rnd(i*7)*520,R=18+rnd(i*5)*60;const g=q.createRadialGradient(px,py,0,px,py,R);g.addColorStop(0,'rgba(255,255,240,.95)');g.addColorStop(.12,'rgba(255,240,210,.7)');g.addColorStop(.5,'rgba(200,210,255,.22)');g.addColorStop(1,'rgba(150,170,255,0)');q.fillStyle=g;q.beginPath();q.arc(px,py,R,0,TAU);q.fill();q.strokeStyle='rgba(220,230,255,.18)';q.lineWidth=3;q.beginPath();q.arc(px,py,R*.7,0,TAU);q.stroke()}}}
// ---------- the mirror ----------
const MIRT=()=>texOnce('mirror',512,512,(q)=>{const g=q.createLinearGradient(0,0,512,512);g.addColorStop(0,'#eaf4ff');g.addColorStop(.35,'#9fb8d6');g.addColorStop(.55,'#d9e8f7');g.addColorStop(1,'#6f88a8');q.fillStyle=g;q.beginPath();q.arc(256,256,256,0,TAU);q.fill();q.globalAlpha=.35;q.fillStyle='#fff';q.beginPath();q.ellipse(170,150,150,40,-.7,0,TAU);q.fill();q.globalAlpha=1;q.fillStyle='#2a2f3a';q.beginPath();q.arc(256,256,64,0,TAU);q.fill();q.strokeStyle='#5c6b80';q.lineWidth=10;q.beginPath();q.arc(256,256,250,0,TAU);q.stroke()});
// mirror face along +Y in local space (lay it flat, or RX(PI/2) to stand it up facing +Z). edge: 0..1 red glow on the too-flat rim
function mirror(o={}){grp(()=>{SC(1.2,.22,1.2);T3(0,-1,0);D(CYL,{c:'#c9ced6',ol:.01})});grp(()=>{T3(0,.005,0);RX(-PI/2);SC(2.36,2.36,1);D(QUAD,{t:MIRT(),toon:0,e:.55,mode:3})});
 if(o.edge)grp(()=>{T3(0,.02,0);RX(PI/2);SC(1.1);D(TOR2,{c:'#ff3b3b',e:1,a:o.edge,toon:0})})}
// ---------- the testing tool (null corrector): tall drum on legs, hatch, rod and cap inside ----------
function nullTool(o={}){const T=o.T||0;grp(()=>{
 for(const a of[0,2.1,4.2])grp(()=>{RY(a);bone([0,0,.5],[0,.9,.25],.05,{c:'#59606c',ol:.012})});
 cyl([0,.9,0],.42,.12,'#59606c');cyl([0,1.02,0],.36,1.5,'#8a929e');cyl([0,2.52,0],.42,.14,'#59606c');cyl([0,2.66,0],.2,.3,'#6c7480');
 for(let i=0;i<6;i++){const a=i/6*TAU+PI/6;bone([Math.sin(a)*.37,1.05,Math.cos(a)*.37],[Math.sin(a)*.37,2.5,Math.cos(a)*.37],.02,{c:'#59606c'})}
 // hatch (open from o.hatch 0..1) and dark interior
 grp(()=>{T3(0,1.75,.366);SC(.42,.6,1);D(QUAD,{c:[.04,.04,.07],toon:0,e:1})});for(const sx of[-1,1])box([sx*.215,1.75,.37],[.03,.64,.03],'#4a505a',{ol:0});box([0,2.07,.37],[.46,.03,.03],'#4a505a',{ol:0});box([0,1.43,.37],[.46,.03,.03],'#4a505a',{ol:0});
 if((o.hatch??0)>.05){cyl([-.06,1.45,.385],.022,.5,'#c9ced6',{ol:.005});cyl([-.06,1.95,.385],.045,.035,'#202028',{ol:.005});box([.05,1.62,.385],[.2,.025,.02],'#9aa0aa',{ol:0});grp(()=>{T3(.09,1.72,.39);SC(.06,.018,.02);D(SPH,{c:'#bfe9ff',toon:0,e:.4})});
 if(o.washers)for(let i=0;i<3;i++)grp(()=>{T3(.09,1.64+i*.022,.392);RX(PI/2);SC(.034,.034,.07);D(TOR2,{c:'#c9ced8',ol:.004})});}
 grp(()=>{const h=o.hatch??0;T3(0,1.75+h*.66,.375+h*.03);D(rbox(.46,.64,.03,.01),{c:'#7a828e',ol:.012})});
 if(o.label!==0)grp(()=>{T3(0,1.25,.365);SC(.5,.16,1);D(QUAD,{t:texOnce('label',256,80,(q)=>{q.fillStyle='#e9dfb8';q.fillRect(0,0,256,80);q.fillStyle='#22222a';q.font='34px A';q.textAlign='center';q.fillText('TEST UNIT',128,52)}),toon:0,e:.2})});
 if(o.dust){grp(()=>{T3(0,2.6,0);SC(.44,.05,.44);D(SPH,{c:'#b9b3a4',a:o.dust})});for(let i=0;i<7;i++)bone([.18+i*.03,.95,.42-i*.02],[.36-i*.01,1.2+i*.05,.12],.004,{c:'#d8d8d8'})}
 if(o.glint){glow([.09,1.66,.42],.35*o.glint*(1+.3*Math.sin(T*9)),'#ffe9a8',o.glint)}})}
// sheet over the tool: off 0 = covering, 1 = pulled away
function sheet(off,T){const k=off;if(k>=1)return;grp(()=>{T3(lp(0,1.6,k),lp(0,-.4,k*k),lp(0,.8,k));RZ(lp(0,-1.1,k));grp(()=>{T3(0,1.45,0);D(rbox(1.0,2.9,1.0,.42),{c:'#ece6d8',ol:.02,a:k>.6?1-(k-.6)/.4:1})});})}
// ---------- clean room ----------
function cleanRoom(T,o={}){bg2('#e9f0f6','#cbd6e1');begin3({amb:[.64,.68,.75],L:[-.35,.9,.45],Lc:[1.02,1.02,1.04],gnd:[.44,.47,.54],fogC:[.88,.92,.96],fog0:8,fog1:24,pts:[{p:[-1.6,2.2,1.4],c:[.22,.26,.32],r:6},{p:[2.2,1.4,-.5],c:[.12,.18,.24],r:5}]});
 o.cam();ground(60,'#e3e8ee',tex(TILE));wall(-5,30,9,'#f1f4f8');
 for(const px of[-3.2,0,3.2])windowPane([px,2.5,-4.93],2.2,1.1,texOnce('gallery',256,128,(q)=>{q.fillStyle='#294361';q.fillRect(0,0,256,128);q.fillStyle='rgba(255,255,255,.18)';q.fillRect(30,0,40,128);q.fillStyle='#1a2a40';for(let i=0;i<3;i++){q.beginPath();q.arc(60+i*70,90,22,0,TAU);q.fill();q.fillRect(40+i*70,100,40,40)}}));
 for(const px of[-4.4,4.4])box([px,3,-4.6],[.5,6,.5],'#dde3ea');
 for(let i=-2;i<=2;i++)for(const pz of[-3.5,-1.2,1.1])ceilPanel([i*1.7,4.4,pz]);
 floorStripes([0,0,-.9],3.6,.25);floorStripes([0,0,1.6],3.6,.25);
 cart([-2.6,0,-1.6],.3);toolbox([-2.55,.88,-1.55],'#d63a3a',.2);mug([-2.35,.88,-1.4],'#3e7be0');papers([-2.8,.88,-1.7],3);
 grp(()=>{T3(2.7,0,-2.2);RY(-.4);box([0,.55,0],[1.1,1.1,.6],'#c9d1dc');monitorFlat([0,1.1,0],0,texOnce('contour',256,160,(q)=>{q.fillStyle='#0b1a2a';q.fillRect(0,0,256,160);for(let i=1;i<9;i++){q.strokeStyle=`hsl(${200-i*20},90%,60%)`;q.lineWidth=3;q.beginPath();q.ellipse(128,80,i*13,i*8,0,0,TAU);q.stroke()}}),.7,.45)});
 cable(sag([2.4,.02,-1.9],[.9,.02,-.4],-.0),.03,'#2b2d3a');cable([[2.5,1.2,-2.0],[2.6,.02,-1.5]],.02,'#2b2d3a');
 plant([-4,0,-3.8],1.1);crate([3.6,0,-.6],.7,.3,'#b9c3cf');crate([3.9,.7,-.5],.5,.6,'#c9d1dc');shelf([-3.6,0,-4.4],1.6,2.2,0,4);
 if(o.extra)o.extra()}
// ---------- control room 1990 ----------
function controlRoom(T,o={}){bg2('#0d1630','#070b1c');const sc=o.scrGlow??[.35,.6,.9];begin3({amb:[.3,.33,.46],L:[-.3,.7,.6],Lc:[.62,.66,.82],gnd:[.12,.12,.18],fogC:[.04,.06,.14],fog0:9,fog1:26,rim:[.5,.8,1],pts:[{p:[0,2.4,o.rows?-1:-2.4],c:sc,r:o.rows?6:9},{p:[-2.4,1.4,1.5],c:[.55,.4,.2],r:4}]});o.cam();
 ground(60,'#1e2540',tex(DARKTILE));wall(-3.4,40,14,'#162040');
 // big screen
 grp(()=>{T3(0,3.4,-3.3);D(rbox(5.4,3.3,.16,.06),{c:'#0b0f1e',ol:.04});T3(0,0,.09);SC(5,3.05,1);D(QUAD,{t:o.scr,toon:0,e:1})});
 for(const px of[-4.1,4.1])grp(()=>{T3(px,3.2,-3.25);D(rbox(2,1.3,.12,.04),{c:'#0b0f1e',ol:.03});T3(0,0,.07);SC(1.8,1.1,1);D(QUAD,{t:texOnce('side'+px,256,160,(q)=>{q.fillStyle='#071a12';q.fillRect(0,0,256,160);q.strokeStyle='#58f29a';q.lineWidth=3;q.beginPath();for(let i=0;i<=64;i++)q.lineTo(i*4,80+30*Math.sin(i*.4+px));q.stroke();q.fillStyle='#58f29a';q.font='22px monospace';q.fillText('ORBIT 0'+(px>0?'7':'3'),12,28)}),toon:0,e:1})});
 wallClock([3.3,5.3,-3.3],T);
 // two rows of consoles with CRTs, mugs, papers
 for(const[row,z,y]of(o.rows||[[0,.4,0],[1,2.3,.25]]))grp(()=>{T3(0,y,z);box([0,.5,0],[7.5,1,.9],'#3a4566',{r:.06,ol:.03});box([0,1.04,-.25],[7.5,.1,.5],'#2a3350');if(y>0)box([0,-.12,0],[8,.25,2],'#18203a');
  for(let i=0;i<6;i++){const xx=-3+i*1.2;crt([xx,1.0,-.1],0,texOnce('crt'+row+i,128,96,(q)=>{q.fillStyle='#03120a';q.fillRect(0,0,128,96);q.fillStyle='#58f29a';q.font='12px monospace';for(let l=0;l<6;l++)q.fillText(['HST','ALT 380','V 7.6','GYRO OK','TLM','DATA'][(l+i)%6]+' '+((l*37+i*13)%97),8,16+l*14)}),'#7dffb5');if((i+row)%2)mug([xx+.42,1.09,.15],CROWD[(i+row)%7]);if((i+row)%3==0)papers([xx-.4,1.09,.15],3,.3)}})
 if(o.people)o.people()}
// ---------- dark warehouse ----------
function warehouse(T,o={}){bg2('#0b0d16','#05060b');begin3({amb:[.17,.18,.25],L:[.4,.8,.3],Lc:[.38,.42,.6],gnd:[.05,.05,.08],fogC:[.03,.035,.06],fog0:5,fog1:20,rim:[.4,.5,.9],pts:o.pts||[]});o.cam();
 ground(60,'#3a3833',tex(CONC));wall(-6,40,10,'#23252e');
 for(const px of[-3.2,3.2])for(const pz of[-4.5,-2,.6])shelf([px,0,pz],2.2,3.2,px<0?PI/2:-PI/2,(px+pz)*3|0);
 for(let i=0;i<5;i++)crate([-1.9+rnd(i)*.4,0,-4.8+i*1.6],.55+rnd(i*3)*.3,rnd(i)*.6,i%2?'#8a6a43':'#6f5636');crate([2,0,-3.6],.8,.2);crate([2.1,.8,-3.5],.5,.7);
 for(const px of[-2,2])windowPane([px,6.2,-5.95],1.4,.8,texOnce('nightwin',64,64,(q)=>{q.fillStyle='#2b3f6e';q.fillRect(0,0,64,64)}));
 if(o.extra)o.extra()}
// ---------- shuttle (original cartoon build; stack: orange tank, 2 white boosters, orbiter on the +Z side) ----------
const DELTA=(()=>{const P=[],N=[],U=[],I=[];const t=[[0,0],[1.25,-.15],[0,1.35]];for(const[yy,ny]of[[.03,1],[-.03,-1]]){const b=P.length/3;for(const[a,c]of t){P.push(a,yy,c);N.push(0,ny,0);U.push(0,0)}ny>0?I.push(b,b+2,b+1):I.push(b,b+1,b+2)}return mesh(P,N,U,I)})();
function orbiter(o={}){grp(()=>{D(rbox(.62,3.6,.7,.24),{c:'#f6f6f2',ol:.025});box([0,0,-.33],[.6,3.5,.08],'#22232a',{ol:.01});grp(()=>{T3(0,1.8,0);SC(.31,.55,.35);D(CONE,{c:'#f6f6f2',ol:.02})});grp(()=>{T3(0,2.15,0);SC(.15,.25,.17);D(CONE,{c:'#22232a',ol:.01})});
 box([0,1.25,.3],[.4,.22,.14],'#22232a',{ol:.01});for(const s of[-1,1])grp(()=>{T3(s*.3,-1.6,-.05);RZ(PI/2);RX(s>0?0:PI);RY(PI/2);SC(1.2);D(DELTA,{c:'#f6f6f2',ol:.02,two:1})});
 grp(()=>{T3(0,-1.55,.32);D(rbox(.08,1.1,.9,.04),{c:'#f6f6f2',ol:.02})});for(const[ex,ey]of[[-.16,-1.9],[.16,-1.9],[0,-1.75]])grp(()=>{T3(ex,ey,-.02);RX(PI);SC(.12,.22,.12);D(CONE,{c:'#3a3c44',ol:.01})});
 if(o.bay)grp(()=>{T3(0,.2,.36);box([0,0,0],[.5,2.4,.04],'#1b1d26',{ol:0});for(const s of[-1,1])grp(()=>{T3(s*.31,0,.02);RY(s*-1.5*o.bay);T3(s*.25,0,0);D(rbox(.5,2.4,.03,.01),{c:'#e9ecef',ol:.012})})})})}
function stack(o={}){const T=o.T||0;grp(()=>{cyl([0,-2.2,0],.42,4.1,'#d9762b');grp(()=>{T3(0,1.9,0);SC(.42,.75,.42);D(CONE,{c:'#d9762b',ol:.02})});
 for(const s of[-1,1])grp(()=>{T3(s*.62,0,0);cyl([0,-2.5,0],.19,3.9,'#f4f4f0');grp(()=>{T3(0,1.4,0);SC(.19,.45,.19);D(CONE,{c:'#f4f4f0',ol:.02})});grp(()=>{T3(0,-2.5,0);RX(PI);SC(.22,.3,.22);D(CONE,{c:'#3a3c44',ol:.01})});
  if(o.fire){const k=o.fire*(.9+.2*Math.sin(T*55+s));grp(()=>{T3(0,-2.7,0);RX(PI);SC(.26,2.6*k,.26);D(CONE,{c:'#ffb13b',e:1,toon:0})});grp(()=>{T3(0,-2.7,0);RX(PI);SC(.14,1.6*k,.14);D(CONE,{c:'#fff4c2',e:1,toon:0})})}});
 grp(()=>{T3(0,-.3,.7);orbiter()});if(o.fire)for(const ex of[-.16,.16,0])grp(()=>{T3(ex,-2.35,.68);RX(PI);SC(.09,1.3*o.fire,.09);D(CONE,{c:'#ffd6a0',e:1,toon:0,a:.85})})})}
function smoke(T,k,o={}){for(let i=0;i<26;i++){const a=rnd(i)*TAU,sp=.6+rnd(i*3)*1.2,r=(.6+rnd(i*5)*1.1)*(.4+k),d=k*sp*4;BALL([Math.cos(a)*d*1.3,.3+r*.6+rnd(i*7)*k*1.5,Math.sin(a)*d*.6-.5],r,{c:i%3?'#f2efe9':'#d9d4cc',ol:.02})}}
function tower(){grp(()=>{T3(-2.1,0,-.3);for(const sx of[-.45,.45])for(const sz of[-.45,.45])cyl([sx,0,sz],.06,7,'#b8322b');for(let j=0;j<14;j++){box([0,j*.5+.25,0],[1,.06,1],'#8a2a25',{ol:.01});bone([-.45,j*.5,.45],[.45,j*.5+.5,.45],.03,{c:'#b8322b'})}box([.9,5.2,0],[1.3,.12,.18],'#8a2a25')})}
