// props and painted sets for ep-itch: keys start with "itch_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // backyard at dusk: fence, bushes, a lamp, the moon
  itch_yard: (x) => {
    rect(x, 6, 6, 500, 500, "#ff9f7a"); rect(x, 6, 180, 500, 120, "#ffb98f"); ell(x, 400, 90, 44, 44, "#fff3dc");
    for (let i = 0; i < 12; i++) box(x, 10 + i * 42, 230, 34, 200, 6, "#c98a4a"); rect(x, 6, 280, 500, 16, "#a86a3a");
    for (const [a, r] of [[60, 70], [200, 60], [340, 80], [470, 60]]) ell(x, a, 430, r, 60, "#3fb56b"); line(x, [110, 120, 110, 420], 12); ell(x, 110, 110, 30, 24, "#ffd23d");
  },
  // inside the body: skin layers on top, a nerve line below
  itch_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd6c4"); rect(x, 6, 6, 500, 90, "#fbeadf"); rect(x, 6, 96, 500, 30, "#f4b8a0");
    x.save(); x.beginPath(); x.moveTo(6, 300); x.bezierCurveTo(170, 220, 330, 380, 506, 300); x.lineWidth = 40; x.strokeStyle = INK; x.stroke(); x.lineWidth = 24; x.strokeStyle = "#ffd23d"; x.stroke(); x.restore();
    for (const [a, b] of [[90, 180], [260, 430], [420, 200]]) ell(x, a, b, 30, 22, "#ff8fa0");
  },
  // an arm with a red bump (t "big" = swollen and scratched)
  itch_bite: (x, t) => { line(x, [20, 330, 492, 230], 150); line(x, [20, 330, 492, 230], 124, "#fbeadf"); ell(x, 256, 280, t === "big" ? 56 : 36, t === "big" ? 44 : 28, "#ff6f7f"); dot(x, 256, 276, 6); if (t === "big") for (const d of [-40, 0, 40]) line(x, [216 + d, 220, 236 + d, 340], 6, "#e8352b"); },
  // a doorbell on the skin
  itch_doorbell: (x) => { box(x, 136, 60, 240, 390, 40, "#fff3dc"); ell(x, 256, 230, 80, 80, "#f4402f"); ell(x, 256, 230, 50, 50, "#ff8f7f"); box(x, 196, 360, 120, 40, 12, "#9aa8b8"); },
  // spine: stack of bones with a yellow signal climbing (t = "go")
  itch_spine: (x, t) => { line(x, [256, 470, 256, 40], 20, "#ffd23d"); for (let i = 0; i < 7; i++) box(x, 186, 430 - i * 60, 140, 44, 16, "#fff3dc"); if (t === "go") poly(x, [256, 60, 200, 150, 312, 150], "#ffd23d"); },
  // pain shouts over itch: big PAIN sign covering a tiny "itch"
  itch_loud: (x) => { box(x, 40, 120, 432, 230, 30, "#f4402f"); x.save(); x.fillStyle = "#fff"; x.font = "900 140px Inter"; x.textAlign = "center"; x.fillText("PAIN", 256, 290); x.fillStyle = INK; x.font = "800 40px Inter"; x.fillText("itch", 420, 430); x.restore(); },
  // serotonin bottle, purple
  itch_sero: (x) => { box(x, 210, 30, 92, 70, 12, "#4a4f66"); box(x, 150, 90, 212, 380, 50, "#a678e8"); box(x, 180, 190, 152, 170, 20, "#fff3dc"); x.save(); x.fillStyle = INK; x.font = "800 50px Inter"; x.textAlign = "center"; x.fillText("5-HT", 256, 300); x.restore(); },
  // the itch-scratch loop: two arrows in a circle
  itch_loop: (x) => { x.save(); x.lineWidth = 40; x.strokeStyle = INK; x.beginPath(); x.arc(256, 256, 170, 0.3, 2.8); x.stroke(); x.beginPath(); x.arc(256, 256, 170, 3.4, 5.9); x.stroke(); x.lineWidth = 24; x.strokeStyle = "#f4402f"; x.beginPath(); x.arc(256, 256, 170, 0.3, 2.8); x.stroke(); x.strokeStyle = "#ffd23d"; x.beginPath(); x.arc(256, 256, 170, 3.4, 5.9); x.stroke(); x.restore(); poly(x, [80, 300, 40, 220, 130, 230], "#f4402f"); poly(x, [430, 210, 470, 290, 380, 280], "#ffd23d"); x.save(); x.fillStyle = INK; x.font = "900 54px Inter"; x.textAlign = "center"; x.fillText("ITCH", 256, 230); x.fillText("SCRATCH", 256, 310); x.restore(); },
  // an ice pack
  itch_ice: (x) => { box(x, 80, 130, 352, 260, 60, "#9fd8ff"); for (const [a, b] of [[170, 220], [280, 200], [220, 300], [340, 300]]) box(x, a - 34, b - 34, 68, 68, 12, "#e6f6ff"); },
};
