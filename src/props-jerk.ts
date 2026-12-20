// props and painted sets for ep-jerk: keys start with "jerk_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const tree = (x: X, a: number, b: number, k: number, c: string) => { rect(x, a - 14 * k, b, 28 * k, 260 * k, "#5a3a2a"); for (const [u, v, r] of [[0, -10, 70], [-50, 20, 55], [50, 20, 55]]) ell(x, a + u * k, b + v * k, r * k, r * k * 0.85, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // sleepover dorm at night: bunk beds, moon window, fairy lights
  jerk_dorm: (x) => {
    rect(x, 6, 6, 500, 500, "#3b3f86"); rect(x, 6, 400, 500, 106, "#2a2d66");
    for (const a of [20, 350]) { line(x, [a, 120, a, 400], 14, "#8a5a32"); line(x, [a + 140, 120, a + 140, 400], 14, "#8a5a32"); box(x, a, 200, 140, 30, 6, "#6c8fe0"); box(x, a, 340, 140, 30, 6, "#e86a80"); }
    box(x, 196, 80, 120, 150, 10, "#fff3dc"); rect(x, 208, 92, 96, 126, "#141640"); ell(x, 270, 130, 20, 20, "#fff6c9"); dot(x, 230, 190, 4, "#fff6c9");
    for (let i = 0; i < 9; i++) dot(x, 30 + i * 56, 40 + Math.sin((i / 8) * Math.PI) * 16, 7, ["#ffd23d", "#ff8fc7", "#7cc9f7"][i % 3]);
  },
  // the brain's control room: wall of screens, big red alarm light, cable ducts
  jerk_control: (x) => {
    rect(x, 6, 6, 500, 500, "#f2b8c6"); for (let i = 0; i < 6; i++) ell(x, 50 + i * 85, 40, 50, 30, "#e89ab0"); rect(x, 6, 400, 500, 106, "#6b4a7a");
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { box(x, 60 + i * 140, 110 + j * 110, 120, 90, 8, "#2a3442"); rect(x, 72 + i * 140, 122 + j * 110, 96, 66, ["#7cc9f7", "#9bd447", "#ffd23d"][(i + j) % 3]); }
    ell(x, 256, 70, 26, 20, "#e8352b"); line(x, [6, 350, 506, 350], 12, "#c45a7a"); line(x, [6, 375, 506, 375], 8, "#7d5aa8");
  },
  // ancient jungle at night: big trees, moon, vines
  jerk_tree: (x) => {
    rect(x, 6, 6, 500, 500, "#1f3a5a"); ell(x, 420, 80, 40, 40, "#fff6c9"); for (const [a, b] of [[60, 60], [200, 40], [320, 120]]) dot(x, a, b, 4, "#fff6c9");
    tree(x, 90, 200, 1.2, "#2f7a4a"); tree(x, 400, 230, 1.1, "#3a8a55"); tree(x, 250, 160, 1.5, "#2a6a40"); rect(x, 6, 430, 500, 76, "#2a4a2a");
    for (const a of [150, 330]) line(x, [a, 100, a + 10, 250], 6, "#4a9a5a");
  },
  // a muscle: tight and pumped, or limp (t = "limp"), or firing (t = "fire")
  jerk_muscle: (x, t) => { const l = t === "limp"; ell(x, 256, l ? 300 : 256, l ? 210 : 170, l ? 90 : 130, t === "fire" ? "#ff6a5a" : "#e8707a"); for (let i = 0; i < 4; i++) line(x, [120 + i * 90, l ? 280 : 200, 150 + i * 90, l ? 330 : 310], 6, "#b8404a"); box(x, 20, (l ? 300 : 256) - 25, 70, 50, 20, "#fff3dc"); box(x, 422, (l ? 300 : 256) - 25, 70, 50, 20, "#fff3dc"); if (t === "fire") for (const [a, b] of [[120, 90], [380, 100], [256, 60]]) poly(x, [a, b - 50, a - 30, b + 10, a, b + 10, a - 15, b + 60, a + 30, b - 5, a + 5, b - 5], "#ffd23d"); },
  // control lever: t = "up" or down
  jerk_lever: (x, t) => { box(x, 120, 340, 272, 130, 16, "#4a4f5a"); const u = t === "up"; line(x, [256, 360, u ? 330 : 180, u ? 90 : 120], 34); line(x, [256, 360, u ? 330 : 180, u ? 90 : 120], 18, "#c9ced8"); ell(x, u ? 330 : 180, u ? 90 : 120, 50, 50, "#e8352b"); },
  // our tree-sleeping ancestor, curled up on a branch; t = "slip" tilts the eyes open
  jerk_ape: (x, t) => { line(x, [10, 400, 502, 380], 40, "#5a3a2a"); line(x, [10, 400, 502, 380], 22, "#8a5a32"); ell(x, 256, 300, 150, 100, "#8a5a3a"); ell(x, 380, 230, 80, 75, "#8a5a3a"); ell(x, 395, 245, 50, 45, "#e8c49a"); if (t === "slip") { dot(x, 375, 225, 12); dot(x, 415, 225, 12); ell(x, 395, 275, 14, 12, INK); } else { line(x, [360, 228, 385, 228], 7); line(x, [405, 228, 430, 228], 7); } line(x, [150, 360, 120, 410], 26, "#8a5a3a"); },
  // coffee cup with steam
  jerk_coffee: (x) => { box(x, 140, 200, 200, 240, 30, "#ffffff"); ell(x, 240, 210, 100, 22, "#6b3a1f"); x.beginPath(); x.arc(350, 310, 55, -1.4, 1.4); x.lineWidth = 26; x.stroke(); for (const a of [200, 250, 300]) line(x, [a, 170, a - 15, 120, a, 70], 10, "#c9ced8"); },
};
