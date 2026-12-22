// How Hubble went blurry, Part 2 (voice: vo15.wav, captions: vo15.json)
const DUR=41.8;
const S=[[0,'washers'],[2.43,'react'],[4.28,'laser'],[6.95,'chip'],[9.2,'wrong'],[11.09,'gauge'],[14.1,'shim'],[17.53,'polish'],[19.66,'edge'],[20.71,'hair'],[24.01,'glasses'],[26.37,'eva'],[29.54,'evaCU'],[31.27,'galaxy'],[33.5,'museum'],[37.55,'museumW'],[38.73,'end']];
let CAP=[];
const WASHER=()=>grp(()=>{T3(0,.1,.06);SC(.075,.075,.3);D(TOR2,{c:'#c3c8d1',ol:.006})});
const AMBER={vig:.7,tint:'rgba(255,160,70,.55)'};
function toolCU(T,o){warehouse(T,{pts:[{p:[.25,1.9,1.0],c:o.lc||[1,.9,.65],r:2.6}],cam:o.cam,extra:o.extra});}
function flashbackRoom(T,o){cleanRoom(T,{cam:o.cam,extra:o.extra})}
function drawScene(T){const{k,u,d,q}=sceneAt(S,T,DUR);x.setTransform(1,0,0,1,0,0);
 if(k=='washers'){toolCU(T,{cam:()=>shot({e:[.35,1.8,1.35],t:[.04,1.68,.38],f:36},{e:[.25,1.76,1.15],t:[.05,1.68,.38],f:34},q),extra:()=>nullTool({T,hatch:1,washers:1,glint:.6+.4*Math.sin(T*3),label:0})});end3();post({vig:.7,motes:[70,T,'255,240,210'],beams:[[1100,300,600,1050,40,200,'255,236,190',.25]]});if(u>.9){const c=proj([.09,1.662,.4]),s2=back((u-.9)/.3);x.lineWidth=10;x.strokeStyle=YE;x.beginPath();x.arc(c[0],c[1],95*s2,0,TAU);x.stroke()}}
 if(k=='react'){warehouse(T,{pts:[{p:[0,2,2.2],c:[1,.9,.65],r:4.5}],cam:()=>shot({e:[.4,1.9,4.4],t:[0,1.45,.6],f:40},{e:[.2,1.85,3.7],t:[0,1.5,.6],f:38},q),extra:()=>{nullTool({T,hatch:1,label:0});
   grp(()=>{T3(-.55,0,1.1);RY(.35);person(C3.inv,PZ2.hold(T,0,WASHER),T)});grp(()=>{T3(.75,0,1.25);RY(-.5);person(C3.inv2,{...PZ2.torch(T,1,.1),mood:'shock',yaw2:-.3},T)})}});
  const tps=TORCH.map(proj);end3();post({vig:.6,beams:tps.map(p=>[p[0],p[1],p[0]-260,p[1]-120,10,140,'255,236,190',.3])})}
 if(k=='laser'){flashbackRoom(T,{cam:()=>shot({e:[-1.4,2.5,3.2],t:[.2,1.9,0],f:42},{e:[-1.0,2.4,2.7],t:[.2,1.9,0],f:40},q),extra:()=>{nullTool({T,hatch:1,label:0});
   box([0,3.05,.1],[.3,.18,.3],'#3a3d46');const tip=[-.06,1.97,.385];bone([0,2.96,.2],tip,.012,{c:'#ff2a2a',e:1,toon:0});glow(tip,.25,'#ff5050',1);
   grp(()=>{T3(1.0,0,.7);RY(-1.15);person(C3.tech,{hr:[-.1,.35,.4],hl:[-.05,-.4,.1],mood:'think',pitch:.05},T)})}});end3();post(AMBER)}
 if(k=='chip'||k=='wrong'){const W=k=='wrong';flashbackRoom(T,{cam:()=>shot({e:[.06,2.12,.78],t:[-.06,1.97,.38],f:30},{e:[.02,2.08,.66],t:[-.06,1.97,.38],f:28},q),extra:()=>{nullTool({T,hatch:1,label:0});
   // cap disc around the rod tip with a chipped shiny patch
   grp(()=>{T3(-.06,1.985,.385);SC(.075,.012,.075);D(CYL,{c:'#15151b',ol:.004})});grp(()=>{T3(-.06+.045,1.998,.395);SC(.02,.004,.016);D(SPH,{c:'#dfe6f0',toon:0,e:.8})});
   const hit=W?lp(0,1,hitk(u,.15,.2,.1)):0;const tp=[-.06+.045*Math.min(hit,1),1.99,.39];bone([0,2.96,.2],tp,.006,{c:'#ff2a2a',e:1,toon:0});glow(tp,.08,'#ff5050',1)}});
  end3();post(AMBER);const c=proj([-.06+.045,1.998,.395]);x.setTransform(1,0,0,1,0,0);
  if(!W&&u>.9){const s=back((u-.9)/.3);x.lineWidth=10;x.strokeStyle=YE;x.beginPath();x.arc(c[0],c[1],70*s,0,TAU);x.stroke()}
  if(W&&u>.5){const s=back((u-.5)/.25),r=proj([-.06,1.99,.385]);x.save();x.translate(r[0]-120,r[1]-140);x.scale(s,s);line2([-40,-40,40,40],16,'#ff3b3b',10);line2([40,-40,-40,40],16,'#ff3b3b',10);x.restore()}}
 if(k=='gauge'){flashbackRoom(T,{cam:()=>shot({e:[-.05,1.74,1.35],t:[.03,1.68,.38],f:36},{e:[-.02,1.72,1.2],t:[.03,1.68,.38],f:34},q),extra:()=>{nullTool({T,hatch:1,label:0});
   const dn=hitk(u,.9,.5,.08)*.035;grp(()=>{T3(.09,1.755-dn,.39);SC(.06,.018,.02);D(SPH,{c:'#bfe9ff',toon:0,e:.4})})}});end3();post(AMBER);
  const a=proj([.17,1.755,.39]),b=proj([.17,1.72,.39]);x.setTransform(1,0,0,1,0,0);if(u>.9){const s=back((u-.9)/.3);line2([a[0]+30,a[1],a[0]+150,a[1]],6,'#9fe7ff',6);line2([a[0]+30,a[1]+40,a[0]+150,a[1]+40],6,YE,6);x.save();x.translate(540,a[1]-190);x.scale(s,s);txt('1.3 MM',0,0,110,YE,{st:18});x.restore()}}
 if(k=='shim'){flashbackRoom(T,{cam:()=>shot({e:[-.9,2.0,1.9],t:[0,1.7,.3],f:38},{e:[-.7,1.95,1.6],t:[0,1.68,.3],f:36},q),extra:()=>{const n=[2.0,2.4,2.8].filter(t=>u>t).length;
   nullTool({T,hatch:1,label:0});for(let i=0;i<3;i++){const t0=[2.0,2.4,2.8][i],dr=cl((u-t0)/.25);if(dr<=0)continue;grp(()=>{T3(.09,1.64+i*.022+(1-out(dr))*.25,.392);RX(PI/2);SC(.034,.034,.07);D(TOR2,{c:'#c9ced8',ol:.004})})}
   grp(()=>{T3(.09,1.72,.39);SC(.06,.018,.02);D(SPH,{c:'#bfe9ff',toon:0,e:.4})});
   grp(()=>{T3(.75,0,.85);RY(-.75);person(C3.tech,{hr:[-.25,.15,.55+.03*Math.sin(T*6)],hl:[-.05,-.4,.1],mood:n>0?'grin':'think',pitch:.15},T)})}});end3();post(AMBER)}
 if(k=='polish'){cleanRoom(T,{cam:()=>shot({e:[-1.2,3.6,5.6],t:[0,.9,-.8],f:44},{e:[-.4,3.0,4.6],t:[0,.9,-.8],f:42},q),extra:()=>{grp(()=>{T3(0,.75,-.6);RY(T*.4);mirror()});cyl([0,0,-.6],1.1,.55,'#9aa3b0');
   for(const s of[-1,1])box([s*1.8,1.4,-.6],[.18,2.8,.18],'#c0c8d2');box([0,2.8,-.6],[3.8,.2,.25],'#c0c8d2');const px=.5*Math.sin(T*1.3);box([px,2.2,-.6],[.12,1.1,.12],'#7a8594');cyl([px,1.0,-.6],.35,.18,'#4a5260');
   const pr=u>1.4;grp(()=>{T3(-1.45,0,-1.5);RY(.85);person(C3.tech,pr?PZ2.cheer(T):PZ2.polish(T),T)});grp(()=>{T3(1.5,0,-1.4);RY(-.85);person(C3.tech2,pr?PZ2.cheer(T,1):PZ2.polish(T,2),T)})}});end3();post({vig:.3,tint:'rgba(255,190,110,.35)'})}
 if(k=='edge'){cleanRoom(T,{cam:()=>shot({e:[0,6.2,.9],t:[0,.8,-.6],f:44},{e:[0,5.0,.5],t:[0,.8,-.6],f:42},ez(cl(u/.25)),{shake:.05*Math.exp(-u*5),T}),extra:()=>{grp(()=>{T3(0,.75,-.6);mirror({edge:.6+.4*Math.sin(T*12)})});cyl([0,0,-.6],1.1,.55,'#9aa3b0')}});end3();post({vig:.5,tint:'rgba(255,80,80,.25)'})}
 if(k=='hair'){bg2('#1a1430','#0b0a18');begin3({amb:[.45,.42,.5],L:[-.4,.8,.6],Lc:[1.05,1,.95]});const pan=ez(u/d);shot({e:[.05,.3,6.4],t:[.05,-.15,0],f:40},{e:[.05,.25,5.8],t:[.05,-.15,0],f:40},pan);
  grp(()=>{T3(-.4,-.2,-2);RX(PI/2);SC(.52,2,.52);D(CYL,{c:'#6b4423',ol:.03})});
  const k2=cl((u-1.2)/.5);grp(()=>{T3(.55,-.2,0);SC(1,k2,1);D(rbox(.021,1.04,.03,.004),{c:'#ff3b3b',e:.8,ol:.006})});end3();post({vig:.5});
  const a=proj([-.4,.5,0]),b=proj([.55,.5,0]);a[0]=cl(a[0],200,880);b[0]=cl(b[0],260,820);txt('A HAIR',a[0],a[1]-20,84,IV,{st:16});if(u>1.3)txt('THE ERROR',b[0],b[1]-20,84,'#ff6b6b',{st:16,s:back((u-1.3)/.3)})}
 if(k=='glasses'){cleanRoom(T,{cam:()=>shot({e:[1.2,1.95,3.4],t:[.3,1.5,0],f:42},{e:[.9,1.85,2.8],t:[.35,1.5,0],f:40},q),extra:()=>{grp(()=>{T3(0,1.6,-.3);RY(-.1);SC(.95);hubble({T,door:1,mood:u>1.35?'joy':'squint',glasses:cl((u-1.0)/.35)})});box([-.2,.5,-.3],[.6,1,.6],'#9aa3b0');
   grp(()=>{T3(-1.5,0,1.0);RY(.6);person(P3A,u>1.35?PZ2.cheer(T):PZ2.point(T),T)});grp(()=>{T3(2.0,0,.8);RY(-.7);person(P3B,u>1.35?PZ2.cheer(T,1):PZ2.wait(T),T)})}});end3();post({vig:.35,tint:'rgba(255,220,150,.2)'})}
 if(k=='eva'||k=='evaCU'){const CU=k=='evaCU';spaceBg(9,T);begin3({amb:[.28,.3,.4],L:[.6,.7,.5],Lc:[1.1,1.04,.96],rim:[.5,.7,1]});
  if(CU)shot({e:[-.3,.6,4.2],t:[-.9,.1,.6],f:40},{e:[-.4,.55,3.6],t:[-.9,.1,.6],f:38},q);else shot({e:[2.4,2.4,9.6],t:[-.5,0,0],f:44},{e:[1.8,2.0,8.4],t:[-.5,0,0],f:42},q);
  earth3([0,-26,-8],22,T*.01+3);grp(()=>{RY(.25);hubble({T,door:1,mood:'squint'})});
  const box1=[-1.05,.05+.04*Math.sin(T*.6),.82];box(box1,[.22,.22,.4],'#e9ecef',{ry:.2});
  grp(()=>{T3(-1.25,-.35,1.0);RY(-.3);RZ(.15*Math.sin(T*.7));SC(.3);person(C3.astro,{hl:[.15,.2,.45],hr:[-.15,.2,.45],mood:'smile',fl:[0,.1,-.1],fr:[0,0,.1],pitch:.2},T)});
  grp(()=>{T3(-1.75,.45,.55);RZ(.5+.1*Math.sin(T*.8));RY(.6);SC(.3);person({...C3.astro,seed:4},{hr:[.2,.35,.35],hl:[-.1,.1,.4],mood:'smile',fl:[0,.15,-.2],fr:[0,.05,.15]},T)});
  bone([-1.22,-.38,1.02],[-1.0,-1.6,1.5],.03,{c:'#e9ecef',ol:.012});bone([-1.0,-1.6,1.5],[-.2,-2.6,1.2],.035,{c:'#e9ecef',ol:.012});end3();post({vig:.5});
  if(CU)for(let i=0;i<5;i++){const t0=29.9+i*.22;if(T<t0)continue;const s=back((T-t0)/.25);x.save();x.translate(300+i*120,1060);x.scale(s,s);circ(0,0,44,'#f4f5f7',8);fillO(()=>x.ellipse(0,6,30,22,0,0,TAU),'#e2a93a',6);x.restore()}}
 if(k=='galaxy'){const sw=cl((T-32.25)/.5);controlRoom(T,{scr:screenTexC('gal',1024,640,(qq,W,H)=>{qq.drawImage(GALB,0,192,1024,640,0,0,W,H);if(sw>0){qq.save();qq.beginPath();qq.rect(0,0,W*sw,H);qq.clip();qq.drawImage(GAL,0,192,1024,640,0,0,W,H);qq.restore();qq.fillStyle='#fff';qq.fillRect(W*sw-4,0,8,H)}}),scrGlow:[.6,.5,.9],
  cam:()=>shot({e:[0,3.4,1.0],t:[0,3.4,-3.3],f:44},{e:[0,3.0,6.8],t:[0,2.6,-2],f:46},ez(cl((u-1.4)/(d-1.4)))),people:()=>{for(let i=0;i<7;i++){const xx=-3+i*1,zz=(i%2?2.7:1.4);grp(()=>{T3(xx,i%2?.25:0,zz);RY(PI+(rnd(i*3)-.5)*.5);person(crowdCh(i),sw>.5?PZ2.cheer(T,i):PZ2.lookUp(T,i),T)})}}});end3();post({vig:.5})}
 if(k=='museum'||k=='museumW'){const W=k=='museumW';bg2('#3b2a22','#1d1512');begin3({amb:[.42,.38,.38],L:[.2,.9,.5],Lc:[1.1,1.0,.86],gnd:[.18,.14,.12],fogC:[.12,.09,.08],fog0:8,fog1:24,pts:[{p:[0,3.4,.4],c:[1,.85,.6],r:5},{p:[-2.5,2.2,2],c:[.3,.25,.2],r:4}]});
  if(W)shot({e:[1.0,2.4,6.4],t:[0,1.6,-.8],f:46},{e:[1.4,3.2,8.2],t:[0,1.6,-.8],f:48},q);else shot({e:[-2.6,2.0,3.6],t:[0,1.5,-.6],f:42},{e:[-2.0,1.9,3.0],t:[0,1.55,-.6],f:40},q);
  ground(60,'#6e4a36',tex(GRIDF('#7a523b','#6a4633',8)));wall(-2.6,30,9,'#6b2f2a');for(let i=-4;i<=4;i++)box([i*1.6,2.5,-2.55],[.1,5,.05],'#7c3a33',{ol:0});
  grp(()=>{T3(0,1.85,-1.2);RX(PI/2-.1);mirror()});box([0,.4,-1.2],[2.8,.8,.9],'#2a2a30');for(const s of[-1,1])box([s*1.25,1.1,-1.25],[.12,1.3,.3],'#3a3a42');
  rope([-1.8,.9,.2],[0,.9,.5]);rope([0,.9,.5],[1.8,.9,.2]);grp(()=>{T3(1.6,0,.6);box([0,.5,0],[.08,1,.08],'#2a2a30');T3(0,1.05,0);RX(-.5);SC(.5,.3,1);D(QUAD,{t:texOnce('plaque',256,160,(q)=>{q.fillStyle='#e9dfc4';q.fillRect(0,0,256,160);q.fillStyle='#2a2018';q.font='38px A';q.textAlign='center';q.fillText('BACKUP',128,60);q.fillText('MIRROR',128,108)}),toon:0,e:.3})});
  for(const s of[-1,1])grp(()=>{T3(s*3.2,0,-1.8);box([0,.5,0],[.8,1,.8],'#2a2a30');T3(0,1.3,0);SC(.35);D(SPH,{c:s>0?'#8aa0b8':'#c9a24a',ol:.02})});
  grp(()=>{T3(-.5,0,1.3);RY(PI-.15);person(C3.kid,{...PZ2.lookUp(T),mood:'wide',hr:[.15,.35,.35]},T)});grp(()=>{T3(.45,0,1.6);RY(PI+.2);SC(1.15);person({...crowdCh(5),seed:30},PZ2.wait(T,2),T)});
  if(T>35.1&&T<36.6){const s=cl((T-35.1)/.25)*cl((36.6-T)/.4);glow([-.5,2.4,-1.0],.9*s,'#ffffff',s);glow([.6,1.3,-1.0],.5*s,'#ffffff',s)}
  end3();post({vig:.55,beams:[[540,-100,540,900,60,520,'255,220,160',.16]],motes:[40,T,'255,230,190']})}
 if(k=='end'){spaceBg(11,T);begin3({amb:[.28,.3,.4],L:[.6,.6,.6],Lc:[1.1,1.04,.96],rim:[.5,.7,1]});shot({e:[0,.3,5.6],t:[0,-.9,0],f:44},{e:[0,.2,5.0],t:[0,-.9,0],f:42},q);earth3([0,-28,-10],22,T*.01+3);
  grp(()=>{T3(-.3,-1.6,0);RY(-.25);RZ(.06*Math.sin(T*1.2));hubble({T,door:1,mood:'joy',glasses:1})});end3();post({vig:.45});const uu=u;
  txt('3 WASHERS',540,600,170,YE,{st:26,s:back(uu/.3),max:960});txt('BLURRED A BILLION-DOLLAR TELESCOPE',540,720,62,IV,{st:14,s:back((uu-.2)/.3),max:960});txt('FOLLOW FOR MORE SPACE STORIES',540,1260,58,IV,{st:13,s:back((uu-.5)/.3),max:900})}
}
function draw(T){drawScene(T);cutFlash(S,T);if(T<38.73){cap2(CAP,T);title2('HOW HUBBLE WENT BLURRY','PART 2')}}
window.ready=load(['tex_earth.jpg']).then(async()=>{mkTex();CAP=await (await fetch('vo15.json')).json();return 'ok'});
