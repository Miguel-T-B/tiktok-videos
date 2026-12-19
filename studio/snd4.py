import numpy as np,sys
src=open('snd3.py').read();exec(src[:src.index('B=lambda')])
def pulse(t0,t1,bpm,root,g=1):
    qq=60/bpm;t=t0;i=0
    while t<t1-.01:
        put(k808(.35),t,.3*g,0,.05);put(sub(root-12,qq*.45),t,.2*g,0,0)
        if i%2:put(shk(),t+qq/2,.06*g,.3,.1)
        t+=qq;i+=1
def arp(t0,t1,notes,step=.2,g=.08,br=6):
    t=t0;i=0
    while t<t1-.01:put(pluck(hz(notes[i%len(notes)]),.5,br),t,g,(-1)**i*.4,.6);t+=step;i+=1
def clock(t0,t1,g=.2):
    t=t0;i=0
    while t<t1:tick(t,g,i%2);t+=.5;i+=1
def heartbeat(t0,t1,g=.35):
    t=t0
    while t<t1:put(k808(.25),t,g,0,.05);put(k808(.25),t+.22,g*.7,0,.05);t+=.9
def beep(t,d,f=1000,g=.18):u=tl(d);put(np.sin(2*np.pi*f*u)*np.minimum(1,u*200)*np.minimum(1,(d-u)*200),t,g,0,.2)
def rumble(t,d,g=.5):u=tl(d);put(flt(r.normal(size=len(u)),180)*np.minimum(1,u/(d*.8))*3,t,g,0,.2)
def glide(t,d,f0,f1,g=.15):u=tl(d);f=np.geomspace(f0,f1,len(u));ph=2*np.pi*np.cumsum(f)/SR;put(flt(sum(np.sin(k*ph)/k for k in range(1,7)),2500)*np.minimum(1,u*20)*np.minimum(1,(d-u)*8),t,g,0,.5)
def p1():
    put(pad([57,60,64],7.2,.6),0,.08,0,.6);arp(0,8.6,[69,72,76,72,74,77,76,72],.23,.09)
    put(pluck(hz(81),1),3.2,.25,-.3,.5);put(pluck(hz(76),1),5.2,.25,.3,.5);put(boom(50,.6),7.0,.3,0,.3)
    pulse(8.6,20.0,104,45,.9);put(pad([57,64,69],5.6,.5),8.6,.07,0,.6);arp(8.6,20,[69,76,72,76,74,77,76,79],.288,.08)
    riser(11.4,1.2,.14);impact(11.4);rumble(11.4,2.4,.55)
    for t in(16.6,17.8,18.8):put(tomb(57),t,.3)
    put(boom(44,1.2),18.8,.45,0,.3);chime(18.9,[76,75,74])
    put(pad([53,57,60,64],4.4,.4),20.0,.09,0,.6);arp(20,26.2,[65,69,72,76,72,69],.24,.08);whoosh(.4,.12,20.0-.38,2,1000)
    rumble(22.4,1.9,.45);put(boom(38,1.0),22.4,.4,0,.3);whoosh(1.6,.14,24.2,1.2,400)
    clock(26.2,31.4,.22);heartbeat(27.0,31.4,.38);put(pad([45,48,52],5.2,.8),26.2,.07,0,.5)
    riser(31.4,1.6,.16);put(boom(40,1.6),31.4,.85,0,.4);put(pluck(hz(57),2),31.4,.3);put(pluck(hz(60),2),31.45,.25);put(pluck(hz(63),2),31.5,.25)
def p2():
    clock(0,3.0,.2);heartbeat(.3,3.0,.35);put(pad([45,48,52],3,.5),0,.07,0,.5)
    beep(3.0,1.7,1000,.16);put(boom(36,1.2),3.0,.5,0,.4);put(pad([44,47,51],1.8,.2),3.0,.07,0,.5)
    put(pad([57,60,64],3,.4),4.8,.08,0,.6);arp(4.8,7.8,[69,72,76,79],.25,.08)
    glide(7.8,4.0,420,90,.16);put(pad([53,56,60],4,.4),7.8,.08,0,.5);pulse(7.8,11.8,96,41,.7)
    for i in range(6):beep(11.8+i*.55,.2,1400 if i%2 else 1100,.13)
    put(boom(42,.8),13.4,.45,0,.3);beep(13.45,.25,700,.15)
    rumble(15.0,2.6,.7);riser(17.6,2.4,.2)
    put(boom(32,2.0),17.6,1.0,0,.45);u=tl(2.2);put(flt(r.normal(size=len(u)),900)*np.exp(-u*1.8),17.6,.9,0,.4)
    for i,m in enumerate([69,67,64,62,60,57,55,57]):put(pluck(hz(m),1.6,2),19.2+i*.6,.2,(-1)**i*.3,.7)
    put(pad([45,52,57,60],4.8,.6),19.2,.08,0,.6);put(pad([41,48,53,57],2,.3),22.4,.08,0,.6)
    put(boom(46,1.0),24.0,.6,0,.4);chime(24.05,[69,72,76,81]);put(pad([45,52,57,61],3.3,.2),24.1,.09,0,.6)
D=dict(p1=33.8,p2=27.4)
for k in sys.argv[1:]:
    N=int(SR*D[k]);dry=np.zeros((N,2));wet=np.zeros((N,2));r=np.random.default_rng(11);globals()[k]()
    t=tl(1.6);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*3.8) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
    m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.85;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.15*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
    wavfile.write(k+'.wav',SR,(m*32767).astype(np.int16))
