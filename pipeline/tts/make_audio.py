import os
os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs("out", exist_ok=True)
import sys, json, re, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter, resample_poly
from kokoro_onnx import Kokoro
from scripts import EPISODES, PRON, VOICE, LANG, SPEED

SR = 48000
GAP_SENT, GAP_SEG, GAP_SCENE = .16, .30, .42
SCENE_START = {'person', 'problem', 's1', 'legacy', 'cta'}
TAIL = 1.35

def spoken(text):
    out = []
    for tok in text.split(' '):
        if tok in PRON: out.append(PRON[tok]); continue
        core = tok.rstrip('.,?!:;'); tail = tok[len(core):]
        out.append(PRON.get(core, core) + tail)
    return ' '.join(out)

def trim(x, thr=.012):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0: return x
    a = max(0, idx[0] - int(.03 * SR)); b = min(len(x), idx[-1] + int(.06 * SR))
    return x[a:b]

def bp(x, lo, hi, order=2):
    b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], btype='band'); return lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = butter(order, f / (SR / 2)); return lfilter(b, a, x)

def ks(freq, dur, rng, bright=.5):
    N = int(SR / freq); n = int(dur * SR)
    y = np.zeros(n + N + 1); y[:N + 1] = lp(rng.uniform(-1, 1, N + 1), 2000 + 4000 * bright)
    pos = N + 1
    while pos < n + N + 1:
        L = min(N, n + N + 1 - pos)
        y[pos:pos + L] = .5 * (y[pos - N:pos - N + L] + y[pos - N - 1:pos - N - 1 + L]) * .996
        pos += L
    return y[N:N + n] * np.exp(-np.linspace(0, 6, n))

def music(total, scene_starts, step_starts, seed):
    rng = np.random.default_rng(seed); n = int(total * SR); t = np.arange(n) / SR
    drone = np.zeros(n)
    for f, g in [(73.42, .5), (73.6, .35), (110.0, .25), (146.83, .2), (220.0, .07)]:
        drone += g * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (.75 + .25 * np.sin(2 * np.pi * .07 * t + rng.uniform(0, 6)))
    drone = lp(drone, 900) * .22
    scale = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33]
    beat = 60 / 96
    pl = np.zeros(n); idx = 4
    for k in range(int(total / (beat / 2))):
        st = k * beat / 2
        if st > total - 2: break
        if rng.random() < (.75 if k % 2 == 0 else .35):
            idx = int(np.clip(idx + rng.choice([-2, -1, -1, 1, 1, 2, 0]), 0, 7))
            f = scale[idx] * (.5 if rng.random() < .25 else 1)
            note = ks(f, 1.6, rng, rng.uniform(.3, .7)) * rng.uniform(.5, 1.0)
            a = int(st * SR); b = min(n, a + len(note)); pl[a:b] += note[:b - a]
    pl *= .16
    perc = np.zeros(n)
    for k in range(int(total / beat)):
        st = k * beat
        if st > total - 1.6: break
        a = int(st * SR)
        if k % 4 in (0, 2):
            m = int(.35 * SR); tt = np.arange(m) / SR
            dum = np.sin(2 * np.pi * (55 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)
            perc[a:a + m] += dum[:max(0, min(m, n - a))] * (.55 if k % 4 == 0 else .35)
        if k % 2 == 1 or rng.random() < .3:
            m = int(.09 * SR); a2 = a + (int(beat / 2 * SR) if k % 2 == 0 else 0)
            if a2 + m < n:
                tek = bp(rng.uniform(-1, 1, m), 2500, 7000) * np.exp(-np.linspace(0, 10, m))
                perc[a2:a2 + m] += tek * .25
    perc *= .5
    sfx = np.zeros(n)
    m = int(1.4 * SR); tt = np.arange(m) / SR
    boom = np.sin(2 * np.pi * (40 + 50 * np.exp(-tt * 8)) * tt) * np.exp(-tt * 3.2)
    shim = bp(rng.uniform(-1, 1, m), 4000, 11000) * np.exp(-tt * 2.5) * .25
    sfx[:m] += (boom * .9 + shim)[:n]
    for st in scene_starts:
        m = int(.6 * SR); a = int((st - .45) * SR)
        if a < 0 or a + m > n: continue
        noise = rng.uniform(-1, 1, m); env = np.sin(np.linspace(0, np.pi, m)) ** 2
        w = bp(noise, 700, 5000) * (1 + np.linspace(-.5, .5, m))
        sfx[a:a + m] += w * env * .35
    for st in step_starts:
        m = int(.5 * SR); a = int(st * SR); tt = np.arange(m) / SR
        if a + m > n: continue
        ding = (np.sin(2 * np.pi * 1174.66 * tt) + .4 * np.sin(2 * np.pi * 1760 * tt)) * np.exp(-tt * 9)
        sfx[a:a + m] += ding * .12
    fade = np.ones(n); fo = int(1.6 * SR); fade[-fo:] = np.linspace(1, 0, fo) ** 2
    return drone * fade, (pl + perc) * fade, sfx

def build(ep):
    E = EPISODES[ep]; k = Kokoro('kokoro.onnx', 'voices.bin')
    vo = []; t = .3; segs = []
    for si, (sid, sentences) in enumerate(E['segs']):
        if si > 0: t += GAP_SCENE if sid in SCENE_START else GAP_SEG
        seg = {'id': sid, 'start': round(t, 3), 'words': []}
        for j, sent in enumerate(sentences):
            if j > 0: t += GAP_SENT
            audio, sr = k.create(spoken(sent), voice=VOICE, speed=SPEED, lang=LANG)
            audio = trim(np.asarray(audio, dtype=np.float64))
            rate = len(sent.split()) / max(.01, len(audio) / sr)
            if not np.isfinite(audio).all() or len(audio) < .25 * sr or not .8 < rate < 7:
                raise SystemExit(f'ep{ep} {sid}: bad narration for "{sent}" ({len(audio)/sr:.2f}s, {rate:.1f} words/s)')
            audio = resample_poly(audio, SR, sr)
            dur = len(audio) / SR
            vo.append((t, audio))
            toks = sent.split(' ')
            wts = np.array([len(re.sub(r'[^\w]', '', spoken(w))) + 2.0 for w in toks])
            edges = np.concatenate([[0], np.cumsum(wts)]) / wts.sum() * dur
            for w, a, b in zip(toks, edges[:-1], edges[1:]):
                seg['words'].append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3)})
            t += dur
        seg['end'] = round(t, 3); segs.append(seg)
    total = round(t + TAIL, 3)
    n = int(total * SR); voice = np.zeros(n)
    for st, a in vo:
        i = int(st * SR); voice[i:i + len(a)] += a[:n - i]
    voice = voice / (np.abs(voice).max() + 1e-9) * .9
    by = {s['id']: s for s in segs}
    scene_starts = [by[s]['start'] for s in ['person', 'problem', 's1', 'legacy', 'cta']]
    step_starts = [by[s]['start'] for s in ['s2', 's3', 's4']]
    drone, mus, sfx = music(total, scene_starts, step_starts, ep * 7)
    env = lp(np.abs(voice), 6, 1); env = env / (env.max() + 1e-9)
    duck = 1 - .55 * np.clip(env * 3, 0, 1)
    mix = voice + (drone + mus) * duck * .9 + sfx * .8
    mix = mix / (np.abs(mix).max() + 1e-9) * .95
    sf.write(f'out/ep{ep}.wav', mix.astype(np.float32), SR)
    json.dump({'total': total, 'segs': segs, 'hookTitle': E['hookTitle']}, open(f'out/ep{ep}_timing.json', 'w'))
    print(ep, 'total', total)

if __name__ == '__main__':
    import os; os.makedirs('out', exist_ok=True)
    for e in sys.argv[1:]: build(int(e))
