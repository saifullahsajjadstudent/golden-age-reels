#!/bin/sh
# One-time setup on a fresh machine: Python packages, fonts and the Kokoro voice model.
set -e; cd "$(dirname "$0")"
pip install -q --break-system-packages kokoro-onnx==0.6.1 soundfile scipy numpy pillow playwright 2>/dev/null || pip install -q kokoro-onnx soundfile scipy numpy pillow playwright
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
[ -x /usr/bin/google-chrome ] || [ -x /usr/bin/chromium ] || python3 -m playwright install --with-deps chromium
mkdir -p ~/.fonts && cp pipeline/fonts/* ~/.fonts/ && fc-cache -f >/dev/null 2>&1 || true
./get_voice.sh
echo setup done
