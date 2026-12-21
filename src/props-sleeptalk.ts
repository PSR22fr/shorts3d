// props and painted sets for ep-sleeptalk: keys start with "sleeptalk_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // dorm room at breakfast: window with morning sun, posters, a shelf with cereal and a kettle
  sleeptalk_dorm: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe9c4"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 25, 500, "#fbdfb3");
    box(x, 170, 40, 180, 170, 10, "#fff3dc"); rect(x, 185, 55, 150, 140, "#9fd8ff"); ell(x, 300, 95, 26, 26, "#ffd23d"); line(x, [260, 55, 260, 195], 6); line(x, [185, 125, 335, 125], 6);
    box(x, 30, 60, 110, 140, 6, "#ff8fc7"); words(x, "ZZZ", 85, 130, 90, 44); box(x, 380, 70, 100, 120, 6, "#7cc9f7"); ell(x, 430, 130, 30, 30, "#ffd23d");
    rect(x, 6, 300, 500, 18, "#c98a4a"); box(x, 60, 230, 60, 70, 6, "#e8352b"); box(x, 140, 245, 50, 55, 6, "#3fb56b"); box(x, 380, 240, 70, 60, 14, "#4a4f66"); line(x, [450, 255, 470, 240], 8);
  },
  // inside your head at night: dark blue, stars, a sleepy moon and soft brain folds
  sleeptalk_brain: (x) => {
    rect(x, 6, 6, 500, 500, "#2b2f6e"); for (const [a, b] of [[60, 60], [140, 130], [420, 80], [300, 40], [470, 200], [40, 260]]) dot(x, a, b, 6);
    ell(x, 400, 300, 50, 50, "#ffe9a8"); ell(x, 380, 285, 46, 46, "#2b2f6e");
    for (const [y, c] of [[360, "#ff9fb0"], [430, "#ff8fa2"]] as const) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(6, y); for (let i = 0; i < 6; i++) x.quadraticCurveTo(50 + i * 90, y - 50, 90 + i * 90, y); x.lineWidth = 46; x.strokeStyle = INK; x.stroke(); x.lineWidth = 30; x.strokeStyle = c; x.stroke(); x.restore(); }
  },
  // a stack of pancakes with syrup and butter
  sleeptalk_pancakes: (x) => { ell(x, 256, 400, 210, 50, "#fff"); for (let i = 0; i < 4; i++) ell(x, 256, 360 - i * 50, 170, 42, "#e8a856"); poly(x, [120, 210, 392, 210, 380, 260, 330, 245, 300, 300, 260, 250, 200, 280, 170, 240, 120, 250], "#9a5a1e"); box(x, 225, 155, 62, 45, 8, "#ffe36a"); },
  // three steps of sleep: light, deep, dream
  sleeptalk_stages: (x, t) => {
    const C = ["#9fd8ff", "#4a6fd0", "#b97cf0"], L = ["LIGHT", "DEEP", "DREAM"];
    for (let i = 0; i < 3; i++) { const lit = !t || t === String(i); box(x, 30 + i * 155, 120 + i * 0, 140, 300, 16, lit ? C[i] : "#8a8fa8"); words(x, L[i], 100 + i * 155, 270, 130, 34); }
  },
  // a mouth with a padlock; t "open" = the lock slips off
  sleeptalk_lock: (x, t) => {
    ell(x, 256, 300, 200, 110, "#fbeadf"); line(x, [130, 300, 382, 300], 14);
    const o = t === "open", dx = o ? 90 : 0, r = o ? 0.5 : 0; x.save(); x.translate(256 + dx, 290); x.rotate(r);
    x.beginPath(); x.lineWidth = 34; x.strokeStyle = INK; x.arc(0, -50, 50, Math.PI, 0); x.stroke(); x.lineWidth = 20; x.strokeStyle = "#c0c6d0"; x.arc(0, -50, 50, Math.PI, 0); x.stroke();
    box(x, -75, -50, 150, 120, 16, "#ffd23d"); dot(x, 0, 0, 12); x.restore();
  },
  // the brain at night: talk part awake (lit, open mouth), memory part asleep (dark, zzz)
  sleeptalk_parts: (x, t) => {
    ell(x, 256, 270, 230, 170, "#ff9fb0"); line(x, [256, 110, 256, 430], 10);
    const talk = t !== "off"; ell(x, 150, 270, 90, 90, talk ? "#ffe36a" : "#c88a95"); ell(x, 150, 300, 40, 28, INK); words(x, "TALK", 150, 210, 150, 40);
    ell(x, 362, 270, 90, 90, "#8a7fb0"); line(x, [320, 270, 350, 270], 8); line(x, [375, 270, 405, 270], 8); words(x, "MEMORY", 362, 210, 160, 34); words(x, "zzz", 400, 340, 100, 40);
  },
  // a tape recorder that is switched off
  sleeptalk_tape: (x) => { box(x, 40, 130, 432, 260, 26, "#4a4f66"); box(x, 90, 170, 332, 120, 16, "#fff3dc"); for (const a of [170, 342]) { ell(x, a, 230, 42, 42, "#2f3a4a"); dot(x, a, 230, 10); } box(x, 110, 320, 90, 44, 8, "#e8352b"); words(x, "OFF", 330, 342, 160, 44); },
  // two of three people (two lit, one grey)
  sleeptalk_people: (x) => { for (let i = 0; i < 3; i++) { const c = i < 2 ? "#ffd23d" : "#9aa8b8", a = 100 + i * 156; ell(x, a, 190, 55, 55, c); box(x, a - 70, 260, 140, 170, 60, c); } },
};
