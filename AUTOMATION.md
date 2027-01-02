# Daily reel generator (instructions for the scheduled Claude run)

Goal: keep at least 9 reels in `queue.json` with status `ready` (3 days of posts at 3 a day).
Each run makes up to 3 new episodes, so the queue never runs dry.

## Steps
1. `./setup.sh`. Count `ready` items in `queue.json`. If 9 or more are ready, stop and report "queue full".
2. Take the next topics marked `[ ]` in `topics.md`, in order. Make as many as needed to reach 9 ready, at most 3 this run.
3. For each topic, research it on the web before writing anything. Skip the topic (mark it `[skip]` with a reason) if
   you cannot find 2 reliable sources (academic papers, museum or university pages, encyclopaedias such as Iranica or
   MacTutor, NLM). Never rely on listicles or "Muslim inventions" viral posts as a source.
4. Episode number N = highest existing episode + 1. Write:
   - `pipeline/tts/episodes/NNN.json`: voiceover in the same shape as episodes 16 to 30 in `pipeline/tts/scripts.py`
     (segments hook, person, problem, s1, s2, s3, s4, legacy, cta). Add spoken forms for names and years to `pron`.
   - `pipeline/epN.js`: CONFIG plus EP drawing module. Copy the structure of `pipeline/ep16.js` to `ep30.js`.
   - `captions/NNN.txt`: same format as `captions/030.txt`: hook line + emoji, 2 short paragraphs, the hedge if any,
     `📚 Source: ...`, `Follow for No. NNN+1 👇`, 8 hashtags ending `#islamicgoldenage #history #historyfacts`.
5. `./make_reel.sh N ...`, then open every `pipeline/out/sheetN.png` with the Read tool and fix anything clipped,
   overlapping or unreadable. Re-run until clean. Then `./make_reel.sh render N ...` (about 2 to 5 minutes each).
6. Check each video: `ffprobe` duration 35 to 60 s, file exists in `media/NNN.mp4`.
7. Append `{"n": N, "status": "ready"}` to `queue.json`, mark the topic `[x] NNN` in `topics.md`, set the previous
   episode's `nextTeaser` only if it has not been posted yet.
8. `git pull --rebase`, commit (`Add reels NNN-NNN`), `git push`, then `./sync_media.sh`.
9. Report: which reels were added, their sources, anything skipped and why.

## Accuracy rules (non-negotiable)
- Precise wording: "refined", "first known", "one of the earliest", "historians credit", "described". Never "invented"
  unless sources agree it was new. Say where an idea came from (India, Greece, Persia, China) when it did.
- Always: inventor name + century + city, before vs after, 2 real sources in CONFIG.sources and the caption.
- Stories from late sources (written centuries after) are told as stories ("reportedly", "the story goes").
- No politics, no preaching, no religious debate. No real-person photos. No em dashes anywhere.
- When in doubt, skip the topic. A missing day is better than a wrong reel.

## Engine notes
- Diagram area for drawInvention is centred at (0,0), about ±440 x and ±380 y. Hook objects stay within ±290.
- Helpers live in `pipeline/common.js` as `HX` (not `H`, which the engine uses). Engine helpers are on `K`
  (rr, parchment, scribble, shadow, steel, brass, label, text, callout, arrow, glow, radial, rng, star8; fonts K.F.pf/cg/in/ar/cz).
- `K.label`/`K.callout` align: 'left' means text runs to the right of x; 'right' means it runs to the left.
- Legacy map spans lon -12 to 62, lat 8 to 56. Use `insetLeft:1` in CONFIG. Labels near the top need dy:40,
  near the right edge align:'right'. Keep at most 4 cities.
- `outroLine` is 'Which invention should be No. NNN?' using the next number; `nextTeaser` is the next topic's name.

## Lessons from episodes 31 to 42 (use these as the visual standard)
- Copy the style of `ep31.js` to `ep42.js`, not the older ones: full illustrated scenes (landscape, people, cutaways) using `SX` in
  `pipeline/common_x.js` (sky, dunes, walker, quadrant, globe with real coastlines, num, tag), loaded automatically from episode 31.
- `lon0` in CONFIG shifts the map: default -12 to 62 E; `lon0:10` covers 10 to 84 E for Samarkand, Merv, Ghazni and so on.
- Put text on pictures with `SX.tag` (dark pill), never bare `K.label` over a light background.
- In the problem scene keep tags above y 320, since the camera zoom pushes lower ones out of frame.
- `get_voice.sh` installs the full-precision voice model. Do not use the fp16 one: it returns silence for some sentences.
  `make_audio.py` now stops if a line comes out empty or at an impossible speed.
