#!/bin/bash
# bash team/preview.sh <ep> : 24 frames with estimated timings -> out/team/<ep>.jpg (waits its turn)
cd /c/Users/rauna/Code/shorts3d; e=$1; . team/lock.sh; mkdir -p out/team
node tools/check.mjs $e | head -3; [ -s out/est-$e.json ] || { echo "no timings: fix the check errors first"; exit 1; }
cp src/*.ts src/*.tsx out/pv/src/; cp out/est-$e.json out/pv/src/words-$e.json; C="$(echo ${e:0:1} | tr a-z A-Z)${e:1}"
echo "import $e from \"./ep-$e\"; export const BATCH = { $C: $e };" > out/pv/src/batch.ts
cd out/pv; D=out/t-$e-$(date +%s); D=$D N=${N:-24} timeout 170 node pv2.mjs $e 2>&1 | tail -3; python ../../team/sheet.py ../team/$e.jpg $D $e
