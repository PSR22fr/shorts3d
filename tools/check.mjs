// node tools/check.mjs <episode...>: runs every frame's shot data; finds missing words, props, characters and expressions; prints frames to look at
import { build } from "esbuild"; import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const EST = { name: "est", setup(b) { b.onResolve({ filter: /words-.*\.json$/ }, (a) => { const r = path.resolve(a.resolveDir, a.path); if (fs.existsSync(r)) return; const e = a.path.match(/words-(.*)\.json/)[1], W = []; let t = 0;
  fs.readFileSync(`episodes/${e}/script.txt`, "utf8").trim().split(/\n/).forEach((l, i) => { for (const w of l.trim().split(/\s+/)) { W.push({ w, s: t, e: t + 0.27, l: i }); t += 0.285; } t += 0.15; });
  const o = path.resolve(`out/est-${e}.json`); fs.writeFileSync(o, JSON.stringify({ duration: t, words: W })); console.log(e, "(estimated timings, no voice yet)"); return { path: o }; }); } };
const T = fs.readFileSync("src/lib/toon.ts", "utf8"), EX = new Set([...T.slice(T.indexOf("type ExprV2"), T.indexOf("export type Expr =")).matchAll(/"([a-z_]+)"/g)].map((m) => m[1]));
for (const e of process.argv.slice(2)) {
  fs.writeFileSync(`out/_c-${e}.ts`, `export { default as ep } from "../src/ep-${e}"; export { ART } from "../src/art"; export { CAST } from "../src/card";`);
  await build({ entryPoints: [`out/_c-${e}.ts`], bundle: true, format: "esm", platform: "node", outfile: `out/_${e}.mjs`, logLevel: "error", plugins: [EST] });
  const { ep, ART, CAST } = await import(pathToFileURL(path.resolve(`out/_${e}.mjs`)).href), bad = new Map(); let cards = 0, items = 0;
  for (let f = 0; f < ep.frames; f++) { let S; try { S = ep.shotAt(f); } catch (x) { bad.set(x.message, f); continue; }
    cards = Math.max(cards, S.actors.length); items = Math.max(items, S.items.length);
    for (const i of [...S.items, ...(S.screen?.pics ?? [])]) { if (/^(tag|sign|bubble)$/.test(i.k) && !i.t) bad.set("blank " + i.k, f); if (!ART[i.k]) bad.set("art " + i.k, f); }
    for (const a of [...S.actors, ...(S.screen?.men ?? [])]) { if (!CAST[a.kind]) bad.set("cast " + a.kind, f); if (a.o.expr && !EX.has(a.o.expr)) bad.set("expr " + a.o.expr, f); for (const v of [a.x, a.y, a.z ?? 0]) if (!Number.isFinite(v)) bad.set("NaN", f); } }
  const L = []; for (const w of ep.words) if (L[w.l] === undefined) L[w.l] = Math.round(w.s * 30); L.push(ep.frames);
  console.log(e, "frames", ep.frames, "cards", cards, "items", items, bad.size ? [...bad] : "ok"); console.log(L.slice(0, -1).map((a, i) => Math.round(a + (L[i + 1] - a) * 0.8)).join(","));
}
