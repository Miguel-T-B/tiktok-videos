src=open('sprites2.py').read();exec(src[:src.index('g=mk(220)')])
g=mk(600)
for k,p in dict(uranus=0,pluto=.12,venus=0,mercury=0).items(): cv2.imwrite('h_'+k+'.png',rend(k,p,g))
g=mk(400)
for k in ['jupiter','venus']:
    s=np.zeros((10*400,12*400,4),np.uint8)
    for i in range(120):
        y,x=divmod(i,12);s[y*400:y*400+400,x*400:x*400+400]=rend(k,i/120*2*np.pi,g)
    cv2.imwrite('r2_'+k+'.webp',s,[cv2.IMWRITE_WEBP_QUALITY,90])
