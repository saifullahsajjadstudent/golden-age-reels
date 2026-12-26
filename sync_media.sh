#!/bin/sh
# Rebuild the 'media' branch (served by GitHub Pages) as one commit holding only the videos still waiting to post.
set -e; cd "$(dirname "$0")"; ROOT=$(pwd); T=$(mktemp -d)
git fetch -q origin media 2>/dev/null && git --work-tree="$T" checkout -q origin/media -- . 2>/dev/null || true
git reset -q
cp media/*.mp4 "$T"/ 2>/dev/null || true
python3 - "$T" <<'PY'
import json,os,sys
T=sys.argv[1];keep={f"{it['n']:03d}.mp4" for it in json.load(open('queue.json'))['items'] if it['status']!='posted'}
for f in os.listdir(T):
    if f.endswith('.mp4') and f not in keep: os.remove(os.path.join(T,f))
print('media branch will hold:',sorted(f for f in os.listdir(T) if f.endswith('.mp4')))
PY
touch "$T/.nojekyll"; echo '<!doctype html><title>media</title>' > "$T/index.html"
cd "$T"; git init -q -b media; git add -A; git -c user.name=reel-bot -c user.email=reel-bot@users.noreply.github.com commit -qm "Media queue $(date -u +%F)"
git push -qf "$(cd "$ROOT" && git remote get-url origin)" media; cd "$ROOT"; rm -rf "$T"; echo media synced
