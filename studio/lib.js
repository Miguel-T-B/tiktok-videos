const c=document.getElementById('c'),x=c.getContext('2d');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},back=t=>{t=cl(t)-1;return 1+2.7*t*t*t+1.7*t*t},lp=(a,b,t)=>a+(b-a)*t,out=t=>1-Math.pow(1-cl(t),3);
const rnd=s=>{let a=Math.sin(s*12.9898)*43758.5453;return a-Math.floor(a)};
const IV='#fffaf0',YE='#ffe14a',INK='#0a0a0f';
function txt(s,X,Y,size,col=IV,o={}){x.save();x.translate(X,Y);if(o.s!=null)x.scale(Math.max(o.s,.001),Math.max(o.s,.001));if(o.r)x.rotate(o.r);x.globalAlpha*=o.a??1;x.font=`${size}px A`;x.textAlign=o.al||'center';x.textBaseline='alphabetic';
 if(o.max){const w=x.measureText(s).width;if(w>o.max)x.scale(o.max/w,o.max/w)}
 if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=INK;x.strokeText(s,0,0)}x.fillStyle=col;x.fillText(s,0,0);x.restore()}
function mono(str,unit,X,Y,size,col=IV,usz){const s=str.split(''),w=size*.46,nw=ch=>'.:, '.includes(ch)?w*.5:w;x.save();x.font=`${usz||size*.45}px A`;const uw=unit?x.measureText(unit).width+16:0;x.restore();let W=s.reduce((a,c)=>a+nw(c),0),p=X-(W+uw)/2;for(const ch of s){txt(ch,p+nw(ch)/2,Y,size,col,{st:14});p+=nw(ch)}if(unit)txt(unit,p+14,Y,usz||size*.45,col,{st:12,al:'left'})}
function capper(t){return(s,a0,a1,col=IV,size=62,Y=440)=>{if(t<a0||t>a1)return;const p=back((t-a0)/.28);txt(s,540,Y,size,col,{st:16,s:lp(.7,1,p),a:cl((t-a0)/.08)*cl((a1-t)/.12),max:980})}}
function topfade(h=620,a=.92){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(6,6,12,${a})`);g.addColorStop(.6,`rgba(6,6,12,${a*.65})`);g.addColorStop(1,'rgba(6,6,12,0)');x.fillStyle=g;x.fillRect(0,0,1080,h)}
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
function mixc(a,b,k){const A=hex(a),B=hex(b);return`rgb(${A.map((v,i)=>Math.round(lp(v,B[i],cl(k)))).join()})`}
function stars(n,seed,X,Y,W,H,a=.6){for(let k=0;k<n;k++){x.globalAlpha=a*(.25+.75*rnd(k*1.7+seed));x.fillStyle='#fff';x.beginPath();x.arc(X+rnd(k*3+seed)*W,Y+rnd(k*7+seed*2)*H,.8+rnd(k+seed)*1.6,0,7);x.fill()}x.globalAlpha=1}
const im={};async function load(list){for(const n of list){const i=new Image;i.src=n;await i.decode();im[n]=await createImageBitmap(i)}await document.fonts.load('20px A')}
function ring(X,Y,r,front,rot=-.32){x.save();x.translate(X,Y);x.rotate(rot);x.scale(1,.3);for(const[a,w,co]of[[1.36,.2,'#cfa862'],[1.6,.16,'#f5deb0'],[1.78,.08,'#b8955a']]){x.beginPath();x.arc(0,0,r*a,front?0:Math.PI,front?Math.PI:2*Math.PI);x.lineWidth=r*w;x.strokeStyle=co;x.stroke()}x.restore()}
function spin(n,X,Y,r,turn){const S=220,f=((Math.floor(turn*180)%180)+180)%180;x.drawImage(im['r_'+n+'.webp'],(f%14)*S,Math.floor(f/14)*S,S,S,X-r,Y-r,2*r,2*r)}
// original mascot: round little astronaut. (X,Y)=feet, h=height, p={crouch 0..1, legs, arm, rot}
function astro(X,Y,h,col,p={}){const u=h/100,cr=p.crouch||0;x.save();x.translate(X,Y);if(p.rot){x.translate(0,-50*u);x.rotate(p.rot);x.translate(0,50*u)}x.scale(u,u);x.lineCap='round';x.lineJoin='round';
 const hy=-30+cr*12,lg=p.legs||0,ar=p.arm??.3;
 const limb=(x1,y1,x2,y2,x3,y3,w,c1)=>{x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(x2,y2,x3,y3);x.lineWidth=w+5;x.strokeStyle=INK;x.stroke();x.lineWidth=w;x.strokeStyle=c1;x.stroke()};
 x.fillStyle=INK;x.beginPath();x.roundRect(-25,hy-33,50,34,9);x.fill();x.fillStyle='#9aa0ad';x.beginPath();x.roundRect(-22.5,hy-30.5,45,29,7);x.fill();
 for(const s of[-1,1]){const k=lg*s;limb(s*8,hy,s*(10+cr*11)+k*5,(hy)/2-1,s*9+k*17,-5-Math.max(0,k)*9,11,'#f3f4f7');x.fillStyle=INK;x.beginPath();x.roundRect(s*9+k*17-9.5,-11-Math.max(0,k)*9,19,12,5);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(s*9+k*17-7,-8.5-Math.max(0,k)*9,14,7,3);x.fill()}
 for(const s of[-1,1]){const a=ar+(p.swing||0)*s;limb(s*14,hy-22,s*(25),hy-20-a*8,s*(27),hy-8-a*34,10,'#f3f4f7')}
 x.fillStyle=INK;x.beginPath();x.roundRect(-18.5,hy-31,37,36,12);x.fill();x.fillStyle='#f3f4f7';x.beginPath();x.roundRect(-16,hy-28.5,32,31,10);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(-9,hy-17,18,11,3);x.fill();
 x.fillStyle=INK;x.beginPath();x.arc(0,hy-45,23.5,0,7);x.fill();x.fillStyle='#f3f4f7';x.beginPath();x.arc(0,hy-45,21,0,7);x.fill();x.fillStyle='#14203c';x.beginPath();x.roundRect(-15.5,hy-56,31,21,10);x.fill();x.fillStyle=col;x.globalAlpha*=.9;x.beginPath();x.ellipse(-6,hy-50,5,2.6,-.5,0,7);x.fill();x.restore()}
window.frame=T=>{window.LOADED=1;if(typeof rbClean=='function')rbClean();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;draw(T);return c.toDataURL('image/jpeg',.93).slice(23)};
