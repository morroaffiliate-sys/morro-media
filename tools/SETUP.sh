#!/bin/bash
# Restores the Morro video pipeline into /tmp (paths the scripts expect).
# Usage: bash tools/SETUP.sh <name>   -> creates /tmp/v_<name>/ with logos + gen.py
set -e
R=$(cd "$(dirname "$0")" && pwd)
mkdir -p /tmp/vbuild /tmp/ltf /tmp/mus /tmp/bn
cp $R/vbuild/* /tmp/vbuild/; cp $R/base/anim.html /tmp/ltf/; cp $R/logos/*.png /tmp/ltf/; cp $R/mus/* /tmp/mus/
pip install --break-system-packages -q playwright numpy pillow >/dev/null 2>&1 || true
if [ -n "$1" ]; then mkdir -p /tmp/v_$1; cp $R/logos/*.png /tmp/v_$1/; cp $R/vbuild/gen.py /tmp/v_$1/; fi
echo "ready. ElevenLabs key -> /tmp/bn/.key ; music mp3s -> /tmp/mus/ (from ~/Downloads/Musik Morro)"
