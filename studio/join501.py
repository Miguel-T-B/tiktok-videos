# Splices the extra lines into the voice of v501 and gives the long video room to breathe (longer gaps, chapter pauses).
import json,numpy as np,soundfile as sf
def cut(n):
    a,sr=sf.read(n+'.wav');C=json.load(open(n+'.json'));L=[l.strip() for l in open('lines'+n[2:]+'.txt') if l.strip()];o=[];i=0
    for l in L:
        k=len(l.split('|'));c=C[i:i+k];o.append((l,a[int(c[0][0]*sr):int(c[-1][1]*sr)],[[x-c[0][0],y-c[0][0],s] for x,y,s in c]));i+=k
    assert i==len(C);return o,sr
A,sr=cut('vo501a');B,_=cut('vo501b')
for c in cut('vo501c')[0]:i=[k for k,v in enumerate(A) if v[0]==c[0]];assert len(i)==1,c[0];A[i[0]]=c # lines voiced again after the year fix in say.py
def after(s,b):
    i=[k for k,v in enumerate(A) if s in v[0].replace('|',' ')];assert len(i)==1,(s,i);A.insert(i[0]+1,b)
for s,b in zip(('^ten feet^','^stayed open.^','The view was','^drinking water.^'),B):after(s,b)
PAUSE=('very wrong','comes to ^you','basement','to ^court','Lift it','secret weapon','walls ^crack','damaged at all','six tons','walk underneath','twenty years','Problem solved','Oh ^no','seven inches','caught up','from the lake','Supreme Court','down there','over the sewer','genius')
t=.15;W=[np.zeros(int(.15*sr))];C=[];S=[]
for l,a,c in A:
    p=l.replace('|',' ');g=.24+(.5 if any(k in p for k in PAUSE) else 0);S.append(round(t,3));C+=[[round(x+t,3),round(y+t,3),s] for x,y,s in c];W+=[a,np.zeros(int(g*sr))];t+=(len(a)+int(g*sr))/sr
sf.write('vo501.wav',np.concatenate(W),sr);json.dump(C,open('vo501.json','w'),ensure_ascii=False);json.dump(S,open('st501.json','w'));open('lines501.txt','w').write('\n'.join(l for l,_,_ in A)+'\n')
print(round(t,1));[print(i,s,A[i][0].replace('|',' ')) for i,s in enumerate(S)]
