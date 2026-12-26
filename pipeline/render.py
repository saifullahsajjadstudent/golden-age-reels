# Render out/epN.html + tts/out/epN.wav to ../media/NNN.mp4.  Usage: python3 render.py N [FPS]
import sys,os,asyncio,base64,subprocess,json,time
from playwright.async_api import async_playwright
from browser import launch_args
D=os.path.dirname(os.path.abspath(__file__));os.chdir(D)
n=int(sys.argv[1]);FPS=int(sys.argv[2]) if len(sys.argv)>2 else 60
total=json.load(open(f'tts/out/ep{n}_timing.json'))['total'];nf=int(total*FPS)
os.makedirs('../media',exist_ok=True);outp=f'../media/{n:03d}.mp4'
cmd=['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',f'tts/out/ep{n}.wav',
     '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-profile:v','high','-r',str(FPS),
     '-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',outp]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**launch_args());pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file://{D}/out/ep{n}.html?render=1');await pg.wait_for_function("document.title==='READY'",timeout=15000)
        ff=subprocess.Popen(cmd,stdin=subprocess.PIPE);t0=time.time()
        for i in range(nf):
            d=await pg.evaluate(f"window.__frame({i/FPS})");ff.stdin.write(base64.b64decode(d.split(',',1)[1]))
            if i%600==0:print(n,i,nf,round(time.time()-t0,1),flush=True)
        ff.stdin.close();ff.wait();await b.close();print('done',outp,round(time.time()-t0,1))
asyncio.run(main())
