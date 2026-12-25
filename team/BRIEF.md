# Team brief: high-quality science Shorts (After Dark, 3D paper-cutout style)

You make 5 finished Shorts: script, sources, animation, checked with your own eyes. Work in `C:\Users\rauna\Code\shorts3d` (Git Bash path `/c/Users/rauna/Code/shorts3d`).
Better than the last 100, which were good but often just "one object + a small icon". Yours need real little scenes.

## Hard rules
- Only write these files: `episodes/<ep>/script.txt`, `episodes/<ep>/sources.md`, `src/ep-<ep>.ts`, and your own art file `src/art<LETTER>.ts`. Nothing else in the project. If a shared file looks broken, say so in your report.
- NEVER create `src/words-*.json`, `episodes/*/voice.wav`, and never run git, gh, auto2.sh, runq.sh, voices.sh, register.py, cues.py or mix.py. A live pipeline is using this folder.
- The PC has 7.7 GB of RAM. Previews and prop sheets only through `team/preview.sh` and `team/props.sh` (they take turns; if one says busy, run it again later). Never start a browser, dev server or background process. Never open Chrome.
- Give Bash preview calls a timeout of 600000. Don't start subagents.
- Web searches must not contain anything personal. Never read or touch `C:\Private`.
- Nothing is uploaded or published by you.

## 1. Pick the topics
Your letter comes with a theme and candidates. Pick the 5 with the strongest "wait, really?" (swap in a better idea if you have one). Not already used: run `ls episodes`. Scores to maximise: everyone has seen it happen, nobody knows why, the answer is surprising and can be SHOWN.
Name: one short lowercase word, letters only, not in `ls episodes` and not a prop-like clash with another agent (start of name free, just be specific, e.g. `wombatpoop`).

## 2. Check the facts first
Search the web, at least 2 good sources per Short (papers, universities, NASA/NIH, museums, serious science press). If experts disagree, the script says so ("nobody knows for sure"). No medical advice beyond "see a doctor". Every number must be in a source.
`sources.md`: `# Sources: <ep>`, one `- <url>` per line, then `## Claims` with each factual claim and the source that supports it.

## 3. Script (`script.txt`, one spoken line per file line)
- 12 to 14 lines, 125 to 160 words, about 45-50 seconds. Read `episodes/{helium,zebra,cereal}/script.txt` for the voice.
- Line 1 is the hook: something that happens to YOU or a strange claim, understood in 2 seconds, with a picture in it. No "Did you know", no "Have you ever wondered".
- Very simple words, short sentences, dry humour, like a witty friend. One idea per line. A 14-year-old gets every word; if a science word is needed, say it once and explain it.
- A twist or "but wait" around the middle, a joke every 2-3 lines that comes from the topic, one thing the viewer can try or use, and a last line that lands (and ideally loops back to line 1).
- Spell out numbers and symbols (it's read by a voice). No brackets, dashes, emojis, abbreviations or quotes. No brand names, no real people's names unless historic. Family friendly.
- Avoid tricky words that a voice gets wrong; no "read/lead/live/tear" type words where the sound is unclear.

## 4. Animation (`src/ep-<ep>.ts`)
Read `src/kit.ts` completely, then `src/ep-helium.ts`, `src/ep-zebra.ts`, `src/ep-cereal.ts`, `src/ep-spaghetti.ts`. Format:
line 1 `// Title as a viewer would click it` (max 60 characters, no colon, plain question or claim), then the imports `./words-<ep>.json` and `./kit`, then `make(data, { disc }, { rooms }, [ ...lines ])`. ONE array entry per script line, each on ONE source line that starts with exactly `  [[`.
- A cut is `["word", c => ...]`, the first one uses `""`. The word must be spoken in that line, lowercase, no punctuation (keep apostrophes); `"word:1"` = the second time it's said. Cuts and pop words go in spoken order.
- Names of characters, faces, rooms and props: `team/NAMES.txt`. LOOK at them in `out/team/cat0.jpg` (rooms) and `cat1`-`cat6.jpg` (props) before using one. Names lie: loop = cereal ring, brush = toothbrush, mouthshut = open mouth, leg = popcorn leg, liar = chilli, noise = VROOM, tape = crime-scene tape, bucket = popcorn, bean = kidney bean, ball = crystal ball, bang = "!". Use spin5, paint5, hush5, leg5, sound5, tape5, ball5 for the obvious things.
- YOU is the viewer (brown hair, orange shirt), SCI the scientist. Arms: point up reach chest shrug fist fold hips hug.
- `t` is a prop's variant or text; many new props take a face ("smile", "sad", "evil", "shock", "meh", "sleep"): check the code in `src/art9.ts` for the ones you use.

### What "high quality" means here
- 22 to 30 cuts per Short. Never the same picture for more than about 2.5 seconds.
- **Show the thing being said.** In at least 8 cuts, two or more things interact: one hits, squeezes, carries, eats, chases, blocks or changes another (several `big`s with `to`, `stream`s into something, a prop swapping variant on the word). A plain single object with a tick or cross at most 4 times.
- **At least 6 custom props per Short** in your art file, drawn for that topic, most with 2-3 variants through `t` so they can change on a word (before/after, asleep/angry, whole/broken, cutaway). Include one hero explainer picture (a cutaway or mechanism) that makes the science click with the sound off.
- One running character or gag that comes back at the end.
- Mix close, mid, ins, low, crane. Rooms that fit the story, at least 3 per Short. You may draw one new wall per Short (key like the other sets: look at `SETS9` in `src/art9.ts`).
- Labels (tag/sign/bubble) at most 5, max 14 characters, short words.
- Keep it readable: in `ins`, the visible area is about x -0.75..0.75, y 0.55..2.05; captions sit right under it, so nothing important below y 0.75. Things that leave should stop at the edge, not leave an empty room. No white text on white outlines, no props over faces.

### Art file
Keys end in `<letter>7` (letter lowercase, e.g. `wombata7`), so nobody clashes. Copy the drawing style of `src/art9.ts`: chunky simple shapes, flat bright colours, 13 px ink outline, 512 x 512 box, fill the box, expressive faces. Check them with `bash team/props.sh <yourletter>1 key key=variant ...` and look at `out/team/<yourletter>1.jpg`. Redraw anything you wouldn't recognise in half a second at thumb size.
Your art file is imported by everyone: save only code that compiles.

## 5. Check it, honestly
1. `node tools/check.mjs <ep>` must end in `ok` (it says "estimated timings", that's right).
2. `bash team/preview.sh <ep>` then Read `out/team/<ep>.jpg` (24 frames in order).
3. For each frame: would a viewer with the sound off get it? Anything empty, cut off, covered, repeated, wrong picture, too low? List the problems, fix them, preview again. At least two rounds per Short.
4. Re-read the script out loud in your head. Replace the weakest line and the weakest joke.

Finish one Short completely before the next one.

## Report back (short)
For each Short: name, title, the script's first and last line, final check result, how many custom props, what you fixed, and anything you're still not happy with. Say plainly if something isn't finished.

## After the pause (Dec 24, 12:00)
All 40 drafts exist and pass check.mjs. What's left is step 5 for your five: preview, look, fix. Be economical: no new research, no rewriting what works, don't re-read big files you already know. Two preview rounds per Short, a third only if something is really broken. Only 4 agents run at once now, so previews come faster. Save art files only when they compile.

## Wave 3 (Dec 25). Everything above applies (sections 1-5), with these additions
- Used topics: all of `ls episodes` AND every title in `batch100/queue.txt`. Read both before picking; nothing that is the same question in other words.
- Art files for this wave: artI, artJ, artK, artL. They already exist and are imported; keep their header.
- Labels must never touch the drawing under or over them (the bee Short had to be rendered again for this). Check every custom prop with text at full size.
- Avoid a caption-height subject: keep things above y 0.75.
- Budget: be economical. Read kit.ts and two example episodes, not everything. Two preview rounds per Short, a third only when something is broken.
- A film agent shares this PC, so previews may wait longer. If a lock says busy, just run it again.

## Wave 4 lessons (from reviewing wave 3)
- Stay inside the limits: at most 160 words and 32 cuts. Every wave 3 script ran over.
- The last preview comes AFTER your last edit. Use `N=40 bash team/preview.sh <ep>` for that one so the hook, the reveal and the last shot are all seen.
- Never compare or claim more than the source says ("you could walk faster" was really a jog). If a claim rests on one weak source, soften it or drop it.
- Previews can go to the background when they run long: wait for the result, don't start a second one.
