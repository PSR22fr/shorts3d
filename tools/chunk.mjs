// node tools/chunk.mjs <index> <total> [maxFrames]  -> out/chunks/NN.mp4 (silent); one GitHub job renders one chunk
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia, ensureBrowser } from "@remotion/renderer";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [i, n, max] = process.argv.slice(2).map(Number), gl = process.env.REMOTION_GL || "angle";
fs.mkdirSync("out/chunks", { recursive: true });
await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx") });
const o = { serveUrl, id: process.env.COMP || "Coffee", chromiumOptions: { gl }, timeoutInMilliseconds: 240000 };
const composition = await selectComposition(o), F = composition.durationInFrames;
const a = Math.floor((i * F) / n), b = Math.min(Math.floor(((i + 1) * F) / n), max ? a + max : F) - 1;
console.log(`chunk ${i}/${n}: frames ${a}-${b} of ${F}, ${os.cpus().length} cores, gl=${gl}`);
const t = Date.now(); let last = 0;
await renderMedia({
  ...o, composition, frameRange: [a, b], codec: "h264", crf: 14, pixelFormat: "yuv420p", x264Preset: "medium", muted: true, imageFormat: "jpeg", jpegQuality: 95,
  concurrency: Number(process.env.CONCURRENCY || 2), outputLocation: `out/chunks/${String(i).padStart(2, "0")}.mp4`,
  onProgress: ({ renderedFrames: r }) => { if (r - last >= 10) { last = r; console.log(`${r}/${b - a + 1}  ${((Date.now() - t) / r / 1000).toFixed(2)} s/frame`); } },
  onBrowserLog: (l) => l.type === "error" && console.log(l.text.slice(0, 300)),
});
console.log("done in", Math.round((Date.now() - t) / 1000), "s");
process.exit(0);
