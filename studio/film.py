import sys,base64,subprocess,threading,http.server,functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(Q,directory='.'));threading.Thread(target=s.serve_forever,daemon=True).start()
DUR=23.6
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-proxy-server']);g=b.new_page();g.on('pageerror',lambda e:print(e));g.goto('http://127.0.0.1:8123/page.html');print(g.evaluate('ready'))
    if sys.argv[1]=='still':
        for T in sys.argv[2:]: open(f's_{T}.jpg','wb').write(base64.b64decode(g.evaluate('T=>frame(T)',float(T))))
    else:
        f=subprocess.Popen('ffmpeg -y -loglevel error -f mjpeg -framerate 30 -i - -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -color_range tv -vf scale=in_range=pc:out_range=tv tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(int(DUR*30)): f.stdin.write(base64.b64decode(g.evaluate('T=>frame(T)',i/30)))
        f.stdin.close();assert f.wait()==0
        import os;os.rename('tmp.mp4','silent.mp4')
    b.close()
