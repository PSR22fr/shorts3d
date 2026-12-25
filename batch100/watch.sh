#!/bin/bash
# watch.sh N : returns when N more Shorts are finished, a render gives up, everything queued is done, or nothing finished for 50 min
cd /c/Users/rauna/Code/shorts3d; c(){ ls out/final-*.jpg | wc -l; }; f(){ cat out/batch100*.log | grep -c "^FAILED"; }
s=$(c); f0=$(f); last=$s; q=0
while :; do sleep 60; n=$(c); [ $n -ge $((s+$1)) ] && break; [ $(f) -gt $f0 ] && { echo FAILURE; break; }
  if [ $n = $last ]; then q=$((q+1)); [ $q -ge 50 ] && { echo STALLED; break; }; else q=0; last=$n; fi
  python batch100/package.py 2>/dev/null | head -1 | awk '{exit !($1==$3)}' && { echo ALL; break; }; done
date +%H:%M; python batch100/package.py | head -1; python batch100/verify.py; cat out/batch100*.log | grep "^FAILED" | sort | uniq -c; ls -t out/final-*.jpg | head -$(( $(c)-s )) | xargs -n1 basename | tr '\n' ' '
grep -cE "QUEUED 25" out/auto.log; ls -A out/autofail; tail -1 out/auto.log
