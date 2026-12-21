// props and painted sets for ep-rubeyes: keys start with "rubeyes_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
// one light-catching cell (a rod): "fire" makes it glow with a spark on top
const cell = (x: X, a: number, b: number, fire: boolean) => { box(x, a - 22, b - 80, 44, 160, 22, fire ? "#ffd23d" : "#ff8fc7"); ell(x, a, b - 50, 14, 22, fire ? "#fff3dc" : "#ffc2e0"); if (fire) poly(x, [a, b - 140, a - 14, b - 100, a, b - 105, a - 8, b - 82, a + 14, b - 118, a + 2, b - 114], "#fff3dc"); };
export const P: Record<string, (x: X, t: string) => void> = {
  // inside the eye: dark round chamber, the pink retina at the back with vessels
  rubeyes_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#2a1f4a"); ell(x, 256, 256, 230, 230, "#4a3470"); ell(x, 256, 256, 170, 170, "#ff9fb5");
    for (const r of [0, 1.3, 2.6, 4]) line(x, [256, 256, 256 + Math.cos(r) * 90, 256 + Math.sin(r) * 90, 256 + Math.cos(r + 0.4) * 165, 256 + Math.sin(r + 0.4) * 165], 7, "#e8352b");
    ell(x, 256, 256, 32, 32, "#ffe2b8"); for (const [a, b] of [[60, 70], [450, 90], [80, 440], [440, 430]]) dot(x, a, b, 6, "#fff3dc");
  },
  // ancient Greece: columns, a blue sky, a sea line
  rubeyes_greek: (x) => {
    rect(x, 6, 6, 500, 500, "#8fd0ff"); rect(x, 6, 330, 500, 60, "#3a7bd5"); rect(x, 6, 390, 500, 116, "#f2deb0"); ell(x, 420, 80, 40, 40, "#ffd23d");
    poly(x, [40, 150, 256, 60, 472, 150], "#fff3dc"); for (let i = 0; i < 5; i++) { box(x, 60 + i * 88, 160, 40, 240, 6, "#fff3dc"); for (let k = 0; k < 3; k++) line(x, [70 + i * 88 + k * 10, 175, 70 + i * 88 + k * 10, 385], 3, "#d8c8a0"); }
  },
  // the light show you see: "swirl", "check", "blob" or all of them
  rubeyes_show: (x, t) => {
    ell(x, 256, 256, 240, 240, "#140c2a");
    if (t === "check" || t === "") for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) if ((i + k) % 2) { const a = 100 + i * 52, b = 100 + k * 52; if (Math.hypot(a - 230, b - 230) < 170) box(x, a, b, 50, 50, 4, ["#3fb56b", "#7cc9f7"][i % 2]); }
    if (t === "swirl" || t === "") { x.save(); x.lineWidth = 16; x.strokeStyle = "#ff8fc7"; x.beginPath(); for (let a = 0; a < 18; a += 0.2) x.lineTo(256 + Math.cos(a) * a * 11, 256 + Math.sin(a) * a * 11); x.stroke(); x.restore(); }
    if (t === "blob" || t === "") for (const [a, b, r, c] of [[170, 170, 60, "#a35cff"], [340, 320, 70, "#c07bff"], [330, 160, 40, "#ffd23d"]] as const) { x.globalAlpha = 0.85; ell(x, a, b, r, r * 0.8, c); x.globalAlpha = 1; }
  },
  // a row of light cells; "fire" lights them all up
  rubeyes_cells: (x, t) => { rect(x, 30, 380, 452, 60, "#e8524a"); for (let i = 0; i < 6; i++) cell(x, 75 + i * 72, 300, t === "fire"); },
  // eyeball from the side with a finger pressing on it; "push" dents it and adds sparks
  rubeyes_eye: (x, t) => {
    const p = t === "push"; ell(x, 230, 256, p ? 165 : 180, 180, "#ffffff"); ell(x, 80 + (p ? 15 : 0), 256, 40, 80, "#4a8fd0"); ell(x, 70 + (p ? 15 : 0), 256, 18, 40, INK);
    x.save(); x.beginPath(); x.ellipse(230, 256, p ? 165 : 180, 180, 0, -1.2, 1.2); x.lineWidth = 22; x.strokeStyle = "#ff8fc7"; x.stroke(); x.restore();
    box(x, 300, p ? 40 : 10, 90, 150, 40, "#fbeadf"); ell(x, 345, p ? 70 : 40, 26, 18, "#fff3dc");
    if (p) for (const [a, b] of [[390, 200], [410, 280], [380, 350]]) poly(x, [a, b - 26, a - 12, b + 4, a, b + 2, a - 6, b + 26, a + 12, b - 4, a + 2, b - 4], "#ffd23d");
  },
  // a Greek scroll with an eye doodle
  rubeyes_scroll: (x) => { box(x, 70, 120, 372, 270, 10, "#f2deb0"); for (const a of [60, 452]) ell(x, a, 255, 26, 145, "#d8c090"); ell(x, 256, 230, 70, 36, "#fff"); dot(x, 256, 230, 20); for (let i = 0; i < 3; i++) line(x, [130, 300 + i * 26, 382, 300 + i * 26], 6, "#a8885a"); },
  // a cinema ticket that says FREE
  rubeyes_ticket: (x) => { box(x, 40, 150, 432, 210, 20, "#ffd23d"); line(x, [150, 160, 150, 350], 6); x.save(); x.fillStyle = INK; x.font = "900 90px Inter"; x.textAlign = "center"; x.fillText("FREE", 310, 290); x.restore(); for (let i = 0; i < 5; i++) dot(x, 95, 185 + i * 35, 8); },
};
