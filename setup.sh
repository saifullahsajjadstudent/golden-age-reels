#!/bin/sh
# One-time setup on a fresh machine: Python packages, fonts and the Kokoro voice model.
set -e; cd "$(dirname "$0")"
pip install -q --break-system-packages kokoro-onnx==0.6.1 soundfile scipy numpy pillow playwright 2>/dev/null || pip install -q kokoro-onnx soundfile scipy numpy pillow playwright
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
[ -x /usr/bin/google-chrome ] || [ -x /usr/bin/chromium ] || python3 -m playwright install --with-deps chromium
mkdir -p ~/.fonts && cp pipeline/fonts/* ~/.fonts/ && fc-cache -f >/dev/null 2>&1 || true
cd pipeline/tts
[ -f kokoro.onnx ] || curl -sSL -o kokoro.onnx https://github.com/thewh1teagl/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
[ -f voices.bin ] || curl -sSL -o voices.bin https://github.com/thewh1teagl/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
echo setup done
