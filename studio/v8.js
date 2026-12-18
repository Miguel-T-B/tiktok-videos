const DUR=32*Q+.7,MK=.9,MX=540;
const MCOL='#7b3fe6';
function monY(b){return b<3?1125+8*Math.sin(b*3):lp(1125,770,ez((b-3)/1))}
function heart(X,Y,s,col){fillO(()=>{x.moveTo(X,Y+s*.9);x.bezierCurveTo(X-s*1.3,Y+s*.1,X-s*.9,Y-s*.95,X,Y-s*.35);x.bezierCurveTo(X+s*.9,Y-s*.95,X+s*1.3,Y+s*.1,X,Y+s*.9);x.closePath()},col,8)}
function mBody(X,Y,k,st,T){x.save();x.translate(X,Y);x.rotate(st.sway||0);x.scale(k*(1+(1-(st.sq||1))*.6),k*(st.sq||1));
 for(const s of[-1,1])fillO(()=>{x.moveTo(s*110,-350);x.quadraticCurveTo(s*160,-470,s*250,-530);x.quadraticCurveTo(s*232,-430,s*220,-320);x.closePath()},'#f3e3c3',13);
 const g=x.createRadialGradient(-130,-260,40,0,0,560);g.addColorStop(0,'#ad7dff');g.addColorStop(1,'#5524be');
 fillO(()=>{const n=96;for(let i=0;i<=n;i++){const a=i/n*TAU,r=i%2?1.045:.985,sy=Math.sin(a);x.lineTo(Math.cos(a)*370*r,sy*440*r+(sy>0?sy*160:0))}x.closePath()},g,13);
 x.fillStyle='rgba(200,170,255,.25)';x.beginPath();x.ellipse(0,250,230,220,0,0,TAU);x.fill();
 const e=st.eye||'open',lx=(st.lx||0)*46,ly=(st.ly||0)*46;
 if(e=='happy'){x.lineCap='round';x.lineWidth=28;x.strokeStyle=INK;x.beginPath();x.arc(0,-110,95,PI*1.12,PI*1.88);x.stroke();
  if(st.cry){x.strokeStyle=INK;x.lineWidth=7;x.fillStyle='#7fd0ff';for(const s2 of[-1,1]){fillO(()=>x.roundRect(s2*112-22,-120,44,400,22),'#7fd0ff',7);for(let j=0;j<5;j++){const u=(T*2.2+j/5)%1;circ(s2*(112+70*u),-60+380*u+260*u*u,13,'#bfe8ff',6)}}}}
 else{circ(0,-150,132,'#fff',13);
  if(e=='heart'){const p=1+.12*bt(st.b||0);heart(0,-150,72*p,'#ff3b5c')}
  else{const ir=e=='narrow'?50:66;circ(lx,-150+ly,ir,'#ffd21f',8);x.fillStyle=INK;x.beginPath();x.arc(lx,-150+ly,ir*.48,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(lx-ir*.3,-150+ly-ir*.32,ir*.2,0,TAU);x.fill()}
  const bl=st.blink||0;if(bl>0||e=='narrow'){x.save();x.beginPath();x.arc(0,-150,126,0,TAU);x.clip();x.fillStyle='#6a35d8';if(e=='narrow'){x.beginPath();x.moveTo(-140,-300);x.lineTo(140,-300);x.lineTo(140,-170);x.lineTo(-140,-205);x.closePath();x.fill();x.fillRect(-140,-100,280,120)}else x.fillRect(-140,-290,280,280*bl);x.restore();x.lineWidth=13;x.strokeStyle=INK;x.beginPath();x.arc(0,-150,132,0,TAU);x.stroke()}
  if(e=='narrow')line2([-150,-320,150,-268],30,'#3d1a8a',12)}
 const mo=st.mo||0,mp=()=>{x.moveTo(-175,60);x.quadraticCurveTo(0,92,175,60);x.quadraticCurveTo(0,190+mo*300,-175,60);x.closePath()};
 fillO(mp,'#3a0b1f',13);x.save();x.beginPath();mp();x.clip();if(mo>.15){x.fillStyle='#ff5d8f';x.beginPath();x.ellipse(0,140+mo*190,120,60,0,0,TAU);x.fill()}
 for(let i=-3;i<=3;i++){const tx=i*48,ty=60+32*(1-(tx/175)**2);fillO(()=>{x.moveTo(tx-20,ty-12);x.lineTo(tx+20,ty-12);x.lineTo(tx,ty+30);x.closePath()},'#fff',5)}x.restore();x.lineWidth=13;x.strokeStyle=INK;x.beginPath();mp();x.stroke();
 x.restore()}
function mArm(X,Y,k,sway,side,t,point){const sa=Math.sin(sway),ca=Math.cos(sway),lx=side*300,ly=40,sh=[X+(lx*ca-ly*sa)*k,Y+(lx*sa+ly*ca)*k];const a=ik2(...sh,...t,290*k,290*k,side);
 line2([sh[0],sh[1],a[0],a[1],a[2],a[3]],92*k,MCOL,13);const an=Math.atan2(a[3]-a[1],a[2]-a[0]);
 const fing=(da,len,w)=>{const ex=a[2]+Math.cos(an+da)*len*k,ey=a[3]+Math.sin(an+da)*len*k;line2([a[2],a[3],ex,ey],w*k,MCOL,12);fillO(()=>{x.save();x.translate(ex,ey);x.rotate(an+da);x.moveTo(w*k*.4,-12*k);x.lineTo(w*k*.4+26*k,0);x.lineTo(w*k*.4,12*k);x.restore()},'#f3e3c3',6)};
 if(point){fing(.95,40,40);fing(-.95,40,40);fing(0,135,44)}else{fing(-.55,70,44);fing(0,78,44);fing(.55,70,44)}
 circ(a[2],a[3],60*k,MCOL,12)}
const V=[{ch:KID,X:205,Y:1665,s:.82,h:262,b0:8,mv:MV.kid},{ch:GRANNY,X:540,Y:1665,s:.82,h:262,b0:14,mv:MV.granny},{ch:MAYOR,X:875,Y:1665,s:.8,h:330,b0:20,mv:MV.lame}];
const [KD,GM,MA]=V;
function vPose(v,b){const nerv={...MV.idle(b),eyes:'wide',brow:-1,mouth:'o',look:v.X<540?.9:-.9};if(b<v.b0)return nerv;
 if(b<v.b0+1.5)return{...MV.point(b),sx:2.5*Math.sin(b*70),look:v.X<540?.6:-.6};if(v===MA&&b>=25.5)return{...MV.point(b),eyes:'wide',mouth:'open',brow:-1,sx:3*Math.sin(b*80)};return v.mv(b-v.b0-1.5)}
const close=(c,zf=1,b0,b1)=>({foc:c,b0,b1,x:c.X,y:c.Y-c.h*.5*c.s,z:820/(c.h*c.s)*zf,ay:1170});
const fshot=(b0,b1,z=1.9)=>({b0,b1,x:540,y:640,z,z2:z*1.05,ay:1060});
const mid=(v,b0,b1)=>({b0,b1,x:lp(540,v.X,.55),y:1220,z:1.3,z2:1.4,ay:1130});
const SH=[{b0:0,b1:4,x:540,y:960,z:1,z2:1.05,pulse:false},{b0:4,b1:8,x:540,y:930,z:1.02,z2:1.1},
 mid(KD,8,9.5),close(KD,1,9.5,12.5),fshot(12.5,14),mid(GM,14,15.5),close(GM,1,15.5,18.5),fshot(18.5,20,1.6),mid(MA,20,21.5),close(MA,.95,21.5,24.5),fshot(24.5,25.5,2.1),{b0:25.5,b1:28,x:700,y:1220,z:1.12,z2:1.16,ay:1080},{b0:28,b1:33,x:540,y:760,z:1.5,z2:1.72,ay:1000}];
const CAP=[[0,4,'IN THIS TOWN...',null],[4,8,'THE MONSTER','DANCES FIRST'],[8,9.5,'THEN IT','PICKS SOMEONE'],[9.5,12.5,'IF IT LIKES','YOUR DANCE...'],[12.5,14,null,"YOU'RE SAFE"],[14,15.5,'NEXT:','GRANDMA'],[15.5,18.5,'GRANDMA','WENT ALL OUT'],[18.5,20,'IT','LOVED IT'],[20,21.5,'NEXT:','THE MAYOR'],[21.5,24.5,'OH NO...','HE CAN\'T DANCE',IV],[24.5,25.5,'IT DID NOT','LIKE THAT',IV],[25.5,28,null,'GULP.'],[28,33,'NOW...','YOUR TURN']];
const tongueP=(u,Mx,My,tx,ty)=>{const cx=760,cy=930,v=1-u;return[v*v*Mx+2*v*u*cx+u*u*tx,v*v*My+2*v*u*cy+u*u*ty]};
function draw(T){const b=T/Q,c=shotAt(SH,b);x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1080,1920);camAt(c,b);
 const Y=monY(b);const dancing=(b>=4&&b<8)||b>=28;const st={b,sway:dancing?.07*Math.sin(PI*b):.025*Math.sin(PI*b*.5),sq:1-.035*bt(b),mo:dancing?.22*bt(b):.04,eye:'open',lx:Math.sin(b*.9)*.6,ly:.2,blink:b<4?0:(b%7<.15?1-Math.abs(b%7-.075)/.075:0)};
 if(b<3){st.lx=Math.sin(b*2.2)*.8;st.ly=.35}
 const tgt=v=>{st.lx=cl((v.X-540)/330,-1,1);st.ly=.75};
 for(const v of V)if(b>=v.b0&&b<v.b0+4.5)tgt(v);
 if(b>=12.5&&b<14){st.eye='heart';st.mo=.45}if(b>=18.5&&b<20){st.eye='happy';st.cry=1;st.mo=.6}
 if(b>=24.5&&b<25.5){st.eye='narrow';tgt(MA);st.mo=0}
 let tu=0,carry=-1;if(b>=25.5&&b<27.2){tgt(MA);st.mo=ez((b-25.5)/.4);if(b>=26&&b<26.35)tu=ez((b-26)/.35);else if(b>=26.35&&b<26.5)tu=1;else if(b>=26.5)tu=1-ez((b-26.5)/.6);if(b>=26.4)carry=tu;if(b>=27.1)st.mo=1-ez((b-27.1)/.1)}
 if(b>=27.2&&b<28){st.eye='happy';st.mo=0;st.sq=1-.08*Math.abs(Math.sin((b-27.2)*TAU*1.25))}
 if(b>=28){st.lx=0;st.ly=.15;st.eye='open'}
 town(true,T,b,{hs:.82,bunt:false,behind:()=>mBody(MX,Y,MK,st,T)});
 // arms
 const rest=s=>[MX+s*420,1005],up=s=>[MX+s*(360+50*Math.sin(PI*b)),Y-400*MK+60*Math.sin(TAU*b+s)];let L=rest(-1),R=rest(1),pL=false,pR=false;
 if(b>=3){if(dancing){L=up(-1);R=up(1)}
  for(const v of V){const w=ez((b-v.b0)/.5)*(1-ez((b-v.b0-1.7)/.6));if(w>0){const s=v.X<540?-1:1,tp=[v.X-s*40,v.Y-v.h*v.s-150];if(s<0){L=[lp(L[0],tp[0],w),lp(L[1],tp[1],w)];pL=w>.3}else{R=[lp(R[0],tp[0],w),lp(R[1],tp[1],w)];pR=w>.3}if(v===GM){R=[lp(R[0],tp[0]+30,w),lp(R[1],tp[1],w)];pR=w>.3}}}
  if((b>=12.5&&b<14)||(b>=18.5&&b<20)){L=up(-1);R=up(1)}}
 if(b<28){mArm(MX,Y,MK,st.sway,-1,L,pL);if(!(GM.b0<=b&&b<GM.b0+2.2))mArm(MX,Y,MK,st.sway,1,R,pR)}
 // spotlight
 for(const v of V){const a=b<v.b0?0:ez((b-v.b0)/.3)*(1-ez((b-(v===MA?26.4:v.b0+4.5))/.3));if(a<=0)continue;
  x.save();x.fillStyle=`rgba(4,4,20,${.42*a})`;x.beginPath();x.rect(-400,-400,1880,2800);x.ellipse(v.X,v.Y-70,150,330,0,0,TAU);x.fill('evenodd');x.globalCompositeOperation='lighter';const g=x.createLinearGradient(MX,Y-150*MK,v.X,v.Y);g.addColorStop(0,`rgba(255,230,120,${.0*a})`);g.addColorStop(1,`rgba(255,230,120,${.22*a})`);x.fillStyle=g;x.beginPath();x.moveTo(MX-40,Y-150*MK);x.lineTo(MX+40,Y-150*MK);x.lineTo(v.X+160,v.Y+10);x.lineTo(v.X-160,v.Y+10);x.closePath();x.fill();x.restore()}
 const foc=c.s.foc;for(const v of V){if(v===MA&&carry>=0)continue;if(v===MA&&b>=27.1)continue;dancer(v.ch,v.X,v.Y,v.s,vPose(v,b),T)}
 if(GM.b0<=b&&b<GM.b0+2.2&&b<28)mArm(MX,Y,MK,st.sway,1,R,pR);
 // tongue + mayor
 const Mx=MX,My=Y+120*MK,ty=MA.Y-MA.h*MA.s*.45;
 if(tu>0){const pts=[];const n=Math.max(2,Math.round(tu*24));for(let i=0;i<=n;i++){const q=tongueP(i/n*tu,Mx,My,MA.X,ty);pts.push(q[0],q[1])}line2(pts,62,'#ff5d8f',12);x.lineWidth=5;x.strokeStyle='rgba(150,20,60,.5)';x.beginPath();for(let i=0;i<pts.length;i+=2)i?x.lineTo(pts[i],pts[i+1]):x.moveTo(pts[i],pts[i+1]);x.stroke()}
 if(carry>=0&&b<27.1){const q=tongueP(carry,Mx,My,MA.X,ty);const k=lp(.55,1,carry);dancer(MAYOR,q[0],q[1]+MA.h*MA.s*.45*k,MA.s*k,{...MV.wild(b*2),mouth:'open',eyes:'wide',brow:-1,nohat:1,rot:(1-carry)*4},T)}
 if(b>=26.4){const t=(b-26.4)*Q;const y0=MA.Y-300*MA.s,land=MA.Y-4,tl=(900+Math.sqrt(900*900+6400*(land-y0)))/3200;let hx=MA.X+130*Math.min(t,tl)+30*Math.max(0,t-tl),hy=y0-900*t+1600*t*t,ang=t*9;if(t>tl){const d=t-tl;hy=land-55*Math.abs(Math.sin(d*9))*Math.exp(-d*4);ang=.25*Math.sin(d*14)*Math.exp(-d*3)}
  x.save();x.translate(hx,hy);x.rotate(ang);x.scale(MA.s,MA.s);fillO(()=>x.roundRect(-31,-72,62,72,6),'#15161c',8);x.fillStyle='#c8333b';x.fillRect(-28,-18,56,12);ell(0,0,52,10,0,'#15161c',8);x.restore()}
 x.setTransform(1,0,0,1,0,0);
 if(b>=28.4){const u=ez((b-28.4)/.9),s=lp(.35,1,u);x.save();x.translate(540,lp(2300,1500,u));x.scale(s,s);
  fillO(()=>{const n=60;for(let i=0;i<=n;i++){const a=i/n*TAU,r=i%2?262:250;x.lineTo(Math.cos(a)*r,Math.sin(a)*r*.95)}x.closePath()},MCOL,14);
  for(const[a,r]of[[2.2,110],[1.6,118],[1.0,110]])circ(Math.cos(a)*190,Math.sin(a)*190,r*.62,'#8b52f0',11);
  ell(-250,-40,70,110,.35,'#8b52f0',12);circ(0,-120,118,'#9a66f5',13);ell(0,-190,58,40,0,'#f3e3c3',9);x.restore()}
 flash(SH,b);caption(CAP,b);if(b>=29.4)txt('SHOW IT YOUR DANCE',540,1830,76,IV,{st:16,s:back((b-29.4)*Q/.3)})}
window.ready=load([]).then(()=>'ok');
