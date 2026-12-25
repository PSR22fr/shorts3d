#!/bin/bash
# bash batch100/lanes.sh ep1 ep2 ... : waits (max 3 h) until every named episode is queued or failed, then starts the 4 render lanes if they are not running
cd /c/Users/rauna/Code/shorts3d
for i in $(seq 360); do left=""; for e in "$@"; do C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; grep -q "^$C=" batch100/queue.txt || [ -f out/autofail/$e ] || left="$left $e"; done; [ -z "$left" ] && break; [ -f batch100/STOP ] && exit; sleep 30; done
echo "still missing:${left:- none}"; ls out/autofail
if mkdir out/lanes.lock 2>/dev/null; then sleep 60; for n in "" 2 3 4; do nohup bash batch100/runq$n.sh >/dev/null 2>&1 & done; echo "LANES STARTED $(date +%H:%M)"; else echo "lanes already running"; fi
