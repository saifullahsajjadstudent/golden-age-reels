#!/bin/sh
# Fetch the Kokoro voice model (Apache-2.0) as data files from npm. The old GitHub release link is gone (404).
# Full precision on purpose: the half-precision (fp16) model silently returns no audio for some sentences.
set -e; cd "$(dirname "$0")/pipeline/tts"
WANT=8fbea51ea711f2af382e88c833d9e288c6dc82ce5e98421ea61c058ce21a34cb
VWANT=c4b235a4c1f2cd3b939fed08b899ce9385638b763f7b73a59616c4fc9bd6c9bc
if [ ! -f kokoro.onnx ] || [ "$(sha256sum kokoro.onnx | cut -d' ' -f1)" != "$WANT" ]; then
  T=$(mktemp -d); (cd "$T"; for p in a b c; do npm pack kokoro-fp32$p-shards@1.0.0 --silent --ignore-scripts >/dev/null; done; for f in *.tgz; do tar xzf "$f" --strip-components=1; done)
  : > kokoro.onnx; i=0; while [ $i -le 18 ]; do cat "$T/kokoro-fp32.part$i.bin" >> kokoro.onnx; i=$((i+1)); done; rm -rf "$T"
  [ "$(sha256sum kokoro.onnx | cut -d' ' -f1)" = "$WANT" ] || { echo "voice model checksum mismatch"; rm -f kokoro.onnx; exit 1; }
fi
if [ ! -f voices.bin ] || [ "$(wc -c < voices.bin)" -lt 100000 ]; then
  T=$(mktemp -d); (cd "$T"; npm pack kokoro-js@1.2.1 --silent --ignore-scripts >/dev/null; tar xzf *.tgz)
  [ "$(sha256sum "$T/package/voices/bm_george.bin" | cut -d' ' -f1)" = "$VWANT" ] || { echo "voice checksum mismatch"; exit 1; }
  python3 - "$T/package/voices" <<'PY'
import sys,glob,os,numpy as np
v={os.path.basename(f)[:-4]:np.fromfile(f,dtype=np.float32).reshape(-1,1,256) for f in glob.glob(sys.argv[1]+'/b*.bin')}
with open('voices.bin','wb') as f: np.savez(f,**v)
PY
  rm -rf "$T"
fi
echo voice ready
