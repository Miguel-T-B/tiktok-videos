# Draws the thumbnail of v502 with its own 3D scene -> ../videos/Boston_Frozen_Railway_502.jpg (1280x720)
import base64,threading,http.server,functools,cv2,numpy as np
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='.'));threading.Thread(target=s.serve_forever,daemon=True).start()
J="""()=>{const T=3.3,hv=bump2(1.5,T);post=()=>{};x.setTransform(1,0,0,1,0,0);
gnd2(T,{k:'hot',fr:1,pipes:1,ri:.6,cold:1,hv,tr:0,junk:0,cam:()=>shot({e:[-1.1,1.1,8.6],t:[-.7,.95,0],f:44},{e:[-1.1,1.1,8.6],t:[-.7,.95,0],f:44},0),extra(){
train2(TX2(2)+.3,hv(TX2(2))+.3,-.1,T,2,{mood:'shock'});train2(TX2(5),hv(TX2(5))+.36,-14,T,5,{mood:'scared'});train2(TX2(0),hv(TX2(0))+.36,-11,T,4,{mood:'shock'});
R([2.0,.35,1.6],PZ2.shock(T),T,-.25,1.45);peng2([-4.55,.25,1.7],T,1.35,{ry:.35,flap:.8});}});end3();
x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,760,0,1080);g.addColorStop(0,'rgba(8,30,70,0)');g.addColorStop(1,'rgba(8,30,70,.75)');x.fillStyle=g;x.fillRect(0,760,1920,320);
txt('WHY FREEZE THIS?',960,1010,235,YE,{st:44,max:1800});return c.toDataURL('image/jpeg',.95).slice(23)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.goto(f'http://127.0.0.1:{s.server_port}/v502.html');g.evaluate('ready')
    im=cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate(J)),np.uint8),1);cv2.imwrite('../videos/Boston_Frozen_Railway_502.jpg',cv2.resize(im,(1280,720),interpolation=cv2.INTER_AREA),[1,92]);b.close()
