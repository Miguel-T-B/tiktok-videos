# Original music + sound design for the strawberry Short (v102): night porch banjo in G with ice bells. Usage: python3 snd102.py -> v102.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
C=[c[0] for c in json.load(open('vo102.json'))];S16=60/104/4;END=55.1
ROLL=[0,7,12,16,7,12,19,12,0,12,16,7,12,16,19,16] # forward roll over a chord root
MEL=[[79,None,None,78,None,None,76,None,74,None,71,None,None,None,74,None],[76,None,None,74,None,71,None,None,69,None,67,None,None,None,None,None]]
def porch(t0,t1,roots=(43,48,43,50),g=1,mel=1):
    t=t0;i=0
    while t<t1-.05:
        b=i//16;s=i%16;R=roots[b%len(roots)]
        put(pluck(hz(R+12+ROLL[s]),.28,3),t,.055*g*(1.3 if s%4==0 else 1),(-1)**i*.35,.15)
        if s%8==0:put(sub(R-12,.32),t,.17*g,0,.03);put(k808(.18),t,.13*g,0,.03)
        if s%8==4:put(shk(),t,.06*g,.25,.1)
        m=MEL[b%2][s]
        if m and mel:put(pluck(hz(m),.6,4),t,.10*g,-.15,.4)
        t+=S16;i+=1
def ice(t0,d,g=.05):shimmer(t0,d,[79,83,86,91,86,83],g);[clink(t0+.1+i*d/6,.05,3000+350*i) for i in range(5)]
def spray(t0,d,g=.05): # impact sprinkler: hiss plus ticking arm
    u=tl(d);put(flt(r.normal(size=len(u)),[2500,8000],'band')*(.6+.4*np.sin(2*np.pi*4*u))*np.minimum(1,u*6)*np.minimum(1,(d-u)*4),t0,g,.2,.1)
    for i in range(int(d*7)):tick(t0+i/7,g*.8,i%2)
def low(t0,t1,ch,g=.09):put(pad(ch,t1-t0,.4),t0,g,0,.6)
def main():
    porch(0,C[4]);spray(0,C[4]);ice(.4,2.6)
    porch(C[4],C[7],roots=(48,50),g=1.05);boing(C[4]+.05,.2);put(boom(52,.5),C[6],.4,0,.2)
    low(C[7],C[10],[45,48,52,57]);glide(C[7],1.1,900,260,.10);put(boom(40,.9),C[9]+.45,.5,0,.3);heartbeat(C[8],C[10],.25)
    porch(C[10],C[12],g=.85,mel=0);low(C[12],C[15],[43,46,50,55]);wind(C[12],2.0,.14);put(boom(36,1.3),C[14]+.2,.6,0,.4);[put(pluck(hz(m),1),C[14]+i*.17,.13,0,.5) for i,m in enumerate([70,67,62])]
    ice(C[15],2.2,.06);chime(C[17],[79,83,86,91]);low(C[15],C[18],[55,59,62,67],.08)
    low(C[18],C[24],[48,52,55,59],.08);arp(C[18],C[24],[67,71,74,79,74,71],S16*2,.07);[put(tomb(74+i%3*3),C[18]+.15+i*.21,.10,(-1)**i*.4,.4) for i in range(8)];ice(C[19],1.0,.05);riser(C[20],.5,.12);chime(C[20]+.05,[72,76,79,84])
    beep(C[23],.12,1200,.08);low(C[24],C[26],[45,48,51,54],.10);heartbeat(C[24],C[26],.35)
    porch(C[26],C[29],roots=(43,48),g=1.15);[put(k808(.12),C[26]+i*.105,.13,(-1)**i*.2,.03) for i in range(12)];spray(C[28],.9,.08);chime(C[28]+.05,[79,83,86])
    clock(C[29],C[32],.2);low(C[29],C[32],[43,50,55]);[put(np.sin(2*np.pi*(700+120*np.sin(tl(.18)*60))*tl(.18))*np.exp(-tl(.18)*14),C[30]+i*.33,.05,.3,.2) for i in range(5)];glide(C[30]+.4,1.2,800,150,.06);chime(C[31]+.1,[76,79])
    put(boom(34,1.4),C[32],.75,0,.4);[put(pluck(hz(m),1.2),C[32]+i*.16,.14,0,.5) for i,m in enumerate([63,62,58])]
    low(C[33],C[39],[45,48,51,56],.10);[put(tomb(76-i*2),C[33]+.1+i*(.2+.08*i),.12,0,.5) for i in range(5)];put(boom(38,.8),C[34]+.3,.35,0,.3);u=tl(C[39]-C[35]);put(flt(r.normal(size=len(u)),[900,3500],'band')*np.minimum(1,u)*np.minimum(1,(u[-1]-u)*3),C[35],.06,0,.4);glide(C[37],1.4,520,180,.11);heartbeat(C[37],C[39],.3)
    porch(C[39],C[44],roots=(43,48,50,43),g=.9);spray(C[39],1.8,.05);put(pad([55,59,62,67,71],C[44]-C[40],.8),C[40],.08,0,.7);[clink(C[41]+i*.12,.08,2200+230*i) for i in range(7)];chime(C[43],[79,83,86,91]);[put(tomb(80),C[42]+.1,.2)]
    scratch(C[44],.2);rumble(C[44]+.3,1.0,.5);low(C[45],C[51],[41,48,53,56],.10);pulse(C[45],C[50],104,41,.8);spray(C[45],2.4,.05);[beep(C[47]-.2+i*.115,.07,660+70*i,.07) for i in range(9)]
    u=tl(C[50]-C[48]);put(np.sin(2*np.pi*np.cumsum(np.linspace(240,70,len(u)))/SR)*(.6+.4*np.sin(2*np.pi*7*u))*np.minimum(1,u*4),C[48],.10,0,.3)
    impact(C[50]+.02);rumble(C[50],1.1,.9);[put(boom(50-i*.6,.3),C[51]+.05+i*.075,.26,(r.random()-.5)*.8,.2) for i in range(14)]
    porch(C[52],C[54],roots=(43,45),g=.8,mel=0);wind(C[52],2.6,.08);riser(C[55],.6,.10)
    chime(C[55]+.05,[74,79]);put(pluck(hz(67),1.4),C[55]+.35,.2,-.2,.5);put(pluck(hz(74),1.2),C[55]+.6,.2,.2,.5)
N=int(SR*END);dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2));r=np.random.default_rng(102);main();dry=dry[:N];wet=wet[:N]
t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.08*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v102.wav',SR,(m*32767).astype(np.int16));print('ok')
