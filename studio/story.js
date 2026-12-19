const ENGA={skin:'#f1c4a0',top:'#3e7be0',pants:'#2b2d3a',legc:'#2b2d3a',shoe:'#1c1d24',short:true,tw:78,th:96,
 head(R,p){scallopCap(R,'#6b3f22',-.35,5,.15);face(p);x.lineWidth=4.5;x.strokeStyle=INK;for(const s of[-1,1]){x.beginPath();x.arc(s*18,-4,14,0,TAU);x.stroke()}x.beginPath();x.moveTo(-4,-6);x.lineTo(4,-6);x.stroke()}};
const ENGB={skin:'#9c6644',top:'#2fa36b',pants:'#38405a',legc:'#38405a',shoe:'#1c1d24',short:true,tw:78,th:96,
 hairBack(R){circ(0,-6,R+12,'#1d1410',8)},
 head(R,p){fillO(()=>{x.arc(0,-4,R+4,PI*1.0,PI*2.0);x.closePath()},'#1d1410');face(p);x.lineWidth=7;x.strokeStyle='#2b2d3a';x.beginPath();x.arc(0,0,R+8,PI*1.08,PI*1.92);x.stroke();ell(-R-6,6,9,16,0,'#2b2d3a',6);line2([-R-6,18,-26,34],4,'#2b2d3a',4);circ(-24,34,6,'#2b2d3a',4)}};
const PS={
 work:T=>({hr:[34,24-46*Math.abs(Math.sin(T*7))],hl:[14,62],mouth:'smile',eyes:'open',tilt:.06*Math.sin(T*7)}),
 point:T=>({hr:[66,-56+4*Math.sin(T*6)],hl:[24,62],mouth:'open',eyes:'open',tilt:.08}),
 proud:T=>({hl:[24,62],hr:[-24,62],mouth:'smile',eyes:'happy',tilt:.08+.03*Math.sin(T*3)}),
 type:T=>({hl:[42,34+6*Math.sin(T*18)],hr:[-42,34+6*Math.sin(T*18+2)],mouth:'flat',eyes:'open',look:0,tilt:.05}),
 shakeL:T=>({hr:[64,30+10*Math.sin(T*12)],hl:[-6,84],mouth:'open',eyes:'happy'}),
 shakeR:T=>({hl:[-64,30+10*Math.sin(T*12)],hr:[6,84],mouth:'open',eyes:'happy'}),
 worry:T=>({hl:[34,-14],hr:[-34,-14],mouth:'wobbly',brow:-1,eyes:'wide',sx:2*Math.sin(T*40)}),
 sad:T=>({hl:[-2,86],hr:[2,86],mouth:'grumpy',brow:-1,eyes:'open',tilt:.16,drop:6,look:0}),
 look:T=>({hl:[-4,84],hr:[4,84],mouth:'o',brow:-1,eyes:'wide',look:Math.sin(T*1.5)})};
function probe(X,Y,s,o={}){const T=o.T||0;x.save();x.translate(X,Y);x.rotate(o.ang||0);x.scale(s,s);
 if(o.glow){const g=x.createRadialGradient(0,0,40,0,0,320);g.addColorStop(0,`rgba(255,170,60,${.7*o.glow})`);g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,320,0,TAU);x.fill()}
 line2([-60,0,-150,0],10,'#9aa0ad',8);fillO(()=>x.roundRect(-340,-58,196,116,8),'#2b4bb8',9);x.strokeStyle='rgba(160,190,255,.6)';x.lineWidth=3;for(let i=1;i<5;i++){x.beginPath();x.moveTo(-340+i*39,-56);x.lineTo(-340+i*39,56);x.stroke()}x.beginPath();x.moveTo(-338,0);x.lineTo(-146,0);x.stroke();
 line2([30,-60,62,-112],8,'#9aa0ad',7);fillO(()=>x.ellipse(74,-128,58,24,-.5,0,TAU),'#eef0f4',8);
 if(o.flame){const k=o.flame*(.85+.25*Math.sin(T*60));for(const[w,c]of[[1,'#ff7a1a'],[.55,'#ffe27a']]){x.beginPath();x.moveTo(-26*w,98);x.quadraticCurveTo(0,98+170*k*w,26*w,98);x.fillStyle=c;x.fill()}}
 fillO(()=>{x.moveTo(-22,60);x.lineTo(22,60);x.lineTo(34,100);x.lineTo(-34,100);x.closePath()},'#6b707c',8);
 fillO(()=>x.roundRect(-72,-66,144,132,16),'#e8b23a',10);x.strokeStyle='rgba(150,95,10,.5)';x.lineWidth=3;x.beginPath();x.moveTo(-60,-40);x.lineTo(-20,-30);x.lineTo(10,-48);x.moveTo(30,40);x.lineTo(56,20);x.moveTo(-50,44);x.lineTo(-30,30);x.stroke();
 const m=o.mood||'happy';
 if(m=='scared'){for(const s2 of[-1,1]){ell(s2*24,-10,15,18,0,'#fff',5);x.fillStyle=INK;x.beginPath();x.arc(s2*24,-8,5,0,TAU);x.fill()}ell(0,28,10,13,0,'#7a1f2b',5)}
 else{for(const s2 of[-1,1]){x.fillStyle=INK;x.beginPath();x.ellipse(s2*24,-8,8,11,0,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s2*24-3,-12,3,0,TAU);x.fill()}
  x.lineWidth=5;x.strokeStyle=INK;x.lineCap='round';x.beginPath();if(m=='worried'){x.arc(0,40,11,1.25*PI,1.75*PI);x.stroke();x.beginPath();x.moveTo(-36,-30);x.lineTo(-14,-36);x.moveTo(36,-30);x.lineTo(14,-36)}else x.arc(0,16,15,.2*PI,.8*PI);x.stroke()}
 if(o.glow){x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(255,120,40,${.55*o.glow})`;x.fillRect(-360,-200,560,320);x.globalCompositeOperation='source-over'}
 x.restore()}
function space(seed=3,a=.9){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#05061a');g.addColorStop(1,'#140b33');x.fillStyle=g;x.fillRect(-600,-600,2280,3120);stars(260,seed,-400,-400,1880,2720,a)}
function planet(img,X,Y,R,rot=0,atm){if(atm){const g=x.createRadialGradient(X,Y,R*.96,X,Y,R*1.12);g.addColorStop(0,atm);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R*1.12,0,TAU);x.fill()}x.save();x.translate(X,Y);x.rotate(rot);x.drawImage(im[img],-R,-R,2*R,2*R);x.restore();x.lineWidth=Math.max(6,R*.02);x.strokeStyle=INK;x.beginPath();x.arc(X,Y,R,0,TAU);x.stroke()}
function room(c1,c2){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-600,-600,2280,3120)}
function floor(y,c){x.fillStyle=c;x.fillRect(-600,y,2280,1400);x.fillStyle=INK;x.fillRect(-600,y-3,2280,7)}
function board(X,Y,w,h,lines,col='#22303a'){fillO(()=>x.roundRect(X-w/2,Y-h/2,w,h,14),'#8a5a2b',12);fillO(()=>x.roundRect(X-w/2+18,Y-h/2+18,w-36,h-36,8),col,6);let yy=Y-h/2+40;for(const[t,s2,c]of lines){yy+=s2*1.12;txt(t,X,yy,s2,c||'#f4f4ea',{max:w-70})}}
function push(z0,z1,u,d,cx=540,cy=960){const z=lp(z0,z1,ez(u/d));x.setTransform(z,0,0,z,540-cx*z,960-cy*z)}
function shake(a,T){x.translate(Math.sin(T*97)*a,Math.cos(T*83)*a)}
function capLine(CAP,T){x.setTransform(1,0,0,1,0,0);for(const[t0,t1,s]of CAP){if(T<t0||T>=t1)continue;const p=back((T-t0)/.18);const parts=s.split('^');let W=0;x.font='96px A';const ws=parts.map(q=>x.measureText(q).width);W=ws.reduce((a,b)=>a+b,0);const k=Math.min(1,960/W);let px=540-W*k/2;x.save();x.translate(540,1520);x.scale(lp(.75,1,p)*k,lp(.75,1,p)*k);x.translate(-540,-1520);px=540-W/2;parts.forEach((q,i)=>{txt(q,px+ws[i]/2,1520,96,i%2?YE:IV,{st:18});px+=ws[i]});x.restore()}}
function topTitle(t1,part){x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,'rgba(5,5,12,.7)');g.addColorStop(1,'rgba(5,5,12,0)');x.fillStyle=g;x.fillRect(0,0,1080,300);txt(t1,540,150,58,IV,{st:13,max:900});fillO(()=>x.roundRect(430,182,220,62,31),YE,7);txt(part,540,229,46,INK)}
function cutFlash(S,T){for(const s of S){const d=T-s[0];if(s[0]>0&&d>=0&&d<.2){x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(255,255,255,${.35*Math.exp(-d*16)})`;x.fillRect(0,0,1080,1920)}}}
function control(T,o={}){room('#12204a','#0a1230');fillO(()=>x.roundRect(110,330,860,520,26),'#0b0f1e',14);x.fillStyle='#0f2a3d';x.fillRect(140,360,800,460);
 txt('MARS CLIMATE ORBITER',540,450,64,'#9fe7ff');txt('SIGNAL',540,560,56,'#9fe7ff');fillO(()=>x.roundRect(230,600,620,70,12),'#08131c',6);
 if(o.sig){x.fillStyle='#4dff9a';x.fillRect(240,610,600*o.sig,50)}else{const bl=Math.sin(T*6)>0;txt(o.nosig?'NO SIGNAL':'WAITING...',540,654,52,o.nosig?(bl?'#ff4b4b':'#7a2a2a'):'#ffd36b')}
 if(o.flat){x.strokeStyle='#4dff9a';x.lineWidth=5;x.beginPath();for(let i=0;i<=60;i++){const xx=200+i*680/60;x.lineTo(xx,760)}x.stroke()}
 circ(960,240,62,'#f4f1e6',8);x.save();x.translate(960,240);x.rotate(T*3);line2([0,0,0,-44],5,INK,0);x.restore();x.save();x.translate(960,240);x.rotate(T*.25);line2([0,0,30,0],7,INK,0);x.restore();
 dancer(ENGA,300,1390,1.25,o.pa||PS.look(T),T);dancer(ENGB,780,1390,1.25,o.pb||PS.look(T+1),T);
 fillO(()=>x.roundRect(-40,1240,1160,700,20),'#2a3550',12);for(let i=0;i<6;i++){fillO(()=>x.roundRect(40+i*175,1275,130,70,8),i%2?'#1fa2c4':'#16324a',6);x.fillStyle=HUE6[(i+Math.floor(T*3))%6];x.beginPath();x.arc(80+i*175,1380,10,0,TAU);x.fill()}}
const HUE6=['#ff4b4b','#ffd23f','#4dff9a','#39e6ff','#ff7a2f','#b98cff'];
function workshop(T,o={}){room('#cfd8e6','#aeb9cc');for(const[bx,by]of[[160,420],[860,380]]){fillO(()=>x.rect(bx-110,by-80,220,160),'#2b5fbf',8);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=3;x.strokeRect(bx-90,by-60,180,120);x.beginPath();x.arc(bx,by,40,0,TAU);x.stroke()}
 floor(1300,'#8f98a8');fillO(()=>x.roundRect(400,960,320,340,12),'#5d6676',10);if(!o.noProbe)probe(560,820,1.3,{T,mood:o.mood||'happy',ang:.03*Math.sin(T*2)});
 if(o.sparks)for(let k=0;k<10;k++){const u=(T*3+k/10)%1;x.fillStyle=k%2?'#ffe27a':'#ff9f45';x.beginPath();x.arc(680+u*120*Math.cos(k),760-u*140+u*u*260,6*(1-u)+1,0,TAU);x.fill()}
 dancer(ENGA,200,1500,1.35,o.pa||PS.work(T),T);dancer(ENGB,880,1500,1.35,o.pb||PS.work(T+.4),T)}
function rocket(X,Y,s,T,fl){x.save();x.translate(X,Y);x.scale(s,s);if(fl){const k=fl*(.85+.25*Math.sin(T*50));for(const[w,c]of[[1,'#ff7a1a'],[.6,'#ffe27a'],[.3,'#fff']]){x.beginPath();x.moveTo(-50*w,0);x.quadraticCurveTo(0,420*k*w,50*w,0);x.fillStyle=c;x.fill()}}
 for(const s2 of[-1,1])fillO(()=>{x.moveTo(s2*60,-40);x.lineTo(s2*120,20);x.lineTo(s2*60,0);x.closePath()},'#d6343b',8);fillO(()=>x.roundRect(-62,-620,124,630,20),'#f4f6fa',10);fillO(()=>x.rect(-62,-260,124,70),'#2b2d3a',0);fillO(()=>{x.moveTo(-62,-610);x.quadraticCurveTo(-60,-780,0,-860);x.quadraticCurveTo(60,-780,62,-610);x.closePath()},'#e8b23a',10);x.restore()}
function clouds(X,Y,n,s,T,a=1){x.fillStyle=`rgba(240,240,245,${a})`;for(let k=0;k<n;k++){const r=(60+rnd(k)*80)*s;x.beginPath();x.arc(X+(rnd(k*3)-.5)*600*s,Y-rnd(k*5)*160*s,r,0,TAU);x.fill()}}
function endCard(T,t0,l1,l2,l3){x.setTransform(1,0,0,1,0,0);space(8);planet('h_mars.png',540,1350,430,T*.02,'rgba(255,120,60,.45)');const u=T-t0;txt(l1,540,560,200,YE,{st:28,s:back(u/.3),max:980});txt(l2,540,720,78,IV,{st:16,s:back((u-.2)/.3),max:980});if(l3)txt(l3,540,830,58,IV,{st:13,s:back((u-.4)/.3),max:980})}
