// props and painted sets for ep-runny: keys start with "runny_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // inside the nose: pink tunnel, curly shelves, a mucus floor
  runny_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffb3bd"); for (const [y, s] of [[110, 1], [250, -1], [380, 1]] as const) { x.save(); x.beginPath(); x.moveTo(s > 0 ? 6 : 506, y - 30); x.bezierCurveTo(250, y - 80, 300, y + 60, s > 0 ? 6 : 506, y + 40); x.closePath(); x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.fillStyle = "#ff8fa0"; x.fill(); x.restore(); }
    rect(x, 6, 440, 500, 66, "#c8ef8c"); for (let i = 0; i < 6; i++) ell(x, 40 + i * 90, 440, 30, 16, "#b0e070");
  },
  // a snowy ski slope
  runny_slope: (x) => {
    rect(x, 6, 6, 500, 500, "#bfe3ff"); poly(x, [6, 260, 150, 110, 260, 230, 380, 90, 506, 240, 506, 506, 6, 506], "#fff"); for (const a of [80, 200, 330, 450]) { poly(x, [a, 300, a - 34, 380, a + 34, 380], "#2f8a50"); line(x, [a, 380, a, 410], 10, "#7b4527"); }
    for (let i = 0; i < 14; i++) dot(x, (i * 97) % 500 + 6, (i * 53) % 220 + 20, 6, "#fff");
  },
  // a mucus layer: t="dry" cracked, otherwise wet and shiny
  runny_layer: (x, t) => { box(x, 40, 180, 432, 150, 40, t === "dry" ? "#e0c9a0" : "#c8ef8c"); if (t === "dry") for (let i = 0; i < 5; i++) line(x, [90 + i * 80, 190, 110 + i * 80, 255, 85 + i * 80, 320], 6); else for (let i = 0; i < 4; i++) ell(x, 110 + i * 95, 230, 22, 12, "#fff"); },
  // a dripping tap
  runny_tap: (x) => { box(x, 80, 120, 260, 90, 30, "#9aa8b8"); box(x, 280, 150, 90, 170, 24, "#9aa8b8"); box(x, 160, 60, 60, 70, 12, "#e8352b"); ell(x, 325, 400, 26, 34, "#7cc9f7"); },
  // foggy cold window with drops running down
  runny_fog: (x) => { box(x, 60, 60, 392, 392, 16, "#fff3dc"); rect(x, 90, 90, 332, 332, "#d8ecf6"); for (const [a, b] of [[150, 160], [250, 210], [350, 150], [200, 320], [320, 300]]) { line(x, [a, b, a, b + 70], 6, "#7cc9f7"); dot(x, a, b + 74, 9, "#7cc9f7"); } },
  // a ski goggles + helmet badge for skier's nose
  runny_goggles: (x) => { ell(x, 256, 250, 210, 120, "#f4402f"); ell(x, 256, 250, 170, 85, "#ffd23d"); line(x, [256, 170, 256, 330], 10); line(x, [46, 250, 6, 250], 30); line(x, [466, 250, 506, 250], 30); },
};
