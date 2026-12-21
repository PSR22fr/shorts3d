// props and painted sets for ep-shiver: keys start with "shiver_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // outdoor pool on a windy grey day: water, tiles, ladder, wind lines
  shiver_pool: (x) => {
    rect(x, 6, 6, 500, 500, "#b8c8dc"); ell(x, 120, 90, 70, 30, "#eef2f6"); ell(x, 380, 70, 90, 34, "#eef2f6");
    for (let i = 0; i < 4; i++) line(x, [60 + i * 100, 170 + (i % 2) * 40, 130 + i * 100, 160 + (i % 2) * 40, 170 + i * 100, 175 + (i % 2) * 40], 6, "#fff");
    rect(x, 6, 280, 500, 226, "#e6ecf2"); for (let i = 0; i < 11; i++) line(x, [6 + i * 50, 280, 6 + i * 50, 506], 3, "#b8c4d0");
    box(x, 30, 330, 452, 150, 14, "#4fb8e8"); for (let i = 0; i < 5; i++) line(x, [60 + i * 90, 390, 95 + i * 90, 380, 130 + i * 90, 390], 5, "#bfe8ff");
    line(x, [400, 300, 400, 380], 10, "#c8d0d8"); line(x, [440, 300, 440, 380], 10, "#c8d0d8"); for (const y of [320, 350]) line(x, [400, y, 440, y], 6, "#c8d0d8");
  },
  // inside the body: cool blue wall with stripy muscle bands
  shiver_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#c7dcff"); for (const [y, h] of [[60, 90], [220, 110], [400, 80]]) { box(x, -20, y, 552, h, 40, "#e86a6a"); for (let i = 0; i < 12; i++) line(x, [10 + i * 44, y + 12, 30 + i * 44, y + h - 12], 4, "#c94a4a"); }
  },
  // the brain's thermostat: a round dial, needle on cold (t "hot" = needle on warm)
  shiver_dial: (x, t) => {
    ell(x, 256, 256, 210, 210, "#fff3dc"); x.save(); x.lineWidth = 34; x.beginPath(); x.arc(256, 256, 160, Math.PI * 0.8, Math.PI * 1.5); x.strokeStyle = "#4fb8e8"; x.stroke(); x.beginPath(); x.arc(256, 256, 160, Math.PI * 1.5, Math.PI * 2.2); x.strokeStyle = "#f4402f"; x.stroke(); x.restore();
    const a = t === "hot" ? Math.PI * 1.95 : Math.PI * 0.95; line(x, [256, 256, 256 + Math.cos(a) * 140, 256 + Math.sin(a) * 140], 14); dot(x, 256, 256, 22);
  },
  // a muscle: fat when squeezed ("sq"), long when relaxed
  shiver_muscle: (x, t) => {
    const w = t === "sq" ? 150 : 95, h = t === "sq" ? 170 : 120; line(x, [30, 256, 120, 256], 26, "#fff3dc"); line(x, [392, 256, 482, 256], 26, "#fff3dc");
    ell(x, 256, 256, w * 1.0 + 40, h, "#e86a6a"); for (let i = -2; i <= 2; i++) line(x, [256 - w, 256 + i * h * 0.3, 256 + w, 256 + i * h * 0.3], 5, "#c94a4a");
  },
  // chattering teeth: open or shut
  shiver_teeth: (x, t) => {
    const o = t === "open" ? 50 : 0; box(x, 70, 120 - o, 372, 130, 50, "#ff8fa0"); box(x, 70, 262 + o, 372, 130, 50, "#ff8fa0");
    for (let i = 0; i < 6; i++) { box(x, 100 + i * 52, 200 - o, 48, 60, 10, "#fff"); box(x, 100 + i * 52, 252 + o, 48, 60, 10, "#fff"); }
  },
  // a fluffy striped towel
  shiver_towel: (x) => { box(x, 60, 80, 392, 352, 40, "#ffd23d"); for (const y of [150, 330]) rect(x, 62, y, 388, 34, "#f4402f"); for (let i = 0; i < 9; i++) line(x, [80 + i * 44, 432, 80 + i * 44, 470], 6); },
  // a plate with a big "5x" on it
  shiver_five: (x) => { ell(x, 256, 256, 220, 220, "#f4402f"); ell(x, 256, 256, 180, 180, "#ffd23d"); x.save(); x.fillStyle = INK; x.font = "900 190px Inter"; x.textAlign = "center"; x.fillText("5x", 256, 320); x.restore(); },
  // goose-bumped skin with hairs up
  shiver_skin: (x) => { box(x, 30, 200, 452, 260, 40, "#fbeadf"); for (let i = 0; i < 7; i++) { ell(x, 70 + i * 62, 220, 22, 16, "#f0cdb8"); line(x, [70 + i * 62, 220, 66 + i * 62, 110], 6); } poly(x, [20, 150, 60, 120, 60, 180], "#4fb8e8"); },
};
