# Original music + sound design for the storm crane Short (v103): sneaky pizzicato in D minor at 112 bpm, wind bed, metal groans, a lift to D major for the weathervane. Usage: python3 snd103.py -> v103.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo103.json'))];S8=60/112/2;END=56
RIFF=[0,None,7,None,3,7,None,12,0,None,7,8,7,None,3,None]
RIFM=[0,None,7,None,4,7,None,12,0,None,9,7,4,None,7,None]
TOP=[[None,None,74,None,77,None,None,76,None,74,None,None,69,None,None,None],[None,None,74,None,77,None,81,None,79,None,77,None,76,None,None,None]]
TOPM=[[None,None,78,None,81,None,None,79,78,None,None,74,None,None,76,None],[None,None,78,None,81,None,86,None,83,None,81,None,78,None,None,None]]
def sneak(t0,t1,roots=(38,38,34,33),g=1,maj=0,mel=1):
    t=t0;i=0
    while t<t1-.05:
        s=i%16;b=i//16;R=roots[(i//8)%len(roots)];n=(RIFM if maj else RIFF)[s]
        if n is not None:put(pluck(hz(R+12+n),.35,7),t,.15*g,(-1)**i*.25,.2)
        if s%4==0:put(sub(R,.28),t,.17*g,0,.03);put(k808(.18),t,.15*g,0,.03)
        if s%4==2:put(clap(),t,.05*g,.1,.2)
        put(shk(),t,.035*g*(1.5 if i%2 else 1),.3,.1)
        m=(TOPM if maj else TOP)[b%2][s]
        if m and mel:put(bell(m,.4),t,.055*g,-.25,.5)
        t+=S8;i+=1
def gale(t0,t1,g=.1): # howling wind: band noise with a wandering whistle
    d=t1-t0;u=tl(d);e=np.minimum(1,u*3)*np.minimum(1,(d-u)*4);put(flt(r.normal(size=len(u)),[250,1400],'band')*(.7+.3*np.sin(2*np.pi*.45*u))*e,t0,g,0,.2)
    f=520+130*np.sin(2*np.pi*.31*u)+60*np.sin(2*np.pi*.83*u);put(np.sin(2*np.pi*np.cumsum(f)/SR)*e*(.5+.5*np.sin(2*np.pi*.45*u)),t0,g*.09,.3,.5)
def groan(t,d,f0=130,f1=70,g=.12):u=tl(d);f=np.geomspace(f0,f1,len(u))*(1+.03*np.sin(2*np.pi*9*u));p=2*np.pi*np.cumsum(f)/SR;put(flt(sum(np.sin(k*1.37*p)/k for k in range(1,8)),1600)*np.minimum(1,u*8)*np.minimum(1,(d-u)*6),t,g,-.1,.5)
def thunder(t,g=.5):crack_(t,g);rumble(t+.05,1.5,g)
def crack_(t,g):u=tl(.5);put(flt(r.normal(size=len(u)),900,'high')*np.exp(-u*11),t,g*.35,.2,.4)
def creak(t,g=.12):glide(t,.35,300,520,g)
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.4),t0,g,0,.6)
def main():
    thunder(0,.35);sneak(0,C[9],g=.95);gale(0,C[9],.035);clink(C[1]+.3,.2,900);click(C[1]+.3,.3);clink(C[2]+.3,.2,1300);whoosh(.7,.12,C[2]+.35,1.2,700)
    clink(C[4],.25,1200);[whoosh(.45,.06,C[4]+.2+i*.4,1.2,600) for i in range(2)];impact(C[6]);scratch(C[6]-.12,.12)
    sneak(C[9],C[12],roots=(34,33),g=.8,mel=0);clink(C[10]+.2,.28,800);put(boom(46,.4),C[11]+.05,.5,0,.2);click(C[11]+.08,.5);clink(C[11]+.1,.3,1900)
    gale(C[12]-.1,C[18],.13);thunder(C[12]+.25,.8);low(C[12],C[13],[38,45,50,53],.11);[tick(C[12]+i*.12,.06,i%2) for i in range(8)]
    sneak(C[13],C[16],roots=(38,41),g=1.05);[whoosh(.5,.13,C[13]+.1+i*.6,(-1)**i*1.0+1.3,650) for i in range(4)];[put(tomb(74+(i*5)%12),C[14]+i*.13,.08,(-1)**i*.5,.4) for i in range(9)]
    low(C[16],C[18],[38,45,50],.10);groan(C[16]+.1,.9,110,100,.07);creak(C[17]+.2)
    gale(C[18],C[19],.03);clock(C[18],C[19],.16);put(pluck(hz(57),.8),C[18],.16,0,.4);put(pluck(hz(62),.8),C[18]+.35,.14,0,.4)
    gale(C[19],C[31],.12);pulse(C[19],C[28],112,38,.75);low(C[19],C[25],[38,45,50,53],.08);whoosh(.4,.2,C[21]-.2,1,500);put(boom(44,.5),C[21]-.05,.45,0,.3)
    [put(tomb(60+i*2),C[22]+.08+i*.07,.13,-.4+i*.15,.2) for i in range(6)];beep(C[25]+.05,.12,700,.07);put(boom(50,.4),C[25]+.05,.3);[put(boom(48-i*2,.4),C[27]+i*.07,.38,0,.2) for i in range(4)]
    groan(C[28],.8,140,95,.18);groan(C[29],.7,115,75,.21);heartbeat(C[28],C[30],.3);thunder(C[30],.5);glide(C[30]-.1,.8,620,90,.15);impact(C[30]+.62);rumble(C[30]+.62,1.1,1.0);[clink(C[30]+.7+i*.09,.13,900+r.random()*2200) for i in range(9)]
    gale(C[31],C[33],.03);low(C[31],C[33],[34,41,46,50],.08);[put(pluck(hz(m),1),C[31]+.1+i*.18,.13,0,.5) for i,m in enumerate([65,62,58])];chime(C[32],[74,79])
    gale(C[33],C[45],.07);thunder(C[34],.35);sneak(C[33],C[37],roots=(38,43),g=.95,maj=1);creak(C[36],.05);chime(C[37],[74,78,81,86])
    sneak(C[37],C[42],roots=(43,38,40,45),g=.9,maj=1);[put(tomb(64+i*2),C[38]+.15+i*.07,.12,-.4+i*.15,.2) for i in range(5)];whoosh(1.2,.16,C[40]-.1,1.4,500);chime(C[41]+.1,[81,86,90])
    sneak(C[42],C[45],roots=(43,45),g=.95,maj=1);chime(C[44],[78,81,86])
    low(C[45],C[47],[35,42,47,50],.09);arp(C[45],C[47],[59,62,66,71,66,62],S8/1,.07);[click(C[45]+i*.27,.12) for i in range(8)]
    pulse(C[47],C[51],112,35,.7);riser(C[47],1.9,.13);[tick(C[47]+.3+i*.07,.05,i%2) for i in range(22)];put(boom(50,.6),C[48]+.55,.4,0,.3);glide(C[50],.8,520,90,.12);impact(C[50]+.75)
    low(C[51],C[53],[38,44,50,53],.11);groan(C[51]+.1,.7,130,80,.16);glide(C[51]+.6,.7,560,90,.12);put(boom(34,1.3),C[52]+.15,.8,0,.4);[clink(C[52]+.25+i*.09,.10,900+300*i) for i in range(5)]
    gale(C[53],C[57],.11);low(C[53],C[57],[38,44,47,53],.10);[whoosh(.7,.10,C[53]+.3+i*.9,1.3,450) for i in range(4)];[put(tomb(66-(i*4)%11),C[55]+i*.16,.09,(-1)**i*.5,.5) for i in range(7)]
    sneak(C[57],C[59],roots=(38,34),g=.85);gale(C[57],END,.035);riser(C[59],.35,.1);clink(C[60]+.05,.3,900);put(boom(46,.4),C[60]+.05,.4,0,.2);clink(C[61]+.2,.3,1400);put(boom(52,.4),C[61]+.2,.4,0,.2);put(pluck(hz(62),1.2),C[61]+.45,.2,0,.5);put(pluck(hz(69),1),C[61]+.6,.18,.2,.5)
N=int(SR*END);dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2));r=np.random.default_rng(103);main();dry=dry[:N];wet=wet[:N]
t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v103.wav',SR,(m*32767).astype(np.int16));print('ok')
