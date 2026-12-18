const DUR=40*Q+.6;
const FRZ={hl:[-58,-82],hr:[58,-82],mouth:'open',eyes:'happy',fl:[-34,0],fr:[34,0]};
const fin=(b,P)=>b>=39?blendP(P,FRZ,(b-39)/.2):P;
const CAST=[
 {ch:STONE,X:540,Y:1292,s:.6,h:290,mv:b=>{if(b<25){const sh=b>=24?Math.sin(b*90)*3*(b-24):0;return{hl:[22,60],hr:[34,-94],tilt:-.12,lean:.03,mouth:'flat',eyes:'blank',fl:[-24,0],fr:[26,0],sx:sh,crack:b>=24.3}}return b>=39?blendP(MV.robot(39),{hl:[-80,0],hr:[80,0],mouth:'o',eyes:'blank'},(b-39)/.2):MV.robot(b)}},
 {ch:MAIL,X:215,Y:1420,s:.6,h:295,mv:b=>b<4?MV.idle(b):fin(b,MV.running(b))},
 {ch:DOG,X:870,Y:1425,s:.58,h:240,mv:b=>b<4?{...MV.idle(b),hl:[-12,28],hr:[12,28],mouth:'open'}:fin(b,MV.wiggle(b))},
 {ch:GRANNY,X:190,Y:1660,s:.8,h:262,mv:b=>b<4?{...MV.idle(b),hr:[8,66],cane:1}:fin(b,MV.granny(b))},
 {ch:MAYOR,X:885,Y:1660,s:.76,h:330,mv:b=>b<4?{...MV.idle(b),hl:[34,52],hr:[-34,52]}:fin(b,MV.shimmy(b))},
 {ch:DAVE,X:540,Y:1700,s:.8,h:300,mv:b=>{if(b<32){const P=MV.crossed(b);P.look=b>=28?Math.sin(b*1.6):0;return P}if(b<34){const P=MV.crossed(b*2);P.brow=0;P.mouth=b<33?'flat':'smile';P.tilt=.12*Math.sin(PI*b*2);P.look=-.8;return P}if(b<39)return MV.wild(b-34);return blendP(MV.wild(5),MV.split(46),(b-39)/.25)}}];
const [STA,MAI,DG,GR,MY,DV]=CAST;
const close=(c,zf=1,b0,b1)=>({foc:c,b0,b1,x:c.X,y:c.Y-c.h*.5*c.s,z:820/(c.h*c.s)*zf,ay:1170});
const SH=[{b0:0,b1:4,x:540,y:960,z:1,z2:1.05,pulse:false},{b0:4,b1:8,x:540,y:1010,z:1.03,z2:1.12},close(GR,1,8,12),close(MAI,1,12,16),close(DG,1.05,16,20),close(MY,.95,20,24),close(STA,1,24,28),close(DV,.85,28,32),{...close(DV,1.25,32,34),y:DV.Y-DV.h*.72*DV.s,pulse:false},{b0:34,b1:41,x:540,y:1450,z:1.12,z2:1.22,ay:1290}];
const CAP=[[0,4,'IN THIS TOWN...',null],[4,8,'IN THIS TOWN','EVERYONE DANCES'],[8,12,'EVEN','GRANDMA'],[12,16,'EVEN','THE MAILMAN'],[16,20,'EVEN','THE DOG'],[20,24,'EVEN','THE MAYOR'],[24,28,'EVEN','THE STATUE'],[28,32,'EXCEPT','DAVE',IV],[32,34,'...UNTIL','THE BEAT DROPS'],[34,41,'NOW','EVERYONE DANCES']];
function fountain(T){ell(540,1442,245,52,0,'#c3c8d0',9);ell(540,1434,212,36,0,'#4fa8f2',6);x.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<6;k++){x.beginPath();x.ellipse(540+(rnd(k)-.5)*300,1434+(rnd(k*3)-.5)*30,18,3,0,0,TAU);x.fill()}
 fillO(()=>x.rect(506,1300,68,140),'#b9bec6',8);fillO(()=>x.rect(482,1290,116,20),'#a7adb5',8);
 x.fillStyle='#bfe6ff';for(const s of[-1,1])for(let k=0;k<9;k++){const u=(T*1.3+k/9)%1;x.globalAlpha=1-u*.6;x.beginPath();x.arc(540+s*(40+150*u),1395-110*u+190*u*u,6-3*u,0,TAU);x.fill()}x.globalAlpha=1}
function draw(T){const b=T/Q,c=shotAt(SH,b);x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);camAt(c,b);
 town(false,T,b);fountain(T);
 const foc=c.s.foc;for(const a of CAST){if(foc&&a!==foc&&a.Y>foc.Y)continue;dancer(a.ch,a.X,a.Y,a.s,a.mv(b),T)}
 if(b>=4){const t=(b-4)*Q;x.save();x.translate(222-420*t,1556-1100*t+1500*t*t);x.rotate(-14*t);line2([0,-48,0,46],8,'#8a5428',7);line2([0,-48,-14,-54,-20,-42],8,'#8a5428',7);x.restore()}
 chips(540,1292-150*.6,.6,(b-25)*Q,16,'#aab0b8',5);
 if(b>=25&&b<27){const t=(b-25)*Q;x.fillStyle=`rgba(230,232,236,${.55*(1-t/.9)})`;for(let k=0;k<7;k++){x.beginPath();x.arc(540+(rnd(k)-.5)*120*(1+t*2),1200+(rnd(k*2)-.5)*100-60*t,30+60*t,0,TAU);x.fill()}}
 flash(SH,b);caption(CAP,b)}
window.ready=load(['h_moon.png']).then(()=>CAST.map(a=>a.ch===DAVE?'dave':a.X));
