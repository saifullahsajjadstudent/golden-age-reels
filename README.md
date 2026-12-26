# 1001 Inventions: automatic reels

- `pipeline/`: the reel engine (canvas template, episode modules, Kokoro voiceover, renderer).
- `queue.json` + `captions/`: what gets posted next. `media` branch (GitHub Pages) hosts the videos.
- `.github/workflows/post.yml`: posts the next reel at 07:47, 12:47 and 18:47 UTC.
- `.github/workflows/refresh-token.yml`: keeps the Instagram token alive (weekly).
- `AUTOMATION.md`: what the daily Claude run does to make 3 new reels.

To pause posting: Actions tab, "Post reel", "Disable workflow". To skip a reel: set its status to "skip" in queue.json.
