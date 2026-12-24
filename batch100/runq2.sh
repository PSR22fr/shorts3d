#!/bin/bash
# Renders every line of batch100/queue.txt that has no finished file, one at a time. Lines can be added while it runs.
# Stops when a file batch100/STOP exists, or after a week with nothing new.
cd /c/Users/rauna/Code/shorts3d; mkdir -p out/tried; idle=0
while [ ! -f batch100/STOP ] && [ $idle -lt 10080 ]; do
  n=""; while IFS= read -r l; do [ -n "$l" ] || continue; c="${l%%=*}"; [ -f "out/tried/$c" ] && continue; ( set -C; : > "out/tried/$c" ) 2>/dev/null || continue; n="$l"; break; done < batch100/queue.txt
  if [ -z "$n" ]; then idle=$((idle+1)); sleep 60; continue; fi
  idle=0; bash tools/queue.sh "$n" >> out/batch100-lane2.log 2>&1
done; echo "RUNNER STOPPED" >> out/batch100-lane2.log
