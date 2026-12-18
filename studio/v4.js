const DUR=22.6,T0=2.4,D=384400,LW=136,TOP=600,BOT=1440;
const day=86400,B=[['RACE CAR',D/350*3600,'#2a0508','#d63a34',14.2],['LIGHT',1.282,'#2b2605','#e8c61e',1.282],['APOLLO 11',75.8*3600,'#0d0e12','#7d838f',7.2],['JET',D/900*3600,'#04203a','#2f9be0',11.4],['BULLET',D/3600*3600,'#2a1608','#c98a45',8.6],['YOU',D/10*3600,'#1c0a33','#7b4fe0',19],['SUN PROBE',D/692000*3600,'#3a1504','#f07a1e',4.4]];
B.forEach((b,i)=>{b.x=LW*i+LW/2;b.T=b[1];b.t=b[4]});const S=[...B].sort((a,b)=>a.t-b.t);S.forEach((b,i)=>b.rank=i+1);
const ORD=['1ST','2ND','3RD','4TH','5TH','6TH','LAST'],YOU=B[5];
// monotone cubic on log time
const X=[1.282,...S.slice(1).map(b=>b.t)],L=[Math.log(1.282),...S.slice(1).map(b=>Math.log(b.T))],d=X.slice(1).map((v,i)=>(L[i+1]-L[i])/(v-X[i])),M=X.map((v,i)=>i==0?1/1.282*1:i==X.length-1?d[i-1]*.8:2/(1/d[i-1]+1/d[i]));
function tau(t){if(t<=1.282)return Math.max(0,t);if(t>=19)return YOU.T;let i=0;while(t>X[i+1])i++;const h=X[i+1]-X[i],u=(t-X[i])/h,u2=u*u,u3=u2*u;return Math.exp((2*u3-3*u2+1)*L[i]+(u3-2*u2+u)*h*M[i]+(-2*u3+3*u2)*L[i+1]+(u3-u2)*h*M[i+1])}
function fmt(s){if(s<100)return[s.toFixed(2),'SECONDS'];if(s<7200)return[String(Math.floor(s/60)),'MINUTES'];if(s<3*day)return[String(Math.floor(s/3600)),'HOURS'];if(s<1.2*365.25*day)return[String(Math.floor(s/day)),'DAYS'];return[(s/day/365.25).toFixed(1),'YEARS']}
const lab=b=>({LIGHT:'1.3 s','SUN PROBE':'33 min','APOLLO 11':'3 days',BULLET:'4.4 days',JET:'18 days','RACE CAR':'46 days',YOU:'4.4 yrs'})[b[0]];
const P=(pts,f,lw=6)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.lineJoin='round';x.lineWidth=lw;x.strokeStyle=INK;x.stroke();x.fillStyle=f;x.fill()};
const RR=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.fillStyle=f;x.fill()};
function flame(T,y,w,l){const k=l*(.8+.3*Math.sin(T*70));for(const[a,c2]of[[1,'#ff7a1a'],[.55,'#ffe27a']]){x.beginPath();x.moveTo(-w*a,y);x.quadraticCurveTo(0,y+k*2*a,w*a,y);x.fillStyle=c2;x.fill()}}
function icon(b,X,Y,T,mv){x.save();x.translate(X,Y);const n=b[0];
 if(n=='LIGHT'){const g=x.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'#fff');g.addColorStop(.3,'#fff6b8');g.addColorStop(1,'rgba(255,230,90,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,60,0,7);x.fill();x.fillStyle='#fff';x.beginPath();for(let k=0;k<16;k++){const r=k%2?11:34+5*Math.sin(T*20),a=k*Math.PI/8;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill()}
 if(n=='RACE CAR'){for(const[a,c2]of[[-31,-26],[19,-26],[-33,22],[19,22]])RR(a,c2,13,22,4,'#22232b');RR(-30,-50,60,9,3,'#fff');P([[-8,-46],[8,-46],[12,-8],[20,0],[20,30],[12,44],[-12,44],[-20,30],[-20,0],[-12,-8]],'#ff4b3e');x.fillStyle='#14203c';x.beginPath();x.ellipse(0,4,8,11,0,0,7);x.fill();RR(-27,44,54,10,3,'#fff')}
 if(n=='APOLLO 11'){if(mv)flame(T,44,12,26);P([[-12,30],[12,30],[17,46],[-17,46]],'#777d8a');RR(-19,-12,38,44,4,'#eef0f4');P([[-19,-14],[19,-14],[6,-42],[-6,-42]],'#c3c8d2');x.fillStyle='#14203c';x.fillRect(-19,6,38,7);x.beginPath();x.arc(0,-24,4.5,0,7);x.fill()}
 if(n=='JET'){P([[0,-18],[52,18],[52,28],[0,12],[-52,28],[-52,18]],'#dfe6ee');P([[0,34],[21,48],[21,55],[-21,55],[-21,48]],'#dfe6ee');x.beginPath();x.roundRect(-9,-54,18,108,9);x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.fillStyle='#fff';x.fill();x.fillStyle='#2f9be0';x.fillRect(-9,30,18,12);x.fillStyle='#14203c';x.fillRect(-5,-44,10,6)}
 if(n=='BULLET'){x.beginPath();x.moveTo(-15,34);x.lineTo(-15,-4);x.quadraticCurveTo(-14,-34,0,-50);x.quadraticCurveTo(14,-34,15,-4);x.lineTo(15,34);x.closePath();x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.fillStyle='#d98e4a';x.fill();x.fillStyle='#f6c183';x.fillRect(-9,-8,5,38);x.fillStyle='#8a5426';x.fillRect(-15,18,30,6)}
 if(n=='SUN PROBE'){if(mv)flame(T,38,7,16);RR(-46,4,24,14,2,'#3767c9');RR(22,4,24,14,2,'#3767c9');P([[-12,-18],[12,-18],[9,36],[-9,36]],'#c9ced8');RR(-30,-34,60,15,6,'#fff')}
 if(n=='YOU'){const w=mv?Math.sin(T*17):0;astro(0,48,104,'#b79bff',{legs:w*.9,swing:-w*.9,arm:.35})}
 x.restore()}
function draw(T){const t=T-T0,h=tau(t),fin=t>=19;x.fillStyle='#08080d';x.fillRect(0,0,1080,1920);
 let sh=0;for(const b of B)if(t>b.t&&t<b.t+.5)sh+=(b.rank==7?15:7)*Math.exp(-(t-b.t)*9);x.setTransform(1,0,0,1,Math.sin(T*97)*sh,Math.cos(T*83)*sh);
 B.forEach((b,i)=>{const l=b.x-LW/2,g=x.createLinearGradient(0,420,0,BOT);g.addColorStop(0,b[2]);g.addColorStop(1,b[3]);x.fillStyle=g;x.fillRect(l,-40,LW+.6,2000);x.save();x.beginPath();x.rect(l,0,LW,BOT);x.clip();
  const pr=cl(h/b.T),mv=t>0&&pr<1;x.globalAlpha=1;for(let k=0;k<16;k++){const sp=mv?1:0,yy=500+((rnd(k*7+i*11)*940+T*(mv?260+200*rnd(k):0))%940);x.globalAlpha=.16+.3*rnd(k+i*40);x.fillStyle='#fff';x.fillRect(l+rnd(k*3+i*17)*LW,yy,2.4,mv?26:2.4)}x.restore();x.globalAlpha=1;
  const dd=t-b.t;if(dd>=0&&dd<.6){x.fillStyle=`rgba(255,250,235,${.6*Math.exp(-dd*7)})`;x.fillRect(l,-40,LW+.6,2000)}});
 x.fillStyle='#0b0b11';x.fillRect(952,-40,200,2000);for(let m=0;m<=4;m++){const Y=lp(BOT,TOP-58,m/4);x.fillStyle='#fff3d6';x.fillRect(952,Y-1.5,26,3);txt(['0','96k','192k','288k','384k'][m],985,Y+(m==4?30:10),27,'#fff3d6',{al:'left'});if(m==0)txt('km',985,Y+40,27,'#fff3d6',{al:'left'})}
 // Moon as finish line across the top, Earth as the start
 x.save();x.beginPath();x.rect(0,-40,952,2000);x.clip();
 const mr=1500;x.save();x.beginPath();x.arc(476,TOP-62-mr+0,mr,0,7);x.lineWidth=10;x.strokeStyle=INK;x.stroke();x.clip();let g=x.createLinearGradient(0,330,0,TOP-60);g.addColorStop(0,'#62656e');g.addColorStop(1,'#d5d7dc');x.fillStyle=g;x.fillRect(-20,-40,1000,700);
 for(let k=0;k<34;k++){const px=rnd(k*3+1)*952,py=460+rnd(k*5+2)*90,r=5+rnd(k)*17;x.fillStyle='rgba(70,72,82,.35)';x.beginPath();x.ellipse(px,py,r,r*.4,0,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;x.beginPath();x.ellipse(px,py+1.5,r,r*.4,0,.3,2.8);x.stroke()}x.restore();
 x.beginPath();x.arc(476,BOT+10+2600,2600,0,7);x.lineWidth=12;x.strokeStyle='rgba(150,215,255,.75)';x.stroke();g=x.createLinearGradient(0,BOT,0,1750);g.addColorStop(0,'#2f8fe6');g.addColorStop(1,'#0a2f78');x.fillStyle=g;x.fill();x.save();x.clip();for(let k=0;k<9;k++){x.fillStyle=k%3==2?'rgba(255,255,255,.75)':'#3f9a45';x.beginPath();for(let a=0;a<14;a++){const r=(40+60*rnd(k*9+a))*(k%3==2?.6:1);x.lineTo(rnd(k*13+5)*952+Math.cos(a*.449)*r*1.8,BOT+70+rnd(k*7+3)*330+Math.sin(a*.449)*r*.55)}x.fill()}x.restore();x.restore();
 B.forEach((b,i)=>{const pr=cl(h/b.T),done=t>=b.t,dd=t-b.t;let Y=lp(BOT-56,TOP,pr),X=b.x;if(t<0){const j=cl((T-1.2)/1.2);X+=Math.sin(T*61+i*2)*3*j}const mv=t>0&&!done;
  if(mv&&pr>.004){const len=Math.min(Y<BOT?BOT-Y:0,60+pr*330)*(b[0]=='LIGHT'?1.6:1);g=x.createLinearGradient(0,Y,0,Y+len);g.addColorStop(0,b[0]=='LIGHT'?'rgba(255,246,170,.95)':'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;const w=b[0]=='LIGHT'?20:24;x.beginPath();x.moveTo(X-w,Y+20);x.lineTo(X+w,Y+20);x.lineTo(X,Y+20+len);x.fill()}
  if(done&&dd<.5){x.strokeStyle='#fffbe9';x.globalAlpha=1-dd*2;x.lineWidth=8*(1-dd*2)+1;x.beginPath();x.arc(X,TOP,50+dd*130,0,7);x.stroke();x.globalAlpha=1}
  icon(b,X,Y,T,mv||(t<0));
  txt(b[0],b.x,BOT+66,36,IV,{st:9,max:LW-14});if(done){const p=back(dd/.3),hot=b.rank==1||b.rank==7;txt(lab(b),b.x,BOT+120,40,hot?YE:IV,{st:9,s:p,max:LW-26});txt(ORD[b.rank-1],b.x,TOP+112,42,hot?YE:IV,{st:10,s:p})}});
 x.setTransform(1,0,0,1,0,0);g=x.createLinearGradient(0,0,0,540);g.addColorStop(0,'rgba(6,6,12,.97)');g.addColorStop(.8,'rgba(6,6,12,.82)');g.addColorStop(1,'rgba(6,6,12,0)');x.fillStyle=g;x.fillRect(0,0,1080,540);
 if(t<.3){x.save();x.globalAlpha=1-ez(t/.3);txt('RACE TO THE MOON',540,285,128,IV,{st:20});txt('HOW LONG FOR YOU?',540,435,130,YE,{st:22,max:970});x.restore();const k=Math.floor((T-.6)/.6),e=(T-.6)%.6;if(k>=0&&k<3&&t<0)txt(String(3-k),476,1080,360,IV,{st:40,s:lp(1.35,1,back(e/.22)),a:cl(1-(e-.45)/.15)})}
 if(t>0){x.globalAlpha=ez(t/.3);const f=fmt(h);mono(f[0],f[1],540,320,180,fin?YE:IV,92);x.globalAlpha=1;const cap=capper(t),R=440;
  cap('LIGHT: REAL TIME',.25,1.25);cap('LIGHT IS ALREADY THERE',1.3,2.7,YE,66);cap('NOW FAST-FORWARD',2.8,4.3);cap("NASA'S FASTEST PROBE: 33 MIN",4.45,6.6,IV,58);cap('APOLLO 11 TOOK 3 DAYS',7.25,8.5);cap('IT BEATS A BULLET!',8.65,10.6,YE,66);cap('A JET: 18 DAYS',11.45,13.2);cap('350 KM/H CAR: 46 DAYS',14.25,15.9);cap('YOU, RUNNING NON-STOP...',16,18.9,IV,62);cap('4 YEARS AND 5 MONTHS',19.02,30,YE,76)}
}
window.ready=load([]).then(()=>S.map(b=>[b[0],b.T/day,b.t]));
