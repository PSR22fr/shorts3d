// props and painted sets for ep-earpop: keys start with "earpop_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // plane cabin: overhead bins, three oval windows with sky, seatbelt light, blue carpet
  earpop_cabin: (x) => {
    rect(x, 6, 6, 500, 500, "#e4e9f0"); rect(x, 6, 6, 500, 110, "#cfd6e2"); for (let i = 0; i < 4; i++) box(x, 14 + i * 124, 20, 116, 80, 12, "#f4f6fa");
    rect(x, 6, 400, 500, 106, "#3d5aa8"); for (let i = 0; i < 10; i++) dot(x, 30 + i * 50, 450 + (i % 2) * 20, 6, "#6f8ad6");
    for (const a of [90, 256, 422]) { box(x, a - 50, 170, 100, 140, 50, "#9aa4b4"); box(x, a - 38, 182, 76, 116, 38, "#8fd0ff"); ell(x, a - 8, 250, 26, 12, "#ffffff"); ell(x, a + 12, 242, 18, 10, "#ffffff"); }
    box(x, 206, 120, 100, 36, 10, "#2a2f3a"); ell(x, 236, 138, 10, 10, "#ffd23d"); ell(x, 276, 138, 10, 10, "#ffd23d");
    line(x, [6, 340, 506, 340], 6, "#b9c2d0");
  },
  // inside the ear: outer ear, canal, eardrum, the little air room, and the tube down to the throat
  earpop_ear: (x) => {
    rect(x, 6, 6, 500, 500, "#f7c6b8"); for (let i = 0; i < 8; i++) ell(x, 40 + i * 65, 470 - (i % 3) * 20, 30, 18, "#eeb2a2");
    x.beginPath(); x.moveTo(20, 90); x.bezierCurveTo(150, 40, 170, 200, 120, 240); x.bezierCurveTo(170, 300, 120, 420, 20, 400); fs(x, "#f2a68f");
    rect(x, 110, 215, 150, 50, "#7a3b3b"); ell(x, 268, 240, 14, 46, "#ffe6a8");
    ell(x, 350, 230, 80, 90, "#b6e3ff"); for (const [a, b] of [[330, 200], [370, 250], [340, 270], [380, 200]]) ell(x, a, b, 10, 10, "#ffffff");
    x.beginPath(); x.moveTo(360, 315); x.quadraticCurveTo(380, 400, 330, 490); x.lineTo(380, 490); x.quadraticCurveTo(420, 400, 395, 312); fs(x, "#e8907a");
    dot(x, 470, 120, 30, "#e88aa0"); line(x, [440, 60, 470, 160], 8, "#c45a7a");
  },
  // doctor's room: eye chart, cabinet, a plant, tissues
  earpop_clinic: (x) => {
    rect(x, 6, 6, 500, 500, "#cdebd6"); rect(x, 6, 390, 500, 116, "#9ec7b0");
    box(x, 50, 70, 150, 220, 8, "#ffffff"); for (let i = 0; i < 5; i++) words(x, ["E", "F P", "T O Z", "L P E D", "P E C F D"][i], 125, 100 + i * 40, 120 - i * 10, 40 - i * 5);
    box(x, 280, 200, 180, 190, 8, "#f4f6fa"); line(x, [370, 200, 370, 390], 6); dot(x, 355, 300, 6); dot(x, 385, 300, 6);
    box(x, 300, 160, 60, 40, 6, "#7cc9f7"); ell(x, 330, 150, 18, 14, "#ffffff"); ell(x, 440, 150, 30, 40, "#5fb85a"); box(x, 420, 170, 40, 30, 6, "#c46a3a");
    box(x, 240, 60, 200, 70, 8, "#ffd23d"); ell(x, 300, 95, 22, 28, "#f2a68f"); line(x, [340, 95, 420, 95], 8, "#e8352b");
  },
  // the eardrum: flat, or pushed out like a balloon
  earpop_drum: (x, t) => { ell(x, 256, 256, 210, 210, "#c98a6a"); const o = t === "out"; ell(x, 256, 256, o ? 185 : 170, o ? 185 : 170, o ? "#ffb3a0" : "#ffe6a8"); if (o) { ell(x, 210, 200, 40, 25, "#ffffff", -0.5); for (let i = 0; i < 6; i++) { const a = i * 1.05; line(x, [256 + Math.cos(a) * 120, 256 + Math.sin(a) * 120, 256 + Math.cos(a) * 170, 256 + Math.sin(a) * 170], 8, "#e8352b"); } } else line(x, [256, 150, 256, 330], 10, "#c98a6a"); },
  // balance: inside air vs outside air; t = "even" or "tilt"
  earpop_scale: (x, t) => { const r = t === "tilt" ? 0.35 : 0, c = Math.cos(r), s = Math.sin(r); poly(x, [216, 470, 296, 470, 266, 200, 246, 200], "#8a5a32"); line(x, [256 - 190 * c, 200 - 190 * s, 256 + 190 * c, 200 + 190 * s], 18);
    for (const [k, col, n] of [[-1, "#f4402f", 6], [1, "#7cc9f7", t === "tilt" ? 2 : 6]] as const) { const a = 256 + k * 190 * c, b = 200 + k * 190 * s; line(x, [a, b, a, b + 60], 8); ell(x, a, b + 100, 70, 45, col); for (let i = 0; i < n; i++) dot(x, a - 40 + (i % 3) * 40, b + 85 + Math.floor(i / 3) * 30, 9, "#ffffff"); } dot(x, 256, 200, 22, "#ffd23d"); },
  // the tube to the throat: shut (pinched), open, or blocked with snot
  earpop_tube: (x, t) => { const w = t === "shut" ? 18 : 60; x.beginPath(); x.moveTo(256 - 70, 30); x.quadraticCurveTo(256 - w, 256, 256 - 70, 482); x.lineTo(256 + 70, 482); x.quadraticCurveTo(256 + w, 256, 256 + 70, 30); fs(x, "#e8907a"); if (t === "open") for (let i = 0; i < 4; i++) dot(x, 256, 90 + i * 110, 14, "#ffffff"); if (t === "snot") { ell(x, 256, 256, 62, 90, "#9bd447"); dot(x, 236, 220, 10, "#d8f59a"); } },
};
