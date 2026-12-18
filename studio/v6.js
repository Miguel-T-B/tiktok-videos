const DUR=23.4,T0=1.5,C=299792.458,Y0=548,RH=97;
const B=[['mercury',57.9,2,'#7d7064'],['venus',108.2,3.3,'#dba24c'],['earth',149.6,5.0,'#2f7fe0'],['mars',228,6.7,'#cf5a30'],['jupiter',778.5,9.0,'#c98650'],['saturn',1432,10.7,'#d9b664'],['uranus',2867,12.4,'#4fb6c2'],['neptune',4515,14.0,'#2f57e0'],['pluto',5906.4,15.6,'#a8705a'],['voyager',25900,19.2,'#5b4a9c']];
B.forEach((b,i)=>{b.s=i==9?86160:b[1]*1e6/C;b.t=b[2];b.y=Y0+RH*(i+.5)});
const X=[0,...B.map(b=>b.t)],V=[0,...B.map(b=>b.s)];
function seg(t){if(t<=0)return[0,0];for(let i=0;i<10;i++)if(t<X[i+1])return[i,(t-X[i])/(X[i+1]-X[i])];return[10,0]}
function tau(t){const[i,u]=seg(t);if(i==10)return V[10];if(i==0)return V[1]*u;return Math.exp(lp(Math.log(V[i]),Math.log(V[i+1]),u))}
function front(t){const[i,u]=seg(t),ys=[430,...B.map(b=>b.y)];return i==10?ys[10]+(t-19.2)*900:lp(ys[i],ys[i+1],u)}
const lab=['3 min','6 min','8 min 19 s','12 min 41 s','43 min','1 h 20 min','2 h 39 min','4 h 11 min','5 h 28 min','ABOUT A DAY'];
function clock(s){s=Math.floor(s);const p=v=>String(v).padStart(2,'0');return p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60)}
function voy(X,Y,r,T){x.save();x.translate(X,Y);x.rotate(-.35+Math.sin(T)*.04);x.lineCap='round';const ln=(a,b,d,e,w,cc)=>{x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.lineWidth=w+5;x.strokeStyle=INK;x.stroke();x.lineWidth=w;x.strokeStyle=cc;x.stroke()};ln(0,6,r*1.5,r*.5,4,'#cfd3dc');ln(0,6,-r*1.15,r*.45,4,'#cfd3dc');x.fillStyle=INK;x.fillRect(-13,-4,26,24);x.fillStyle='#e0b45a';x.fillRect(-10,-1,20,18);x.beginPath();x.moveTo(-r,-r*.5);x.quadraticCurveTo(0,r*.5,r,-r*.5);x.closePath();x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.fillStyle='#f5f6f8';x.fill();ln(0,-r*.35,0,-r*.85,3,'#cfd3dc');x.restore()}
function draw(T){const t=T-T0,off=t>=0,f=off?front(t):0,h=tau(t);x.fillStyle='#07070c';x.fillRect(0,0,1080,1920);
 let sh=off&&t<.5?18*Math.exp(-t*8):0;if(t>19.2)sh+=12*Math.exp(-(t-19.2)*8);x.setTransform(1,0,0,1,Math.sin(T*97)*sh,Math.cos(T*83)*sh);
 // sun
 const on=off?Math.max(0,1-t/.18)*(t<.18?(Math.sin(T*130)>0?1:.4):0):1;const R=470,sx=540,sy=120;if(on>0){let g=x.createRadialGradient(sx,sy,R*.8,sx,sy,R*1.7);g.addColorStop(0,`rgba(255,170,40,${.85*on})`);g.addColorStop(1,'rgba(255,130,20,0)');x.fillStyle=g;x.fillRect(-20,-20,1120,1000)}
 x.globalAlpha=1;x.drawImage(im['h_sun.png'],sx-R,sy-R,2*R,2*R);if(off){x.fillStyle=`rgba(7,7,12,${.93*(1-on)})`;x.beginPath();x.arc(sx,sy,R+2,0,7);x.fill();x.strokeStyle=`rgba(255,90,30,${.15+.5*Math.exp(-t*.8)})`;x.lineWidth=4;x.stroke()}
 B.forEach((b,i)=>{const y=Y0+RH*i,last=i==9,hh=last?700:RH,cy=b.y,dark=off&&f>=cy,dd=t-b.t;
  let g=x.createLinearGradient(0,0,1080,0);g.addColorStop(0,b[3]);g.addColorStop(1,mixc(b[3],'#000000',.45));x.fillStyle=g;x.fillRect(-20,y,1120,hh+.6);
  if(off&&f>y){const c2=Math.min(f-y,hh);x.fillStyle='rgba(5,5,10,.86)';x.fillRect(-20,y,1120,c2+.6)}
  x.fillStyle='rgba(7,7,12,.5)';x.fillRect(-20,y-1.5,1120,3);
  const px=118,r=i==5?25:b[0]=='jupiter'?43:b[0]=='mercury'||b[0]=='pluto'?29:37;x.globalAlpha=1;
  if(last)voy(px,cy+2,34,T);else{if(i==5)ring(px,cy,r,0);spin(b[0],px,cy,r,T*.12+i*.1);if(i==5)ring(px,cy,r,1)}
  if(dark){x.globalAlpha=.72*ez(dd/.25);x.fillStyle='#05050a';x.beginPath();x.arc(px,cy,last?0:r+1,0,7);x.fill();x.globalAlpha=1}
  if(dd>=0&&dd<.4){x.fillStyle=`rgba(255,244,200,${.55*Math.exp(-dd*9)})`;x.fillRect(-20,y,1120,RH)}
  txt(last?'VOYAGER 1':b[0].toUpperCase(),205,cy+18,52,dark?'#8d8fa0':IV,{st:10,al:'left'});
  if(dark)txt(lab[i],925,cy+18,52,i==9||i==2?YE:IV,{st:11,al:'right',s:back(dd/.3)});else if(off)txt('STILL SUNNY',925,cy+15,38,IV,{st:9,al:'right',a:.92})});
 if(off&&f<1700){const g=x.createLinearGradient(0,f-4,0,f+46);g.addColorStop(0,'rgba(255,250,215,.95)');g.addColorStop(.15,'rgba(255,226,120,.55)');g.addColorStop(1,'rgba(255,200,60,0)');x.fillStyle=g;x.fillRect(-20,f-4,1120,50)}
 x.setTransform(1,0,0,1,0,0);let g=x.createLinearGradient(0,1480,0,1920);g.addColorStop(0,'rgba(6,6,12,0)');g.addColorStop(1,'rgba(6,6,12,.85)');x.fillStyle=g;x.fillRect(0,1530,1080,390);
 if(t<.15){txt('THE SUN TURNS OFF.',540,290,120,IV,{st:22,max:970});txt('WHO NOTICES LAST?',540,435,136,YE,{st:24,max:980})}
 if(t>.15){x.globalAlpha=ez((t-.15)/.25);mono(clock(h),'',540,310,180,t>19.2?YE:IV);x.globalAlpha=1;const cap=capper(t);cap('DARKNESS MOVES AT LIGHT SPEED',.35,1.95,IV,58);cap('WE STILL SEE THE SUN',2.1,3.2,YE,66);cap('...WE STILL SEE IT',3.35,4.9,YE,66);cap('EARTH: LIGHTS OUT',5.02,6.6,YE,78);cap('MARS GOT 4 EXTRA MINUTES',6.75,8.8,IV,60);cap('JUPITER: 43 MINUTES',9.05,10.6);cap('OVER AN HOUR FOR SATURN',10.75,12.3);cap('NEPTUNE: 4 HOURS LATER',14.05,15.5);cap('PLUTO: 5 AND A HALF HOURS',15.65,17.2,IV,60);cap('ONE LEFT...',17.3,19.1,IV,74);cap('VOYAGER 1: ONE DAY LATER',19.25,30,YE,66)}
}
window.ready=load([...B.slice(0,9).map(b=>'r_'+b[0]+'.webp'),'h_sun.png']).then(()=>B.map(b=>[b[0],Math.round(b.s),b.t]));
