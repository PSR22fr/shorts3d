// props and painted sets for ep-shower: keys start with "shower_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // bathroom: blue tiles, a shower head, a little window, a towel
  shower_bath: (x) => {
    rect(x, 6, 6, 500, 500, "#bfe3f2"); for (let i = 0; i < 11; i++) line(x, [6, 6 + i * 50, 506, 6 + i * 50], 3, "#93c7dd"); for (let i = 0; i < 11; i++) line(x, [6 + i * 50, 6, 6 + i * 50, 506], 3, "#93c7dd");
    line(x, [330, 40, 330, 110, 260, 110], 18); line(x, [330, 40, 330, 110, 260, 110], 8, "#c5d5e2"); poly(x, [200, 150, 300, 150, 280, 100, 220, 100], "#c5d5e2");
    box(x, 380, 60, 100, 110, 10, "#fff3dc"); rect(x, 392, 72, 76, 86, "#9fd8ff"); box(x, 30, 200, 80, 200, 12, "#ff8fc7"); line(x, [30, 230, 110, 230], 6, "#fff3dc");
  },
  // your desk at night: lamp, crumpled paper, a scribbled page
  shower_desk: (x) => {
    rect(x, 6, 6, 500, 500, "#4a4f8a"); box(x, 60, 40, 170, 130, 10, "#1c1d4a"); ell(x, 150, 90, 26, 26, "#fff3a0"); rect(x, 6, 330, 500, 176, "#7b4527");
    line(x, [380, 330, 380, 180, 300, 140], 14); poly(x, [260, 120, 340, 120, 330, 165, 270, 165], "#ffd23d"); poly(x, [270, 165, 330, 165, 380, 330, 220, 330], "rgba(255,230,120,.35)");
    box(x, 120, 270, 170, 70, 6, "#fff"); for (let i = 0; i < 3; i++) line(x, [135, 285 + i * 16, 180 + i * 30, 290 + i * 14, 270, 284 + i * 16], 4, "#4a6fd0");
    for (const [a, b] of [[70, 370], [330, 395], [430, 360]]) ell(x, a, b, 30, 24, "#fff3dc");
  },
  // the inside of your head: soft purple with folds
  shower_head: (x) => {
    rect(x, 6, 6, 500, 500, "#cdb8f2"); for (const [y, c] of [[80, "#b9a2e8"], [200, "#b9a2e8"], [330, "#b9a2e8"], [450, "#b9a2e8"]] as const) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(6, y); x.bezierCurveTo(130, y - 50, 260, y + 50, 506, y - 10); x.lineWidth = 34; x.strokeStyle = c; x.stroke(); x.restore(); }
  },
  // focus mode: one tight loop track, with a ball going round
  shower_track: (x, t) => {
    ell(x, 256, 256, 200, 120, INK); ell(x, 256, 256, 180, 100, "#ffd23d"); ell(x, 256, 256, 120, 50, INK); ell(x, 256, 256, 106, 38, "#cdb8f2");
    const a = Number(t || 0); ell(x, 256 + Math.cos(a) * 150, 256 + Math.sin(a) * 75, 30, 30, INK); ell(x, 256 + Math.cos(a) * 150, 256 + Math.sin(a) * 75, 22, 22, "#f4402f");
  },
  // wander mode: a loose wiggly path through scattered memory dots
  shower_wander: (x, t) => {
    const C = ["#f4402f", "#3fb56b", "#4a6fd0", "#ff8fc7", "#ffd23d", "#e8a856", "#7cc9f7"]; const Pp = [[70, 120], [190, 70], [420, 110], [300, 230], [110, 330], [250, 430], [440, 390]];
    x.save(); x.lineCap = "round"; x.setLineDash([18, 16]); x.beginPath(); x.moveTo(70, 120); x.bezierCurveTo(300, 0, 500, 200, 300, 230); x.bezierCurveTo(60, 270, 40, 470, 250, 430); x.bezierCurveTo(380, 400, 470, 430, 440, 390); x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.restore();
    Pp.forEach(([a, b], i) => { ell(x, a, b, 34, 34, INK); ell(x, a, b, 26, 26, C[i]); });
    if (t === "click") { line(x, [300, 230, 110, 330], 14, "#ffd23d"); ell(x, 205, 280, 40, 40, "#fff3dc"); }
  },
  // a light bulb, the idea
  shower_bulb: (x) => { ell(x, 256, 200, 150, 150, "#fff3a0"); ell(x, 256, 200, 130, 130, "#ffd23d"); box(x, 196, 330, 120, 100, 18, "#9aa8b8"); for (let i = 0; i < 3; i++) line(x, [200, 355 + i * 25, 312, 355 + i * 25], 6); line(x, [226, 250, 256, 190, 286, 250], 10, "#e8a856"); },
  // a basket of laundry with a folded shirt
  shower_laundry: (x) => { box(x, 80, 240, 352, 230, 30, "#e8c27a"); for (let i = 0; i < 6; i++) line(x, [120 + i * 55, 260, 120 + i * 55, 450], 5, "#c99a4a"); ell(x, 200, 240, 90, 50, "#7cc9f7"); ell(x, 330, 230, 80, 50, "#ff8fc7"); box(x, 170, 110, 170, 90, 14, "#3fb56b"); line(x, [255, 120, 255, 190], 5); },
  // a shampoo bottle
  shower_shampoo: (x) => { box(x, 220, 30, 72, 60, 10, "#fff"); box(x, 160, 80, 192, 400, 50, "#ff8fc7"); box(x, 185, 200, 142, 150, 20, "#fff3dc"); words(x, "SHAMPOO", 256, 275, 120, 34, "#e8352b"); },
};
