// props and painted sets for ep-stitch: keys start with "stitch_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const SKIN = "#fbeadf";
const burst = (x: X, a: number, b: number, r: number, c: string) => { const p: number[] = []; for (let i = 0; i < 16; i++) { const q = i % 2 ? r * 0.5 : r, t = (i * Math.PI) / 8; p.push(a + q * Math.cos(t), b + q * Math.sin(t)); } poly(x, p, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // running track: sky, stadium stands with a crowd, lane lines, finish banner
  stitch_track: (x) => {
    rect(x, 6, 6, 500, 500, "#8fd0ff"); ell(x, 420, 70, 40, 40, "#ffd23d");
    rect(x, 6, 150, 500, 170, "#7b8aa8"); for (let r = 0; r < 4; r++) { rect(x, 6, 160 + r * 40, 500, 8, "#5a6788"); for (let i = 0; i < 16; i++) dot(x, 20 + i * 32 + (r % 2) * 14, 185 + r * 40, 10, ["#e8352b", "#ffd23d", "#4a6fd0", "#3fb56b", "#ff8fc7"][(i + r) % 5]); }
    rect(x, 6, 320, 500, 186, "#d8603a"); for (let i = 0; i < 4; i++) line(x, [6, 350 + i * 40, 506, 350 + i * 40], 5, "#fff");
    rect(x, 60, 90, 8, 60, "#fff"); rect(x, 444, 90, 8, 60, "#fff"); box(x, 68, 95, 376, 40, 6, "#fff3dc"); for (let i = 0; i < 12; i++) rect(x, 80 + i * 30, 105, 15, 20, i % 2 ? INK : "#fff");
  },
  // diner: counter, menu board, big burger sign, stools
  stitch_diner: (x) => {
    rect(x, 6, 6, 500, 500, "#f4a6b8"); for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) rect(x, 6 + i * 42 + (j % 2) * 21, 400 + j * 35, 21, 35, (i + j) % 2 ? "#fff" : INK);
    box(x, 40, 50, 220, 150, 10, "#2f3a5a"); for (let i = 0; i < 4; i++) { line(x, [60, 80 + i * 30, 170, 80 + i * 30], 6, "#fff"); dot(x, 230, 80 + i * 30, 6, "#ffd23d"); }
    ell(x, 380, 120, 90, 50, "#e8a856"); rect(x, 290, 125, 180, 14, "#5fb85a"); rect(x, 295, 140, 170, 22, "#8a4a2a"); ell(x, 380, 165, 90, 25, "#e8a856");
    rect(x, 6, 300, 500, 30, "#e8352b"); rect(x, 20, 330, 470, 70, "#fff3dc");
  },
  // a bag inside a bag: the two-layer belly lining; "rub" shows friction sparks
  stitch_lining: (x, t) => {
    ell(x, 256, 270, 220, 200, "#ffc3cf"); ell(x, 256, 270, 175, 155, "#ffe3ea"); ell(x, 256, 270, 130, 112, "#ff9fb1");
    if (t === "rub") for (const [a, b] of [[90, 150], [420, 170], [110, 400], [400, 390], [256, 70]]) burst(x, a, b, 34, "#ffd23d");
    else for (const a of [0.6, 2.4, 4.2]) { const c = Math.cos(a), s = Math.sin(a); line(x, [256 + c * 200, 270 + s * 180, 256 + c * 200 - s * 40, 270 + s * 180 + c * 40], 10, "#ffffff"); }
  },
  // a torso cut-away: ribs line, stomach, lining around it; "full" bulges, "bounce" adds motion lines
  stitch_belly: (x, t) => {
    box(x, 110, 40, 292, 440, 120, SKIN); x.save(); x.beginPath(); x.roundRect(150, 140, 212, 300, 90); x.lineWidth = 18; x.strokeStyle = "#ff9fb1"; x.stroke(); x.restore();
    const full = t === "full" || t === "rub"; ell(x, 240, 270, full ? 95 : 65, full ? 85 : 55, "#ff8aa0"); if (full) { for (const [a, b] of [[210, 250], [260, 290], [230, 300]]) dot(x, a, b, 12, "#e8a856"); }
    if (t === "bounce" || t === "rub") for (const s of [-1, 1]) { line(x, [60, 256 + s * 60, 60, 256 + s * 140], 12); line(x, [452, 256 + s * 60, 452, 256 + s * 140], 12); poly(x, [40, 256 + s * 140, 80, 256 + s * 140, 60, 256 + s * 175], INK); }
    if (t === "rub") burst(x, 360, 200, 50, "#ffd23d");
    for (const b of [70, 105]) line(x, [160, b, 352, b], 8, "#e6c8b8");
  },
  // a sharp pain starburst
  stitch_stab: (x) => { burst(x, 256, 256, 230, "#f4402f"); burst(x, 256, 256, 120, "#ffd23d"); },
  stitch_burger: (x) => { ell(x, 256, 170, 210, 120, "#e8a856"); for (const [a, b] of [[180, 120], [256, 100], [330, 130], [220, 160]]) ell(x, a, b, 10, 6, "#fff3dc"); rect(x, 50, 240, 412, 30, "#5fb85a"); box(x, 60, 270, 392, 60, 25, "#8a4a2a"); rect(x, 70, 330, 372, 20, "#ffd23d"); box(x, 50, 350, 412, 80, 35, "#e8a856"); },
  stitch_cola: (x) => { poly(x, [150, 120, 362, 120, 330, 490, 182, 490], "#e8352b"); rect(x, 160, 250, 190, 70, "#fff"); box(x, 140, 90, 232, 40, 12, "#fff"); line(x, [290, 90, 340, 10], 20); line(x, [290, 90, 340, 10], 10, "#ffd23d"); },
};
