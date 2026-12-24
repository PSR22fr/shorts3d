#!/bin/bash
# tools/queue.sh "Comp=File name" ... : render on GitHub one after another, download to out/final, check each file
cd "$(dirname "$0")/.."; mkdir -p out/final
for a in "$@"; do C="${a%%=*}"; F="out/final/${a#*=}.mp4"; ok=0
  for try in 1 2; do
    for w in $(seq 90); do mkdir out/dispatch.lock 2>/dev/null && break; sleep 3; done  # two lanes: one dispatch at a time, so run ids never mix
    B=$(gh run list -w render.yml -L 1 --json databaseId --jq '.[0].databaseId'); gh workflow run render.yml -f video=$C -f max_frames=0 >/dev/null; R=$B
    for i in $(seq 40); do sleep 5; R=$(gh run list -w render.yml -L 1 --json databaseId --jq '.[0].databaseId'); [ "$R" != "$B" ] && break; done
    rmdir out/dispatch.lock 2>/dev/null; [ "$R" != "$B" ] || { echo "$C dispatch not seen"; continue; }
    gh run watch $R -i 30 >/dev/null 2>&1; while [ "$(gh run view $R --json status --jq .status)" != completed ]; do sleep 30; done
    X=$(gh run view $R --json conclusion --jq .conclusion); N=$(gh run view $R --json number --jq .number); echo "$C run $R try $try: $X $(date +%H:%M)"
    if [ "$X" = success ]; then gh release download render-$N -p short.mp4 -O "$F" --clobber && ok=1 && break; else gh run view $R --log-failed 2>/dev/null | tail -8 | cut -c1-300; fi
  done
  [ $ok = 1 ] || { echo "FAILED $C"; continue; }
  ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$F"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")
  ffmpeg -v error -y -i "$F" -vf "fps=32/$D,scale=216:-1,tile=8x4" -frames:v 1 out/final-$C.jpg
  ffmpeg -hide_banner -nostats -i "$F" -vf "blackdetect=d=0.1,freezedetect=n=0.0005:d=0.5" -af ebur128=peak=true -f null - 2>&1 | grep -E 'black_start|freeze_start|I:  |Peak:' | tail -5
done; echo QUEUE-DONE
