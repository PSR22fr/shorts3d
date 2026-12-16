# shorts3d
Paper-cutout 3D Shorts, rendered on GitHub Actions.

| Video | Script and sources | Shots |
|---|---|---|
| Coffee: why coffee works | `episodes/coffee` | `src/story.ts`, `src/world.ts` |
| Memory: why you cringe at 2 a.m. memories | `episodes/memory` | `src/memory.ts` |
| Tickle, Earworm, Doorway, Tongue, Spicy, Onion, Mint, Popcorn, Mosquito, Plane | `episodes/<name>` | `src/ep-<name>.ts` on `src/stage.ts` and `src/art.ts` |

1. `python tools/voice.py <episode>`: Gemini voice + Groq word timings
2. `python episodes/<episode>/audio.py`: music, effects and voice into `public/<Video>.m4a` (newer episodes: write `cues.txt`, run `python tools/mix.py <episode>`)
3. `COMP=<Video> node tools/stills.mjs 30,200 0.35`, then `python tools/sheet.py`: check frames
   `node tools/check.mjs <episode>` tests every frame of the newer episodes
4. `gh workflow run render.yml -f video=<Video>`, then `gh release download render-N -p short.mp4`

`src/lib` comes from fahniazz/claude-shorts-skills (MIT, see LICENSE-claude-shorts-skills), with extra hats added.

Several in a row: `bash tools/queue.sh "Tickle=File name" ...`
