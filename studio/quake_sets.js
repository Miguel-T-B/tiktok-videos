// Sets for the rubber shop Short (v108): snowy mountain village at blue hour with two open-front shops (glass on layered rubber feet, plates bolted to rock), ground that jumps, plates that fall and smash, layered bearing (stack8), jelly, hospital on 149 feet. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, PRISM), crane_sets (arrow3, wh), bell_sets (lathe, DISC).
const SW8=3.0,TX8=-1.95,VX8=1.95,F8=[.72,2.42],FH8=1.7; // shop width, shop centres, floor heights
// street displacement and the slow drift of the shop on rubber, t = seconds since the quake began (exaggerated)
const gq8=t=>t<=0?0:.19*cl(t/.12)*(Math.sin(t*9.4)+.38*Math.sin(t*17.3+1));
const dr8=t=>t<=0?0:.11*cl(t/.8)*Math.sin(t*2.5);
const LA8=[[0,0],[.13,0],[.15,.05],[.07,.12],[.09,.3],[.115,.42],[.085,.42],[.06,.3],[.04,.12]];
const GL8=[lathe([[0,0],[.12,0],[.15,.08],[.13,.2],[.055,.30],[.055,.38],[.085,.42]]),lathe([[0,0],[.11,0],[.03,.03],[.025,.17],[.11,.24],[.13,.36],[.115,.43]]),lathe([[0,0],[.10,0],[.10,.24],[.04,.33],[.04,.45]]),lathe([[0,0],[.07,0],[.17,.10],[.2,.22],[.18,.23]])];
const GC8=['#5fe6d2','#ff9ec4','#ffd45e','#8fc4ff','#c6a2ff','#a8f07a'];
const plT=i=>texOnce('w8pl'+i%3,256,256,q=>{const c1=['#2f6fe0','#e0457a','#1fa58a'][i%3];q.fillStyle='#fffdf6';q.fillRect(0,0,256,256);q.strokeStyle=c1;q.lineWidth=16;q.beginPath();q.arc(128,128,104,0,TAU);q.stroke();q.lineWidth=5;q.beginPath();q.arc(128,128,82,0,TAU);q.stroke();q.fillStyle=c1;for(let k=0;k<12;k++){q.beginPath();q.arc(128+104*Math.cos(k*TAU/12),128+104*Math.sin(k*TAU/12),11,0,TAU);q.fill()}});
const plate8=(p,r,i,m,rz=0,rx=-.12)=>grp(()=>{T3(...p);RX(rx);RZ(rz);grp(()=>{RX(PI/2);T3(0,-.02,0);SC(r,.04,r);D(CYL,{c:'#fffdf6',ol:.018})});grp(()=>{T3(0,0,.024);SC(r);D(DISC,{c:'#ffffff',t:plT(i)})});if(m)grp(()=>{T3(0,-.01,.034);SC(r*1.35);D(QUAD,{t:hubFace(m,0),mode:3})})});
const glass8=(p,i,s=1,m,rz=0)=>grp(()=>{T3(...p);RZ(rz);SC(s);D(GL8[i%4],{c:GC8[(i*5+2)%6],e:.38,ol:.016,two:1});BALL([-.055,i%4==1?.3:.14,.11],.018,{c:'#ffffff',e:1});if(m)grp(()=>{T3(0,i%4==1?.32:i%4==3?.13:.15,.155);SC(.21);D(QUAD,{t:hubFace(m,0),mode:3})})});
// 10 places per floor: [x, height above the floor, z]
const SLOT8=[];for(let i=0;i<10;i++)SLOT8.push([((i%5)-2)*.53,i<5?.38:.98,-1.32]);
function shard8(X,y,z,s,i){grp(()=>{T3(X,y,z);RY(i*2.1);RX(.35+rnd(i)*.5);SC(s*1.15,.06,s);D(PRISM,{c:i%3?'#fffdf6':['#2f6fe0','#e0457a','#1fa58a'][i%7%3],e:.45,ol:0,two:1})})}
// when plate i on floor f lets go (seconds after the quake began)
const tb8=(f,i)=>f?1.9+rnd(i*3+1)*1.0:2.5+rnd(i*7+2)*1.4;
// d = sideways offsets of the slab, first ceiling and roof; o:{k:'teo'|'vera', brk: seconds since quake (vera), mood, sw: item sway, pat}
function shop8(p,o={}){const te=o.k=='teo',d=o.d||[0,0,0],T=o.T||0,W=SW8,Y2=F8[1]+FH8,c1=te?'#1f8f92':'#8d7f94',c2=te?'#166a70':'#75687e',inn=te?'#ffcf8a':'#f2b98c';grp(()=>{T3(...p);
 box([d[0],F8[0]-.12,-.95],[W+.12,.24,2.1],te?'#f3a24a':'#5f5468',{ol:.026});
 for(const f of[0,1]){const y=F8[f],a=-Math.atan((d[f+1]-d[f])/FH8);grp(()=>{T3(d[f],y,0);RZ(a);
   box([0,FH8/2,-1.75],[W-.1,FH8,.14],inn,{ol:.02,e:.25,r:.01});for(const s of[-1,1])box([s*(W/2-(te?.07:.13)),FH8/2,-.9],[te?.15:.28,FH8,1.75],s>0?c2:c1,{ol:.024,r:te?.02:.06});
   for(const h of[.33,.93])box([0,h,-1.38],[W-.35,.07,.52],te?'#b5673a':'#6a4a58',{ol:.016,r:.01});
   if(o.lit!==0)for(const s of[-.8,.8]){bone([s,FH8-.02,-.7],[s,FH8-.25,-.7],.012,{c:'#33263a'});BALL([s,FH8-.3,-.7],.07,{c:'#fff3c4',e:1,ol:.01})}
   for(let i=0;i<10;i++){const[X,h,z]=SLOT8[i],id=i+f*10;if(te){glass8([X,h,z],id,1,o.mood||'happy',(o.sw||0)*Math.sin(T*2.4+X))}
     else{const t0=tb8(f,i),v=(o.brk??-1)-t0;if(v<0){const jj=(o.brk||0)>0?1:0;plate8([X+jj*.02*Math.sin(T*50+i),h+.23+jj*.03*Math.abs(Math.sin(T*27+i*2)),z+.05+jj*cl(1+v/.8)*.16],.225,id,o.mood||'smile',jj*.16*Math.sin(T*31+i))}else{const H=h+.2,tf=Math.sqrt(2*H/6.5),z1=-.75+rnd(id)*.55;
       if(v<tf)plate8([X,h+.23-3.25*v*v,lp(z+.2,z1,v/tf)],.225,id,'scared',v*(i%2?5:-5),v*3);else{const w=Math.min(v-tf,.5);for(let k=0;k<4;k++){const q=id*5+k;shard8(X+(rnd(q)-.5)*1.5*w*1.6,.04+rnd(q*3)*.10+Math.max(0,w*(2.2+rnd(q*7))*(1-w/.5)),z1+(rnd(q*5)-.4)*w*1.3,.13+.10*rnd(q*9),q)}}}}}});
  box([d[f+1],y+FH8+.0,-.95],[W+(te?.05:.12),.16,1.95],te?'#f3a24a':'#5f5468',{ol:.024});}
 grp(()=>{T3(d[2],Y2,0);if(te){grp(()=>{T3(0,.08,-.95);SC(W*1.14,1.25,2.35);D(PRISM,{c:'#ff6f52',ol:.03})});for(const s of[-1,1])grp(()=>{T3(s*.92,.86,-.95);RZ(-s*.63);D(rbox(1.95,.16,2.4,.08),{c:'#f5fbff',ol:.022})});BALL([0,1.36,.2],.13,{c:'#ffd45e',e:.4,ol:.02})}
  else{for(let i=0;i<5;i++)box([(i-2)*.72,.32,-.05],[.46,.5,.32],c1,{ol:.024,r:.05});box([0,.16,-.95],[W+.16,.2,2.0],c2,{ol:.02});for(let i=0;i<5;i++)box([(i-2)*.72,.60,-.05],[.5,.13,.38],'#f5fbff',{ol:.016,r:.06});box([.8,.75,-1.2],[.5,1.2,.5],c2,{ol:.024});box([.8,1.38,-1.2],[.56,.14,.56],'#f5fbff',{ol:.016,r:.06})}
  box([0,te?-.12:-.12,te?.33:.10],[te?1.7:1.9,.46,.12],te?'#12394f':'#43223f',{ol:.022,r:.05});grp(()=>{T3(0,-.12,te?.40:.17);SC(te?1.6:1.8,.42,1);D(QUAD,{t:sign8(te?'GLASS':'PLATES',te?'#8ff5e4':'#ffd9a0'),mode:3})})});
 if(te)for(let i=0;i<9;i++){const X=(i-4)*.35;BALL([X+d[1],F8[1]-.18-.05*Math.cos(X*4),.09],.045,{c:GC8[i%6],e:.9,ol:.01})}
})}
const sign8=(s,c1,bg)=>texOnce('w8s'+s,512,128,q=>{if(bg){q.fillStyle=bg;q.fillRect(0,0,512,128)}q.font='104px A';q.textAlign='center';q.fillStyle=c1;q.fillText(s,256,102)});
// layered rubber foot from y0 up, height h, radius r, top shifted by s; sp spreads the layers apart; pure = rubber only (bulges by b)
function stack8(p,r,h,s=0,o={}){const n=o.n||5,m=2*n+1,g=o.sp||0;grp(()=>{T3(...p);for(let i=0;i<m;i++){const k=(i+.5)/m,st=i%2,X=s*(k*k*(3-2*k)),th=h/m,y=i*(th+g);cyl([X,y,0],st?r*1.0:r*.93,th*(st?.9:1.02),st?'#c3d2e4':(o.hot?'#ff5a7a':'#2f3350'),{ol:o.ol??.012,e:st?.15:.1})}
 cyl([0,-.08,0],r*1.18,.08,'#8ea0b8',{ol:o.ol??.014});cyl([s,m*(h/m+g)-g,0],r*1.18,.08,'#8ea0b8',{ol:o.ol??.014})})}
function bolt8(p,s=1,k=1){grp(()=>{T3(p[0],p[1]+(1-k)*1.6,p[2]);SC(s);RY((1-k)*9);cyl([0,-.5,0],.09,.6,'#b9c4d6',{ol:.014});cyl([0,0,0],.25,.07,'#93a0b6',{ol:.018});cyl([0,.07,0],.18,.17,'#dbe4f2',{ol:.02,m:HEX8})})}
const HEX8=cylG(1,1,6);
function pine8(p,s=1,sh=0){grp(()=>{T3(...p);SC(s);RZ(sh);cyl([0,0,0],.1,.4,'#5b3b3a');for(let i=0;i<3;i++){grp(()=>{T3(0,.35+i*.55,0);SC(.75-.18*i,.95,.75-.18*i);D(CONE,{c:'#1f6b66',ol:.03})});grp(()=>{T3(0,.76+i*.55,0);SC((.75-.18*i)*.62,.56,(.75-.18*i)*.62);D(CONE,{c:'#eef8ff',ol:0})})}})}
function hut8(p,w,h,c1,c2){grp(()=>{T3(...p);box([0,h/2,0],[w,h,w*.8],c1,{ol:.03});grp(()=>{T3(0,h,0);SC(w*1.25,w*.7,w*1.05);D(PRISM,{c:c2,ol:.03})});grp(()=>{T3(0,h+w*.16,.0);SC(w*1.0,w*.62,w*1.07);D(PRISM,{c:'#f3faff',ol:0})});for(const s of[-1,1])box([s*w*.24,h*.5,w*.41],[w*.2,h*.34,.04],'#ffd277',{e:1,ol:.014})})}
function snow8(T,n=70,v=1){x.setTransform(1,0,0,1,0,0);x.fillStyle='#ffffff';for(let i=0;i<n;i++){const y=(rnd(i*3)*2100+T*(90+rnd(i)*130)*v)%2050-60,X=(rnd(i*7)*1180+40*Math.sin(T*.9+i))%1130-20;x.globalAlpha=.35+.5*rnd(i*5);x.beginPath();x.arc(X,y,3+rnd(i*9)*6,0,TAU);x.fill()}x.globalAlpha=1}
const DIAM8=()=>texOnce('w8quake',512,512,q=>{q.fillStyle='#ffc928';q.fillRect(0,0,512,512);q.strokeStyle='#1b1b2a';q.lineWidth=16;q.strokeRect(26,26,460,460);q.translate(256,256);q.rotate(-PI/4);q.lineWidth=20;q.lineJoin='round';q.beginPath();[[-190,20],[-120,20],[-85,-60],[-40,110],[5,-120],[50,90],[85,-30],[110,20],[190,20]].forEach((v,i)=>i?q.lineTo(...v):q.moveTo(...v));q.stroke()});
// o:{cam, q: seconds since the quake began (<=0 none), brk, tm, vm moods, tsw, extra (still world), gex (moves with the street), dark}
function town8(T,o={}){const qt=o.q??-1,on=qt>0,gx=gq8(qt),dt=dr8(qt),j=on?gq8(qt-.05):0;
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#0f2350');g.addColorStop(.42,'#2f6f9e');g.addColorStop(.66,'#ffb39a');g.addColorStop(1,'#cfe6f6');x.fillStyle=g;x.fillRect(0,0,1080,1920);for(let i=0;i<60;i++){x.globalAlpha=.3+.6*rnd(i*3);x.fillStyle='#fff';x.beginPath();x.arc(rnd(i)*1080,rnd(i*7)*620,1.5+rnd(i*5)*3,0,TAU);x.fill()}x.globalAlpha=1;
 begin3({amb:[.58,.64,.84],L:[.35,.8,.7],Lc:[1.0,1.0,1.06],gnd:[.44,.46,.66],rim:[.8,.9,1],fogC:[.52,.62,.80],fog0:22,fog1:75,pts:[{p:[TX8,2.4,1.6],c:[.55,.34,.10],r:5},{p:[VX8,2.4,1.6],c:[.5,.28,.10],r:5}]});o.cam();
 for(const[X,Z,w,h]of[[-13,-38,12,17],[-2,-46,13,24],[12,-40,12,19],[24,-44,12,16],[-25,-44,12,18]]){grp(()=>{T3(X,-1,Z);SC(w,h,w*.7);D(CONE,{c:'#5b76b5',ol:.05})});grp(()=>{T3(X,-1+h*.55,Z);SC(w*.47,h*.46,w*.34);D(CONE,{c:'#f4faff',ol:0})})}
 grp(()=>{T3(gx,0,0);
  grp(()=>{T3(0,-.02,-6);RX(-PI/2);SC(80,60,1);D(QUAD,{c:'#e4f1fb',two:1})});
  grp(()=>{T3(0,.0,3.4);RX(-PI/2);SC(30,4.6,1);D(QUAD,{t:road8(),two:1})});
  for(let i=0;i<9;i++)hut8([-13+i*3.3+rnd(i),-.1+rnd(i*5)*.8,-10-rnd(i*3)*6],1.9+rnd(i*7)*.6,1.7+rnd(i*9),['#c9576a','#e0a052','#7a6cb0','#d9d2c4'][i%4],['#5a3a5c','#7a3f4a','#3f5a7a'][i%3]);
  for(const[X,Z,s]of[[-5.3,-1.6,1.5],[-7,-4,1.9],[5.3,-1.8,1.5],[7,-4.2,2],[-4.4,-4.5,1.7],[4.5,-4.8,1.8],[0,-4.6,2.1]])pine8([X,0,Z],s,on?gx*.35:0);
  // concrete pit walls round the rubber shop: the empty gap; rock under the bolted one
  box([TX8,.03,-.95],[SW8+.9,.10,3.0],'#a9b4c8',{ol:.02});box([TX8-SW8/2-.52,.36,-.95],[.16,.72,2.9],'#c3ccdc',{ol:.022});box([0+.03,.36,-.95],[.16,.72,2.9],'#c3ccdc',{ol:.022});
  box([VX8+.02,.28,-.95],[SW8+.42,.62,2.5],'#5a5268',{ol:.03,r:.14});for(let i=0;i<7;i++)grp(()=>{T3(VX8-1.5+i*.5,.12+.1*rnd(i),.32);SC(.34,.24+.1*rnd(i*3),.26);D(SPH,{c:i%2?'#6b627c':'#544c62',ol:.022})});
  if(o.bolts!==0)for(let i=0;i<4;i++)bolt8([VX8+(i-1.5)*.86,.57,.2],.8,o.bk?o.bk(i):1);
  const am=[1.15,1.75,2.5];shop8([VX8,0,0],{k:'vera',T,d:on?am.map((a,i)=>gq8(qt-i*.045)*a-gx):[0,0,0],brk:o.brk??qt,mood:o.vm||(on?'scared':'smile')});
  for(const X of[-3.9,3.95]){cyl([X,0,1.0],.055,2.6,'#2a3350');BALL([X,2.72,1.0],.2,{c:'#ffe9a8',e:1,ol:.02});glow([X,2.72,1.15],2.4,'#ffcf7a',.55)}
  for(const s of[-1,1])for(const z of[-1.6,-.2])stack8([TX8+s*1.12,.16,z],.27,.36,on?dt-gx:0,{n:3});stack8([TX8,.16,-.2],.27,.36,on?dt-gx:0,{n:3});
  if(o.gex)o.gex(gx)});
 shop8([TX8+dt,0,0],{k:'teo',T,mood:o.tm||'happy',sw:(o.tsw??0)+(on?.05:0)});
 if(o.extra)o.extra(gx,dt);end3();snow8(T,o.snow??70)}
const road8=()=>texOnce('w8road',1024,256,q=>{q.fillStyle='#8391b5';q.fillRect(0,0,1024,256);for(let j=0;j<8;j++)for(let i=-1;i<24;i++){q.fillStyle=['#a5b3d2','#96a5c8','#b4c1dc','#dfeaf6'][Math.floor(rnd(i*7+j*3)*4)];q.beginPath();q.roundRect(i*46+(j%2)*23+3,j*32+3,40,26,9);q.fill()}});
// plain studio for inserts
function studio8(T,a,b,o){bg2(a,b);begin3({amb:[.66,.66,.76],L:[-.4,.8,.65],Lc:[1.08,1.05,1.0],gnd:[.46,.42,.54]});o.cam();grp(()=>{RX(-PI/2);SC(60,60,1);D(QUAD,{c:o.floor||'#ffffff',two:1})});o.draw();end3()}
const JEL8=lathe([[0,0],[.95,0],[1.0,.1],[.86,.72],[.74,.86],[0,.9]]);
// ---------- hospital on rubber feet (generic building, no logos) ----------
function hosp8(T,o={}){const qt=o.q??-1,gx=gq8(qt)*1.5,dx=dr8(qt)*1.2;bg2('#2b1a55','#ff9a6a');begin3({amb:[.62,.56,.74],L:[.7,.6,.6],Lc:[1.15,.95,.84],gnd:[.42,.34,.5],fogC:[.85,.5,.5],fog0:26,fog1:80});o.cam();
 grp(()=>{T3(gx,0,0);grp(()=>{RX(-PI/2);SC(90,90,1);D(QUAD,{c:'#5e4a78',two:1})});for(let i=0;i<14;i++)box([-16+i*2.5,1.2+rnd(i)*1.5,-13-rnd(i*3)*4],[2,2.4+rnd(i)*3,2],['#6b4a86','#7d5590','#583d78'][i%3],{ol:.03});
  for(const[X,Z,h]of[[-4.6,1.4,4.2],[4.7,1.2,3.8],[-5.6,-2.5,5],[5.8,-2.6,4.8]]){const sw=.12*Math.sin(T*2+X)+gx*.5;bone([X,0,Z],[X+sw,h,Z],.12,{c:'#7a4a4a',ol:.02});for(let i=0;i<7;i++){const a=i*TAU/7;bone([X+sw,h,Z],[X+sw+Math.cos(a)*1.1,h-.25,Z+Math.sin(a)*1.1],.07,{c:'#2f9d74',ol:.02});BALL([X+sw+Math.cos(a)*1.1,h-.3,Z+Math.sin(a)*1.1],.13,{c:'#2f9d74',ol:.02})}}
  box([0,.05,-1.2],[7.6,.1,4.4],'#8f86a8',{ol:.02});for(let i=0;i<7;i++)for(const z of[.55,-1])stack8([-3+i,.18,z],.3,.5,dx-gx,{n:3})});
 grp(()=>{T3(dx,0,0);box([0,.92,-1.2],[6.9,.26,4],'#ff8a5c',{ol:.03});for(let f=0;f<8;f++){const w=f<3?6.5:4.6;box([0,1.42+f*.74,-1.2],[w,.74,f<3?3.7:3],f%2?'#fff7ee':'#f1e6ea',{ol:.026,r:.02});for(let i=0;i<(f<3?8:6);i++)box([(i-(f<3?3.5:2.5))*.74,1.45+f*.74,f<3?.67:.32],[.46,.4,.05],rnd(i*7+f*3)>.35?'#ffe39a':'#8fc4ff',{ol:.014,e:.9})}
  box([0,7.55,-.2],[1.1,1.1,.2],'#2f6fe0',{ol:.03,r:.1});for(const s of[-1,1])box([s*.24,7.55,-.08],[.17,.74,.06],'#ffffff',{ol:0,r:.02});box([0,7.55,-.07],[.5,.17,.06],'#ffffff',{ol:0,r:.02})});if(o.extra)o.extra();end3()}
// ---------- cast ----------
const PQ={teo:{skin:'#e9b48c',shirt:'#f3efe4',pants:'#38507a',shoe:'#5b3a2e',seed:4,top(){grp(()=>{T3(0,.13,-.02);SC(.365,.29,.365);D(SPH,{c:'#ff8a3c',ol:.02})});grp(()=>{T3(0,.13,0);RX(PI/2);SC(.335);D(torQ,{c:'#ffb27a',ol:.012})});BALL([0,.44,-.02],.095,{c:'#fff4e0',ol:.014});for(const s of[-1,1]){BALL([s*.31,-.04,-.06],.10,{c:'#b9bcc8',ol:.012});grp(()=>{T3(s*.085,-.075,.325);RZ(-s*.35);SC(.11,.045,.05);D(SPH,{c:'#b9bcc8',ol:.01})})}box([0,-.62,.215],[.42,.62,.05],'#1f8f92',{ol:.014});grp(()=>{T3(0,-.31,0);RX(PI/2);SC(.24);D(torQ,{c:'#ffd45e',ol:.014})})}},
 vera:{skin:'#8a5638',shirt:'#8e2f5e',pants:'#3b2a4a',shoe:'#e8c48a',seed:8,top(){grp(()=>{T3(0,.09,-.07);SC(.375,.33,.36);D(SPH,{c:'#d8472f',ol:.02})});BALL([0,.47,-.08],.18,{c:'#d8472f',ol:.02});for(const s of[-1,1]){BALL([s*.35,-.13,.02],.055,{c:'#ffd45e',ol:.012});BALL([s*.31,-.2,-.16],.13,{c:'#d8472f',ol:.014})}for(let i=0;i<10;i++){const a=i*TAU/10;BALL([Math.sin(a)*.26,-.33,Math.cos(a)*.22],.105,{c:'#fff0e2',ol:.012})}for(let i=0;i<3;i++)BALL([0,-.48-.13*i,.225],.03,{c:'#ffd45e',ol:.006})}}};
const torQ=torusG(1,.17,36,10);
const pot8=(p,i=0,s=1)=>grp(()=>{T3(...p);SC(s);cyl([0,0,0],.13,.26,'#d9693f',{m:POT8,ol:.018});BALL([0,.38,0],.17,{c:'#3a9a5e',ol:.016});for(let k=0;k<6;k++)BALL([.16*Math.sin(k*1.05),.42+.08*Math.cos(k*2),.13*Math.cos(k*1.05)+.04],.055,{c:['#ff5f8f','#ffd45e','#c08cff'][i%3],ol:.008})});
const POT8=cylG(.75,1.1,24);
const faceQ=(p,s,m,bl=0)=>grp(()=>{T3(...p);SC(s,s,1);D(QUAD,{t:hubFace(m,bl),mode:3})});
