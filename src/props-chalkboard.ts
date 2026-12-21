// props and painted sets for ep-chalkboard: keys start with "chalkboard_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const txt = (x: X, s: string, a: number, b: number, z: number, c = INK) => { x.save(); x.fillStyle = c; x.font = `800 ${z}px Inter`; x.textAlign = "center"; x.fillText(s, a, b); x.restore(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // front of the class: a big green chalkboard with scratches, clock and posters
  chalkboard_front: (x) => {
    rect(x, 6, 6, 500, 500, "#f2d9a8"); box(x, 40, 110, 432, 250, 10, "#c98a4a"); rect(x, 56, 126, 400, 218, "#2f6b4a");
    x.save(); x.fillStyle = "#e8f2ea"; x.font = "800 34px Inter"; x.fillText("2 + 2 = 4", 80, 180); x.restore();
    for (let i = 0; i < 4; i++) line(x, [300 + i * 22, 150, 320 + i * 22, 320], 4, "#e8f2ea"); box(x, 60, 360, 390, 18, 4, "#9a5a2c");
    ell(x, 256, 60, 36, 36, "#fff3dc"); line(x, [256, 60, 256, 40], 5); line(x, [256, 60, 270, 66], 5); box(x, 20, 400, 90, 90, 6, "#ffd23d"); box(x, 400, 400, 90, 90, 6, "#7cc9f7");
  },
  // a sound wave, whole or cut into pieces
  chalkboard_wave: (x, t) => { box(x, 20, 140, 472, 230, 20, "#fff3dc"); for (let i = 0; i < 3; i++) { const o = t === "cut" ? (i - 1) * 24 : 0, a = 40 + i * 145 + o; x.save(); x.beginPath(); for (let k = 0; k <= 40; k++) { const px = a + k * 3.4, py = 255 + Math.sin(k * 0.9 + i * 2) * (40 + i * 25); k ? x.lineTo(px, py) : x.moveTo(px, py); } x.lineWidth = 9; x.strokeStyle = ["#4a6fd0", "#e8352b", "#3fb56b"][i]; x.lineCap = "round"; x.stroke(); x.restore(); } if (t === "cut") for (const a of [181, 331]) line(x, [a, 150, a, 360], 5, "#4a4f66"); },
  // pitch bars: low, middle, high; the middle glows red when picked
  chalkboard_bars: (x, t) => { box(x, 20, 80, 472, 360, 20, "#fff3dc"); const H = [90, 150, 230, 280, 240, 140, 80]; H.forEach((h, i) => box(x, 50 + i * 60, 400 - h, 46, h, 8, t === "mid" && i >= 2 && i <= 4 ? "#e8352b" : "#9aa8b8")); txt(x, "LOW", 90, 470, 34); txt(x, "MID", 256, 470, 34, t === "mid" ? "#e8352b" : INK); txt(x, "HIGH", 420, 470, 34); },
  // a screaming mouth
  chalkboard_scream: (x) => { ell(x, 256, 260, 190, 210, "#fbeadf"); dot(x, 190, 180, 16); dot(x, 322, 180, 16); ell(x, 256, 330, 70, 100, INK); ell(x, 256, 380, 45, 35, "#e8352b"); for (const s of [-1, 1]) line(x, [256 + s * 200, 120, 256 + s * 240, 90], 10); },
  // ear canal as a funnel, small sound in, big sound out
  chalkboard_ear: (x) => { ell(x, 140, 256, 110, 160, "#f6c7a8"); ell(x, 150, 256, 55, 90, "#e8a888"); poly(x, [190, 210, 470, 240, 470, 272, 190, 302], "#e8a888"); for (let i = 0; i < 3; i++) line(x, [300 + i * 50, 256 - 10 - i * 14, 310 + i * 50, 256, 300 + i * 50, 256 + 10 + i * 14], 6 + i * 3, "#e8352b"); },
  // a brain scan: hearing area wired straight to the fear center
  chalkboard_scan: (x, t) => { box(x, 20, 40, 472, 432, 30, "#2f3a4a"); ell(x, 256, 250, 190, 150, "#7c8aa0"); ell(x, 150, 250, 50, 36, "#3fb56b"); ell(x, 330, 300, 38, 30, t === "on" ? "#e8352b" : "#4a4f66"); line(x, [195, 260, 295, 295], 10, "#ffd23d"); txt(x, "HEARING", 150, 145, 30, "#fff3dc"); txt(x, "FEAR", 340, 395, 30, "#fff3dc"); },
  // a cave ancestor yelling a warning on the savanna
  chalkboard_ape: (x) => { rect(x, 30, 30, 452, 452, "#ffd890"); rect(x, 30, 360, 452, 122, "#c9a24a"); ell(x, 420, 110, 45, 45, "#ff8a3d"); ell(x, 220, 330, 90, 120, "#7b4527"); ell(x, 220, 190, 70, 65, "#7b4527"); ell(x, 225, 205, 45, 40, "#e0a878"); dot(x, 205, 185, 9); dot(x, 245, 185, 9); ell(x, 225, 225, 16, 14, INK); line(x, [300, 150, 340, 120], 9); line(x, [310, 190, 360, 185], 9); },
};
