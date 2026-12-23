// props3d.js: set dressing, lights, camera moves and post grade for the 3D stories (v14+). Needs gl3d.js.
const C3={tech:{skin:'#f1c4a0',shirt:'#f4f6fa',pants:'#e6e9ef',shoe:'#cfd6e0',hood:'#f4f6fa',seed:3},
 tech2:{skin:'#c98d62',shirt:'#eef2f8',pants:'#e0e5ec',shoe:'#cfd6e0',hood:'#eef2f8',seed:7},
 inv:{skin:'#e8b892',shirt:'#c79a5b',pants:'#3a3340',shoe:'#1c1d24',hair:'#2a1c14',seed:5},
 inv2:{skin:'#7a4c33',shirt:'#5a6e8c',pants:'#2b2d3a',shoe:'#1c1d24',cap:'#c23b3b',seed:9},
 boss:{skin:'#f0c8a8',shirt:'#5b6070',pants:'#40444f',shoe:'#1c1d24',hair:'#b9b9c2',glasses:1,seed:11},
 astro:{skin:'#f1c4a0',shirt:'#f4f5f7',pants:'#eceef2',shoe:'#d8dbe2',helmet:1,backpack:1,seed:13},
 kid:{skin:'#f3cfae',shirt:'#ff8a3d',pants:'#3a5fa8',shoe:'#1c1d24',hair:'#e0a43a',seed:17}};
const CROWD=['#e0574f','#f2b33d','#6c8cff','#3fb68b','#b07cd8','#ef7fb0','#4fc3d9'];
const crowdCh=i=>({skin:['#f1c4a0','#9c6644','#e3b18c','#6e4630','#f6d2b5'][i%5],shirt:CROWD[i%CROWD.length],pants:['#2b2d3a','#38405a','#4a3b30'][i%3],shoe:'#1c1d24',hair:['#3b2416','#111','#b5651d','#d9c27a','#6b3f22'][(i*3)%5],glasses:i%4==1,seed:20+i*3});
// ---------- small helpers ----------
const at=(p,f)=>grp(()=>{T3(...p);f()});
const box=(p,s,c,o={})=>grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.rx)RX(o.rx);if(o.rz)RZ(o.rz);D(rbox(s[0],s[1],s[2],o.r??.03),{c,ol:o.ol??.02,e:o.e,t:o.t,toon:o.toon,a:o.a})});
const cyl=(p,r,h,c,o={})=>grp(()=>{T3(...p);if(o.rx)RX(o.rx);if(o.rz)RZ(o.rz);SC(r,h,r);D(o.m||CYL,{c,ol:o.ol??.02,e:o.e,t:o.t,toon:o.toon})});
function bb(p,w,h,o){grp(()=>{T3(...p);const d=v3.sub(CAMP,p);RY(Math.atan2(d[0],d[2]));RX(-Math.atan2(d[1],Math.hypot(d[0],d[2])));SC(w,h??w,1);D(QUAD,o)})}
const GLOW=(()=>{const cv=mkCanvas(128,128),q=cv.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,128,128);return cv})();
const glow=(p,r,c,a=1)=>bb(p,r,r,{t:tex(GLOW),c:hex3(c),mode:3,add:1,a});
function texOnce(key,w,h,draw){if(TEXC.has(key))return TEXC.get(key);const cv=mkCanvas(w,h);draw(cv.getContext('2d'),w,h);const t=tex(cv);TEXC.set(key,t);return t}
// ---------- furniture ----------
function desk(p,w=1.6,d=.8,c='#8a6a4a',ry=0){grp(()=>{T3(...p);RY(ry);box([0,.74,0],[w,.06,d],c);for(const sx of[-1,1])box([sx*(w/2-.08),.37,0],[.06,.72,d-.1],'#5d4a38');box([w/2-.3,.45,0],[.5,.5,d-.12],'#6f5640')})}
function chair(p,ry=0,c='#2b2d3a'){grp(()=>{T3(...p);RY(ry);box([0,.46,0],[.46,.08,.46],c);box([0,.78,-.22],[.46,.5,.07],c);cyl([0,0,0],.04,.44,'#777');box([0,.03,0],[.5,.04,.06],'#555');box([0,.03,0],[.06,.04,.5],'#555')})}
function screenTexC(key,w,h,draw){const cv=TEXC.get(key+'cv')||mkCanvas(w,h);TEXC.set(key+'cv',cv);draw(cv.getContext('2d'),w,h);return tex(cv,true)}
function crt(p,ry=0,t,glowC='#58f29a'){grp(()=>{T3(...p);RY(ry);box([0,.22,-.08],[.5,.42,.46],'#d9d2bf',{r:.05});grp(()=>{T3(0,.24,.155);SC(.4,.31,1);D(QUAD,{c:hex3(glowC),t,toon:0,e:1})})})}
function monitorFlat(p,ry,t,w=.62,h=.4){grp(()=>{T3(...p);RY(ry);box([0,.12,0],[.06,.24,.06],'#333');box([0,h/2+.24,0],[w+.06,h+.06,.05],'#1a1c22');grp(()=>{T3(0,h/2+.24,.03);SC(w,h,1);D(QUAD,{t,toon:0,e:1})})})}
function mug(p,c='#e85a4f'){grp(()=>{T3(...p);cyl([0,0,0],.045,.1,c,{ol:.01});grp(()=>{T3(.05,.05,0);RZ(PI/2);SC(.035);D(HALFTOR,{c})})})}
function papers(p,n=4,ry=0){grp(()=>{T3(...p);RY(ry);for(let i=0;i<n;i++)box([rnd(i+p[0])*.06,.004+i*.008,rnd(i*3+p[2])*.05],[.3,.006,.4],i%3?'#f6f3ea':'#e7edf7',{ry:(rnd(i*7)-.5)*.5,ol:.005,r:.002})})}
function shelf(p,w=1.4,h=2,ry=0,seed=1){grp(()=>{T3(...p);RY(ry);box([0,h/2,-.18],[w,h,.04],'#6b5848');for(const sx of[-1,1])box([sx*w/2,h/2,0],[.05,h,.4],'#5a4a3c');for(let j=0;j<4;j++){const y=.15+j*(h-.2)/3.4;box([0,y,0],[w,.04,.4],'#7a6553');let xx=-w/2+.08;for(let k=0;xx<w/2-.15;k++){const bw=.06+rnd(k+j*9+seed)*.08,bh=.22+rnd(k*5+j+seed)*.14;if(rnd(k*13+j*3+seed)>.15)box([xx+bw/2,y+.02+bh/2,0],[bw,bh,.28],CROWD[(k+j+seed)%CROWD.length],{r:.01,ol:.008});xx+=bw+.012}}})}
function crate(p,s=.6,ry=0,c='#b0814f'){box([p[0],p[1]+s/2,p[2]],[s,s,s],c,{ry,r:.02});grp(()=>{T3(p[0],p[1]+s/2,p[2]);RY(ry);for(const sy of[-1,1])box([0,sy*s*.3,s/2+.005],[s*.95,.06,.01],'#7d5a35',{ol:0})})}
function plant(p,s=1){grp(()=>{T3(...p);SC(s);cyl([0,0,0],.18,.32,'#c4653a');for(let i=0;i<7;i++){const a=i*2.4,r=.1+rnd(i)*.12;BALL([Math.cos(a)*r,.45+rnd(i*3)*.35,Math.sin(a)*r],.16,{c:i%2?'#3e9b5a':'#2f7d48',ol:.015})}})}
function wallClock(p,T,ry=0){grp(()=>{T3(...p);RY(ry);RX(PI/2);SC(.28,.05,.28);D(CYL,{c:'#f4f1e6',ol:.03})});grp(()=>{T3(p[0],p[1],p[2]+.06);RY(ry);RZ(-T*2);bone([0,0,0],[0,.2,0],.015,{c:'#111'})});grp(()=>{T3(p[0],p[1],p[2]+.06);RY(ry);RZ(-T*.17-1);bone([0,0,0],[0,.14,0],.022,{c:'#111'})})}
function ceilPanel(p,w=1.2,d=.6){box(p,[w,.06,d],'#ffffff',{e:1,ol:0,toon:0})}
function cable(pts,r=.025,c='#222'){for(let i=0;i<pts.length-1;i++)bone(pts[i],pts[i+1],r,{c})}
function sag(a,b,dip,n=10){const o=[];for(let i=0;i<=n;i++){const k=i/n;o.push([lp(a[0],b[0],k),lp(a[1],b[1],k)-dip*4*k*(1-k),lp(a[2],b[2],k)])}return o}
function rope(a,b){cable(sag(a,b,.12),.03,'#b3262e');for(const q of[a,b]){cyl([q[0],0,q[2]],.05,q[1],'#c9a227');BALL([q[0],q[1],q[2]],.07,{c:'#e0b93a',ol:.01})}}
function windowPane(p,w,h,t,ry=0){grp(()=>{T3(...p);RY(ry);box([0,0,0],[w+.12,h+.12,.08],'#e9ecf1');grp(()=>{T3(0,0,.045);SC(w,h,1);D(QUAD,{t,toon:0,e:1})});box([0,0,.06],[.05,h,.03],'#e9ecf1');box([0,0,.06],[w,.05,.03],'#e9ecf1')})}
function cart(p,ry=0,c='#8b98a8'){grp(()=>{T3(...p);RY(ry);box([0,.85,0],[.9,.05,.5],c);box([0,.35,0],[.9,.05,.5],c);for(const sx of[-1,1])for(const sz of[-1,1]){cyl([sx*.42,.05,sz*.22],.02,.82,'#aaa');BALL([sx*.42,.04,sz*.22],.04,{c:'#222'})}})}
function toolbox(p,c='#d63a3a',ry=0){grp(()=>{T3(...p);RY(ry);box([0,.12,0],[.5,.24,.25],c);bone([-.12,.24,0],[-.12,.32,0],.015,{c:'#333'});bone([.12,.24,0],[.12,.32,0],.015,{c:'#333'});bone([-.12,.32,0],[.12,.32,0],.015,{c:'#333'})})}
function floorStripes(p,w,d){grp(()=>{T3(p[0],.006,p[2]);RX(-PI/2);SC(w,d,1);D(QUAD,{t:texOnce('stripe',256,32,(q,W,H)=>{q.fillStyle='#ffcf33';q.fillRect(0,0,W,H);q.fillStyle='#1d1d22';for(let i=-1;i<12;i++){q.beginPath();q.moveTo(i*28,H);q.lineTo(i*28+14,0);q.lineTo(i*28+28,0);q.lineTo(i*28+14,H);q.fill()}}),two:1})})}
// ---------- Hubble (original cartoon build from NASA photos: silver tube, aperture door, 2 blanket solar wings, 2 dish antennas) ----------
const FOILS=(()=>{const cv=mkCanvas(512,256),q=cv.getContext('2d');q.fillStyle='#d8dde4';q.fillRect(0,0,512,256);for(let i=0;i<40;i++){q.fillStyle=`rgba(${i%2?255:150},${i%2?255:158},${i%2?255:170},.25)`;q.fillRect(rnd(i)*512,rnd(i*3)*256,30+rnd(i*5)*90,10+rnd(i*7)*60)}q.strokeStyle='rgba(90,96,110,.55)';q.lineWidth=3;for(let i=0;i<=8;i++){q.beginPath();q.moveTo(i*64,0);q.lineTo(i*64,256);q.stroke()}q.beginPath();q.moveTo(0,128);q.lineTo(512,128);q.stroke();return cv})();
const SOLAR=(()=>{const cv=mkCanvas(256,512),q=cv.getContext('2d');q.fillStyle='#2a3a8c';q.fillRect(0,0,256,512);q.strokeStyle='#9fb2ff';q.lineWidth=2;for(let i=0;i<=8;i++){q.beginPath();q.moveTo(i*32,0);q.lineTo(i*32,512);q.stroke()}for(let j=0;j<=24;j++){q.beginPath();q.moveTo(0,j*21.3);q.lineTo(256,j*21.3);q.stroke()}const g=q.createLinearGradient(0,0,256,512);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.5,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,256,512);return cv})();
const HFACE=new Map();function hubFace(m,blink){const key=m+blink;if(HFACE.has(key))return HFACE.get(key);const cv=mkCanvas(512,512),q=cv.getContext('2d');q.lineCap='round';q.lineJoin='round';q.strokeStyle='#0a0a0f';q.fillStyle='#0a0a0f';
 const E=(s)=>256+s*92;
 if(blink){q.lineWidth=16;for(const s of[-1,1]){q.beginPath();q.moveTo(E(s)-40,220);q.quadraticCurveTo(E(s),245,E(s)+40,220);q.stroke()}}
 else if(m=='dizzy'){q.lineWidth=11;for(const s of[-1,1]){q.beginPath();for(let a=0;a<14;a+=.2){const r=4+a*3.4;q.lineTo(E(s)+Math.cos(a*s)*r,220+Math.sin(a*s)*r)}q.stroke()}}
 else if(m=='squint'){q.lineWidth=16;for(const s of[-1,1]){q.beginPath();q.moveTo(E(s)-44,210+s*0);q.lineTo(E(s)+44,226);q.stroke()}}
 else for(const s of[-1,1]){const wide=m=='shock'||m=='scared';if(wide){q.fillStyle='#fff';q.beginPath();q.ellipse(E(s),220,52,62,0,0,TAU);q.fill();q.lineWidth=12;q.stroke();q.fillStyle='#0a0a0f';q.beginPath();q.arc(E(s),228,20,0,TAU);q.fill()}else{q.fillStyle='#0a0a0f';q.beginPath();q.ellipse(E(s),220,32,44,0,0,TAU);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(E(s)-11,204,12,0,TAU);q.fill()}}
 q.lineWidth=15;q.beginPath();
 if(m=='happy'||m=='joy'){q.fillStyle='#7a1f2b';q.moveTo(200,320);q.quadraticCurveTo(256,430,312,320);q.closePath();q.fill();q.stroke()}
 else if(m=='dizzy'||m=='squint'){q.moveTo(196,360);for(let i=1;i<=8;i++)q.lineTo(196+i*15,360+(i%2?-12:12));q.stroke()}
 else if(m=='shock'||m=='scared'){q.fillStyle='#7a1f2b';q.ellipse(256,360,30,40,0,0,TAU);q.fill();q.stroke()}
 else if(m=='sad'){q.arc(256,400,44,1.25*PI,1.75*PI);q.stroke()}
 else {q.arc(256,300,55,.2*PI,.8*PI);q.stroke()}
 q.fillStyle='rgba(255,105,125,.35)';for(const s of[-1,1]){q.beginPath();q.ellipse(256+s*165,320,30,18,0,0,TAU);q.fill()}
 const t=tex(cv);HFACE.set(key,t);return t}
// Hubble along +X, aperture at +X. o: {T, door 0..1 (open), mood, glasses 0..1, wings 0..1 (unrolled), face 0/1}
function hubble(o={}){const T=o.T||0,OL=.025;grp(()=>{
 const sv={c:'#dfe3ea',t:tex(FOILS),ol:OL};
 grp(()=>{T3(-1.25,0,0);RZ(-PI/2);SC(.62,1.25,.62);D(CYL,sv)});            // aft shroud
 grp(()=>{T3(0,0,0);RZ(-PI/2);SC(.57,1.55,.57);D(CYL,{...sv,c:'#eef1f5'})});  // light shield
 for(const xx of[-1.25,-.55,0,.9])grp(()=>{T3(xx,0,0);RZ(PI/2);SC(.635,.04,.635);T3(0,-.5,0);D(CYL,{c:'#9aa1ad',ol:.01})}); // bands
 grp(()=>{T3(-1.27,0,0);RZ(PI/2);SC(.66,.08,.66);D(CYL,{c:'#7e8592',ol:.01})});
 // aperture door hinged at top front
 const dr=lp(0,1.9,o.door??1);grp(()=>{T3(1.55,.57,0);RZ(-dr);T3(.02,-.57,0);RZ(-PI/2);SC(.6,.04,.6);D(CYL,{c:'#cfd4dc',ol:.02})});
 grp(()=>{T3(1.552,0,0);RY(PI/2);SC(1.02);D(QUAD,{t:texOnce('aper',256,256,(q)=>{const g=q.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#05060c');g.addColorStop(.92,'#1a1d28');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,256,256)}),mode:3})});
 // solar wings (on masts from mid-body, ±Z)
 const wk=o.wings??1;for(const s of[-1,1])grp(()=>{T3(-.6,0,s*.62);bone([0,0,0],[0,0,s*.25],.035,{c:'#9aa0ad'});T3(0,0,s*(.25+1.2*wk));RX(.15*Math.sin(T*.5));D(rbox(.95,.03,2.4*wk+.05,.01),{c:'#2a3a8c',t:tex(SOLAR),ol:.015});box([0,0,0],[.06,.06,2.4*wk+.1],'#b8bec9',{ol:.01})});
 // high gain antennas
 for(const s of[-1,1])grp(()=>{T3(-.2,s*.58,0);bone([0,0,0],[0,s*.75,0],.025,{c:'#9aa0ad',ol:.01});T3(0,s*.8,0);RZ(s>0?-.6:PI+.6);SC(.22,.06,.22);D(SPH,{c:'#f2f3f5',ol:.02})});
 // face decal on the light shield (+Z side) and glasses
 if(o.face!==0){const bl=((T*.31%1)+1)%1<.05;grp(()=>{T3(.55,.02,.582);SC(.8,.8,1);D(QUAD,{t:hubFace(o.mood||'happy',bl&&o.mood!='dizzy'),mode:3})});
  const g=o.glasses||0;if(g>0)grp(()=>{T3(.55,.07+(1-g)*.6,.62+.04);SC(g);for(const s of[-1,1])grp(()=>{T3(s*.144,0,0);SC(.13,.13,.6);D(TOR2,{c:'#14151a',ol:.01});grp(()=>{SC(1.15);T3(0,0,-.05);D(SPH,{c:'#bfe9ff',a:.22,toon:0})})});box([0,.01,0],[.08,.025,.02],'#14151a',{ol:0})})}
})}
const TOR2=torusG(1,.16,40,12);
// ---------- space ----------
const CW=c.width,CH=c.height,SY=CH>CW?1380:780; // the canvas size in vN.html decides: 1080x1920 Short, 1920x1080 long video
function spaceBg(seed=3,tw=0){const g=x.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#03040f');g.addColorStop(1,'#0d0a26');x.fillStyle=g;x.fillRect(0,0,CW,CH);
 for(let k=0;k<300;k++){const a=.25+.75*rnd(k*1.7+seed),f=tw?(.6+.4*Math.sin(tw*3+k)):1;x.globalAlpha=a*f;x.fillStyle=k%17?'#fff':'#ffd9a8';x.beginPath();x.arc(rnd(k*3+seed)*CW,rnd(k*7+seed*2)*CH,.7+rnd(k+seed)*1.8,0,7);x.fill()}x.globalAlpha=1;
 const n=x.createRadialGradient(780,520,0,780,520,700);n.addColorStop(0,'rgba(90,60,170,.22)');n.addColorStop(1,'rgba(40,20,90,0)');x.fillStyle=n;x.fillRect(0,0,CW,CH)}
function earth3(p,r,rot){grp(()=>{T3(...p);RX(-PI/2+.35);globe('tex_earth.jpg',r,rot,'#6ab8ff',.3)});grp(()=>{T3(...p);SC(r*1.025);D(SPH,{c:'#8fd0ff',mode:2,a:1})})}
// ---------- camera, light, post ----------
// shot: a,b = {e:[eye],t:[target],f:fov,r:roll}; q 0..1 already eased; creep adds a slow push so holds never freeze
function shot(a,b,q,o={}){const e=v3.lerp(a.e,b.e,q),t=v3.lerp(a.t,b.t,q),f=lp(a.f??40,b.f??a.f??40,q),r=lp(a.r||0,b.r||0,q);let up=[Math.sin(r),Math.cos(r),0];if(o.shake){const s=o.shake,T=o.T||0;e[0]+=Math.sin(T*97)*s;e[1]+=Math.cos(T*83)*s;}camera(e,t,f,up,o.far||400)}
function bg2(a,b){const g=x.createLinearGradient(0,0,0,CH);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,CW,CH)}
function post(o={}){x.setTransform(1,0,0,1,0,0);
 if(o.tint){x.globalCompositeOperation='soft-light';x.fillStyle=o.tint;x.fillRect(0,0,CW,CH);x.globalCompositeOperation='source-over'}
 for(const b of o.beams||[]){x.globalCompositeOperation='lighter';const[ax,ay,bx,by,w0,w1,c,a]=b;const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;const g=x.createLinearGradient(ax,ay,bx,by);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.beginPath();x.moveTo(ax+nx*w0,ay+ny*w0);x.lineTo(bx+nx*w1,by+ny*w1);x.lineTo(bx-nx*w1,by-ny*w1);x.lineTo(ax-nx*w0,ay-ny*w0);x.fill();x.globalCompositeOperation='source-over'}
 if(o.motes){const[n,T,c]=o.motes;x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const px=(rnd(i)*CW+T*(8+rnd(i*3)*14))%CW,py=(rnd(i*7)*CH+Math.sin(T*.7+i)*30-T*6+CH)%CH;x.fillStyle=`rgba(${c},${.12+.25*rnd(i*5)})`;x.beginPath();x.arc(px,py,1.5+rnd(i*9)*2.5,0,TAU);x.fill()}x.globalCompositeOperation='source-over'}
 if(o.flash){x.fillStyle=`rgba(255,255,255,${o.flash})`;x.fillRect(0,0,CW,CH)}
 const v=o.vig??.55;if(v>0){const g=x.createRadialGradient(CW/2,CH/2-80,380,CW/2,CH/2,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${v})`);x.fillStyle=g;x.fillRect(0,0,CW,CH)}
 // caption scrim so captions stay readable on bright sets
 const g2=x.createLinearGradient(0,SY,0,SY+300);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(.5,`rgba(0,0,0,${o.scrim??.28})`);g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(0,SY,CW,300)}
// scene clock: S=[[t,key],...]
function sceneAt(S,T,DUR){const si=S.reduce((a,s,i)=>T>=s[0]?i:a,0),u=T-S[si][0],d=(S[si+1]?S[si+1][0]:DUR)-S[si][0];return{k:S[si][1],u,d,q:ez(u/d),lin:cl(u/d)}}
// hit-style key: fast out with overshoot then hold
const hitk=(u,t0,d=.18,os=.25)=>{const k=cl((u-t0)/d);if(k<=0)return 0;if(k>=1)return 1+os*Math.exp(-(u-t0-d)*9)*Math.sin((u-t0-d)*22);return out(k)*(1+os*k*k)};
function partPill(T,t0,txt1){x.setTransform(1,0,0,1,0,0);const s=back((T-t0)/.35);if(s<=0)return;x.save();x.translate(540,1180);x.scale(s,s);fillO(()=>x.roundRect(-330,-70,660,140,70),YE,10);txt(txt1,0,26,78,INK);x.restore()}
// captions above the TikTok button zone (bottom 25 %) and title below the top tabs (top 8 %)
function cap2(CAP,T,Y=CH>CW?1300:940){x.setTransform(1,0,0,1,0,0);for(const[t0,t1,s]of CAP){if(T<t0||T>=t1)continue;const p=back((T-t0)/.16);const parts=s.split('^');x.font='100px A';const ws=parts.map(q=>x.measureText(q).width),W=ws.reduce((a,b)=>a+b,0),k=Math.min(1,CW*5/6/W)*lp(.7,1,p);x.save();x.translate(CW/2,Y);x.rotate(lp(-.04,0,p));x.scale(k,k);let px=-W/2;parts.forEach((q,i)=>{txt(q,px+ws[i]/2,0,100,i%2?YE:IV,{st:20});px+=ws[i]});x.restore()}}
function title2(t1,part,a=1){x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,420);g.addColorStop(0,'rgba(5,5,12,.55)');g.addColorStop(1,'rgba(5,5,12,0)');x.fillStyle=g;x.fillRect(0,120,1080,300);txt(t1,540,262,62,IV,{st:14,max:860});fillO(()=>x.roundRect(440,290,200,58,29),YE,7);txt(part,540,334,42,INK);x.globalAlpha=1}
