#!/bin/sh
# Make reels: voiceover -> page -> frame check sheets.  Usage: ./make_reel.sh 31 32 33   then  ./make_reel.sh render 31 32 33
set -e; cd "$(dirname "$0")/pipeline"
if [ "$1" = render ]; then shift; for n in "$@"; do python3 render.py "$n" 60; done; exit; fi
python3 tts/make_audio.py "$@"; python3 build.py "$@"; python3 check.py "$@"
