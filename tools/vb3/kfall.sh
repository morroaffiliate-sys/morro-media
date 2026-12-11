#!/bin/bash
cd /tmp/vb3
for n in "$@"; do python3 build.py $n >/dev/null && node --check $n/chk.js && python3 kf.py $n 2>&1 | grep -v agent-proxy | head -2 | sed "s/^/$n /" && python3 thumb.py $n >/dev/null; done
