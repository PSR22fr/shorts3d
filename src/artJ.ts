// Props drawn by team agent J. Keys end in "j7". 512 x 512 box, ink outline set by the caller.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { face5 } from "./art5";
const TAU = Math.PI * 2;
const curve = (x: X, p: number[], c: string) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) x.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); x.closePath(); fs(x, c); };
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const arc = (x: X, a: number, b: number, r: number, s: number, e: number, w: number, c = INK) => { x.save(); x.lineWidth = w; x.lineCap = "round"; x.strokeStyle = c; x.beginPath(); x.arc(a, b, r, s, e); x.stroke(); x.restore(); };
const tube = (x: X, p: number[], w: number, c: string) => { line(x, p, w + 24); line(x, p, w, c); };
const FACE = /^(smile|sad|evil|shock|meh|sleep|angry)$/;
const f = (t: string, d: string) => (FACE.test(t) ? t : d);
/** a drop of juice */
const drip = (x: X, a: number, b: number, s: number, c: string) => curve(x, [a, b - 34 * s, a + 10 * s, b - 12 * s, a + 24 * s, b, a + 24 * s, b + 10 * s, a + 24 * s, b + 34 * s, a - 24 * s, b + 34 * s, a - 24 * s, b + 10 * s, a - 24 * s, b, a - 10 * s, b - 12 * s, a, b - 34 * s], c);
/** a cloudy puff made of circles with one outline */
const puff = (x: X, a: number, b: number, s: number, c: string) => { x.beginPath(); for (const [p, q, r] of [[0, 0, 120], [-110, 25, 82], [110, 25, 82], [-55, -80, 84], [60, -80, 80], [-50, 85, 72], [55, 85, 72]]) { x.moveTo(a + (p + r) * s, b + q * s); x.arc(a + p * s, b + q * s, r * s, 0, 7); } x.save(); x.lineWidth = 26; x.stroke(); x.restore(); x.fillStyle = c; x.fill("nonzero"); };
/** one blade of grass with a face; cut = flat top and juice */
const blade = (x: X, a: number, s: number, c: string, cut: boolean, m: string, base = 480) => { const w = 62 * s, top = base - (cut ? 235 : 430) * s; if (cut) { curve(x, [a - w, base, a - w * 1.05, base - 120 * s, a - w, top + 40, a - w * 0.85, top + 22 * s, a - 10, top - 10, a + 10, top + 6, a + w * 0.9, top - 16 * s, a + w, top + 50, a + w * 1.05, base - 120 * s, a + w, base], c); line(x, [a - w * 0.7, top + 24 * s, a + w * 0.75, top - 2], 16 * s, "#d6f59a"); } else curve(x, [a - w, base, a - w * 1.1, base - 170 * s, a - w * 0.7, base - 320 * s, a + 30 * s, top, a + w * 0.8, base - 310 * s, a + w * 1.1, base - 170 * s, a + w, base], c); face5(x, a, base - 135 * s, 0.95 * s, m); };
const bee4 = (x: X, a: number, b: number, w: number, h: number) => { x.save(); x.beginPath(); x.ellipse(a, b, w, h, 0, 0, 7); x.fillStyle = "#ffd23d"; x.fill(); x.clip(); for (const s of [-0.35, 0.15, 0.65]) { x.fillStyle = INK; x.fillRect(a + s * w, b - h, w * 0.26, h * 2); } x.restore(); x.beginPath(); x.ellipse(a, b, w, h, 0, 0, 7); x.stroke(); };
const copcap = (x: X, a: number, b: number, s: number) => { curve(x, [a - 78 * s, b, a - 100 * s, b - 80 * s, a - 40 * s, b - 100 * s, a, b - 100 * s, a + 40 * s, b - 100 * s, a + 100 * s, b - 80 * s, a + 78 * s, b], "#3557c8"); box(x, a - 88 * s, b - 14 * s, 176 * s, 32 * s, 14 * s, "#1c2f7a"); ell(x, a, b - 48 * s, 20 * s, 20 * s, "#ffd23d"); };
/** a flytrap head: open, shut, full (legs stick out) or dead */
const trap = (x: X, t: string) => { const dead = t === "dead", shut = t === "shut" || t === "full" || t === "burp", G = dead ? "#6a5a4a" : "#6cc24a", up = shut ? -0.02 : dead ? 0.1 : t === "half" ? -0.3 : -0.55, dn = shut ? 0.02 : dead ? 0.35 : t === "half" ? 0.12 : 0.22;
  line(x, [110, 300, 60, 400, 80, 505], 44); line(x, [110, 300, 60, 400, 80, 505], 22, dead ? "#6a5a4a" : "#4c9e3a");
  const lobe = (a: number, s: number) => { x.save(); x.translate(84, 290); x.rotate(a); x.scale(1, s); curve(x, [0, 0, 20, -185, 330, -200, 400, 0], G); if (!shut) curve(x, [24, 0, 70, -78, 320, -88, 376, 0], dead ? "#4a3a34" : "#e8485a"); for (let i = 0; i < 7; i++) { const u = 92 + i * 49 + (s < 0 ? 22 : 0); if (u < (shut ? 345 : 392)) poly(x, [u - 14, -4, u + 6, shut ? 62 : 56, u + 15, -4], dead ? "#8a7a64" : "#c9f27a"); } x.restore(); };
  lobe(dn, -1); lobe(up, 1); const q = up, ex = (u: number, v: number) => [84 + u * Math.cos(q) - v * Math.sin(q), 290 + u * Math.sin(q) + v * Math.cos(q)];
  for (const u of [175, 255]) { const [a, b] = ex(u, -96); if (dead) { line(x, [a - 16, b - 16, a + 16, b + 16], 11); line(x, [a + 16, b - 16, a - 16, b + 16], 11); } else if (t === "full" || t === "burp") arc(x, a, b - 6, 22, Math.PI + 0.2, TAU - 0.2, 11); else { ell(x, a, b, 31, 34, "#fff"); dot(x, a + 9, b + 6, 14); } }
  if (t === "open") for (const [u, d] of [[175, 1], [255, -1]]) { const [a, b] = ex(u - 32 * d, -146), [c, e] = ex(u + 26 * d, -126); line(x, [a, b, c, e], 13); }
  if (t === "full") for (const [a, b] of [[430, 320], [448, 285], [400, 350]]) line(x, [a - 20, b - 14, a + 24, b, a + 38, b + 46], 14);
};
type P = (x: X, t: string) => void;
export const ARTJ: Record<string, (x: X, t: string) => void> = {
};
void [TAU, curve, rect, arc, tube, ell, box, poly, line, dot, words, face5];
