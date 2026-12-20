// props and painted sets for ep-blush: keys start with "blush_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // school hallway: lockers, a notice board, a door
  blush_hall: (x) => {
    rect(x, 6, 6, 500, 500, "#cfe6d8"); rect(x, 6, 400, 500, 106, "#a8b6c4"); for (let i = 0; i < 6; i++) line(x, [6, 410 + i * 18, 506, 410 + i * 18], 2, "#8f9eae");
    for (let i = 0; i < 7; i++) { const c = ["#4a6fd0", "#e8352b", "#3fb56b"][i % 3]; box(x, 20 + i * 54, 150, 48, 250, 4, c); for (let k = 0; k < 3; k++) line(x, [32 + i * 54, 170 + k * 10, 56 + i * 54, 170 + k * 10], 4); dot(x, 58 + i * 54, 280, 5); }
    box(x, 400, 120, 90, 280, 6, "#c98a4a"); dot(x, 475, 270, 7); box(x, 90, 40, 220, 90, 8, "#fff3dc"); for (const [a, b, c] of [[110, 55, "#ffd23d"], [180, 60, "#ff8fc7"], [245, 52, "#7cc9f7"]] as const) box(x, a, b, 50, 60, 4, c);
  },
  // cafeteria: menu board, serving counter, a window
  blush_cafe: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe2b8"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 25, 500, "#ffd8a6");
    box(x, 40, 50, 230, 150, 10, "#2f3a4a"); x.save(); x.fillStyle = "#fff3dc"; x.font = "800 30px Inter"; x.textAlign = "left"; x.fillText("PIZZA", 70, 95); x.fillText("SOUP", 70, 135); x.fillText("JELLO", 70, 175); x.restore();
    box(x, 320, 50, 160, 150, 10, "#fff3dc"); rect(x, 335, 65, 130, 120, "#9fd8ff"); line(x, [400, 65, 400, 185], 6);
    rect(x, 6, 290, 500, 120, "#b8c4d0"); rect(x, 6, 280, 500, 20, "#e6ecf2"); for (let i = 0; i < 5; i++) ell(x, 60 + i * 100, 270, 34, 14, ["#e8a856", "#3fb56b", "#ff8fc7"][i % 3]);
  },
  // inside the body: pink wall with big red vessels
  blush_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffc2c9"); for (const [y, w] of [[90, 46], [250, 70], [420, 40]]) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(6, y); x.bezierCurveTo(170, y - 70, 330, y + 70, 506, y); x.lineWidth = w + 20; x.strokeStyle = INK; x.stroke(); x.lineWidth = w; x.strokeStyle = "#e8352b"; x.stroke(); x.restore(); }
    for (const [a, b] of [[80, 170], [200, 330], [400, 180], [330, 470], [120, 470]]) ell(x, a, b, 20, 14, "#f4402f");
  },
  // a face with lots of tiny vessels close under the skin
  blush_face: (x, t) => {
    ell(x, 256, 270, 170, 200, "#fbeadf"); box(x, 100, 60, 312, 110, 50, "#7b4527"); dot(x, 195, 250, 15); dot(x, 317, 250, 15); line(x, [215, 360, 297, 360], 11);
    for (const s of [-1, 1]) { const cx = 256 + s * 100; if (t === "red") ell(x, cx, 320, 55, 36, "#ff6f7f"); for (let i = 0; i < 4; i++) line(x, [cx - 40, 295 + i * 14, cx - 10, 305 + i * 12, cx + 40, 292 + i * 15], 5, "#e8352b"); }
  },
  // a bottle of adrenaline with a lightning label
  blush_adrenaline: (x) => { box(x, 210, 30, 92, 70, 12, "#4a4f66"); box(x, 150, 90, 212, 380, 50, "#ffd23d"); box(x, 180, 190, 152, 170, 20, "#fff3dc"); poly(x, [272, 205, 220, 285, 256, 285, 236, 345, 296, 265, 260, 265], "#f4402f"); },
  // a bent elbow, plain and pale
  blush_elbow: (x) => { line(x, [60, 420, 260, 300, 470, 120], 130); line(x, [60, 420, 260, 300, 470, 120], 104, "#fbeadf"); ell(x, 262, 300, 22, 14, "#e8c8b8"); },
  // a lunch tray with spilled food
  blush_tray: (x) => { box(x, 40, 160, 432, 220, 30, "#9aa8b8"); ell(x, 160, 270, 70, 55, "#fff"); ell(x, 160, 270, 50, 38, "#e8352b"); box(x, 270, 210, 150, 110, 14, "#ffd23d"); ell(x, 420, 420, 60, 28, "#3fb56b"); },
};
