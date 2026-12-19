const DUR=27.4;
const S=[[0,'ctrl'],[3.0,'nosig'],[4.8,'plan'],[7.8,'act'],[11.8,'gauge'],[15.0,'heat'],[17.6,'boom'],[19.2,'sadA'],[20.8,'sadB'],[22.4,'both'],[24.0,'end']];
const CAP=[[0,1.5,'NASA waited for its spaceship'],[1.5,3.0,'to come out from behind Mars.'],[3.0,4.8,'It ^never^ did.'],[4.8,6.3,'It was meant to pass'],[6.3,7.8,'high above the Martian air.'],[7.8,9.2,'But those too-small numbers'],[9.2,10.6,'had pulled it lower...'],[10.6,11.8,'...and ^lower.^'],[11.8,13.4,'It needed to stay above ^80 km.^'],[13.4,15.0,'It came within ^57.^'],[15.0,16.3,'At that speed,'],[16.3,17.6,'even thin air hits like a wall.'],[17.6,19.2,'It ^burned up.^'],[19.2,20.8,'One team used pounds.'],[20.8,22.4,'The other used metric.'],[22.4,24.0,'Nobody ^checked.^']];
const bg=(a,b)=>{const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,1080,1920)};
const orbit=(c,r,a,h)=>[c[0]+Math.sin(a)*r,c[1]+h,c[2]+Math.cos(a)*r];
let FLOOR,BLUE,BIG;
function lab(T){ground(60,'#aab3c4',tex(FLOOR));wall(-4.5,40,12,'#d5dde9');for(const px of[-3.2,3.2])grp(()=>{T3(px,3.2,-4.45);SC(2.2,1.5,1);D(QUAD,{t:tex(BLUE)})});grp(()=>{T3(0,.55,-.8);D(rbox(1.5,1.1,1.3,.08),{c:'#5d6676',ol:.03})})}
function ctrl(T,o){bg('#12204a','#0a1230');begin3({amb:[.5,.52,.62],fogC:[.05,.08,.2],fog0:10,fog1:30});camera(o.eye,o.tgt,44);ground(60,'#1b2648');wall(-3.2,40,14,'#16224a');
 const bq=BIG.getContext('2d');bq.fillStyle='#0f2a3d';bq.fillRect(0,0,1024,600);bq.textAlign='center';bq.fillStyle='#9fe7ff';bq.font='92px A';bq.fillText('MARS CLIMATE ORBITER',512,150);bq.font='80px A';bq.fillText('SIGNAL',512,290);bq.fillStyle='#08131c';bq.fillRect(150,350,724,130);const bl=Math.sin(T*6)>0;bq.font='90px A';bq.fillStyle=o.nosig?(bl?'#ff4b4b':'#7a2a2a'):(bl?'#ffd36b':'#7a6a3a');bq.fillText(o.nosig?'NO SIGNAL':'WAITING...',512,450);if(o.nosig){bq.strokeStyle='#4dff9a';bq.lineWidth=8;bq.beginPath();bq.moveTo(80,545);bq.lineTo(944,545);bq.stroke()}
 grp(()=>{T3(0,3.6,-3.1);D(rbox(5.2,3.2,.16,.06),{c:'#0b0f1e',ol:.04});T3(0,0,.09);SC(4.8,2.8,1);D(QUAD,{t:tex(BIG,true),toon:0,e:1})});
 grp(()=>{T3(3.7,4.6,-3.1);RX(PI/2);SC(.6,.08,.6);D(CYL,{c:'#f4f1e6',ol:.03})});grp(()=>{T3(3.7,4.6,-3.0);RZ(-T*3);bone([0,0,0],[0,.45,0],.03,{c:'#111'})});grp(()=>{T3(3.7,4.6,-3.0);RZ(-T*.25-1);bone([0,0,0],[0,.3,0],.04,{c:'#111'})});
 grp(()=>{T3(-.95,0,0);RY(.15);person(P3A,o.pa,T)});grp(()=>{T3(.95,0,0);RY(-.15);person(P3B,o.pb,T)});
 grp(()=>{T3(0,.5,1.1);D(rbox(5.8,1.0,1.0,.08),{c:'#2a3550',ol:.04})});for(let i=0;i<5;i++)grp(()=>{T3(-2.2+i*1.1,1.03,1.05);RX(-.9);SC(.8,.45,1);D(QUAD,{c:i%2?'#1fa2c4':'#16324a',toon:0,e:.9})});end3()}
const MC=[0,-10,0],MR=9,ORB=13;
const ptA=u=>{const a=lp(2.02,.98,u),r=ORB-(ORB-MR-.45)*Math.pow(u,1.35);return[MC[0]+Math.cos(a)*r,MC[1]+Math.sin(a)*r,0]};
const ptP=a=>[MC[0]+Math.cos(a)*ORB,MC[1]+Math.sin(a)*ORB,0];
function paths(T,u,act){for(let i=0;i<40;i++){if(i%2)continue;const a0=lp(2.6,.45,i/40),a1=lp(2.6,.45,(i+1)/40);bone(ptP(a0),ptP(a1),.09,{c:'#ffe14a',e:1})}
 if(act){const n=Math.max(1,Math.round(u*40));for(let i=0;i<n;i++)bone(ptA(i/40),ptA(Math.min(u,(i+1)/40)),.11,{c:'#ff4b4b',e:1})}}
function draw(T){const si=S.reduce((a,s,i)=>T>=s[0]?i:a,0),k=S[si][1],u=T-S[si][0],d=(S[si+1]?S[si+1][0]:DUR)-S[si][0],q=ez(u/d);x.setTransform(1,0,0,1,0,0);
 if(k=='ctrl')ctrl(T,{eye:[lp(.6,0,q),2.5,lp(8.4,7.4,q)],tgt:[0,2.3,0],pa:PZ.look(T),pb:PZ.look(T+2)});
 if(k=='nosig')ctrl(T,{eye:[0,2.6,lp(5.6,5.1,q)],tgt:[0,2.6,-1],nosig:1,pa:PZ.worry(T),pb:PZ.worry(T+1)});
 if(k=='plan'||k=='act'){space(9);begin3({amb:[.32,.32,.42],L:[-.7,.6,.5]});camera([0,lp(0,.3,q),lp(30,28,q)],[0,-1,0],46);grp(()=>{T3(...MC);globe('tex_mars.jpg',MR,T*.02,'#ff8a50',.2)});grp(()=>{T3(...MC);SC(MR+.7);D(SPH,{c:'#ff9a60',mode:2,a:.6})});
  const uu=k=='plan'?q*.35:q;paths(T,uu,k=='act');const pp=k=='plan'?ptP(lp(2.02,1.8,q)):ptA(uu);grp(()=>{T3(...pp);RZ(Math.atan2(pp[1]-MC[1],pp[0]-MC[0])-PI/2);RY(.5);SC(1.3);probe3({T,mood:k=='act'&&uu>.5?'worried':'happy'})});end3();
  const L1=proj(ptP(1.57));txt('PLANNED',L1[0],L1[1]-60,64,YE,{st:14});if(k=='act'&&uu>.6){const L2=proj(ptA(.62));txt('ACTUAL',L2[0]-150,L2[1]+40,62,'#ff6b6b',{st:14,a:cl((uu-.6)/.15)})}const L3=proj([5.5,-1.2,0]);txt('AIR',L3[0],L3[1],56,'#ffd2b8',{st:12})}
 if(k=='gauge'){space(5);begin3({amb:[.32,.32,.42],L:[-.7,.6,.5]});camera([1.5,1.2,7],[1.2,.2,0],46);grp(()=>{T3(1,-13.5,-4);globe('tex_mars.jpg',12,T*.02,'#ff8a50',.1)});grp(()=>{T3(1.6,lp(1.6,.6,ez(u/d)),0);RZ(-.35);RY(.4);SC(.8);probe3({T,mood:'worried'})});
  const hot=cl((u-1.6)/1.6)*.5;if(hot>0)grp(()=>{T3(1.6,lp(1.6,.6,ez(u/d)),0);SC(1.4);D(SPH,{c:'#ff8a3a',mode:2,a:hot})});end3();
  fillO(()=>x.roundRect(120,420,170,880,20),'#0b0f1e',10);const Y=v=>lp(1260,460,v/250);for(let v=0;v<=250;v+=25){x.fillStyle='#9fe7ff';x.fillRect(150,Y(v)-2,v%50?30:56,4);if(v%50==0)txt(String(v),330,Y(v)+14,40,'#9fe7ff',{al:'left'})}
  line2([110,Y(80),420,Y(80)],8,'#ff4b4b',6);txt('SAFE LIMIT',440,Y(80)-8,44,'#ff6b6b',{al:'left',st:10});const alt=u<1.2?lp(170,80,ez(u/1.2)):lp(80,57,ez((u-1.4)/.6));circ(205,Y(alt),26,YE,7);txt(Math.round(alt)+' KM',205,380,80,alt<80?'#ff4b4b':YE,{st:14})}
 if(k=='heat'){space(5);x.fillStyle=`rgba(255,120,40,${.15+.3*q})`;x.fillRect(0,0,1080,1920);begin3({amb:[.45,.38,.35],L:[-.6,.5,.6]});const sk=.03+.1*q;camera([Math.sin(T*97)*sk,.2+Math.cos(T*83)*sk,lp(5.6,4.8,q)],[0,0,0],46);
  grp(()=>{RZ(-.6+.05*Math.sin(T*40));RY(.35);probe3({T,mood:'scared'})});grp(()=>{SC(lp(1.6,2.2,q));D(SPH,{c:'#ff8a3a',mode:2,a:lp(.6,1,q)})});
  for(let i=0;i<34;i++){const p=(T*1.8+rnd(i))%1,sx=(rnd(i*7)-.5)*5,sz=(rnd(i*3)-.5)*3;const a=[sx+3-p*7,-3+p*7,sz],b=v3.add(a,[.7,-.7,0]);bone(a,b,.03+rnd(i)*.05,{c:i%2?'#ffd27a':'#ff7a2f',e:1})}end3()}
 if(k=='boom'){space(5);const r=lp(60,620,out(u/.9)),fa=cl(1.25-u/1.3);const g=x.createRadialGradient(540,960,0,540,960,r);g.addColorStop(0,`rgba(255,255,230,${fa})`);g.addColorStop(.35,`rgba(255,200,80,${.95*fa})`);g.addColorStop(.7,`rgba(255,90,30,${.6*fa})`);g.addColorStop(1,'rgba(120,20,10,0)');x.fillStyle=g;x.beginPath();x.arc(540,960,r,0,TAU);x.fill();
  begin3({amb:[.5,.45,.4]});const sk=.4*Math.exp(-u*3);camera([Math.sin(T*97)*sk,Math.cos(T*83)*sk,8],[0,0,0],46);
  for(let i=0;i<16;i++){const dir=v3.norm([rnd(i)-.5,rnd(i*3)-.5,rnd(i*5)-.5]),p=v3.mul(dir,(2+rnd(i*7)*4)*u);grp(()=>{T3(...p);RX(u*6*rnd(i*9));RY(u*5*rnd(i*11));D(rbox(.35,.25,.3,.04),{c:i%3?'#e8b23a':'#21409e',ol:.02})})}end3();
  if(u<.15){x.fillStyle=`rgba(255,255,255,${1-u/.15})`;x.fillRect(0,0,1080,1920)}}
 if(k=='sadA'||k=='sadB'){const A=k=='sadA';bg(A?'#f2e3c8':'#dcefe2',A?'#e2cba4':'#b9d9c4');begin3({amb:[.6,.58,.55],fogC:A?[.95,.89,.78]:[.86,.94,.89],fog0:12,fog1:30});camera([lp(.6,.3,q),1.6,lp(4.9,4.3,q)],[0,1.85,-.5],42);
  ground(40,A?'#c9a77a':'#8fb39c');wall(-2.2,30,10,A?'#f2e3c8':'#dcefe2');grp(()=>{T3(0,2.75,-2.1);D(rbox(3.4,2.3,.12,.04),{c:'#8a5a2b',ol:.03})});grp(()=>{T3(0,2.75,-2.03);SC(3.1,2.0,1);D(QUAD,{t:A?boardTex('POUNDS','#ffe14a','lbf · s','#22303a'):boardTex('METRIC','#7dffb0','N · s','#1d3a2c'),toon:0,e:.6})});
  person(A?P3A:P3B,PZ.sad(T),T);end3()}
 if(k=='both'){bg('#d5dde9','#aab3c4');begin3({amb:[.6,.6,.66],fogC:[.84,.87,.92],fog0:14,fog1:40});camera(orbit([0,1.3,-.2],lp(7.4,6.6,q),0,1.2),[0,1.4,-.2],44);lab(T);grp(()=>{T3(-1.2,0,.3);RY(.5);person(P3A,{...PZ.sad(T),yaw2:.4},T)});grp(()=>{T3(1.2,0,.3);RY(-.5);person(P3B,{...PZ.sad(T),yaw2:-.4},T)});end3()}
 if(k=='end'){space(8);begin3({amb:[.3,.3,.4],L:[-.8,.5,.4]});camera([0,2,26],[0,-1,0],42);grp(()=>{T3(0,-9,0);globe('tex_mars.jpg',9,T*.05,'#ff8a50',.2)});end3();const uu=T-24;
  txt('$125 MILLION',540,560,200,YE,{st:28,s:back(uu/.3),max:990});txt('LOST TO ONE MISSING CONVERSION',540,720,78,IV,{st:16,s:back((uu-.2)/.3),max:980});txt('FOLLOW FOR MORE SPACE STORIES',540,830,58,IV,{st:13,s:back((uu-.4)/.3),max:980});fillO(()=>x.roundRect(290,930,500,100,50),'#f4f1e6',8);txt('1 lbf = 4.45 N',540,1005,62,INK)}
 cutFlash(S,T);if(k!='end'){capLine(CAP,T);topTitle('HOW NASA LOST A SPACESHIP','PART 2')}}
window.ready=load(['tex_mars.jpg','tex_earth.jpg']).then(()=>{FLOOR=GRIDF('#b4bccb','#98a1b3',16);BLUE=(()=>{const cv=mkCanvas(512,350),q=cv.getContext('2d');q.fillStyle='#2b5fbf';q.fillRect(0,0,512,350);q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=5;q.strokeRect(30,30,452,290);q.beginPath();q.arc(256,175,80,0,TAU);q.moveTo(100,175);q.lineTo(412,175);q.stroke();return cv})();BIG=mkCanvas(1024,600);return 'ok'});
