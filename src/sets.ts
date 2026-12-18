// Painted set backdrops (stage.flat), drawn in the 512 x 512 box and shown at 2x. Full scenes, so a shot never stands on a blank wall.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";

const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const tree = (x: X, a: number, b: number, k: number, c = "#5fb85a") => { rect(x, a - 8 * k, b, 16 * k, 70 * k, "#8a5a32"); for (const [u, v, r] of [[0, -10, 46], [-32, 10, 34], [32, 10, 34]]) ell(x, a + u * k, b + v * k, r * k, r * k * 0.9, c); };
const books = (x: X, a: number, b: number, n: number) => { const C = ["#e8352b", "#4a6fd0", "#3fb56b", "#ffd23d", "#c46ab0", "#f08a2c"]; let u = a; for (let i = 0; i < n; i++) { const w = 14 + (i * 7) % 9, h = 46 + (i * 13) % 18; rect(x, u, b - h, w, h, C[i % 6]); u += w + 2; } };

export const SETS: Record<string, (x: X, t: string) => void> = {
  // bedroom wall: night window with moon, shelf of books, poster, lamp, string lights
  bedwall: (x) => {
    rect(x, 6, 6, 500, 500, "#7d86d6"); for (let i = 0; i < 10; i++) line(x, [6 + i * 50, 6, 6 + i * 50, 506], 3, "#6f78c8");
    box(x, 40, 70, 170, 200, 10, "#fff3dc"); rect(x, 55, 85, 140, 170, "#1c2050"); ell(x, 150, 125, 26, 26, "#fff6c9"); ell(x, 162, 118, 22, 22, "#1c2050"); for (const [a, b] of [[80, 110], [100, 200], [170, 220], [75, 170]]) dot(x, a, b, 4, "#fff6c9"); line(x, [125, 85, 125, 255], 8); line(x, [55, 170, 195, 170], 8);
    poly(x, [30, 60, 120, 60, 110, 280, 40, 280], "#e86a80"); poly(x, [220, 60, 130, 60, 140, 280, 210, 280], "#e86a80");
    rect(x, 270, 150, 200, 14, "#8a5a32"); books(x, 280, 150, 8); rect(x, 270, 250, 200, 14, "#8a5a32"); books(x, 290, 250, 5); ell(x, 440, 225, 20, 25, "#5fb85a");
    box(x, 300, 300, 120, 150, 6, "#ffd23d"); words(x, "ZZZ", 360, 360, 90, 40); ell(x, 360, 415, 25, 18, "#f08a2c");
    x.save(); x.lineWidth = 4; x.beginPath(); x.moveTo(10, 30); x.quadraticCurveTo(256, 70, 502, 30); x.strokeStyle = INK; x.stroke(); x.restore(); for (let i = 0; i < 9; i++) dot(x, 30 + i * 56, 38 + Math.sin((i / 8) * Math.PI) * 18, 7, ["#ffd23d", "#ff8fc7", "#7cc9f7"][i % 3]);
  },
  // classroom: chalkboard, clock, flags, a big window
  classwall: (x) => {
    rect(x, 6, 6, 500, 500, "#f2d49a"); rect(x, 6, 380, 500, 126, "#c98a4a");
    box(x, 40, 90, 300, 190, 10, "#7b4527"); rect(x, 55, 105, 270, 160, "#2f5a3a"); x.save(); x.strokeStyle = "#e8f0e0"; x.lineWidth = 5; x.font = "800 34px Inter"; x.fillStyle = "#e8f0e0"; x.fillText("2 + 2 = ?", 190, 150); x.fillText("TEST TODAY", 190, 210); x.restore();
    ell(x, 420, 110, 50, 50, "#fff"); line(x, [420, 110, 420, 80], 6); line(x, [420, 110, 440, 118], 6);
    box(x, 370, 190, 110, 150, 8, "#fff3dc"); rect(x, 382, 202, 86, 126, "#9fd8ff"); line(x, [425, 202, 425, 328], 6);
    for (let i = 0; i < 7; i++) poly(x, [20 + i * 70, 20, 90 + i * 70, 20, 55 + i * 70, 60], ["#e8352b", "#ffd23d", "#4a6fd0", "#3fb56b"][i % 4]);
  },
  // park: sky, hills, trees, fence, bench
  parkbg: (x) => {
    rect(x, 6, 6, 500, 500, "#8fd0ff"); for (const [a, b] of [[110, 80], [380, 120]]) { ell(x, a, b, 50, 26, "#fff"); ell(x, a + 35, b - 12, 34, 24, "#fff"); }
    x.beginPath(); x.moveTo(6, 330); x.quadraticCurveTo(140, 230, 270, 320); x.quadraticCurveTo(390, 250, 506, 310); x.lineTo(506, 506); x.lineTo(6, 506); x.closePath(); fs(x, "#86c46a");
    tree(x, 70, 250, 1.4); tree(x, 430, 240, 1.6, "#4fa85a"); tree(x, 250, 280, 0.9, "#6cc46a");
    rect(x, 6, 380, 500, 126, "#9ad08a"); for (let i = 0; i < 13; i++) { rect(x, 14 + i * 40, 350, 16, 70, "#fff3dc"); } rect(x, 6, 365, 500, 10, "#fff3dc"); rect(x, 6, 395, 500, 10, "#fff3dc");
  },
  // lab: tiled wall, shelf with flasks, a chart, a sign
  labwall: (x) => {
    rect(x, 6, 6, 500, 500, "#dff3ff"); for (let i = 1; i < 10; i++) { line(x, [6, i * 50, 506, i * 50], 2, "#b8d8ec"); line(x, [i * 50, 6, i * 50, 506], 2, "#b8d8ec"); }
    rect(x, 40, 190, 230, 14, "#5b8fb0"); for (const [a, c] of [[70, "#3fb56b"], [130, "#ff8fc7"], [190, "#ffd23d"], [240, "#7cc9f7"]]) { rect(x, a - 8, 135, 16, 22, "#f2fbff"); ell(x, a, 172, 24, 20, c); }
    box(x, 300, 60, 180, 160, 8, "#fff"); line(x, [320, 190, 370, 150, 410, 165, 460, 90], 8, "#e8352b"); line(x, [320, 75, 320, 200, 470, 200], 5);
    box(x, 60, 40, 200, 60, 10, "#ffd23d"); words(x, "LAB", 160, 70, 150, 40);
  },
};
