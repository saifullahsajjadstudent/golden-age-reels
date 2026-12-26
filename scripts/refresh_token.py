"""Refresh the 60-day Instagram token and print the new one (the workflow stores it back as the IG_TOKEN secret)."""
import json, os, urllib.request, urllib.parse
u = 'https://graph.instagram.com/refresh_access_token?' + urllib.parse.urlencode({'grant_type': 'ig_refresh_token', 'access_token': os.environ['IG_TOKEN']})
try:
    d = json.load(urllib.request.urlopen(u, timeout=60))
except Exception as e:  # Unified login (system user) tokens are not refreshed this way
    print('No refresh needed or possible for this token type:', e); open(os.environ['GITHUB_OUTPUT'], 'a').write('token=\n'); raise SystemExit(0)
print(f"::add-mask::{d['access_token']}"); open(os.environ['GITHUB_OUTPUT'], 'a').write(f"token={d['access_token']}\n")
print('Token refreshed, valid for', d.get('expires_in', 0) // 86400, 'days')
