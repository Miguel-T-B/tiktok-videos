# Original music + sound design for the soft tires Short (v105): bouncy desert surf in D phrygian dominant, twangy plucked lead, hand drums, engine, sand, air hiss, squeaky pump. Usage: python3 snd105.py -> v105.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo105.json'))];END=54.7;E=60/132/2
CH={'D':(38,[62,66,69]),'e':(39,[63,67,70]),'g':(43,[62,67,70]),'c':(36,[60,63,67])}
TUNE=[[74,None,75,78,None,79,78,75],[74,None,72,None,70,72,74,None],[79,None,78,75,None,74,75,78],[74,None,None,81,None,79,78,None]]
def twang(m,d=.45):u=tl(d);f=hz(m)*(1+.004*np.sin(2*np.pi*6.5*u));p=2*np.pi*np.cumsum(f)/SR;return flt(sum(np.sin(k*p)/k**1.1*np.exp(-u*(4+k*1.6)) for k in range(1,9)),4200)*np.minimum(1,u*300)
def dum(t,g=.3):u=tl(.3);f=72+90*np.exp(-u*40);put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*12),t,g,0,.12)
def tek(t,g=.1):u=tl(.07);put(flt(r.normal(size=len(u)),[1800,7000],'band')*np.exp(-u*60),t,g,.25,.2)
def surf(t0,t1,prog='DDeD',g=1,mel=1,drum=1):
    t=t0;i=0
    while t<t1-.05:
        s=i%8;b=i//8;R,ch=CH[prog[b%len(prog)]]
        if s in(0,3,6):put(sub(R,E*1.3),t,.20*g,0,.03)
        if s in(2,4,7):[put(twang(n,.2),t+j*.008,.035*g,.35,.3) for j,n in enumerate(ch)]
        if drum:
            if s in(0,3,4):dum(t,.26*g)
            if s in(1,2,5,6,7):tek(t,(.10 if s in(2,6) else .055)*g)
            if s==4:put(clap(),t,.05*g,-.1,.2)
        m=TUNE[b%4][s]
        if mel and m:put(twang(m),t,.10*g,-.25,.4)
        t+=E;i+=1
def noise(t0,d,lo,hi,g,at_=.03,rel=.1):u=tl(d);put(flt(r.normal(size=len(u)),[lo,hi],'band')*np.minimum(1,u/at_)*np.minimum(1,(d-u)/rel),t0,g,0,.12)
def air(t0,t1,g=.05):noise(t0,t1-t0,3500,9500,g,.04,.15)
def engine(t0,t1,f0,f1,g=.10):d=t1-t0;u=tl(d);f=np.linspace(f0,f1,len(u))*(1+.03*np.sin(2*np.pi*11*u));p=2*np.pi*np.cumsum(f)/SR;put(flt(sum(np.sin(k*p)/k for k in range(1,9)),900)*np.minimum(1,u*12)*np.minimum(1,(d-u)*10),t0,g,0,.05)
def squeak(t,up=1,g=.06):u=tl(.13);f=np.geomspace(700,1150,len(u)) if up else np.geomspace(1000,620,len(u));put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/.13),t,g,.1,.15)
def honk(t,g=.10):
    for q,m in((0,67),(.16,67)):u=tl(.12);put(flt(sum(np.sin(2*np.pi*hz(n)*u*k)/k for n in(m,m+4) for k in range(1,6)),2600)*np.minimum(1,u*80)*np.minimum(1,(.12-u)*60),t+q,g,0,.2)
def drip(t,g=.12):u=tl(.09);f=np.geomspace(500,1300,len(u));put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*30),t,g,.2,.4)
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.35),t0,g,0,.6)
def pump(t0,t1,per=.35,g=.06):
    t=t0;i=0
    while t<t1-.15:squeak(t,i%2==0,g);(noise(t,.12,1200,5000,g*.8) if i%2 else None);t+=per/2;i+=1
def main():
    impact(0);put(boom(44,.5),0,.4,0,.3);scratch(.02,.12);air(.05,C[4]-.05,.045);surf(.1,C[4],'De',.95)
    surf(C[4],C[6],'c',.8);whoosh(.4,.10,C[4]-.2,1.4,700)
    engine(C[6],C[8]-.1,60,82,.12);honk(C[6]+.1);surf(C[6],C[8]-.1,'D',.8);knockt=C[8]-.1;impact(knockt);noise(knockt,.5,300,3500,.3,.01,.4);glide(knockt,.6,500,140,.12)
    surf(C[9],C[11]-.1,'gD',.8,1);riser(C[10],.7,.08);put(boom(46,.4),C[11],.4,0,.2);honk(C[11]+.1,.07)
    engine(C[12]-.1,C[15]-.1,90,210,.15);noise(C[12],C[15]-C[12]-.1,500,5000,.13,.1,.2);pulse(C[12],C[15],132,38,.6);glide(C[13],1.3,420,110,.10)
    low(C[15],C[17],[51,55,58,63],.10);[drip(C[15]+.2+i*.23) for i in range(7)];put(twang(67,.8),C[16],.12,0,.5);put(twang(63,1),C[16]+.3,.12,0,.5)
    surf(C[17],C[21],'DDgD',.85);pump(C[17]+.2,C[21]-.1);chime(C[20],[78,81])
    surf(C[21],C[23],'g',1.0);chime(C[22],[79,83,86]);noise(C[21],C[23]-C[21]-.1,200,1100,.07)
    low(C[23],C[27],[38,45,50,51],.11);heartbeat(C[23],C[25],.3);noise(C[24]-.1,1.5,250,1800,.16,.2,.4);glide(C[24],1.5,260,90,.10);clink(C[25],.2,3100);u=tl(.5);put(flt(r.normal(size=len(u)),[4000,9000],'band')*np.exp(-u*9),C[25]-.05,.12,.2,.4);put(boom(40,.6),C[26],.5,0,.3)
    low(C[27],C[30],[50,57,62,63],.09);clock(C[27],C[29],.2);[clink(C[28]+.1+i*.16,.12,1500+i*250) for i in range(4)];put(pluck(hz(86),.7),C[29],.2,0,.5)
    surf(C[30],C[32],'D',.75,1,0);air(C[30]+.35,C[32],.075);glide(C[31],1.1,620,260,.07)
    low(C[32],C[36],[50,54,57,62],.10);arp(C[32],C[35],[74,78,81,78,75,78],E,.06);clock(C[33],C[34],.12);riser(C[34],1.35,.10);glide(C[35]-.1,.7,240,720,.13);chime(C[35]+.25,[78,81,86,90])
    surf(C[36],C[39],'gD',.9);engine(C[36],C[37],45,50,.12);[click(C[36]+i*.09,.18) for i in range(11)];put(boom(50,.5),C[38],.35,0,.2)
    pulse(C[39],C[43],132,38,.65);low(C[39],C[43],[50,57,62,66],.08);put(boom(48,.4),C[41],.4);clink(C[41],.2,1200);riser(C[41]+.1,.85,.08);put(boom(42,.6),C[42],.5,0,.3);chime(C[42]+.05,[78,81,86])
    low(C[43],C[45],[50,57,63],.09);engine(C[43],C[45],42,55,.13);heartbeat(C[43],C[45],.28);noise(C[44],.75,300,2200,.06,.2,.2);riser(C[44],.8,.10)
    surf(C[45],C[46],'D',1.15);impact(C[45],);honk(C[45]+.25);chime(C[45]+.05,[78,81,86,90]);engine(C[45],C[46],58,85,.10)
    surf(C[46],C[50],'gcgD',.85);noise(C[46],C[48]-C[46],350,2600,.08,.4,.6);[click(C[48]+.25+i*.09,.3) for i in range(9)];air(C[48]+.6,C[49]+.7,.05);chime(C[49]+.1,[79,83])
    put(boom(38,.8),C[50],.5,0,.35);scratch(C[50]-.08,.10);low(C[50],C[51],[50,51,57],.10)
    engine(C[51],C[54]-.15,110,175,.13);pulse(C[51],C[54],132,38,.75);heartbeat(C[52],C[54],.25);noise(C[52],C[54]-C[52]-.1,2500,8000,.055,1.2,.2);riser(C[52]+.1,1.7,.11);put(boom(36,.8),C[53]+.3,.6,0,.3)
    surf(C[54],C[57],'Dg',.85);pump(C[54]+.1,C[56]);chime(C[56],[78,81,86])
    surf(C[57],C[60],'eD',.95);put(clap(),C[59],.12,0,.3);clink(C[59],.25,900);air(C[60],C[60]+.5,.06)
    for j,m in enumerate((62,69,74,78)):put(twang(m,1.3),C[60]+.72+j*.05,.15,(-1)**j*.2,.5)
    put(sub(38,.6),C[60]+.72,.24);dum(C[60]+.72,.35);honk(C[60]+1.0,.06)
N=int(SR*END);dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2));r=np.random.default_rng(105);main();dry=dry[:N];wet=wet[:N]
t=tl(1.3);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v105.wav',SR,(m*32767).astype(np.int16));print('ok')
