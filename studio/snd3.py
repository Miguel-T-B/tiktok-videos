import numpy as np,sys
src=open('snd2.py').read();exec(src[:src.index('def v2():')])
q=60/130;s16=q/4
def k808(d=.5):
    t=tl(d);f=44+120*np.exp(-t*32);return np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5))
def clap():
    t=tl(.3);n=r.normal(size=len(t));env=np.zeros_like(t)
    for o in(0,.009,.018):env+=(t>=o)*np.exp(-np.maximum(t-o,0)*55)
    env+=(t>.018)*np.exp(-np.maximum(t-.018,0)*11)*.5;return flt(flt(n,1000,'high'),6000)*env*.8
def tomb(m):t=tl(.28);f=hz(m)*(1+.5*np.exp(-t*40));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*13)
def bell(m,d=.45):t=tl(d);f=hz(m);return np.sin(2*np.pi*f*t+2.0*np.exp(-t*6)*np.sin(2*np.pi*f*3.5*t))*np.exp(-t*6)*np.minimum(1,t*400)
def sub(m,d):t=tl(d);return np.tanh(1.5*np.sin(2*np.pi*hz(m)*t))*np.minimum(1,t*300)*np.minimum(1,np.maximum(d-t,0)*80)
def shk():t=tl(.07);return flt(r.normal(size=len(t)),6000,'high')*np.exp(-t*50)
KS=[0,3,6,8,11,14]
L1=[[(0,81),(3,76),(6,79),(8,81),(10,84),(12,83),(14,79)],[(0,81),(3,76),(6,74),(8,76),(11,72),(14,74)]]
L2=[[(0,81),(3,80),(6,76),(8,81),(10,77),(12,76),(14,72)],[(0,81),(3,80),(6,76),(8,74),(11,72),(14,71)]]
L3=[[(0,88),(2,84),(3,81),(6,83),(8,88),(10,91),(12,88),(14,86)],[(0,88),(3,84),(6,81),(8,83),(11,79),(14,81)]]
def funk(t0,nb,roots,g=1,parts='kcthbl',lead=L1,lg=.15,end=None):
    for bar in range(nb):
        B=t0+bar*16*s16;R=roots[bar%len(roots)]
        for st in range(16):
            t=B+st*s16
            if end and t>=end-1e-6:return
            if 'k' in parts and st in KS:put(k808(),t,.55*g,0,.02)
            if 'c' in parts and st in(4,12):put(clap(),t,.32*g,0,.25)
            if 'h' in parts:put(shk(),t,(.10 if st%2 else .05)*g,.35*(-1)**st,.1)
            if 't' in parts and st in(2,7,10,15):put(tomb(R+24+(7 if st==7 else 0)),t,.12*g,-.3,.2)
            if 'b' in parts and st in KS:put(sub(R-12+(12 if st==11 else 0),s16*2.6),t,.34*g,0,0)
        if 'l' in parts:
            for st,m in lead[bar%2]:
                if not end or B+st*s16<end:put(bell(m),B+st*s16,lg*g,(-.3 if st%2 else .3),.45)
def softlead(t0,nb,lead,g=.10):
    for bar in range(nb):
        for st,m in lead[bar%2]:put(pluck(hz(m),.5,6),t0+bar*4*q+st*s16,g,(-.3 if st%2 else .3),.6)
def impact(t):put(boom(40,1.2),t,.8,0,.35);u=tl(1.4);put(flt(r.normal(size=len(u)),3000,'high')*np.exp(-u*3),t,.16,0,.5)
def roll(t0,t1,g=.25):
    t=t0;n=0
    while t<t1:put(clap(),t,g*(.4+.6*(t-t0)/(t1-t0)),0,.2);n+=1;t+=s16 if (t-t0)>(t1-t0)/2 else s16*2
def scratch(t,g=.35):
    u=tl(.32);f=300+1400*np.sin(np.pi*u/.32)**2*np.exp(-u*2);put((np.sin(2*np.pi*np.cumsum(f)/SR)*.4+flt(r.normal(size=len(u)),[800,3000],'band'))*np.minimum(1,u*80)*np.exp(-u*5),t,g,0,.2)
def slurp(t,d=.35,up=True):
    u=tl(d);f=np.linspace(300,2400,len(u)) if up else np.linspace(2400,300,len(u));n=r.normal(size=len(u));y=np.zeros_like(u)
    for i in range(0,len(u),480):y[i:i+480]=flt(n[i:i+480],[max(100,f[i]*.7),f[i]*1.3],'band')
    put(y*np.sin(np.pi*u/d),t,.5,0,.2)
def gulp(t):u=tl(.3);put(np.sin(2*np.pi*np.cumsum(np.linspace(220,60,len(u)))/SR)*np.exp(-u*8),t,.7,0,.2);put(boom(50,.7),t+.05,.5,0,.3)
def growl(t,d=1.3):u=tl(d);s=sum(np.sin(2*np.pi*55*k*u+k)/k for k in range(1,9));put(flt(s*(.6+.4*np.sin(2*np.pi*28*u))+.6*flt(r.normal(size=len(u)),300),400)*np.minimum(1,u*5)*np.minimum(1,(d-u)*3),t,.5,0,.3)
def crack(t):u=tl(.18);put(flt(r.normal(size=len(u)),1500,'high')*np.exp(-u*25),t,.6,0,.3);put(boom(60,.6),t,.5,0,.3);[put(np.sin(2*np.pi*(2000+1500*r.random())*tl(.04))*np.exp(-tl(.04)*90),t+.05+.08*i,.2,(r.random()-.5),.4) for i in range(7)]
def chime(t,ms):[put(bell(m,.8),t+.08*i,.18,(i-2)*.25,.6) for i,m in enumerate(ms)]
def sadtb(t):
    for i,(m,d) in enumerate([(62,.32),(61,.32),(60,.32),(59,.9)]):
        u=tl(d);f=hz(m)*(1+(.012*np.sin(2*np.pi*6*u) if i==3 else 0));ph=2*np.pi*np.cumsum(f)/SR;put(flt(sum(np.sin(k*ph)/k for k in range(1,10)),1800)*np.minimum(1,u*30)*np.minimum(1,(d-u)*12),t+.34*i,.22,0,.4)
def rain(t,d):u=tl(d);put(flt(r.normal(size=len(u)),[1500,7000],'band')*.6*np.minimum(1,u*2)*np.minimum(1,(d-u)*3),t,.12,0,.2)
B=lambda b:b*q
def v7():
    put(pad([57,60,64],B(4)+.2,.3),0,.08,0,.5);softlead(0,1,L1,.14);funk(0,1,[45],.6,'khb');roll(B(2),B(4),.12);riser(B(4),B(2.2),.14);put(pluck(hz(69),.6),0,.35)
    impact(B(4));funk(B(4),6,[45,41,43,40])
    for k in(8,12,16,20,24):whoosh(.35,.08,B(k)-.33,2,1200)
    crack(B(25));put(pad([57,60,64],B(4),.3),B(28),.07,0,.5);funk(B(28),1,[45],.8,'bhl',lg=.10)
    roll(B(32),B(34),.26);riser(B(34),B(2),.18);put(sub(33,B(2)),B(32),.18)
    impact(B(34));funk(B(34),2,[45,41,43,40],end=B(40));final(B(40),45,False)
def v8():
    u=tl(B(4));put(np.sin(2*np.pi*55*u)*.5+np.sin(2*np.pi*55.6*u)*.5,0,.18*1);[put(k808(.3),B(k)+d,.35,0,.05) for k in range(4) for d in(0,.16)];growl(B(1.6));riser(B(4),B(1.6),.14)
    impact(B(4));funk(B(4),5,[45,45,41,40],lead=L2)
    for k in(8,14,20):put(boom(46,.8),B(k),.5,0,.3);put(tomb(45),B(k),.3)
    chime(B(12.5),[81,85,88,93]);chime(B(18.5),[81,85,88,93,97])
    funk(B(24),1,[45],.9,'kcthbl',L2,end=B(24.5));scratch(B(24.5));put(pad([45,48,51],B(3.6),.2),B(24.6),.08,0,.5);growl(B(24.7),.6)
    slurp(B(26),.3,True);slurp(B(26.5),.5,False);gulp(B(27.1));[put(boom(70,.25),B(k),.25,0,.2) for k in(27.35,27.6)];put(bell(96,.3),B(28.1),.15,.4,.4)
    impact(B(28));funk(B(28),1,[45],1,lead=L2);final(B(32),45,False)
def v9():
    put(pad([57,64,69,71],B(4)+.2,.4),0,.09,0,.6);[put(bell(m,.4),B(0)+i*s16*2,.07,(-1)**i*.5,.7) for i,m in enumerate([81,84,88,91,93,91,88,84]*2)];riser(B(4),B(2),.14);funk(0,1,[45],.6,'khb')
    scratch(B(4)-.3,.25);impact(B(4));funk(B(4),6,[45,41,43,40],lead=L3,lg=.13)
    for k in(8,12,16,20,24,26):whoosh(.35,.08,B(k)-.33,2,1200)
    scratch(B(28),.45);put(pad([45,52,57,60],B(4),.3),B(28.2),.09,0,.5);rain(B(28),B(4.5));sadtb(B(28.6))
    roll(B(32),B(34),.26);riser(B(34),B(2),.18);impact(B(34));funk(B(34),2,[45,41,43,40],lead=L3,lg=.13,end=B(40));final(B(40),45,False)
D=dict(v7=40*q+.6,v8=32*q+.7,v9=40*q+.6)
for k in sys.argv[1:]:
    N=int(SR*D[k]);dry=np.zeros((N,2));wet=np.zeros((N,2));r=np.random.default_rng(7);globals()[k]()
    t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.5) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
    m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.8;m=np.tanh(m*1.2);m/=abs(m).max()/.68;f=int(.12*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
    wavfile.write(k+'.wav',SR,(m*32767).astype(np.int16))
