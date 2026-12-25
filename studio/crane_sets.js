// Sets for the storm crane story (v103): lattice tower cranes that turn, bend and fall, building site, storm sky, site cabin, weathervane, blueprint. Needs gl3d, props3d, hubble_sets, pisa_sets (baked, rawCyl, PRISM).
// frame with +Y running from a to b, unit length = |b-a|
function along(a,b,f){const d=v3.sub(b,a),L=v3.len(d),y=v3.mul(d,1/L),xx=v3.norm(v3.cross(Math.abs(y[1])<.9?[0,1,0]:[1,0,0],y)),z=v3.cross(xx,y);grp(()=>{CUR=M4.mul(CUR,new Float32Array([xx[0],xx[1],xx[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,a[0],a[1],a[2],1]));f(L)})}
function arrow3(a,b,r,col,o={}){along(a,b,L=>{const h=Math.min(L*.5,r*3.4);grp(()=>{SC(r,L-h,r);D(CYL,{c:col,e:.55,ol:o.ol??.05})});grp(()=>{T3(0,L-h,0);SC(r*2.3,h,r*2.3);D(CONE,{c:col,e:.55,ol:o.ol??.05})})})}
function rawStrut(o,a,b,r){const d=v3.norm(v3.sub(b,a)),u=v3.norm(v3.cross(Math.abs(d[1])<.9?[0,1,0]:[1,0,0],d)),w=v3.cross(d,u),k=o.P.length/3;for(let i=0;i<4;i++){const n=v3.norm(v3.add(v3.mul(u,[1,0,-1,0][i]),v3.mul(w,[0,1,0,-1][i])));for(const s of[-1,1]){const m=v3.norm(v3.add(n,v3.mul(v3.add(v3.mul(u,[0,1,0,-1][i]),v3.mul(w,[-1,0,1,0][i])),s)));for(const p of[a,b]){o.P.push(...v3.add(p,v3.mul(m,r*1.41)));o.N.push(...n);o.U.push(0,0)}}const q=k+i*4;o.I.push(q,q+1,q+2,q+1,q+3,q+2)}}
// ---------- tower crane: mast of 8 bending segments, turning top with the long arm along local +X ----------
const SEG=1.5,NSEG=8,MH=SEG*NSEG;
const CRM={seg:baked(o=>{const h=.55,c4=[[-h,-h],[h,-h],[h,h],[-h,h]];c4.forEach(([X,Z],i)=>{const[X2,Z2]=c4[(i+1)%4];rawStrut(o,[X,0,Z],[X,SEG,Z],.075);rawStrut(o,[X,.02,Z],[X2,.02,Z2],.05);rawStrut(o,[X,0,Z],[X2,SEG/2,Z2],.042);rawStrut(o,[X2,SEG/2,Z2],[X,SEG,Z],.042)})}),
 jib:baked(o=>{const n=9,L=9.6,y=.0,h=.95,w=.42;for(const z of[-w,w])rawStrut(o,[.6,y,z],[L,y,z],.065);rawStrut(o,[.6,h,0],[L-.5,h*.62,0],.07);for(let i=0;i<n;i++){const a=.6+i*(L-.6)/n,b=.6+(i+1)*(L-.6)/n,m=(a+b)/2,hh=lp(h,h*.62,i/n);for(const z of[-w,w]){rawStrut(o,[a,y,z],[m,hh,0],.036);rawStrut(o,[m,hh,0],[b,y,z],.036)}rawStrut(o,[b,y,-w],[b,y,w],.036);rawStrut(o,[a,y,-w],[b,y,w],.03)}}),
 cj:baked(o=>{for(const z of[-.45,.45]){rawStrut(o,[-.6,0,z],[-3.9,0,z],.075);rawStrut(o,[-.6,.55,z],[-3.9,.55,z],.03);for(let i=0;i<6;i++)rawStrut(o,[-.6-i*.66,0,z],[-.6-i*.66,.55,z],.03)}for(let i=0;i<8;i++)rawStrut(o,[-.6-i*.47,0,-.45],[-.6-i*.47,0,.45],.04)}),
 apex:baked(o=>{for(const z of[-.4,.4]){rawStrut(o,[.5,0,z],[0,2.7,z*.3],.07);rawStrut(o,[-.5,0,z],[0,2.7,z*.3],.07);rawStrut(o,[.33,.9,z*.76],[-.33,.9,z*.76],.045);rawStrut(o,[.17,1.8,z*.5],[-.17,1.8,z*.5],.045)}})};
const CRC={y:{c:'#ffc21a',cab:'#fff3cf',d:'#e08a00'},r:{c:'#e8343f',cab:'#ffe3e0',d:'#a51e2a'},b:{c:'#d9efff',cab:'#eaf6ff',d:'#8cc4ee'}};
const clothT=()=>texOnce('cloth',512,128,q=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#ff5b4d':'#fff6e6';q.fillRect(i*64,0,64,128)}});
const CLOTH=(()=>{const P=[],N=[],U=[],I=[],n=20,m=8;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,b=Math.sin(u*PI)*Math.sin(Math.max(.06,v)*PI*.9);P.push(u,-v,b);N.push(...v3.norm([-.5*Math.cos(u*PI)*Math.sin(v*PI),.5*Math.cos(v*PI),1]));U.push(u,v)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}return mesh(P,N,U,I)})();
// o: {k:'y'|'r'|'b', yaw (0 = arm points to +X), bend (radians, towards +X), fall, mood, T, fs: yaws of the drawn faces, sail 0..1, lock}
function crane(p,o={}){const K=CRC[o.k||'y'],T=o.T||0,m=o.mood||'happy',bl=((T*.31+(o.k=='r'?.5:0))%1)<.05&&m!='dizzy';grp(()=>{T3(...p);if(o.s)SC(o.s);
 box([0,.12,0],[2.6,.5,2.6],'#b9b3a6',{r:.05,ol:.04});T3(0,.3,0);
 for(let i=0;i<NSEG;i++){D(CRM.seg,{c:K.c,ol:.026});if(i==1&&o.fall){D(CRM.seg,{c:K.c});}T3(0,SEG,0);RZ(-(o.bend||0)/NSEG);if(i==0&&o.fall)RZ(-o.fall)}
 cyl([0,0,0],.78,.2,'#4b5058',{ol:.03});if(o.lock){for(const a of[0,1,2,3])box([Math.sin(a*PI/2)*.82,.12,Math.cos(a*PI/2)*.82],[.34,.44,.34],'#3b3f4a',{ry:a*PI/2})}
 RY(o.yaw||0);cyl([0,.2,0],.7,.18,K.d,{ol:.03});
 at([0,1.1,0],()=>{D(rbox(1.75,1.5,1.7,.22),{c:K.cab,ol:.04});for(const a of(o.fs||[0]))grp(()=>{RY(a);T3(0,.0,a?.885:.86);SC(1.6);D(QUAD,{t:hubFace(m,bl),mode:3})})});
 T3(0,1.95,0);D(CRM.apex,{c:K.c,ol:.026});D(CRM.jib,{c:K.c,ol:.022});D(CRM.cj,{c:K.c,ol:.022});
 for(let i=0;i<4;i++)box([-3.75+i*.42,-.35,0],[.36,1.25,1.15],i%2?'#a9adb5':'#bfc3ca',{ol:.03});
 for(const[X,Y]of[[6.2,.72],[2.9,.86],[-3.7,.1]])bone([0,2.68,0],[X,Y,0],.032,{c:'#3b3f4a'});
 const hx=o.hook??2.2;box([hx,-.12,0],[.6,.16,.9],'#4b5058');const sw=o.swing??.06*Math.sin(T*2);bone([hx,-.15,0],[hx-.9*sw*2,-1.5,sw],.025,{c:'#222'});BALL([hx-.9*sw*2,-1.62,sw],.17,{c:K.d,ol:.03});grp(()=>{T3(hx-.9*sw*2,-1.92,sw);RZ(PI*.8);SC(.16);D(HALFTOR,{c:'#33363f',ol:.03})});
 BALL([9.6,.5,0],.13,{c:'#ff4a3a',e:1,ol:.02});if(!o.nog)glow([9.6,.5,0],1.6*(.6+.4*Math.sin(T*5)),'#ff5a4a',.7);BALL([0,2.8,0],.13,{c:'#ff4a3a',e:1,ol:.02});
 if(o.sail>0)grp(()=>{T3(1.0,.05,0);SC(8.2,2.5*o.sail,(o.belly??1.3)*o.sail);D(CLOTH,{t:clothT(),ol:.02,two:1})})})}
// ---------- sky, wind, rain ----------
const SKC={eve:['#38405f','#ffb068'],storm:['#10262e','#6f9c93'],calm:['#3c97b0','#ffe2b4']};
const LTC={eve:{amb:[.60,.52,.58],L:[.6,.55,.6],Lc:[1.22,1.0,.76],gnd:[.42,.32,.30],rim:[1,.8,.5],fogC:[.93,.66,.47],fog0:26,fog1:95},
 storm:{amb:[.46,.58,.62],L:[-.5,.75,.55],Lc:[.88,1.0,1.0],gnd:[.22,.30,.32],rim:[.7,1,.95],fogC:[.36,.53,.52],fog0:22,fog1:85},
 calm:{amb:[.62,.62,.64],L:[-.5,.7,.6],Lc:[1.14,1.06,.92],gnd:[.42,.42,.38],rim:[1,.95,.8],fogC:[.86,.9,.84],fog0:26,fog1:95}};
function clouds2(T,c1,c2,v=60,y0=0,n=11){for(let i=0;i<n;i++){const X=((rnd(i*3+1)*1700+T*v*(1+rnd(i)))%1700)-300,Y=y0+rnd(i*5)*330,s=1.2+rnd(i*7)*1.3;x.fillStyle=i%2?c1:c2;for(let k=0;k<6;k++){x.beginPath();x.arc(X+(k-2.5)*82*s,Y-Math.sin(k/5*PI)*46*s,(62+Math.sin(k/5*PI)*44)*s,0,TAU);x.fill()}}}
function bolt(X,seed,a){if(a<=0)return;x.save();x.globalAlpha=Math.min(1,a);x.lineCap=x.lineJoin='round';const pts=[[X,120]];for(let i=1;i<10;i++)pts.push([X+(rnd(seed+i)-.5)*190+i*9,120+i*88]);for(const[w,co]of[[34,'rgba(190,255,240,.25)'],[13,'#e9fff6']]){x.lineWidth=w;x.strokeStyle=co;x.beginPath();pts.forEach(q=>x.lineTo(...q));x.stroke();x.beginPath();x.moveTo(...pts[4]);x.lineTo(pts[4][0]+110,pts[4][1]+90);x.lineTo(pts[4][0]+90,pts[4][1]+190);x.stroke()}x.restore()}
const rain2=(T,n=70,a=.4,sl=.75)=>{x.setTransform(1,0,0,1,0,0);x.lineCap='round';for(let i=0;i<n;i++){const v=(T*(2+rnd(i*3))+rnd(i))%1,k=Math.floor(T*(2+rnd(i*3))+rnd(i)),Y=v*CH*1.15-100,X=rnd(i*7+k*1.7)*(CW+900)-900+Y*sl,L=50+60*rnd(i);x.strokeStyle=`rgba(220,255,248,${a*(.35+.65*rnd(i*5))})`;x.lineWidth=2+3*rnd(i*9);x.beginPath();x.moveTo(X,Y);x.lineTo(X+L*sl,Y+L);x.stroke()}};
// wind streaks in 3D blowing to +X, box = [x0,x1,y0,y1,z0,z1]
function wind(T,b,n=16,sp=1,r=.035,a=.6){for(let i=0;i<n;i++){const v=(T*sp*(.8+.5*rnd(i*3))+rnd(i))%1,X=lp(b[0]-4,b[1],v),y=lp(b[2],b[3],rnd(i*5)),z=lp(b[4],b[5],rnd(i*7)),L=2+2.4*rnd(i*9);bone([X,y,z],[X+L,y+.12*Math.sin(T*3+i),z],r,{c:'#f2fffb',e:1,a:a*Math.sin(v*PI),toon:0})}}
function debris(T,b,n=5,sp=.45){for(let i=0;i<n;i++){const v=(T*sp*(.8+.4*rnd(i*3))+rnd(i*11))%1,X=lp(b[0],b[1],v),y=lp(b[2],b[3],rnd(i*5))+.6*Math.sin(v*9+i),z=lp(b[4],b[5],rnd(i*7));grp(()=>{T3(X,y,z);RZ(-T*(5+i));RY(T*3+i);const k=i%4;
  if(k==0){cyl([0,-.4,0],.3,.8,'#ff7a1f',{m:CONE});cyl([0,-.2,0],.24,.14,'#ffffff',{ol:0});box([0,-.4,0],[.7,.08,.7],'#ff7a1f')}else if(k==1)box([0,0,0],[.55,.03,.75],'#fffdf4',{r:.01});else if(k==2){cyl([0,-.25,0],.26,.45,'#3f8fd0',{m:BUCK})}else{grp(()=>{SC(.36,.28,.4);D(SPH,{c:'#ffffff',ol:.02})});box([0,-.08,0],[.9,.05,.95],'#ffffff',{r:.02})}})}}
const BUCK=cylG(.75,1,24);
// ---------- the site ----------
const dirtT=()=>texOnce('dirt',1024,1024,q=>{q.fillStyle='#c79a62';q.fillRect(0,0,1024,1024);for(let i=0;i<500;i++){q.fillStyle=i%2?'rgba(255,230,180,.16)':'rgba(110,70,35,.14)';q.beginPath();q.ellipse(rnd(i)*1024,rnd(i*3)*1024,4+rnd(i*5)*16,3+rnd(i*7)*8,rnd(i)*3,0,TAU);q.fill()}});
const winT=(k)=>texOnce('win'+k,256,512,q=>{q.fillStyle=['#47617a','#6b5f7d','#5a7470','#7a6a62'][k];q.fillRect(0,0,256,512);for(let j=0;j<12;j++)for(let i=0;i<6;i++){q.fillStyle=rnd(i*7+j*13+k*31)<.42?'#ffdf8a':'rgba(10,22,34,.42)';q.fillRect(16+i*40,16+j*41,25,25)}});
const UBOX=rbox(1,1,1,.01);
function skyline(){for(let i=0;i<30;i++){const a=i/30*TAU,R=46+rnd(i*3)*14,h=8+rnd(i*7)*17,w=5+rnd(i*5)*3;grp(()=>{T3(Math.sin(a)*R,h/2-.2,Math.cos(a)*R);RY(a);SC(w,h,w);D(UBOX,{c:'#ffffff',t:winT(i%4),ol:.06})})}}
function frame3(p,ry=0,n=3){grp(()=>{T3(...p);RY(ry);for(let j=0;j<=n;j++){box([0,j*2.1,0],[7,.26,5],'#cfcabf',{ol:.03});if(j<n||1)for(const X of[-3.1,0,3.1])for(const Z of[-2.1,2.1])if(j<n)cyl([X,j*2.1,Z],.17,2.1,'#bdb7ab');else{for(const q of[-.09,.09])cyl([X+q,j*2.1,Z],.03,.8,'#8a4b2f',{ol:.008})}}for(let j=0;j<n;j++)box([-1.6,j*2.1+1.0,-2.2],[2.6,1.7,.14],j%2?'#d1794c':'#e2935f')})}
function container(p,c,ry=0){grp(()=>{T3(...p);RY(ry);box([0,1,0],[4,2,1.9],c,{r:.04,ol:.03});for(let i=0;i<11;i++)box([-1.75+i*.35,1,.96],[.09,1.7,.05],c,{ol:.008})})}
function hoard(a,b,c1,c2){const L=v3.len(v3.sub(b,a)),n=Math.round(L/1.6),ry=-Math.atan2(b[2]-a[2],b[0]-a[0]);for(let i=0;i<n;i++){const q=v3.lerp(a,b,(i+.5)/n);box([q[0],.75,q[2]],[L/n-.04,1.5,.09],i%2?c1:c2,{ry,ol:.02})}}
// o: {cam, sky:'eve'|'storm'|'calm', T, bolt:[x,seed,alpha], bare, extra, light}
function site(T,o={}){const S=o.sky||'storm',f=o.bolt?o.bolt[2]:0;bg2(...SKC[S]);if(S=='storm'){clouds2(T,'rgba(14,32,38,.75)','rgba(30,54,58,.7)',190,60,13);bolt(...(o.bolt||[0,0,0]))}else if(S=='eve')clouds2(T,'rgba(44,44,70,.85)','rgba(74,62,88,.8)',70,40,11);else clouds2(T,'rgba(255,255,255,.75)','rgba(255,244,224,.7)',25,160,5);
 const L=LTC[S];begin3({...L,amb:L.amb.map(v=>v+.35*Math.max(0,f)),...(o.light||{})});o.cam();
 grp(()=>{RX(-PI/2);SC(160,160,1);D(QUAD,{t:dirtT(),two:1})});skyline();
 if(!o.bare){grp(()=>{T3(1,.012,0);RX(-PI/2);SC(3.4,120,1);D(QUAD,{c:'#4d5560',two:1})});for(let i=-9;i<8;i++)grp(()=>{T3(1,.02,i*3);RX(-PI/2);SC(.16,1.4,1);D(QUAD,{c:'#fff3c4',two:1})});
  hoard([-.9,0,-22],[-.9,0,4],'#2f9d8f','#f3ead6');hoard([2.9,0,4],[2.9,0,-22],'#8a5bd1','#f3ead6');
  frame3([-10.5,0,-10],.15,4);frame3([12,0,-11],-.2,3);container([-10,0,-2.6],'#3f8fd0',.3);container([-10,2,-2.7],'#e2683c',.36);container([10.5,0,-3],'#d64f86',-.3);
  for(let i=0;i<5;i++)cyl([-3.2+rnd(i)*.3,.17+(i>2?.3:0),-7+(i%3)*.36+(i>2?.18:0)],.17,3,'#9aa4ae',{rz:PI/2});
  grp(()=>{T3(6.5,0,-8);SC(2.2,1.5,2);D(CONE,{c:'#e2c07e',ol:.03})})}
 if(o.extra)o.extra()}
// ---------- control box with the big lever: k 0 = LOCK, 1 = SPIN ----------
const pan=(cc)=>texOnce('pan'+cc,512,512,q=>{q.fillStyle=cc;q.fillRect(0,0,512,512);q.textAlign='center';q.font='104px A';q.fillStyle='#d3202f';q.beginPath();q.roundRect(20,330,220,140,26);q.fill();q.fillStyle='#17924e';q.beginPath();q.roundRect(272,330,220,140,26);q.fill();q.fillStyle='#fff';q.fillText('LOCK',130,438);q.fillText('SPIN',382,438);q.fillStyle='#20232e';q.beginPath();q.arc(256,270,210,PI*1.12,PI*1.88);q.lineTo(256,270);q.fill()});
function lever(p,k,s=1,ry=0,cc='#ffd84a',pad=0){grp(()=>{T3(...p);RY(ry);SC(s);for(const X of[-.4,.4])cyl([X,0,-.05],.05,.7,'#4b5058');box([0,1.15,0],[1.2,1.2,.36],cc,{r:.06,ol:.03});grp(()=>{T3(0,1.15,.186);SC(1.12,1.12,1);D(QUAD,{t:pan(cc),mode:3})});const a=lp(.85,-.85,k),q=[-Math.sin(a)*.66,1.12+Math.cos(a)*.66,.42];BALL([0,1.12,.2],.12,{c:'#4b5058',ol:.02});bone([0,1.12,.22],q,.055,{c:'#dfe4ea',ol:.02});BALL(q,.14,{c:'#ff3b3b',ol:.025});
 if(pad)grp(()=>{T3(-.38,1.05,.38);SC(pad);D(rbox(.44,.36,.14,.05),{c:'#ffb52e',ol:.02});grp(()=>{T3(0,.17,0);SC(.14);D(HALFTOR,{c:'#8d99a8',ol:.02})});BALL([0,0,.07],.05,{c:'#20232e'})})})}
const leverHand=(k)=>{const a=lp(.85,-.85,k);return[-Math.sin(a)*.66,1.12+Math.cos(a)*.66,.42]};
// ---------- people ----------
const PC={walt:{skin:'#f0b999',shirt:'#3f7f5a',pants:'#5a4a3c',shoe:'#2b2320',hair:'#f4f1ea',seed:4,top(){grp(()=>{T3(0,.2,.02);SC(.39,.16,.4);D(SPH,{c:'#8a6b4a',ol:.02})});grp(()=>{T3(0,.17,.3);SC(.27,.05,.2);D(SPH,{c:'#6f5439',ol:.018})});for(let i=0;i<7;i++){const a=(i-3)*.36;BALL([Math.sin(a)*.27,-.21-.05*Math.cos(a*1.3),Math.cos(a)*.27],.105,{c:'#f7f5ef',ol:.014})}for(const s of[-1,1])grp(()=>{T3(s*.075,-.1,.335);RZ(s*-.25);SC(.1,.042,.05);D(SPH,{c:'#ffffff',ol:.012})})}},
 carla:{skin:'#d9a07a',shirt:'#6a3fb5',pants:'#2f2a4a',shoe:'#1c1d24',hair:'#20161f',seed:8,top(){for(const s of[-1,1])grp(()=>{T3(s*.3,-.12,-.05);SC(.12,.3,.2);D(SPH,{c:'#20161f',ol:.016})});grp(()=>{T3(0,.21,-.07);SC(.385,.26,.37);D(SPH,{c:'#ff5fa2',ol:.02})});grp(()=>{T3(0,.19,.17);SC(.33,.035,.26);D(SPH,{c:'#ff5fa2',ol:.018})});box([0,.42,-.08],[.09,.12,.5],'#ff86ba',{ol:.012})}}};
const teaMug=()=>{cyl([0,-.03,.06],.085,.18,'#ffffff',{ol:.014});cyl([0,.145,.06],.07,.01,'#7a4a22',{ol:0})};
const wh=(ch,p,pose,T,o={})=>grp(()=>{T3(...p);if(o.ry)RY(o.ry);if(o.s)SC(o.s);person(ch,pose,T)});
// ---------- cabin: warm site office with a storm window. show: what stands outside ----------
function winTex(T,mode,fl){return screenTexC('cwin',768,512,(q,W,H)=>{const g=q.createLinearGradient(0,0,0,H);g.addColorStop(0,fl>.3?'#c9f5ea':'#16323a');g.addColorStop(1,fl>.3?'#f0fff9':'#6f9c93');q.fillStyle=g;q.fillRect(0,0,W,H);q.fillStyle='rgba(16,34,40,.75)';for(let i=0;i<9;i++){q.beginPath();q.arc(((rnd(i)*W*1.3+T*150)%(W*1.3))-90,40+rnd(i*3)*60,70+40*rnd(i*5),0,TAU);q.fill()}
 for(let i=0;i<9;i++){q.fillStyle=i%2?'#2a4850':'#35565c';q.fillRect(i*90-10,H-90-rnd(i*3)*120,82,300)}
 const cr=(X,c,a,len,sq,fall)=>{q.save();q.translate(X,H);q.rotate(fall);q.strokeStyle=c;q.lineWidth=15;q.beginPath();q.moveTo(0,0);q.lineTo(0,-330);q.stroke();q.lineWidth=11;q.beginPath();q.moveTo(-60*sq,-330);q.lineTo(len*sq,-330);q.stroke();q.lineWidth=4;q.beginPath();q.moveTo(-60*sq,-330);q.lineTo(0,-385);q.lineTo(len*sq*.7,-330);q.stroke();q.fillStyle=c;q.fillRect(-19,-345,38,40);q.fillStyle='#aab';q.fillRect(-72*sq-8,-338,26,36);q.restore()};
 cr(200,'#ffc21a',0,190,Math.cos(T*5)*.9,0);if(mode!='down')cr(560,'#e8343f',0,150,.45,.02*Math.sin(T*30));else{q.fillStyle='#c9a574';for(let i=0;i<9;i++){q.beginPath();q.arc(470+i*34,H-20-20*rnd(i),46+14*Math.sin(T*3+i),0,TAU);q.fill()}}
 q.strokeStyle='rgba(225,255,248,.5)';q.lineWidth=3;for(let i=0;i<46;i++){const v=(T*(2+rnd(i))+rnd(i*3))%1,Y=v*H*1.2-40,Z=rnd(i*7)*(W+300)-300+Y*.7;q.beginPath();q.moveTo(Z,Y);q.lineTo(Z+22,Y+32);q.stroke()}})}
function cabin(T,o={}){bg2('#c98a4c','#7d4b2a');begin3({amb:[.62,.52,.44],L:[-.3,.8,.6],Lc:[1.14,.98,.78],gnd:[.36,.25,.2],rim:[1,.85,.6],pts:[{p:[0,2.6,1.2],c:[.5,.34,.16],r:6}]});o.cam();
 ground(30,'#8a5a38');wall(-1.6,14,6,'#e8b878');for(let i=0;i<15;i++)box([-7+i,3,-1.58],[.05,6,.03],'#c9955a',{ol:0});box([0,.5,-1.55],[14,1.0,.08],'#b5683c');
 windowPane([0,2.45,-1.5],3.0,1.7,winTex(T,o.mode,o.fl||0));
 for(const[X,c1]of[[-2.35,'#ff7a1f'],[2.35,'#ffe14a']]){BALL([X,2.6,-1.45],.06,{c:'#444'});grp(()=>{T3(X,2.05,-1.4);D(rbox(.56,1.0,.16,.07),{c:c1,ol:.02});box([0,.0,.09],[.5,.09,.02],'#f4f6fa',{ol:0});box([0,-.25,.09],[.5,.09,.02],'#f4f6fa',{ol:0})})}
 desk([0,0,.55],3.0,.7,'#a9683a');papers([-.95,.77,.6],4,.2);toolbox([1.1,.77,.5],'#2f9d8f',-.2);cyl([-.35,.77,.62],.09,.3,'#c9ced6');cyl([-.35,1.07,.62],.07,.07,'#e8343f');plant([-2.6,0,-.7],1.1);
 cyl([0,3.45,-.2],.02,1.2,'#333',{ol:0});cyl([0,3.2,-.2],.34,.28,'#e8343f',{m:LAMP});glow([0,3.15,-.1],1.8,'#ffd58a',.7);if(o.extra)o.extra()}
const LAMP=cylG(1,.35,30);
// ---------- weathervane ----------
const cockT=()=>texOnce('cock',512,512,q=>{q.fillStyle='#20232e';q.strokeStyle='#20232e';q.lineJoin='round';q.beginPath();q.moveTo(95,250);q.bezierCurveTo(20,170,70,70,150,60);q.bezierCurveTo(130,120,170,190,230,215);q.bezierCurveTo(300,225,320,150,345,110);q.bezierCurveTo(360,70,430,70,440,125);q.lineTo(485,145);q.lineTo(442,165);q.bezierCurveTo(440,300,370,385,270,385);q.bezierCurveTo(180,385,130,320,95,250);q.fill();q.fillStyle='#e8343f';for(const[X,Y,R]of[[360,72,26],[390,54,30],[422,72,24],[440,195,20]]){q.beginPath();q.arc(X,Y,R,0,TAU);q.fill()}q.fillStyle='#ffc21a';q.beginPath();q.arc(405,125,13,0,TAU);q.fill();q.beginPath();q.moveTo(438,125);q.lineTo(492,145);q.lineTo(438,165);q.fill();q.strokeStyle='#ffc21a';q.lineWidth=13;q.beginPath();q.moveTo(180,215);q.quadraticCurveTo(230,300,320,270);q.stroke();q.fillStyle='#20232e';q.fillRect(245,380,22,130)});
// beak looks into the wind (-X) when yaw = 0
function vane(p,yaw,s=1){grp(()=>{T3(...p);SC(s);cyl([0,0,0],.05,2.3,'#4b5058');for(const[a,b]of[[[-.7,1.3,0],[.7,1.3,0]],[[0,1.3,-.7],[0,1.3,.7]]])bone(a,b,.03,{c:'#4b5058',ol:.012});for(const[X,Z]of[[-.7,0],[.7,0],[0,-.7],[0,.7]])BALL([X,1.3,Z],.09,{c:'#ffc21a',ol:.015});T3(0,2.1,0);RY(yaw+PI);arrow3([-1.15,.25,0],[1.3,.25,0],.05,'#ffc21a',{ol:.02});grp(()=>{T3(0,1.15,0);SC(2.1,2.1,1);D(QUAD,{t:cockT(),mode:3,two:1})})})}
function dust(T,p,k,n=20,sp=5){for(let i=0;i<n;i++){const a=rnd(i)*TAU,v=cl(k*(.8+.4*rnd(i*3))),d=out(v)*sp*(.4+rnd(i*5));BALL([p[0]+Math.cos(a)*d*1.4,.4+rnd(i*7)*1.8*v,p[2]+Math.sin(a)*d*.8],(.5+1.1*rnd(i*9))*(.3+v)*(1-.6*cl(k-1)),{c:i%2?'#dcb988':'#c9a06c',ol:.03})}}
