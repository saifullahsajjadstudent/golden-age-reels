# Build out/epN.html from template + episode module + audio timing.  Usage: python3 build.py N [N...]
import sys,json,os
D=os.path.dirname(os.path.abspath(__file__));os.chdir(D);os.makedirs('out',exist_ok=True)
tpl=open('template2.html').read()
for n in [int(x) for x in sys.argv[1:]]:
    ep=(open('common.js').read()+'\n' if n>=16 else '')+(open('land110.js').read()+open('common_x.js').read()+'\n' if n>=31 else '')+open(f'ep{n}.js').read()
    tm=json.load(open(f'tts/out/ep{n}_timing.json'))
    out=tpl.replace('%%TITLE%%',f'1001 Inventions No. {n:03d}').replace('/*%%EPISODE%%*/',ep+'\nconst TIMING='+json.dumps(tm,ensure_ascii=False).replace('<','\\u003c')+';')
    open(f'out/ep{n}.html','w').write(out);print('built',n)
