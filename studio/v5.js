const DUR=21.2,PX=45,HZ=1270;// 45 px per degree
const KM=384400,deg=r=>2*Math.asin(r/KM)*180/Math.PI;
const P=[['moon','OUR REAL MOON',1737.4,2.8,4.6,'#cfd6ea','AS IT LOOKS TODAY'],['mars','MARS',3389.5,4.6,6.4,'#ff8a5a','TWICE AS WIDE'],['earth','ANOTHER EARTH',6371,6.4,8.4,'#8fc3ff','NEARLY 4X WIDER'],['neptune','NEPTUNE',24622,8.4,10.6,'#5c8cff','14X WIDER'],['saturn','SATURN',58232,10.6,13.1,'#f3d898','THE RINGS DON\'T FIT'],['jupiter','JUPITER',69911,13.1,15.4,'#ffc28a','40X WIDER']];
P.forEach(p=>p.r=deg(p[2])*PX/2);
const cv=document.createElement('canvas');cv.width=1080;cv.height=HZ;const sk=cv.getContext('2d');
function sky(q,X,T,col,glow,alt){ // draws sky+planet into sk
 const o=x;g=sk.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#03040d');g.addColorStop(.6,mixc('#0a1030',col,.10*glow));g.addColorStop(1,mixc('#1a2350',col,.42*glow));sk.globalAlpha=1;sk.fillStyle=g;sk.fillRect(0,0,1080,HZ);
 for(let k=0;k<170;k++){sk.globalAlpha=(.25+.6*rnd(k*1.7))*(1-.45*glow)*(.8+.2*Math.sin(T*3+k));sk.fillStyle='#fff';sk.beginPath();sk.arc(rnd(k*3)*1080,rnd(k*7)*1150,.8+rnd(k)*1.5,0,7);sk.fill()}sk.globalAlpha=1}
let g;
function body(n,X,Y,r,col,a=1){const s=sk;s.save();s.globalAlpha=a;let gg=s.createRadialGradient(X,Y,r*.9,X,Y,r+Math.max(40,r*.55));const h=hex(col).join();gg.addColorStop(0,`rgba(${h},.5)`);gg.addColorStop(1,`rgba(${h},0)`);s.fillStyle=gg;s.beginPath();s.arc(X,Y,r+Math.max(40,r*.55),0,7);s.fill();
 const rg=fr=>{s.save();s.translate(X,Y);s.rotate(-.3);s.scale(1,.28);for(const[a1,w,c1]of[[1.35,.2,'#a98d5c'],[1.72,.36,'#ecd9ac'],[2.0,.1,'#b89c68'],[2.19,.22,'#d9c491']]){s.beginPath();s.arc(0,0,r*a1,fr?0:Math.PI,fr?Math.PI:2*Math.PI);s.lineWidth=r*w;s.strokeStyle=c1;s.globalAlpha=a*.92;s.stroke()}s.restore()};
 if(n=='saturn')rg(0);s.globalAlpha=a;s.drawImage(im['h_'+n+'.png'],X-r,Y-r,2*r,2*r);if(n=='saturn')rg(1);s.restore()}
function land(col,glow,T,fire=0){ // blit sky, mountains, water, trees
 x.drawImage(cv,0,0);const R=(seed,base,amp,cA)=>{x.beginPath();x.moveTo(0,HZ+2);for(let i=0;i<=54;i++){const u=i/54;x.lineTo(u*1080,HZ-base-amp*(Math.sin(u*7+seed)*.35+Math.sin(u*17+seed*2)*.18+(rnd(i+seed*50)-.5)*.22+.5))}x.lineTo(1080,HZ+2);x.closePath();x.fillStyle=cA;x.fill()};
 R(1,30,150,mixc('#141a38',col,.22*glow));R(4,4,85,mixc('#0b0f24',col,.12*glow));
 x.save();x.beginPath();x.rect(0,HZ,1080,650);x.clip();for(let y=0;y<650;y+=6){const k=y/650,off=Math.sin(y*.11+T*3)*(2+k*16)+Math.sin(y*.037-T*2)*k*10,sy=HZ-y*1.15-6;if(sy<0)break;x.drawImage(cv,0,sy,1080,7,off,HZ+y,1080,7)}
 g=x.createLinearGradient(0,HZ,0,1920);g.addColorStop(0,'rgba(5,8,24,.35)');g.addColorStop(1,'rgba(3,4,12,.88)');x.fillStyle=g;x.fillRect(0,HZ,1080,650);
 for(let k=0;k<60;k++){const yy=HZ+8+Math.pow(rnd(k),1.6)*380,w=20+rnd(k*3)*110;x.globalAlpha=(.05+.14*glow)*(.5+.5*Math.sin(T*4+k*2));x.fillStyle=col;x.fillRect(540+(rnd(k*5)-.5)*900-w/2,yy,w,2.5)}x.restore();x.globalAlpha=1;
 const sh='#04050d';x.fillStyle=sh;for(const[X,H]of[[-10,520],[62,400],[128,470],[190,300],[910,330],[972,500],[1050,620]]){const by=1600+rnd(X)*30;x.fillRect(X-6,by-30,12,340);for(let k=0;k<9;k++){const yy=by-H+k*H/9,w=(k+1.4)*H*.027+12;x.beginPath();x.moveTo(X,yy-H*.07);x.lineTo(X+w,yy+H*.13);x.lineTo(X-w,yy+H*.13);x.fill()}}
 x.beginPath();x.moveTo(0,1600);x.quadraticCurveTo(300,1520,560,1590);x.quadraticCurveTo(800,1650,1080,1560);x.lineTo(1080,1920);x.lineTo(0,1920);x.fill();
 astro(470,1588,150,col,{arm:glow>.6?.9:.2,swing:glow>.6?.12*Math.sin(T*6):0})}
function draw(T){let cur,a0,sun=T>=15.4;
 if(T<2.8){const k=1;sky(0,0,T,'#ffc28a',1);const rw=ez((T-2.2)/.55);body('jupiter',540,720+rw*1500,P[5].r,'#ffc28a');const gl=1-rw;land(mixc6('#cfd6ea','#ffc28a',gl),lp(.3,1,gl),T);topfade(620,.8*(1-rw*.5));x.globalAlpha=1-ez((T-2.05)/.3);txt('WHAT IF OUR MOON',540,270,118,IV,{st:20});txt('WAS A PLANET?',540,425,146,YE,{st:22});if(T>.5)txt('SAME DISTANCE. TRUE SIZE.',540,1410,62,IV,{st:15,s:back((T-.5)/.3)});x.globalAlpha=1;return}
 if(!sun){const i=P.findIndex(p=>T<p[4]),p=P[i],d=T-p[3],e=p[4]-T,up=out(d/.7),dn=ez((.3-e)/.3),gl=cl(.22+p.r/300)*Math.min(up,1-dn*.5);
  const cy=p[0]=='moon'||p[0]=='mars'?800:p[0]=='earth'?800:p[0]=='neptune'?800:780;
  sky(0,0,T,p[5],gl);const Y=lp(HZ+p.r*1.2+60,cy,up)+Math.sin(T*.8)*4+dn*dn*900;body(p[0],540,Y,p.r,p[5]);land(p[5],gl,T);
  if(p.r<80&&up>.9){const a=cl((up-.9)/.1)*(1-dn);x.globalAlpha=a;x.strokeStyle=YE;x.lineWidth=4;x.setLineDash([10,9]);x.beginPath();x.arc(540,cy,p.r+34,T*.6,T*.6+6.283);x.stroke();x.setLineDash([]);x.globalAlpha=1}
  if(p.r>120){const a=ez((d-.55)/.3)*(1-dn);x.globalAlpha=a;const mx=175,my=1010;x.drawImage(im['h_moon.png'],mx-P[0].r,my-P[0].r,2*P[0].r,2*P[0].r);x.strokeStyle=YE;x.lineWidth=4;x.beginPath();x.arc(mx,my,P[0].r+14,0,7);x.stroke();txt('REAL MOON',mx,my+74,40,YE,{st:12});x.globalAlpha=1}
  topfade(600,.8);const ps=back(d/.3);txt(p[1],540,300,p[1].length>9?120:160,IV,{st:20,s:lp(.7,1,ps),a:cl(d/.08)*(1-dn),max:960});if(d>.45)txt(p[6],540,410,68,YE,{st:16,s:back((d-.45)/.28),a:1-dn,max:960});return}
 const t=T-15.4;// the Sun
 if(t<2.6){const u=ez(t/1.2),q=1.15+t*.06;x.save();x.translate(540,640);x.scale(q,q);x.rotate(-.06+t*.02);x.globalAlpha=1;const s=im['sun.jpg'];x.drawImage(s,-1900,-920,3800,1846);x.restore();x.save();x.globalCompositeOperation='screen';x.globalAlpha=.5;x.translate(540,700);x.rotate(.3-t*.03);x.drawImage(im['sun.jpg'],-1700,-1000,3400,2000);x.restore();
  const sh2='#1c0500';x.fillStyle=sh2;x.beginPath();x.moveTo(0,1600);x.quadraticCurveTo(300,1520,560,1590);x.quadraticCurveTo(800,1650,1080,1560);x.lineTo(1080,1920);x.lineTo(0,1920);x.fill();const j=Math.sin(T*60)*3;astro(470+j,1588,150,'#ff7a1a',{arm:1.2,swing:.2*Math.sin(T*20)});
  x.fillStyle=`rgba(255,255,245,${Math.exp(-t*5)})`;x.fillRect(0,0,1080,1920);txt('THE SUN?',540,330,190,IV,{st:26,s:lp(.6,1,back((t-.1)/.3)),a:cl((t-.1)/.1)});if(t>.95)txt("YOU CAN'T SEE THE EDGE",540,450,72,YE,{st:17,s:back((t-.95)/.3)})}
 else{const u=t-2.6,z=ez(u/.9),R=lp(2600,430,z),E=430/695.7,ex=540;x.fillStyle='#05060c';x.fillRect(0,0,1080,1920);stars(200,5,0,0,1080,1920,.9);const cx=540,cy=980;g=x.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.35);g.addColorStop(0,'rgba(255,150,30,.6)');g.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.drawImage(im['h_sun.png'],cx-R,cy-R,2*R,2*R);
  const k=R/695.7,ox=cx-384.4*k*.82,oy=cy+384.4*k*.57;if(u>.75){const a=ez((u-.75)/.3);x.globalAlpha=a;x.strokeStyle=INK;x.lineWidth=9;x.setLineDash([16,12]);x.beginPath();x.moveTo(ox,oy);x.lineTo(cx,cy);x.stroke();x.strokeStyle=IV;x.lineWidth=4;x.stroke();x.setLineDash([]);
   for(const[X,Y,r,c1]of[[ox,oy,17,'#4fb3ff'],[cx,cy,9,IV]]){x.fillStyle=INK;x.beginPath();x.arc(X,Y,r+5,0,7);x.fill();x.fillStyle=c1;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
   txt('EARTH (NOT TO SCALE)',ox+10,oy+70,44,IV,{st:12});txt("WHERE THE MOON IS",cx+20,cy-30,44,IV,{st:12});x.globalAlpha=1}
  topfade(520,.75);txt("WE'D BE INSIDE IT",540,320,146,YE,{st:22,s:lp(.7,1,back((u-.1)/.3)),a:cl((u-.1)/.1),max:970});if(u>1.2)txt('GOOD THING IT STAYS OVER THERE',540,430,60,IV,{st:15,s:back((u-1.2)/.3),max:960})}
}
function mixc6(a,b,q){const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(lp(v,B[i],q)).toString(16).padStart(2,'0')).join('')}
window.ready=load([...P.map(p=>'h_'+p[0]+'.png'),'h_sun.png','sun.jpg']).then(()=>P.map(p=>[p[0],+(p.r/PX*2).toFixed(2),+(p.r/P[0].r).toFixed(1)]));
