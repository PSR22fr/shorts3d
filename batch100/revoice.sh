#!/bin/bash
# revoice.sh ep... : re-record finished Shorts whose script.txt changed. Dispatch voice.yml first (after deleting the old asset). Waits its turn, then words -> check -> cues -> mix -> push -> render again.
cd /c/Users/rauna/Code/shorts3d; export PYTHONIOENCODING=utf8; L=out/revoice.log
for i in $(seq 240); do n=0; A=" $(gh release view voices-man-e --json assets --jq '.assets[].name' 2>/dev/null | tr '\r\n' '  ') "; for e in $*; do case "$A" in *" $e.wav "*) ;; *) n=1;; esac; done; [ $n = 0 ] && break; sleep 45; done   # wait for every voice before taking the lock, so ready work is never blocked
until mkdir out/chain.lock 2>/dev/null; do sleep 20; done; trap 'rmdir out/chain.lock' EXIT
while ps -ef | grep "batch100/auto3.sh" | grep -qv grep; do sleep 20; done
todo="$*"; for round in $(seq 80); do rest=""
  for e in $todo; do C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; rm -f out/cbox/$e.wav; timeout 90 gh release download voices-man-e -p "$e.wav" -D out/cbox --clobber >/dev/null 2>&1
    [ -s out/cbox/$e.wav ] || { rest="$rest $e"; continue; }
    rm -f src/words-$e.json; ffmpeg -y -v error -i out/cbox/$e.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.32:stop_threshold=-42dB,loudnorm=I=-16:TP=-1.5" -ar 48000 -ac 1 episodes/$e/voice.wav </dev/null
    bash batch100/voices.sh $e >> $L 2>&1; r=$(node tools/check.mjs $e 2>&1 | grep -E 'frames|rror' | head -1); case "$r" in *" ok") ;; *) echo "$e NEEDS-FIX $r" >> $L; continue;; esac
    python batch100/cues.py $e >> $L 2>&1 && python tools/mix.py $e >> $L 2>&1 || { echo "$e MIX-FAILED" >> $L; continue; }
    echo "$C $(date +%s)" >> batch100/redone.txt;     P="episodes/$e src/words-$e.json src/ep-$e.ts public/$C.m4a"; git add $P; git commit -qm "Corrected line and new voice: $e

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- $P; git push -q >> $L 2>&1 || { echo "$e PUSH-FAILED" >> $L; continue; }
    rm -f out/tried/$C out/final-$C.jpg; echo "$e REQUEUED $(date +%H:%M)" >> $L; done
  todo="$rest"; [ -z "$(echo $todo)" ] && break; sleep 45; done; echo "REVOICE-DONE left:$todo" >> $L
