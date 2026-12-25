// Fixes after the final look (Dec 25). Keys end in "r7". 512 x 512 box, ink outline set by the caller.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { face5 } from "./art5";
const TAU = Math.PI * 2;
const path = (x: X, p: number[]) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) x.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); };
const curve = (x: X, p: number[], c: string) => { path(x, p); x.closePath(); fs(x, c); };
/** open smooth stroke: one start point, then bezier triples */
const soft = (x: X, p: number[], w: number, c = INK) => { x.save(); x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.strokeStyle = c; path(x, p); x.stroke(); x.restore(); };
const limb = (x: X, p: number[], w: number, c: string) => { soft(x, p, w + 24); soft(x, p, w, c); };
/** round body with a scalloped, woolly edge */
const fluff = (x: X, a: number, b: number, r: number, q: number, n: number, c: string) => { x.beginPath(); x.moveTo(a + r, b); for (let i = 1; i <= n; i++) { const u = (i / n) * TAU, m = u - Math.PI / n; x.quadraticCurveTo(a + Math.cos(m) * r * 1.09, b + Math.sin(m) * q * 1.09, a + Math.cos(u) * r, b + Math.sin(u) * q); } x.closePath(); fs(x, c); };
const FUR = "#a98a6c", FURD = "#8a6e54", DOG = "#e0a35c", SLO = "#b89a78", ORA = "#ff8a2a", OCT = "#f0705a";
const claws = (x: X, a: number, b: number, r: number) => { x.save(); x.translate(a, b); x.rotate(r); for (const s of [-1, 0, 1]) { x.save(); x.lineWidth = 8; x.rotate(s * 0.5); poly(x, [-13, 6, 13, 6, 3, 66], "#fff3dc"); x.restore(); } ell(x, 0, 0, 28, 25, SLO); x.restore(); };
/** one webbed foot from the front, toes down */
const web = (x: X, a: number, b: number, k: number, c: string) => { x.save(); x.translate(a, b); x.scale(k, k); curve(x, [-34, -70, -60, -20, -110, 30, -118, 62, -118, 92, -78, 92, -62, 68, -50, 100, -18, 104, 0, 76, 18, 104, 50, 100, 62, 68, 78, 92, 118, 92, 118, 62, 110, 30, 60, -20, 34, -70], c); for (const s of [-1, 1]) line(x, [s * 14, -22, s * 32, 32], 9, "#c95f12"); x.restore(); };
/** a bird foot wrapped round a wire at height y */
const grip = (x: X, a: number, top: number, y: number, k: number) => { line(x, [a, top, a, y], 46 * k); line(x, [a, top, a, y], 24 * k, "#ffb52e"); for (const s of [-1, 1, 0]) limb(x, [a, y - 14 * k, a + s * 44 * k, y - 20 * k, a + s * 58 * k, y + 8 * k, a + s * 50 * k, y + 52 * k], 22 * k, "#ffb52e"); };
const DOLPH = [8, 290, 30, 272, 70, 268, 104, 262, 104, 196, 160, 158, 224, 160, 310, 162, 380, 230, 440, 306, 400, 336, 340, 366, 262, 376, 190, 384, 130, 362, 104, 318, 70, 322, 30, 318, 8, 290];
export const ARTR: Record<string, (x: X, t: string) => void> = {
  wombrearr7: (x) => { for (const s of [-1, 1]) { ell(x, 256 + s * 110, 72, 40, 44, FUR); ell(x, 256 + s * 110, 78, 18, 22, "#ffc4b8"); ell(x, 256 + s * 105, 462, 68, 34, FURD); } fluff(x, 256, 270, 205, 188, 22, FUR); for (const [a, b] of [[130, 190], [205, 130], [330, 140], [395, 215], [110, 300], [400, 320], [170, 390], [320, 400]]) soft(x, [a, b, a + 6, b + 16, a + 22, b + 16, a + 30, b], 9, FURD); path(x, [216, 190, 200, 240, 210, 292, 262, 306, 302, 296, 314, 240, 296, 190]); fs(x, FUR); },
  // "the hole is round": a shape card instead of a close-up
  roundcardr7: (x) => { box(x, 40, 60, 432, 392, 28, "#fff"); ell(x, 165, 165, 66, 66, "#a8743f"); line(x, [300, 165, 340, 207, 415, 117], 28, "#3fb56b"); box(x, 103, 283, 124, 124, 6, "#a8743f"); for (const s of [-1, 1]) line(x, [310, 345 - s * 45, 400, 345 + s * 45], 28, "#e8352b"); },
  // dog from behind: ears on top, a bushy tail hanging over the middle
  dogrearr7: (x) => { for (const s of [-1, 1]) limb(x, [256 + s * 100, 370, 256 + s * 104, 400, 256 + s * 104, 440, 256 + s * 104, 470], 58, DOG); ell(x, 256, 110, 92, 82, DOG); for (const s of [-1, 1]) ell(x, 256 + s * 98, 120, 32, 70, "#8a5a32", s * -0.3); ell(x, 256, 300, 185, 145, DOG); curve(x, [222, 200, 190, 260, 170, 330, 205, 395, 225, 440, 290, 450, 345, 412, 330, 400, 322, 380, 324, 350, 328, 300, 310, 240, 290, 200, 272, 178, 238, 178, 222, 200], "#c98740"); poly(x, [205, 395, 232, 372, 250, 392, 276, 362, 296, 380, 324, 350, 328, 385, 345, 412, 300, 436, 260, 436, 225, 424], "#fff3dc"); },
  // dog with its mouth wide open: the second smell organ sits in the roof
  dogmouthr7: (x) => { for (const s of [-1, 1]) ell(x, 256 + s * 178, 200, 48, 125, "#8a5a32", s * -0.2); ell(x, 256, 250, 180, 225, DOG); for (const s of [-1, 1]) { ell(x, 256 + s * 66, 110, 30, 34, "#fff"); dot(x, 256 + s * 62, 118, 15); } ell(x, 256, 185, 44, 30, INK); curve(x, [126, 270, 170, 225, 342, 225, 386, 270, 400, 400, 330, 448, 256, 448, 182, 448, 112, 400, 126, 270], "#7a1d2b"); curve(x, [140, 278, 190, 240, 322, 240, 372, 278, 340, 322, 172, 322, 140, 278], "#ff97a6"); ell(x, 256, 402, 84, 40, "#ff5f7a"); ell(x, 256, 280, 46, 20, "#ffe04a"); line(x, [470, 370, 345, 305], 42); poly(x, [298, 282, 362, 268, 334, 332], "#ffe04a"); line(x, [470, 370, 345, 305], 18, "#ffe04a"); },
  // side view, facing left. "" awake, "half" one sleepy eye, "sleep" shut + Zzz
  dolphinr7: (x, t) => { const B = "#6f9fc4", BD = "#4f7fa6";
    curve(x, [408, 300, 440, 262, 470, 236, 506, 236, 500, 268, 480, 290, 462, 306, 488, 322, 504, 348, 502, 382, 462, 376, 428, 350, 408, 322], BD);
    curve(x, [236, 166, 252, 112, 290, 76, 344, 66, 322, 100, 322, 140, 338, 182], BD);
    curve(x, DOLPH, B); x.save(); path(x, DOLPH); x.clip(); path(x, [0, 294, 60, 300, 110, 296, 140, 300, 220, 330, 330, 330, 420, 300, 420, 420, 100, 420, 0, 400]); x.fillStyle = "#eef6fb"; x.fill(); x.restore(); path(x, DOLPH); x.closePath(); x.stroke();
    soft(x, [16, 292, 60, 300, 100, 298, 128, 288, 142, 282, 150, 272, 152, 260], 10); curve(x, [212, 318, 216, 370, 238, 410, 282, 432, 290, 390, 284, 350, 268, 322], BD);
    if (t === "sleep") { soft(x, [150, 220, 158, 234, 178, 234, 186, 220], 10); words(x, "Zzz", 430, 130, 140, 86); } else { ell(x, 168, 216, 24, 26, "#fff"); dot(x, 163, t === "half" ? 226 : 220, 12); if (t === "half") { x.beginPath(); x.ellipse(168, 216, 24, 26, 0, Math.PI, TAU); x.closePath(); fs(x, BD); } } },
  // four long limbs with claws. "" standing on the ground, "climb" holding on to a trunk
  slothr7: (x, t) => { const cl = t === "climb", by = cl ? 300 : 320, hy = cl ? 190 : 170;
    if (cl) for (const s of [-1, 1]) { limb(x, [256 + s * 80, 270, 256 + s * 190, 250, 256 + s * 190, 130, 256 + s * 120, 70], 42, SLO); claws(x, 256 + s * 120, 66, s * 0.9); limb(x, [256 + s * 80, 380, 256 + s * 200, 360, 256 + s * 190, 450, 256 + s * 105, 446], 44, SLO); claws(x, 256 + s * 100, 446, s * 1.3); }
    else for (const s of [-1, 1]) { limb(x, [256 + s * 60, 390, 256 + s * 130, 380, 256 + s * 150, 400, 256 + s * 130, 422], 46, SLO); claws(x, 256 + s * 134, 428, s * -0.5); }
    ell(x, 256, by, 112, 125, SLO); ell(x, 256, by + 28, 68, 78, "#d8c0a0");
    if (!cl) for (const s of [-1, 1]) { limb(x, [256 + s * 92, 268, 256 + s * 170, 270, 256 + s * 215, 330, 256 + s * 205, 400], 42, SLO); claws(x, 256 + s * 205, 410, s * -0.15); }
    ell(x, 256, hy, 112, 98, "#d8c0a0"); for (const s of [-1, 1]) ell(x, 256 + s * 48, hy - 4, 36, 24, "#7b5a3a", s * 0.4); face5(x, 256, hy - 2, 1.08, cl ? "meh" : t || "shock"); },
  // penguin dad. "" the egg rests on the feet, "flap" the belly fold comes down over it
  pengdadr7: (x, t) => { for (const s of [-1, 1]) ell(x, 256 + s * 150, 265, 34, 100, "#2f3a50", s * -0.3); ell(x, 256, 235, 150, 205, "#3a4a66"); ell(x, 256, 285, 108, 148, "#fff"); for (const s of [-1, 1]) ell(x, 256 + s * 42, 130, 56, 60, "#fff"); face5(x, 256, 130, 1.0, "smile"); poly(x, [232, 140, 280, 140, 256, 170], ORA);
    for (const s of [-1, 1]) { ell(x, 256 + s * 62, 474, 68, 25, ORA); for (const q of [-4, 32]) line(x, [256 + s * (62 + q), 478, 256 + s * (62 + q), 492], 8); } ell(x, 256, 402, 52, 64, "#fff");
    if (t === "flap") { curve(x, [152, 290, 142, 356, 170, 392, 210, 400, 240, 405, 272, 405, 302, 400, 342, 392, 370, 356, 360, 290], "#fff"); line(x, [168, 290, 344, 290], 19, "#fff"); soft(x, [192, 346, 224, 368, 288, 368, 320, 346], 9, "#9fb0c4"); } },
  pengfootr7: (x) => { for (const s of [-1, 1]) { const a = 256 + s * 124; box(x, a - 80, 60, 160, 190, 60, "#3a4a66"); web(x, a, 330, 0.98, ORA); } },
  birdfootr7: (x) => { grip(x, 256, 100, 300, 2.2); },
  // both feet on one wire
  birdfeetr7: (x) => { line(x, [0, 340, 512, 340], 66); line(x, [0, 340, 512, 340], 40, "#5a6078"); for (const a of [160, 352]) grip(x, a, 150, 322, 1.25); curve(x, [30, 20, 40, 150, 130, 215, 256, 215, 382, 215, 472, 150, 482, 20], "#4aa3ee"); },
  // two tall poles and a wire near the top, for a bird far above the street
  tallwirer7: (x) => { for (const a of [40, 472]) { box(x, a - 11, 40, 22, 466, 4, "#8a5a32"); box(x, a - 34, 66, 68, 16, 4, "#8a5a32"); } line(x, [40, 58, 472, 58], 9); },
  leaflistr7: (x) => { box(x, 30, 30, 452, 452, 26, "#fff"); words(x, "BIG LEAVES", 256, 92, 390, 90, "#2f8f4a"); const leaf = (a: number, b: number, k: number) => { x.save(); x.translate(a, b); x.scale(k, k); x.lineWidth = 13 / k; curve(x, [0, 90, -100, 60, -90, -60, 0, -100, 90, -60, 100, 60, 0, 90], "#5cc46a"); line(x, [0, 120, 0, -50], 11 / k); x.restore(); }; leaf(160, 225, 0.85); leaf(160, 405, 0.36); line(x, [285, 225, 325, 268, 410, 172], 30, "#3fb56b"); for (const s of [-1, 1]) line(x, [305, 405 - s * 38, 385, 405 + s * 38], 28, "#e8352b"); },
  // octo5 with all eight arms, four a side
  octor7: (x, t) => { for (const s of [-1, 1]) for (const p of [[90, 230, 170, 310, 215, 330, 222, 268], [80, 260, 130, 370, 200, 400, 222, 362], [60, 280, 80, 400, 130, 440, 168, 446], [30, 290, 30, 400, 40, 440, 62, 482]]) limb(x, p.map((v, i) => (i % 2 ? v : 256 + s * v)), 28, OCT); ell(x, 256, 172, 138, 146, OCT); for (const [a, b] of [[212, 70], [318, 82], [266, 50]]) ell(x, a, b, 18, 14, "#ff9a86"); face5(x, 256, 200, 1.5, t || "smile"); },
};
