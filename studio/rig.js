const Q=60/130,PI=Math.PI,TAU=2*PI;
const bt=b=>Math.pow(Math.abs(Math.cos(PI*b)),3);
const P0={sx:0,drop:0,lean:0,tilt:0,jump:0,flip:1,sq:1,rot:0,hl:[-8,84],hr:[8,84],fl:[-22,0],fr:[22,0],mouth:'smile',eyes:'open',brow:0,look:0};
const pose=p=>Object.assign({},P0,p);
function blendP(a,b,k){k=cl(k);a=pose(a);b=pose(b);const o={};for(const key in P0){const A=a[key],B=b[key];o[key]=Array.isArray(A)?[lp(A[0],B[0],k),lp(A[1],B[1],k)]:typeof A=='number'?lp(A,B,k):(k<.5?A:B)}for(const key in b)if(!(key in P0))o[key]=b[key];return o}
function ik2(ax,ay,tx,ty,l1,l2,side){let dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy);const mx=l1+l2-.5;if(d>mx){tx=ax+dx/d*mx;ty=ay+dy/d*mx;d=mx}if(d<Math.abs(l1-l2)+1)d=Math.abs(l1-l2)+1;
 const a=Math.atan2(ty-ay,tx-ax),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const e=s=>[ax+Math.cos(a+s*b)*l1,ay+Math.sin(a+s*b)*l1],e1=e(1),e2=e(-1),sc=q=>q[0]*side+q[1]*.35;return[...(sc(e1)>=sc(e2)?e1:e2),tx,ty]}
function line2(p,w,col,ow=9){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.lineCap='round';x.lineJoin='round';x.lineWidth=w+ow;x.strokeStyle=INK;x.stroke();x.lineWidth=w;x.strokeStyle=col;x.stroke()}
function fillO(path,col,lw=9){x.beginPath();path();x.lineJoin='round';if(lw>0){x.lineWidth=lw;x.strokeStyle=INK;x.stroke()}x.fillStyle=col;x.fill()}
const circ=(X,Y,r,c,lw=8)=>fillO(()=>x.arc(X,Y,r,0,TAU),c,lw),ell=(X,Y,rx,ry,a,c,lw=8)=>fillO(()=>x.ellipse(X,Y,rx,ry,a,0,TAU),c,lw);
function scallopCap(R,col,y0=-.24,n=5,dip=.2){fillO(()=>{x.arc(0,0,R+3,PI,TAU);for(let i=0;i<n;i++){const cx=R*.82-i*R*1.64/(n-1);x.arc(cx,R*y0+Math.abs(cx)/R*R*dip,R*.2,0,PI)}x.closePath()},col)}
function face(p,o={}){const ey=o.ey??-4,ex=o.ex??18,my=o.my??22,lx=(p.look||0)*4;x.lineCap='round';x.lineJoin='round';
 if(p.eyes=='happy'){x.lineWidth=6;x.strokeStyle=INK;for(const s of[-1,1]){x.beginPath();x.arc(s*ex,ey+6,8,PI*1.1,PI*1.9);x.stroke()}}
 else if(p.eyes=='blank'){for(const s of[-1,1])ell(s*ex,ey,7,9,0,'#d6dadf',4)}
 else if(p.eyes=='wide'){for(const s of[-1,1]){ell(s*ex,ey,10,12,0,'#fff',5);x.fillStyle=INK;x.beginPath();x.arc(s*ex+lx,ey+1,4.5,0,TAU);x.fill()}}
 else{for(const s of[-1,1]){x.fillStyle=INK;x.beginPath();x.ellipse(s*ex+lx,ey,6.5,9,0,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s*ex+lx-2,ey-3,2.4,0,TAU);x.fill()}}
 if(p.brow){x.lineWidth=5;x.strokeStyle=INK;const a=p.brow>0?-19:-13,b=p.brow>0?-12:-20;for(const s of[-1,1]){x.beginPath();x.moveTo(s*(ex+10),ey+a);x.lineTo(s*(ex-8),ey+b);x.stroke()}}
 const m=p.mouth,mp=()=>{x.moveTo(-15,my-6);x.quadraticCurveTo(0,my+28,15,my-6);x.closePath()};
 if(m=='open'){fillO(mp,'#7a1f2b',5);x.save();x.beginPath();mp();x.clip();x.fillStyle='#ff7a8a';x.beginPath();x.ellipse(0,my+15,10,7,0,0,TAU);x.fill();x.restore()}
 else if(m=='smile'){x.lineWidth=5;x.strokeStyle=INK;x.beginPath();x.arc(0,my-10,14,.2*PI,.8*PI);x.stroke()}
 else if(m=='grumpy'){x.lineWidth=5;x.strokeStyle=INK;x.beginPath();x.arc(0,my+13,12,1.25*PI,1.75*PI);x.stroke()}
 else if(m=='o')ell(0,my,6,8,0,'#7a1f2b',5);
 else if(m=='flat'){x.lineWidth=5;x.strokeStyle=o.flatc||INK;x.beginPath();x.moveTo(-10,my);x.lineTo(10,my);x.stroke()}
 else if(m=='wobbly'){x.lineWidth=5;x.strokeStyle=INK;x.beginPath();x.moveTo(-14,my);for(let i=1;i<=6;i++)x.lineTo(-14+i*28/6,my+(i%2?-4:4));x.stroke()}
 if(o.blush!==false){x.fillStyle='rgba(255,105,125,.33)';for(const s of[-1,1]){x.beginPath();x.ellipse(s*31,my-7,8,5,0,0,TAU);x.fill()}}}
function dancer(ch,X,Y,s,p,T){p=pose(p);const L=ch.leg??46,A=ch.arm??42,TH=ch.th??96,TW=ch.tw??78,R=ch.hr??50,FH=9,LW=ch.lw??24,AW=ch.aw??20,hipH=2*L*.97+FH;
 x.save();x.translate(X,Y);x.scale(s,s);const sw=Math.max(.35,1-p.jump/260);x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(p.sx*.5,2,TW*.78*sw,13*sw,0,0,TAU);x.fill();
 x.translate(0,-p.jump);x.scale(p.flip,p.sq);const hx=p.sx,hy=-hipH+p.drop;if(p.rot){x.translate(hx,hy);x.rotate(p.rot);x.translate(-hx,-hy)}
 const ca=Math.cos(p.lean),sa=Math.sin(p.lean),R2=(px,py)=>[hx+px*ca-py*sa,hy+px*sa+py*ca];
 const shL=R2(-(TW/2-9),-TH+20),shR=R2(TW/2-9,-TH+20),nk=R2(0,-TH+4),ha=p.lean+p.tilt,hc=[nk[0]+Math.sin(ha)*R*.78,nk[1]-Math.cos(ha)*R*.78];
 const hpL=R2(-TW*.2,-8),hpR=R2(TW*.2,-8),fL=[p.fl[0],p.fl[1]-FH],fR=[p.fr[0],p.fr[1]-FH],kL=ik2(...hpL,...fL,L,L,-1),kR=ik2(...hpR,...fR,L,L,1);
 if(ch.back)ch.back(p,T,R2);
 for(const[hp,k,sd]of[[hpL,kL,-1],[hpR,kR,1]]){line2([hp[0],hp[1],k[0],k[1],k[2],k[3]],LW,ch.legc||ch.pants);if(ch.sock)line2([k[2]+(k[0]-k[2])*.25,k[3]+(k[1]-k[3])*.25,k[2],k[3]],LW,ch.sock,0);ell(k[2]+sd*7,k[3]+FH*.4,LW*.75+5,12,0,ch.shoe||INK,8)}
 x.save();x.translate(hx,hy);x.rotate(p.lean);
 if(ch.torso)ch.torso(TW,TH,p,T);else{const path=()=>x.roundRect(-TW/2,-TH,TW,TH+10,ch.tr??26);fillO(path,ch.pants);x.save();x.beginPath();path();x.clip();x.fillStyle=ch.top;x.fillRect(-TW,-TH-6,2*TW,TH-(ch.waist??20)+6);if((ch.waist??20)>-50){x.fillStyle=INK;x.fillRect(-TW,-(ch.waist??20)-2,2*TW,4)}x.restore();x.beginPath();path();x.lineWidth=9;x.strokeStyle=INK;x.stroke()}
 if(ch.deco)ch.deco(TW,TH,p,T);x.restore();
 x.save();x.translate(...hc);x.rotate(ha);if(ch.hairBack)ch.hairBack(R,p,T);if(ch.ears!==false){circ(-R*.97,5,11,ch.skin,7);circ(R*.97,5,11,ch.skin,7)}circ(0,0,R,ch.skin,9);if(ch.head)ch.head(R,p,T);else face(p);x.restore();
 const HL=[shL[0]+p.hl[0],shL[1]+p.hl[1]],HR=[shR[0]+p.hr[0],shR[1]+p.hr[1]],aL=ik2(...shL,...HL,A,A,-1),aR=ik2(...shR,...HR,A,A,1);
 for(const[sh,a,sd]of[[shL,aL,-1],[shR,aR,1]]){if(ch.short){line2([sh[0],sh[1],a[0],a[1],a[2],a[3]],AW,ch.skin);const m=[lp(sh[0],a[0],.62),lp(sh[1],a[1],.62)];line2([sh[0],sh[1],m[0],m[1]],AW+7,ch.top)}else line2([sh[0],sh[1],a[0],a[1],a[2],a[3]],AW,ch.sleeve||ch.top);
  circ(a[2],a[3],AW*.62+1.5,ch.hand||ch.skin,7);const pr=ch.prop&&ch.prop[sd>0?'r':'l'];if(pr)pr(a[2],a[3],Math.atan2(a[3]-a[1],a[2]-a[0]),p,T)}
 if(ch.front)ch.front(p,T,R2,hc);x.restore()}
// ---------- cast ----------
const GRANNY={skin:'#f3c9a8',top:'#8e5bd8',pants:'#8e5bd8',legc:'#e3b79b',shoe:'#5c3a2a',tw:72,th:82,leg:38,arm:38,aw:18,lw:20,waist:-100,
 deco(TW,TH){fillO(()=>{x.moveTo(-TW/2+3,-24);x.lineTo(TW/2-3,-24);x.lineTo(TW/2+16,40);x.quadraticCurveTo(0,52,-TW/2-16,40);x.closePath()},'#c4a2f3',8);x.fillStyle='#fffdf4';for(let i=-3;i<=3;i++){x.beginPath();x.arc(i*7.5,-TH+10+i*i*1.1,4.2,0,TAU);x.fill()}for(const y of[-58,-42])circ(0,y,4,'#f6d36b',3)},
 hairBack(R){circ(0,-R-10,23,'#e8e8f0',8)},
 head(R,p){scallopCap(R,'#e8e8f0');face(p);x.lineWidth=4.5;x.strokeStyle=INK;for(const s of[-1,1]){x.beginPath();x.arc(s*18,-4,14,0,TAU);x.stroke()}x.beginPath();x.moveTo(-4,-6);x.lineTo(4,-6);x.stroke()},
 prop:{r(X,Y,a,p){if(!p.cane)return;line2([X,Y,X+2,Y+96],8,'#8a5428',7);line2([X,Y,X-14,Y-6,X-20,Y+6],8,'#8a5428',7)}}};
const MAIL={skin:'#a86b4a',top:'#3e7be0',pants:'#1f3f87',legc:'#a86b4a',sock:'#f2f2f2',shoe:'#22232b',short:true,tw:80,th:96,
 deco(TW,TH){x.save();x.beginPath();x.roundRect(-TW/2,-TH,TW,TH+10,26);x.clip();line2([-TW/2+8,-TH+8,TW/2-4,-22],10,'#8a5a2b',7);x.restore();fillO(()=>x.roundRect(TW/2-26,-44,46,38,8),'#a5692f',8);fillO(()=>x.roundRect(TW/2-26,-44,46,15,6),'#7a4a1f',6);fillO(()=>x.roundRect(-30,-TH+30,26,18,3),'#fff',5);x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(-30,-TH+30);x.lineTo(-17,-TH+40);x.lineTo(-4,-TH+30);x.stroke()},
 head(R,p){face(p);fillO(()=>{x.arc(0,-R*.3,R+2,PI*1.04,PI*1.96);x.closePath()},'#1f3f87');fillO(()=>x.ellipse(R*.4,-R*.33,R*.6,R*.13,-.06,0,TAU),'#16305f',7);fillO(()=>x.roundRect(-11,-R*.95,22,15,4),'#ffd23f',5)},
 prop:{}};
const DOG={skin:'#c98a4b',top:'#c98a4b',pants:'#c98a4b',legc:'#c98a4b',shoe:'#7a4a22',hand:'#7a4a22',tw:70,th:74,leg:30,arm:32,aw:19,lw:21,hr:52,ears:false,waist:-100,
 back(p,T,R2){const w=Math.sin(T*26);const b=R2(10,-14);x.save();x.translate(b[0],b[1]);x.rotate(.55+w*.45);line2([0,0,26,-26,34,-58],15,'#c98a4b',8);x.restore()},
 deco(TW,TH){ell(0,-34,22,26,0,'#f2d3a4',0);fillO(()=>x.roundRect(-26,-TH-3,52,13,6),'#e23b3b',6);circ(0,-TH+15,7,'#ffd23f',5)},
 head(R,p){ell(-R*.88,R*.02,15,35,.32,'#7a4a22',7);ell(R*.88,R*.02,15,35,-.32,'#7a4a22',7);ell(-17,-8,15,13,0,'#a96d35',0);
  const q=Object.assign({},p);if(q.mouth=='open'){x.save();ell(5,R*.62,9,14,0,'#ff7a8a',5);x.restore()}ell(0,R*.33,R*.44,R*.3,0,'#f2d3a4',7);
  x.fillStyle=INK;x.beginPath();x.ellipse(0,R*.18,10,7,0,0,TAU);x.fill();x.lineWidth=4;x.strokeStyle=INK;x.beginPath();x.moveTo(0,R*.25);x.lineTo(0,R*.38);x.arc(-8,R*.38,8,0,PI*.8);x.moveTo(0,R*.38);x.arc(8,R*.38,8,PI,PI*.2,true);x.stroke();
  face(Object.assign({},p,{mouth:'none'}),{ey:-R*.2,ex:19,blush:false})}};
const MAYOR={skin:'#f0bf9b',top:'#2b2d3a',pants:'#2b2d3a',legc:'#2b2d3a',shoe:'#121318',tw:114,th:104,tr:50,hr:48,arm:44,lw:26,aw:22,waist:-100,
 deco(TW,TH){fillO(()=>{x.moveTo(-20,-TH+4);x.lineTo(20,-TH+4);x.lineTo(0,-TH+54);x.closePath()},'#fff',6);x.save();x.beginPath();x.roundRect(-TW/2,-TH,TW,TH+10,50);x.clip();line2([-TW/2,-TH+14,TW/2,-8],22,'#d6343b',8);x.restore();circ(16,-36,11,'#ffd23f',6);
  fillO(()=>{x.moveTo(0,-TH+9);x.lineTo(-16,-TH+1);x.lineTo(-16,-TH+17);x.closePath();x.moveTo(0,-TH+9);x.lineTo(16,-TH+1);x.lineTo(16,-TH+17);x.closePath()},'#d6343b',5);for(const y of[-52,-30])circ(-22,y,4,'#ffd23f',3)},
 head(R,p){face(p,{my:30});circ(0,8,8,'#e7a988',5);fillO(()=>x.ellipse(-14,17,16,8,.25,0,TAU),'#6b4b3a',5);fillO(()=>x.ellipse(14,17,16,8,-.25,0,TAU),'#6b4b3a',5);
  if(!p.nohat){fillO(()=>x.roundRect(-31,-R*.78-70,62,72,6),'#15161c',8);x.fillStyle='#c8333b';x.fillRect(-28,-R*.78-16,56,12);ell(0,-R*.78+2,52,10,0,'#15161c',8)}else scallopCap(R,'#9a9a9a',-.5,4,.1)}};
const STONE={skin:'#b6bbc2',top:'#a5abb3',pants:'#969ca5',legc:'#969ca5',shoe:'#878d96',hand:'#b6bbc2',tw:80,th:98,waist:-100,
 deco(TW,TH,p){x.strokeStyle='rgba(55,60,70,.55)';x.lineWidth=3.5;x.beginPath();x.moveTo(-TW/2+6,-TH+16);x.quadraticCurveTo(0,-30,TW/2-6,-14);x.moveTo(-10,-TH+40);x.quadraticCurveTo(10,-46,-6,-8);x.stroke();if(p.crack){x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(-20,-TH+10);x.lineTo(-8,-70);x.lineTo(-16,-52);x.lineTo(4,-30);x.moveTo(20,-60);x.lineTo(10,-40);x.lineTo(22,-20);x.stroke()}},
 head(R,p){scallopCap(R,'#a0a6ae',-.3,6,.1);face(Object.assign({},p,{eyes:'blank',mouth:p.mouth=='open'?'o':'flat',brow:0}),{blush:false})}};
const DAVE={skin:'#eab590',top:'#727b8d',pants:'#3a5a8c',legc:'#3a5a8c',shoe:'#f4f4f4',tw:80,th:98,
 hairBack(R){circ(0,10,R+13,'#5e6678',8)},
 deco(TW,TH){fillO(()=>x.roundRect(-26,-50,52,26,9),'#666f81',6);line2([-9,-TH+6,-11,-TH+42],3,'#eee',4);line2([9,-TH+6,11,-TH+42],3,'#eee',4)},
 head(R,p){fillO(()=>{const n=11;for(let i=0;i<=n;i++){const a=PI+i*PI/n,r=R+(i%2?15:3);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}for(const[a,b]of[[.88,-.32],[.5,-.14],[.28,-.46],[0,-.2],[-.3,-.47],[-.56,-.17],[-.9,-.3]])x.lineTo(a*R,b*R);x.closePath()},'#4a2f1f');face(p)}};
const KID={skin:'#c98b63',top:'#ffcc29',pants:'#2f9e6a',legc:'#c98b63',sock:'#f2f2f2',shoe:'#e23b3b',short:true,tw:70,th:80,leg:38,arm:36,hr:48,aw:17,lw:19,
 deco(TW,TH){fillO(()=>{for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?7:16;x.lineTo(Math.cos(a)*r,-TH*.55+Math.sin(a)*r)}x.closePath()},'#ff6b3d',4)},
 hairBack(R){ell(-R*.62,-R*.7,R*.42,R*.13,.62,'#b02a2a',7)},
 head(R,p){fillO(()=>{x.arc(0,-R*.2,R+3,PI*1.02,PI*1.98);x.closePath()},'#e23b3b');fillO(()=>x.roundRect(-9,-R*1.05,18,12,4),'#fff',4);face(p,{ey:-1})}};
// ---------- moves ----------
const MV={
 idle:b=>({drop:2+2*Math.sin(b*PI*.5),hl:[-6,82],hr:[6,82],fl:[-20,0],fr:[20,0],tilt:.03*Math.sin(b*PI*.5)}),
 crossed:b=>({hl:[52,40],hr:[-52,40],fl:[-22,0],fr:[22,-9*Math.max(0,Math.sin(TAU*b))],mouth:'grumpy',brow:1,tilt:-.05,drop:1}),
 bounce:b=>{const d=bt(b),u=Math.sin(PI*b);return{drop:18*d,hl:[-22,42-82*Math.max(0,u)],hr:[22,42-82*Math.max(0,-u)],fl:[-34,0],fr:[34,0],tilt:.12*u,lean:.06*u,mouth:'open',eyes:'happy'}},
 armsup:b=>{const d=bt(b),w=Math.sin(PI*b);return{drop:14*d,hl:[-24+44*w,-92],hr:[24+44*w,-92],lean:-.12*w,tilt:.1*w,fl:[-30+10*w,0],fr:[30+10*w,0],mouth:'open',eyes:'happy'}},
 running:b=>{const i=Math.floor(b),f=b-i,l=Math.sin(PI*f),L=i%2==0;return{drop:10*bt(b),fl:[L?-16:-32,L?-46*l:0],fr:[L?32:16,L?0:-46*l],hl:[-26,L?48:48-66*l],hr:[26,L?48-66*l:48],lean:(L?1:-1)*.06*l,tilt:(L?-1:1)*.08*l,mouth:'open',eyes:'open'}},
 spin:u=>{u=cl(u);const j=Math.sin(PI*u);return{jump:150*j,flip:Math.cos(TAU*u),hl:[-30,-92],hr:[30,-92],fl:[-14,-26*j],fr:[14,-26*j],mouth:'open',eyes:'happy'}},
 wiggle:b=>{const w=Math.sin(TAU*b);return{lean:.26*w,sx:10*w,jump:24*Math.abs(Math.sin(PI*b)),hl:[-12,14],hr:[12,14],fl:[-20,0],fr:[20,0],mouth:'open',eyes:'happy',tilt:-.16*w}},
 shimmy:b=>{const k=Math.floor(b)%4,s=Math.sin(8*PI*b),d=bt(b);if(k<2)return{lean:.06*s,drop:10*d,hl:[-42,40+12*s],hr:[42,40-12*s],fl:[-30,0],fr:[30,0],mouth:'open',eyes:'happy',tilt:.05*s};
  const f=b%1,up=ez(f/.15)*(1-ez((f-.5)/.15));const A={drop:10*d,lean:-.12,hl:[30,58],hr:[62,-94],fl:[-30,0],fr:[30,0],tilt:.18,mouth:'open',sx:6},B={drop:10*d,lean:.08,hl:[30,58],hr:[-58,66],fl:[-30,0],fr:[30,0],tilt:-.08,mouth:'open',sx:-6};return blendP(B,A,up)},
 robot:b=>{const S=[{hl:[-42,-42],hr:[42,42],tilt:.2},{hl:[-42,42],hr:[42,-42],tilt:-.2},{hl:[-80,0],hr:[42,-42],lean:.08},{hl:[-42,-42],hr:[80,0],lean:-.08}];
  const h=b*2,i=Math.floor(h),f=h-i,P=blendP(S[(i+3)%4],S[i%4],ez(f/.22));P.drop=i%2?8:0;P.fl=[-28,0];P.fr=[28,0];P.mouth='flat';P.eyes='blank';return P},
 lame:b=>{const w=Math.sin(PI*b),st=Math.max(0,w)*12;return{sx:8*w,hl:[-3,84],hr:[3,84],fl:[-22+st,0],fr:[22+st,0],mouth:'wobbly',brow:-1,eyes:'wide',tilt:.06*w,look:Math.sin(PI*b*.5)}},
 wild:b=>{const k=Math.floor(b)%4;if(k==3)return MV.spin(b%1);const th=TAU*b;return{drop:20*bt(b),hl:[-10-70*Math.cos(th),-30+70*Math.sin(th)],hr:[10+70*Math.cos(th),-30+70*Math.sin(th)],fl:[-40,0],fr:[40,0],lean:.1*Math.sin(PI*b),mouth:'open',eyes:'happy',tilt:.12*Math.sin(PI*b)}},
 split:L=>({drop:2*L*.97+9-24,fl:[-104,0],fr:[104,0],hl:[-58,-82],hr:[58,-82],mouth:'open',eyes:'happy'}),
 granny:b=>{const k=Math.floor(b)%4,f=b%1;if(k<2)return MV.bounce(b);if(k==2)return MV.spin(f);return{hl:[-60,-74],hr:[60,-74],fl:[-30,0],fr:[50,-52*Math.sin(PI*f)],mouth:'open',eyes:'happy',drop:6,lean:-.08}},
 kid:b=>{const k=Math.floor(b)%4;if(k==3)return MV.spin(b%1);const i=Math.floor(b*2),f=b*2-i;const s=i%2?1:-1;return{drop:16*bt(b),sx:s*14*ez(f/.3),lean:s*.1,hl:[s*58-12,-78],hr:[s*58+12,-78],fl:[-30+s*10,0],fr:[30+s*10,0],tilt:s*.15,mouth:'open',eyes:'happy'}},
 point:b=>({drop:6,hl:[-20,40],hr:[-30,60],fl:[-22,0],fr:[22,0],mouth:'o',eyes:'wide',brow:-1,look:0})
};
// ---------- planets with faces ----------
function planetDancer(o,X,Y,R,p,T){p=pose(p);const k=R/80,L=42,A=40,LW=13,FH=8,hipH=2*L*.95+FH;
 x.save();x.translate(X,Y);x.scale(k,k);const sw=Math.max(.35,1-p.jump/260);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(p.sx*.5,2,64*sw,11*sw,0,0,TAU);x.fill();
 x.translate(0,-p.jump);x.scale(p.flip,p.sq);const hx=p.sx,hy=-hipH+p.drop;if(p.rot){x.translate(hx,hy-60);x.rotate(p.rot);x.translate(-hx,-hy+60)}
 const ca=Math.cos(p.lean),sa=Math.sin(p.lean),R2=(px,py)=>[hx+px*ca-py*sa,hy+px*sa+py*ca],c=R2(0,-72);
 const hpL=R2(-26,-8),hpR=R2(26,-8),fL=[p.fl[0],p.fl[1]-FH],fR=[p.fr[0],p.fr[1]-FH],kL=ik2(...hpL,...fL,L,L,-1),kR=ik2(...hpR,...fR,L,L,1);
 for(const[hp,q,sd]of[[hpL,kL,-1],[hpR,kR,1]]){line2([hp[0],hp[1],q[0],q[1],q[2],q[3]],LW,o.limb);ell(q[2]+sd*6,q[3]+3,17,10,0,o.shoe||'#f4f4f4',7)}
 const ring=(front)=>{if(!o.ring)return;const hu=o.hula||[0,0,.0];x.save();x.translate(c[0]+hu[0],c[1]+hu[1]);x.rotate(p.lean*.5+hu[2]-.25);x.scale(1,.3);for(const[a,w,cc]of[[1.38,.2,'#b9935a'],[1.66,.26,'#f1dfb0'],[1.94,.1,'#c9a76a']]){x.beginPath();x.arc(0,0,80*a,front?0:PI,front?PI:TAU);x.lineWidth=80*w+(front?0:0);x.strokeStyle=INK;x.lineWidth=80*w+8;x.stroke();x.lineWidth=80*w;x.strokeStyle=cc;x.stroke()}x.restore()};
 ring(0);
 x.save();x.translate(c[0],c[1]);x.save();x.rotate(p.lean+(o.texRot||0));x.beginPath();x.arc(0,0,80,0,TAU);x.clip();
 if(o.sheet){const S=o.sheet,f=((Math.floor(o.frame)%S.n)+S.n)%S.n;x.drawImage(im[S.img],(f%S.cols)*S.size,Math.floor(f/S.cols)*S.size,S.size,S.size,-81,-81,162,162)}else x.drawImage(im[o.img],-81,-81,162,162);
 x.restore();x.lineWidth=8;x.strokeStyle=INK;x.beginPath();x.arc(0,0,80,0,TAU);x.stroke();
 x.rotate(p.lean+p.tilt*.6);if(o.face!==false)pface(p,o);x.restore();
 ring(1);
 const shL=R2(-74,-62),shR=R2(74,-62),HL=[shL[0]+p.hl[0],shL[1]+p.hl[1]],HR=[shR[0]+p.hr[0],shR[1]+p.hr[1]],aL=ik2(...shL,...HL,A,A,-1),aR=ik2(...shR,...HR,A,A,1);
 for(const[sh,a]of[[shL,aL],[shR,aR]]){line2([sh[0],sh[1],a[0],a[1],a[2],a[3]],LW,o.limb);circ(a[2],a[3],11,o.hand||'#fff',7)}
 if(o.front)o.front(c,p,T);x.restore()}
function pface(p,o){const lx=(p.look||0)*6;x.lineCap='round';
 const wl=(f,w)=>{x.lineWidth=w+7;x.strokeStyle='#fff';f();x.stroke();x.lineWidth=w;x.strokeStyle=INK;f();x.stroke()};
 if(o.shades){fillO(()=>{x.roundRect(-56,-30,48,32,12);x.roundRect(8,-30,48,32,12)},'#111',6);x.lineWidth=6;x.strokeStyle='#111';x.beginPath();x.moveTo(-10,-22);x.lineTo(10,-22);x.stroke();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;x.beginPath();x.moveTo(-46,-22);x.lineTo(-30,-8);x.moveTo(18,-22);x.lineTo(34,-8);x.stroke()}
 else if(p.eyes=='happy')wl(()=>{x.beginPath();x.arc(-26,-4,13,PI*1.1,PI*1.9);x.moveTo(13+13*Math.cos(PI*1.1)+26,-4+13*Math.sin(PI*1.1));x.arc(26,-4,13,PI*1.1,PI*1.9)},7);
 else if(p.eyes=='sad'){for(const s of[-1,1]){ell(s*26,-10,14,17,0,'#fff',6);x.fillStyle=INK;x.beginPath();x.arc(s*26+lx,-4,7,0,TAU);x.fill()}wl(()=>{x.beginPath();x.moveTo(-40,-34);x.lineTo(-14,-42);x.moveTo(40,-34);x.lineTo(14,-42)},5)}
 else{for(const s of[-1,1]){ell(s*26,-10,14,18,0,'#fff',6);x.fillStyle=INK;x.beginPath();x.arc(s*26+lx,-8,7.5,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s*26+lx-3,-11,2.6,0,TAU);x.fill()}}
 const my=30;if(p.mouth=='open'){const mp=()=>{x.moveTo(-20,my-8);x.quadraticCurveTo(0,my+32,20,my-8);x.closePath()};x.lineWidth=13;x.strokeStyle='#fff';x.beginPath();mp();x.stroke();fillO(mp,'#7a1f2b',6);x.save();x.beginPath();mp();x.clip();x.fillStyle='#ff7a8a';x.beginPath();x.ellipse(0,my+16,12,8,0,0,TAU);x.fill();x.restore()}
 else if(p.mouth=='sad')wl(()=>{x.beginPath();x.arc(0,my+16,14,1.25*PI,1.75*PI)},6);
 else wl(()=>{x.beginPath();x.arc(0,my-12,17,.2*PI,.8*PI)},6)}
