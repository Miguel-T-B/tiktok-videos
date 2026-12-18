function town(night,T,b,opts={}){const H0=opts.h0??1330,HS=opts.hs??1;
 let g=x.createLinearGradient(0,0,0,H0);if(night){g.addColorStop(0,'#070a26');g.addColorStop(.7,'#2a1f5e');g.addColorStop(1,'#4a2c74')}else{g.addColorStop(0,'#3f97ff');g.addColorStop(.65,'#8fc6ff');g.addColorStop(1,'#ffd6a6')}x.fillStyle=g;x.fillRect(-1200,-1500,3480,H0+1500);
 if(night){stars(160,11,-200,0,1480,H0-300,.9);x.fillStyle='rgba(255,246,214,.18)';x.beginPath();x.arc(860,300,120,0,TAU);x.fill();circ(860,300,70,'#fff2c9',0)}
 else{x.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<5;k++){const cx=((rnd(k*7)*1400+T*14*(1+rnd(k)))%1600)-260,cy=320+rnd(k*3)*420,s=.7+rnd(k*5)*.7;for(const[a,c2,r]of[[-60,10,48],[-10,-14,64],[48,6,46],[0,18,52]]){x.beginPath();x.arc(cx+a*s,cy+c2*s,r*s,0,TAU);x.fill()}}}
 x.fillStyle=night?'#1d1840':'#9fc59a';x.beginPath();x.moveTo(-200,H0);for(let i=0;i<=30;i++){const u=i/30;x.lineTo(-200+u*1480,H0-260-80*Math.sin(u*5+1)-40*Math.sin(u*13))}x.lineTo(1280,H0);x.fill();
 if(opts.behind)opts.behind();
 const C=['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#c77dff','#ff9f45','#ff7eb6'];let X0=-60,i=0;
 while(X0<1140){const w=150+rnd(i*3.1)*70,h=(300+rnd(i*5.7)*150)*HS,col=C[i%C.length],top=H0-h,dark=night?.55:0;const cc=night?mixc(col,'#1a1640',.55):col;
  fillO(()=>x.rect(X0,top,w,h+4),cc,8);
  if(i%2){fillO(()=>{x.moveTo(X0-14,top+2);x.lineTo(X0+w/2,top-70*HS);x.lineTo(X0+w+14,top+2);x.closePath()},night?'#3b2338':'#b5413d',8)}else{fillO(()=>x.rect(X0-8,top-18,w+16,22),night?'#2d2a4a':'#efe6d8',7)}
  const ww=w*.22,wh=Math.min(64,h*.17);for(let r=0;r<2;r++)for(let c2=0;c2<2;c2++){const wx=X0+w*.18+c2*w*.42,wy=top+h*.16+r*h*.3;const lit=night&&rnd(i*9+r*3+c2)>.25;if(lit){x.fillStyle='rgba(255,200,90,.25)';x.beginPath();x.arc(wx+ww/2,wy+wh/2,ww*1.1,0,TAU);x.fill()}fillO(()=>x.rect(wx,wy,ww,wh),lit?'#ffd36b':night?'#2a2f55':'#bfe3ff',6);x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.moveTo(wx+ww/2,wy);x.lineTo(wx+ww/2,wy+wh);x.stroke()}
  if(i%3==1){fillO(()=>x.roundRect(X0+w*.36,H0-h*.28,w*.28,h*.28+4,[16,16,0,0]),night?'#2a1c1c':'#7a4a2a',6)}
  if(i%3==2){const aw=w*.86,ax=X0+w*.07,ay=top+h*.62;for(let s=0;s<6;s++){x.fillStyle=s%2?'#fff':(night?'#7a2a3a':'#e23b3b');x.fillRect(ax+s*aw/6,ay,aw/6+.5,26)}x.lineWidth=5;x.strokeStyle=INK;x.strokeRect(ax,ay,aw,26)}
  X0+=w+6;i++}
 // plaza
 g=x.createLinearGradient(0,H0,0,1920);g.addColorStop(0,night?'#3c416a':'#f0dfbf');g.addColorStop(1,night?'#272b4d':'#e2c99d');x.fillStyle=g;x.fillRect(-1200,H0,3480,1400);x.fillStyle=INK;x.fillRect(-1200,H0-3,3480,7);
 x.strokeStyle=night?'rgba(0,0,0,.25)':'rgba(150,115,70,.35)';x.lineWidth=3;let y=H0+30,hgt=16;while(y<2100){x.beginPath();x.moveTo(-1200,y);x.lineTo(2280,y);x.stroke();const off=(Math.floor(y)%2)*40;for(let xx=-1200+off;xx<2280;xx+=hgt*5){x.beginPath();x.moveTo(xx,y-hgt);x.lineTo(xx,y);x.stroke()}y+=hgt;hgt*=1.16}
 // bunting
 if(opts.bunt!==false)for(const[y0,sag,ph]of[[560,90,0],[720,70,1.7]]){const sw2=Math.sin(PI*b+ph)*6;x.strokeStyle=INK;x.lineWidth=4;x.beginPath();for(let k=0;k<=40;k++){const u=k/40,xx=-40+u*1160,yy=y0+sag*4*u*(1-u);k?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
  for(let k=1;k<22;k++){const u=k/22,xx=-40+u*1160,yy=y0+sag*4*u*(1-u);const col=C[(k+(ph?3:0))%7];x.save();x.translate(xx,yy);x.rotate(sw2*.02*Math.sin(k));fillO(()=>{x.moveTo(-16,0);x.lineTo(16,0);x.lineTo(0,38);x.closePath()},night?mixc(col,'#1a1640',.3):col,5);if(night){x.fillStyle='rgba(255,220,120,.9)';x.beginPath();x.arc(0,4,5,0,TAU);x.fill()}x.restore()}}
 for(const lx of[14,1066]){line2([lx,1930,lx,1180],16,'#2b2d3a',8);fillO(()=>x.roundRect(lx-26,1120,52,66,12),night?'#ffe08a':'#f4f1e6',8);if(night){g=x.createRadialGradient(lx,1150,10,lx,1150,190);g.addColorStop(0,'rgba(255,214,110,.45)');g.addColorStop(1,'rgba(255,214,110,0)');x.fillStyle=g;x.beginPath();x.arc(lx,1150,190,0,TAU);x.fill()}fillO(()=>{x.moveTo(lx-34,1124);x.lineTo(lx+34,1124);x.lineTo(lx,1092);x.closePath()},'#2b2d3a',7)}
}
function camAt(c,b){const z=c.z;x.setTransform(z,0,0,z,540-c.x*z,(c.ay||960)-c.y*z)}
function shotAt(S,b){let s=S[0];for(const q of S)if(b>=q.b0)s=q;const u=cl((b-s.b0)/(s.b1-s.b0)),punch=1+.1*Math.pow(1-cl((b-s.b0)/.55),3)*(s.b0>0?1:0);return{x:s.x,y:s.y,ay:s.ay,z:lp(s.z,s.z2??s.z*1.04,ez(u))*punch*(1+(s.pulse===false?0:.012*bt(b))),s}}
function flash(S,b){let a=0;for(const q of S){const d=(b-q.b0)*Q;if(q.b0>0&&d>=0&&d<.3)a=Math.max(a,.45*Math.exp(-d*14))}if(a>0){x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(255,255,255,${a})`;x.fillRect(0,0,1080,1920)}}
function caption(C,b){x.setTransform(1,0,0,1,0,0);topfade(640,.9);for(const[b0,b1,l1,l2,c2]of C){if(b<b0||b>=b1)continue;const t=(b-b0)*Q,p=back(t/.26),a=cl(t/.06);if(l1)txt(l1,540,l2?300:400,l2?100:150,IV,{st:18,s:lp(.7,1,p),a,max:990});if(l2){const t2=Math.max(0,t-(l1?.12:0));txt(l2,540,l1?470:420,156,c2||YE,{st:22,s:lp(.6,1,back(t2/.26)),a:cl(t2/.06),max:1000})}}}
function chips(X,Y,s,t,n,col,seed){if(t<0||t>1.4)return;for(let k=0;k<n;k++){const a=-PI/2+(rnd(k*3+seed)-.5)*2.6,v=420+rnd(k+seed)*520,px=X+Math.cos(a)*v*t*s/0.62*.62,py=Y+(Math.sin(a)*v*t+900*t*t)*s;const r=(7+rnd(k*7+seed)*12)*s;x.save();x.translate(px,py);x.rotate(t*8*(rnd(k)-.5));fillO(()=>{x.moveTo(-r,-r*.6);x.lineTo(r*.8,-r);x.lineTo(r,r*.7);x.lineTo(-r*.6,r);x.closePath()},col,4*s);x.restore()}}
