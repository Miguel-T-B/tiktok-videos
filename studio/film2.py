import sys,base64,subprocess,threading,http.server,functools,os,cv2,numpy as np
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='.'));threading.Thread(target=s.serve_forever,daemon=True).start()
n=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{s.server_port}/v{n}.html');print(n,g.evaluate('ready'));D=g.evaluate('DUR')
    J=lambda T:base64.b64decode(g.evaluate('T=>frame(T)',T))
    if len(sys.argv)>2:
        I=[cv2.resize(cv2.imdecode(np.frombuffer(J(float(T)),np.uint8),1),(360,640) if g.evaluate('c.height>c.width') else (640,360),interpolation=cv2.INTER_AREA) for T in sys.argv[2:]];cv2.imwrite(f'c{n}.jpg',np.hstack(I))
    else:
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f mjpeg -framerate 30 -i - -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -color_range tv -vf scale=in_range=pc:out_range=tv tmp{n}.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(round(D*30)): f.stdin.write(J(i/30))
        f.stdin.close();assert f.wait()==0;os.rename(f'tmp{n}.mp4',f'silent{n}.mp4')
    b.close()
