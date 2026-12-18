const DUR=18.2,T0=2.4,V=3.13,LW=160,G=1440,PM=104;
const B=[['MARS',3.7,'#2a0a06','#cf5a30','#a53c1a','#ff7a45'],['COMET 67P',0,'#05060c','#2c3147','#565b6e','#ffe14a'],['EARTH',9.8,'#06183a','#2f7fe0','#3f8f3c','#4fb3ff'],['PLUTO',.62,'#1c0f12','#a8705a','#ecd0b8','#ff9f9f'],['JUPITER',23.1,'#2a1208','#d08a4c','#f0d3a6','#ffb057'],['MOON',1.62,'#0d0e12','#6f737d','#b9bbc0','#d7dbe6']];
B.forEach((b,i)=>{b.i=i;b.x=LW*i+LW/2;b.g=b[1];b.air=b.g?2*V/b.g:1e9;b.h=b.g?V*V/2/b.g:1e9});
const CO=B[1],PLU=B[3];
function state(b,t){if(t<0)return{h:0,n:0,cr:ez((t+.55)/.45)*(t<0?1:0),up:0};if(!b.g)return{h:V*t,n:0,cr:0,up:1};
 if(b.name==='x')return; const cyc=b.air+.42;if(b===PLU||b.h>2){if(t>=b.air)return{h:0,n:1,cr:.8*Math.exp(-(t-b.air)*7),up:0,land:t-b.air};return{h:V*t-.5*b.g*t*t,n:0,cr:0,up:1}}
 const k=Math.floor(t/cyc),r=t-k*cyc;if(t>10.6&&r>b.air)return{h:0,n:k+1,cr:0,up:0,land:r-b.air};if(t>10.6+cyc)return{h:0,n:Math.floor(10.6/cyc)+1,cr:0,up:0,land:9};
 if(r<b.air)return{h:V*r-.5*b.g*r*r,n:k,cr:0,up:1};const q=(r-b.air)/.42;return{h:0,n:k+1,cr:Math.sin(Math.PI*q)*.9,up:0,land:r-b.air}}
function draw(T){const t=T-T0,pan=ez((t-11.1)/1.5),hc=V*Math.max(t,0);
 const cy=lp(960,G-hc*PM-75-70,pan),s=lp(1,2.3,pan),cx=lp(540,CO.x,pan);
 x.fillStyle='#05060c';x.fillRect(0,0,1080,1920);
 let sh=0;if(t>PLU.air&&t<PLU.air+.5)sh=10*Math.exp(-(t-PLU.air)*8);
 x.setTransform(s,0,0,s,540-cx*s+Math.sin(T*90)*sh,960-cy*s+Math.cos(T*80)*sh);
 B.forEach(b=>{const L=b.x-LW/2,g=x.createLinearGradient(0,300,0,G);g.addColorStop(0,b[2]);g.addColorStop(.55,mixc(b[2],b[3],.55));g.addColorStop(1,b[3]);x.fillStyle=g;x.fillRect(L,-400,LW+.6,2400);
  if(b!==CO){const f=x.createLinearGradient(0,-1500,0,-300);f.addColorStop(0,'#05060c');f.addColorStop(1,b[2]);x.fillStyle=f;x.fillRect(L,-1500,LW+.6,1110)}});
 x.save();x.beginPath();x.rect(-900,-9000,2900,G+9000);x.clip();stars(26,3,0,120,960,900,.5);if(pan>0)stars(1500,9,-400,-6800,1800,6700,.95);x.restore();
 x.fillStyle='#0b0b11';x.globalAlpha=1-pan*.0;x.fillRect(960,-1500,600,3600);x.globalAlpha=1;
 for(let m=0;m<=16;m++){const Y=G-m*PM/2,big=m%2==0;x.fillStyle=big?'#fff3d6':'rgba(255,243,214,.4)';x.fillRect(960,Y-1.5,big?34:16,3);if(big&&m%4==0)txt(m/2+'m',1003,Y+10,28,'#fff3d6',{al:'left'})}
 B.forEach((b,i)=>{const L=b.x-LW/2;x.fillStyle=b[4];x.beginPath();x.moveTo(L,G+700);for(let k=0;k<=12;k++)x.lineTo(L+k*LW/12,G-2+(rnd(i*31+k)-.5)*(b.g<4?9:4));x.lineTo(L+LW+.5,G+700);x.fill();
  x.fillStyle='rgba(0,0,0,.16)';for(let k=0;k<11;k++){x.beginPath();x.ellipse(L+18+rnd(i*9+k)*(LW-36),G+150+rnd(i*5+k*3)*300,8+rnd(k+i)*18,3+rnd(k+i)*6,0,0,7);x.fill()}});
 // peak markers
 B.forEach(b=>{if(b.g&&t>b.air/2){const Y=G-b.h*PM-160;x.globalAlpha=.9;x.strokeStyle='#ffe14a';x.lineWidth=4;x.setLineDash([12,9]);x.beginPath();x.moveTo(b.x-LW/2+10,G-b.h*PM);x.lineTo(b.x+LW/2-10,G-b.h*PM);x.stroke();x.setLineDash([]);x.globalAlpha=1}});
 B.forEach((b,i)=>{const q=state(b,t),Y=G-q.h*PM,L=b.x-LW/2;
  if(q.land!=null&&q.land<.5){for(const s of[-1,1])for(let k=0;k<5;k++){x.globalAlpha=1-q.land*2;x.fillStyle=mixc(b[4],'#ffffff',.5);x.beginPath();x.arc(b.x+s*(20+q.land*(60+k*26)),G-4-q.land*k*16,9-k,0,7);x.fill()}x.globalAlpha=1}
  if(!q.h||q.h<1e8){x.globalAlpha=.28*Math.exp(-q.h*.6);x.fillStyle='#000';x.beginPath();x.ellipse(b.x,G+3,40,7,0,0,7);x.fill();x.globalAlpha=1}
  const fl=b===CO&&pan>0;astro(b.x,Y,150,b[5],{crouch:q.cr,arm:q.up?(b===CO?.9+.5*Math.sin(T*9):1.15):.15+(t<0?.15*Math.sin(T*5+i):0),legs:q.up?.25:0,rot:fl?.35*Math.sin((t-11)*1.1):0,swing:fl?.3*Math.sin(T*9):0});
  txt(b[0],b.x,G+60,b===CO?33:38,IV,{st:9,max:LW-14});
  if(b.g&&t>b.air/2){const p=back((t-b.air/2)/.3);txt(b.h.toFixed(1)+'m',b.x,G+122,52,b===PLU?YE:IV,{st:11,s:p})}
  if(b.g&&b.h<2&&q.n>0)txt(q.n+(q.n>1?' JUMPS':' JUMP'),b.x,G+172,30,IV,{st:8});
  if(b===CO&&t>2.2)txt('???',b.x,G+122,52,YE,{st:11})});
 x.setTransform(1,0,0,1,0,0);topfade(640,.9*(1-pan*.4));
 if(pan<.5&&hc*PM>G-640+0){const b=CO,Y=640+Math.sin(T*8)*8;x.globalAlpha=1-pan*2;x.fillStyle=YE;x.strokeStyle=INK;x.lineWidth=10;x.lineJoin='round';x.beginPath();x.moveTo(b.x,Y-50);x.lineTo(b.x+38,Y);x.lineTo(b.x-38,Y);x.closePath();x.stroke();x.fill();txt(Math.floor(hc)+' m',b.x,Y+62,54,YE,{st:13});x.globalAlpha=1}
 if(t<.3){x.save();x.globalAlpha=1-ez(t/.3);txt('ONE JUMP. 6 WORLDS.',540,290,112,IV,{st:20,max:960});txt('WHO NEVER LANDS?',540,440,132,YE,{st:22,max:980});x.restore();
  const k=Math.floor((T-.6)/.6),e=(T-.6)%.6;if(k>=0&&k<3&&t<0)txt(String(3-k),480,1010,360,IV,{st:40,s:lp(1.35,1,back(e/.22)),a:cl(1-(e-.45)/.15)});if(T<.6)txt('SAME JUMP SPEED. REAL GRAVITY.',480,960,60,IV,{st:14,a:cl((.6-T)/.12)})}
 const cap=capper(t);if(t>0){const a=ez(t/.3);x.globalAlpha=a;if(pan<.6)mono(Math.min(t,PLU.air).toFixed(2),'s',540,330,180,t>PLU.air?YE:IV);x.globalAlpha=1;
  cap('EARTH: HALF A METRE',.6,1.9);cap('MARS: 1.3 METRES',2.0,3.7);cap('MOON: 3 METRES UP',3.95,5.6);cap('PLUTO: AS HIGH AS A HOUSE',5.8,7.6,YE,58);cap('EARTH IS ON JUMP '+(state(B[2],t).n+1),7.8,9.9,IV,60);
  cap('PLUTO LANDS. 10 SECONDS!',10.12,11.4,YE,62);
  if(pan>.6){x.globalAlpha=cl((pan-.6)/.3);mono(String(Math.floor(hc)),'m up',540,330,180,YE);x.globalAlpha=1}
  cap('AND COMET GUY?',12.35,13.5,IV,74);cap("HE'S NEVER COMING BACK",13.6,30,IV,74);if(t>14.3)txt('WALKING SPEED IS ENOUGH TO ESCAPE IT',540,1430,50,IV,{st:14,a:ez((t-14.3)/.3),max:900})}
}
window.ready=load([]).then(()=>B.map(b=>[b[0],b.air,b.h]));
