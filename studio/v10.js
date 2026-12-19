const DUR=33.8;
const S=[[0,'ws'],[3.2,'dA'],[5.2,'dB'],[7.0,'hs'],[8.6,'pad'],[11.4,'launch'],[13.6,'cruise'],[16.6,'num'],[20.0,'mars'],[22.4,'fire'],[24.2,'behind'],[26.2,'ctrl'],[29.6,'close'],[31.4,'end']];
const CAP=[[0,1.5,'In ^1998^, two teams'],[1.5,3.2,'built a spaceship together.'],[3.2,4.3,'One team did its math'],[4.3,5.2,'in ^POUNDS.^'],[5.2,6.2,'The other team'],[6.2,7.0,'used ^METRIC.^'],[7.0,8.6,'Nobody noticed.'],[8.6,10.0,'It was the first weather satellite'],[10.0,11.4,'for another planet.'],[11.4,13.6,'It launched in December 1998...'],[13.6,15.0,'...and flew toward Mars'],[15.0,16.6,'for ^nine months.^'],[16.6,17.8,'But every thruster number'],[17.8,18.8,'one team sent'],[18.8,20.0,'was ^4.45 TIMES^ too small.'],[20.0,21.3,'On September 23, 1999,'],[21.3,22.4,'it reached Mars.'],[22.4,24.2,'It fired its engine...'],[24.2,26.2,'...and slipped behind the planet.'],[26.2,27.9,'Mission control waited'],[27.9,29.6,'for it to come back out.'],[29.6,31.4,'And ^waited.^']];
function draw(T){const si=S.reduce((a,s,i)=>T>=s[0]?i:a,0),k=S[si][1],u=T-S[si][0],d=(S[si+1]?S[si+1][0]:DUR)-S[si][0];x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);
 if(k=='ws'){push(1,1.08,u,d,540,1100);workshop(T,{sparks:1})}
 if(k=='dA'){push(1.05,1.15,u,d,540,1000);room('#f2e3c8','#e2cba4');board(540,600,820,500,[['POUNDS',140,YE],['lbf · s',96]]);floor(1300,'#c9a77a');dancer(ENGA,500,1400,1.55,PS.point(T),T)}
 if(k=='dB'){push(1.05,1.15,u,d,540,1000);room('#dcefe2','#b9d9c4');board(540,600,820,500,[['METRIC',140,'#7dffb0'],['N · s',96]],'#1d3a2c');floor(1300,'#8fb39c');dancer(ENGB,540,1400,1.55,PS.proud(T),T)}
 if(k=='hs'){push(1.1,1.16,u,d,540,1150);workshop(T,{pa:PS.shakeL(T),pb:PS.shakeR(T)});x.setTransform(1,0,0,1,0,0)}
 if(k=='pad'||k=='launch'){const L=k=='launch'?u:0,up=L>.5?Math.pow(L-.5,2)*260:0;push(1,k=='launch'?1.04:1.08,u,d,540,960);if(k=='launch')shake(10*Math.min(1,L*2)*Math.exp(-Math.max(0,L-1.4)),T);
  const g=x.createLinearGradient(0,0,0,1600);g.addColorStop(0,'#3f7fe0');g.addColorStop(1,'#ffd2a8');x.fillStyle=g;x.fillRect(-600,-600,2280,2400);floor(1560,'#7a8a6a');
  fillO(()=>x.rect(250,560,70,1000),'#d6343b',8);for(let i=0;i<9;i++){x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(250,600+i*105);x.lineTo(320,650+i*105);x.stroke()}line2([320,800,470,800],12,'#d6343b',8);
  rocket(540,1540-up,1.2,T,k=='launch'?1:0);if(k=='launch')clouds(540,1600,14,1.2+L*.4,T,.95);}
 if(k=='cruise'){push(1,1.05,u,d);space(4);const p=u/d;planet('h_earth.png',lp(220,120,p),lp(560,380,p),lp(160,40,p),.2);planet('h_mars.png',lp(980,860,p),lp(1240,1180,p),lp(60,230,p),T*.02,'rgba(255,120,60,.4)');probe(540+20*Math.sin(T),900+15*Math.sin(T*1.3),.85,{T,mood:'happy',ang:-.15});
  x.setTransform(1,0,0,1,0,0);const mo=Math.min(9,1+Math.floor(p*9.2));fillO(()=>x.roundRect(380,330,320,120,18),'#f4f1e6',8);txt('MONTH '+mo,540,415,72,INK)}
 if(k=='num'){push(1.05,1.12,u,d,540,1000);room('#20263a','#141826');fillO(()=>x.roundRect(220,470,640,420,20),'#0b0f1e',12);x.fillStyle='#0f2a3d';x.fillRect(250,500,580,360);txt('THRUSTER DATA',540,575,52,'#9fe7ff');const v=(12.5+Math.floor(u*7)%5).toFixed(1);txt(v+' lbf·s',540,690,90,YE);txt('READ AS: '+v+' N·s',540,800,52,'#ff7a7a');
  floor(1300,'#2a3550');dancer(ENGA,540,1560,1.4,PS.type(T),T);fillO(()=>x.roundRect(120,1330,840,200,14),'#3a4560',10);if(u>2.2){x.setTransform(1,0,0,1,0,0);const a=ez((u-2.2)/.3);x.globalAlpha=a;fillO(()=>x.roundRect(250,980,580,170,24),'#ff4b4b',10);txt('x 4.45',540,1100,120,IV,{st:16});x.globalAlpha=1}}
 if(k=='mars'){push(1,1.1,u,d,540,1100);space(6);planet('h_mars.png',540,1700,820,T*.01,'rgba(255,120,60,.45)');probe(lp(820,600,ez(u/d)),lp(500,760,ez(u/d)),.7,{T,mood:'happy',ang:-.3})}
 if(k=='fire'){push(1.15,1.22,u,d,540,900);shake(4,T);space(6);planet('h_mars.png',540,1800,820,T*.01,'rgba(255,120,60,.45)');probe(560,820,.95,{T,mood:'happy',ang:-.5,flame:ez(u/.3)})}
 if(k=='behind'){push(1,1.04,u,d);space(7);const px=lp(560,180,ez(u/1.6)),py=lp(820,1250,ez(u/1.6));probe(px,py,.6,{T,mood:'happy',ang:-.9,flame:.6});planet('h_mars.png',900,1520,640,T*.01,'rgba(255,120,60,.45)')}
 if(k=='ctrl'){push(1,1.06,u,d,540,960);control(T)}
 if(k=='close'){push(1.9,2.05,u,d,780,1060);control(T,{pb:{...PS.worry(T),look:0}});x.setTransform(1,0,0,1,0,0);x.fillStyle='#7fd0ff';for(let i=0;i<2;i++){const q=((u*1.4+i*.5)%1);x.beginPath();x.ellipse(700,930+q*160,12,18,0,0,TAU);x.fill()}}
 if(k=='end'){endCard(T,31.4,'PART 2','FOLLOW TO SEE WHAT HAPPENED');x.globalAlpha=.85;txt('?',860,1080,260,IV,{st:24,s:1+.05*Math.sin(T*5)});x.globalAlpha=1}
 cutFlash(S,T);if(k!='end'){capLine(CAP,T);topTitle('HOW NASA LOST A SPACESHIP','PART 1')}}
window.ready=load(['h_mars.png','h_earth.png']).then(()=>'ok');
