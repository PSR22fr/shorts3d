#!/bin/bash
# until.sh N : returns when N Shorts are finished in total, a new render/voice gives up, or nothing changed for 75 min
cd /c/Users/rauna/Code/shorts3d; c(){ python batch100/package.py 2>/dev/null | head -1 | awk '{print $3}'; }; f(){ echo $(( $(cat out/batch100*.log | grep -c "^FAILED") + $(ls out/autofail | wc -l) )); }
f0=$(f); last=$(c); q=0; while :; do sleep 60; n=$(c); [ "${n:-0}" -ge $1 ] && { echo REACHED; break; }; [ $(f) -gt $f0 ] && { echo FAILURE; ls out/autofail; cat out/batch100*.log | grep "^FAILED" | tail -2; break; }
  if [ "$n" = "$last" ]; then q=$((q+1)); [ $q -ge 75 ] && { echo STALLED; break; }; else q=0; last=$n; fi; done
date +%H:%M; python batch100/package.py | head -1; python batch100/verify.py | tail -3; tail -2 out/auto.log
