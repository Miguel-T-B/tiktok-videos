const DUR=33.8;
const S=[[0,'ws'],[3.2,'dA'],[5.2,'dB'],[7.0,'hs'],[8.6,'pad'],[11.4,'launch'],[13.6,'cruise'],[16.6,'num'],[20.0,'mars'],[22.4,'fire'],[24.2,'behind'],[26.2,'ctrl'],[29.6,'close'],[31.4,'end']];
const CAP=[[0,1.5,'In ^1998^, two teams'],[1.5,3.2,'built a spaceship together.'],[3.2,4.3,'One team did its math'],[4.3,5.2,'in ^POUNDS.^'],[5.2,6.2,'The other team'],[6.2,7.0,'used ^METRIC.^'],[7.0,8.6,'Nobody noticed.'],[8.6,10.0,'It was the first weather satellite'],[10.0,11.4,'for another planet.'],[11.4,13.6,'It launched in December 1998...'],[13.6,15.0,'...and flew toward Mars'],[15.0,16.6,'for ^nine months.^'],[16.6,17.8,'But every thruster number'],[17.8,18.8,'one team sent'],[18.8,20.0,'was ^4.45 TIMES^ too small.'],[20.0,21.3,'On September 23, 1999,'],[21.3,22.4,'it reached Mars.'],[22.4,24.2,'It fired its engine...'],[24.2,26.2,'...and slipped behind the planet.'],[26.2,27.9,'Mission control waited'],[27.9,29.6,'for it to come back out.'],[29.6,31.4,'And ^waited.^']];
const bg=(a,b)=>{const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,1080,1920)};
const orbit=(c,r,a,h)=>[c[0]+Math.sin(a)*r,c[1]+h,c[2]+Math.cos(a)*r];
let FLOOR,WALLT,BLUE,MON,BIG;
function lab(T,o={}){ground(60,'#aab3c4',tex(FLOOR));wall(-4.5,40,12,'#d5dde9');for(const px of[-3.2,3.2])grp(()=>{T3(px,3.2,-4.45);SC(2.2,1.5,1);D(QUAD,{t:tex(BLUE)})});
 grp(()=>{T3(0,.55,-.8);D(rbox(1.5,1.1,1.3,.08),{c:'#5d6676',ol:.03})});if(!o.noProbe)grp(()=>{T3(0,2.15,-.8);RY(.25+.08*Math.sin(T*.8));SC(.9);probe3({T,mood:o.mood||'happy'})});
 if(o.sparks)for(let k=0;k<14;k++){const u=(T*2.5+k/14)%1;BALL([.6+u*1.2*Math.cos(k*2.1),2.6+u*1.4-u*u*3,-.3+u*.8*Math.sin(k*1.3)],.035*(1-u)+.01,{c:k%2?'#ffe27a':'#ff9f45',e:1})}}
function draw(T){const si=S.reduce((a,s,i)=>T>=s[0]?i:a,0),k=S[si][1],u=T-S[si][0],d=(S[si+1]?S[si+1][0]:DUR)-S[si][0],q=ez(u/d);x.setTransform(1,0,0,1,0,0);
 if(k=='ws'||k=='hs'){bg('#d5dde9','#aab3c4');begin3({amb:[.6,.6,.66],fogC:[.84,.87,.92],fog0:14,fog1:40});
  if(k=='ws'){camera(orbit([0,1.5,-.4],10.5,lp(-.42,.1,q),1.7),[0,1.55,-.4],46);lab(T,{sparks:1});grp(()=>{T3(-1.7,0,.4);RY(.55);person(P3A,PZ.work(T),T)});grp(()=>{T3(1.7,0,.4);RY(-.55);person(P3B,PZ.work(T+.4),T)})}
  else{camera(orbit([0,1.2,.6],lp(5.6,4.6,q),.15,.6),[0,1.2,.5],44);lab(T);grp(()=>{T3(-.62,0,.6);RY(1.2);person(P3A,PZ.shake(T,1),T)});grp(()=>{T3(.62,0,.6);RY(-1.2);person(P3B,PZ.shake(T,1),T)})}end3()}
 if(k=='dA'||k=='dB'){const A=k=='dA';bg(A?'#f2e3c8':'#dcefe2',A?'#e2cba4':'#b9d9c4');begin3({amb:[.6,.58,.55],fogC:A?[.95,.89,.78]:[.86,.94,.89],fog0:12,fog1:30});camera([lp(.9,.5,q),1.45,lp(4.4,3.6,q)],[0,1.55,-.5],40);
  ground(40,A?'#c9a77a':'#8fb39c');wall(-2.2,30,10,A?'#f2e3c8':'#dcefe2');grp(()=>{T3(0,2.75,-2.1);D(rbox(3.4,2.3,.12,.04),{c:'#8a5a2b',ol:.03})});grp(()=>{T3(0,2.75,-2.03);SC(3.1,2.0,1);D(QUAD,{t:A?boardTex('POUNDS','#ffe14a','lbf · s','#22303a'):boardTex('METRIC','#7dffb0','N · s','#1d3a2c'),toon:0,e:.6})});
  grp(()=>{T3(A?-.2:0,0,0);person(A?P3A:P3B,A?PZ.point(T):PZ.proud(T),T)});end3()}
 if(k=='pad'||k=='launch'){const L=k=='launch'?u:0,up=L>.5?Math.pow(L-.5,2)*5:0,sk=k=='launch'?.25*Math.min(1,L*2)*Math.exp(-Math.max(0,L-1.4)):0;bg('#3f7fe0','#ffd2a8');begin3({amb:[.62,.6,.62],L:[-.6,.7,.5],fogC:[1,.82,.66],fog0:30,fog1:140});
  const j=[Math.sin(T*97)*sk,Math.cos(T*83)*sk,0];if(k=='pad')camera(v3.add(orbit([0,5,0],18,lp(.55,.25,q),-2.5),j),[0,6.5,0],42);else camera(v3.add([8,3,27],j),[0,7.5+up,0],46);
  ground(400,'#7f8f66');grp(()=>{T3(0,.15,0);D(rbox(9,.3,9,.1),{c:'#9aa0ad',ol:.04})});
  for(const zx of[-4.2,-6.2])grp(()=>{T3(zx,8,-1);D(rbox(.45,16,.45,.05),{c:'#d6343b',ol:.04})});for(let i=0;i<8;i++)bone([-4.2,1+i*1.9,-1],[-6.2,2.9+i*1.9,-1],.07,{c:'#b02a2a'});bone([-4.2,9,-1],[-.9,9,-.3],.12,{c:'#d6343b',ol:.03});
  grp(()=>{T3(0,.3+up,0);grp(()=>{T3(0,.2,0);SC(.9,11,.9);D(CYL,{c:'#f4f6fa',ol:.05})});grp(()=>{T3(0,7.6,0);SC(.92,.8,.92);D(CYL,{c:'#2b2d3a'})});grp(()=>{T3(0,11.2,0);SC(.9,2.6,.9);D(CONE,{c:'#e8b23a',ol:.05})});
   for(let i=0;i<4;i++)grp(()=>{RY(i*PI/2+.6);T3(0,1.2,.95);D(rbox(.12,2,1.2,.04),{c:'#d6343b',ol:.03})});grp(()=>{T3(0,-.3,0);SC(.6,.5,.6);D(cylG(1,.7,32),{c:'#4a4d57',ol:.03})});
   if(k=='launch'){const f=.85+.25*Math.sin(T*50);grp(()=>{T3(0,-.3,0);RX(PI);SC(.75,5*f,.75);D(CONE,{c:'#ff7a1a',e:1})});grp(()=>{T3(0,-.3,0);RX(PI);SC(.45,3.4*f,.45);D(CONE,{c:'#ffe27a',e:1})})}});
  if(k=='launch')for(let i=0;i<40;i++){const a=rnd(i)*TAU,sp=2+rnd(i*3)*5,t=(L*.9+rnd(i*7)*.6);const r=.8+t*1.6+rnd(i)*.8;BALL([Math.cos(a)*sp*t*1.6,.6+rnd(i*5)*2*t,Math.sin(a)*sp*t*1.6],r,{c:'#f2f2f5'})}
  end3()}
 if(k=='cruise'){space(4);begin3({amb:[.35,.35,.45],L:[-1,.4,.6]});camera([2.6,1.1,6.2],[0,.1,0],40);grp(()=>{T3(-6,3.4,lp(-18,-55,q));globe('tex_earth.jpg',3,T*.1,'#6fb6ff')});grp(()=>{T3(lp(6,4.6,q),-2.4,lp(-60,-16,q));globe('tex_mars.jpg',4,T*.05,'#ff8a50')});grp(()=>{RY(-.5+.1*Math.sin(T*.7));RZ(.08*Math.sin(T));probe3({T,mood:'happy'})});end3();
  const mo=Math.min(9,1+Math.floor(q*9.2));fillO(()=>x.roundRect(380,330,320,120,18),'#f4f1e6',8);txt('MONTH '+mo,540,415,72,INK)}
 if(k=='num'){bg('#20263a','#141826');begin3({amb:[.55,.55,.62],fogC:[.08,.09,.14],fog0:8,fog1:24});camera([.45,2.1,lp(5.4,4.7,q)],[.4,1.45,-.3],46);ground(40,'#2a3550');wall(-2.5,30,10,'#232a40');
  const mq=MON.getContext('2d');mq.fillStyle='#0f2a3d';mq.fillRect(0,0,1024,640);mq.textAlign='center';mq.fillStyle='#9fe7ff';mq.font='80px A';mq.fillText('THRUSTER DATA',512,140);const v=(12.5+Math.floor(u*7)%5).toFixed(1);mq.fillStyle='#ffe14a';mq.font='150px A';mq.fillText(v+' lbf·s',512,340);mq.fillStyle='#ff7a7a';mq.font='84px A';mq.fillText('READ AS: '+v+' N·s',512,500);
  grp(()=>{T3(0,0,-.75);person(P3A,PZ.type(T),T)});grp(()=>{T3(0,.42,.1);D(rbox(2.6,.84,1.0,.06),{c:'#3a4560',ol:.03})});grp(()=>{T3(0,.86,.05);D(rbox(.9,.05,.32,.02),{c:'#1c1d24'})});
  grp(()=>{T3(.8,1.55,-.1);RY(-.2);D(rbox(1.25,.85,.08,.04),{c:'#0b0f1e',ol:.03});T3(0,0,.045);SC(1.12,.72,1);D(QUAD,{t:tex(MON,true),toon:0,e:1})});grp(()=>{T3(.8,.9,-.1);SC(.06,.3,.06);D(CYL,{c:'#0b0f1e'})});end3();
  if(u>2.2){const a=ez((u-2.2)/.3);x.globalAlpha=a;fillO(()=>x.roundRect(250,560,580,170,24),'#ff4b4b',10);txt('x 4.45',540,680,120,IV,{st:16,s:back((u-2.2)/.3)});x.globalAlpha=1}}
 if(['mars','fire','behind','end'].includes(k)){space(k=='end'?8:6);begin3({amb:[.3,.3,.4],L:[-.8,.5,.4]});
  if(k=='mars'){const pp=v3.lerp([5,10.5,7],[1.8,8.9,3.2],q);camera(v3.add(pp,[3.4,1.8,7]),v3.add(pp,[-1,-2.4,-3]),44);globe('tex_mars.jpg',8,T*.03,'#ff8a50',.2);grp(()=>{T3(...pp);RY(-.9);RX(.25);SC(.5);probe3({T,mood:'happy'})})}
  if(k=='fire'){const pp=[1.8,8.9,3.2];camera(v3.add(pp,[2.3+Math.sin(T*90)*.02,.7,3.2]),v3.add(pp,[0,-.3,0]),42);globe('tex_mars.jpg',8,T*.03,'#ff8a50',.2);grp(()=>{T3(...pp);RY(-.9);RX(.25);SC(.5);probe3({T,mood:'happy',flame:ez(u/.3)})})}
  if(k=='behind'){camera([-2,3,30],[0,1,0],42);grp(()=>{T3(3,-3,0);globe('tex_mars.jpg',8,T*.03,'#ff8a50',.2)});const pp=v3.lerp([-7,8,6],[2,1,-9],ez(u/1.7));grp(()=>{T3(...pp);RY(-1.1);SC(.9);probe3({T,mood:'happy',flame:.6})})}
  if(k=='end'){camera([0,2,26],[0,-1,0],42);grp(()=>{T3(0,-9,0);globe('tex_mars.jpg',9,T*.05,'#ff8a50',.2)})}
  end3();if(k=='end'){const uu=T-31.4;txt('PART 2',540,560,200,YE,{st:28,s:back(uu/.3)});txt('FOLLOW TO SEE WHAT HAPPENED',540,720,78,IV,{st:16,s:back((uu-.2)/.3),max:980});x.globalAlpha=.85;txt('?',860,1060,240,IV,{st:24,s:1+.05*Math.sin(T*5)});x.globalAlpha=1}}
 if(k=='ctrl'||k=='close'){bg('#12204a','#0a1230');begin3({amb:[.5,.52,.62],fogC:[.05,.08,.2],fog0:10,fog1:30});
  if(k=='ctrl')camera([lp(.6,0,q),2.5,lp(8.4,7.4,q)],[0,2.3,0],44);else camera([.9,1.75,lp(2.2,1.9,q)],[.95,1.55,0],40);
  ground(60,'#1b2648');wall(-3.2,40,14,'#16224a');const bq=BIG.getContext('2d');bq.fillStyle='#0f2a3d';bq.fillRect(0,0,1024,600);bq.textAlign='center';bq.fillStyle='#9fe7ff';bq.font='92px A';bq.fillText('MARS CLIMATE ORBITER',512,150);bq.font='80px A';bq.fillText('SIGNAL',512,290);bq.fillStyle='#08131c';bq.fillRect(150,350,724,130);bq.fillStyle=Math.sin(T*6)>0?'#ffd36b':'#7a6a3a';bq.font='90px A';bq.fillText('WAITING...',512,450);
  grp(()=>{T3(0,3.6,-3.1);D(rbox(5.2,3.2,.16,.06),{c:'#0b0f1e',ol:.04});T3(0,0,.09);SC(4.8,2.8,1);D(QUAD,{t:tex(BIG,true),toon:0,e:1})});
  grp(()=>{T3(3.7,4.6,-3.1);RX(PI/2);SC(.6,.08,.6);D(CYL,{c:'#f4f1e6',ol:.03})});grp(()=>{T3(3.7,4.6,-3.0);RZ(-T*3);bone([0,0,0],[0,.45,0],.03,{c:'#111'})});grp(()=>{T3(3.7,4.6,-3.0);RZ(-T*.25-1);bone([0,0,0],[0,.3,0],.04,{c:'#111'})});
  grp(()=>{T3(-.95,0,0);RY(.15);person(P3A,PZ.look(T),T)});grp(()=>{T3(.95,0,0);RY(-.15);person(P3B,k=='close'?{...PZ.worry(T),look:0}:PZ.look(T+1),T)});
  grp(()=>{T3(0,.5,1.1);D(rbox(5.8,1.0,1.0,.08),{c:'#2a3550',ol:.04})});for(let i=0;i<5;i++)grp(()=>{T3(-2.2+i*1.1,1.03,1.05);RX(-.9);SC(.8,.45,1);D(QUAD,{c:i%2?'#1fa2c4':'#16324a',toon:0,e:.9})});
  if(k=='close'){const qq=(u*1.4)%1;BALL([1.2,2.05-qq*.25,.32],.045,{c:'#7fd0ff',e:.3})}end3()}
 cutFlash(S,T);if(k!='end'){capLine(CAP,T);topTitle('HOW NASA LOST A SPACESHIP','PART 1')}}
window.ready=load(['tex_mars.jpg','tex_earth.jpg']).then(()=>{FLOOR=GRIDF('#b4bccb','#98a1b3',16);BLUE=(()=>{const cv=mkCanvas(512,350),q=cv.getContext('2d');q.fillStyle='#2b5fbf';q.fillRect(0,0,512,350);q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=5;q.strokeRect(30,30,452,290);q.beginPath();q.arc(256,175,80,0,TAU);q.moveTo(100,175);q.lineTo(412,175);q.stroke();return cv})();MON=mkCanvas(1024,640);BIG=mkCanvas(1024,600);return 'ok'});
