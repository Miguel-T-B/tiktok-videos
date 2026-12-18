const DUR=22.4,T0=2.2;
const B=[['venus',2802,'#3a2306','#d79a45'],['earth',24,'#06183a','#2f7fe0'],['jupiter',9.9,'#2a1208','#c98650'],['mars',24.7,'#2a0a06','#c5512a'],['saturn',10.7,'#2b2009','#d3ae60'],['mercury',4222.6,'#17130f','#8d7d6e'],['neptune',16.1,'#060d40','#2f57e0'],['uranus',17.2,'#06303a','#4fb6c2']];
const A=8.6,E=18.0,K0=3;function tau(t){if(t<=0)return 0;if(t<A)return K0*t;const u=cl((t-A)/(E-A)),r=4222.6-K0*A;return K0*A+r*(.02*u+.98*Math.pow(u,1.7))}
const inv=h=>{let a=0,b=E;for(let i=0;i<50;i++){const m=(a+b)/2;tau(m)<h?a=m:b=m}return b};B.forEach(b=>{b.t=inv(b[1])});[...B].sort((a,b)=>a[1]-b[1]).forEach((b,i)=>b.rank=i+1);
const ORD=['1ST','2ND','3RD','4TH','5TH','6TH','7TH','LAST'],Y0=545,CH=250;
function draw(T){const t=T-T0,h=tau(t);x.fillStyle='#08080d';x.fillRect(0,0,1080,1920);
 let sh=0;for(const b of B)if(t>b.t&&t<b.t+.5)sh+=(b.rank==8?16:6)*Math.exp(-(t-b.t)*9);x.setTransform(1,0,0,1,Math.sin(T*97)*sh,Math.cos(T*83)*sh);
 B.forEach((b,i)=>{const col=i%2,row=i>>1,X0=col*540,Y=Y0+row*CH,cx=X0+(col?132:150),cy=Y+CH/2,d=t-b.t,done=d>=0,g=x.createLinearGradient(X0,0,X0+540,0);g.addColorStop(0,b[3]);g.addColorStop(1,b[2]);x.fillStyle=g;
  const y1=row==0?-10:Y,hh=row==0?Y-y1+CH:row==3?CH+700:CH;x.fillRect(X0-20,y1,580,hh+.5);
  if(done&&d<.6){x.fillStyle=`rgba(255,250,235,${.6*Math.exp(-d*7)})`;x.fillRect(X0-20,y1,580,hh)}
  const days=h/b[1],fast=t>A;let turn=t<0?-.02*Math.sin(T*3+i):days;if(fast&&b[1]<100){const r0=K0*A/b[1];turn=r0+(t-A)*(1.1+.5*rnd(i))}if(b[0]=='venus')turn=-turn;
  const R=82,prog=cl(days);
  x.lineWidth=15;x.strokeStyle='rgba(0,0,0,.42)';x.beginPath();x.arc(cx,cy,R+20,0,7);x.stroke();x.strokeStyle=done?YE:IV;if(prog>0){const vs=b[0]=='venus';x.lineCap='round';x.beginPath();x.arc(cx,cy,R+20,-Math.PI/2,-Math.PI/2+Math.PI*2*prog*(vs?-1:1),vs);x.stroke()}
  const sa=b[0]=='saturn';if(sa)ring(cx,cy,54,0);spin(b[0],cx,cy,sa?54:R,turn);if(sa)ring(cx,cy,54,1);
  const a=2*Math.PI*turn-Math.PI/2; // you-are-here pin
  x.save();x.translate(cx,cy);x.rotate(2*Math.PI*(b[0]=='venus'?turn:turn));x.fillStyle=INK;x.beginPath();x.moveTo(-13,-R-22);x.lineTo(13,-R-22);x.lineTo(0,-R+6);x.fill();x.beginPath();x.arc(0,-R-26,16,0,7);x.fill();x.fillStyle='#ff4b3e';x.beginPath();x.arc(0,-R-26,11.5,0,7);x.fill();x.beginPath();x.moveTo(-7,-R-19);x.lineTo(7,-R-19);x.lineTo(0,-R-2);x.fill();x.restore();
  const tx=cx+R+42,W=X0+540-tx-(col?100:14);txt(b[0].toUpperCase(),tx,cy-22,54,IV,{st:11,al:'left',max:W});
  if(done){const p=back(d/.3),v=b[1]<100?b[1]+' H':Math.round(b[1]/24)+' DAYS';txt(v,tx,cy+42,56,b.rank==8||b.rank==1?YE:IV,{st:11,al:'left',s:p,max:W});txt(ORD[b.rank-1],tx,cy+88,36,IV,{st:9,al:'left',s:p});if(fast&&b[1]<100)txt('DAY '+Math.floor(days+1),tx+82,cy+88,36,YE,{st:9,al:'left'})}
  else if(t>0)txt(Math.floor(prog*100)+'%',tx,cy+42,56,IV,{st:11,al:'left',a:.9});
  x.fillStyle='rgba(8,8,13,.55)';x.fillRect(X0-20,Y-2,580,4);});
 x.fillStyle='rgba(8,8,13,.55)';x.fillRect(538,0,4,1920);
 x.setTransform(1,0,0,1,0,0);let g=x.createLinearGradient(0,0,0,545);g.addColorStop(0,'rgba(6,6,12,.96)');g.addColorStop(.85,'rgba(6,6,12,.86)');g.addColorStop(1,'rgba(6,6,12,.2)');x.fillStyle=g;x.fillRect(0,0,1080,545);
 g=x.createLinearGradient(0,1545,0,1920);g.addColorStop(0,'rgba(6,6,12,0)');g.addColorStop(1,'rgba(6,6,12,.8)');x.fillStyle=g;x.fillRect(0,1545,1080,375);
 if(t<.3){x.save();x.globalAlpha=1-ez(t/.3);txt('WHICH PLANET HAS',540,280,112,IV,{st:20});txt('THE LONGEST DAY?',540,430,138,YE,{st:22,max:980});x.restore()}
 if(t>0){x.globalAlpha=ez(t/.3);const D=h/24;const fin=t>E;if(h<48)mono(h.toFixed(1),'HOURS',540,320,180,IV,90);else mono(String(Math.min(176,Math.round(D))),'EARTH DAYS',540,320,180,fin?YE:IV,90);x.globalAlpha=1;
  const cap=capper(t);cap('ONE DAY = SUNRISE TO SUNRISE',.4,2.9,IV,58);cap('JUPITER: UNDER 10 HOURS',3.35,5.0,YE);cap('EARTH AND MARS ALMOST TIE',8.1,9.6);cap('NOW FAST-FORWARD',9.7,11.2);cap('2 LEFT. VENUS OR MERCURY?',11.3,inv(2802)-.1,YE);
  cap('VENUS IS DONE. SO...',inv(2802)+.05,E-.1,IV,70);cap('MERCURY: 176 DAYS!',E+.02,E+1.5,YE,84);cap("THAT'S 2 OF ITS OWN YEARS",E+1.6,30,IV,64)}
}
window.ready=load(B.map(b=>'r_'+b[0]+'.webp')).then(()=>B.map(b=>[b[0],+b.t.toFixed(2),b.rank]));
