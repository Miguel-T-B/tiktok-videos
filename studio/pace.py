"""Voice for a long video with room to breathe. Usage: python3 pace.py N -> voN.wav, voN.json (captions), stN.json (line starts).
linesN.txt as in say.py; a ~ at the end of a line asks for a long pause after it."""
import sys,json,numpy as np,soundfile as sf,say
N=sys.argv[1];L=[l.strip() for l in open(f'lines{N}.txt') if l.strip()];T=[l.rstrip('~ ') for l in L]
import os;P='/tmp/pace.txt';X='\n'.join(T)
if not(os.path.exists('/tmp/pace.json') and os.path.exists(P) and open(P).read()==X): # same words: only the pauses are set again
    open(P,'w').write(X);say.main(P,'/tmp/pace.wav')
a,sr=sf.read('/tmp/pace.wav');C=json.load(open('/tmp/pace.json'));W=[np.zeros(int(.15*sr))];n=len(W[0]);out=[];S=[];i=0
for l,t in zip(L,T):
    k=len(t.split('|'));c=C[i:i+k];i+=k;b=a[int(c[0][0]*sr):int(c[-1][1]*sr)];s=n/sr;S.append(round(s,3))
    out+=[[round(x-c[0][0]+s,3),round(y-c[0][0]+s,3),q] for x,y,q in c];g=int((.9 if l.endswith('~') else .29)*sr);W+=[b,np.zeros(g)];n+=len(b)+g
assert i==len(C)
sf.write(f'vo{N}.wav',np.concatenate(W),sr);json.dump(out,open(f'vo{N}.json','w'),ensure_ascii=False);json.dump(S,open(f'st{N}.json','w'));print(round(n/sr,1))
for j,(s,t) in enumerate(zip(S,T)):print(j,s,t.replace('|',' '))
