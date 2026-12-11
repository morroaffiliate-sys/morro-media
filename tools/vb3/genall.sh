#!/bin/bash
cd /tmp/vb3
for id in $(python3 -c "import json;print(' '.join(json.load(open('scripts.json'))))"); do
  d=/tmp/v_$id; mkdir -p $d; cd $d
  if [ -f words.json ]; then cd /tmp/vb3; continue; fi
  python3 -c "import json;open('script.txt','w').write(json.load(open('/tmp/vb3/scripts.json'))['$id'])"
  for try in 1 2 3; do python3 /tmp/v_attack/gen.py > gen.log 2>&1 && break; sleep 20; done
  python3 /tmp/vbuild/asm2.py > asm.log 2>&1
  echo "$id $(python3 -c "import json;w=json.load(open('words.json'));print(round(w[-1][0],1))" 2>&1)"
  cd /tmp/vb3
done
echo ALLDONE
