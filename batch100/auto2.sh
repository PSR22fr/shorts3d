#!/bin/bash
# Voices -> check -> sound cues -> mix -> register -> push -> render queue, for every episode of days 2-5 with no voice yet.
# Waits when the free voice quota is used up. Never uploads anything. Stop it with: touch batch100/STOP
cd /c/Users/rauna/Code/shorts3d; export PYTHONIOENCODING=utf8; L=out/auto.log; mkdir -p out/autofail; echo "AUTO2 (Chatterbox man-e) start $(date '+%d %H:%M')" >> $L
EPS="bananas spaghetti salty icefloat lemonface gumswallow eggcook scabitch stubtoe earwax eyebooger sunburn stalechips breadsmell $(python -c "
import sys;sys.path.insert(0,'batch100')
import day3,day4,day5
print(*day3.S,*day4.S,*day5.S)")"
prep() { e=$1; r=$(node tools/check.mjs $e 2>&1 | grep -E 'frames|rror' | head -1); case "$r" in *" ok") ;; *) echo "$e NEEDS-FIX $r" >> $L; touch out/autofail/$e; return;; esac
  C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; T=$(python -c "import sys;t=open('src/ep-$e.ts',encoding='utf8').readline()[3:].strip();print(' '.join(w[:1].upper()+w[1:] for w in t.split()).replace('?','').replace(':',''))")
  python batch100/cues.py $e >> $L 2>&1 && python tools/mix.py $e >> $L 2>&1 && [ -s public/$C.m4a ] || { echo "$e MIX-FAILED" >> $L; touch out/autofail/$e; return; }
  python batch100/register.py >> $L 2>&1; P="episodes/$e src/words-$e.json src/ep-$e.ts public/$C.m4a src/batch.ts src/index.tsx .github/workflows/render.yml"
  git add $P && git commit -qm "Voice and mix: $e

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- $P && git push -q >> $L 2>&1 || { echo "$e PUSH-FAILED" >> $L; touch out/autofail/$e; return; }
  grep -q "^$C=" batch100/queue.txt || echo "$C=$T" >> batch100/queue.txt; echo "$e QUEUED $(date '+%d %H:%M')" >> $L;
  [ "$(tail -1 out/batch100.log)" = "RUNNER STOPPED" ] && { nohup bash batch100/runq.sh >/dev/null 2>&1 & }; true; }
while [ ! -f batch100/STOP ]; do left=0
  for e in $EPS; do [ -f batch100/STOP ] && break; [ -f out/autofail/$e ] && continue; C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; grep -q "^$C=" batch100/queue.txt && continue; left=1
    if [ ! -s src/words-$e.json ]; then
      if [ ! -s episodes/$e/voice.wav ]; then mkdir -p out/cbox; [ -s out/cbox/$e.wav ] || timeout 90 gh release download voices-man-e -p "$e.wav" -D out/cbox --clobber >/dev/null 2>&1
        [ -s out/cbox/$e.wav ] || continue
        ffmpeg -y -v error -i out/cbox/$e.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.32:stop_threshold=-42dB,loudnorm=I=-16:TP=-1.5" -ar 48000 -ac 1 episodes/$e/voice.wav </dev/null || continue; fi
      bash batch100/voices.sh $e >> $L 2>&1
      [ -s src/words-$e.json ] || { n=$(( $(cat out/autofail/.n-$e 2>/dev/null || echo 0) + 1 )); echo $n > out/autofail/.n-$e; [ $n -ge 5 ] && { echo "$e GAVE-UP" >> $L; touch out/autofail/$e; }; continue; }; fi
    prep $e; done
  [ $left = 0 ] && break; sleep 90; done; echo "AUTO end $(date '+%d %H:%M')" >> $L
