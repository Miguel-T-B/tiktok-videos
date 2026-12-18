import numpy as np,sys
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000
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

def whoosh(d,g,t0,p=3,f=900):
    t=tl(d);put(flt(r.normal(size=len(t)),f,'high')*(t/d)**p,t0,g)
ARP=[[12,19,24,27,31,27,24,19],[12,15,19,24,22,19,15,12],[24,19,15,19,27,24,19,12]]
def groove(a,b,bpm,root,arp,g=1,drums=True):
    q=60/bpm;i=0
    while a+i*q<b-.02:
        t=a+i*q;R=root[(i//4)%len(root)]
        if drums: put(kick(),t,.40*g,0,.03);put(hat(),t+q/2,.12*g,.3)
        for j in (0,1): put(bass(R-12+(12 if j and i%2 else 0),q*.48),t+j*q/2,.21*g,0,.03)
        for j in range(4): put(pluck(hz(R+ARP[arp][(i%2)*4+j]),.3,5),t+j*q/4,.07*g,(-1)**j*.5,.35)
        if i%4==0: put(pad([R+12,R+19,R+24],min(4*q+.1,b-t+.3),.15),t,.05*g)
        i+=1
def hit(t,m,s,pan=0): put(boom(58-18*s,1.1-.5*s),t,.28+.42*s,pan*.4,.25);put(pluck(hz(m),1.3),t,.40,pan,.4)
def riser(t1,d,g=.16):
    t=tl(d);put(np.sin(2*np.pi*np.cumsum(150*2**(t/d*1.7))/SR)*(t/d)**2+.5*flt(r.normal(size=len(t)),1500,'high')*(t/d)**3,t1-d,g,0,.4)
def wind(t0,d,g):
    t=tl(d);put(flt(r.normal(size=len(t)),[260,900],'band')*(.5+.35*np.sin(2*np.pi*.27*t))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.3),t0,g)
def tick(t,g=.26,hi=0): u=tl(.05);put(np.sin(2*np.pi*(1900 if hi else 1500)*u)*np.exp(-u*110),t,g,0,.6)
def final(t,root,maj=True):
    put(boom(44,1.5),t,.95,0,.4)
    for i,m in enumerate([0,7,12,16 if maj else 15,19]): put(pluck(hz(root+12+m),2.4,1.5),t+.04*i,.26,(i-2)*.3,.6)
def count(a,q=.6,m=69):
    for k in range(3): put(pluck(hz(m),.5),a+q*k,.5)
def drop(t,m=81):
    u=tl(.7);put(flt(r.normal(size=len(u)),2500)*np.exp(-u*6)*np.minimum(1,u*60),t,.5);put(pluck(hz(m),.8),t,.5)
def boing(t,g=.3): put(sweep(260,720,.22,9)*np.exp(-tl(.22)*9),t,g,0,.2)
def v2():
    T=2.4;put(boom(52,.9),0,.55);count(.6);whoosh(2.3,.09,.1);boing(T,.5);drop(T,84)
    groove(T,T+10.0,124,[48,43,45,41],0)
    for a,m,s in((.271,72,.2),(.639,74,.3),(1.692,76,.5),(3.864,79,.7)): hit(T+a,m,s)
    for k in range(1,14):
        if k*1.059<10: boing(T+k*1.059,.10)
    final(T+10.1,48);whoosh(1.5,.22,T+11.1,1.2,500);wind(T+11.3,4.5,.30);put(pad([57,64,69,76],4.4,1),T+11.3,.10,0,.6)
    for i,m in enumerate([81,76,72,69]): put(pluck(hz(m),2),T+13.6+.3*i,.22,.2,.9)
    hit(T+14.35,64,.2)
def v3():
    T=2.2;put(boom(50,.9),0,.55);whoosh(2.1,.10,.1);count(.4,.6,67);drop(T,79)
    groove(T,T+8.6,118,[43,43,39,41],1)
    for a,m in((3.3,74),(3.57,76),(5.37,79),(5.73,81),(8.0,83),(8.23,86)): hit(T+a,m,.35)
    whoosh(1.1,.2,T+8.0,1.5);groove(T+9.1,T+15.9,140,[43,46,39,41],2,.95)
    hit(T+15.96,67,.8);t=.0
    while t<1.85: tick(T+16.1+t,.3,int(t*20)%2);t+=max(.07,.22-t*.09)
    riser(T+18,1.9);final(T+18,43);groove(T+18.6,T+20.0,118,[43,41],1,.8)
def v4():
    T=2.4;put(boom(52,.9),0,.55);count(.6);whoosh(2.3,.1,.1);drop(T,88);hit(T+1.282,88,.6)
    groove(T+1.4,T+15.9,128,[45,41,48,43],0)
    for a,m in((4.4,84),(7.2,81),(8.6,79),(11.4,76),(14.2,74)): hit(T+a,m,.45)
    whoosh(1.2,.15,T+2.0,1.5)
    for i in range(12): put(flt(r.normal(size=2400),900)*np.exp(-tl(.05)*70),T+15.95+i*.25,.5,(-1)**i*.3,.3)
    put(pad([57,60,64],3,.5),T+15.9,.08,0,.5);riser(T+19,2.4);final(T+19,45,False);groove(T+19.4,T+20.1,128,[45],0,.7)
def v5():
    put(boom(40,1.6),0,.9);put(pad([45,52,57,61],2.6,.1),0,.13,0,.6);hit(.5,69,.3);whoosh(.6,.18,2.2,1.5)
    for a,ms,s in((2.8,[69,73,76],.0),(4.6,[62,66,69],.15),(6.4,[64,68,71],.3),(8.4,[57,61,64],.6),(10.6,[50,57,62,66],.85),(13.1,[45,52,57,61],1.0)):
        put(pad(ms,2.5,.25),a,.11,0,.6);put(boom(64-26*s,.6+s),a+.35,.2+.6*s,0,.3)
        for j in range(8): put(pluck(hz(ms[j%len(ms)]+12),.6,4),a+j*.25,.12,(-1)**j*.5,.6)
    riser(15.4,1.6,.2);put(boom(34,2.2),15.4,1.0,0,.4);u=tl(2.9);put(flt(r.normal(size=len(u)),700)*np.exp(-u*.5)*(.7+.3*np.sin(u*19)),15.4,.55);put(pad([33,40,45,46],2.8,.05),15.4,.22,0,.4)
    final(18.1,45);put(pad([57,61,64,69],2.8,.2),18.2,.09,0,.5);hit(19.2,76,.1)
def v6():
    T=1.5;u=tl(1.5);put(np.sin(2*np.pi*55*u)+.5*np.sin(2*np.pi*110*u)+.3*np.sin(2*np.pi*165*u),0,.16);put(pluck(hz(76),1),0,.4);put(sweep(400,28,1.3,5)*np.exp(-tl(1.3)*2.6),T,.8,0,.4);put(boom(38,1.4),T,.8,0,.4)
    wind(T+.2,19,.12)
    for i in range(1,18): tick(T+i,.2,i%2)
    for i,(a,m) in enumerate(((2,81),(3.3,79),(5,76),(6.7,74),(9,72),(10.7,69),(12.4,67),(14,64),(15.6,62))): hit(T+a,m,.75 if a==5 else .4)
    root=[45,45,41,40];
    for i in range(8): put(pad([root[i%4]+12,root[i%4]+19,root[i%4]+24],2.3,.5),T+.5+i*2,.09,0,.5)
    groove(T+5.0,T+15.5,96,[45,41,38,40],1,.55)
    riser(T+19.2,2.6,.15);final(T+19.2,45,False)
D=dict(v2=18.2,v3=22.4,v4=22.6,v5=21.2,v6=23.4)
for k in sys.argv[1:]:
    N=int(SR*D[k]);dry=np.zeros((N,2));wet=np.zeros((N,2));r=np.random.default_rng(3);globals()[k]()
    t=tl(1.6);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
    m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.8;m=np.tanh(m*1.25);m/=abs(m).max()/.89;f=int(.12*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
    wavfile.write(k+'.wav',SR,(m*32767).astype(np.int16))
