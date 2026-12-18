const DUR=40*Q+.6;
const SHEET={jupiter:{img:'r2_jupiter.webp',n:120,cols:12,size:400},venus:{img:'r2_venus.webp',n:120,cols:12,size:400}};
const moonX=b=>b>=12&&b<16?395-26*(b-12):395;
const PL=[
 {n:'mars',X:150,Y:1290,R:46,limb:'#b5482a',hand:'#ffb08a',mv:b=>MV.bounce(b)},
 {n:'venus',X:345,Y:1290,R:58,limb:'#c98a3a',hand:'#ffe0a8',mv:b=>b>=24&&b<26?{...MV.armsup(b),hl:[-70,-20],hr:[70,-20],lean:.08*Math.sin(TAU*b)}:MV.armsup(b),sheet:1},
 {n:'jupiter',X:720,Y:1295,R:90,limb:'#b07040',hand:'#ffd2a1',mv:b=>b>=26&&b<28?{drop:14*bt(b),hl:[-60*Math.cos(TAU*2*b),-60*Math.sin(TAU*2*b)],hr:[60*Math.cos(TAU*2*b),60*Math.sin(TAU*2*b)],sx:8*Math.sin(TAU*2*b),mouth:'open',eyes:'happy',fl:[-30,0],fr:[30,0]}:MV.shimmy(b),sheet:1},
 {n:'neptune',X:935,Y:1290,R:54,limb:'#2546b8',hand:'#9fb6ff',mv:b=>MV.running(b)},
 {n:'earth',X:165,Y:1640,R:74,limb:'#2a62c4',hand:'#9fd0ff',mv:b=>{const P=MV.bounce(b);P.lean=.41+.12*Math.sin(PI*b);P.tilt=-.1;return P}},
 {n:'moon',X:395,Y:1640,R:50,limb:'#7d828c',hand:'#e6e8ee',mv:b=>{if(b<12||b>=16)return MV.armsup(b);const i=Math.floor(b*2),f=b*2-i,A=i%2==0;return{fl:[A?lp(-34,10,f):-14,A?0:-12],fr:[A?14:lp(34,-10,f),A?-12:0],hl:[-34,46],hr:[30,30-14*Math.sin(TAU*b)],tilt:-.12,lean:-.05,drop:6,mouth:'smile',eyes:'open',look:-1}}},
 {n:'saturn',X:640,Y:1640,R:64,limb:'#b98d4a',hand:'#ffe9b8',ring:1,mv:b=>{const c2=Math.cos(TAU*b);return{sx:12*c2,lean:-.07*c2,hl:[-40,-84],hr:[40,-84],fl:[-26,0],fr:[26,0],drop:6*bt(b),mouth:'open',eyes:'happy'}}},
 {n:'uranus',X:895,Y:1640,R:64,limb:'#36a0ad',hand:'#c8fbff',mv:b=>{if(b<20||b>=24)return MV.wiggle(b);const H=-87.8+68,th=TAU*b;return{rot:1.71+.1*Math.sin(TAU*b),drop:68,fl:[-30+24*Math.cos(th),H+70+18*Math.sin(th)],fr:[30+24*Math.cos(th+PI),H+70+18*Math.sin(th+PI)],hl:[-46,-30+30*Math.sin(th*2)],hr:[46,-30-30*Math.sin(th*2)],mouth:'open',eyes:'happy'}}},
 {n:'pluto',X:1000,Y:1880,R:34,limb:'#a56d55',hand:'#ffd6c2',mv:b=>b<28?{...MV.idle(b),eyes:'sad',mouth:'sad',hl:[-6,40],hr:[6,40],look:-1}:b<32?{...MV.idle(b),eyes:'sad',mouth:'sad',tilt:-.1,hl:[-4,46],hr:[4,46],drop:8}:b<34?{...MV.idle(b*2),eyes:'open',mouth:'smile',look:-.5,tilt:.1}:MV.wild(b-34)}];
const P=Object.fromEntries(PL.map(p=>[p.n,p]));
const pos=(p,b)=>{if(p.n=='pluto'&&b>=34)return[540,1810,58];if(p.n=='moon')return[moonX(b),p.Y,p.R];return[p.X,p.Y,p.R]};
const closeP=(n,b0,b1,zf=1,dy=1.55)=>{const p=P[n];return{foc:p,b0,b1,x:p.X,y:p.Y-dy*p.R,z:820/(3.1*p.R)*zf,ay:1170}};
const SH=[{b0:0,b1:4,x:540,y:960,z:1,z2:1.04,pulse:false},{b0:4,b1:8,x:540,y:1000,z:1.02,z2:1.1},closeP('earth',8,12),{...closeP('moon',12,16),track:1},closeP('saturn',16,20,.82),closeP('uranus',20,24,.95,1.0),closeP('venus',24,26),closeP('jupiter',26,28,.95),closeP('pluto',28,32,.8,1.4),closeP('pluto',32,34,.95,1.2),{b0:34,b1:41,x:540,y:1480,z:1.1,z2:1.18,ay:1260}];
const CAP=[[0,4,'IN THIS SOLAR SYSTEM...',null],[4,8,'IN THIS SOLAR SYSTEM','EVERYONE DANCES'],[8,12,'EARTH DANCES','AT A 23.4\u00b0 TILT'],[12,16,'THE MOON?','THE MOONWALK'],[16,20,'SATURN BROUGHT','ITS OWN HULA HOOP'],[20,24,'URANUS DANCES','ON ITS SIDE'],[24,26,'VENUS SPINS','BACKWARDS'],[26,28,'JUPITER SPINS','THE FASTEST'],[28,32,'EXCEPT PLUTO.','NOT A PLANET',IV],[32,34,'...PLUTO',"DIDN'T CARE"],[34,41,'PLUTO','DANCES HARDEST']];
const HUES=['#ff3b8d','#ffd23f','#39e6ff','#7c5cff','#4dff9a','#ff7a2f'];
function stage(T,b){let g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#070318');g.addColorStop(1,'#2b0d55');x.fillStyle=g;x.fillRect(-1200,-1200,3480,2400);
 for(const[nx,ny,nr,nc]of[[200,520,380,'rgba(120,60,255,.22)'],[880,380,420,'rgba(255,60,170,.16)'],[540,900,520,'rgba(60,140,255,.14)']]){g=x.createRadialGradient(nx,ny,0,nx,ny,nr);g.addColorStop(0,nc);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(nx-nr,ny-nr,2*nr,2*nr)}
 stars(220,4,-300,-300,1680,1400,.9);
 x.save();x.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const s=k%2?1:-1,ox=540+s*300,a=-PI/2+s*(.35+.5*Math.sin(T*1.3+k))+(k-2.5)*.08;x.strokeStyle=HUES[(k+Math.floor(b/2))%6];x.globalAlpha=.32;x.lineWidth=7;x.beginPath();x.moveTo(ox,960);x.lineTo(ox+Math.cos(a)*1600,960+Math.sin(a)*1600);x.stroke()}x.restore();x.globalAlpha=1;
 // floor
 const VY=760,ys=[1080,1125,1182,1255,1350,1475,1640,1860,2160];x.fillStyle='#120826';x.fillRect(-1200,1080,3480,1400);
 for(let r=0;r<ys.length-1;r++)for(let c2=-9;c2<9;c2++){const w0=(ys[r]-VY)*.34,w1=(ys[r+1]-VY)*.34,on=rnd(r*31+c2*7+Math.floor(b)*13)>.55;if(!on)continue;const col=HUES[Math.floor(rnd(r*5+c2*3+Math.floor(b))*6)];x.globalAlpha=.55*(.5+.5*bt(b));x.fillStyle=col;x.beginPath();x.moveTo(540+c2*w0,ys[r]);x.lineTo(540+(c2+1)*w0,ys[r]);x.lineTo(540+(c2+1)*w1,ys[r+1]);x.lineTo(540+c2*w1,ys[r+1]);x.closePath();x.fill()}
 x.globalAlpha=1;x.strokeStyle='rgba(190,150,255,.55)';x.lineWidth=3;for(const y of ys){x.beginPath();x.moveTo(-1200,y);x.lineTo(2280,y);x.stroke()}for(let c2=-9;c2<=9;c2++){x.beginPath();x.moveTo(540+c2*(1080-VY)*.34,1080);x.lineTo(540+c2*(2160-VY)*.34,2160);x.stroke()}
}
function sunDJ(T,b){const X=540,Y=690,R=215,sw=.05*Math.sin(PI*b);let g=x.createRadialGradient(X,Y,R*.8,X,Y,R*1.7);g.addColorStop(0,`rgba(255,170,40,${.55+.25*bt(b)})`);g.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=g;x.fillRect(X-R*1.8,Y-R*1.8,R*3.6,R*3.6);
 x.save();x.translate(X,Y+5*bt(b));x.rotate(sw);
 line2([-R*1.0,-40,-R*1.05,-R*.25,-R*.7,-R*.92,0,-R*1.07,R*.7,-R*.92,R*1.05,-R*.25,R*1.0,-40],26,'#222033',10);
 x.drawImage(im['h_sun.png'],-R,-R,2*R,2*R);
 for(const s of[-1,1])fillO(()=>x.roundRect(s*R*1.02-30,-90,60,110,22),'#2c2a44',10);
 x.save();x.scale(R/80,R/80);pface({mouth:'open',eyes:'open'},{shades:1});x.restore();x.restore();
 fillO(()=>x.roundRect(185,925,710,165,24),'#1b1233',10);x.strokeStyle=HUES[Math.floor(b)%6];x.lineWidth=8;x.beginPath();x.moveTo(205,938);x.lineTo(875,938);x.stroke();
 for(let k=0;k<12;k++){const h=20+60*rnd(k*7+Math.floor(b*2))*(.4+.6*bt(b*2));x.fillStyle=HUES[k%6];x.fillRect(250+k*50,1070-h,30,h)}
 for(const dx of[360,720]){ell(dx,932,118,30,0,'#2b2b38',8);x.save();x.translate(dx,932);x.scale(1,.25);x.rotate(T*6);x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=3;for(const r of[40,70,95]){x.beginPath();x.arc(0,0,r,0,4);x.stroke()}x.restore();ell(dx,932,22,7,0,'#ff3b8d',4)}
 fillO(()=>x.roundRect(500,906,80,34,6),'#3a3550',7);
 const sc=Math.sin(TAU*b*2)*30;for(const[s,tx,ty]of[[-1,360+sc,930],[1,560+10*Math.sin(TAU*b),915]]){const sh=[X+s*R*.86,Y+R*.4];const a=ik2(...sh,tx,ty,120,120,s);line2([sh[0],sh[1],a[0],a[1],a[2],a[3]],22,'#f08a1e',9);circ(a[2],a[3],18,'#ffd27a',7)}}
function arrow(c,R,dir,T){x.save();x.translate(c[0],c[1]);x.strokeStyle=YE;x.lineWidth=10;x.lineCap='round';const a0=.25*PI,a1=.75*PI;x.save();x.scale(1,.42);x.beginPath();x.arc(0,30,R*1.35,a0,a1);x.lineWidth=12+8;x.strokeStyle=INK;x.stroke();x.lineWidth=12;x.strokeStyle=YE;x.stroke();x.restore();
 const ea=dir>0?a0:a1,ex=Math.cos(ea)*R*1.35,ey=30*.42+Math.sin(ea)*R*1.35*.42;x.save();x.translate(ex,ey);x.rotate(dir>0?-.55:PI+.55);fillO(()=>{x.moveTo(22,0);x.lineTo(-12,-18);x.lineTo(-12,18);x.closePath()},YE,7);x.restore();x.restore()}
function draw(T){const b=T/Q;let c=shotAt(SH,b);if(c.s.track){c.x=moonX(b)}x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);camAt(c,b);
 stage(T,b);sunDJ(T,b);
 const foc=c.s.foc,list=[...PL].sort((a,b2)=>pos(a,b)[1]-pos(b2,b)[1]);
 if(b>=34){const g=x.createRadialGradient(540,1700,10,540,1700,260);g.addColorStop(0,'rgba(255,120,190,.55)');g.addColorStop(1,'rgba(255,120,190,0)');x.fillStyle=g;x.fillRect(260,1420,560,560)}
 for(const p of list){const[X,Y,R]=pos(p,b);if(foc&&p!==foc&&Y>foc.Y)continue;if(b<4&&p.n!='pluto'){}
  let pz=b<4?{...MV.idle(b),eyes:'open',mouth:'smile'}:p.mv(b);if(p.n=='pluto')pz=p.mv(b);if(b>=39&&p.n!='uranus')pz=blendP(pz,{hl:[-58,-82],hr:[58,-82],mouth:'open',eyes:'happy',fl:[-30,0],fr:[30,0]},(b-39)/.2);
  const o={img:'h_'+p.n+'.png',limb:p.limb,hand:p.hand,ring:p.ring};if(p.ring)o.hula=[16*Math.cos(TAU*b),6*Math.sin(TAU*b)+20,.12*Math.sin(TAU*b)];
  if(p.n=='jupiter'){o.sheet=SHEET.jupiter;o.frame=b<26||b>=28?b*3:b*28;if(b>=26&&b<28)o.front=(cc)=>arrow(cc,80,1,T)}
  if(p.n=='venus'){o.sheet=SHEET.venus;o.frame=b>=24&&b<26?-b*18:-b*1.5;if(b>=24&&b<26)o.front=(cc)=>arrow(cc,80,-1,T)}
  planetDancer(o,X,Y,R,pz,T);
  if(p.n=='pluto'&&b>=27.5&&b<33.4){const a=cl((b-27.5)/.4)*(1-cl((b-32.6)/.8)),cx=X,cy=Y-R*3.7-(b>=32.6?(b-32.6)*60:0);x.globalAlpha=a;x.strokeStyle='#7fb8ff';x.lineWidth=3;for(let k=0;k<12;k++){const u=(T*2.6+k/12)%1,rx=cx-R*1.3+rnd(k)*R*2.6;x.beginPath();x.moveTo(rx,cy+R*.6+u*R*2.6);x.lineTo(rx-3,cy+R*.6+u*R*2.6+14);x.stroke()}
   x.fillStyle='#8a8fa3';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();for(const[dx,dy,r]of[[-R*.9,0,R*.6],[-R*.2,-R*.4,R*.75],[R*.6,-R*.1,R*.62],[R*1.1,R*.15,R*.45]])x.moveTo(cx+dx+r,cy+dy),x.arc(cx+dx,cy+dy,r,0,TAU);x.stroke();x.fill();x.fillRect(cx-R*1.4,cy,R*2.9,R*.6);x.globalAlpha=1}}
 flash(SH,b);caption(CAP,b)}
window.ready=load(['h_sun.png',...PL.map(p=>'h_'+p.n+'.png'),'r2_jupiter.webp','r2_venus.webp']).then(()=>'ok');
