// props and painted sets for ep-burp: keys start with "burp_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // living room: couch, lamp, TV on the wall, window
  burp_living: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd9a0"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 25, 400, "#ffcf8c"); rect(x, 6, 400, 500, 106, "#b5835a");
    box(x, 150, 60, 210, 130, 10, "#2f3a4a"); rect(x, 165, 75, 180, 100, "#7cc9f7"); box(x, 30, 70, 90, 120, 8, "#fff3dc"); rect(x, 42, 82, 66, 96, "#9fd8ff");
    box(x, 60, 270, 390, 140, 30, "#e8352b"); box(x, 80, 230, 350, 80, 24, "#f4605a"); line(x, [430, 140, 430, 400], 8); poly(x, [395, 140, 465, 140, 450, 90, 410, 90], "#ffd23d");
  },
  // dinner table set: wall with family photo and clock
  burp_dining: (x) => {
    rect(x, 6, 6, 500, 500, "#cfe6d8"); for (let i = 0; i < 8; i++) line(x, [6, 30 + i * 48, 506, 30 + i * 48], 3, "#b8d6c4");
    box(x, 60, 60, 160, 120, 8, "#c98a4a"); rect(x, 75, 75, 130, 90, "#fff3dc"); for (const [a, c] of [[105, "#4a6fd0"], [140, "#e8352b"], [175, "#3fb56b"]] as const) { ell(x, a, 105, 14, 14, "#fbeadf"); box(x, a - 14, 120, 28, 40, 8, c); }
    ell(x, 380, 120, 60, 60, "#fff"); line(x, [380, 120, 380, 85], 6); line(x, [380, 120, 405, 130], 6);
    box(x, 20, 300, 470, 40, 10, "#c98a4a"); box(x, 280, 210, 170, 90, 10, "#e8a856");
  },
  // inside the stomach: pink walls with folds
  burp_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffb3bd"); for (const y of [120, 260, 400]) { x.save(); x.beginPath(); x.moveTo(6, y); for (let i = 0; i <= 10; i++) x.quadraticCurveTo(6 + i * 50 - 25, y + (i % 2 ? 30 : -30), 6 + i * 50, y); x.lineWidth = 10; x.strokeStyle = "#e87a8a"; x.stroke(); x.restore(); }
    for (const [a, b] of [[90, 200], [400, 330], [250, 460], [420, 70]]) ell(x, a, b, 22, 16, "#f4909c");
  },
  // a stomach with a big gas bubble on top and the ring muscle (t: "open" shows the ring opened)
  burp_tummy: (x, t) => {
    line(x, [200, 20, 200, 120], 70); line(x, [200, 20, 200, 120], 46, "#ffb3bd");
    x.save(); x.beginPath(); x.moveTo(170, 140); x.bezierCurveTo(60, 200, 60, 440, 250, 470); x.bezierCurveTo(470, 490, 470, 260, 330, 210); x.bezierCurveTo(280, 190, 250, 160, 240, 140); x.closePath(); fs(x, "#ff8fa0"); x.restore();
    ell(x, 230, 230, 80, 60, "#dff4ff"); ell(x, 205, 210, 18, 12, "#fff"); ell(x, 260, 390, 110, 50, "#e8a856");
    if (t === "open") { ell(x, 175, 130, 12, 18, "#ffb3bd"); ell(x, 230, 130, 12, 18, "#ffb3bd"); } else box(x, 160, 118, 85, 28, 14, "#e8352b");
  },
  // a red balloon letting air out
  burp_balloon: (x) => { ell(x, 256, 210, 150, 170, "#e8352b"); ell(x, 200, 140, 30, 45, "#ff8f8a"); poly(x, [236, 378, 276, 378, 256, 405], "#e8352b"); line(x, [256, 405, 256, 480], 6); for (const a of [-1, 0, 1]) line(x, [256 + a * 30, 430, 256 + a * 70, 495], 6, "#7cc9f7"); },
  // a burp cloud: "BURP"
  burp_cloud: (x) => { for (const [a, b, r] of [[160, 260, 90], [256, 220, 110], [350, 260, 90], [256, 310, 90]]) ell(x, a, b, r, r * 0.8, "#eaf6d0"); x.save(); x.fillStyle = INK; x.font = "900 96px Inter"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BURP", 256, 262); x.restore(); },
  // a pressure valve with a gauge
  burp_valve: (x) => { box(x, 60, 300, 392, 90, 20, "#9aa8b8"); box(x, 220, 170, 72, 140, 10, "#9aa8b8"); ell(x, 256, 140, 110, 30, "#e8352b"); ell(x, 256, 300 - 160, 20, 12, "#4a4f66"); ell(x, 120, 180, 70, 70, "#fff"); line(x, [120, 180, 160, 140], 8, "#e8352b"); dot(x, 120, 180, 10); },
};
P.burp_gas = (x) => { ell(x, 256, 256, 200, 200, "#dff4ff"); ell(x, 190, 190, 50, 35, "#fff"); };
