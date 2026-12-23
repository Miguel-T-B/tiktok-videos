# Original music + sound design for the Pisa Short (v101): plucked 6/8 tarantella. Usage: python3 snd101.py -> v101.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo101.json'))];E8=60/138/1.0*.5 # eighth note
def mand(m,t,g=.12,pan=0):put(pluck(hz(m),.5,2),t,g,pan,.35);put(pluck(hz(m)*1.004,.35,2),t+.05,g*.5,-pan,.35)
A=[76,None,77,76,None,74,72,None,74,76,None,None];B=[74,None,76,74,None,72,71,None,72,74,None,None]
X=[72,None,71,72,None,76,81,None,79,77,None,76];Y=[74,76,74,71,None,68,69,None,None,69,None,None]
def tar(t0,t1,bars=((45,A),(40,B),(41,X),(45,Y)),g=1,lead=1,tr=0):
    t=t0;i=0
    while t<t1-.05:
        root,mel=bars[(i//12)%len(bars)];s=i%12;m=mel[s]
        if s%3==0:put(sub(root-12+(7 if s%6==3 else 0)+tr+12,.2),t,.16*g,0,.05);put(k808(.2),t,.16*g*(s%6==0),0,.05)
        if s%3:put(pluck(hz(root+12+(3 if s%2 else 7)+tr),.25,6),t,.05*g,.35,.2)
        if s%3==0:put(shk(),t,.05*g,-.3,.1)
        if m and lead:mand(m+tr,t,.10*g*lead,(-1)**i*.25)
        t+=E8;i+=1
def dig(t):put(flt(r.normal(size=int(.16*SR)),[600,3500],'band')*np.exp(-tl(.16)*18),t,.35,-.2,.1)
def thud(t,g=.35):put(boom(48+8*r.random(),.35),t,g,(r.random()-.5)*.5,.15);clink(t,.07*g/.35,900+300*r.random())
def main():
    tar(0,C[9]);[dig(.35+i*.52) for i in range(8)];put(boom(44,.7),C[2],.35,0,.3)
    glide(C[3],.9,500,240,.08);whoosh(.5,.1,C[7],.8,700);put(pluck(hz(84),.8),C[7]+.3,.14)
    tar(C[9],C[13],g=1.05,tr=2);[thud(C[10]+.2+.55+i*.12,.16+.008*i) for i in range(20)]
    chime(C[13],[76,81,85]);u=tl(.6);put(np.sign(np.sin(2*np.pi*104*u))*np.exp(-u*5)*.35,C[14]+.5,.16,0,.2)
    put(pad([53,57,60,64],C[18]-C[15],.6),C[15],.09,0,.7);shimmer(C[15],C[18]-C[15]-.3,[76,79,83,88],.05);wind(C[15],2.6,.10);[clink(C[16]+i*.14,.14,1800+i*200) for i in range(4)]
    heartbeat(C[18],C[19],.4);put(pad([45,48,52],C[22]-C[18],.4),C[18],.09,0,.6);rumble(C[19]-.1,1.6,.8);glide(C[19],1.4,170,70,.16);put(boom(34,1.6),C[21],.7,0,.4)
    pulse(C[22],C[24],150,45,.9);[thud(C[22]+.55+i*.06,.2) for i in range(16)]
    put(boom(46,.5),C[24],.35,0,.3);put(pad([50,53,56],C[27]-C[24],.3),C[24],.08,0,.5);[mand(m,C[24]+.2+i*.3,.12) for i,m in enumerate([69,68,69,68,65,62])];put(boom(38,.8),C[26],.45,0,.3)
    chime(C[27]+.1,[72,76,79,84]);put(pad([57,61,64,69],C[29]-C[27],.3),C[27],.08,0,.6)
    tar(C[29],C[33],g=.75,lead=.7);glide(C[30],.8,420,190,.09);u=tl(.35);put(np.sign(np.sin(2*np.pi*110*u))*np.exp(-u*6)*.35,C[31]+1.0,.16,0,.2);chime(C[32],[76,81,85])
    tar(C[33],C[37],tr=2);u=tl(C[37]-C[33]-.1);put(flt(np.sign(np.sin(2*np.pi*(58+4*np.sin(u*9))*u)),700)*np.minimum(1,u*4)*np.minimum(1,(u[-1]-u)*5),C[33],.07,0,.1);[dig(C[35]+.7+i*1.6) for i in range(2)]
    rumble(C[37]+.4,1.6,.35);put(pad([57,61,64,69],C[40]-C[37],.5),C[37],.09,0,.6);arp(C[37],C[40],[69,73,76,81],.17,.07)
    tar(C[40],C[42],tr=2,g=.9);[tick(C[40]+.35+i*.07,.14) for i in range(17)];chime(C[41]+.3,[81,85])
    for i,m in enumerate([76,74,72,71,72,76,74,72,69]):mand(m,C[42]+i*E8*1.5,.11,(-1)**i*.3)
    put(pad([57,60,64],C[44]-C[42],.6),C[42],.08,0,.7)
    put(boom(50,.5),C[45],.5,0,.3);chime(C[46],[76,81])
    wind(C[47],2.2,.13);[tick(C[47]+.2+i*.5,.12,i%2) for i in range(5)];put(pluck(hz(69),1.2),C[47]+.3,.1)
    put(boom(40,1.0),C[49]+.15,.7,0,.35);boing(C[49]+.1,.25);tar(C[49]+.15,55.1,tr=0,g=1.1);chime(C[49]+.2,[76,81,85,88])
    u=tl(1.3);put(flt(r.normal(size=len(u)),[700,3000],'band')*np.minimum(1,u*8)*np.exp(-u*1.6),C[49]+.2,.10,0,.4)
N=int(SR*55.1);dry=np.zeros((N,2));wet=np.zeros((N,2));r=np.random.default_rng(101);main()
t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v101.wav',SR,(m*32767).astype(np.int16));print('ok')
