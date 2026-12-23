// Sets for the Pisa story (v101): leaning tower with a face, sunny piazza, ground cross-section, drills, lead. Needs gl3d.js, props3d.js, hubble_sets.js.
const MB='#f7f0e3',MS='#e6dac6',LEANC=.125; // LEANC: cartoon lean in radians (the real one was about 5.5 degrees, .096)
function rawCyl(o,cx,y0,cz,r0,r1,h,n,cap=1){const{P,N,U,I}=o,b0=P.length/3;for(let i=0;i<=n;i++){const a=i/n*TAU,s=Math.sin(a),k=Math.cos(a);P.push(cx+r0*s,y0,cz+r0*k,cx+r1*s,y0+h,cz+r1*k);N.push(s,0,k,s,0,k);U.push(i/n,1,i/n,0)}
 for(let i=0;i<n;i++){const b=b0+2*i;I.push(b,b+2,b+1,b+1,b+2,b+3)}
 if(cap)for(const[y,r,up]of[[y0+h,r1,1],[y0,r0,-1]]){const q=P.length/3;P.push(cx,y,cz);N.push(0,up,0);U.push(.5,.5);for(let i=0;i<=n;i++){const a=i/n*TAU;P.push(cx+r*Math.sin(a),y,cz+r*Math.cos(a));N.push(0,up,0);U.push(.5,.5)}for(let i=0;i<n;i++)up>0?I.push(q,q+1+i,q+2+i):I.push(q,q+2+i,q+1+i)}}
const baked=f=>{const o={P:[],N:[],U:[],I:[]};f(o);return mesh(o.P,o.N,o.U,o.I)};
const LV=i=>1.9+i*1.02; // gallery floors, i=0..6
const TW={
 slabs:baked(o=>{rawCyl(o,0,-.12,0,1.86,1.8,.24,48);for(let i=0;i<=6;i++)rawCyl(o,0,LV(i)-.06,0,1.72,1.76,.13,48);rawCyl(o,0,LV(6)+1.12,0,1.3,1.34,.13,40)}),
 cols:baked(o=>{for(let k=0;k<18;k++){const a=(k+.5)/18*TAU;rawCyl(o,Math.sin(a)*1.6,.1,Math.cos(a)*1.6,.075,.075,1.5,8,0)}for(let i=0;i<6;i++)for(let k=0;k<24;k++){const a=k/24*TAU;rawCyl(o,Math.sin(a)*1.6,LV(i)+.06,Math.cos(a)*1.6,.055,.05,.62,8,0)}for(let k=0;k<10;k++){const a=(k+.5)/10*TAU;rawCyl(o,Math.sin(a)*1.19,LV(6),Math.cos(a)*1.19,.06,.06,1.1,8,0)}}),
 base:baked(o=>rawCyl(o,0,.1,0,1.58,1.58,1.8,48,0)),inner:baked(o=>rawCyl(o,0,1.9,0,1.28,1.28,6.1,40,0)),
 arch:baked(o=>{for(let i=0;i<6;i++)rawCyl(o,0,LV(i)+.62,0,1.62,1.62,.36,72,0)}),bell:baked(o=>rawCyl(o,0,LV(6),0,1.14,1.14,1.15,40,0))};
function arcPatch(r,y0,y1,w){const P=[],N=[],U=[],I=[],n=20;for(let i=0;i<=n;i++){const a=lp(-w,w,i/n),s=Math.sin(a),k=Math.cos(a);P.push(r*s,y0,r*k,r*s,y1,r*k);N.push(s,0,k,s,0,k);U.push(i/n,1,i/n,0)}for(let i=0;i<n;i++){const b=2*i;I.push(b,b+2,b+1,b+1,b+2,b+3)}return mesh(P,N,U,I)}
const FPB=arcPatch(1.7,LV(1)+.02,LV(3)+.02,.72),FP=arcPatch(1.715,LV(1)-.1,LV(3)+.14,.7);
const archT=()=>texOnce('parch',3072,64,(q,W,H)=>{q.fillStyle=MB;q.fillRect(0,0,W,H);const w=W/24;for(let k=0;k<24;k++){q.fillStyle='#a08c74';q.beginPath();q.ellipse((k+.5)*w,H,w*.37,H*.74,0,PI,TAU);q.fill()}});
const innerT=()=>texOnce('pinner',1024,1024,(q,W,H)=>{const g=q.createLinearGradient(0,0,0,H);q.fillStyle='#cbb89a';q.fillRect(0,0,W,H);for(let i=0;i<6;i++){const y=H-(i+1)*H/6;q.fillStyle='rgba(80,55,40,.30)';q.fillRect(0,y,W,H/6*.36);for(let k=0;k<6;k++){q.fillStyle='#6b5443';q.beginPath();const X=(k+.5+(i%2)*.4)*W/6;q.roundRect(X-20,y+62,40,110,[20,20,0,0]);q.fill()}}});
const baseT=()=>texOnce('pbase',2048,256,(q,W,H)=>{q.fillStyle=MS;q.fillRect(0,0,W,H);const w=W/18;for(let k=0;k<18;k++){const X=(k+.5)*w;q.strokeStyle='#b9a78c';q.lineWidth=7;q.beginPath();q.arc(X,70,w*.36,PI,TAU);q.stroke();q.fillStyle=k%3?'#d5c6ab':'#8d9aa6';q.save();q.translate(X,72);q.rotate(PI/4);q.fillRect(-12,-12,24,24);q.restore()}q.fillStyle='rgba(120,130,140,.35)';for(let j=1;j<4;j++)q.fillRect(0,j*62+10,W,8)});
const bellT=()=>texOnce('pbell',1024,256,(q,W,H)=>{q.fillStyle=MB;q.fillRect(0,0,W,H);for(let k=0;k<10;k++){q.fillStyle='#5b4738';q.beginPath();q.roundRect((k+.5)*W/10-26,70,52,186,[26,26,0,0]);q.fill()}});
// o: {lean, mood, T, faceYaw, noface, foot (draw stone foundation)}. Leans towards +x.
function tower(o={}){const T=o.T||0,OL=.03;grp(()=>{RZ(-(o.lean??LEANC));if(o.foot)grp(()=>{T3(0,-.42,0);D(rbox(3.8,.66,3.7,.06),{c:'#bfae92',ol:.03})});
 D(TW.base,{t:baseT(),ol:OL});D(TW.inner,{t:innerT()});D(TW.arch,{t:archT(),ol:.02});D(TW.cols,{c:MB,ol:.014});D(TW.slabs,{c:MB,ol:OL});D(TW.bell,{t:bellT(),ol:OL});
 bone([0,LV(6)+1.2,0],[0,LV(6)+2.0,0],.025,{c:'#6b5443'});
 if(!o.noface)grp(()=>{RY(o.faceYaw??0);D(FPB,{c:'#fbf5ea',ol:.03});const m=o.mood||'happy',bl=((T*.31%1)+1)%1<.05&&m!='dizzy';D(FP,{t:hubFace(m,bl),mode:3})})})}
// ---------- piazza ----------
const PRISM=(()=>{const P=[],N=[],U=[],I=[];const q=(a,b,c2,d)=>{const n=v3.norm(v3.cross(v3.sub(b,a),v3.sub(c2,a))),k=P.length/3;for(const p of d?[a,b,c2,d]:[a,b,c2]){P.push(...p);N.push(...n);U.push(0,0)}I.push(k,k+1,k+2);if(d)I.push(k,k+2,k+3)};const h=.5;
 q([-h,0,h],[h,0,h],[h,1,0],[-h,1,0]);q([h,0,-h],[-h,0,-h],[-h,1,0],[h,1,0]);q([h,0,h],[h,0,-h],[h,1,0]);q([-h,0,-h],[-h,0,h],[-h,1,0]);return mesh(P,N,U,I)})();
const stripeT=()=>texOnce('duomo',1024,512,(q,W,H)=>{q.fillStyle='#f3eadb';q.fillRect(0,0,W,H);q.fillStyle='#c3bfb8';for(let j=0;j<9;j++)q.fillRect(0,j*58+20,W,13);for(let k=0;k<9;k++){const X=(k+.5)*W/9;q.fillStyle='#f3eadb';q.beginPath();q.roundRect(X-42,190,84,322,[42,42,0,0]);q.fill();q.strokeStyle='#b3a48c';q.lineWidth=9;q.stroke();q.fillStyle='#5d4d42';q.beginPath();q.roundRect(X-15,265,30,110,[15,15,0,0]);q.fill()}});
const grassT=()=>texOnce('lawn',1024,1024,(q)=>{q.fillStyle='#74b94a';q.fillRect(0,0,1024,1024);for(let i=0;i<64;i++){q.fillStyle=i%2?'rgba(255,255,160,.13)':'rgba(20,90,30,.10)';q.fillRect(i*16,0,16,1024)}});
function cypress(p,s){grp(()=>{T3(...p);SC(s);cyl([0,0,0],.08,.5,'#6b4a30');grp(()=>{T3(0,1.7,0);SC(.42,1.5,.42);D(SPH,{c:'#2f6b3c',ol:.04})})})}
function duomo(p,ry=0){grp(()=>{T3(...p);RY(ry);box([0,1.7,0],[10,3.4,5],'#ffffff',{t:stripeT(),r:.02});grp(()=>{T3(0,3.4,0);SC(10.3,1.0,5.4);D(PRISM,{c:'#9b8f86',ol:.03})});box([0,4.1,0],[9.6,2.2,2.5],'#ffffff',{t:stripeT(),r:.02});grp(()=>{T3(0,5.2,0);SC(10,.9,2.9);D(PRISM,{c:'#8d8279',ol:.03})});
 cyl([1.2,5,0],1.5,1.2,'#efe5d4');grp(()=>{T3(1.2,6.2,0);SC(1.55,1.9,1.55);D(SPH,{c:'#a9b0b0',ol:.03})});BALL([1.2,8.2,0],.16,{c:'#e0b93a'})})}
function baptistery(p){grp(()=>{T3(...p);cyl([0,0,0],2.6,2.6,'#ffffff',{t:stripeT()});cyl([0,2.6,0],2.3,1.2,'#efe5d4');grp(()=>{T3(0,3.6,0);SC(2.35,2.2,2.35);D(SPH,{c:'#c4674a',ol:.03})});cyl([0,5.4,0],.6,1.1,'#e5dccb',{m:CONE})})}
// light presets: day, night, dusk. o: {cam, light, sky:[a,b], cut:1 leaves the lawn off in front of z=1.8, paths}
const NIGHT={amb:[.30,.34,.52],L:[-.5,.7,.5],Lc:[.62,.70,1.0],gnd:[.12,.14,.26],rim:[.6,.7,1],fogC:[.12,.15,.32],fog0:18,fog1:70};
function piazza(T,o={}){bg2(...(o.sky||['#2f8fe0','#cdebf7']));
 if(o.stars){stars(120,4,0,0,CW,900,.9);x.fillStyle='#fdf6d8';x.beginPath();x.arc(230,270,78,0,TAU);x.fill();x.fillStyle=o.sky[0];x.beginPath();x.arc(262,250,68,0,TAU);x.fill()}
 else if(!o.nocloud)for(let i=0;i<5;i++){const X=((rnd(i*3+2)*1500+T*14)%1500)-200,Y=140+rnd(i*5)*430,s=.7+rnd(i)*.8;x.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<5;k++){x.beginPath();x.arc(X+(k-2)*48*s,Y-Math.sin(k/4*PI)*34*s,(34+Math.sin(k/4*PI)*30)*s,0,TAU);x.fill()}}
 begin3({amb:[.60,.60,.66],L:[-.55,.75,.55],Lc:[1.12,1.06,.94],gnd:[.42,.46,.34],fogC:[.80,.92,.97],fog0:26,fog1:90,...(o.light||{})});o.cam();
 grp(()=>{T3(0,0,o.cut?1.8-60:0);RX(-PI/2);SC(120,120,1);D(QUAD,{c:'#74b94a',t:grassT(),two:1})});
 if(!o.bare){grp(()=>{T3(0,.012,-6.2);RX(-PI/2);SC(70,2.2,1);D(QUAD,{c:'#eadfc8',two:1})});
 if(!o.cut)cyl([0,.0,0],3.3,.03,'#e9dcc2',{ol:.01});
 duomo([-9.5,0,-13],.12);baptistery([6.8,0,-24]);
 for(let i=0;i<30;i++){box([-37+i*2.6,1.5,-32],[2.5,3,.6],'#c98f63',{r:.02});box([-37+i*2.6,3.3,-32],[1.1,.8,.6],'#c98f63',{r:.02})}
 for(let i=0;i<13;i++)cypress([-26+i*4.3+rnd(i)*1.5,0,-29+rnd(i*3)*2],1.5+rnd(i*7)*.8);
 for(const X of[5.4,8.6,12])cypress([X,0,-9-rnd(X)*3],1.25+rnd(X*3)*.3)}
 if(o.extra)o.extra()}
// ---------- lead, rigs, soil ----------
const LEAD=(()=>{const a=[];for(let r=0;r<6;r++)for(let k=0;k<7;k++)a.push([(k-3)*.27+(r%2)*.05,r]);return a})();
// ingots stacked on the high (left) side; n shown, drop(i) = height still to fall
function leadPile(n,drop,cols=2){grp(()=>{T3(-2.35,0,0);box([.1,.12,0],[1.9,.24,3.5],'#b9b3a8');for(let i=0;i<n;i++){const row=Math.floor(i/14),k=i%14,cx=k%2,cz=Math.floor(k/2),y=.36+row*.25+(drop?drop(i):0);if(y>14)continue;box([-.35+cx*.86,y,(cz-3)*.48],[.8,.23,.44],i%3?'#6f7887':'#828b9b',{r:.04,ol:.018})}})}
const SOILT=()=>texOnce('soil',2048,1024,(q,W,H)=>{const X=v=>(v+8)/16*W,Y=v=>-v/8*H,dip=v=>-.55*Math.exp(-((v-1.6)**2)/3.2);
 const lay=[['#8a5a36',0,0],['#c7965a',-.75,.7],['#a8773f',-2.0,1],['#7d8a96',-2.9,1],['#69768a',-4.6,.6],['#c9b27c',-6.6,.3]];
 for(const[col,y,k]of lay){q.fillStyle=col;q.beginPath();q.moveTo(0,H);for(let v=-8;v<=8.01;v+=.1)q.lineTo(X(v),Y(y+(y?dip(v)*k:0)+(y?.05*Math.sin(v*2.1+y*3):0)));q.lineTo(W,H);q.fill()}
 for(let i=0;i<900;i++){q.fillStyle=i%2?'rgba(255,255,255,.13)':'rgba(40,20,10,.16)';q.beginPath();q.ellipse(rnd(i)*W,rnd(i*3)*H,2+rnd(i*5)*9,2+rnd(i*7)*4,0,0,TAU);q.fill()}});
function soil(){grp(()=>{T3(0,-4,1.8);SC(16,8,1);D(QUAD,{t:SOILT(),toon:0,e:.55})});box([0,.0,1.76],[16,.14,.1],'#5a9c3a',{r:.02,ol:0})}
// drill: pipe from a to b with a turning screw at the tip
function drill(a,b,T,o={}){const d=v3.sub(b,a),L=v3.len(d),dir=v3.mul(d,1/L);bone(a,b,.075,{c:'#aeb7c4',ol:.02});for(let i=0;i<7;i++){const s=((i/7+T*.55)%1)*1.15,p=v3.add(b,v3.mul(dir,-s));grp(()=>{T3(...p);RZ(Math.atan2(-d[0],d[1]));RX(PI/2);RX(.35);SC(.17,.17,.12);D(TOR2,{c:'#ffb52e',ol:.012})})}}
function rig(p,ry,T,c='#ff8a1f'){grp(()=>{T3(...p);RY(ry);box([0,.16,0],[1.0,.2,.6],'#333842');for(const s of[-1,1])cyl([-.3,.1,s*.34],.14,.12,'#1b1d24',{rx:PI/2});box([-.15,.5,0],[.55,.5,.5],c);bone([.15,.3,0],[-.45,1.75,0],.05,{c:'#e9edf2',ol:.015});const k=.06*Math.sin(T*30);grp(()=>{T3(-.42,1.62,0);RZ(.4);box([0,k*.3,0],[.26,.4,.26],'#ffd23f')});bone([-.36+k*.1,1.55,.0],[.62,-.6,0],.055,{c:'#aeb7c4',ol:.015})})}
// ---------- people ----------
const CP={eng:{skin:'#e3b18c',shirt:'#ff7a2a',pants:'#2f4a7a',shoe:'#3a2a20',hair:'#5a2f1c',cap:'#ffd23f',gloves:'#f4f1e6',seed:4},
 eng2:{skin:'#8a5a3c',shirt:'#c6e23a',pants:'#40444f',shoe:'#2a2320',hair:'#15110e',cap:'#f5f7fa',gloves:'#f4f1e6',seed:8},
 prof:{skin:'#f0c8a8',shirt:'#2f8f86',pants:'#5b4a3a',shoe:'#3a2a20',hair:'#7a3f1d',glasses:1,seed:12}};
const tour=i=>({skin:['#f1c4a0','#8a5a3c','#e3b18c','#5f3c28','#f6d2b5'][i%5],shirt:['#ff5d73','#25b7c4','#ffd23f','#8a63d2','#ff9f45','#4bbf73'][i%6],pants:['#e9dcc2','#3b5b92','#7a4b3a'][i%3],shoe:'#ffffff',hair:['#2b1a12','#c98b3a','#111','#8a3f22'][i%4],cap:i%3==1?['#ffffff','#e8553f'][i%2]:0,glasses:i%5==4,seed:30+i*3});
const who=(ch,p,pose,T,o={})=>grp(()=>{T3(...p);RY(o.ry||0);SC(o.s||1);person(ch,pose,T);if(o.over)o.over()});
const hat3=c=>()=>{cyl([0,1.68,-.02],.42,.04,c);cyl([0,1.7,-.02],.27,.42,c)};
const shovel=()=>grp(()=>{RX(.5);bone([0,.5,-.1],[0,-.55,.1],.03,{c:'#b07a45',ol:.012});box([0,-.72,.13],[.26,.34,.05],'#9aa3b0',{r:.03})});
const cam3=()=>{box([0,.05,.05],[.3,.2,.14],'#23262e');cyl([0,.05,.1],.07,.12,'#4b5160',{rx:PI/2})};
