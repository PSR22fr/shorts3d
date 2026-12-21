// props and painted sets for ep-happytears: keys start with "happytears_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const txt = (x: X, s: string, a: number, b: number, z: number, c = INK) => { x.save(); x.fillStyle = c; x.font = `800 ${z}px Inter`; x.textAlign = "center"; x.fillText(s, a, b); x.restore(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // home hallway: front door, welcome mat, family photos, a coat hook
  happytears_home: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe9c7"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 22, 500, "#ffdfb0"); rect(x, 6, 420, 500, 86, "#c98a4a");
    box(x, 190, 120, 140, 300, 8, "#7b4527"); box(x, 210, 140, 100, 110, 6, "#9fd8ff"); dot(x, 305, 290, 8); box(x, 180, 410, 160, 26, 6, "#e8352b");
    for (const [a, b, c] of [[50, 120, "#ff8fc7"], [60, 230, "#7cc9f7"], [400, 130, "#ffd23d"], [395, 240, "#3fb56b"]] as const) { box(x, a, b, 80, 90, 6, "#fff3dc"); rect(x, a + 12, b + 12, 56, 66, c); }
  },
  // the amygdala: a little almond with an alarm bell on top
  happytears_amygdala: (x) => { ell(x, 256, 300, 150, 110, "#f4a0b0", -0.4); ell(x, 230, 280, 60, 30, "#ffc2c9", -0.4); box(x, 220, 90, 72, 70, 34, "#ffd23d"); dot(x, 256, 170, 14); line(x, [256, 180, 256, 200], 10); txt(x, "AMYGDALA", 256, 470, 44); },
  // two faces that look nearly the same: joy and sadness, both crying
  happytears_twins: (x) => {
    for (const [cx, up] of [[140, 1], [372, -1]] as const) { ell(x, cx, 230, 105, 115, "#fbeadf"); dot(x, cx - 35, 210, 12); dot(x, cx + 35, 210, 12); x.save(); x.beginPath(); x.moveTo(cx - 40, 280 - up * 8); x.quadraticCurveTo(cx, 280 + up * 30, cx + 40, 280 - up * 8); x.lineWidth = 11; x.strokeStyle = INK; x.lineCap = "round"; x.stroke(); x.restore(); for (const s of [-1, 1]) ell(x, cx + s * 40, 250, 9, 16, "#5bc0f0"); }
    txt(x, "JOY", 140, 420, 48, "#e8352b"); txt(x, "SAD", 372, 420, 48, "#4a6fd0"); txt(x, "=", 256, 250, 80);
  },
  // a big red button labelled TEARS
  happytears_button: (x, t) => { box(x, 80, 330, 352, 120, 20, "#4a4f66"); ell(x, 256, t === "down" ? 330 : 300, 140, 60, "#e8352b"); txt(x, "TEARS", 256, 430, 56, "#fff3dc"); },
  // a pressure valve on a pipe, letting off steam
  happytears_valve: (x) => { box(x, 20, 300, 472, 90, 20, "#9aa8b8"); box(x, 206, 180, 100, 130, 14, "#ffd23d"); ell(x, 256, 150, 90, 30, "#e8352b"); line(x, [256, 120, 256, 60], 14); ell(x, 120, 345, 40, 40, "#fff3dc"); line(x, [120, 345, 140, 320], 7); },
};
