import numpy as np, cv2
from scipy.ndimage import map_coordinates
W,H=1400,700
lon=(np.arange(W)/W)*2*np.pi-np.pi; lat=np.pi/2-(np.arange(H)+.5)/H*np.pi
LO,LA=np.meshgrid(lon,lat)
P=np.stack([np.cos(LA)*np.cos(LO),np.sin(LA),np.cos(LA)*np.sin(LO)])
def noise(f,seed):
    v=np.random.default_rng(seed).random((32,32,32))
    return map_coordinates(v,[(P[i]*f+50+i*7.3)%32 for i in range(3)],order=1,mode='grid-wrap')
def fbm(f,seed,o=6):
    s=0;a=1;t=0
    for k in range(o): s=s+a*noise(f*2**k,seed+k);t+=a;a*=.55
    return s/t
def ramp(x,stops):
    x=np.clip(x,0,1);xs=[s[0] for s in stops]
    c=np.array([[int(s[1][i:i+2],16) for i in (1,3,5)] for s in stops],float)
    return np.stack([np.interp(x,xs,c[:,i]) for i in range(3)],-1)
def mix(a,b,m): return a*(1-m[...,None])+np.asarray(b,float)*m[...,None]
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def spot(lo,la,rx,ry): return np.sqrt((((LO-lo+np.pi)%(2*np.pi)-np.pi)*np.cos(la)/rx)**2+((LA-la)/ry)**2)
def craters(c,n,seed,amp):
    r=np.random.default_rng(seed)
    for _ in range(n):
        lo=r.uniform(-np.pi,np.pi);la=np.arcsin(r.uniform(-.9,.9));R=r.uniform(.02,.11)*r.uniform(.4,1)
        d=spot(lo,la,R,R); c=c-amp*((d<1)*(1-d*.6))[...,None]+amp*1.3*np.exp(-((d-1.08)/.13)**2)[...,None]
    return c
T={}
n=fbm(1.6,1);land=ss(n,.515,.53)
c=ramp(fbm(2,9),[(.3,'#0a3f9c'),(.7,'#1d74d6')]);g=ramp(np.abs(LA)/1.5+(fbm(5,20)-.5)*.5,[(0,'#2f8f3a'),(.3,'#c9a660'),(.5,'#4b9a3f'),(.75,'#6d8a5a'),(.9,'#ffffff')])
c=c*(1-land[...,None])+g*land[...,None];c=mix(c,(250,253,255),ss(np.abs(LA)+(n-.5),1.15,1.25));c=mix(c,(255,255,255),ss(fbm(3,33),.54,.66)*.85);T['earth']=c
w=fbm(3,41);b=LA*5.2+(w-.5)*1.0+(fbm(9,47)-.5)*.5
c=ramp(.5+.5*np.sin(b*2.4)*.8+.2*np.sin(b*6.1),[(0,'#8f4f2a'),(.3,'#c98650'),(.55,'#f0d9b5'),(.8,'#fff3dd'),(1,'#d9a066')])
d=spot(.25,-.36,.36,.2);c=mix(c,(255,236,205),ss(d,1.5,1.1)*.8);c=mix(c,(196,62,30),ss(d,1.05,.85));T['jupiter']=c
n=fbm(2,61);c=ramp(n+(fbm(8,66)-.5)*.4,[(.3,'#6e2a16'),(.45,'#b5461f'),(.6,'#e2733a'),(.75,'#f2a56a')]);c=mix(craters(c,40,6,16),(255,250,244),ss(LA+(n-.5)*.6,1.2,1.28));T['mars']=c
b=LA*4+(fbm(2,71)-.5)*.3;T['saturn']=ramp(.5+.4*np.sin(b*2.3)+.15*np.sin(b*7),[(0,'#b98a4c'),(.4,'#e6c684'),(.7,'#f8e6b8'),(1,'#d8b06a')])
b=LA*3+(fbm(2.5,81)-.5)*1.6;c=ramp(.5+.5*np.sin(b*2),[(0,'#1c3fc4'),(.5,'#3568ee'),(1,'#6aa2ff')]);c=mix(c,(15,36,130),ss(spot(.2,-.3,.34,.17),1.1,.7)*.85)
st=fbm(2,88)+.0*LA;c=mix(c,(255,255,255),ss(np.sin(LA*16+st*9),.93,1)*ss(st,.5,.58)*.8);T['neptune']=c
n=fbm(1.7,91);c=ramp(n+(fbm(9,95)-.5)*.3,[(.36,'#6b6d74'),(.48,'#8f9198'),(.56,'#c4c5c9'),(.75,'#ebebe9')]);T['moon']=craters(c,230,9,20)
n=fbm(2,101);c=ramp(n+(fbm(8,104)-.5)*.35,[(.3,'#8a5a42'),(.5,'#c79a7a'),(.7,'#ecd2b8')]);c=mix(c,(92,44,30),ss(np.abs(LA+.42+(n-.5)*.8),.3,.16)*.8)
# heart (Tombaugh Regio)
u=((LO-.12))/.62;v=(LA+.08)/.62;q=fbm(5,109)-.5;hx=u*1.15+q*.12;hy=v*1.15+.05+q*.12
heart=(hx**2+(hy-.75*np.sqrt(np.abs(hx)))**2);c=mix(craters(c,40,12,12),(255,246,232),ss(heart,1.0,.86));T['pluto']=c
S=384;yy,xx=np.mgrid[0:S,0:S];r=S/2-3;X=(xx-S/2+.5)/r;Y=(S/2-.5-yy)/r;R2=X*X+Y*Y;Z=np.sqrt(np.clip(1-R2,0,1))
al=np.clip((1-np.sqrt(R2))*r+.5,0,1)
L=np.array([-.5,.62,.6]);L/=np.linalg.norm(L);df=np.clip(X*L[0]+Y*L[1]+Z*L[2],0,1)
sh=.30+.86*df**.8;sp=np.clip(X*-.3+Y*.38+Z*.87,0,1)**40*26
rng={'earth':(-60,60),'jupiter':(-45,60),'mars':(-60,60),'saturn':(-60,60),'neptune':(-50,50),'moon':(-30,35),'pluto':(-34,30)}
tilt={'earth':.3,'saturn':.35,'mars':.3,'neptune':.4,'jupiter':.05,'moon':.1,'pluto':.12}
for k,t in T.items():
    t=np.clip(t,0,255).astype(np.uint8);N=180;G=14;sheet=np.zeros((13*S,G*S,4),np.uint8)
    a=tilt[k];x2=X*np.cos(a)-Y*np.sin(a);y2=X*np.sin(a)+Y*np.cos(a)
    la=np.arcsin(np.clip(y2,-1,1));lo0=np.arctan2(x2,np.maximum(Z,1e-6))
    for i in range(N):
        ph=np.radians(rng[k][0]+(rng[k][1]-rng[k][0])*i/(N-1));lo=lo0-ph
        mx=(((lo+np.pi)/(2*np.pi)*W)%W).astype(np.float32);my=((np.pi/2-la)/np.pi*H-.5).astype(np.float32)
        im=cv2.remap(t,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP).astype(np.float32)
        im=np.clip(im*sh[...,None]+sp[...,None],0,255)
        o=np.dstack([im[...,::-1],al*255]).astype(np.uint8);yy0,xx0=divmod(i,G);sheet[yy0*S:(yy0+1)*S,xx0*S:(xx0+1)*S]=o
    cv2.imwrite(k+'.webp',sheet,[cv2.IMWRITE_WEBP_QUALITY,93])
    cv2.imwrite('p_'+k+'.png',sheet[6*S:7*S,6*S:7*S])
