# Frame check: screenshots at key moments + contact sheet out/sheetN.png; prints JS errors.  Usage: python3 check.py N [N...]
import sys,os,asyncio,json
from playwright.async_api import async_playwright
from PIL import Image
from browser import launch_args
D=os.path.dirname(os.path.abspath(__file__));os.chdir(D);os.makedirs('out/shots',exist_ok=True)
def times(n):
    S={s['id']:s for s in json.load(open(f'tts/out/ep{n}_timing.json'))['segs']}
    return [.3,S['person']['start']+1.5,S['problem']['start']+2]+[S[k]['end']-.3 for k in ['s1','s2','s3','s4']]+[S['legacy']['end']-.3,S['cta']['start']+2.2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**launch_args())
        for n in [int(x) for x in sys.argv[1:]]:
            pg=await b.new_page(viewport={'width':1080,'height':1920});errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'fonts.g' not in m.text else None)
            fs=[]
            for t in times(n):
                await pg.goto(f'file://{D}/out/ep{n}.html?t={t:.1f}');await pg.wait_for_function("document.title==='READY'",timeout=10000)
                f=f'out/shots/e{n}_{t:05.1f}.png';await pg.locator('#reel').screenshot(path=f);fs.append(f)
            ims=[Image.open(f).resize((360,640)) for f in fs];S=Image.new('RGB',(4*360,3*640))
            for i,im in enumerate(ims):S.paste(im,((i%4)*360,(i//4)*640))
            S.save(f'out/sheet{n}.png');print(n,'errors:',[e for e in errs if 'net::' not in e][:5]);await pg.close()
        await b.close()
asyncio.run(main())
