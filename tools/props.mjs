// node tools/props.mjs <out.jpg> <key|prefix_ ...> : draws props on a labelled sheet (key=text sets the text)
import { build } from "esbuild"; import { openBrowser } from "@remotion/renderer"; import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [out, ...ks] = process.argv.slice(2);
fs.writeFileSync("out/_p.ts", `import { ART } from "../src/art"; (window as any).go = (ks: string[], cols: number) => { const L: [string, string][] = []; for (const k of ks) { if (k.endsWith("_")) { for (const a of Object.keys(ART)) if (a.startsWith(k)) L.push([a, ""]); } else { const [a, t] = k.split("="); L.push([a, t ?? ""]); } }
const S = 230, c = document.createElement("canvas"); c.width = cols * S; c.height = Math.ceil(L.length / cols) * (S + 20); document.body.style.margin = "0"; document.body.appendChild(c); const x = c.getContext("2d")!; x.fillStyle = "#b9c7d6"; x.fillRect(0, 0, c.width, c.height);
L.forEach(([k, t], i) => { x.save(); x.translate((i % cols) * S, Math.floor(i / cols) * (S + 20)); x.fillStyle = "#000"; x.font = "14px sans-serif"; x.fillText(k + (t ? "=" + t : ""), 4, S + 14); x.beginPath(); x.rect(0, 0, S, S); x.clip(); x.scale(S / 512, S / 512); x.lineWidth = 13; x.lineJoin = x.lineCap = "round"; x.strokeStyle = "#241726"; x.textAlign = "center"; x.textBaseline = "middle"; try { ART[k](x, t); } catch (e) { x.fillText(String(e).slice(0, 40), 250, 250); } x.restore(); }); return [c.width, c.height, L.length]; };`);
await build({ entryPoints: ["out/_p.ts"], bundle: true, format: "iife", outfile: "out/_p.js", logLevel: "error" });
const cols = Number(process.env.COLS ?? 8), H = Number(process.env.ROWS ?? 0);
fs.writeFileSync("out/_p.html", `<meta charset=utf8><body><script src="_p.js"></script><script>document.title = JSON.stringify(go(${JSON.stringify(ks)}, ${cols}))</script>`);
const b = await openBrowser("chrome"), p = await b.newPage({ context: () => null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
await p.goto({ url: pathToFileURL(path.resolve("out/_p.html")).href, timeout: 30000 });
const cl = p._client(), ev = async (e) => (await cl.send("Runtime.evaluate", { expression: e, returnByValue: true })).value.result.value; console.log(await ev("document.title"));
fs.writeFileSync(out, Buffer.from((await ev(`document.querySelector("canvas").toDataURL("image/jpeg", 0.85)`)).split(",")[1], "base64")); await b.close({ silent: true }); process.exit(0);
