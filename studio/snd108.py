# Original music + sound design for the rubber shop Short (v108): music-box waltz in F, a quake in D minor with falling plates, a slow lullaby on rubber, then the waltz again. Usage: python3 snd108.py -> v108.wav
import numpy as np,json
s7=open('snd107.py').read();exec(s7[:s7.index('def main():')])
J=json.load(open('vo108.json'));C=[c[0] for c in J];END=55.5;B=60/150
WZ={'F':(41,[65,69,72]),'C':(36,[64,67,72]),'d':(38,[65,69,74]),'b':(46,[65,70,74]),'g':(43,[67,70,74])}
W=[[77,None,81],[84,81,None],[82,None,79],[76,79,None],[81,None,77],[74,77,None],[79,76,None],[77,None,None]]
def box_(m,d=1.2):u=tl(d);f=hz(m);return(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*3.01*u)*np.exp(-u*9)+.15*np.sin(2*np.pi*f*6.2*u)*np.exp(-u*30))*np.exp(-u*4.5)*np.minimum(1,u*900)
def waltz(t0,t1,prog='FCbCFdgC',g=1,mel=1,b=B,low_=1):
    t=t0;i=0
    while t<t1-.05:
        s=i%3;n=i//3;R,ch=WZ[prog[n%len(prog)]]
        if s==0 and low_:put(sub(R,b*1.4),t,.20*g,0,.03);put(k808(.2),t,.12*g,0,.03)
        elif s:[put(pluck(hz(k),.35,8),t+j*.006,.055*g,.25,.3) for j,k in enumerate(ch)];put(shk(),t,.03*g,-.3,.1)
        m=W[n%8][s]
        if mel and m:put(box_(m),t,.13*g,-.2,.45)
        t+=b;i+=1
def crash(t,g=.3):
    u=tl(.35);put(flt(r.normal(size=len(u)),3200,'high')*np.exp(-u*16),t,g*.7,r.random()-.5,.25)
    for k in range(5):clink(t+.02+.05*k*r.random(),g*.35,2200+2600*r.random())
def quake(t0,t1,g=.5):
    d=t1-t0;u=tl(d);e=np.minimum(1,u*8)*np.minimum(1,(d-u)*6);wob=.65+.35*np.sin(u*9.4)
    put(flt(r.normal(size=len(u)),150)*e*wob*3,t0,g,0,.15);put(flt(r.normal(size=len(u)),[180,900],'band')*e*wob,t0,g*.13,0,.1)
def rattle(t0,t1,g=.05):
    t=t0
    while t<t1:clink(t,g*(.5+r.random()),1800+1800*r.random());t+=.06+.07*r.random()
def main():
    waltz(0,C[5],g=.95);[clink(.5+i*.2,.07,2400+i*300) for i in range(4)];rattle(C[2]+.5,C[2]+1.05,.05);quake(C[2]+.45,C[2]+1.1,.25);glide(C[4],.3,170,330,.12)
    waltz(C[5],C[7],'dg',.7,0);[put(mar(m,.25),C[6]+i*.11,.10) for i,m in enumerate((79,76,79,76))]
    [glide(C[7]+.1+i*.32,.26,190,330 if i%2 else 260,.09) for i in range(4)];slurp(C[8],.3);low(C[7],C[9],[50,53,57],.07)
    waltz(C[9],C[14],'dCdC',.8,0);[(put(boom(50,.3),C[9]+.62+i*.16,.55),clink(C[9]+.62+i*.16,.14,900)) for i in range(4)];put(boom(38,.7),C[11],.5,0,.3);put(tomb(45),C[13],.35)
    [put(box_(m,1.6),C[14]+i*.30,.14,0,.6) for i,m in enumerate((77,72,69,65))];whoosh(.6,.10,C[14]+.5,1.2,900)
    q0=C[15]-.06;impact(q0);put(boom(28,1.8),q0,1,0,.45);quake(q0,C[24]+1.0,.55);quake(C[24]+1.0,C[32],.38)
    low(q0,C[19],[38,45,50,53],.12);low(C[19],C[24],[38,46,50,55],.12);pulse(q0+.2,C[24],150,38,.8);rattle(C[17],C[24],.06)
    put(boom(44,.5),C[18],.5);[glide(C[19]+.1+i*.36,.3,140+i*30,300+i*60,.08) for i in range(6)];riser(C[22],C[24]-C[22],.16)
    [crash(C[24]+.08+i*.10+.04*r.random(),.34*(1-.03*i)) for i in range(11)];put(boom(36,1),C[24]+.1,.7,0,.4)
    low(C[25],C[28],[41,48,53,57],.09);arp(C[25],C[28],[65,69,72,77],.2,.05);glide(C[28]+.3,.6,120,220,.14);glide(C[29],.4,240,150,.12)
    [whoosh(.22,.16,C[31]-.02+i*.33,1.2,700) for i in range(3)]
    waltz(C[32],C[34],'Fb',.95,1,.42,0);low(C[32],C[34],[53,57,60,65],.09)
    waltz(C[34],C[41],'FCbCFdgC',.85);[put(boom(52-4*(i%2),.25),C[35]+i*.42,.4) for i in range(4)];[clink(C[35]+.42+i*.84,.14,1200) for i in range(2)]
    put(boom(34,.8),C[37]+.42,.8,0,.3);slurp(C[37]+.45,.3,False);clink(C[37]+.45,.14,1000);[glide(C[39]+i*.6,.55,200,280 if i%2 else 150,.06) for i in range(2)]
    low(C[41],C[46],[50,57,62,65],.11);put(boom(40,1),C[41],.5,0,.4);clock(C[41],C[44],.2);quake(C[44],C[46]-.1,.42);pulse(C[44],C[46]-.1,150,38,.6);chime(C[45]+.75,[77,81,84])
    waltz(C[46],C[48],'Fb',.9);chime(C[47]+.35,[81,84,89])
    waltz(C[48],C[50],'CF',.8,0);[put(tomb(57),C[48]+.15+i*.31,.4) for i in range(3)];chime(C[49]+.1,[77,81]);put(boom(42,.6),C[50],.4);crash(C[51],.25);[put(box_(m,1),C[51]+.1+i*.1,.12,0,.6) for i,m in enumerate((74,73,72,71))]
    waltz(C[52],C[57],'dgFC',.85);[clink(C[52]+.1+i*.11,.09,1500+i*110) for i in range(9)];scratch(C[55]-.05,.12)
    waltz(C[57],C[60],'bC',.95);[put(tomb(62+i%3*2),C[57]+.15+i*.178,.22) for i in range(9)]
    waltz(C[60],C[62],'Fg',.95);put(boom(42,.5),C[60],.45);glide(C[61],.4,180,300,.1)
    low(C[62],END-.3,[53,57,60,65],.08);[put(box_(m,1.6),C[62]+i*.24,.15,0,.6) for i,m in enumerate((77,81,84,82,79,76))];put(box_(77,1.5),C[63]+.88,.18,0,.6)
N=int(SR*END);dry=np.zeros((N+SR*5,2));wet=np.zeros((N+SR*5,2));r=np.random.default_rng(108);main();dry=dry[:N];wet=wet[:N]
exec(s7[s7.index('t=tl(1.3);ir='):].replace("'v107.wav'","'v108.wav'"))
