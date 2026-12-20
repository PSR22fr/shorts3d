// props and painted sets for ep-knuckles: keys start with "knuckles_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const SKIN = "#fbeadf";
export const P: Record<string, (x: X, t: string) => void> = {
  // exam hall: big clock, "silence" banner, tall windows, wooden floor
  knuckles_exam: (x) => {
    rect(x, 6, 6, 500, 500, "#e9dcc0"); rect(x, 6, 390, 500, 116, "#b97a42"); for (let i = 0; i < 6; i++) line(x, [6 + i * 100, 390, 6 + i * 100, 506], 4, "#9a6332");
    for (const a of [30, 380]) { box(x, a, 60, 100, 250, 8, "#fff3dc"); rect(x, a + 12, 72, 76, 226, "#9fd8ff"); line(x, [a + 50, 72, a + 50, 298], 8); }
    ell(x, 256, 110, 60, 60, "#ffffff"); line(x, [256, 110, 256, 70], 8); line(x, [256, 110, 285, 120], 8); box(x, 160, 200, 192, 60, 10, "#e8352b"); words(x, "SHHH", 256, 230, 160, 44, "#ffffff");
    box(x, 150, 290, 212, 80, 6, "#2f5a3a");
  },
  // MRI room: the big ring machine, a bed, a control window
  knuckles_mri: (x) => {
    rect(x, 6, 6, 500, 500, "#d7e3ee"); rect(x, 6, 400, 500, 106, "#a9b8c8");
    ell(x, 256, 250, 180, 180, "#f4f6fa"); ell(x, 256, 250, 80, 80, "#2a3442"); ell(x, 256, 250, 150, 150, "#00000000"); box(x, 180, 380, 152, 30, 8, "#7cc9f7");
    box(x, 400, 40, 100, 90, 8, "#2a3442"); rect(x, 410, 50, 80, 70, "#7cc9f7"); dot(x, 30, 40, 12, "#ffd23d"); box(x, 20, 300, 60, 100, 6, "#ffd23d"); poly(x, [50, 320, 30, 360, 70, 360], "#241726");
  },
  // grandma's living room: floral wallpaper, framed photos, armchair, lamp
  knuckles_home: (x) => {
    rect(x, 6, 6, 500, 500, "#f3c9d4"); for (let i = 0; i < 25; i++) ell(x, 40 + (i % 5) * 105, 40 + Math.floor(i / 5) * 80, 12, 12, "#e88aa0"); rect(x, 6, 400, 500, 106, "#a8673a");
    for (const [a, b] of [[60, 110], [180, 90]]) { box(x, a, b, 90, 110, 6, "#c98a4a"); rect(x, a + 12, b + 12, 66, 86, "#fff3dc"); ell(x, a + 45, b + 50, 18, 22, SKIN); }
    box(x, 300, 250, 170, 150, 40, "#7d5aa8"); box(x, 320, 300, 130, 60, 20, "#9a7ac8"); line(x, [100, 400, 100, 250], 8); poly(x, [70, 250, 130, 250, 115, 200, 85, 200], "#ffd23d");
  },
  // the knuckle joint: two bones in a fluid bag; t = gas | pull | pop
  knuckles_joint: (x, t) => { const g = t === "pull" || t === "pop" ? 40 : 0;
    ell(x, 256, 256, 150, 110 + g, "#bfe6ff"); box(x, 196, 20, 120, 200 - g, 50, "#fff3dc"); box(x, 196, 292 + g, 120, 200 - g, 50, "#fff3dc");
    if (t === "gas") for (let i = 0; i < 7; i++) dot(x, 150 + i * 35, 256 + Math.sin(i * 2) * 12, 6, "#ffffff");
    if (t === "pop") { ell(x, 256, 256, 60, 50, "#ffffff"); for (let i = 0; i < 8; i++) { const a = i * 0.785; line(x, [256 + Math.cos(a) * 75, 256 + Math.sin(a) * 65, 256 + Math.cos(a) * 110, 256 + Math.sin(a) * 95], 8, "#ffd23d"); } } },
  // an x-ray hand; t = "left" draws it glowing
  knuckles_hand: (x, t) => { box(x, 60, 40, 392, 432, 20, "#1c2050"); const c = t === "left" ? "#ffd23d" : "#e8f0ff"; box(x, 186, 270, 140, 170, 30, c); for (let i = 0; i < 4; i++) { box(x, 186 + i * 36, 110 - (i === 1 || i === 2 ? 20 : 0), 28, 150, 14, c); dot(x, 200 + i * 36, 262, 12, "#7cc9f7"); } box(x, 330, 230, 26, 110, 13, c); },
  // the joke prize: gold trophy shaped like a cracked knuckle
  knuckles_trophy: (x) => { box(x, 176, 400, 160, 70, 8, "#7b4527"); box(x, 226, 330, 60, 80, 6, "#e0a020"); x.beginPath(); x.moveTo(140, 90); x.lineTo(372, 90); x.quadraticCurveTo(372, 340, 256, 340); x.quadraticCurveTo(140, 340, 140, 90); fs(x, "#ffd23d"); ell(x, 256, 190, 50, 50, "#fff3a0"); line(x, [100, 120, 140, 200], 18); line(x, [412, 120, 372, 200], 18); },
  // MRI screen: grey joint with a bright new bubble
  knuckles_scan: (x, t) => { box(x, 40, 70, 432, 372, 18, "#2a3442"); rect(x, 70, 100, 372, 312, "#0c1018"); box(x, 210, 110, 92, 130, 40, "#9aa4b4"); box(x, 210, 270, 92, 130, 40, "#9aa4b4"); if (t === "pop") ell(x, 256, 255, 40, 18, "#ffffff"); },
};
