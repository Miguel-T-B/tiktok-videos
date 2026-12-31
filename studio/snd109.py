# Original music + sound design for the white railway Short (v109): plucked train shuffle in G with a brush "chug", a slow hot drone when the sun turns mean, a snap, then the shuffle again. Usage: python3 snd109.py -> v109.wav
import numpy as np,json
s7=open('snd107.py').read();exec(s7[:s7.index('def main():')])
J=json.load(open('vo109.json'));C=[c[0] for c in J];END=53.4;B=60/132/2
RG={'G':(43,[67,71,74]),'C':(36,[67,72,76]),'D':(38,[66,69,74]),'e':(40,[64,67,71]),'g':(43,[67,70,74]),'c':(36,[67,72,75])}
PK=[0,2,1,2,0,2,1,2];LEAD=[[79,None,None,78,76,None,74,None],[76,None,79,None,83,None,None,81],[79,None,76,None,74,None,71,None],[74,None,None,76,74,None,None,None]]
def chug(t,g=.05):
    u=tl(.09);put(flt(r.normal(size=len(u)),[900,5200],'band')*np.exp(-u*42),t,g,-.2,.08)
def shuffle(t0,t1,prog,g=1,mel=1):
    t=t0;i=0
    while t<t1-.04:
        s=i%8;R,ch=RG[prog[i//8%len(prog)]];sw=.05 if i%2 else 0
        put(pluck(hz(ch[PK[s]]+(12 if s in(3,7) else 0)),.45,5),t+sw,.075*g,.3,.2)
        if s in(0,4):put(sub(R+(7 if s==4 else 0),B*1.6),t,.18*g,0,.03);put(k808(.2),t,.14*g,0,.03)
        chug(t+sw,(.085 if s in(2,6) else .045)*g)
        m=LEAD[i//8%4][s]
        if mel and m:put(pluck(hz(m-(1 if prog.islower() and m in(71,83,76) else 0)),.8,3),t+sw,.13*g,-.25,.35)
        t+=B;i+=1
def horn(t,d=.7,g=.07):[put(np.sign(np.sin(2*np.pi*hz(m)*tl(d)))*np.minimum(1,tl(d)*20)*np.minimum(1,(d-tl(d))*12)*.5,t,g,.1,.5) for m in(63,67,70)]
def brush(t0,t1,g=.05):
    t=t0
    while t<t1-.1:noise(t,.2,1500,7000,g,.05,.12);t+=.30
def main():
    shuffle(0,C[3]-.05,'G',.85);glide(C[3]-.05,.45,300,520,.12);glide(C[3]+.4,.3,520,260,.10)
    shuffle(C[4],C[6],'GC',1);brush(C[4],C[6],.06);scratch(C[6]-.05,.14);glide(C[6]+.2,.9,700,170,.13);put(boom(45,.5),C[7]+.45,.4,0,.3)
    shuffle(C[8],C[12]-.1,'CD',.8);put(tomb(48),C[11]+.1,.45);put(boom(48,.4),C[11]+.1,.4,0,.2)
    riser(C[12],.5,.12);t=C[13]-.05;impact(t);low(t,C[17],[43,50,55,58],.12);clock(C[14],C[17],.18);glide(C[15]-.2,.9,220,740,.10);pulse(t+.2,C[17],96,38,.5)
    low(C[17],C[19],[41,48,53,56],.11);glide(C[18]-.4,.7,130,330,.12)
    low(C[19],C[22],[43,50,55,58],.09);[clink(C[20]-.02+i*.03,.3,1500+i*600) for i in range(3)];put(boom(50,.4),C[20]-.02,.6,0,.3);noise(C[20],.9,3000,9000,.12,.01,.6)
    put(boom(42,.5),C[22],.5);put(boom(42,.5),C[23],.6);low(C[22],C[27],[44,50,53,59],.13);pulse(C[22],C[27]-.05,126,40,.9);clock(C[24],C[27]-.05,.25);riser(C[25]-.2,C[27]-C[25]+.1,.2);rumble(C[24],C[27]-C[24],.45);[click(C[24]+i*.17+.05*r.random(),.4) for i in range(16)]
    t=C[27]-.06;impact(t);put(boom(30,1.7),t,1,0,.45);noise(t,1.0,80,2200,.35,.01,.8);[clink(t+.02+i*.06*r.random(),.2,700+900*r.random()) for i in range(6)];[put(boom(60+i%4*5,.12),t+.3+i*.06+.05*r.random(),.18,r.random()-.5,.15) for i in range(10)]
    low(C[28],C[31],[43,46,50,55],.09);whoosh(.35,.14,C[29]+.3,1.2,800);ding(C[30],(79,83))
    noise(C[31],1.15,2600,7500,.16,.05,.5);glide(C[31],1.1,1500,900,.05);horn(C[31]+.05,.55);put(boom(40,.8),C[32]-.05,.7,0,.35);low(C[31],C[33],[43,50,55,58],.09)
    shuffle(C[33],C[35],'GC',1);ding(C[34],(79,83,86))
    shuffle(C[35],C[40],'eCGD',.75,0);[plip(C[35]+.2+i*.29,.10,700,1500) for i in range(7)];glide(C[37]+.1,.9,520,240,.08);ding(C[39],(83,86,91))
    shuffle(C[40],C[42],'GC',.95);brush(C[40],C[42],.05)
    shuffle(C[42],C[43],'e',.7,0);brush(C[42],C[43]-.1,.07);rumble(C[43]-.1,1.8,.3);noise(C[43],1.7,2500,8000,.09,.2,.4);[click(C[43]+i*.11,.3) for i in range(15)]
    low(C[45],C[51],[43,50,55,58],.09);put(boom(38,.8),C[46]-.08,.7,0,.3);noise(C[46]-.08,.35,150,1800,.25,.01,.3);clock(C[47],C[50],.18);glide(C[48],1.0,480,190,.10);[put(tomb(55+i*3),C[50]+.05+i*.24,.4) for i in range(3)]
    shuffle(C[51],C[53],'GD',1);brush(C[51],C[53],.06);scratch(C[53]-.05,.08);ding(C[54]+.15,(74,79,83))
    shuffle(C[53]+.05,C[57],'CGD',.9);shuffle(C[57],END-1.0,'GC',.65);[plip(C[57]+.1+i*.35,.09,300,520) for i in range(5)]
    [put(pluck(hz(m),1.6,2.5),END-.95+i*.05,.15,0,.5) for i,m in enumerate((55,62,67,71,79))]
N=int(SR*END);dry=np.zeros((N+SR*5,2));wet=np.zeros((N+SR*5,2));r=np.random.default_rng(109);main();dry=dry[:N];wet=wet[:N]
exec(s7[s7.index('t=tl(1.3);ir='):].replace("'v107.wav'","'v109.wav'"))
