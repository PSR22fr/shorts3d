// props and painted sets for ep-funnybone: keys start with "funnybone_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const SKIN = "#fbeadf", NERVE = "#ffd23d";
const zig = (x: X, a: number, b: number, k: number) => poly(x, [a, b - 40 * k, a - 25 * k, b + 5 * k, a, b + 5 * k, a - 15 * k, b + 45 * k, a + 25 * k, b - 8 * k, a + 2 * k, b - 8 * k], "#ffd23d");
export const P: Record<string, (x: X, t: string) => void> = {
  // kitchen: tiled wall, cupboards, fridge, a sharp counter corner
  funnybone_kitchen: (x) => {
    rect(x, 6, 6, 500, 500, "#fff3dc"); for (let i = 1; i < 10; i++) { line(x, [6, 180 + i * 22, 506, 180 + i * 22], 2, "#e6d6b8"); }
    for (const a of [30, 150, 270]) { box(x, a, 30, 110, 120, 8, "#7cc9f7"); dot(x, a + 90, 90, 7); }
    box(x, 400, 40, 90, 340, 12, "#e6eef5"); line(x, [400, 170, 490, 170], 6); line(x, [415, 110, 415, 150], 8); line(x, [415, 200, 415, 250], 8);
    rect(x, 6, 300, 380, 30, "#c98a4a"); rect(x, 20, 330, 360, 150, "#7cc9f7"); for (const a of [40, 160, 280]) { box(x, a, 345, 90, 120, 6, "#9fd8ff"); }
    ell(x, 120, 270, 40, 25, "#e8352b"); line(x, [250, 300, 250, 230, 290, 230], 10, "#8a8a9a");
  },
  // doctor's office: eye chart, skeleton poster, certificate, plant
  funnybone_clinic: (x) => {
    rect(x, 6, 6, 500, 500, "#cfeee0"); rect(x, 6, 400, 500, 106, "#7fa8c8");
    box(x, 40, 60, 140, 200, 8, "#fff"); words(x, "E", 110, 100, 60, 60); words(x, "F P", 110, 150, 80, 36); words(x, "T O Z", 110, 190, 100, 26); words(x, "L P E D", 110, 225, 110, 18);
    box(x, 220, 50, 140, 260, 8, "#2f3a5a"); ell(x, 290, 90, 26, 28, "#fff"); line(x, [290, 120, 290, 220], 10, "#fff"); for (const b of [140, 160, 180]) line(x, [265, b, 315, b], 6, "#fff"); line(x, [290, 130, 250, 200, 245, 250], 8, "#fff"); line(x, [290, 130, 330, 200, 335, 250], 8, "#fff"); line(x, [290, 220, 265, 300], 8, "#fff"); line(x, [290, 220, 315, 300], 8, "#fff"); dot(x, 250, 200, 10, "#ffd23d");
    box(x, 390, 70, 100, 80, 6, "#fff3dc"); ell(x, 440, 130, 14, 14, "#e8352b"); line(x, [405, 95, 475, 95], 5); line(x, [405, 110, 475, 110], 5);
    box(x, 400, 320, 60, 80, 8, "#e86a40"); for (const [a, r] of [[415, -0.5], [430, 0], [445, 0.5]]) ell(x, a, 290, 16, 38, "#4fa85a", r);
    box(x, 40, 300, 300, 30, 8, "#fff"); line(x, [60, 330, 60, 400], 10); line(x, [320, 330, 320, 400], 10);
  },
  // an arm from shoulder to fingers with the yellow nerve running down it; "zap" lights it up
  funnybone_arm: (x, t) => {
    const z = t === "zap"; x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(60, 120); x.lineTo(250, 260); x.lineTo(430, 120); x.lineWidth = 120; x.strokeStyle = INK; x.stroke(); x.lineWidth = 94; x.strokeStyle = SKIN; x.stroke(); x.restore();
    for (let i = 0; i < 4; i++) line(x, [430, 120, 460 + i * 8, 40 + i * 20], 30, INK); for (let i = 0; i < 4; i++) line(x, [430, 120, 460 + i * 8, 40 + i * 20], 16, SKIN);
    line(x, [40, 100, 250, 280, 445, 110, 470, 95], z ? 22 : 12, z ? "#ffef5a" : NERVE); if (z) { zig(x, 250, 330, 1.2); zig(x, 380, 210, 0.9); zig(x, 480, 160, 0.8); }
  },
  // elbow cut open: thin skin, the nerve, the bone underneath; "squash" flattens the nerve
  funnybone_elbow: (x, t) => {
    const sq = t === "squash"; ell(x, 256, 380, 230, 120, "#f2f0e6"); ell(x, 256, 380, 120, 60, "#e6e0c8");
    x.save(); x.beginPath(); x.ellipse(256, 270, 240, 70, 0, Math.PI, 0); x.lineWidth = 60; x.strokeStyle = INK; x.stroke(); x.lineWidth = 36; x.strokeStyle = "#f6c3a8"; x.stroke(); x.restore();
    ell(x, 256, 290, sq ? 90 : 60, sq ? 14 : 38, sq ? "#ffef5a" : NERVE); if (sq) { box(x, 150, 70, 212, 120, 30, "#c98a4a"); zig(x, 120, 270, 1); zig(x, 400, 270, 1); }
  },
  // a power cable with a bare, sparking middle
  funnybone_cable: (x) => { box(x, 10, 220, 190, 70, 30, "#3a3540"); box(x, 312, 220, 190, 70, 30, "#3a3540"); line(x, [200, 240, 312, 240], 12, "#e8a856"); line(x, [200, 270, 312, 270], 12, "#e8a856"); zig(x, 256, 150, 1.1); zig(x, 256, 370, 0.9); },
  // a hand; "tingle" makes the ring and pinky fingers buzz yellow
  funnybone_hand: (x, t) => {
    const g = t === "tingle"; box(x, 140, 250, 230, 210, 70, SKIN);
    [[150, 0.4], [200, 0], [250, 0], [300, 0]].forEach(([a], i) => { const hot = g && i < 2; box(x, a - 10, i === 0 ? 150 : 90 - i * 5, 52, 190, 26, hot ? "#ffe66a" : SKIN); });
    poly(x, [370, 330, 450, 250, 480, 280, 400, 380], SKIN); if (g) for (const a of [160, 210]) { zig(x, a, 70, 0.7); }
  },
  // the upper arm bone (humerus)
  funnybone_bone: (x) => { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(120, 120); x.lineTo(392, 392); x.lineWidth = 90; x.strokeStyle = INK; x.stroke(); x.lineWidth = 64; x.strokeStyle = "#fff8e6"; x.stroke(); x.restore(); for (const [a, b] of [[90, 120], [120, 90], [392, 420], [420, 392]]) ell(x, a, b, 62, 62, "#fff8e6"); },
};
