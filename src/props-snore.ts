// props and painted sets for ep-snore: keys start with "snore_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // sleepover living room at night: sofa, TV, string lights, night window
  snore_den: (x) => {
    rect(x, 6, 6, 500, 500, "#4a4f96"); rect(x, 6, 390, 500, 116, "#353a78");
    box(x, 330, 40, 150, 140, 8, "#1c1d4a"); ell(x, 420, 90, 22, 22, "#fff3c2"); for (const [a, b] of [[360, 70], [450, 150], [380, 150]]) dot(x, a, b, 4, "#fff");
    box(x, 40, 150, 230, 150, 10, "#2f3a4a"); rect(x, 58, 168, 194, 114, "#7cc9f7"); line(x, [155, 300, 155, 330], 14); line(x, [115, 330, 195, 330], 12);
    x.save(); x.lineWidth = 4; x.beginPath(); x.moveTo(6, 30); x.bezierCurveTo(150, 80, 350, 80, 506, 30); x.stroke(); x.restore(); for (let i = 0; i < 9; i++) { const a = 30 + i * 55; dot(x, a, 38 + Math.sin((a - 6) / 500 * 3.14) * 34, 9, ["#ffd23d", "#ff8fc7", "#3fb56b"][i % 3]); }
    box(x, 290, 250, 200, 140, 20, "#c45a7a"); box(x, 280, 230, 40, 160, 14, "#c45a7a"); box(x, 460, 230, 40, 160, 14, "#c45a7a");
  },
  // inside the throat: pink tunnel walls
  snore_throat: (x) => {
    rect(x, 6, 6, 500, 500, "#d95a72"); for (let i = 0; i < 4; i++) ell(x, 256, 256, 240 - i * 55, 240 - i * 55, ["#f08aa0", "#e06a86", "#c8476a", "#7a1f3a"][i]);
    for (const [a, b] of [[60, 80], [450, 90], [70, 440], [440, 430]]) ell(x, a, b, 30, 18, "#ffb4c4");
  },
  // the airway tube from the side; t: "" open, "narrow", "blocked"
  snore_tube: (x, t) => {
    const w = t === "narrow" ? 45 : t === "blocked" ? 22 : 95; box(x, 60, 40, 392, 432, 40, "#f3a6b4");
    rect(x, 256 - w, 40, w * 2, 432, "#fff3dc"); line(x, [256 - w, 40, 256 - w, 472], 10); line(x, [256 + w, 40, 256 + w, 472], 10);
    if (t === "blocked") ell(x, 170, 230, 90, 60, "#e8566e");
    for (let i = 0; i < 3; i++) line(x, [256, 400 - i * 130, 256, 340 - i * 130], 8, "#4a6fd0"); poly(x, [236, 100, 276, 100, 256, 65], "#4a6fd0");
  },
  // the soft flap (uvula) hanging at the back of the mouth; t "shake" adds wobble marks
  snore_flap: (x, t) => {
    ell(x, 256, 140, 230, 120, "#e06a86"); rect(x, 26, 20, 460, 100, "#e06a86"); x.beginPath(); x.moveTo(26, 120); x.lineTo(486, 120); x.stroke();
    const k = t === "shake" ? 0.25 : 0; x.save(); x.translate(256, 150); x.rotate(k); box(x, -38, 0, 76, 200, 38, "#f08aa0"); x.restore();
    if (t === "shake") for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(x, [256 + s * (90 + i * 30), 240 - i * 25, 256 + s * (110 + i * 30), 300 - i * 25], 8);
  },
  // a flag flapping on a pole
  snore_flag: (x) => { line(x, [90, 40, 90, 490], 18); x.beginPath(); x.moveTo(98, 60); x.bezierCurveTo(200, 20, 300, 120, 440, 70); x.lineTo(440, 250); x.bezierCurveTo(300, 300, 200, 200, 98, 240); x.closePath(); fs(x, "#e8352b"); for (let i = 0; i < 3; i++) line(x, [460, 100 + i * 60, 500, 100 + i * 60], 8); },
  // a cartoon chainsaw
  snore_saw: (x) => { box(x, 40, 190, 200, 150, 30, "#ff8a2a"); box(x, 60, 150, 110, 50, 20, "#2f3a4a"); box(x, 230, 220, 250, 80, 40, "#c8d0d8"); for (let i = 0; i < 10; i++) poly(x, [240 + i * 24, 220, 252 + i * 24, 205, 264 + i * 24, 220], "#9aa8b8"); dot(x, 120, 265, 22, "#fff3dc"); },
  // a pair of orange foam earplugs
  snore_plugs: (x) => { for (const [a, r] of [[170, -0.3], [340, 0.3]] as const) { x.save(); x.translate(a, 260); x.rotate(r); box(x, -55, -120, 110, 240, 50, "#ff8a2a"); line(x, [-30, -60, 30, -60], 6, "#c45a10"); x.restore(); } },
};
