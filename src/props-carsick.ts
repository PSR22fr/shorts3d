// props and painted sets for ep-carsick: keys start with "carsick_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // inside the car: roof, side windows with trees rushing by, the back of the front seats
  carsick_car: (x) => {
    rect(x, 6, 6, 500, 500, "#5a6478"); rect(x, 6, 6, 500, 60, "#46506a");
    for (const a of [20, 270]) { box(x, a, 90, 222, 190, 30, INK); rect(x, a + 12, 102, 198, 166, "#9fd8ff"); rect(x, a + 12, 220, 198, 48, "#6cc46c"); for (let i = 0; i < 3; i++) { ell(x, a + 45 + i * 65, 200, 24, 30, "#3fa35b"); line(x, [a + 45 + i * 65, 225, a + 45 + i * 65, 245], 6, "#7b4527"); } for (let i = 0; i < 3; i++) line(x, [a + 30 + i * 60, 130 + i * 20, a + 80 + i * 60, 130 + i * 20], 5, "#fff"); }
    rect(x, 6, 300, 500, 206, "#3a3f52"); for (const a of [40, 290]) box(x, a, 320, 180, 186, 40, "#c94f3a"); for (const a of [80, 330]) box(x, a, 300, 100, 40, 14, "#a83e2c");
  },
  // a long road through hills, seen far ahead out the window
  carsick_road: (x) => {
    rect(x, 6, 6, 500, 500, "#9fd8ff"); ell(x, 410, 80, 40, 40, "#ffd23d"); ell(x, 120, 300, 200, 90, "#6cc46c"); ell(x, 400, 300, 200, 100, "#3fa35b"); rect(x, 6, 300, 500, 206, "#7cc96c");
    poly(x, [236, 300, 276, 300, 420, 506, 92, 506], "#5a6070"); for (let i = 0; i < 4; i++) rect(x, 252 - i * 2, 320 + i * 45, 8 + i * 4, 22 + i * 4, "#fff3dc");
    for (const [a, b] of [[60, 120], [180, 90], [330, 130]]) { ell(x, a, b, 40, 18, "#fff"); ell(x, a + 25, b - 8, 28, 16, "#fff"); }
  },
  // inside the ear: the curly balance loops, fluid inside (t = "slosh" tilts it)
  carsick_ear: (x, t) => {
    const s = t === "slosh" ? 40 : 0;
    for (const [cx, cy, r] of [[180, 200, 90], [330, 170, 80], [260, 330, 85]] as const) { x.save(); x.lineWidth = 64; x.strokeStyle = INK; x.beginPath(); x.arc(cx, cy, r, 0, 6.283); x.stroke(); x.lineWidth = 40; x.strokeStyle = "#fbd3bd"; x.stroke(); x.lineWidth = 24; x.strokeStyle = "#5ab0f0"; x.beginPath(); x.arc(cx, cy, r, 0.3 + s / 60, 3.6 + s / 30); x.stroke(); x.restore(); }
    ell(x, 255, 240, 50, 44, "#fbd3bd"); dot(x, 240, 230, 6); dot(x, 272, 230, 6);
  },
  // a book with tiny lines of words, perfectly still
  carsick_book: (x) => { box(x, 40, 110, 432, 300, 16, "#4a6fd0"); box(x, 60, 125, 190, 270, 6, "#fff3dc"); box(x, 262, 125, 190, 270, 6, "#fff3dc"); line(x, [256, 120, 256, 405], 6); for (let i = 0; i < 9; i++) { line(x, [80, 155 + i * 26, 230, 155 + i * 26], 4, "#8a8fa0"); line(x, [282, 155 + i * 26, 432, 155 + i * 26], 4, "#8a8fa0"); } },
  // a moldy sandwich with a skull flag: bad food
  carsick_badfood: (x) => { poly(x, [70, 380, 256, 150, 442, 380], "#e8c07a"); poly(x, [100, 360, 256, 175, 412, 360], "#9bc46a"); for (const [a, b] of [[200, 300], [300, 320], [250, 250]]) ell(x, a, b, 22, 16, "#5a8a3a"); line(x, [256, 150, 256, 50], 8); box(x, 256, 40, 120, 70, 6, INK); ell(x, 316, 70, 20, 20, "#fff"); },
};
