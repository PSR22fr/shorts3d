// Fixes after the final look (Dec 25). Keys end in "t7". 512 x 512 box, ink outline set by the caller.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { face5, ART5 } from "./art5";
const at = (x: X, a: number, b: number, r: number, f: () => void) => { x.save(); x.translate(a, b); x.rotate(r); f(); x.restore(); };
/** half a boiled egg, cut side up, pointed end at the top */
const half = (x: X, c: string) => { x.beginPath(); x.moveTo(0, -200); x.bezierCurveTo(90, -200, 155, -40, 155, 55); x.bezierCurveTo(155, 150, 90, 205, 0, 205); x.bezierCurveTo(-90, 205, -155, 150, -155, 55); x.bezierCurveTo(-155, -40, -90, -200, 0, -200); x.closePath(); fs(x, c); };
export const ARTT: Record<string, (x: X, t: string) => void> = {
  // eggcook: a boiled egg cut in two, the front half shows the yolk
  boiledt7: (x) => {
    at(x, 335, 235, 0.38, () => { half(x, "#f1dcc0"); });
    at(x, 210, 275, -0.16, () => { half(x, "#ffffff"); ell(x, 0, 55, 98, 98, "#ffb52e"); face5(x, 0, 58, 1.15, "smile"); line(x, [-88, -60, -52, -130], 14, "#dfe8ef"); });
  },
  // freckles: the magnifying glass over skin with one spot. "" round, shape = ragged, color = two colours, size = bigger
  lenst7: (x, t) => {
    ART5.lens(x, ""); ell(x, 210, 210, 150, 150, "#fbd3b4");
    for (const [a, b] of [[120, 150], [300, 130], [130, 300], [290, 305]]) dot(x, a, b, 9, "#dc9a68");
    const k = t === "size" ? 1.75 : 1.15, p: number[] = [];
    if (!t) ell(x, 210, 212, 50, 50, "#a8602e");
    else {
      for (const [i, r] of [58, 74, 50, 46, 70, 62, 44, 56].entries()) { const q = (i / 8) * Math.PI * 2 + 0.3; p.push(210 + Math.cos(q) * r * k, 212 + Math.sin(q) * r * k); }
      x.beginPath(); x.moveTo((p[14] + p[0]) / 2, (p[15] + p[1]) / 2); for (let i = 0; i < 16; i += 2) x.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[(i + 2) % 16]) / 2, (p[i + 1] + p[(i + 3) % 16]) / 2); x.closePath(); fs(x, "#a8602e");
      if (t !== "shape") { dot(x, 210 + 20 * k, 212 - 14 * k, 25 * k, "#5a2a1c"); dot(x, 210 - 24 * k, 212 + 18 * k, 15 * k, "#5a2a1c"); }
    }
    line(x, [92, 175, 125, 118], 14, "#fff");
  },
  // mirror: a clear pane you can see through, with HELLO on it. "0".."5" = letters written so far with the pen, ok = done
  panet7: (x, t) => {
    const n = t === "ok" ? 5 : Number(t || 0), L = "HELLO";
    x.beginPath(); x.roundRect(24, 100, 464, 300, 26); x.lineWidth = 44; x.stroke(); x.lineWidth = 20; x.strokeStyle = "#8ad0f8"; x.stroke(); x.strokeStyle = INK;
    line(x, [62, 190, 112, 140], 12, "#8ad0f8"); line(x, [400, 360, 450, 310], 12, "#8ad0f8");
    x.font = "800 116px Inter"; x.textAlign = "left"; const x0 = 256 - x.measureText(L).width / 2, s = L.slice(0, n);
    x.lineWidth = 24; x.strokeText(s, x0, 256); x.fillStyle = "#e8352b"; x.fillText(s, x0, 256); x.lineWidth = 13;
    if (n < 5) at(x, x0 + x.measureText(s).width + 4, 296, 0.6, () => { poly(x, [-12, -34, 12, -34, 0, 0], "#e8352b"); box(x, -27, -190, 54, 158, 12, "#e8352b"); box(x, -27, -190, 54, 50, 12, "#fff"); });
  },
};
