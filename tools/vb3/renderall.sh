#!/bin/bash
cd /tmp/vb3
printf "%s\n" "$@" | xargs -P2 -I{} sh -c 'python3 fin.py {} > {}/fin.log 2>&1; tail -1 {}/fin.log' >> renders.out 2>&1
echo BATCHDONE >> renders.out
