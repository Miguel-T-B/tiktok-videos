# Original music + sound design for the frozen railway (v502): a shuffling train groove (brushes, walking bass, muted guitar, whistle tune) that turns into glassy ice music underground. Usage: python3 snd502.py -> v502.wav
import numpy as np,json
src=open('snd5.py').read();exec(src[:src.index('def h1():')])
S=json.load(open('st502.json'));C=json.load(open('vo502.json'));END=round(C[-1][1]+3.2,1);r=np.random.default_rng(502)
# chords: root, minor?  four beats each
PROG={'day':[(57,1),(57,1),(62,1),(57,1),(53,0),(55,0),(57,1),(52,0)],'up':[(53,0),(55,0),(57,1),(60,0),(53,0),(55,0),(60,0),(60,0)],'sly':[(50,1),(50,1),(53,0),(52,0),(50,1),(46,0),(52,0),(52,0)],'home':[(60,0),(57,1),(53,0),(55,0),(60,0),(52,1),(53,0),(55,0)]}
TUNES=[[12,None,15,12,None,10,7,None,10,None,12,None,7,None,None,None],[12,None,15,17,None,19,17,None,15,12,None,10,12,None,None,None],[19,None,17,15,None,12,10,None,7,None,10,12,None,None,7,None]]
def chug(t,g):put(flt(r.normal(size=int(.07*SR)),[2500,9000],'band')*np.exp(-tl(.07)*45)[:int(.07*SR)],t,g,.15,.08)
def reed(f,d,g=1):u=tl(d);v=f*(1+.005*np.sin(2*np.pi*5.5*u));p=2*np.pi*np.cumsum(v)/SR;return g*(np.sin(p)+.35*np.sin(2*p)+.18*np.sin(3*p))*np.minimum(1,u*25)*np.minimum(1,(d-u)*18)
def twang(f,d=.3):return pluck(f,d,11)
def groove(t0,t1,key='day',bpm=118,g=1,mel=1,drum=1):
    q=60/bpm;sw=.62;t=t0;i=0;P=PROG[key]
    while t<t1-.1:
        R,mi=P[(i//4)%8];th=3 if mi else 4;b=i%4;f=min(1,(t1-t)/.7)*g;walk=[0,th,7,10 if mi else 9][b]
        put(bass(R-12+walk-(12 if R>58 else 0),q*.8),t,.19*f,0,.04)
        if drum:
            for h,a in((0,1),(.33,.45),(sw,.8),(.86,.4)):chug(t+h*q,.075*f*a*(1.3 if b%2 and h==0 else 1))
            if b in(0,2):put(k808(.14),t,.15*f,0,.03)
            else:put(clap(),t,.035*f,-.1,.2)
        for k,n in enumerate((0,th,7)):put(twang(hz(R+n),.16),t+sw*q+k*.008,.05*f,.4,.15)
        if mel and ((i//16)%2==0 or mel==2):
            T=TUNES[(i//16)%3]
            for h in(0,1):
                m=T[(b*2+h+((i//4)%2)*8)%16]
                if m is not None:
                    if not mi and m in(15,10):m+=1 if m==15 else -1
                    put(reed(hz(R+m-(12 if R>58 else 0)),q*.5),t+h*sw*q,.028*f,-.25,.5)
        t+=q;i+=1
def ice(t0,t1,ch=(57,64,69,71),g=1,sp=.21):
    put(pad(list(ch),t1-t0,.8),t0,.075*g,0,.8);n=int((t1-t0)/sp)
    for i in range(n):put(bell(ch[(i*3)%len(ch)]+24-(12 if i%4==3 else 0),.5),t0+i*sp,.03*g*(.6+.4*np.sin(i*.9)),.7*np.sin(i*1.7),.8)
def thud(t,g=.5):put(boom(44,.6),t,g,0,.25);put(flt(r.normal(size=int(.2*SR)),900)*np.exp(-tl(.2)*22),t,g*.6,0,.2)
def creak(t,d=.5,g=.12):u=tl(d);f=(170+50*np.sin(2*np.pi*1.5*u))*(1+.05*np.sign(np.sin(2*np.pi*21*u)));put(flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1400)*np.minimum(1,u*12)*np.minimum(1,(d-u)*8),t,g*.35,.1,.4)
def crackle(t,d=.8,n=14,g=.14):
    for i in range(n):click(t+r.random()*d,g*(.5+r.random()))
def toot(t,g=.1):[put(reed(f,.5),t,g*.5,0,.6) for f in(hz(69),hz(72),hz(76))];[put(reed(f,.32),t+.6,g*.45,0,.6) for f in(hz(69),hz(72),hz(76))]
def grind(a,d,g=.2):
    u=tl(d);put(flt(r.normal(size=len(u)),[300,2200],'band')*(.6+.4*np.sign(np.sin(2*np.pi*27*u)))*np.minimum(1,u*10)*np.minimum(1,(d-u)*10),a,g,.1,.15)
def shove(t,d=.5):rumble(t,d+.3,.5);creak(t,d,.16);thud(t+d,.7)
def drops(a,b,n=5,g=.08):
    t=a
    while t<b:put(tomb(78+(int(t*37)%9)),t,g,(r.random()-.5)*1.2,.4);t+=1/n*(.6+.8*r.random())
def w(i,j=0):
    e=[c for c in C if S[i]-.01<=c[0]<(S[i+1] if i+1<len(S) else 1e9)-.01];return e[j][0]
def main():
    s=S+[END]
    toot(.15,.09);groove(0,s[1]+.1,'day');[thud(.3+i*.16,.14) for i in range(8)]
    put(boom(36,1.4),w(1,1),.7,0,.4);crackle(w(1,1),1.0,24,.2);chime(w(1,1),[88,93,95]);ice(w(1,1),s[2])
    groove(s[2],s[4],'day',mel=2);toot(s[3]+1.2,.07);creak(s[4]+.5,1.4,.22);rumble(s[4]+.6,1.7,.6);glide(s[4]+.7,1.4,180,520,.08);put(pad([45,51,57],s[5]-s[4],.3),s[4],.09,0,.6)
    scratch(s[5],.2);put(pad([50,57,60],s[6]-s[5],.3),s[5],.07,0,.6)
    groove(s[6],s[15],'day',mel=2);rumble(w(6,1),1.2,.5);thud(w(6,1)+1.0,.6);[put(tomb(64+i*2),w(7,2)+i*.14,.2,0,.3) for i in range(3)];toot(s[8]+.6,.07);toot(s[10]+.2,.07);[click(s[12]+.1+i*.05,.25) for i in range(4)];chime(w(12,1),[76,81]);toot(s[14]+.1,.11);rumble(s[14],1.8,.4)
    groove(s[15],s[18],'sly',112,mel=0);rumble(s[16],.8,.5);thud(w(16,1)+.45,.9);whoosh(.4,.14,w(16,2),1,500);[thud(w(17,1)+i*.3,.35) for i in range(5)]
    put(boom(46,.7),w(18,1),.6,0,.3);scratch(s[18]-.1,.2);[click(w(18,1)+i*.2,.3) for i in range(3)]
    groove(s[19],s[22],'sly',112,mel=0);glide(s[20],.7,500,160,.08);[put(tomb(52-i*4),w(21,i),.35,0,.35) for i in range(3)];drops(w(21,1),s[22],5)
    put(pad([50,53,57],w(22,1)-s[22]+.4,.2),s[22]-.1,.09,0,.6);rumble(w(22,1)-.1,1.9,.9);[thud(w(22,1)+i*.14,.25) for i in range(9)];drops(w(22,1),s[23],9,.1);creak(s[23],.9,.18);put(boom(38,1.0),w(23,1)+.2,.8,0,.4);glide(w(23,1)-.1,.6,700,180,.1)
    put(pad([57,61,64,69],s[25]-s[24],.4),s[24],.08,0,.6);chime(w(24,1),[81,85,88,93])
    groove(s[25],s[26],'sly',104,g=.85,mel=0);glide(w(25,2),.4,500,160,.1);put(tomb(46),w(25,2)+.3,.35);riser(s[26],.9,.12);crackle(w(26,1),.7,16,.2);ice(w(26,1)-.1,s[27]);chime(w(26,1),[88,93,100])
    scratch(s[27],.15);put(pad([50,53,57],s[28]-s[27],.2),s[27],.08,0,.5);put(pad([45,52,57,60],s[29]-s[28],.7),s[28],.1,0,.8);[clink(s[28]+.5+i*.62,.14,900) for i in range(6)];creak(s[28]+1,2,.1)
    groove(s[29],s[31],'sly',116,mel=1);[(thud(s[29]+.3+i*.42,.35),clink(s[29]+.3+i*.42,.16,700)) for i in range(8)];[click(w(30,1)+i*.045,.22) for i in range(26)];chime(w(30,1)+1.2,[76,81,88])
    groove(s[31],s[33],'up',112,g=.85);[click(s[31]+.3+i*.06,.15) for i in range(24)];drops(s[31],s[33],5);crackle(s[32]+.5,.6,10,.15)
    ice(s[33],s[35],(50,57,62,65));[put(tomb(90-i%3*2),s[33]+i*.07,.05,0,.3) for i in range(18)];put(boom(38,1.1),w(33,1),.5,0,.4);drops(s[34],s[35],9,.08);glide(w(34,2),.9,250,800,.07)
    ice(s[35],w(36,1),(57,64,69,72),1.1,.16);riser(s[36]-.6,1.3,.14);crackle(w(36,1)-.3,.9,26,.22);impact(w(36,1)+.1);chime(w(36,1)+.15,[81,88,93,96])
    groove(s[37],s[38],'up',112,mel=1);[(clink(s[37]+.2+i*1.257+.47,.22,1500),thud(s[37]+.2+i*1.257+.47,.35)) for i in range(4)]
    put(reed(hz(64),1.2),s[38]+.2,.05,0,.6);put(pad([52,55,59],s[39]-s[38],.3),s[38],.08,0,.6);ice(s[39],s[40],(62,69,74,76),1.2,.13);whoosh(.9,.14,s[39],1.2,700)
    riser(s[40]-.1,1.5,.17);groove(s[41],s[46],'up',118,mel=2);scratch(w(41,1)+.3,.2);thud(w(42,1),.5);glide(w(43,1),.5,300,900,.07);put(boom(34,1.6),s[44]+.75,.95,0,.4);chime(w(44,2),[72,79,84]);[thud(s[45]+.35+i*.18,.5) for i in range(3)]
    put(pad([45,52,57],s[47]-s[46],.3),s[46],.09,0,.6);riser(s[46]-.1,1.0,.14);shove(w(46,1),.7)
    groove(s[47],s[49],'day',118,g=.8,mel=0);grind(s[47]+.1,2.2,.22);crackle(s[47]+.4,1.8,20,.12);shove(w(48,1),1.5)
    rumble(s[49],3.6,1.0);put(pad([50,57,62,66],s[50]-s[49],.5),s[49],.1,0,.7);riser(s[49],w(49,2)-s[49],.15);impact(w(49,2));chime(w(49,2)+.1,[81,86,90])
    for i in(50,51):grind(s[i],w(i,1)-s[i]-.05,.28);shove(w(i,1)-.02,.28);put(tomb(45),s[i],.3)
    groove(s[52],s[54],'home',116,mel=2);chime(w(53,1),[79,84,88,91]);[put(clap(),w(53,1)+.3+i*.11+.04*r.random(),.07,(i%5-2)*.3,.3) for i in range(8)]
    groove(s[54],s[56],'sly',104,g=.85,mel=0);creak(w(54,1),1.9,.24);rumble(w(54,1),2.2,.5);sadtb(s[55]+.1);groove(s[56],s[58],'up',118,mel=2);glide(w(56,2),.5,900,300,.07);whoosh(1.0,.14,w(57,1),1.2,500)
    grind(s[58],w(58,1)-s[58]-.1,.22);impact(w(58,1)-.1);[clink(w(58,1)-.1+i*.05,.3,500+i*330) for i in range(4)];put(boom(36,1.2),w(58,1)-.1,.7,0,.4)
    put(pad([45,52,57,60],s[60]-s[59],.5),s[59],.1,0,.8);drops(s[59],s[60],3,.06);toot(s[59]+.7,.04);groove(s[60],s[61],'sly',108,mel=0);[thud(t,.5) for t in(s[60]+.05,w(60,1),w(60,2))]
    rumble(s[61],1.6,.7);drops(s[61],s[62],9,.1);crackle(s[62],.5,14,.2);put(boom(50,.5),s[62],.5,0,.3);ice(s[62],s[63],(57,64,69));grind(s[63],1.3,.3);[clink(s[63]+i*.17,.2,1700+i*120) for i in range(7)];thud(s[63]+1.3,.7)
    groove(s[64],w(65,2)-.05,'home',112,g=.9);put(boom(40,1.2),w(65,2),.7,0,.4);put(pad([44,50,53,59],s[67]-w(65,2),.2),w(65,2),.11,0,.7);creak(s[66]-.3,1.3,.25);glide(s[66],.8,220,620,.09)
    groove(s[67],s[69],'sly',108,mel=0);glide(s[68]+.2,.5,300,800,.08);[put(tomb(60+i*5),w(68,1)+i*.12,.2,0,.3) for i in range(3)]
    creak(s[69]+.3,1.1,.14);t=w(69,2)-.35;put(boom(56,.3),t,.5,0,.3);crackle(t,.5,18,.3);clink(t+.9,.15,2600);put(pad([50,56,59],s[70]-s[69],.3),s[69],.07,0,.5)
    groove(s[70],s[71],'up',120,mel=2);[drops(s[70]+.5+i*.2,s[70]+.55+i*.2,1,.09) for i in range(10)];chime(w(70,2),[84,88,91])
    creak(w(71,1)-.1,1.2,.28);rumble(s[71],1.9,.7);put(pad([45,48,51],s[72]-s[71],.2),s[71],.1,0,.6);groove(s[72],s[74],'sly',112,mel=1);[grind(s[72]+i*.4,.35,.2) for i in range(3)];glide(w(72,2),.9,400,200,.06);grind(s[73],w(73,1)-s[73],.14);scratch(w(73,1),.25)
    creak(s[74],1.2,.24);put(pad([44,50,56],s[77]-s[74],.3),s[74],.09,0,.6);clockv=[click(s[74]+i*.25,.25) for i in range(int((s[77]-s[74])*4))];glide(w(75,1),.4,300,500,.09);glide(w(75,3),.35,500,950,.1);put(boom(38,1.2),w(75,3)+.3,.8,0,.4);[thud(s[76]+.2+i*.33,.3) for i in range(8)]
    groove(s[77],s[81],'day',122,mel=2);[click(s[77]+i*.16,.2) for i in range(18)];[[put(flt(r.normal(size=int(.12*SR)),[700,4000],'band')*np.exp(-tl(.12)*30)[:int(.12*SR)],s[i]+.3+k*.18,.3,0,.15) for k in range(5)] for i in(78,79)];glide(s[78]+.6,.6,700,350,.07);glide(s[79]+.6,.6,350,700,.07);[click(s[80]+i*.1,.2) for i in range(24)]
    toot(s[81]+.05,.13);rumble(s[81],2,.35);groove(s[81],s[83]-.1,'home',122,mel=2);chime(w(81,1),[79,84,88]);rumble(s[82]+.5,1.6,.5);impact(w(82,2)+.3);chime(w(82,2)+.35,[84,88,91,96])
    thud(w(83,1),.6);glide(w(83,1),1.1,420,60,.14);put(pad([57,60,64],s[85]-s[83],.8),s[83],.1,0,.8);drops(s[84],s[85],7,.1);[put(reed(hz(m),.5),w(84,1)+i*.45,.05,0,.6) for i,m in enumerate([76,72,69,64])]
    groove(s[85],s[89],'home',120,mel=2);whoosh(1.2,.12,s[85]+.2,.9,500);whoosh(1.0,.12,s[85]+1.8,1.1,600);toot(s[86]+.9,.09);chime(s[87]+.2,[79,84]);chime(w(88,1),[84,88,91])
    put(pad([57,62,65,69],s[90]-s[89],.3),s[89],.09,0,.7);groove(s[90],s[91]+.3,'sly',104,g=.8,mel=0);t=w(91,1)+1.5;put(pad([57,60,64],t-s[91],.3),s[91],.06,0,.6);put(boom(46,1.4),t,.5,0,.4);[put(pluck(hz(m),2),t+i*.07,.2,(i-2)*.2,.5) for i,m in enumerate([57,64,69,72,76])];toot(t+.25,.07)
N=int(SR*END);dry=np.zeros((N+SR*5,2));wet=np.zeros((N+SR*5,2));main();dry=dry[:N];wet=wet[:N]
t=tl(1.4);ir=np.stack([flt(r.normal(size=len(t)),5000)*np.exp(-t*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.7;m=np.tanh(m*1.2);m/=abs(m).max()/.7;f=int(.25*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
assert np.isfinite(m).all();wavfile.write('v502.wav',SR,(m*32767).astype(np.int16))
k=SR//2;e=[20*np.log10(np.sqrt((m[i:i+k]**2).mean())+1e-9) for i in range(0,N-k,k)];print('ok',END,'quietest half second at',np.argmin(e[:-3])/2,round(min(e[:-3]),1),'dB, median',round(float(np.median(e)),1))
