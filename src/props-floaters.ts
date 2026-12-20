// props and painted sets for ep-floaters: keys start with "floaters_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const squig = (x: X, a: number, b: number, k: number, w = 9, c = "#5a5a7a") => { x.save(); x.lineCap = "round"; x.lineWidth = w; x.strokeStyle = c; x.beginPath(); x.moveTo(a, b); for (let i = 1; i <= 6; i++) x.quadraticCurveTo(a + (i - 0.5) * 22 * k, b + (i % 2 ? -24 : 24) * k, a + i * 22 * k, b); x.stroke(); x.restore(); };
const eye = (x: X, t: string) => {
  ell(x, 256, 256, 220, 220, "#fff8f0"); x.save(); x.beginPath(); x.ellipse(256, 256, 214, 214, 0, 0, 7); x.clip(); x.globalAlpha = 0.35; ell(x, 256, 256, 200, 200, "#bfe6ff"); x.restore();
  ell(x, 470, 256, 26, 90, "#4aa3ee"); ell(x, 480, 256, 10, 40, INK); x.save(); x.lineWidth = 30; x.strokeStyle = "#ff8fa0"; x.beginPath(); x.arc(256, 256, 210, 2.2, 4.1); x.stroke(); x.restore();
  line(x, [60, 256, 10, 256], 26, "#ff8fa0");
  if (t === "clumps" || t === "light") for (const [a, b] of [[230, 200], [300, 300], [190, 320]]) squig(x, a - 40, b, 0.6, 10);
  if (t === "light") { x.save(); x.globalAlpha = 0.5; poly(x, [500, 220, 500, 292, 60, 360, 60, 150], "#ffe680"); x.restore(); for (const b of [190, 300, 330]) ell(x, 58, b, 10, 22, "#3a3550"); }
  if (t === "squig") squig(x, 180, 256, 1.1, 12);
};
export const P: Record<string, (x: X, t: string) => void> = {
  // sets
  floaters_sky: (x) => {
    rect(x, 6, 6, 500, 500, "#7fc8ff"); rect(x, 6, 6, 500, 120, "#5fb4f5"); for (const [a, b] of [[100, 170], [360, 110], [250, 250]]) { ell(x, a, b, 55, 26, "#fff"); ell(x, a + 38, b - 14, 36, 24, "#fff"); }
    x.beginPath(); x.moveTo(6, 380); x.quadraticCurveTo(160, 310, 300, 370); x.quadraticCurveTo(420, 330, 506, 360); x.lineTo(506, 506); x.lineTo(6, 506); x.closePath(); fs(x, "#7cc46a");
    for (const a of [60, 440]) { rect(x, a - 8, 330, 16, 60, "#8a5a32"); ell(x, a, 315, 40, 36, "#4fa85a"); } ell(x, 430, 60, 34, 34, "#ffd23d");
    for (let i = 0; i < 6; i++) { poly(x, [120 + i * 50, 420, 128 + i * 50, 400, 136 + i * 50, 420], "#5fae52"); }
  },
  floaters_wall: (x) => {
    rect(x, 6, 6, 500, 500, "#fbfbf6"); rect(x, 6, 420, 500, 86, "#c9a07a"); rect(x, 6, 410, 500, 12, "#fff");
    box(x, 330, 80, 120, 90, 6, "#ffd23d"); ell(x, 390, 125, 22, 22, "#f08a2c"); box(x, 60, 300, 60, 110, 8, "#5fb85a"); ell(x, 90, 290, 40, 34, "#4fa85a");
  },
  floaters_clinic: (x) => {
    rect(x, 6, 6, 500, 500, "#d8f0ea"); rect(x, 6, 400, 500, 106, "#9ab8c8");
    box(x, 50, 50, 170, 250, 8, "#fff"); words(x, "E", 135, 95, 80, 70); words(x, "F P", 135, 160, 100, 46); words(x, "T O Z", 135, 210, 110, 32); words(x, "L P E D", 135, 250, 120, 22);
    box(x, 280, 70, 180, 110, 10, "#fff"); ell(x, 370, 125, 70, 40, "#fff8f0"); ell(x, 370, 125, 30, 30, "#4aa3ee"); dot(x, 370, 125, 12);
    box(x, 290, 240, 150, 150, 10, "#fff"); poly(x, [345, 270, 385, 270, 385, 300, 415, 300, 415, 330, 385, 330, 385, 360, 345, 360, 345, 330, 315, 330, 315, 300, 345, 300], "#e8352b");
  },
  // props
  floaters_squig: (x) => { squig(x, 110, 256, 2.2, 22, "#6a6a8a"); dot(x, 110, 256, 18, "#6a6a8a"); },
  floaters_eye: (x, t) => eye(x, t),
  floaters_balloon: (x) => { ell(x, 256, 270, 200, 190, "#ff8fc7"); x.save(); x.globalAlpha = 0.5; ell(x, 256, 300, 170, 140, "#ffd0e6"); x.restore(); ell(x, 180, 190, 40, 24, "#fff", -0.6); poly(x, [236, 460, 276, 460, 256, 490], "#ff8fc7"); for (const [a, b] of [[220, 300], [300, 260], [280, 350]]) box(x, a - 20, b - 20, 40, 40, 6, "#f04a9a"); },
  floaters_threads: (x, t) => { box(x, 30, 60, 452, 392, 30, "#dff3ff"); const c = t === "clump"; for (let i = 0; i < 9; i++) { const y = 100 + i * 40; if (c && i > 2 && i < 7) continue; line(x, [60, y, 452, y], 8, "#7aa8d0"); } if (c) { x.save(); x.lineWidth = 8; x.strokeStyle = "#5a5a7a"; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(60, 220 + i * 40); x.bezierCurveTo(200, 260, 300, 240, 452, 220 + i * 40); x.stroke(); } x.restore(); ell(x, 256, 250, 60, 30, "#5a5a7a"); } },
  floaters_retina: (x) => { box(x, 40, 60, 432, 392, 30, "#ff9fb1"); for (const p of [[60, 200, 200, 260, 460, 180], [60, 330, 240, 300, 460, 360]]) line(x, p, 10, "#e8352b"); for (const [a, b] of [[180, 170], [320, 300], [230, 380]]) { x.save(); x.globalAlpha = 0.7; squig(x, a - 60, b, 0.9, 18, "#4a3550"); x.restore(); } },
  floaters_flash: (x) => { poly(x, [290, 20, 140, 280, 250, 280, 200, 492, 380, 200, 270, 200, 340, 20], "#fff36a"); },
};
