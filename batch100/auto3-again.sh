#!/bin/bash
# When auto3 ends with some voices not transcribed (free quota used up), wait and run it again for the same episodes. Max 8 rounds.
cd /c/Users/rauna/Code/shorts3d; EPS="$*"
for r in 1 2 3 4 5 6 7 8; do
  while ps -ef | grep -q "[a]uto3.sh"; do sleep 60; done
  [ -f batch100/STOP ] && exit; left=""
  for e in $EPS; do C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; grep -q "^$C=" batch100/queue.txt || { left="$left $e"; [ -s src/words-$e.json ] || rm -f out/autofail/$e out/autofail/.n-$e; }; done
  [ -z "$left" ] && { echo "ALL-EXTRAS-QUEUED $(date '+%d %H:%M')" >> out/auto.log; exit; }
  [ $r -gt 1 ] && sleep 900; bash batch100/auto3.sh $left; done
