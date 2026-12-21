// props and painted sets for ep-static: keys start with "static_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // hallway at home: striped wallpaper, a door with a shiny knob, fluffy carpet, a frosty window
  static_home: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe6c4"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 22, 400, "#ffd9a8");
    box(x, 300, 90, 160, 320, 8, "#c98a4a"); box(x, 320, 110, 120, 120, 6, "#b07436"); box(x, 320, 250, 120, 130, 6, "#b07436"); ell(x, 330, 260, 16, 16, "#ffd23d");
    box(x, 50, 70, 180, 170, 10, "#fff3dc"); rect(x, 64, 84, 152, 142, "#bfe3ff"); line(x, [140, 84, 140, 226], 6); line(x, [64, 155, 216, 155], 6); for (const [a, b] of [[90, 110], [180, 120], [110, 195], [190, 200]]) dot(x, a, b, 7, "#fff");
    rect(x, 6, 400, 500, 106, "#e2627a"); for (let i = 0; i < 24; i++) line(x, [14 + i * 21, 410, 20 + i * 21, 430], 4, "#b8405a");
  },
  // an atom: nucleus with electrons whizzing round
  static_atom: (x) => { for (const r of [0, 1.05, -1.05]) { x.save(); x.translate(256, 256); x.rotate(r); x.beginPath(); x.ellipse(0, 0, 220, 80, 0, 0, 6.283); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.restore(); } ell(x, 256, 256, 60, 60, "#f4402f"); for (const [a, b] of [[476, 256], [146, 66], [146, 446]]) ell(x, a - 20, b, 26, 26, "#7cc9f7"); },
  // a sock shuffling on carpet, with little minus signs jumping up
  static_sock: (x) => { rect(x, 6, 380, 500, 126, "#e2627a"); for (let i = 0; i < 24; i++) line(x, [14 + i * 21, 390, 20 + i * 21, 412], 4, "#b8405a"); box(x, 190, 60, 110, 260, 30, "#fff3dc"); ell(x, 230, 340, 120, 60, "#fff3dc"); line(x, [195, 110, 295, 110], 10, "#4a6fd0"); line(x, [195, 140, 295, 140], 10, "#4a6fd0"); for (const [a, b] of [[90, 260], [400, 240], [430, 320], [70, 330]]) { ell(x, a, b, 30, 30, "#7cc9f7"); line(x, [a - 14, b, a + 14, b], 7); } },
  // a hand reaching for the knob; "spark" adds the zap
  static_knob: (x, t) => { box(x, 300, 6, 206, 500, 0, "#c98a4a"); ell(x, 400, 256, 70, 70, "#ffd23d"); ell(x, 380, 236, 20, 16, "#fff3a8"); line(x, [6, 280, 190, 270], 90); line(x, [6, 280, 190, 270], 66, "#f2c9a0"); ell(x, 205, 268, 40, 32, "#f2c9a0");
    if (t === "spark") { poly(x, [240, 250, 290, 230, 275, 262, 335, 245, 300, 275, 330, 290, 270, 285, 250, 300], "#fff36b"); for (const [a, b, c, d] of [[260, 200, 240, 170], [300, 320, 320, 350], [230, 300, 205, 330]]) line(x, [a, b, c, d], 8, "#ffd23d"); } },
  // a key touching the knob first, spark hits the key
  static_keyzap: (x) => { box(x, 300, 6, 206, 500, 0, "#c98a4a"); ell(x, 400, 256, 70, 70, "#ffd23d"); line(x, [60, 300, 320, 260], 26, "#b8c4d0"); ell(x, 80, 300, 55, 55, "#b8c4d0"); ell(x, 80, 300, 20, 20, "#fff3dc"); for (const k of [0, 1]) box(x, 250 + k * 30, 268 - k * 4, 18, 34, 3, "#b8c4d0"); poly(x, [315, 245, 340, 225, 332, 255, 352, 248, 334, 275], "#fff36b"); },
};
