# shorts3d
Paper-cutout 3D Shorts, rendered on GitHub Actions. First video: why coffee works.

- `script.txt` -> `python tools/voice.py` (Gemini voice + Groq word timings) -> `src/words.json`
- `src/story.ts` shots, `src/world.ts` set, `src/card.ts` characters, `tools/audio.py` music + effects
- Check frames: `node tools/stills.mjs 30,200 0.35` then `python tools/sheet.py`
- Render: `gh workflow run render.yml`, then `gh release download render-N -p short.mp4`

`src/lib` comes from fahniazz/claude-shorts-skills (MIT, see LICENSE-claude-shorts-skills), with a nightcap added.
