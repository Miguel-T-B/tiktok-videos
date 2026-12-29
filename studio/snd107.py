# Original music + sound design for the weep holes Short (v107): sunny marimba shuffle in D that turns into a minor clock-and-rain build, wall collapse, then back to the sun. Usage: python3 snd107.py -> v107.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
J=json.load(open('vo107.json'));C=[c[0] for c in J];CE=[c[1] for c in J];END=54.3;Q8=60/116/2
CH={'D':(38,[66,69,74]),'G':(43,[67,71,74]),'A':(45,[64,69,73]),'b':(47,[66,71,74]),'d':(38,[65,69,74]),'g':(43,[67,70,74]),'B':(46,[65,70,74]),'a':(45,[64,69,73])}
TUNE=[[78,None,81,83,None,81,78,None],[76,None,74,76,None,78,None,None],[79,None,83,86,None,83,79,None],[81,None,78,76,None,73,None,None]]
def mar(m,d=.5):u=tl(d);f=hz(m);return(np.sin(2*np.pi*f*u)*np.exp(-u*9)+.35*np.sin(2*np.pi*f*3.93*u)*np.exp(-u*26)+.12*np.sin(2*np.pi*f*9.2*u)*np.exp(-u*60))*np.minimum(1,u*700)
def groove(t0,t1,prog,g=1,mel=1,dr=1):
    t=t0;i=0
    while t<t1-.04:
        s=i%8;R,ch=CH[prog[i//8%len(prog)]];sw=.035 if i%2 else 0
        if s in(0,3,6):put(sub(R+(7 if s==6 else 0),Q8*1.5),t+sw,.17*g,0,.03)
        if s in(2,5,7):[put(mar(n),t+sw+j*.004,.055*g,.3,.25) for j,n in enumerate(ch)]
        if dr:
            if s in(0,4):put(k808(.22),t,.22*g,0,.04)
            put(shk(),t+sw,(.05 if s%2 else .028)*g,-.3,.1)
            if s==4:put(clap(),t,.07*g,.1,.2)
        m=TUNE[i//8%4][s]
        if mel and m:put(mar(m-(1 if prog.islower() and m in(78,73) else 0),.6),t+sw,.12*g,-.2,.3)
        t+=Q8;i+=1
def noise(t0,d,lo,hi,g,a=.03,rel=.1):u=tl(d);put(flt(r.normal(size=len(u)),[lo,hi],'band')*np.minimum(1,u/a)*np.minimum(1,(d-u)/rel),t0,g,(r.random()-.5)*.3,.12)
def rain(t0,t1,g=.035):
    noise(t0,t1-t0,1800,9000,g,.25,.25);t=t0
    while t<t1-.1:u=tl(.05);f=900+1800*r.random();put(np.sin(2*np.pi*f*u*(1+u*6))*np.exp(-u*90),t,.05*r.random(),r.random()*1.6-.8,.2);t+=.03+.07*r.random()
def drill(t0,d,g=.06):u=tl(d);f=150*(1+.06*np.sin(2*np.pi*3*u));put(flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+.6*r.normal(size=len(u)),[250,3200],'band')*np.minimum(1,u*25)*np.minimum(1,(d-u)*20),t0,g,.2,.1)
def plip(t,g=.12,lo=420,hi=980):u=tl(.10);f=np.geomspace(lo,hi,len(u));put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/.10),t,g,r.random()-.5,.25)
def trickle(t0,t1,g=.06):
    noise(t0,t1-t0,700,3800,g*.5,.15,.2);t=t0
    while t<t1-.12:plip(t,g*(.5+r.random()),350+500*r.random(),700+900*r.random());t+=.05+.06*r.random()
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.3),t0,g,0,.6)
def ding(t,notes=(86,90,93)):[put(mar(n,.8),t+i*.06,.15,.2,.5) for i,n in enumerate(notes)]
def main():
    clock(0,C[3],.30);low(0,C[3],[50,57,60,65],.09);put(boom(42,.6),C[1],.45,0,.3);scratch(C[3],.16);whoosh(.35,.12,C[3]+.05,1.4,900);ding(C[4]+.1);groove(C[4]+.12,C[5],'D',.8,0)
    groove(C[5],C[10],'DG',.95);drill(C[5],.75);drill(C[6]+.1,1.3);put(boom(48,.4),C[6],.35)
    scratch(C[8]-.08,.10);glide(C[10],.45,260,520,.10);groove(C[10],C[12],'bA',.7,0);groove(C[12],C[15]-.05,'GD',1);ding(C[14]);[clink(C[13]+i*.17,.08,2600+i*350) for i in range(4)]
    put(boom(34,1.4),C[15]-.04,.85,0,.45);noise(C[15]-.04,1.1,80,700,.22,.01,.9);rain(C[15],C[20],.045);low(C[15],C[20],[38,45,50,53],.11);clock(C[17],C[20],.16);pulse(C[17],C[20],96,38,.6)
    groove(C[20],C[22],'GD',.6,0,0);[put(mar(74-i*2,.7),C[21]+.2+i*.3,.10,0,.4) for i in range(4)]
    trickle(C[22],C[24],.09);low(C[22],C[24],[43,50,55,58],.09);put(boom(40,.8),C[23],.8,0,.3);noise(C[23],.5,200,2500,.18,.01,.4)
    rain(C[24],C[33],.030);pulse(C[24],C[33]-.1,116,38,.8);low(C[24],C[27],[38,46,50,53],.11);low(C[27],C[31],[43,46,50,55],.11);low(C[31],C[33]-.05,[45,49,52,58],.13)
    impact(C[26]-.05);glide(C[25],.6,110,200,.10);[put(boom(50,.25),C[27]+.25+i*.45,.35) for i in range(4)];[plip(C[29]+i*.10,.10,250+i*45,420+i*75) for i in range(14)]
    clock(C[29],C[33]-.1,.30);riser(C[31],1.62,.18);rumble(C[31],1.7,.45);[click(C[31]+.05+i*.11+.03*r.random(),.45) for i in range(13)];glide(C[32],.6,95,55,.18)
    t=C[33]-.04;impact(t);put(boom(30,1.6),t,1.0,0,.45);noise(t,1.3,60,1800,.40,.01,1.1);[put(boom(48-i%5*3,.3),t+.18+i*.09+.05*r.random(),.35,r.random()-.5,.2) for i in range(9)];glide(t+.25,.75,900,240,.10)
    rain(C[34],C[44],.022);low(C[34],C[35],[50,53,57],.07);trickle(C[35],C[40],.075);ding(C[37]);groove(C[35],C[40],'DG',.75)
    groove(C[40],C[44],'bGA',.85);trickle(C[40],C[44],.06);noise(C[41],.5,1500,6000,.10,.02,.3);ding(C[42],(83,88))
    glide(C[44],.8,420,170,.09);groove(C[44],C[46],'GA',.8,0);chime(C[45]+.1,[78,81,86]);trickle(C[44],C[46],.05)
    groove(C[46],C[49],'DGD',.95);trickle(C[46],C[49],.045);ding(C[48])
    scratch(C[49]-.06,.12);low(C[49],C[52],[38,45,50,53],.10);clock(C[49],C[52],.22);put(boom(44,.5),C[50],.4);put(boom(40,.6),C[51]+.1,.45,0,.3)
    groove(C[52],C[55]-.02,'GA',1);drill(C[52],1.7,.05);ding(C[54]);scratch(C[55]-.06,.15)
    put(boom(38,.8),C[55]+.02,.5,0,.4);rain(C[55],C[59],.032);trickle(C[55],C[59],.07);groove(C[56],C[59],'gB',.75,0);glide(C[58],.5,300,620,.09)
    groove(C[59],C[60]+.3,'A',.95);put(boom(43,.5),C[60],.4);[put(mar(n,1),C[60]+.62+i*.05,.16,0,.5) for i,n in enumerate((69,73,79))]
N=int(SR*END);dry=np.zeros((N+SR*5,2));wet=np.zeros((N+SR*5,2));r=np.random.default_rng(107);main();dry=dry[:N];wet=wet[:N]
t=tl(1.3);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v107.wav',SR,(m*32767).astype(np.int16));print('ok')
