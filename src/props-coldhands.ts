// props and painted sets for ep-coldhands: keys start with "coldhands_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // chilly autumn street: grey sky, houses, a lamp post, falling leaves
  coldhands_street: (x) => {
    rect(x, 6, 6, 500, 500, "#b8c8dc"); for (const [a, b] of [[100, 70], [370, 100]]) { ell(x, a, b, 50, 24, "#e6eef6"); ell(x, a + 35, b - 10, 32, 22, "#e6eef6"); }
    for (const [a, w, h, c, r] of [[20, 140, 200, "#e8a856", "#a8473a"], [180, 150, 240, "#9fb8e0", "#4a4f66"], [350, 140, 190, "#f2d49a", "#a8473a"]] as const) { rect(x, a, 400 - h, w, h, c); poly(x, [a - 10, 400 - h, a + w / 2, 340 - h, a + w + 10, 400 - h], r); for (const u of [0.25, 0.65]) box(x, a + w * u - 18, 430 - h, 36, 40, 4, "#fff6c9"); box(x, a + w / 2 - 20, 340, 40, 60, 4, "#7b4527"); }
    rect(x, 6, 400, 500, 106, "#8a9aa8"); rect(x, 6, 395, 500, 12, "#c9d2da"); line(x, [470, 400, 470, 220], 12); ell(x, 470, 210, 22, 16, "#fff6c9");
    for (const [a, b] of [[80, 300], [300, 150], [430, 330], [150, 120]]) ell(x, a, b, 12, 7, "#e86a2c", 0.6);
  },
  // cosy kitchen: stove, fridge, window, pans on hooks
  coldhands_kitchen: (x) => {
    rect(x, 6, 6, 500, 500, "#fff0d0"); for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) x.strokeRect(20 + i * 60, 230 + k * 40, 60, 40);
    box(x, 40, 50, 160, 140, 8, "#fff"); rect(x, 55, 65, 130, 110, "#b8c8dc"); line(x, [120, 65, 120, 175], 6);
    box(x, 380, 90, 110, 310, 10, "#e6eef6"); line(x, [380, 200, 490, 200], 6); line(x, [470, 130, 470, 170], 8);
    rect(x, 6, 400, 500, 106, "#c98a4a"); box(x, 200, 300, 160, 100, 6, "#4a4f66"); for (const a of [240, 320]) ell(x, a, 300, 26, 8, "#2f3a4a");
    line(x, [230, 60, 360, 60], 8); for (const a of [250, 300, 345]) { line(x, [a, 60, a, 90], 5); ell(x, a, 115, 22, 22, "#a8b6c4"); }
  },
  // doctor's office: eye chart, cabinet, a poster of a heart
  coldhands_doc: (x) => {
    rect(x, 6, 6, 500, 500, "#e2f2ea"); rect(x, 6, 400, 500, 106, "#9ac4b0");
    box(x, 50, 60, 140, 220, 8, "#fff"); for (let i = 0; i < 5; i++) words(x, ["E", "F P", "T O Z", "L P E D", "P E C F D"][i], 120, 90 + i * 40, 30 + i * 22, 40 - i * 5);
    box(x, 300, 60, 160, 160, 10, "#fff"); x.beginPath(); x.moveTo(380, 190); x.bezierCurveTo(300, 140, 320, 80, 380, 115); x.bezierCurveTo(440, 80, 460, 140, 380, 190); fs(x, "#f4402f");
    box(x, 260, 260, 220, 140, 8, "#c9d2da"); line(x, [260, 330, 480, 330], 5); for (const a of [360, 380]) dot(x, a, 300, 7); box(x, 230, 40, 50, 50, 8, "#fff"); line(x, [255, 50, 255, 80], 10, "#e8352b"); line(x, [240, 65, 270, 65], 10, "#e8352b");
  },
  // a hand: t = ice (blue with ice cubes), white, blue, warm
  coldhands_hand: (x, t) => {
    const c = t === "ice" ? "#bfe3f7" : t === "white" ? "#f6f6f6" : t === "blue" ? "#8fb4f0" : t === "warm" ? "#ffc8b0" : "#fbeadf";
    for (let i = 0; i < 4; i++) box(x, 100 + i * 70, 60 + Math.abs(i - 1.4) * 22, 62, 250, 31, c); box(x, 98, 230, 276, 210, 70, c); box(x, 360, 250, 90, 60, 30, c);
    if (t === "ice") for (const [a, b] of [[130, 90], [270, 80], [200, 380]]) { box(x, a - 28, b - 28, 56, 56, 8, "#e6f6ff"); line(x, [a - 14, b - 10, a + 10, b - 14], 5, "#ffffff"); }
    if (t === "white" || t === "blue") for (let i = 0; i < 4; i++) box(x, 100 + i * 70, 60 + Math.abs(i - 1.4) * 22, 62, 100, 31, t === "white" ? "#ffffff" : "#5a7fd8");
  },
  // a cutaway house: t = off means the outer rooms are dark, only the middle is lit
  coldhands_house: (x, t) => {
    poly(x, [40, 200, 256, 40, 472, 200], "#a8473a"); rect(x, 60, 200, 392, 270, "#f2d49a");
    for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) { const mid = i === 1; box(x, 80 + i * 125, 220 + k * 120, 110, 105, 6, t === "off" && !mid ? "#3a3f5a" : "#fff6c9"); if (mid || t !== "off") dot(x, 135 + i * 125, 250 + k * 120, 12, "#f08a2c"); }
  },
  // a woolly glove
  coldhands_glove: (x) => { for (let i = 0; i < 4; i++) box(x, 110 + i * 68, 70 + Math.abs(i - 1.4) * 20, 60, 230, 30, "#e8352b"); box(x, 105, 230, 270, 200, 60, "#e8352b"); box(x, 360, 250, 90, 60, 30, "#e8352b"); box(x, 95, 400, 290, 80, 20, "#fff3dc"); for (let i = 0; i < 5; i++) line(x, [120 + i * 55, 410, 120 + i * 55, 470], 6, "#e8c8b8"); },
};
