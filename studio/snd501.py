# Original music + sound design for the raised-city long video (v501): old-time stomp (banjo, oom-pah bass, music-box tune) that turns minor when things go wrong. Usage: python3 snd501.py -> v501.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
S=json.load(open('st501.json'));END=242.9;S+=[END]
PROG={'maj':[(55,'M'),(60,'M'),(55,'M'),(62,'M'),(55,'M'),(60,'M'),(62,'M'),(55,'M')],'min':[(52,'m'),(57,'m'),(52,'m'),(59,'M'),(52,'m'),(60,'M'),(59,'M'),(52,'m')],'sly':[(57,'m'),(57,'m'),(62,'m'),(57,'m'),(53,'M'),(52,'M'),(57,'m'),(52,'M')],'lift':[(60,'M'),(65,'M'),(60,'M'),(67,'M'),(57,'m'),(65,'M'),(67,'M'),(60,'M')]}
TUNE=[[7,None,12,None,9,7,4,None],[5,None,9,12,None,9,5,None],[4,7,None,12,None,7,4,None],[2,None,5,None,7,11,None,None]]
def stomp(t0,t1,key='maj',bpm=104,g=1,mel=1,drum=1,oct=0):
    q=60/bpm;t=t0;i=0;P=PROG[key]
    while t<t1-.08:
        R,ty=P[(i//4)%8];th=4 if ty=='M' else 3;b=i%4;fade=min(1,(t1-t)/.8)*g
        if b%2==0:put(bass(R-12-(5 if b==2 else 0),q*.7),t,.20*fade,0,.05);drum and put(k808(.16),t,.17*fade,0,.03)
        else:
            for k,n in enumerate((0,th,7)):put(pluck(hz(R+n+oct),.28,8),t+k*.012,.055*fade,.35,.2)
            drum and put(clap(),t,.045*fade,.1,.2)
        put(pluck(hz(R+(th if b%2 else 12)+oct),.22,9),t+q*.66,.05*fade,-.35,.2)
        if drum:put(shk(),t+q*.66,.035*fade,.3,.1)
        if mel and (i//16)%2==0 or mel==2:
            for h in(0,1):
                m=TUNE[(i//4)%4][b*2+h]
                if m is not None:
                    if ty=='m' and m in(4,9,11):m-=1
                    put(bell(R+12+m-(12 if R>58 else 0),.5),t+h*q*.66,.05*fade,-.2,.45)
        t+=q;i+=1
low=lambda a,b,ch,g=.08:put(pad(ch,b-a,.5),a,g,0,.6)
def creak(t,d=.5,g=.12):u=tl(d);f=(190+60*np.sin(2*np.pi*1.7*u))*(1+.05*np.sign(np.sin(2*np.pi*23*u)));put(flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1500)*np.minimum(1,u*12)*np.minimum(1,(d-u)*8),t,g*.35,.1,.4)
def thud(t,g=.5):put(boom(44,.6),t,g,0,.25);put(flt(r.normal(size=int(.2*SR)),900)*np.exp(-tl(.2)*22),t,g*.6,0,.2)
def drops(a,b,g=.07,n=5):
    t=a
    while t<b:put(tomb(76+(int(t*37)%9)),t,g,(r.random()-.5)*1.2,.4);t+=1/n*(.6+.8*r.random())
def rain_(a,b,g=.05):u=tl(b-a);put(flt(r.normal(size=len(u)),[1500,7000],'band')*np.minimum(1,u*2)*np.minimum(1,(b-a-u)*2),a,g,0,.2)
def whistle(t):u=tl(.45);put(np.sin(2*np.pi*np.cumsum(2300+140*np.sign(np.sin(2*np.pi*26*u)))/SR)*np.minimum(1,u*60)*np.minimum(1,(.45-u)*30),t,.10,0,.4)
def notch(t):[click(t+i*.05,.4) for i in range(5)];creak(t,.3,.14);thud(t+.36,.32)
def main():
    s=S
    stomp(0,s[4]+.1,'maj',mel=2);whoosh(.4,.16,s[1]-.05,2,700);thud(s[1]+.4,.9);chime(s[2]+.8,[74,79]);[notch(s[3]+i*.55) for i in range(3)]
    low(s[4],s[5],[55,61,64]);impact(s[5]);chime(s[5]+.1,[79,83,86]);t=s[5]+1.25;put(boom(36,1.5),t,.7,0,.4);rumble(t,1.5,.6);rain_(t,s[6],.07)
    stomp(s[6],s[11]-.1,'maj',g=.9);thud(s[7]+.05,.4);glide(s[9]+.4,.6,300,900,.06);[tick(s[9]+1.9+i*.1,.1,i%2) for i in range(3)];rain_(s[10],s[11],.05);drops(s[10],s[11])
    low(s[11],s[12]-.05,[45,52,57,60],.1);heartbeat(s[11]+.3,s[12]-.3,.25);put(boom(38,1.2),s[11],.5,0,.4);chime(s[12],[67,71,74,79]);stomp(s[12],s[15],'maj',g=.9)
    stomp(s[15],s[17]-.4,'sly',g=.9,mel=0);thud(s[13]+2.5,.45);glide(s[15]+1.9,.9,700,170,.1);drops(s[16],s[17],.14,14);whoosh(1.0,.14,s[16]-.1,1.3,500)
    glide(s[17]+1.0,.6,250,1000,.09);stomp(s[17]+1.0,s[23]+.9,'lift',108,mel=2);[thud(s[18]+.2+i*.42,.4) for i in range(4)];rumble(s[19],2.6,.35);[thud(s[19]+.2+i*.3,.14) for i in range(9)];[clink(s[20]+i*.22,.16,1500+i*90) for i in range(8)];chime(s[21]+.5,[79,84]);drops(s[22],s[23],.08,6)
    scratch(s[24]-.25,.2);low(s[24]-.1,s[25],[53,59,62],.09)
    stomp(s[25],s[28]+.2,'maj',g=.95,mel=2);chime(s[26]+1.0,[79,83]);rumble(s[28]+.3,1.0,.8);thud(s[28]+.95,.8);sadtb(s[28]+1.95)
    stomp(s[29],s[31],'sly',112,g=.9);[thud(s[29]+.5+i*.25,.35) for i in range(4)];[put(tomb(60+4*i),s[30]+.2+i*.28,.3,0,.3) for i in range(3)]
    put(boom(50,.5),s[31],.4);stomp(s[31],s[35],'maj',112,mel=2);[creak(s[32]+.3+i*.7,.4,.1) for i in range(3)]
    stomp(s[35],s[36],'sly',84,g=.8,mel=0);[creak(s[35]+.2+i*.8,.6,.16) for i in range(3)];riser(s[36]+1.1,1.1,.14);impact(s[36]+1.15);chime(s[36]+1.2,[72,76,79,84])
    stomp(s[37],s[39],'maj',98,g=.85);thud(s[38]+.7,.9);riser(s[39]+1.4,1.3,.13);chime(s[39]+1.35,[76,79,84,88])
    stomp(s[40],s[42],'sly',100,g=.85,mel=0);[click(s[40]+.9+i*.12,.3) for i in range(16)];creak(s[41]+.2,.8,.16);impact(s[41]+1.55);chime(s[41]+1.6,[72,79])
    low(s[42],s[43],[45,51,57],.1);clock(s[42],s[43]-.3,.2);creak(s[42]+1.8,1.2,.2);crack(s[43]+.05);[clink(s[43]+.2+i*.1,.1,900+r.random()*900) for i in range(6)];rumble(s[43],.9,.6)
    clock(s[44],s[45]+.6,.16);low(s[44],s[47],[50,57,62],.06);whistle(s[45]+.15);C=json.load(open('vo501.json'));n=[c[0] for c in C if 'notch' in c[2]];[notch(t) for t in n];[thud(c[0],.5) for c in C if c[2]=='^Stop.^']
    stomp(s[47],s[52],'lift',112,mel=2);[click(s[47]+i*.07,.2) for i in range(17)];chime(s[47]+2.6,[79,84,88]);[put(boom(40,1.0),s[50]+.4,.6,0,.3)];[click(s[51]+i*.09,.18) for i in range(28)]
    clock(s[52],s[53],.18);low(s[52],s[53],[57,60,64],.06);[clink(s[52]+t,.15,1800) for t in(.15,.75,1.5)];glide(s[53],.42,900,250,.08);thud(s[53]+.45,1.0);chime(s[53]+1.5,[79,83,86])
    stomp(s[54],s[61],'maj',108,mel=2);[notch(s[54]+i*.5) for i in range(5)];chime(s[55]+.5,[86,91]);[put(tomb(55+i*3),s[59]+i*.68,.25,0,.3) for i in range(4)];chime(s[60]+1.6,[79,83,86,91])
    stomp(s[61],s[63]-.5,'lift',116,mel=2);[thud(s[61]+.1+i*.3,.18) for i in range(8)];impact(s[62]+3.0);chime(s[62]+3.05,[84,88,91,96])
    scratch(s[63]-.1,.25);stomp(s[63],s[66],'sly',92,g=.75,mel=0);drops(s[63],s[66],.12,9);low(s[66],s[68],[45,51,54,60],.09);drops(s[66],s[68],.1,5);glide(s[66]+2,.7,600,250,.08);[whoosh(.3,.09,s[67]+.25+i*.62,1.3,900) for i in range(3)]
    put(boom(34,1.6),s[68],.9,0,.4);low(s[68],s[69],[41,47,50],.1)
    stomp(s[69],s[70],'min',100,g=.85);low(s[70],s[71],[40,47,52,55],.09);[thud(s[70]+.2+i*.4,.25) for i in range(6)];[clink(s[70]+.22+i*.4,.12,1300) for i in range(6)];impact(s[71]);chime(s[71]+1.5,[76,79,83,88])
    stomp(s[72],s[73],'maj',112,g=.8);rain_(s[73],s[74]-.3,.11);impact(s[73]+.4);rumble(s[73]+.4,2.2,.8);low(s[73],s[74],[41,48,51,54],.1)
    low(s[74],s[75],[50,57,60,64],.07);clock(s[74],s[75],.16);riser(s[75],1.6,.15);stomp(s[75],s[78]+1.0,'lift',116,mel=2);rumble(s[75],2.3,.35);scratch(s[76]+.9,.22);impact(s[76]+1.05);chime(s[77]+1,[84,88,91])
    scratch(s[78]+1.0,.25);sadtb(s[78]+1.15);stomp(s[79],s[80],'min',96,g=.9);thud(s[79]+1.3,.5);thud(s[79]+1.6,.5)
    stomp(s[80],s[82],'maj',100,g=.8,mel=2);glide(s[81]+1.9,.7,800,200,.08);low(s[82],s[84],[48,55,60,64],.09);put(boom(46,.6),s[82]+.6,.4);riser(s[83]+.7,.9,.12);impact(s[83]+.7);chime(s[83]+.75,[72,76,79,84])
    stomp(s[84],s[85]+2.6,'sly',96,g=.75,mel=0);t=s[85]+2.7;put(boom(46,1.4),t,.6,0,.4);[put(pluck(hz(m),2),t+i*.07,.2,(i-2)*.2,.5) for i,m in enumerate([55,62,67,71,74])]
N=int(SR*END);dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2));r=np.random.default_rng(501);main();dry=dry[:N];wet=wet[:N]
t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.25*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v501.wav',SR,(m*32767).astype(np.int16));print('ok')
