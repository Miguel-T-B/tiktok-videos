import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=23.6;N=int(SR*D);dry=np.zeros((N,2));wet=np.zeros((N,2));r=np.random.default_rng(3);T0=2.5
tl=lambda d:np.arange(int(SR*d))/SR
def flt(x,f,k='low'): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def put(s,t,g=1,pan=0,w=.2):
    i=int(t*SR);n=min(len(s),N-i)
    if n<=0:return
    st=np.stack([s[:n]*np.cos((pan+1)*np.pi/4),s[:n]*np.sin((pan+1)*np.pi/4)],1)*g*1.3;dry[i:i+n]+=st;wet[i:i+n]+=st*w
def sweep(f0,f1,d,k): t=tl(d);f=f1+(f0-f1)*np.exp(-t*k);return np.sin(2*np.pi*np.cumsum(f)/SR)
def kick(): t=tl(.35);return sweep(150,46,.35,28)*np.exp(-t*9)
def hat(d=.06): t=tl(d);return flt(r.normal(size=len(t)),7500,'high')*np.exp(-t*60)
def pluck(f,d=1.1,br=3): t=tl(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(4+k*br))/k**1.3 for k in(1,2,3,4.01))
def boom(f,d): t=tl(d);return np.tanh(2*sweep(f*3.2,f,d,16)*np.exp(-t*3.6/d*1.4))+.55*flt(r.normal(size=len(t)),1100)*np.exp(-t*13)*2
hz=lambda m:440*2**((m-69)/12)
def bass(m,d): t=tl(d);x=sum(np.sin(2*np.pi*hz(m)*k*t)/k for k in range(1,7));return np.tanh(flt(x,520)*1.4)*np.minimum(1,t*200)*np.exp(-t*4)
def pad(ms,d,a=.5):
    t=tl(d);s=0
    for m in ms:
        for dt in(-.07,.06): s=s+sum(np.sin(2*np.pi*hz(m+dt)*k*t+m)/k**1.7 for k in range(1,6))
    return s/len(ms)*np.minimum(1,t/a)*np.minimum(1,(d-t)/.4)
# hook
put(boom(52,.9),0,.55)
for k in range(3): put(pluck(hz(69),.5),.7+.6*k,.5)
t=tl(2.4);put(flt(r.normal(size=len(t)),900,'high')*(t/2.4)**3,.1,.10)
t=tl(.7);put(flt(r.normal(size=len(t)),2500)*np.exp(-t*6)*np.minimum(1,t*60),T0,.5);put(pluck(hz(81),.8),T0,.5)
# groove: 120 bpm, until the Moon lands
root=[45,45,41,43]
for i in range(int(11.0/.5)):
    b=T0+i*.5;bar=root[(i//4)%4];put(kick(),b,.42,0,.03)
    put(hat(),b+.25,.12,.3)
    for j in range(2): put(bass(bar-12+(12 if j and i%2 else 0),.24),b+j*.25,.22,0,.03)
    if i>=2:
        for j,n in enumerate([12,19,24,27] if i%2==0 else [31,27,24,19]): put(pluck(hz(bar+n),.3,5),b+j*.125,.075,(-1)**j*.5,.35)
for i in range(6): put(pad([root[i%4]+12,root[i%4]+19,root[i%4]+24],2.1,.2),T0+i*2,.05)
# impacts
g=dict(jupiter=23.1,neptune=11,earth=9.8,saturn=9,mars=3.7,moon=1.62);pn=dict(jupiter=-.6,neptune=.2,earth=-.8,saturn=0,mars=-.3,moon=.5)
for (k,v),m in zip(g.items(),[81,79,76,74,72,69]):
    t=T0+np.sqrt(200/v);q=np.sqrt(v/23.1);put(boom(40+18*(1-q),.6+.5*q),t,.36+.4*q,pn[k]*.4,.25);put(pluck(hz(m),1.3),t,.42,pn[k],.4)
# lonely Pluto
for i in range(12,18):
    t=tl(.05);put(np.sin(2*np.pi*(1900 if i%2 else 1500)*t)*np.exp(-t*110),T0+i,.28,0,.6)
t=tl(6.9);w=flt(r.normal(size=len(t)),[280,900],'band')*(.5+.35*np.sin(2*np.pi*.27*t))*np.minimum(1,t);put(w*np.minimum(1,(6.9-t)/.2),T0+11.1,.32)
put(pad([57,64,69],3.6,1),T0+11.5,.08,0,.5);put(pad([53,60,65,69],3.2,.6),T0+14.8,.10,0,.5)
for i,m in enumerate([81,76,72]): put(pluck(hz(m),1.6),T0+12.6+.25*i,.16,.2,.8)
for i in range(14):
    q=T0+15.2+sum(.34*.93**j for j in range(i))
    if q<T0+17.8: put(kick(),q,.12+.03*i,0,.1)
t=tl(2.7);put(np.sin(2*np.pi*np.cumsum(160*2**(t/2.7*1.6))/SR)*(t/2.7)**2+.5*flt(r.normal(size=len(t)),1500,'high')*(t/2.7)**3,T0+17.96-2.72,.16,0,.4)
P=T0+17.96;put(boom(44,1.5),P,.95,0,.4)
for i,m in enumerate([57,64,69,73,76]): put(pluck(hz(m+12),2.4,1.5),P+.04*i,.26,(i-2)*.3,.6)
for i in range(4):
    b=P+.75+i*.5;put(kick(),b,.35,0,.03);put(bass(33,.3),b,.22);put(hat(),b+.25,.12,.3)
put(pad([57,61,64,69],2.9,.1),P+.1,.08,0,.4)
t=tl(1.6);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.8
m=np.tanh(m*1.25);m/=abs(m).max()/.89;f=int(.12*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
wavfile.write('a.wav',SR,(m*32767).astype(np.int16))
