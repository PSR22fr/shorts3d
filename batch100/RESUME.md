# START HERE (written Dec 25 2026, 15:00)
Job: 185 Shorts (After Dark Animated) + 6 films (Cover Stories), then schedule them. Details and history: PLAN.md, newest lines last.

## See where it stands (run this first)
    bash batch100/status.sh

## What to do for each thing that is missing
- **Short has no voice**: `gh workflow run voice.yml -f groups='["name"]' -f engine=full -f voice=man-e -f tag=voices-man-e`
- **Short has a voice, not in queue.txt**: `nohup bash batch100/chain.sh name1 name2 > out/chainX.log 2>&1 &` (words, mix, push, queue). One chain at a time.
- **In queue.txt, no video**: render lanes must run (`ps -ef | grep runq`; start with `nohup bash batch100/runq.sh &`, also runq2-4). Failed one: delete `out/tried/<Comp>`.
- **New finals to look at**: `python out/_new.py` -> out/_p0-3.jpg; then `python batch100/verify.py`.
- **Black Sabbath film**: `cd ../cover-stories/episodes/kit3d && bash finish.sh black-sabbath 3.0,8.6` (skips rendered chapters). Then read film/out/checks.txt, look at film/out/sheet-0..3.jpg and thumb-1/2.jpg, fill LENGTH_LOUDNESS in episodes/black-sabbath/upload_plan.md.
- **Small copies (<10 MB)**: release `small-copies`; new ones: `gh workflow run small.yml -f list="render-NN:Comp ..."` (NN = the release whose short.mp4 has the same size as the local final).
- **Titles/captions that were improved**: batch100/overrides.json (package.py uses it)
- **Final look by agents**: out/qa/result1-3.md
- **Calendar**: `python batch100/package.py && python batch100/calplan.py` (old dates stay, new Shorts go on the end).

- **Picture fixes (R, S, T in src/artR/S/T.ts)**: when src/ shows uncommitted ep files: `node tools/check.mjs <ep>`, commit, push, `rm out/tried/<Comp>` to render again. List: PLAN.md 15:10 and 15:08.
- **Corrected lines being re-recorded**: out/revoice.log (batch100/revoice.sh). Asparagus and honey still to do, see PLAN.md 15:25.
- **Led Zeppelin line fix**: `bash episodes/kit3d/fixzep.sh` in cover-stories; done when it prints FIX-DONE.
- **After a Short was rendered again**: delete its old small copy (`gh release delete-asset small-copies <Comp>.mp4 -y`, and the file in plans/batch100-after-dark/small) and make a new one.
- **Wave 6 (extra)**: names in batch100/wave6.txt. Not approved for upload.

## Scheduling the uploads (only when all 185 + 6 are finished and checked)
The user approved it on Dec 25: "yes open chrome and schedule them, do tiktok too". Visible Chrome for this batch only. One agent.
- Shorts: ../studio-uploader/plans/batch100-after-dark/calendar.json (date, time = YouTube, tiktok_time = TikTok @afterdarkanimatedtv, an hour earlier, in rounds because TikTok only goes some days ahead).
- Films, Fridays, Cover Stories only: Jan 15 Animals, Jan 22 Unknown Pleasures, Jan 29 Marvin Gaye, Feb 5 Led Zeppelin IV, Feb 12 Black Sabbath, Feb 19 Who's Next. Text in each episodes/<ep>/upload_plan.md.
- The user must: log in to TikTok, pick the 6 film files, type any password. Never type a password.
- Check the channel name before every upload. Look at Studio's list first and after any stop, so nothing goes up twice. Altered content = yes, not made for kids.
- Black Sabbath: search again that the raffle prize is still unclaimed. Marvin Gaye: drop the ICA Miami line after Apr 11 2027.
