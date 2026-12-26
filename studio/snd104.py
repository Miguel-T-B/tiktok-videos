# Original music + sound design for the sunken boats Short (v104): lilting 6/8 shanty in G major, plucked "ukulele" chords, squeezebox pads, bubbles, creaks. Usage: python3 snd104.py -> v104.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo104.json'))];END=50.6;E=60/104/2*1.0
CH={'G':(43,[67,71,74]),'C':(48,[67,72,76]),'D':(50,[66,69,74]),'e':(40,[67,71,76]),'a':(45,[69,72,76]),'b':(47,[66,71,74]),'E':(40,[68,71,76])}
TUNE=[[79,None,78,76,None,74],[71,None,74,76,None,None],[79,None,81,83,None,81],[78,None,74,69,None,None]]
def reed(m,d):u=tl(d);f=hz(m);return flt(sum(np.sin(2*np.pi*f*k*u*(1+.0015*q))/k**1.2 for k in range(1,7) for q in(-1,1)),2600)*np.minimum(1,u*14)*np.minimum(1,(d-u)*10)*.3
def shanty(t0,t1,prog='GCGD',g=1,mel=1,soft=0):
    t=t0;i=0
    while t<t1-.05:
        s=i%6;b=i//6;R,ch=CH[prog[b%len(prog)]]
        if s==0:put(sub(R-(12 if R>47 else 0),.34),t,.20*g,0,.03);put(pluck(hz(R),.6),t,.15*g,-.1,.15)
        if s==3:put(pluck(hz(R+7),.5),t,.11*g,.1,.15)
        if s in(2,5) or (s==0 and not soft):[put(pluck(hz(n),.35,6),t+j*.012,.055*g,.3,.25) for j,n in enumerate(ch)]
        if not soft:
            if s==0:put(k808(.16),t,.13*g,0,.03)
            put(shk(),t,.03*g*(1.6 if s in(0,3) else 1),.35,.1)
            if s==3:put(clap(),t,.04*g,-.1,.2)
        m=TUNE[b%4][s]
        if mel and m:put(reed(m-(1 if prog[b%len(prog)]=='E' and m%12==7 else 0),E*(2 if s in(0,3) else 1)),t,.06*g,-.25,.35)
        t+=E;i+=1
def bub(t0,t1,n=10,g=.10):
    for i in range(n):
        t=t0+(t1-t0)*(i+r.random()*.8)/n;d=.05+.06*r.random();u=tl(d);f=np.geomspace(420+500*r.random(),1100+900*r.random(),len(u));put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/d),t,g*(.5+.5*r.random()),r.random()-.5,.3)
def water(t0,t1,g=.05,lo=500,hi=3500):d=t1-t0;u=tl(d);put(flt(r.normal(size=len(u)),[lo,hi],'band')*(.7+.3*np.sin(2*np.pi*3.1*u)*np.sin(2*np.pi*.7*u))*np.minimum(1,u*8)*np.minimum(1,(d-u)*8),t0,g,0,.2)
def splash(t,g=.25):u=tl(.7);put(flt(r.normal(size=len(u)),[400,5000],'band')*np.minimum(1,u*60)*np.exp(-u*6),t,g,0,.3)
def creak(t,d=.8,f0=150,f1=95,g=.15):u=tl(d);f=np.geomspace(f0,f1,len(u))*(1+.05*np.sin(2*np.pi*13*u));p=2*np.pi*np.cumsum(f)/SR;put(flt(sum(np.sin(k*1.31*p)/k for k in range(1,8)),1800)*np.minimum(1,u*8)*np.minimum(1,(d-u)*6),t,g,-.1,.4)
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.4),t0,g,0,.6)
def knock(t,g=.35):put(tomb(50),t,g,0,.1);click(t,.4)
def main():
    low(0,C[2],[43,50,55,62],.10);bub(0,C[2],16,.13);put(boom(48,.5),.02,.3,0,.3);chime(.1,[79,83,86]);splash(C[3]-.05,.3);bub(C[3],C[5],12)
    shanty(C[2],C[5],'GC',.95);glide(C[6]-.05,.5,900,300,.09);impact(C[6]);scratch(C[6]-.1,.11)
    shanty(C[7],C[9],'DD',.8,0);clink(C[8]+.05,.28,1200);clock(C[8],C[9],.15)
    low(C[9],C[14],[40,47,55,59],.08);shanty(C[9],C[12],'ea',.7,0,1);creak(C[11]+.1,.7,170,130,.07);[creak(C[13]-.35+i*.2,.25,240+40*i,200,.09) for i in range(3)];knock(C[13]+.1,.25)
    shanty(C[14],C[17],'CD',.85,1);splash(C[14]+.1,.22);[splash(C[15]+i*.22,.12+.03*i) for i in range(6)];water(C[16]-.1,C[17]-.05,.12)
    shanty(C[17],C[19],'GC',.9);chime(C[18]+.12,[83,86,91]);
    shanty(C[19],C[21],'aD',.85,0);knock(C[19]+.55,.55);knock(C[19]+.63,.4);clink(C[20],.2,700)
    shanty(C[21],C[23]-.05,'GD',1.0);chime(C[22],[79,83,86])
    low(C[23],C[29],[40,47,52,55],.10);bub(C[23],C[26],14);riser(C[25],1.1,.09);heartbeat(C[24],C[26],.2)
    pulse(C[26],C[29],104,40,.7);[creak(C[26]+i*.42,.4,120+14*i,95+14*i,.10) for i in range(5)];put(tomb(45),C[28],.35);put(boom(40,.5),C[28],.35,0,.2)
    low(C[29],C[31]+.05,[40,46,52,55],.11);creak(C[29],1.25,95,190,.17);heartbeat(C[29],C[31],.35);[click(C[30]-.2+i*.13,.3) for i in range(5)]
    impact(C[31]+.08);splash(C[31]+.08,.2);put(boom(36,1),C[31]+.08,.7,0,.35);[clink(C[31]+.15+i*.07,.10,800+r.random()*900) for i in range(7)]
    shanty(C[33],C[36],'GC',.75,1,1)
    low(C[36],C[41],[43,50,55,59,62],.10);bub(C[36],C[39],20,.12);arp(C[36],C[39],[67,71,74,79,74,71],E,.06);riser(C[38],1.3,.08);creak(C[39],.55,130,170,.08);knock(C[40]+.18,.55);chime(C[40]+.22,[79,83,86,91])
    shanty(C[41],C[44],'CD',.85);water(C[41]+.2,C[44]+.5,.06,900,5000);creak(C[44]+.1,1.1,130,80,.15);b=C[45]+.75;impact(b);splash(b,.4);water(b,C[47]-.1,.13);[put(tomb(66-i*4),b+.25+i*.14,.11,0,.3) for i in range(5)]
    low(C[47],C[50],[45,52,57,60,64],.10);bub(C[47],C[50],12);[put(boom(52,.35),C[48]+i*.03,.25) for i in range(2)];put(boom(55,.35),C[49],.3);chime(C[49]+.3,[76,81,84])
    shanty(C[50],C[52],'DD',.9,0);[creak(C[51]+i*.3,.14,330,260,.06) for i in range(4)];water(C[51],C[52],.07);riser(C[51]+.3,.8,.09)
    shanty(C[52],C[57],'GCGCGD',1.05);chime(C[52]+.05,[79,83,86,91]);splash(C[52],.14)
    shanty(C[57],C[59],'aD',.95);clink(C[58],.25,2600);chime(C[58]+.1,[90,93])
    shanty(C[59],C[60]+.1,'G',.8,0);put(pluck(hz(67),1.4),C[60]+.38,.2,0,.5);put(pluck(hz(74),1.4),C[60]+.5,.18,.2,.5);put(pluck(hz(79),1.4),C[60]+.62,.16,-.2,.5);put(sub(43,.6),C[60]+.38,.2)
N=int(SR*END);dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2));r=np.random.default_rng(104);main();dry=dry[:N];wet=wet[:N]
t=tl(1.3);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v104.wav',SR,(m*32767).astype(np.int16));print('ok')
