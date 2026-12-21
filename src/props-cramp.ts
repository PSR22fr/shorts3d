// props and painted sets for ep-cramp: keys start with "cramp_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
// one muscle fibre bundle: long when relaxed, short and fat when squeezed
const fibre = (x: X, y: number, k: number, c: string) => { const w = 400 * k, h = 30 / Math.sqrt(k); ell(x, 256, y, w / 2, h, c); for (const s of [-1, 1]) line(x, [256 + s * w * 0.18, y - h * 0.5, 256 + s * w * 0.32, y - h * 0.5], 5, "#ffb3a8"); };
export const P: Record<string, (x: X, t: string) => void> = {
  // inside the leg: pink wall, striped muscle walls, a yellow nerve
  cramp_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffc2c9"); for (let i = 0; i < 5; i++) { box(x, 6, 40 + i * 95, 500, 70, 35, "#e8524a"); for (let k = 0; k < 8; k++) line(x, [30 + k * 62, 50 + i * 95, 30 + k * 62, 100 + i * 95], 4, "#ff8a80"); }
    line(x, [6, 260, 120, 230, 260, 290, 400, 220, 506, 250], 26); line(x, [6, 260, 120, 230, 260, 290, 400, 220, 506, 250], 14, "#ffd23d");
  },
  // gym: wall clock, a rack of weights, a big window
  cramp_gym: (x) => {
    rect(x, 6, 6, 500, 500, "#d8e6f5"); rect(x, 6, 380, 500, 126, "#c98a4a"); for (let i = 0; i < 6; i++) line(x, [6 + i * 100, 380, 6 + i * 100, 506], 3, "#a86f38");
    box(x, 40, 60, 200, 160, 10, "#fff3dc"); rect(x, 55, 75, 170, 130, "#9fd8ff"); line(x, [140, 75, 140, 205], 6);
    ell(x, 400, 110, 55, 55, "#fff"); line(x, [400, 110, 400, 75], 7); line(x, [400, 110, 425, 120], 7);
    box(x, 280, 250, 200, 20, 6, "#4a4f5a"); for (let i = 0; i < 4; i++) ell(x, 310 + i * 48, 300, 20, 20, ["#e8352b", "#4a6fd0", "#3fb56b", "#ffd23d"][i]);
  },
  // a lower leg from the side; "rock" turns the calf into grey stone, "red" glows sore
  cramp_calf: (x, t) => {
    x.beginPath(); x.moveTo(190, 20); x.lineTo(300, 20); x.bezierCurveTo(390, 140, 360, 260, 300, 380); x.lineTo(300, 430); x.lineTo(430, 440); x.quadraticCurveTo(470, 490, 420, 495); x.lineTo(200, 495); x.lineTo(200, 380); x.bezierCurveTo(180, 260, 170, 120, 190, 20); fs(x, "#fbeadf");
    if (t === "rock") { poly(x, [300, 90, 370, 150, 360, 260, 300, 320, 270, 250, 280, 150], "#9aa0a8"); line(x, [300, 140, 330, 190, 310, 240], 6); line(x, [345, 170, 320, 210], 6); }
    else if (t === "red") ell(x, 320, 200, 40, 90, "#ff6f7f");
    if (t === "rock") for (const [a, b] of [[400, 120], [420, 220], [395, 300]]) line(x, [a, b, a + 40, b - 10], 8);
  },
  // muscle fibres: "" relaxed, "squeeze" short, "stuck" short with a padlock
  cramp_muscle: (x, t) => {
    const k = t === "" ? 1 : 0.55; for (let i = 0; i < 4; i++) fibre(x, 130 + i * 85, k, "#e8524a");
    if (t !== "") for (const s of [-1, 1]) poly(x, [256 + s * 150, 256, 256 + s * 210, 220, 256 + s * 210, 292], "#ffd23d");
    if (t === "stuck") { line(x, [220, 70, 220, 30, 292, 30, 292, 70], 14); box(x, 200, 60, 112, 80, 10, "#ffd23d"); dot(x, 256, 100, 10); }
  },
  // a nerve: a yellow cable from the left to the muscle; "fire" adds sparks along it
  cramp_nerve: (x, t) => {
    line(x, [20, 256, 140, 200, 260, 300, 380, 220, 470, 256], 40); line(x, [20, 256, 140, 200, 260, 300, 380, 220, 470, 256], 24, "#ffd23d"); ell(x, 470, 256, 36, 36, "#e8524a");
    if (t === "fire") for (const [a, b] of [[140, 150], [260, 350], [380, 170]]) poly(x, [a, b - 50, a - 26, b + 6, a - 4, b + 6, a - 18, b + 50, a + 26, b - 10, a + 4, b - 10], "#fff3dc");
  },
  // a foot: "point" toes pointed down (calf short), "up" toes pulled up (stretch)
  cramp_foot: (x, t) => {
    x.save(); x.translate(256, 256); x.rotate(t === "up" ? -0.6 : t === "point" ? 0.7 : 0); x.translate(-256, -256);
    box(x, 200, 40, 110, 260, 40, "#fbeadf"); x.beginPath(); x.moveTo(200, 250); x.lineTo(310, 250); x.quadraticCurveTo(470, 280, 470, 360); x.quadraticCurveTo(470, 410, 320, 410); x.lineTo(200, 410); x.closePath(); fs(x, "#fbeadf");
    for (let i = 0; i < 4; i++) ell(x, 450 - i * 3, 300 + i * 26, 14, 11, "#f7d6c4"); x.restore();
  },
  // a water bottle
  cramp_water: (x) => { box(x, 215, 30, 82, 60, 10, "#4a6fd0"); box(x, 160, 80, 192, 400, 50, "#9fd8ff"); rect(x, 160, 230, 192, 110, "#fff3dc"); ell(x, 256, 285, 30, 40, "#7cc9f7"); },
};
