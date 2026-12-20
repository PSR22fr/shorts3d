// props and painted sets for ep-breath: keys start with "breath_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // sets: inside the mouth, the kitchen
  breath_mouth: (x) => {
    rect(x, 6, 6, 500, 500, "#c23a5a"); ell(x, 256, 280, 200, 170, "#6a1830"); ell(x, 256, 330, 120, 80, "#3a0a1a");
    for (let i = 0; i < 8; i++) box(x, 20 + i * 60, 6, 52, 80 + (i % 2) * 10, 14, "#fffbea"); for (let i = 0; i < 8; i++) box(x, 20 + i * 60, 420 - (i % 2) * 10, 52, 86, 14, "#fffbea");
    x.beginPath(); x.moveTo(6, 506); x.quadraticCurveTo(256, 360, 506, 506); x.closePath(); fs(x, "#ff7a9a"); line(x, [256, 430, 256, 500], 6, "#d8506e");
    ell(x, 256, 150, 22, 40, "#ff8fa8");
  },
  breath_kitchen: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe6a8"); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) rect(x, 6 + i * 50, 250 + j * 40, 50, 40, (i + j) % 2 ? "#fff" : "#bfe6ff");
    rect(x, 6, 410, 500, 96, "#b8742c"); box(x, 60, 60, 160, 140, 8, "#fff3dc"); rect(x, 75, 75, 130, 110, "#9fd8ff"); ell(x, 170, 110, 22, 22, "#ffd23d");
    box(x, 300, 40, 170, 120, 6, "#e8a856"); line(x, [385, 40, 385, 160], 6); dot(x, 370, 100, 6); dot(x, 400, 100, 6);
    ell(x, 420, 205, 40, 40, "#fff"); line(x, [420, 205, 420, 182], 5); line(x, [420, 205, 436, 212], 5);
  },
  // props
  breath_germ: (x, t) => { const c = t === "party" ? "#b85aff" : "#6ad04a"; ell(x, 256, 280, 150, 130, c); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; line(x, [256 + Math.cos(a) * 150, 280 + Math.sin(a) * 130, 256 + Math.cos(a) * 200, 280 + Math.sin(a) * 175], 12); } dot(x, 210, 250, 18); dot(x, 300, 250, 18); dot(x, 216, 244, 6, "#fff"); dot(x, 306, 244, 6, "#fff"); x.beginPath(); x.arc(256, 300, 40, 0.2, Math.PI - 0.2); x.stroke(); if (t === "party") { poly(x, [256, 30, 210, 160, 302, 160], "#ffd23d"); dot(x, 256, 30, 14, "#e8352b"); } if (t === "eat") ell(x, 256, 325, 30, 24, INK); },
  breath_spit: (x) => { x.beginPath(); x.moveTo(20, 380); for (let i = 0; i < 6; i++) x.quadraticCurveTo(60 + i * 80, i % 2 ? 260 : 200, 100 + i * 80, 300); x.lineTo(500, 480); x.lineTo(20, 480); x.closePath(); fs(x, "#9fd8ff"); for (const [a, b] of [[120, 340], [300, 360], [420, 320]]) ell(x, a, b, 22, 14, "#e6f6ff"); },
  breath_cloud: (x, t) => { const c = t === "egg" ? "#d8d040" : "#8fd04a"; for (const [a, b, r] of [[180, 280, 110], [320, 260, 120], [250, 180, 100], [370, 360, 80], [150, 380, 80]]) ell(x, a, b, r, r * 0.85, c); for (const p of [[200, 240, 230, 200, 210, 160], [310, 230, 340, 190, 320, 150]]) line(x, p, 10, "#4a7a20"); },
  breath_egg: (x) => { ell(x, 256, 290, 150, 190, "#f6efd8"); line(x, [130, 260, 180, 300, 220, 250, 270, 310, 320, 250, 380, 300], 10); for (const [a, b] of [[200, 380], [310, 400]]) ell(x, a, b, 30, 20, "#c8b860"); },
  breath_tongue: (x) => { x.beginPath(); x.moveTo(110, 60); x.lineTo(402, 60); x.quadraticCurveTo(440, 380, 256, 480); x.quadraticCurveTo(72, 380, 110, 60); fs(x, "#ff7a9a"); line(x, [256, 80, 256, 380], 8, "#d8506e"); for (const [a, b] of [[180, 140], [320, 170], [220, 260], [300, 300], [256, 390]]) { ell(x, a, b, 26, 22, "#6ad04a"); dot(x, a - 8, b - 4, 5); dot(x, a + 8, b - 4, 5); } },
  breath_brush: (x) => { box(x, 40, 230, 330, 50, 24, "#4a9ff0"); box(x, 360, 200, 120, 60, 10, "#fff"); for (let i = 0; i < 6; i++) line(x, [372 + i * 19, 200, 372 + i * 19, 150], 12, "#7cc9f7"); },
  breath_crumb: (x) => { for (const [a, b, r] of [[180, 300, 60], [300, 260, 50], [260, 360, 40]]) poly(x, [a - r, b, a - r * 0.3, b - r, a + r, b - r * 0.4, a + r * 0.6, b + r * 0.7], "#e8a856"); },
};
