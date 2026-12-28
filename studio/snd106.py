# Original music + sound design for the buried bell Short (v106): sneaky pizzicato waltz in E minor with anvil clanks and small bells, shovel, molten metal, burst, 1737 fire, one huge bell. Usage: python3 snd106.py -> v106.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo106.json'))];CE=[c[1] for c in json.load(open('vo106.json'))];END=56.3;E=60/176
CH={'e':(40,[64,67,71]),'a':(45,[64,69,72]),'b':(47,[63,66,69]),'C':(36,[64,67,72]),'G':(43,[62,67,71]),'D':(38,[62,66,69])}
TUNE=[[76,79,78],[76,None,71],[72,76,74],[71,None,None],[81,79,78],[79,None,76],[75,78,81],[76,None,None]]
def pizz(m,d=.32,br=9):u=tl(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*u)*np.exp(-u*(7+k*br*.5))/k**1.2 for k in range(1,7))*np.minimum(1,u*500)
def church(m,d,g,t,pan=0):  # big bell: hum, prime, minor third, fifth, octave and upper partials, each beating slightly
    u=tl(d);f=hz(m);s=sum(a*np.sin(2*np.pi*f*q*u+i)*(1+.15*np.sin(2*np.pi*(1.1+.4*i)*u))*np.exp(-u*k) for i,(q,a,k) in enumerate([(.5,.8,.7),(1,.9,1.1),(1.19,.75,1.4),(1.5,.35,1.8),(2,.9,2.0),(2.52,.35,3),(3.01,.35,3.6),(4.1,.25,5),(5.4,.18,7),(6.8,.12,9)]))
    put(s*np.minimum(1,u*900),t,g,pan,.5)
def anvil(t,g=.09,f=1850):u=tl(.35);put(sum(np.sin(2*np.pi*f*q*u)*np.exp(-u*k) for q,k in((1,14),(1.62,18),(2.71,24),(4.2,34))),t,g,.3,.35)
def dum(t,g=.25):u=tl(.25);f=70+80*np.exp(-u*45);put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*14),t,g,0,.1)
def waltz(t0,t1,prog='eaCb',g=1,mel=1,clank=1):
    t=t0;i=0
    while t<t1-.05:
        s=i%3;b=i//3;R,ch=CH[prog[b%len(prog)]]
        if s==0:put(sub(R,E*1.1),t,.19*g,0,.03);dum(t,.20*g)
        else:[put(pizz(n,.2),t+j*.006,.05*g,.3,.25) for j,n in enumerate(ch)];put(shk(),t,.035*g,-.3,.1)
        if clank and s==2 and b%2:anvil(t,.05*g)
        m=TUNE[b%8][s]
        if mel and m:put(pizz(m,.45,6),t,.13*g,-.2,.35)
        t+=E;i+=1
def noise(t0,d,lo,hi,g,at_=.03,rel=.1):u=tl(d);put(flt(r.normal(size=len(u)),[lo,hi],'band')*np.minimum(1,u/at_)*np.minimum(1,(d-u)/rel),t0,g,0,.12)
def dig(t0,t1,per=.70,g=.12):
    t=t0
    while t<t1-.2:noise(t,.16,900,5200,g,.01,.1);[noise(t+.26+.04*k,.05,300,1600,g*.8,.005,.03) for k in range(4)];t+=per
def fire(t0,t1,g=.09):
    noise(t0,t1-t0,150,900,g,.3,.3);t=t0
    while t<t1-.1:click(t,.10+.12*r.random());t+=.05+.16*r.random()
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.35),t0,g,0,.6)
def bubble(t0,t1,g=.07):
    t=t0
    while t<t1-.1:u=tl(.09);f=np.geomspace(180,420+200*r.random(),len(u));put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/.09),t,g,(r.random()-.5),.2);t+=.10+.08*r.random()
def main():
    chime(.02,[76,83]);waltz(.05,C[2],'eG',.9);dig(0,C[4],.72,.07);glide(C[2]+.1,.55,700,170,.12);put(boom(44,.6),C[3],.5,0,.3);scratch(C[4]-.12,.1)
    low(C[4],C[5],[40,47,52,55],.09);noise(C[4]+.1,1.0,2500,8000,.05,.3,.3);waltz(C[5],C[7],'e',.55,0,0);[church(m,.7,.13,C[6]+i*.25,.3-i*.6) for i,m in enumerate((84,79))]
    waltz(C[7],C[9],'eb',.95);dig(C[7],C[9],.62,.13)
    waltz(C[9],C[13],'aeCb',.9);[anvil(C[9]+i*.14,.035,1200) for i in range(9)];put(boom(46,.5),C[10]+.45,.4);dig(C[11],C[13],.40,.11);[dum(C[11]+.1+i*.314,.4) for i in range(5)]
    chime(C[13],[79,83,86]);waltz(C[13],C[17],'GDGD',1.0,1,0);[put(clap(),C[i],.10,0,.3) for i in(14,15,16)]
    riser(C[17],.55,.10);noise(C[17],C[18]-C[17],400,3000,.09,.1,.2);bubble(C[17],C[18],.09);low(C[17],C[18],[43,50,55,59],.08)
    glide(C[18],.55,300,150,.12);low(C[18],C[19],[45,52,57,60],.08);[put(pizz(60+[0,2,4,5,7,9,11,12][i],.4),C[19]-.08+i*.11,.20,-.2,.3) for i in range(8)];waltz(C[19]+.9,C[21],'aD',.7,0);clink(C[20],.2,1400)
    bubble(C[21],C[24],.08);low(C[21],C[24],[40,47,52,54],.10);pulse(C[21],C[24],126,40,.6);heartbeat(C[22],C[24],.3);put(boom(40,.5),C[23],.5)
    low(C[24],C[26],[40,46,51,54],.12);glide(C[24],1.7,120,300,.10);rumble(C[24],1.9,.4);[click(C[25]-.05+i*.05,.35) for i in range(8)];put(boom(50,.4),C[25],.4);riser(C[25],.68,.14)
    impact(C[26]-.04);put(boom(34,1.2),C[26]-.04,.9,0,.4);noise(C[26]-.04,.9,200,5000,.30,.01,.6);bubble(C[26]+.2,C[27],.1);[clink(C[26]+.3+i*.09,.14,1500+300*i) for i in range(5)]
    low(C[27],C[28]+.2,[45,48,52,57],.08);noise(C[27],1.5,3000,9000,.035,.1,.6);put(pizz(64,.8),C[28],.22,0,.4);put(pizz(63,.8),C[28]+.24,.22,0,.4);put(pizz(57,1),C[28]+.48,.26,0,.4)
    waltz(C[29],C[31],'eb',.75,0);bubble(C[29],C[31],.05);heartbeat(C[30],C[31],.25);waltz(C[31],C[33],'GD',.95,1,0);put(boom(48,.5),C[32],.45);chime(C[32]+.05,[79,83,86])
    waltz(C[33],C[35],'GD',1.1);put(clap(),C[34],.1,0,.3);scratch(C[35]-.10,.14);put(boom(42,.5),C[35],.4,0,.3);clock(C[36],C[37],.22);low(C[35],C[37],[40,47,52],.07)
    low(C[37],C[39],[48,55,60,64,67],.12);arp(C[37],C[39],[72,76,79,76],.24,.05)
    low(C[39],C[42],[40,47,53,56],.10);noise(C[40]-.05,1.3,2500,9000,.13,.03,.9);whoosh(.4,.12,C[40]-.2,1.6,900);click(C[41]-.02,.6);put(boom(50,.4),C[41],.45);clink(C[41],.3,3100)
    fire(C[42],C[50]-.05,.085);low(C[42],C[46],[40,43,47,52],.12);pulse(C[42],C[48],108,40,.6);church(52,2.2,.10,C[42]+.6);riser(C[46],1.2,.10);[noise(C[46]+i*.38,.35,700,6000,.10,.05,.2) for i in range(4)];noise(C[47],1.2,3500,9500,.12,.05,.8)
    low(C[46],C[50],[40,46,52,55],.10);glide(C[48],.9,90,60,.2);impact(C[49]-.28);put(boom(32,1.4),C[49]-.28,1.0,0,.4);u=tl(1.2);put(sum(np.sin(2*np.pi*f*u)*np.exp(-u*k) for f,k in((210,5),(333,7),(517,9),(905,14))),C[49]-.28,.16,.2,.4)
    low(C[50],C[51],[45,52,57,60],.10);put(pizz(69,.9),C[50],.2,0,.5);put(pizz(64,.9),C[50]+.5,.2,0,.5)
    clock(C[51],C[53],.22);[put(pizz(64+[0,3,7,10,12,15][i],.3),C[51]+i*(C[53]-C[51])/6,.16,.2,.3) for i in range(6)];low(C[51],C[53],[40,47,52,55],.07)
    riser(CE[53]+.08,.62,.16);[anvil(C[53]+i*.11,.05,1200) for i in range(5)];tb=CE[53]+.14
    church(50,4.5,.34,tb);church(62,3,.10,tb+.01,.2);put(boom(37,1.2),tb,.5,0,.4)
    waltz(C[54],C[56],'GD',.85,1,1);[clink(C[55]+i*.12,.1,2000+i*300) for i in range(4)];waltz(C[56],C[59],'eaC',.95);dig(C[56],C[59],.5,.10)
    riser(C[59]+.2,.85,.10);put(boom(46,.4),C[59],.3);anvil(C[60],.22,900);put(boom(44,.5),C[61]+.12,.55,0,.3);noise(C[61]+.12,.2,300,2500,.2,.01,.15);church(64,1.3,.16,C[61]+.62)
N=int(SR*END);dry=np.zeros((N+SR*5,2));wet=np.zeros((N+SR*5,2));r=np.random.default_rng(106);main();dry=dry[:N];wet=wet[:N]
t=tl(1.3);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v106.wav',SR,(m*32767).astype(np.int16));print('ok')
