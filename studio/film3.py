# film2.py for long videos. Stills: film3.py N t1 t2 ... -> cN.jpg contact sheet. Section: film3.py N --part i n -> partN_i.mp4 (frames split evenly).
import sys,base64,subprocess,threading,http.server,functools,os,cv2,numpy as np
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='.'));threading.Thread(target=s.serve_forever,daemon=True).start()
n=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();err=[];g.on('pageerror',lambda e:(err.append(1),print('ERR',e)));g.goto(f'http://127.0.0.1:{s.server_port}/v{n}.html');print(n,g.evaluate('ready'),flush=True);D=g.evaluate('DUR')
    J=lambda T:base64.b64decode(g.evaluate('T=>{const r=frame(T);if(typeof gl!="undefined"&&gl.isContextLost())throw Error("3D context lost at "+T);return r}',T))
    if sys.argv[2]=='--part':
        i,k=int(sys.argv[3]),int(sys.argv[4]);F=round(D*30);r=range(F*i//k,F*(i+1)//k);o=f'part{n}_{i}.mp4'
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f mjpeg -framerate 30 -i - -c:v libx264 -crf 18 -preset veryfast -threads 1 -g 60 -pix_fmt yuv420p -color_range tv -vf scale=in_range=pc:out_range=tv tmp_{o}'.split(),stdin=subprocess.PIPE)
        for q in r:f.stdin.write(J(q/30))
        f.stdin.close();assert f.wait()==0 and not err;os.rename('tmp_'+o,o);print('done',o,len(r))
    else:
        I=[]
        for T in sys.argv[2:]:
            try:im=cv2.resize(cv2.imdecode(np.frombuffer(J(float(T)),np.uint8),1),(640,360),interpolation=cv2.INTER_AREA)
            except Exception as e:print(T,str(e)[:300]);im=np.zeros((360,640,3),np.uint8)
            cv2.putText(im,T,(6,20),0,.6,(0,255,255),2);I.append(im)
        while len(I)%3:I.append(np.zeros_like(I[0]))
        cv2.imwrite(f'c{n}.jpg',np.vstack([np.hstack(I[j:j+3]) for j in range(0,len(I),3)]))
    b.close()
