// props and painted sets for ep-legbounce: keys start with "legbounce_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const txt = (x: X, s: string, a: number, b: number, z: number, c = INK) => { x.save(); x.fillStyle = c; x.font = `800 ${z}px Inter`; x.textAlign = "center"; x.fillText(s, a, b); x.restore(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // exam hall: big clock, "SILENCE" board, rows of windows
  legbounce_exam: (x) => {
    rect(x, 6, 6, 500, 500, "#d8e0f0"); rect(x, 6, 380, 500, 126, "#b8c0d8"); box(x, 120, 40, 270, 120, 10, "#2f4a3a"); txt(x, "TEST", 255, 95, 44, "#fff3dc"); txt(x, "NO TALKING", 255, 140, 28, "#fff3dc");
    ell(x, 450, 80, 42, 42, "#fff"); line(x, [450, 80, 450, 52], 6); line(x, [450, 80, 470, 90], 6);
    for (const a of [30, 200, 370]) { box(x, a, 200, 110, 140, 8, "#9fd8ff"); line(x, [a + 55, 200, a + 55, 340], 6); }
  },
  // inside the body: red muscle fibres
  legbounce_body: (x) => {
    rect(x, 6, 6, 500, 500, "#ffc2c9"); for (let i = 0; i < 7; i++) { const y = 40 + i * 68; box(x, 20, y, 472, 50, 25, "#e8352b"); for (let k = 0; k < 5; k++) line(x, [50 + k * 95, y + 14, 110 + k * 95, y + 36], 4, "#b8261d"); }
  },
  // a running track (the leg's dream)
  legbounce_track: (x) => {
    rect(x, 6, 6, 500, 260, "#9fd8ff"); ell(x, 420, 80, 40, 40, "#ffd23d"); rect(x, 6, 260, 500, 246, "#e8653b"); for (let i = 0; i < 5; i++) line(x, [6, 290 + i * 45, 506, 290 + i * 45], 6, "#fff3dc"); rect(x, 6, 200, 500, 60, "#3fb56b");
  },
  // a leg under a desk; t=up lifts the heel
  legbounce_leg: (x, t) => {
    box(x, 20, 30, 472, 60, 10, "#c98a4a"); const up = t === "up" ? 40 : 0;
    line(x, [120, 160, 300, 170, 330, 420 - up], 90); line(x, [120, 160, 300, 170, 330, 420 - up], 66, "#4a6fd0");
    box(x, 290, 410 - up, 160, 60, 26, "#f4402f"); line(x, [300, 470 - up, 450, 470 - up], 8, "#fff");
    if (t === "up") for (const a of [250, 470]) line(x, [a, 470, a + 10, 495], 6);
  },
  // a test paper with answer bubbles
  legbounce_test: (x) => { box(x, 90, 30, 332, 452, 10, "#fff"); txt(x, "FINAL TEST", 256, 85, 36); for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { ell(x, 160 + c * 64, 150 + r * 52, 17, 17, r === c % 3 ? "#2f3a4a" : "#fff"); } },
  // a sewing machine
  legbounce_sewing: (x) => { box(x, 60, 360, 392, 60, 14, "#9aa8b8"); box(x, 80, 140, 300, 90, 30, "#e8352b"); box(x, 80, 140, 80, 230, 20, "#e8352b"); box(x, 320, 220, 60, 80, 10, "#e8352b"); line(x, [350, 300, 350, 360], 6); dot(x, 230, 185, 18); },
};
