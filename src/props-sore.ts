// props and painted sets for ep-sore: keys start with "sore_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const bell = (x: X, a: number, b: number, k: number) => { rect(x, a - 40 * k, b - 5 * k, 80 * k, 10 * k, "#8a8a9a"); box(x, a - 60 * k, b - 25 * k, 22 * k, 50 * k, 6 * k, "#3a3540"); box(x, a + 38 * k, b - 25 * k, 22 * k, 50 * k, 6 * k, "#3a3540"); };
export const P: Record<string, (x: X, t: string) => void> = {
  // gym: mirror wall, weight rack, motivational banner, rubber floor
  sore_gym: (x) => {
    rect(x, 6, 6, 500, 500, "#ffb84a"); rect(x, 6, 400, 500, 106, "#3a3540"); for (let i = 0; i < 8; i++) rect(x, 6 + i * 64, 400, 4, 106, "#2a2530");
    box(x, 40, 100, 260, 220, 8, "#dff3ff"); line(x, [80, 140, 130, 120], 8, "#fff"); line(x, [90, 190, 190, 140], 8, "#fff"); line(x, [170, 100, 170, 320], 5, "#b8d8ec");
    rect(x, 330, 160, 150, 12, "#5a4f7a"); rect(x, 330, 260, 150, 12, "#5a4f7a"); for (let i = 0; i < 3; i++) { bell(x, 380 + (i % 2) * 50, 145, 0.5); bell(x, 365 + i * 45, 245, 0.45); } line(x, [340, 160, 340, 380], 10); line(x, [470, 160, 470, 380], 10);
    box(x, 60, 30, 390, 50, 10, "#e8352b"); words(x, "NO PAIN NO GAIN", 255, 55, 360, 34, "#fff3dc");
  },
  // staircase at home going down, banister, family photos
  sore_stairs: (x) => {
    rect(x, 6, 6, 500, 500, "#9fd0b0"); for (let i = 0; i < 8; i++) { const a = 60 + i * 55, b = 120 + i * 45; rect(x, a, b, 506 - a, 45, i % 2 ? "#c98a4a" : "#b87a3a"); }
    line(x, [40, 90, 470, 430], 14, "#7b4527"); for (let i = 0; i < 8; i++) line(x, [60 + i * 55, 106 + i * 43, 60 + i * 55, 160 + i * 43], 8, "#7b4527");
    for (const [a, b] of [[60, 230], [140, 300], [60, 360]]) { box(x, a, b, 60, 50, 4, "#8a5a32"); rect(x, a + 8, b + 8, 44, 34, "#fff3dc"); }
    box(x, 300, 30, 120, 80, 8, "#fff3dc"); rect(x, 312, 42, 96, 56, "#7cc9f7");
  },
  // a muscle fibre bundle; t: torn (red rips), swollen, long (stretched), big (rebuilt)
  sore_muscle: (x, t) => { const w = t === "long" ? 230 : t === "big" ? 200 : t === "swollen" ? 190 : 170, h = t === "long" ? 100 : t === "big" ? 200 : t === "swollen" ? 180 : 140; ell(x, 256, 256, w, h, t === "swollen" ? "#ff7a7a" : "#ff9fb1"); for (let i = -2; i <= 2; i++) line(x, [256 - w * 0.8, 256 + i * h * 0.3, 256 + w * 0.8, 256 + i * h * 0.3], 8, "#d86a80"); if (t === "torn" || t === "swollen") for (const [a, b] of [[200, 210], [300, 290], [330, 200]]) poly(x, [a - 20, b - 25, a + 5, b - 5, a - 10, b + 5, a + 20, b + 25, a - 5, b + 5, a + 10, b - 5], "#e8352b"); for (const a of [256 - w - 10, 256 + w - 30]) box(x, a, 236, 40, 40, 10, "#fff3dc"); },
  // a tiny repair worker: bandage-coloured blob with a hard hat and a wrench
  sore_fixer: (x) => { ell(x, 230, 300, 140, 150, "#ffd8a8"); poly(x, [120, 200, 340, 200, 300, 130, 160, 130], "#ffd23d"); rect(x, 100, 195, 260, 20, "#ffd23d"); dot(x, 190, 280, 15); dot(x, 270, 280, 15); x.beginPath(); x.arc(230, 320, 35, 0.3, 2.84); x.lineWidth = 12; x.stroke(); line(x, [360, 380, 460, 260], 24, "#8a8a9a"); ell(x, 465, 250, 28, 28, "#8a8a9a"); },
  // wall calendar, t = big day text
  sore_cal: (x, t) => { box(x, 70, 60, 372, 400, 20, "#fff3dc"); rect(x, 70, 60, 372, 90, "#e8352b"); for (const a of [150, 360]) line(x, [a, 40, a, 90], 16); words(x, t || "", 256, 290, 300, 120); },
  // a lactic acid bottle
  sore_acid: (x) => { box(x, 200, 40, 112, 70, 14, "#fff3dc"); x.beginPath(); x.moveTo(200, 110); x.lineTo(312, 110); x.lineTo(420, 430); x.quadraticCurveTo(420, 480, 370, 480); x.lineTo(142, 480); x.quadraticCurveTo(92, 480, 92, 430); x.closePath(); fs(x, "#dff3ff"); x.beginPath(); x.moveTo(150, 300); x.lineTo(362, 300); x.lineTo(410, 440); x.lineTo(102, 440); x.closePath(); fs(x, "#c8f06a"); dot(x, 220, 380, 14, "#fff"); dot(x, 300, 350, 10, "#fff"); },
};
