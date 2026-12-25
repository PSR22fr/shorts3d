#!/bin/bash
# redo.sh ep... : commits the picture fixes of these Shorts (with the art files), pushes, and puts them back in the render line. Refuses a Short that fails check.mjs.
cd /c/Users/rauna/Code/shorts3d; ok=""; ART="$ART"   # ART="src/artT.ts" bash batch100/redo.sh ...
for e in "$@"; do r=$(node tools/check.mjs $e 2>&1 | grep -E 'frames|rror' | head -1); case "$r" in *" ok") ok="$ok $e";; *) echo "NOT OK $e $r";; esac; done
[ -n "$ok" ] || exit 1; F="$(for e in $ok; do echo src/ep-$e.ts; done) $ART"; git add $F
git commit -qm "Picture fixes:$ok

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- $F
for i in 1 2 3 4 5; do git push -q && break; sleep 5; done; [ -z "$(git log origin/main..HEAD --oneline)" ] || { echo "PUSH FAILED"; exit 1; }
for e in $ok; do C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"; echo "$C $(date +%s)" >> batch100/redone.txt; rm -f out/tried/$C; done; echo "back in line:$ok"
