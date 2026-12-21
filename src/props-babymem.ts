// props and painted sets for ep-babymem: keys start with "babymem_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // nursery: pastel wall, a crib, a mobile, alphabet blocks
  babymem_nursery: (x) => {
    rect(x, 6, 6, 500, 500, "#d8ecff"); for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) dot(x, 40 + i * 85, 40 + k * 70 + (i % 2) * 30, 5);
    line(x, [256, 6, 256, 70], 5); line(x, [180, 70, 332, 70], 6); for (const [a, c] of [[180, "#ffd23d"], [256, "#ff8fc7"], [332, "#3fb56b"]] as const) ell(x, a, 105, 22, 22, c);
    box(x, 300, 230, 190, 170, 10, "#fff3dc"); for (let i = 0; i < 6; i++) line(x, [320 + i * 30, 250, 320 + i * 30, 380], 6);
    for (const [a, l, c] of [[40, "A", "#e8352b"], [110, "B", "#4a6fd0"], [75, "C", "#ffd23d"]] as const) { const y = l === "C" ? 290 : 350; box(x, a, y, 62, 62, 8, c); words(x, l, a + 31, y + 33, 50, 44); }
  },
  // the park: sky, trees, a sandbox with a bucket
  babymem_park: (x) => {
    rect(x, 6, 6, 500, 500, "#9fd8ff"); ell(x, 420, 80, 45, 45, "#ffd23d"); rect(x, 6, 330, 500, 176, "#7fcf6a");
    for (const a of [70, 200]) { rect(x, a - 12, 200, 24, 140, "#7b4527"); ell(x, a, 190, 70, 70, "#3fb56b"); }
    box(x, 280, 320, 210, 110, 10, "#c98a4a"); rect(x, 295, 335, 180, 80, "#f0d58a"); box(x, 360, 290, 50, 55, 8, "#e8352b");
  },
  // inside the brain: warm pink, folds, little sparks
  babymem_brain: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd0d6"); for (const [y, w] of [[110, 40], [260, 60], [420, 40]]) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(6, y); for (let i = 0; i < 5; i++) x.quadraticCurveTo(60 + i * 105, y - 60, 110 + i * 105, y); x.lineWidth = w + 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = w; x.strokeStyle = "#ff9fb0"; x.stroke(); x.restore(); }
    for (const [a, b] of [[90, 190], [400, 180], [250, 350], [60, 350], [450, 340]]) poly(x, [a, b - 18, a + 8, b - 4, a + 20, b, a + 8, b + 6, a, b + 18, a - 8, b + 6, a - 20, b, a - 8, b - 4], "#ffe36a");
  },
  // an empty baby photo frame with a question mark
  babymem_photo: (x) => { box(x, 70, 60, 372, 400, 20, "#c98a4a"); box(x, 105, 95, 302, 330, 10, "#fff3dc"); words(x, "?", 256, 260, 200, 220); },
  // a birthday cake with a 3 candle
  babymem_cake: (x, t) => { box(x, 90, 260, 332, 170, 30, "#ff8fc7"); box(x, 90, 250, 332, 50, 25, "#fff"); box(x, 220, 130, 72, 120, 10, "#7cc9f7"); words(x, t || "3", 256, 195, 70, 80); ell(x, 256, 105, 16, 26, "#ffd23d"); },
  // the hippocampus: a seahorse shape held up by scaffolding
  babymem_hippo: (x, t) => {
    x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(170, 110); x.bezierCurveTo(330, 60, 380, 200, 300, 260); x.bezierCurveTo(230, 310, 320, 400, 250, 440); x.bezierCurveTo(200, 470, 170, 420, 210, 400);
    x.lineWidth = 92; x.strokeStyle = INK; x.stroke(); x.lineWidth = 66; x.strokeStyle = "#ff8fa2"; x.stroke(); x.restore(); dot(x, 230, 120, 10);
    if (t !== "done") { for (const a of [80, 420]) line(x, [a, 60, a, 470], 12, "#ffd23d"); for (let y = 100; y < 470; y += 90) line(x, [80, y, 420, y], 10, "#ffd23d"); }
  },
  // lots of brand-new brain cells (little stars with tails)
  babymem_cells: (x) => { for (let i = 0; i < 9; i++) { const a = 90 + (i % 3) * 165, b = 110 + ((i / 3) | 0) * 150; line(x, [a, b, a + 40, b + 50], 8); ell(x, a, b, 30, 30, ["#ffd23d", "#7cc9f7", "#3fb56b"][i % 3]); dot(x, a, b, 8); } },
  // a pile of folders with blank labels
  babymem_files: (x) => { for (let i = 0; i < 7; i++) { const a = 60 + (i % 4) * 100 + (i > 3 ? 50 : 0), b = i > 3 ? 170 : 290; x.save(); x.translate(a + 80, b + 70); x.rotate((i % 3 - 1) * 0.25); box(x, -80, -70, 160, 140, 10, ["#ffd23d", "#e8a856", "#7cc9f7"][i % 3]); box(x, -50, -40, 100, 30, 6, "#fff"); x.restore(); } },
  // a shovel full of sand
  babymem_sand: (x) => { line(x, [120, 90, 270, 300], 22); poly(x, [240, 270, 400, 300, 430, 430, 290, 450, 230, 380], "#e8352b"); ell(x, 330, 350, 80, 50, "#f0d58a"); },
};
