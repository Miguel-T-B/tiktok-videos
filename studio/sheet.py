"""Contact sheets for a long video, 12 stills each. Usage: sheet.py N [fraction of each shot, default .65] [key ...] -> sheetN_0.jpg, ... (order printed)."""
import sys,subprocess,json,re,os
from concurrent.futures import ThreadPoolExecutor as P
N=sys.argv[1];f=float(sys.argv[2]) if len(sys.argv)>2 else .65;keys=sys.argv[3:]
C=re.findall(r"\[(\d+),'(\w+)'\]",re.search(r"const CUTS=(.*?);\n",open(f'v{N}.js').read(),re.S)[1]);S=json.load(open(f'st{N}.json'));V=json.load(open(f'vo{N}.json'))
t=[S[int(i)] for i,_ in C]+[V[-1][1]+3];L=[(k,round(t[i]+(t[i+1]-t[i])*f,2)) for i,(_,k) in enumerate(C) if not keys or k in keys]
def go(j):
    b=L[j*12:j*12+12];d=f'/tmp/sh{j}';subprocess.run(f'rm -rf {d};mkdir {d};ln -s {os.getcwd()}/* {d}/;rm -f {d}/c{N}.jpg',shell=True)
    o=subprocess.run(['python3',f'film3.py',N]+[str(x) for _,x in b],cwd=d,capture_output=True,text=True);os.replace(f'{d}/c{N}.jpg',f'sheet{N}_{j}.jpg');return j,b,o.stdout[-600:]+o.stderr[-600:]
with P(2) as e:
    for r in e.map(go,range((len(L)+11)//12)):print(*r)
