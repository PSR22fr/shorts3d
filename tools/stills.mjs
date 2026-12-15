// node tools/stills.mjs 10,200,... [scale]  -> out/stills/*.jpg, with the time each one took
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const frames = process.argv[2].split(",").map(Number), scale = Number(process.argv[3] ?? 0.4), gl = process.env.REMOTION_GL || "angle";
fs.rmSync("out/stills", { recursive: true, force: true }); fs.mkdirSync("out/stills", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx") });
const puppeteerInstance = await openBrowser("chrome", { chromiumOptions: { gl } });
const o = { serveUrl, id: process.env.COMP || "Coffee", puppeteerInstance, chromiumOptions: { gl }, timeoutInMilliseconds: 180000 };
const composition = await selectComposition(o);
console.log("frames in video:", composition.durationInFrames);
for (const f of frames) {
  const t = Date.now();
  await renderStill({ ...o, composition, frame: f, output: `out/stills/${String(f).padStart(4, "0")}.jpg`, imageFormat: "jpeg", scale, onBrowserLog: (l) => l.type === "error" && console.log(l.text.slice(0, 400)) });
  console.log(f, Date.now() - t, "ms");
}
await puppeteerInstance.close({ silent: true });
process.exit(0);
