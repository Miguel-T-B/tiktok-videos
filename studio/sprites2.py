src=open('sprites.py').read();exec(src[:src.index('S=384;')])
n=fbm(2.2,201);c=ramp(n+(fbm(9,205)-.5)*.35,[(.35,'#6f6257'),(.5,'#9c8b7b'),(.65,'#cdbba6')]);T['mercury']=craters(c,260,21,20)
w=fbm(1.8,211);b=LA*3+np.abs(np.sin(LO*.5))*.6+(w-.5)*2.2;T['venus']=ramp(.5+.5*np.sin(b*2.1),[(0,'#c98a3a'),(.5,'#eec272'),(1,'#fff0c4')])
b=LA*3+(fbm(2,221)-.5)*.35;T['uranus']=ramp(.5+.4*np.sin(b*1.6),[(0,'#62bcc6'),(.6,'#9fe3e4'),(1,'#d5fbf6')])
tilt={'earth':.3,'saturn':.35,'mars':.3,'neptune':.4,'jupiter':.05,'moon':.1,'pluto':.12,'mercury':0,'venus':.05,'uranus':1.4}
L=np.array([-.5,.62,.6]);L/=np.linalg.norm(L)
def mk(S):
    yy,xx=np.mgrid[0:S,0:S];r=S/2-2;X=(xx-S/2+.5)/r;Y=(S/2-.5-yy)/r;R2=X*X+Y*Y;Z=np.sqrt(np.clip(1-R2,0,1))
    al=np.clip((1-np.sqrt(R2))*r+.5,0,1);df=np.clip(X*L[0]+Y*L[1]+Z*L[2],0,1)
    return X,Y,Z,al,.26+.9*df**.8,np.clip(X*-.3+Y*.38+Z*.87,0,1)**40*26
def rend(k,ph,g):
    X,Y,Z,al,sh,sp=g;a=tilt[k];x2=X*np.cos(a)-Y*np.sin(a);y2=X*np.sin(a)+Y*np.cos(a)
    la=np.arcsin(np.clip(y2,-1,1));lo=np.arctan2(x2,np.maximum(Z,1e-6))-ph
    im=cv2.remap(TT[k],(((lo+np.pi)/(2*np.pi)*W)%W).astype(np.float32),((np.pi/2-la)/np.pi*H-.5).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP).astype(np.float32)
    im=np.clip(im*sh[...,None]+sp[...,None],0,255);return np.dstack([im[...,::-1],al*255]).astype(np.uint8)
TT={k:np.clip(t,0,255).astype(np.uint8) for k,t in T.items()}
g=mk(220)
for k in 'mercury venus earth mars jupiter saturn uranus neptune pluto'.split():
    s=np.zeros((13*220,14*220,4),np.uint8)
    for i in range(180):
        y,x=divmod(i,14);s[y*220:y*220+220,x*220:x*220+220]=rend(k,i/180*2*np.pi,g)
    cv2.imwrite('r_'+k+'.webp',s,[cv2.IMWRITE_WEBP_QUALITY,92])
g=mk(1000)
for k,p in dict(moon=.1,mars=.3,earth=-.4,neptune=0,saturn=0,jupiter=.35).items(): cv2.imwrite('h_'+k+'.png',rend(k,p,g))
# sun plasma, tileable-ish frame
n=fbm(7,301,6);m=fbm(16,307,4);c=ramp(n*.65+m*.35+.06,[(.34,'#b32600'),(.45,'#f25a00'),(.54,'#ff9d1a'),(.64,'#ffe27a'),(.75,'#fff8d8')])
cv2.imwrite('sun.jpg',cv2.resize(np.clip(c[180:520,350:1050],0,255).astype(np.uint8)[...,::-1],(1400,680),interpolation=cv2.INTER_CUBIC),[1,93])
TT['sun']=np.clip(c,0,255).astype(np.uint8);tilt['sun']=0
X,Y,Z,al,sh,sp=mk(900);cv2.imwrite('h_sun.png',rend('sun',.2,(X,Y,Z,al,.72+.36*Z,sp*0)))
