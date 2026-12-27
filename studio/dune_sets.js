// Sets for the soft tires Short (v105): dune desert, ice cream truck, tire that really flattens, camel, sand cross-section, glass floor, crawler, 1942 swimming truck on a beach, road. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, PRISM), crane_sets (arrow3, wh, clouds2), boat_sets (TOR3).
// ---------- tire: axle along Z, radius .48, k 0 = hard .. 1 = soft. The bottom is cut flat at the ground, so the contact patch grows in LENGTH ----------
const TR=.48,tdrop=k=>lp(.010,.115,k),tlen=k=>2*Math.sqrt(TR*TR-(TR-tdrop(k))**2);
const TPROF=[[.27,-.13],[.33,-.17],[.42,-.175],[.47,-.13],[.48,-.06],[.48,.06],[.47,.13],[.42,.175],[.33,.17],[.27,.13]],TIREC={};
const tpt=(k,a,r,z)=>{let X=r*Math.sin(a),y=-r*Math.cos(a);const b=k*Math.exp(-a*a*2.2),fl=-(TR-tdrop(k));if(y<fl){y=fl}return[X*(1+.03*b),y,z*(1+.42*b*cl((r-.27)/.1))]};
function tireM(k){const q=Math.round(k*24);if(TIREC[q])return TIREC[q];k=q/24;return TIREC[q]=baked(o=>{const n=72,m=TPROF.length;for(let i=0;i<=n;i++){const a=-PI+i/n*TAU;for(let j=0;j<m;j++){const[r,z]=TPROF[j],p=TPROF[Math.max(0,j-1)],s=TPROF[Math.min(m-1,j+1)],nr=s[1]-p[1],nz=-(s[0]-p[0]),l=Math.hypot(nr,nz);o.P.push(...tpt(k,a,r,z));o.N.push(nr/l*Math.sin(a),-nr/l*Math.cos(a),nz/l);o.U.push(i/n,j/(m-1))}}
 for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;o.I.push(a,b,a+1,a+1,b,b+1)}})}
// o: {k, rot, face, s, c (rim colour), hot 0..1}; p = axle position
function tire(p,o={}){const k=o.k||0,rot=o.rot||0,h=o.hot||0,base=v3.lerp(hex3('#33323f'),hex3('#ff4326'),h);grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.s)SC(o.s);D(tireM(k),{c:base,ol:.022,two:0,e:h*.7});
 for(let i=0;i<20;i++){const a=((i/20*TAU-rot)%TAU+TAU*1.5)%TAU-PI,q=tpt(k,a,TR+.006,0),fl=q[1]<=-(TR-tdrop(k))+.002;grp(()=>{T3(...q);RZ(fl?0:a);D(rbox(.075,.03,.27,.008),{c:v3.lerp(hex3('#4a4859'),hex3('#ff8a4a'),h),ol:.006})})}
 for(const s of[-1,1])grp(()=>{T3(0,0,s*.07);RX(s*PI/2);SC(.285,.07,.285);D(CYL,{c:o.c||'#ff5f9e',ol:.014})});
 if(o.face)grp(()=>{T3(0,-.01,.148);SC(.54);D(QUAD,{t:hubFace(o.face,0),mode:3})});
 else grp(()=>{RZ(-rot);for(let i=0;i<5;i++)grp(()=>{RZ(i/5*TAU);for(const s of[-1,1])box([0,.15,s*.145],[.075,.2,.03],'#fff6e2',{r:.012,ol:.008})});for(const s of[-1,1])BALL([0,0,s*.14],.075,{c:'#ffd23f',ol:.012})})})}
// ---------- soft-serve cone with a face; melt 0..1 ----------
const waffT=()=>texOnce('waff',256,256,q=>{q.fillStyle='#e9a24c';q.fillRect(0,0,256,256);q.strokeStyle='#b86f28';q.lineWidth=9;for(let i=-8;i<9;i++){q.beginPath();q.moveTo(i*42,0);q.lineTo(i*42+256,256);q.moveTo(i*42+256,0);q.lineTo(i*42,256);q.stroke()}});
function softCone(p,m=0,o={}){const T=o.T||0,c=o.c||'#fff3f8';grp(()=>{T3(...p);if(o.s)SC(o.s);RZ(o.rz||0);grp(()=>{T3(0,.72,0);RX(PI);SC(.36,.8,.36);D(CONE,{c:'#e9a24c',t:waffT(),ol:.022})});cyl([0,.66,0],.40,.13,'#f2b765');
 const q=1-.45*m;for(let i=0;i<4;i++){const r=[.44,.36,.26,.14][i]*(1+.28*m);grp(()=>{T3(.05*m*Math.sin(i*2),.80+[.06,.30,.52,.70][i]*q,0);RZ(.12*(i%2?1:-1));SC(r,.17*(1-.3*m),r);D(SPH,{c:i%2?'#ffc4dd':c,ol:.02})})}grp(()=>{T3(.04+.05*m,.80+.74*q,0);RZ(-.4-.5*m);SC(.06,.18,.06);D(CONE,{c,ol:.014})});
 if(o.mood)grp(()=>{T3(0,1.0-.02*m,.46+.12*m);SC(.72);D(QUAD,{t:hubFace(o.mood,((T*.3)%1)<.05&&o.mood!='dizzy'),mode:3})});
 if(m>0)for(let i=0;i<9;i++){const a=i/9*TAU,L=(.25+.75*rnd(i))*m;const X=Math.sin(a)*.42,Z=Math.cos(a)*.42;bone([X,.80,Z],[X*.93,.80-L*.8,Z*.93],.05,{c:i%2?'#ffc4dd':c,ol:.012});BALL([X*.93,.80-L*.8,Z*.93],.07,{c:i%2?'#ffc4dd':c,ol:.012});if(m>.5){const v=(T*.9+rnd(i*3))%1;BALL([X*.93,.8-L*.8-v*v*1.3,Z*.93],.05*(1-v*.5),{c,ol:.01})}}})}
// ---------- the ice cream truck: +X is the front, serving window on +Z ----------
const awnT=()=>texOnce('awn',512,64,q=>{for(let i=0;i<10;i++){q.fillStyle=i%2?'#ffffff':'#ff5f9e';q.fillRect(i*51.2,0,52,64)}});
const menuT=()=>texOnce('menu',256,384,q=>{q.fillStyle='#fff7e6';q.fillRect(0,0,256,384);const C=['#ff5f9e','#7a5cff','#ffb52e','#21b7a8'];for(let i=0;i<4;i++){const X=70+(i%2)*116,Y=100+(i>>1)*170;q.fillStyle='#c98b4a';q.fillRect(X-8,Y+46,16,44);q.fillStyle=C[i];q.beginPath();q.roundRect(X-34,Y-62,68,112,[34,34,10,10]);q.fill();q.fillStyle='rgba(255,255,255,.5)';q.fillRect(X-18,Y-36,9,62)}});
const shade=(a,b,X=0,al=1)=>grp(()=>{T3(X,.016,0);RX(-PI/2);SC(a*2,b*2,1);D(QUAD,{t:tex(SHADOW),mode:3,c:[.18,.06,.02],a:al})});
// o: {k (soft) or ks [front near, rear near, front far, rear far], rot, sink, ry, rz, melt, mood, T, bounce, hot, s}
function truck(p,o={}){const T=o.T||0,ks=o.ks||[0,0,0,0].map(()=>o.k||0),d=tdrop((ks[0]+ks[1])/2);grp(()=>{T3(p[0],p[1],p[2]);RY(o.ry||0);if(o.s)SC(o.s);if(!o.nosh)shade(2.6,1.35);T3(0,-(o.sink||0)/(o.s||1),0);RZ(o.rz||0);
 [[1.42,.80],[-1.35,.80],[1.42,-.80],[-1.35,-.80]].forEach(([X,Z],i)=>{tire([X,TR-tdrop(ks[i]),Z],{k:ks[i],rot:o.rot||0,hot:o.hot});cyl([X,.52,Z>0?.50:-.62],.60,.12,'#2b2a38',{rx:PI/2,ol:0})});
 T3(0,-d+(o.bounce||0),0);
 box([-.1,.52,0],[4.2,.16,1.15],'#3a3948');box([-.55,1.02,0],[3.05,.80,1.76],'#2fc4b2',{r:.08,ol:.03});box([-.55,1.90,0],[3.05,1.06,1.76],'#fff3dc',{r:.10,ol:.03});box([-.55,1.40,0],[3.09,.12,1.80],'#ff5f9e',{r:.03,ol:.016});
 box([1.36,.96,0],[1.0,.72,1.70],'#2fc4b2',{r:.14,ol:.03});box([1.18,1.68,0],[.92,.94,1.64],'#fff3dc',{r:.14,ol:.03});box([1.62,1.70,0],[.10,.62,1.34],'#5fb8e8',{r:.03,ol:.016,rz:.08});for(const s of[-1,1])box([1.22,1.70,s*.82],[.56,.56,.05],'#5fb8e8',{r:.05,ol:.014});
 box([1.88,.62,0],[.14,.2,1.72],'#fff3dc',{r:.05});for(const s of[-1,1]){BALL([1.86,1.0,s*.58],.15,{c:'#ffe14a',ol:.02});glow([1.98,1.0,s*.58],.5,'#fff0a0',.5)}box([1.87,1.0,0],[.05,.22,.6],'#fff3dc',{r:.03});
 // serving window
 box([-.75,1.90,.885],[1.50,.72,.04],'#54324a',{r:.02});box([-.75,1.52,1.0],[1.66,.08,.32],'#ff5f9e');for(let i=0;i<3;i++)softCone([-1.2+i*.42,1.54,1.0],0,{s:.26,c:['#ffb1d0','#c9b8ff','#ffe49a'][i]});
 grp(()=>{T3(-.75,2.34,.90);RX(-1.12);T3(0,-.30,0);RX(0);D(rbox(1.75,.6,.04,.01),{c:'#ffffff',t:awnT(),ol:.02})});grp(()=>{T3(-1.72,1.95,.885);SC(.40,.62,1);D(QUAD,{t:menuT(),toon:0})});
 box([-.55,2.47,0],[2.8,.08,1.5],'#ffc9de',{r:.03});if(o.cone!==0)grp(()=>{T3(-.45,2.44,0);RY(o.cry??-(o.ry||0));softCone([0,0,0],o.melt||0,{T,mood:o.mood,s:1.05,rz:o.crz||0})})})}
// ---------- camel, looks along +X ----------
function camel(p,T,o={}){const c='#d9a15c',d='#b97f3f';grp(()=>{T3(...p);RY(o.ry||0);if(o.s)SC(o.s);for(const[X,Z]of[[.55,.2],[.55,-.2],[-.55,.2],[-.55,-.2]]){bone([X,1.2,Z],[X+.04,.62,Z],.10,{c,ol:.018});bone([X+.04,.62,Z],[X,.08,Z],.075,{c,ol:.018});BALL([X+.05,.07,Z],.12,{c:d,ol:.016});BALL([X+.04,.62,Z],.10,{c})}
 grp(()=>{T3(0,1.42,0);SC(.88,.42,.40);D(SPH,{c,ol:.028})});grp(()=>{T3(-.05,1.82,0);SC(.40,.40,.28);D(SPH,{c:d,ol:.028})});bone([-.82,1.5,0],[-1.02,1.0,.06*Math.sin(T*4)],.035,{c:d});BALL([-1.02,.98,.06*Math.sin(T*4)],.08,{c:'#7a4a26',ol:.012});
 const hy=2.25+(o.up||0)+.03*Math.sin(T*2),hx=1.35;let a=[.70,1.45,0];for(const b of[[1.0,1.42,0],[1.2,1.66,0],[1.26,2.0+.5*(o.up||0),0],[hx,hy,0]]){bone(a,b,.13,{c,ol:.022});BALL(b,.132,{c});a=b}
 at([hx,hy,0],()=>{RY(o.look||0);RZ(o.nod||0);grp(()=>{SC(.24,.21,.20);D(SPH,{c,ol:.022})});const ch=.035*Math.sin(T*8);grp(()=>{T3(.27,-.05,0);SC(.22,.13,.15);D(SPH,{c:'#ecc083',ol:.02})});grp(()=>{T3(.25,-.15,ch);SC(.17,.07,.12);D(SPH,{c:'#ecc083',ol:.018})});
  for(const s of[-1,1]){BALL([.10,.09,s*.165],.085,{c:'#ffffff',ol:.012});BALL([.145,.085,s*.225],.042,{c:'#15131c'});grp(()=>{T3(.10,.13,s*.17);SC(.10,.055,.09);D(SPH,{c:d,ol:.01})});grp(()=>{T3(-.10,.22,s*.13);RZ(.5);SC(.05,.13,.04);D(SPH,{c:d,ol:.012})});BALL([.45,-.02,s*.06],.02,{c:'#5a3517'})}if(o.tongue)box([.42,-.16,0],[.24,.04,.12],'#ff7fa6',{r:.02,ol:.012})})})}
// ---------- dunes ----------
const dh=(X,Z)=>{const r=Math.hypot(X,Z*.9),m=ez((r-8)/16),rg=(v,s)=>1-Math.pow(Math.abs(Math.sin(v)),s);return m*(3.6*rg(X*.075+Z*.05+.6*Math.sin(Z*.06),.8)+2.2*rg(X*.05-Z*.09+2+.5*Math.sin(X*.08),.9)+.06*Math.max(0,-Z-20))};
const DUNE=baked(o=>{const n=150,W=150;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const X=(i/n-.5)*W,Z=(j/n-.72)*W,e=.4;o.P.push(X,dh(X,Z)-.004,Z);o.N.push(...v3.norm([dh(X-e,Z)-dh(X+e,Z),2*e,dh(X,Z-e)-dh(X,Z+e)]));o.U.push(0,0)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;o.I.push(a,b,a+1,a+1,b,b+1)}});
const ripT=()=>texOnce('rip',1024,1024,q=>{q.clearRect(0,0,1024,1024);q.lineCap='round';for(let j=0;j<46;j++){const y=20+j*21.6;for(const[c,dy,w]of[['rgba(176,88,24,.42)',0,5],['rgba(255,226,160,.40)',6,4]]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();for(let X=0;X<=1024;X+=16){const Y=y+dy+9*Math.sin(X*.013+j*.9)+5*Math.sin(X*.031+j*2.1);X?q.lineTo(X,Y):q.moveTo(X,Y)}q.stroke()}}q.globalCompositeOperation='destination-in';const g=q.createRadialGradient(512,512,150,512,512,510);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,1024,1024)});
const DLT={day:{amb:[.70,.60,.60],L:[-.6,.62,.55],Lc:[1.16,1.05,.90],gnd:[.60,.40,.30],rim:[1,.92,.7],fogC:[1,.86,.62],fog0:24,fog1:95},
 dusk:{amb:[.60,.50,.72],L:[.7,.42,.5],Lc:[1.2,.92,.80],gnd:[.46,.30,.46],rim:[1,.7,.7],fogC:[.95,.60,.62],fog0:20,fog1:90}};
const DSKY={day:['#0fa3b8','#ffe7b0'],dusk:['#4a2f8f','#ff9d7a']};
function cactus(p,s=1){grp(()=>{T3(...p);SC(s);const c='#3f9b63';bone([0,0,0],[0,1.6,0],.18,{c,ol:.02});BALL([0,1.6,0],.18,{c,ol:.02});for(const[q,y,h]of[[-1,.7,.6],[1,.95,.5]]){bone([0,y,0],[q*.45,y,0],.11,{c,ol:.018});bone([q*.45,y,0],[q*.45,y+h,0],.11,{c,ol:.018});BALL([q*.45,y+h,0],.11,{c,ol:.018});BALL([q*.45,y,0],.11,{c})}BALL([0,1.78,0],.09,{c:'#ff5f9e',ol:.014})})}
function rocks(n=9){for(let i=0;i<n;i++)grp(()=>{const a=rnd(i*3)*TAU,R=5.5+rnd(i)*6;T3(Math.cos(a)*R,.05,Math.sin(a)*R-2);RY(i);SC(.2+rnd(i*5)*.4,.15+rnd(i*7)*.25,.2+rnd(i*9)*.3);D(SPH,{c:i%2?'#b5623a':'#c97a4a',ol:.02})})}
// o: {sky:'day'|'dusk', cam, extra, sun:[x,y], bare}
function dunes(T,o={}){const k=o.sky||'day';bg2(...DSKY[k]);const[sx,sy]=o.sun||[800,330];for(const[r,a]of[[250,.16],[180,.25],[112,1]]){x.fillStyle=k=='day'?`rgba(255,246,206,${a})`:`rgba(255,214,150,${a})`;x.beginPath();x.arc(sx,sy,r,0,TAU);x.fill()}
 begin3({...DLT[k],...(o.light||{})});o.cam();D(DUNE,{c:k=='day'?'#f2a552':'#d9805c',two:1});grp(()=>{T3(0,.006,0);RX(-PI/2);SC(26,26,1);D(QUAD,{t:ripT(),mode:3,two:1})});
 if(!o.bare){rocks();cactus([-5.2,0,-6],1.3);cactus([6.4,0,-8.5],1.7);cactus([-8.5,dh(-8.5,-14),-14],1.9)}if(o.extra)o.extra()}
// sand thrown up behind a spinning wheel; dir -1 = to -X
function spray(p,T,dir=-1,n=26,h=1.6,r=.055){for(let i=0;i<n;i++){const v=(T*(1.5+rnd(i)*.8)+rnd(i*3))%1,X=dir*(v*(1.0+1.6*rnd(i*5))),y=h*(.5+.8*rnd(i*7))*4*v*(1-v)*.9;BALL([p[0]+X,p[1]+y,p[2]+(rnd(i*9)-.5)*(.3+v)],r*(.6+rnd(i*11))*(1-.4*v),{c:i%3?'#f0a04b':'#ffc67e',ol:.010})}}
const mound=(p,s,c='#f2a552')=>grp(()=>{T3(...p);SC(s[0],s[1],s[2]);D(SPH,{c,ol:.018})});
const pit=(X,Z,k)=>{if(k<=0)return;mound([X-.62*k,0,Z],[.42*k,.26*k,.34]);mound([X+.60*k,0,Z],[.30*k,.17*k,.30]);mound([X-.1,-.02,Z+.34],[.5*k,.07*k,.12])};
function hiss(p,T,dir=[1,.25,.6],n=12,r=.07,len=.9){for(let i=0;i<n;i++){const v=(T*2.4+i/n)%1;BALL([p[0]+dir[0]*v*len+.05*Math.sin(i*5+T*9)*v,p[1]+dir[1]*v*len+(rnd(i)-.5)*.25*v,p[2]+dir[2]*v*len+(rnd(i*3)-.5)*.25*v],r*(.5+v*1.7),{c:'#ffffff',a:.85*(1-v),e:.7,toon:0})}}
// ---------- cut through the sand with one big tire. o: {k, sink, mood, up 0..1 arrows from the sand, down 0..1, T, knife} ----------
const strT=()=>texOnce('strata',1024,512,q=>{q.fillStyle='#e0893c';q.fillRect(0,0,1024,512);for(let i=0;i<7;i++){q.fillStyle=['#eea04f','#d67c33','#f0ab60','#c96f2d'][i%4];q.beginPath();q.moveTo(0,i*76);for(let X=0;X<=1024;X+=32)q.lineTo(X,i*76+10*Math.sin(X*.011+i*1.7));q.lineTo(1024,512);q.lineTo(0,512);q.fill()}for(let i=0;i<900;i++){q.fillStyle=i%2?'rgba(255,232,180,.5)':'rgba(120,56,18,.38)';q.beginPath();q.arc(rnd(i)*1024,rnd(i*3)*512,1.5+rnd(i*5)*3,0,TAU);q.fill()}});
const TS=3.1;
function sect(T,o={}){const k=o.k||0,s=o.sink||0,y=(TR-tdrop(k))*TS-s,W=tlen(k)*TS;grp(()=>{T3(0,-2.5,-3);SC(16,5,6);D(UB3,{c:'#f2a552',ol:.03})});grp(()=>{T3(0,-2.5,.004);SC(16,5,1);D(QUAD,{t:strT(),toon:0})});
 if(s>.05)for(const q of[-1,1])mound([q*(1.0+.35*s),-.02,-.1],[.55,.34*s,.5]);
 if(o.knife>0)grp(()=>{T3(2.15,lp(3.4,.05,ez(o.knife)),.35);box([0,.5,0],[.62,1.9,.05],'#eaf1f7',{r:.02,ol:.03});box([.0,1.85,0],[.40,1.0,.22],'#7a3f8f',{r:.08,ol:.03});for(const v of[1.6,2.1])BALL([0,v,.12],.05,{c:'#ffd23f'})});
 tire([0,y,0],{k,s:TS,face:o.mood||'happy',rot:o.rot});
 if(o.up>0){const n=k>.4?5:1;for(let i=0;i<n;i++){const X=n>1?(i/(n-1)-.5)*W*.92:0,v=.07*Math.sin(T*8);arrow3([X,-s-1.25+v,.95],[X,-s-1.25+v+.98*o.up,.95],n>1?.075:.10,'#8dffcf')}}
 if(o.down>0)arrow3([0,y+2.75-.05*Math.sin(T*8),.3],[0,y+2.75-1.05*o.down,.3],.17,'#ff4f6a')}
const UB3=rbox(1,1,1,.01);
const sectBg=(T,cam,f)=>{bg2('#16aebd','#ffe7b0');begin3({...DLT.day,fog0:60,fog1:120});cam();f();end3()};
// ---------- contact patch seen from under a glass floor ----------
const patT=()=>texOnce('patch',256,256,q=>{q.fillStyle='#ffe14a';q.beginPath();q.roundRect(4,4,248,248,44);q.fill();q.fillStyle='#c98a00';for(let i=0;i<6;i++)q.fillRect(26,24+i*37,204,13)});
const patch=(X,Z,L,W,y=-.012)=>grp(()=>{T3(X,y,Z);RY(PI/2);RX(-PI/2);SC(W,L,1);D(QUAD,{t:patT(),mode:3,two:1})});
function glassFloor(){grp(()=>{T3(0,-.03,0);RX(-PI/2);SC(9,9,1);D(QUAD,{c:'#d6fff6',a:.09,two:1,toon:0})});for(let i=-2;i<=2;i++){box([i*2.2,-.06,0],[.05,.04,9],'#ffffff',{ol:0,e:.6});box([0,-.06,i*2.2],[9,.04,.05],'#ffffff',{ol:0,e:.6})}}
// ---------- digger with tracks, +X front ----------
function crawler(p,T,o={}){grp(()=>{T3(...p);RY(o.ry||0);if(o.s)SC(o.s);const L=1.1,R=.36,per=4*L+TAU*R,mv=T*(o.v||.5);for(const z of[-.72,.72]){for(let i=0;i<24;i++){let s=((i/24*per+mv)%per+per)%per,q,a;if(s<2*L){q=[L-s,0];a=0}else if(s<2*L+PI*R){const b=(s-2*L)/R;q=[-L-R*Math.sin(b),R-R*Math.cos(b)];a=-b}else if(s<4*L+PI*R){q=[-L+(s-2*L-PI*R),2*R];a=0}else{const b=(s-4*L-PI*R)/R;q=[L+R*Math.sin(b),R+R*Math.cos(b)];a=-b}grp(()=>{T3(q[0],q[1]+.03,z);RZ(a);D(rbox(.25,.07,.42,.02),{c:'#3b3a49',ol:.014})})}for(const X of[-L,-.36,.36,L])cyl([X,R+.03,z-.17],.26,.34,'#7a5cff',{rx:PI/2})}
 box([0,.86,0],[1.9,.34,1.25],'#7a5cff',{r:.08,ol:.03});box([-.3,1.45,0],[1.0,.9,1.1],'#8f76ff',{r:.10,ol:.03});box([-.25,1.5,.56],[.62,.5,.05],'#bff1ff',{r:.05});box([.22,1.5,0],[.05,.5,.8],'#bff1ff',{r:.05});bone([.75,1.0,.0],[1.25,1.75,0],.09,{c:'#ffd23f',ol:.02});bone([1.25,1.75,0],[1.85,1.1,0],.08,{c:'#ffd23f',ol:.02});box([1.92,.95,0],[.34,.42,.8],'#ffd23f',{r:.05,rz:.4})})}
// ---------- 1942: a truck that swims, driving out of the sea. +X front ----------
function swimTruck(p,o={}){const k=o.k||0,g='#8b9a55';grp(()=>{T3(...p);RY(o.ry||0);if(o.s)SC(o.s);shade(2.9,1.3);RZ(o.rz||0);for(const X of[1.35,-.75,-1.7])for(const z of[.72,-.72])tire([X,TR-tdrop(k),z],{k,rot:o.rot||0,c:'#6e7a42'});T3(0,-tdrop(k),0);
 box([-.2,.98,0],[4.4,.72,1.45],g,{r:.16,ol:.035});grp(()=>{T3(2.0,.98,0);RZ(-.42);D(rbox(1.0,.62,1.36,.2),{c:g,ol:.035})});box([-.1,1.36,0],[4.8,.07,1.62],'#a9b86c',{r:.03});box([-1.05,1.5,0],[2.2,.28,1.3],'#75824a');box([1.05,1.62,0],[.06,.5,1.3],'#cfe9f2',{rz:.2,ol:.016});box([.40,1.42,0],[.9,.14,1.2],'#5a4a30');
 for(const s of[-1,1])BALL([2.25,1.4,s*.45],.10,{c:'#ffe9a0',ol:.016});if(o.driver)o.driver()})}
function beach(T,o={}){bg2('#6fc7e8','#fff0d2');clouds2(T,'rgba(255,255,255,.85)','rgba(255,246,230,.8)',14,190,5);begin3({amb:[.66,.66,.68],L:[.5,.75,.55],Lc:[1.12,1.06,.94],gnd:[.52,.46,.36],fogC:[.84,.94,.95],fog0:26,fog1:90});o.cam();grp(()=>{RX(-PI/2);SC(120,120,1);D(QUAD,{c:'#e3bd84',two:1})});
 const wv=.35*Math.sin(T*1.3);grp(()=>{T3(-33+wv,.03,0);RX(-PI/2);SC(60,120,1);D(QUAD,{c:'#25a5b8',two:1})});for(let i=0;i<26;i++)BALL([-3+wv+.22*Math.sin(i*2.1),.03,-22+i*1.25],.42,{c:'#ffffff'});for(let i=0;i<14;i++){const v=(T*.18+rnd(i))%1;grp(()=>{T3(-24+20*v,.05,-18+rnd(i*3)*22);SC(.12,.02,1.6);D(SPH,{c:'#d9fbff',e:.6,toon:0,a:.8})})}
 for(const[X,Z,s]of[[7.5,-9,1.1],[10,-14,1.4],[4.6,-15,1.2]])palm([X,0,Z],s,T);if(o.extra)o.extra()}
function palm(p,s,T){grp(()=>{T3(...p);SC(s);let a=[0,0,0];for(let i=1;i<=6;i++){const b=[.05*i*i*.35,i*.62,0];bone(a,b,.15-.012*i,{c:i%2?'#a8763f':'#8f6132',ol:.018});a=b}for(let i=0;i<8;i++){const an=i/8*TAU;let q=a;for(let j=1;j<=4;j++){const b=[a[0]+Math.cos(an)*j*.46,a[1]+.35*j-.17*j*j+.03*Math.sin(T*2+i),Math.sin(an)*j*.46];bone(q,b,.13-.024*j,{c:i%2?'#3ea65c':'#2f8a56',ol:.016});q=b}}})}
// inside a cab, seen through the windscreen: seat, dashboard, wheel. o: {seat, dash, dial:[angle], steer}
const cabP=[-.25,.15,-.35];
function cabIn(T,ch,o){box([-.25,.75,-.85],[1.5,1.7,.2],o.seat,{r:.1});wh(ch,cabP,{hr:o.dial!=null?rch(1,cabP,.1,1.1,[.50,1.12,.42]):rch(1,cabP,.1,1.1,[.02,1.13,.40]),hl:rch(-1,cabP,.1,1.1,[-.62,1.13,.40]),...o.pose},T,{ry:.1,s:1.1});box([.05,.55,.42],[2.9,1.1,.3],o.dash,{r:.08,ol:.03});grp(()=>{T3(-.30,1.12,.47);RX(-.9);RZ(o.steer||0);SC(.33);D(torusG(1,.09,40,10),{c:'#2b2a38',ol:.02});for(const a of[PI/2,PI*7/6,PI*11/6])bone([0,0,0],[Math.cos(a),Math.sin(a),0],.07,{c:'#2b2a38'});BALL([0,0,0],.22,{c:o.hub||'#ffd23f',ol:.02})});
 if(o.dial!=null){cyl([.52,1.02,.50],.20,.10,'#fff3dc',{rx:PI/2-.5});grp(()=>{T3(.52,1.07,.62);RX(-.35);RZ(-o.dial);box([0,.075,.03],[.05,.18,.04],'#ff4f6a',{ol:.01})})}}
// ---------- desert highway along X ----------
function road(z=0,off=0,w=4.4){grp(()=>{T3(0,.012,z);RX(-PI/2);SC(150,w,1);D(QUAD,{c:'#4a4458',two:1})});for(let i=-14;i<15;i++){const X=((i*2.6-off)%78+78+39)%78-39;grp(()=>{T3(X,.02,z);RX(-PI/2);SC(1.3,.13,1);D(QUAD,{c:'#ffe9a8',two:1})})}for(const s of[-1,1])grp(()=>{T3(0,.02,z+s*(w/2-.14));RX(-PI/2);SC(150,.09,1);D(QUAD,{c:'#ffffff',two:1})})}
// ---------- props ----------
const pumpP=(p,h=0,s=1)=>grp(()=>{T3(...p);SC(s);box([0,.03,0],[.44,.06,.2],'#3a3948');cyl([0,.05,0],.085,.62,'#ffd23f');bone([0,.6,0],[0,.80+h,0],.028,{c:'#e8eef4',ol:.01});bone([-.2,.80+h,0],[.2,.80+h,0],.042,{c:'#ff4f6a',ol:.012})});
const spade=()=>{bone([0,-.55,.0],[0,.75,0],.032,{c:'#c98b4a',ol:.012});box([0,-.72,0],[.3,.40,.05],'#c4d0da',{r:.05,ol:.016});box([0,.78,0],[.2,.05,.06],'#ff4f6a',{ol:.01})};
const PD={zuri:{skin:'#8a5232',shirt:'#fff6ea',pants:'#2d58d8',shoe:'#ffd23f',hair:'#1c1420',seed:4,top(){for(const s of[-1,1])BALL([s*.27,.27,-.08],.19,{c:'#1c1420',ol:.018});grp(()=>{T3(0,.155,.0);RX(-.10);SC(.372,.062,.372);D(SPH,{c:'#ffd23f',ol:.014})});for(const s of[-1,1])BALL([s*.35,-.12,.02],.042,{c:'#ff5f9e',ol:.01});for(const s of[-1,1])box([s*.17,-.52,.20],[.09,.36,.05],'#2d58d8',{ol:.012})}},
 hugo:{skin:'#f3c3a2',shirt:'#ff7fb3',pants:'#ffffff',shoe:'#7a3f8f',hair:'#3a2018',seed:9,top(){grp(()=>{T3(0,.36,0);D(rbox(.50,.20,.34,.05),{c:'#ffffff',ol:.018});});for(const s of[-1,1]){BALL([s*.07,-.115,.315],.055,{c:'#3a2018',ol:.01});BALL([s*.15,-.10,.295],.045,{c:'#3a2018',ol:.01});BALL([s*.205,-.06,.275],.034,{c:'#3a2018',ol:.01});grp(()=>{T3(s*.10,-.40,.24);RZ(s*PI/2);SC(.09,.13,.06);T3(0,-.7,0);D(CONE,{c:'#7a3f8f',ol:.014})})}BALL([0,-.40,.25],.05,{c:'#7a3f8f',ol:.012})}}};
