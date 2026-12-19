const DUR=27.4;
const S=[[0,'ctrl'],[3.0,'nosig'],[4.8,'plan'],[7.8,'act'],[11.8,'gauge'],[15.0,'heat'],[17.6,'boom'],[19.2,'sadA'],[20.8,'sadB'],[22.4,'both'],[24.0,'end']];
const CAP=[[0,1.5,'NASA waited for its spaceship'],[1.5,3.0,'to come out from behind Mars.'],[3.0,4.8,'It ^never^ did.'],[4.8,6.3,'It was meant to pass'],[6.3,7.8,'high above the Martian air.'],[7.8,9.2,'But those too-small numbers'],[9.2,10.6,'had pulled it lower...'],[10.6,11.8,'...and ^lower.^'],[11.8,13.4,'It needed to stay above ^80 km.^'],[13.4,15.0,'It came within ^57.^'],[15.0,16.3,'At that speed,'],[16.3,17.6,'even thin air hits like a wall.'],[17.6,19.2,'It ^burned up.^'],[19.2,20.8,'One team used pounds.'],[20.8,22.4,'The other used metric.'],[22.4,24.0,'Nobody ^checked.^']];
const MC=[540,2380],MR=1260,PR=1660;
const pathA=u=>{const th=lp(-1.9,-1.18,u),r=PR-(PR-MR-40)*Math.pow(u,1.35);return[MC[0]+Math.cos(th)*r,MC[1]+Math.sin(th)*r,th]};
function diagram(T,u,showAct){space(9);x.save();const g=x.createRadialGradient(MC[0],MC[1],MR*.97,MC[0],MC[1],MR+120);g.addColorStop(0,'rgba(255,130,70,.75)');g.addColorStop(1,'rgba(255,130,70,0)');x.fillStyle=g;x.beginPath();x.arc(MC[0],MC[1],MR+120,0,TAU);x.fill();x.restore();
 planet('h_mars.png',MC[0],MC[1],MR,T*.005);txt('AIR',900,1150,54,'#ffd2b8',{st:12});
 x.setLineDash([26,18]);x.lineWidth=12;x.strokeStyle=YE;x.lineCap='round';x.beginPath();x.arc(MC[0],MC[1],PR,-2.1,-1.04);x.stroke();x.setLineDash([]);txt('PLANNED',820,700,58,YE,{st:13});
 if(showAct){x.lineWidth=14;x.strokeStyle='#ff4b4b';x.beginPath();for(let i=0;i<=60;i++){const q=pathA(i/60*u);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.stroke();if(u>.6)txt('ACTUAL',800,1060,58,'#ff6b6b',{st:13,a:cl((u-.6)/.15)})}
 const q=showAct?pathA(u):[MC[0]+Math.cos(lp(-1.9,-1.6,u))*PR,MC[1]+Math.sin(lp(-1.9,-1.6,u))*PR,lp(-1.9,-1.6,u)];probe(q[0],q[1],.5,{T,mood:showAct&&u>.5?'worried':'happy',ang:q[2]+PI/2})}
function draw(T){const si=S.reduce((a,s,i)=>T>=s[0]?i:a,0),k=S[si][1],u=T-S[si][0],d=(S[si+1]?S[si+1][0]:DUR)-S[si][0];x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);
 if(k=='ctrl'){push(1,1.06,u,d);control(T,{pa:PS.look(T),pb:PS.look(T+2)})}
 if(k=='nosig'){push(1.25,1.32,u,d,540,870);control(T,{nosig:1,flat:1,pa:PS.worry(T),pb:PS.worry(T+1)})}
 if(k=='plan'){push(1,1.03,u,d);diagram(T,ez(u/d),false)}
 if(k=='act'){push(1,1.06,u,d,560,1000);diagram(T,ez(u/d),true)}
 if(k=='gauge'){push(1,1.04,u,d);space(5);planet('h_mars.png',700,2500,1300,T*.01,'rgba(255,130,70,.6)');probe(800,lp(700,940,ez(u/d)),.8,{T,mood:'worried',ang:-.4,glow:cl((u-1.6)/1.6)*.5});
  fillO(()=>x.roundRect(120,420,170,880,20),'#0b0f1e',10);const Y=v=>lp(1260,460,v/250);for(let v=0;v<=250;v+=25){x.fillStyle='#9fe7ff';x.fillRect(150,Y(v)-2,v%50?30:56,4);if(v%50==0)txt(String(v),330,Y(v)+14,40,'#9fe7ff',{al:'left'})}
  line2([110,Y(80),420,Y(80)],8,'#ff4b4b',6);txt('SAFE LIMIT',440,Y(80)-8,44,'#ff6b6b',{al:'left',st:10});
  const alt=u<1.2?lp(170,80,ez(u/1.2)):lp(80,57,ez((u-1.4)/.6));circ(205,Y(alt),26,YE,7);txt(Math.round(alt)+' KM',205,380,80,alt<80?'#ff4b4b':YE,{st:14})}
 if(k=='heat'){push(1.1,1.2,u,d,540,960);shake(3+10*u/d,T);space(5);x.fillStyle='rgba(255,120,40,'+(.15+.3*u/d)+')';x.fillRect(-600,-600,2280,3120);
  x.save();x.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const p=(T*2.2+rnd(i))%1;x.strokeStyle=i%2?'rgba(255,200,90,.7)':'rgba(255,110,40,.7)';x.lineWidth=6+rnd(i*3)*10;const sx=300+rnd(i*7)*700;x.beginPath();x.moveTo(sx-p*900,1500-p*1400);x.lineTo(sx-p*900+180,1500-p*1400-260);x.stroke()}x.restore();
  probe(560,900,1.05,{T,mood:'scared',ang:-.6+.05*Math.sin(T*40),glow:lp(.4,1,u/d)})}
 if(k=='boom'){push(1,1.05,u,d);shake(14*Math.exp(-u*3),T);space(5);const r=lp(60,900,out(u/.9));const g=x.createRadialGradient(540,900,0,540,900,r);g.addColorStop(0,'rgba(255,255,230,1)');g.addColorStop(.35,'rgba(255,200,80,.95)');g.addColorStop(.7,'rgba(255,90,30,.6)');g.addColorStop(1,'rgba(120,20,10,0)');x.fillStyle=g;x.beginPath();x.arc(540,900,r,0,TAU);x.fill();
  for(let i=0;i<14;i++){const a=rnd(i)*TAU,v=300+rnd(i*5)*700,px=540+Math.cos(a)*v*u,py=900+Math.sin(a)*v*u;x.save();x.translate(px,py);x.rotate(u*8*(rnd(i*3)-.5));fillO(()=>x.rect(-22,-14,44,28),i%3?'#e8b23a':'#2b4bb8',6);x.restore()}
  if(u<.15){x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(255,255,255,${1-u/.15})`;x.fillRect(0,0,1080,1920)}}
 if(k=='sadA'){push(1.05,1.12,u,d,540,1000);room('#f2e3c8','#e2cba4');board(540,600,820,500,[['POUNDS',140,YE],['lbf · s',96]]);floor(1300,'#c9a77a');dancer(ENGA,540,1400,1.55,PS.sad(T),T)}
 if(k=='sadB'){push(1.05,1.12,u,d,540,1000);room('#dcefe2','#b9d9c4');board(540,600,820,500,[['METRIC',140,'#7dffb0'],['N · s',96]],'#1d3a2c');floor(1300,'#8fb39c');dancer(ENGB,540,1400,1.55,PS.sad(T),T)}
 if(k=='both'){push(1.08,1.14,u,d,540,1150);workshop(T,{noProbe:1,pa:{...PS.sad(T),look:1,tilt:-.1},pb:{...PS.sad(T),look:-1,tilt:.1}})}
 if(k=='end'){endCard(T,24.0,'$125 MILLION','LOST TO ONE MISSING CONVERSION','FOLLOW FOR MORE SPACE STORIES');x.setTransform(1,0,0,1,0,0);fillO(()=>x.roundRect(290,930,500,100,50),'#f4f1e6',8);txt('1 lbf = 4.45 N',540,1005,62,INK)}
 cutFlash(S,T);if(k!='end'){capLine(CAP,T);topTitle('HOW NASA LOST A SPACESHIP','PART 2')}}
window.ready=load(['h_mars.png','h_earth.png']).then(()=>'ok');
