// Fixes after the final look (Dec 25). Keys end in "s7". 512 x 512 box, ink outline set by the caller.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { face5 } from "./art5";
import { ART7 } from "./art7";
const SK = "#ffdcc4", PALE = "#fbeadf", TAU = Math.PI * 2;
const curve = (x: X, p: number[], c: string) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) x.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); x.closePath(); fs(x, c); };
const arc = (x: X, a: number, b: number, r: number, p: number, q: number, w = 11, c = INK) => { x.save(); x.lineWidth = w; x.strokeStyle = c; x.beginPath(); x.arc(a, b, r, p, q); x.stroke(); x.restore(); };
const tube = (x: X, p: number[], w: number, c: string) => { line(x, p, w + 24); line(x, p, w, c); };
const drop = (x: X, a: number, b: number, k: number, c: string) => { curve(x, [a, b - 80 * k, a + 20 * k, b - 40 * k, a + 60 * k, b, a + 60 * k, b + 30 * k, a + 60 * k, b + 100 * k, a - 60 * k, b + 100 * k, a - 60 * k, b + 30 * k, a - 60 * k, b, a - 20 * k, b - 40 * k, a, b - 80 * k], c); };
const label = (x: X, t: string, a: number, b: number, w: number, h: number) => { box(x, a, b, w, h, 18, "#ffd23d"); words(x, t, a + w / 2, b + h / 2, w - 24, 62); };
export const ARTS: Record<string, (x: X, t: string) => void> = {
  /** a baby that reads as a baby: hair curl, cheeks, bib. t = smile | sour | sleep (dummy in its mouth) | sad (hot, red cheeks) */
  babys7: (x, t) => {
    const m = t || "smile", hot = m === "sad";
    for (const s of [-1, 1]) { ell(x, 256 + s * 62, 482, 46, 24, SK); tube(x, [256 + s * 80, 385, 256 + s * 140, m === "sour" ? 350 : 425], 34, SK); }
    box(x, 160, 330, 192, 150, 62, "#8fd3f0");
    ell(x, 82, 220, 30, 36, SK); ell(x, 430, 220, 30, 36, SK); ell(x, 256, 205, 172, 158, SK);
    line(x, [256, 52, 244, 22], 11); arc(x, 270, 34, 26, 2.8, 7.6, 13, "#8a5a32"); line(x, [250, 56, 228, 24], 13, "#8a5a32"); line(x, [262, 56, 300, 62], 13, "#8a5a32");
    x.save(); x.fillStyle = hot || m === "sour" ? "#ff7f86" : "#ffb3b3"; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(256 + s * 112, 258, 36, 25, 0, 0, TAU); x.fill(); } x.restore();
    if (m === "sour") { for (const s of [-1, 1]) { line(x, [256 + s * 100, 168, 256 + s * 44, 200, 256 + s * 100, 228], 13); line(x, [256 + s * 104, 138, 256 + s * 48, 160], 11); } line(x, [244, 190, 250, 215], 8); line(x, [268, 190, 262, 215], 8); ell(x, 256, 278, 24, 20, "#e86e78"); for (const a of [-2.6, -1.57, -0.54, 0.54, 1.57, 2.6]) line(x, [256 + Math.cos(a) * 34, 278 + Math.sin(a) * 30, 256 + Math.cos(a) * 50, 278 + Math.sin(a) * 44], 8); }
    else {
      for (const s of [-1, 1]) if (m === "sleep") arc(x, 256 + s * 72, 200, 26, 0.2, Math.PI - 0.2, 12); else { ell(x, 256 + s * 72, 205, 27, 34, INK); dot(x, 256 + s * 72 + 8, 192, 11, "#fff"); dot(x, 256 + s * 72 - 8, 216, 6, "#fff"); }
      if (hot) { for (const s of [-1, 1]) line(x, [256 + s * 104, 146, 256 + s * 54, 130], 10); arc(x, 256, 304, 30, Math.PI + 0.3, TAU - 0.3, 12); drop(x, 392, 120, 0.42, "#7cc9f7"); }
      else if (m === "sleep") { ell(x, 256, 278, 58, 38, "#ffd23d"); ell(x, 256, 278, 22, 22, "#ff8fc7"); }
      else { x.beginPath(); x.moveTo(216, 262); x.quadraticCurveTo(256, 276, 296, 262); x.quadraticCurveTo(290, 316, 256, 316); x.quadraticCurveTo(222, 316, 216, 262); x.closePath(); fs(x, "#8a2836"); box(x, 246, 268, 22, 18, 4, "#fff"); }
    }
    curve(x, [190, 356, 200, 372, 312, 372, 322, 356, 350, 400, 330, 452, 256, 452, 182, 452, 162, 400, 190, 356], "#fff"); curve(x, [256, 436, 226, 414, 222, 392, 240, 390, 250, 390, 256, 398, 256, 404, 256, 398, 262, 390, 272, 390, 290, 392, 286, 414, 256, 436], "#ff5f7a");
  },
  /** the liquid in a battery, as a drink: tiny charged bits swim in it, no label */
  juices7: (x) => { poly(x, [110, 60, 402, 60, 356, 480, 156, 480], "#f2fbff"); poly(x, [120, 140, 392, 140, 356, 473, 156, 473], "#b8f05a"); line(x, [310, 230, 375, 10], 32); line(x, [310, 230, 375, 10], 16, "#ff5fa2"); for (const [a, b, r] of [[190, 215, 34], [318, 290, 36], [208, 345, 36], [300, 410, 30]]) { ell(x, a, b, r, r, "#4aa3ee"); line(x, [a - r * 0.5, b, a + r * 0.5, b], 11, "#fff"); line(x, [a, b - r * 0.5, a, b + r * 0.5], 11, "#fff"); } },
  /** a phone whose battery is empty */
  phonebats7: (x, t) => { box(x, 126, 20, 260, 472, 40, "#2b2430"); box(x, 146, 60, 220, 390, 14, "#d8f2ff"); words(x, t || "0%", 256, 170, 190, 110, "#f4402f"); box(x, 334, 288, 24, 36, 6, "#f4402f"); box(x, 172, 256, 164, 100, 16, "#fff"); box(x, 186, 270, 20, 72, 5, "#f4402f"); },
  /** green digestive drops */
  digests7: (x) => { drop(x, 160, 180, 1.25, "#7ddb3f"); drop(x, 375, 150, 0.95, "#a5ec5c"); drop(x, 320, 350, 1.45, "#7ddb3f"); for (const [a, b, r] of [[140, 220, 14], [360, 190, 11], [292, 400, 18], [340, 430, 11]]) dot(x, a, b, r, "#eaffc8"); dot(x, 110, 380, 17, "#7ddb3f"); },
  cupcakes7: (x) => { poly(x, [110, 280, 402, 280, 350, 490, 162, 490], "#ff8fc7"); for (const s of [-1, 0, 1]) line(x, [256 + s * 78, 290, 256 + s * 52, 480], 10); ell(x, 256, 268, 180, 62, "#fff3d0"); ell(x, 256, 198, 134, 58, "#fff3d0"); ell(x, 256, 134, 82, 48, "#fff3d0"); ell(x, 256, 68, 36, 36, "#f4402f"); for (const [a, b, r, c] of [[160, 262, 0.5, "#4aa3ee"], [230, 288, -0.6, "#3fb56b"], [310, 262, 0.7, "#f4402f"], [370, 270, -0.4, "#b77be0"], [200, 200, -0.5, "#ff5fa2"], [306, 190, 0.4, "#4aa3ee"]] as [number, number, number, string][]) line(x, [a - Math.cos(r) * 13, b - Math.sin(r) * 13, a + Math.cos(r) * 13, b + Math.sin(r) * 13], 13, c); },
  /** the kid bent over, looking at the moon between the legs (upside down face) */
  bendkids7: (x) => {
    for (const s of [-1, 1]) tube(x, [256 + s * 84, 120, 256 + s * 172, 270, 256 + s * 158, 420], 26, PALE);
    for (const s of [-1, 1]) { tube(x, [256 + s * 66, 110, 256 + s * 128, 440], 54, "#3b5b9a"); ell(x, 256 + s * 146, 470, 62, 28, "#f4402f"); dot(x, 256 + s * 158, 424, 21, INK); dot(x, 256 + s * 158, 424, 14, PALE); }
    box(x, 150, 34, 212, 124, 58, "#3b5b9a"); poly(x, [190, 150, 322, 150, 312, 214, 200, 214], "#f08a2c");
    for (const [a, b, r] of [[176, 350, 34], [198, 392, 38], [256, 410, 42], [314, 392, 38], [336, 350, 34]]) ell(x, a, b, r, r, "#7a4a26"); ell(x, 256, 292, 88, 92, PALE);
    x.save(); x.translate(256, 296); x.rotate(Math.PI); face5(x, 0, 2, 1.35, "shock"); x.restore();
  },
  /** a folded wet cloth */
  cloths7: (x) => {
    poly(x, [60, 330, 330, 400, 470, 290, 470, 340, 330, 455, 60, 385], "#4fb3d9"); poly(x, [60, 262, 330, 330, 470, 222, 470, 275, 330, 388, 60, 318], "#8ad6ee"); poly(x, [60, 230, 210, 120, 470, 180, 330, 300], "#a9e4f5"); poly(x, [60, 230, 330, 300, 330, 332, 60, 264], "#6cc4e4"); poly(x, [330, 300, 470, 180, 470, 222, 330, 332], "#4fb3d9");
    line(x, [130, 218, 252, 130], 14, "#fff"); line(x, [165, 228, 290, 138], 14, "#fff"); for (const [a, b] of [[130, 440], [250, 470], [400, 440]]) drop(x, a, b, 0.4, "#4aa3ee"); for (const a of [250, 320, 390]) { x.beginPath(); x.moveTo(a, 100); x.bezierCurveTo(a - 24, 76, a + 24, 54, a, 26); x.save(); x.lineWidth = 11; x.strokeStyle = "#8f9eae"; x.stroke(); x.restore(); }
  },
  /** flamingo leg and webbed foot */
  flamfoots7: (x) => { tube(x, [256, 20, 256, 350], 34, "#ff8a9a"); ell(x, 256, 130, 46, 42, "#ff5f7a"); curve(x, [256, 320, 190, 350, 100, 400, 40, 470, 90, 462, 130, 452, 160, 476, 190, 452, 226, 450, 256, 488, 286, 450, 322, 452, 352, 476, 382, 452, 422, 462, 472, 470, 412, 400, 322, 350, 256, 320], "#ff9fb0"); line(x, [256, 350, 70, 456], 11, "#e0546e"); line(x, [256, 350, 256, 466], 11, "#e0546e"); line(x, [256, 350, 442, 456], 11, "#e0546e"); },
  /** the flamingo with a label on the ankle (t = ankle) or a window on the hidden knee (t = knee) */
  flamlabs7: (x, t) => {
    ART7.flamingo1(x, "");
    if (t === "ankle") { label(x, "ANKLE", 8, 352, 196, 86); line(x, [204, 395, 246, 395], 13); poly(x, [232, 378, 256, 395, 232, 412], INK); }
    if (t === "knee") { ell(x, 298, 256, 80, 78, "#fff"); tube(x, [350, 222, 262, 254, 276, 316], 16, "#ff8a9a"); ell(x, 262, 254, 24, 24, "#f4402f"); label(x, "KNEE", 270, 24, 196, 86); line(x, [300, 112, 274, 200], 13); poly(x, [256, 196, 268, 224, 294, 206], INK); }
  },
  /** wall: a small food shop */
  shops7: (x) => {
    x.fillStyle = "#e2f3dc"; x.fillRect(6, 6, 500, 500); for (let i = 0; i < 9; i++) poly(x, [6 + i * 56, 6, 62 + i * 56, 6, 62 + i * 56, 56, 34 + i * 56, 78, 6 + i * 56, 56], i % 2 ? "#fff" : "#4cb870");
    box(x, 156, 95, 200, 72, 12, "#2f7a4a"); words(x, "SHOP", 256, 132, 170, 60, "#fff");
    for (const [b, c] of [[250, ["#e8352b", "#f08a2c", "#7ac943"]], [340, ["#ffd23d", "#b77be0", "#f08a2c"]]] as [number, string[]][]) { box(x, 30, b, 452, 14, 3, "#8a5a32"); for (let i = 0; i < 6; i++) { const a = 70 + i * 74; if (i % 2) box(x, a - 24, b - 58, 48, 56, 8, c[i % 3]); else ell(x, a, b - 26, 27, 26, c[i % 3]); } }
    box(x, 6, 390, 500, 116, 4, "#c98743"); for (let i = 0; i < 6; i++) { box(x, 20 + i * 82, 416, 66, 70, 8, "#e0a35c"); for (const q of [16, 50]) ell(x, 20 + i * 82 + q, 412, 15, 15, ["#e8352b", "#7ac943", "#f08a2c"][i % 3]); }
  },
};
