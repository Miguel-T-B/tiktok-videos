// How Hubble went blurry, Part 1 (voice: vo14.wav, captions: vo14.json)
const DUR=36.4;
const S=[[0,'hook'],[3.04,'dizzy'],[4.38,'above'],[7.48,'mirror'],[9.91,'clean'],[12.04,'launch'],[14.01,'bay'],[15.75,'wait'],[17.96,'screen'],[19.3,'shock'],[20.31,'press'],[22.95,'pressCU'],[24.63,'hunt'],[27.13,'tool'],[29.67,'toolCU'],[31.27,'inside'],[34.62,'tail']];
let CAP=[];
const E0=[0,-30,-6];
function drawScene(T){const{k,u,d,q}=sceneAt(S,T,DUR);x.setTransform(1,0,0,1,0,0);
 if(k=='hook'){spaceBg(3,T);begin3({amb:[.24,.26,.36],L:[.7,.5,.5],Lc:[1.08,1.02,.95],rim:[.5,.7,1]});shot({e:[1.8,.9,6.6],t:[0,.1,0],f:42,r:.05},{e:[1.2,.6,5.2],t:[0,0,0],f:40,r:0},q);
  earth3(E0,27,T*.01+.6);grp(()=>{RY(-.5+.1*q);RX(.12);RZ(.08*Math.sin(T*.6));hubble({T,door:1,mood:u>1.8?'squint':'happy'})});end3();post({vig:.5})}
 if(k=='dizzy'){spaceBg(5,T);begin3({amb:[.26,.28,.38],L:[.7,.5,.6],Lc:[1.08,1.02,.95],rim:[.5,.7,1]});const sh=.03*Math.exp(-u*4);shot({e:[1.1,.2,3.0],t:[.6,0,.5],f:38},{e:[.9,.15,2.6],t:[.6,0,.5],f:36},q,{shake:sh,T});
  earth3(E0,27,T*.01+.6);grp(()=>{RY(-.15);RZ(.05*Math.sin(T*5));hubble({T,door:1,mood:'dizzy'})});
  for(let i=0;i<5;i++){const a=T*3+i*TAU/5;glow([.55+Math.cos(a)*.7,.55+Math.sin(a)*.18,.6],.22,'#ffe27a',.9)}end3();post({vig:.5,tint:'rgba(120,140,255,.25)'})}
 if(k=='above'){bg2('#06081a','#1b3d7a');begin3({amb:[.28,.3,.4],L:[.6,.6,.5],Lc:[1.05,1,.95],rim:[.5,.75,1]});shot({e:[0,-6.5,12],t:[0,-3,0],f:44},{e:[0,-4.5,11],t:[0,-.5,0],f:44},q);
  earth3([0,-34,-4],30,T*.01+1.9);grp(()=>{T3(0,-34,-4);SC(31.2);D(SPH,{c:'#7fc4ff',mode:2,a:.7})});
  const hy=lp(-4.2,1.4,ez(u/d));grp(()=>{T3(0,hy,0);RZ(PI/2-.15);RX(.3);SC(.9);hubble({T,door:0,wings:cl((u-1)/1.5),face:0})});end3();
  for(let i=0;i<40;i++){const px=rnd(i*3)*1080,py=1350+rnd(i*7)*450,tw=.5+.5*Math.sin(T*8+i*3);x.fillStyle=`rgba(255,255,255,${.5*tw})`;x.beginPath();x.arc(px+Math.sin(T*6+i)*6,py,2+tw*2,0,TAU);x.fill()}post({vig:.45})}
 if(k=='mirror'){cleanRoom(T,{cam:()=>shot({e:[2.6,1.5,4.4],t:[0,1.7,-1.2],f:44},{e:[1.6,1.6,3.5],t:[-.2,1.7,-1.2],f:42},q),extra:()=>{
   grp(()=>{T3(0,1.75,-1.2);RX(PI/2-.12);mirror()});for(const s of[-1,1])box([s*1.3,.8,-1.25],[.16,1.6,.5],'#9aa3b0');box([0,.35,-1.25],[2.9,.2,.7],'#8a939f');
   // measuring tape 2.4 m
   const w=hitk(u,.5,.3,.12);if(w>0)grp(()=>{T3(0,.2,-.6);box([0,0,0],[2.4*Math.min(w,1.04),.06,.08],'#ffcf33',{ol:.01})});
   grp(()=>{T3(1.75,0,-.6);RY(-.6);person(C3.tech,u>.8?PZ2.point(T,1):PZ2.wait(T),T)})}});end3();post({vig:.35,tint:'rgba(170,210,255,.25)'});
   if(u>.6){const pA=proj([-1.2,.45,-.6]),pB=proj([1.2,.45,-.6]);x.setTransform(1,0,0,1,0,0);line2([pA[0],pA[1],pB[0],pB[1]],10,YE,8);txt('2.4 M',(pA[0]+pB[0])/2,pA[1]+90,90,YE,{st:16,s:back((u-.6)/.3)})}}
 if(k=='clean'){cleanRoom(T,{cam:()=>shot({e:[-1.2,3.6,5.6],t:[0,.9,-.8],f:44},{e:[-.6,3.2,4.8],t:[0,1,-.8],f:42},q),extra:()=>{
   grp(()=>{T3(0,.75,-.6);RY(T*.4);mirror()});cyl([0,0,-.6],1.1,.55,'#9aa3b0');
   for(const s of[-1,1])box([s*1.8,1.4,-.6],[.18,2.8,.18],'#c0c8d2');box([0,2.8,-.6],[3.8,.2,.25],'#c0c8d2');const px=.5*Math.sin(T*1.3);box([px,2.2,-.6],[.12,1.1,.12],'#7a8594');cyl([px,1.0,-.6],.35,.18,'#4a5260');
   grp(()=>{T3(-1.45,0,-1.5);RY(.85);person(C3.tech,PZ2.polish(T),T)});grp(()=>{T3(1.5,0,-1.4);RY(-.85);person(C3.tech2,PZ2.polish(T,2),T)});grp(()=>{T3(2.4,0,.6);RY(-1.2);person({...C3.tech,seed:8},PZ2.point(T,1),T)})}});end3();post({vig:.3,tint:'rgba(170,210,255,.2)'})}
 if(k=='launch'){const lift=Math.max(0,u-.3);const yy=.5*lift*lift*1.3;bg2('#4d8fe0','#cfe6ff');begin3({amb:[.62,.64,.7],L:[.6,.7,.5],Lc:[1.08,1.02,.92],fogC:[.75,.85,.98],fog0:14,fog1:60,gnd:[.45,.42,.38]});
  shot({e:[4.6,1.2,10],t:[0,3.2,0],f:46},{e:[4.2,1.0,9.2],t:[0,4.4+yy*.6,0],f:46},q,{shake:.06,T});ground(200,'#7d8a66');box([0,.2,0],[4,.4,4],'#9b978f');tower();
  smoke(T,cl(u/1.6));grp(()=>{T3(0,3+yy,0);stack({T,fire:1})});glow([0,.5+yy,0],4,'#ffb347',.9);end3();post({vig:.35,flash:u<.12?.6*(1-u/.12):0})}
 if(k=='bay'){spaceBg(7,T);begin3({amb:[.3,.32,.4],L:[.5,.9,.3],Lc:[1.08,1.02,.95],rim:[.5,.7,1]});shot({e:[3.2,4.8,3.6],t:[0,.6,0],f:44},{e:[2.8,4.2,3],t:[0,1,0],f:42},q);
  grp(()=>{T3(0,-22,-6);globe('tex_earth.jpg',18,T*.01+2.4,'#6ab8ff',.2)});grp(()=>{RX(-PI/2);SC(1.2);orbiter({bay:1})});
  const hk=ez(u/d);const hp=[0,lp(.35,2.0,hk),.2];bone([.4,.3,1],[.5,1.1+hk*.6,.8],.05,{c:'#e9ecef',ol:.012});bone([.5,1.1+hk*.6,.8],[0,hp[1]-.1,.2],.05,{c:'#e9ecef',ol:.012});
  grp(()=>{T3(...hp);RY(PI/2);SC(.55);hubble({T,door:0,wings:cl((u-.8)/.8),face:0})});end3();post({vig:.45})}
 const scrBlobs=(a)=>screenTexC('scr',1024,640,(q,W,H)=>{q.fillStyle='#03040a';q.fillRect(0,0,W,H);if(a>0){q.globalAlpha=a;q.drawImage(BLOBS,0,0);q.globalAlpha=1}else{q.fillStyle='#9fe7ff';q.font='74px A';q.textAlign='center';q.fillText('FIRST IMAGE',512,260);q.fillStyle=Math.sin(T*6)>0?'#ffd36b':'#7a6a3a';q.fillText('LOADING...',512,380);q.fillStyle='#16324a';q.fillRect(212,440,600,40);q.fillStyle='#58f29a';q.fillRect(212,440,600*cl((T-15.75)/2.2),40)}});
 const crowd=(mood,sh)=>()=>{for(let i=0;i<7;i++){const xx=-3+i*1,zz=(i%2?2.7:1.4)+rnd(i)*.2;grp(()=>{T3(xx,i%2?.25:0,zz);RY(PI+(rnd(i*3)-.5)*.5);person(crowdCh(i),mood(T,i),T)})}};
 if(k=='wait'){controlRoom(T,{scr:scrBlobs(0),cam:()=>shot({e:[2.4,3.4,8.2],t:[0,2.4,-2],f:46},{e:[1.6,3.3,7.4],t:[0,2.5,-2],f:44},q),people:crowd(PZ2.wait)});end3();post({vig:.6,beams:[[540,520,540,1300,380,600,'110,190,255',.12]]})}
 if(k=='screen'){controlRoom(T,{scr:scrBlobs(cl(u/.35)),cam:()=>shot({e:[0,3.4,1.2],t:[0,3.4,-3.3],f:44},{e:[0,3.4,.4],t:[0,3.4,-3.3],f:42},q)});end3();post({vig:.55});
  if(u>.4){x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,255,255,${.05*Math.sin(T*40)})`;x.fillRect(0,0,1080,1920);x.globalCompositeOperation='source-over'}}
 if(k=='shock'){controlRoom(T,{rows:[[1,2.3,.25]],scr:scrBlobs(1),cam:()=>shot({e:[.2,2.0,-1.9],t:[0,1.45,1.6],f:40},{e:[.05,1.95,-1.4],t:[0,1.5,1.6],f:38},q),people:()=>{grp(()=>{T3(-.5,0,1.45);RY(PI+.2);person(P3A,PZ2.shock(T),T)});grp(()=>{T3(.55,0,1.5);RY(PI-.2);person({...P3B,seed:2},PZ2.shock(T,1),T)});grp(()=>{T3(1.7,.25,3.2);RY(PI-.3);person(crowdCh(3),PZ2.shock(T,2),T)});grp(()=>{T3(-1.8,.25,3.3);RY(PI+.3);person(crowdCh(4),PZ2.shock(T,3),T)})},scrGlow:[1.1,1.25,1.6]});end3();post({vig:.55,beams:[[540,-200,540,1000,200,700,'150,190,255',.12]]})}
 if(k=='press'||k=='pressCU'){const CU=k=='pressCU';bg2('#1b2a52','#0e1630');const fl=(Math.sin(T*7.3)>.86||Math.sin(T*5.1+1)>.9)?1:0;
  begin3({amb:[.42,.42,.5],L:[.3,.6,.8],Lc:[1,.95,.88],gnd:[.15,.15,.2],pts:[{p:[1.5,2,3],c:[fl*1.2,fl*1.2,fl*1.2],r:7},{p:[0,3.5,1],c:[.35,.3,.2],r:6}]});
  if(CU)shot({e:[.35,1.85,2.3],t:[0,1.8,0],f:34},{e:[.25,1.85,1.9],t:[0,1.82,0],f:32},q);else shot({e:[-1.6,1.9,6.2],t:[0,1.5,0],f:44},{e:[-1.1,1.8,5.3],t:[0,1.5,0],f:42},q);
  ground(40,'#2a2f45');wall(-1.6,30,10,'#24407a');for(let i=-6;i<=6;i++)grp(()=>{T3(i*.5,2.5,-1.55);D(rbox(.12,5,.08,.04),{c:'#1d3567',ol:.0})});
  grp(()=>{T3(0,2.9,-1.5);SC(1.6,.5,1);D(QUAD,{t:texOnce('brief',512,160,(q)=>{q.fillStyle='#0f1b3a';q.fillRect(0,0,512,160);q.fillStyle='#fff';q.font='86px A';q.textAlign='center';q.fillText('PRESS BRIEFING',256,112)}),toon:0,e:.6})});
  box([0,.55,.55],[1.1,1.1,.6],'#6b4a2e',{r:.05});box([0,1.12,.45],[1.2,.06,.75],'#7d5836');for(let i=0;i<4;i++){const mx=[-.42,-.3,.3,.42][i];bone([mx*.7,1.15,.6],[mx,1.33+rnd(i)*.05,.8],.012,{c:'#222'});BALL([mx,1.35+rnd(i)*.05,.82],.04,{c:CROWD[i],ol:.01})}
  grp(()=>{T3(0,0,0);person(C3.boss,CU?{...PZ2.sweat(T),mood:u>.3?'worried':'sad'}:PZ2.talk(T),T)});
  if(!CU)for(let i=0;i<4;i++)grp(()=>{T3(-1.8+i*1.2,-.4,3.6+rnd(i)*.3);RY(PI+(rnd(i)-.5)*.3);person(crowdCh(i+2),{hr:[.05,.25,.32],hl:[-.05,.25,.32],mood:'smile'},T)});
  end3();post({vig:.55,flash:fl*.18});if(CU)for(let i=0;i<3;i++){const sy=((T*1.5+i*.33)%1);const sp=proj([.22+i*.03,2.25-sy*.3,.3]);x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(140,210,255,${1-sy})`;x.beginPath();x.ellipse(sp[0],sp[1],10,15,0,0,TAU);x.fill()}}
 if(k=='hunt'){const tp=[];warehouse(T,{pts:[],cam:()=>shot({e:[.3,1.6,4.8],t:[0,1.3,-2],f:46},{e:[.2,1.6,3.8],t:[0,1.3,-2.5],f:44},q),extra:()=>{const w=u*.6;grp(()=>{T3(-.7,0,-.2-w);RY(PI+.15);person(C3.inv,{...PZ2.torch(T,0,.05),fl:[0,.06*Math.max(0,Math.sin(T*6)),.1*Math.sin(T*6)],fr:[0,.06*Math.max(0,-Math.sin(T*6)),-.1*Math.sin(T*6)]},T)});grp(()=>{T3(.8,0,.3-w);RY(PI-.25);person(C3.inv2,{...PZ2.torch(T,2,.1),fl:[0,.06*Math.max(0,Math.sin(T*6+1)),.1*Math.sin(T*6+1)],fr:[0,.06*Math.max(0,-Math.sin(T*6+1)),-.1*Math.sin(T*6+1)]},T)})}});
  const tps=TORCH.map(proj);end3();post({vig:.65,beams:tps.map((p,i)=>[p[0],p[1],p[0]+(i?-160:140),p[1]-420+Math.sin(T+i)*60,14,170,'255,236,190',.38]),motes:[60,T,'255,240,210']})}
 if(k=='tool'||k=='toolCU'){const CU=k=='toolCU';const off=CU?1:cl((u-.75)/.9);warehouse(T,{pts:[{p:[.3,1.8,1.2],c:[.9,.8,.6],r:4.5}],cam:()=>CU?shot({e:[.9,.9,1.6],t:[0,1.9,0],f:40},{e:[.7,1.0,1.3],t:[0,2.0,0],f:38},q):shot({e:[2.2,1.8,4.4],t:[0,1.5,0],f:44},{e:[1.6,1.7,3.6],t:[0,1.5,0],f:42},q),extra:()=>{
   grp(()=>{T3(0,0,0);nullTool({T,dust:.9,hatch:0});sheet(off,T)});
   grp(()=>{T3(-1.1,0,1.2);RY(PI*.75);person(C3.inv,CU?PZ2.torch(T,0,.35):off<.5?{hr:[.25,.25,.4],hl:[.15,.2,.4],mood:'think',pitch:.1}:PZ2.torch(T,0,.25),T)});if(!CU)grp(()=>{T3(1.6,0,.9);RY(-PI*.6);person(C3.inv2,PZ2.torch(T,1,.3),T)})}});
  const tps=TORCH.map(proj);end3();const tg=proj([0,1.6,0]);post({vig:.65,beams:tps.map(p=>[p[0],p[1],tg[0],tg[1],12,160,'255,236,190',.34]),motes:[CU?110:60,T,'255,240,210']})}
 if(k=='inside'||k=='tail'){const tail=k=='tail';const uu=tail?d+u:u,qq=ez(cl(uu/3.4));warehouse(T,{pts:[{p:[.2,1.8,.9],c:[1,.9,.65],r:3}],cam:()=>shot({e:[.1,2.0,3.0],t:[.15,1.7,.3],f:42},{e:[-.3,1.85,1.75],t:[.18,1.7,.3],f:36},qq),extra:()=>{
   grp(()=>{nullTool({T,hatch:hitk(uu,.2,.5,.1),glint:cl((uu-1.9)/.3),label:0,washers:1})});grp(()=>{T3(.62,0,.95);RY(-PI*.82);person(C3.inv,{...PZ2.torch(T,0,.15),mood:uu>1.9?'shock':'wide',pitch:.18},T)})}});
  const tps=TORCH.map(proj);end3();const tg=proj([0,1.7,.35]);post({vig:.75,beams:tps.map(p=>[p[0],p[1],tg[0],tg[1],10,120,'255,236,190',.38]),motes:[80,T,'255,240,210']});
  if(tail){x.fillStyle=`rgba(0,0,0,${cl(u/.35)*.75})`;x.fillRect(0,0,1080,1920);partPill(T,34.75,'PART 2 TONIGHT')}}
}
function draw(T){drawScene(T);cutFlash(S,T);cap2(CAP,T);title2('HOW HUBBLE WENT BLURRY','PART 1')}
window.ready=load(['tex_earth.jpg']).then(async()=>{mkTex();CAP=await (await fetch('vo14.json')).json();return 'ok'});
