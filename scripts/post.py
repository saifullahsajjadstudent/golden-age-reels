"""Publish the next ready reel in queue.json to Instagram.
Works with tokens from either "API setup with Unified login" (new apps, graph.facebook.com)
or "API setup with Instagram login" (older apps, graph.instagram.com); it detects which.
Env: IG_TOKEN, MEDIA_BASE (e.g. https://you.github.io/repo), IG_API_VERSION (optional), DRY_RUN=1 to test."""
import json, os, sys, time, urllib.request, urllib.parse, urllib.error, datetime
V = os.environ.get('IG_API_VERSION', 'v26.0'); API = f'https://graph.facebook.com/{V}'
TOKEN = os.environ['IG_TOKEN']; BASE = os.environ['MEDIA_BASE'].rstrip('/'); DRY = os.environ.get('DRY_RUN') == '1'

def call(method, path, params=None, soft=False):
    data = urllib.parse.urlencode(params or {}).encode() if method == 'POST' else None
    url = API + path + ('' if method == 'POST' else '?' + urllib.parse.urlencode(params or {}))
    req = urllib.request.Request(url, data=data, method=method, headers={'Authorization': f'Bearer {TOKEN}'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        msg = f'Instagram API error on {path}: {e.code} {e.read().decode()[:500]}'
        if soft: return {'_error': msg}
        sys.exit(msg)

def live(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=30) as r: return r.status == 200
    except Exception: return False

q = json.load(open('queue.json'))
ready = [it for it in q['items'] if it['status'] == 'ready']
if not ready: sys.exit('Queue is empty: no reel is ready to post.')
item = next((it for it in ready if live(f"{BASE}/{it['n']:03d}.mp4")), None)
if not item: sys.exit(f'{len(ready)} reels are ready but none of their videos is live at {BASE} yet.')
n = item['n']; video = f'{BASE}/{n:03d}.mp4'; caption = open(f'captions/{n:03d}.txt', encoding='utf-8').read().strip()
acc = call('GET', '/me/assigned_instagram_accounts', {'fields': 'id,username'}, soft=True)
if acc.get('data'):
    uid, uname = acc['data'][0]['id'], acc['data'][0]['username']
else:  # Instagram Login token
    API = f'https://graph.instagram.com/{V}'
    me = call('GET', '/me', {'fields': 'user_id,username'}); uid, uname = me['user_id'], me['username']
me = {'username': uname}
print(f"Posting No. {n:03d} to @{me['username']} from {video}")
if DRY: print('DRY_RUN: stopping before upload.\n---\n' + caption); sys.exit(0)
cid = call('POST', f'/{uid}/media', {'media_type': 'REELS', 'video_url': video, 'caption': caption, 'share_to_feed': 'true'})['id']
for _ in range(90):  # up to 15 minutes of processing
    st = call('GET', f'/{cid}', {'fields': 'status_code,status'})
    if st.get('status_code') == 'FINISHED': break
    if st.get('status_code') in ('ERROR', 'EXPIRED'):
        item['status'] = 'failed'; item['error'] = st.get('status', '')
        json.dump(q, open('queue.json', 'w'), indent=1); sys.exit(f'Instagram could not process No. {n:03d}: {st}')
    time.sleep(10)
else: sys.exit('Timed out waiting for Instagram to process the video.')
mid = call('POST', f'/{uid}/media_publish', {'creation_id': cid})['id']
item.update(status='posted', media_id=mid, posted_at=datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%MZ'))
json.dump(q, open('queue.json', 'w'), indent=1)
left = sum(it['status'] == 'ready' for it in q['items'])
print(f'Published No. {n:03d} (media {mid}). {left} reels left in the queue.')
if left < 3: print('::warning::Fewer than 3 reels left in the queue.')
