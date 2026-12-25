#!/bin/bash
# bash batch100/status.sh : one look at everything
cd "$(dirname "$0")/.."; python batch100/package.py | head -1; python batch100/verify.py | tail -1
python - <<'P'
import os,json
q=[l.split('=')[0] for l in open('batch100/queue.txt',encoding='utf8') if '=' in l]
print('queued, no video yet:',[c for c in q if not os.path.exists(f'out/final-{c}.jpg')])
W='coinsmell hairweather mirrorghost pourhot sheepshrink birthdaytwin coinflip paperfold shuffleplay slowline lightningzag moonside raindropbun roadpuddle treeshy'.split(); print('wave 5 not queued yet:',[w for w in W if w.capitalize() not in q])
c='../studio-uploader/plans/batch100-after-dark/calendar.json'; v=json.load(open(c,encoding='utf8'))['videos']; print('calendar:',len(v),v[0]['date'],'to',v[-1]['date'])
for e in ['animals','unknown-pleasures','led-zeppelin-iv','marvin-gaye-i-want-you','whos-next','black-sabbath']:
    import glob; f=glob.glob(f'../cover-stories/episodes/{e}/**/*-full.mp4',recursive=True); print('film',e,'DONE' if f else 'not finished')
P
echo "small copies: $(gh release view small-copies --json assets --jq '.assets|length')"; echo "failed voices/mixes: $(ls out/autofail | tr '\n' ' ')"; ps -ef | grep -E "runq|chain.sh|auto3|finish.sh" | grep -v grep | awk '{print $NF,$(NF-1)}' | tr '\n' ' '; echo; tail -2 out/auto.log
