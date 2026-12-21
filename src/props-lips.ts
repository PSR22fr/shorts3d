// props and painted sets for ep-lips: keys start with "lips_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // snowy street: grey sky, snow hills, bare tree, falling snow
  lips_snow: (x) => {
    rect(x, 6, 6, 500, 500, "#b8c8dc"); ell(x, 120, 470, 220, 130, "#fff"); ell(x, 400, 480, 220, 120, "#f2f6fb");
    line(x, [380, 420, 380, 200], 22); line(x, [380, 280, 440, 220], 12); line(x, [380, 250, 320, 190], 12); box(x, 60, 200, 120, 200, 8, "#c98a4a"); box(x, 80, 230, 35, 45, 4, "#ffd23d"); box(x, 130, 230, 35, 45, 4, "#ffd23d"); poly(x, [50, 205, 120, 140, 190, 205], "#fff");
    for (let i = 0; i < 40; i++) dot(x, 15 + ((i * 89) % 490), 15 + ((i * 47) % 300), 5, "#fff");
  },
  // cozy room with a glowing heater
  lips_home: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd8a6"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 25, 500, "#ffcf98");
    box(x, 300, 50, 170, 150, 10, "#9fd8ff"); for (let i = 0; i < 10; i++) dot(x, 315 + ((i * 37) % 145), 65 + ((i * 29) % 120), 5, "#fff"); rect(x, 6, 420, 500, 86, "#c98a4a");
    box(x, 50, 260, 200, 150, 14, "#e6ecf2"); for (let i = 0; i < 6; i++) line(x, [75 + i * 30, 280, 75 + i * 30, 390], 9, "#ff6a3d");
  },
  // lips: plain, cracked or wet
  lips_lips: (x, t) => {
    ell(x, 256, 256, 230, 170, "#fbeadf"); const c = t === "cracked" ? "#d8566a" : "#ff6f7f";
    poly(x, [70, 260, 150, 190, 230, 200, 256, 215, 282, 200, 362, 190, 442, 260], c); poly(x, [70, 260, 180, 350, 330, 350, 442, 260], c); line(x, [70, 260, 442, 260], 8);
    if (t === "cracked") for (const a of [130, 190, 250, 310, 370]) { line(x, [a, 210, a + 10, 235, a - 5, 250], 5, "#fff3dc"); line(x, [a, 340, a + 8, 310, a - 6, 290], 5, "#fff3dc"); }
    if (t === "wet") for (const [a, b] of [[150, 230], [300, 225], [220, 320], [350, 310]]) ell(x, a, b, 16, 10, "#e6f6ff");
  },
  // skin cross-section: with a yellow oil coat, or thin lip skin with none
  lips_skin: (x, t) => {
    const thin = t === "thin"; box(x, 30, thin ? 270 : 170, 452, thin ? 80 : 240, 16, "#ffc2a8"); for (let i = 0; i < 5; i++) ell(x, 80 + i * 90, thin ? 310 : 300, 20, 14, "#7cc9f7");
    if (!thin) { box(x, 30, 140, 452, 40, 16, "#ffd23d"); for (let i = 0; i < 3; i++) ell(x, 110 + i * 150, 360, 30, 24, "#ffe680"); }
    rect(x, 30, 410, 452, 10, "#f4a090");
  },
  // a tiny enzyme muncher
  lips_enzyme: (x) => { poly(x, [256, 256, 440, 160, 460, 256, 440, 350], "#fff"); ell(x, 256, 256, 190, 190, "#3fb56b"); poly(x, [256, 256, 470, 150, 470, 362], "#fff"); line(x, [256, 256, 455, 160], 12); line(x, [256, 256, 455, 352], 12); dot(x, 230, 160, 22, "#fff"); dot(x, 236, 162, 11); },
  // a plain lip balm stick
  lips_balm: (x) => { box(x, 196, 60, 120, 120, 30, "#ff8fc7"); box(x, 176, 170, 160, 290, 20, "#4a6fd0"); box(x, 196, 250, 120, 120, 10, "#fff3dc"); line(x, [220, 290, 292, 290], 8); line(x, [220, 330, 270, 330], 8); },
  // icy wind gusts
  lips_wind: (x) => { for (const [y, w] of [[160, 380], [256, 300], [350, 400]]) { x.save(); x.lineCap = "round"; x.lineWidth = 26; x.strokeStyle = INK; x.beginPath(); x.moveTo(50, y); x.lineTo(50 + w, y); x.arc(50 + w, y - 40, 40, 1.57, -1.2, true); x.stroke(); x.lineWidth = 12; x.strokeStyle = "#e6f6ff"; x.stroke(); x.restore(); } },
};
