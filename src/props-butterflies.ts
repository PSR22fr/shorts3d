// props and painted sets for ep-butterflies: keys start with "butterflies_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const bfly = (x: X, cx: number, cy: number, k: number, c: string) => { for (const s of [-1, 1]) { ell(x, cx + s * 70 * k, cy - 40 * k, 70 * k, 60 * k, c, s * 0.4); ell(x, cx + s * 55 * k, cy + 50 * k, 50 * k, 42 * k, c, -s * 0.4); } ell(x, cx, cy, 18 * k, 85 * k, INK); };
export const P: Record<string, (x: X, t: string) => void> = {
  // school stage: red curtains, spotlights, banner
  butterflies_stage: (x) => {
    rect(x, 6, 6, 500, 500, "#3a2350"); ell(x, 256, 300, 150, 190, "#5a3a78"); rect(x, 6, 400, 500, 106, "#c98a4a"); for (let i = 0; i < 8; i++) line(x, [6 + i * 70, 400, 6 + i * 70, 506], 3, "#a86e38");
    for (const s of [0, 1]) { const a = s ? 380 : 6; rect(x, a, 6, 126, 400, "#c8283a"); for (let i = 1; i < 4; i++) line(x, [a + i * 31, 20, a + i * 31, 400], 5, "#9a1828"); }
    rect(x, 6, 6, 500, 60, "#c8283a"); for (let i = 0; i < 9; i++) ell(x, 30 + i * 57, 66, 28, 18, "#9a1828");
    box(x, 150, 90, 212, 60, 10, "#ffd23d"); words(x, "THE PLAY", 256, 120, 180, 36); for (const a of [170, 340]) poly(x, [a - 20, 160, a + 20, 160, a + 60, 390, a - 60, 390], "#fff6c955");
  },
  // backstage: ropes, boxes, a mirror with bulbs
  butterflies_back: (x) => {
    rect(x, 6, 6, 500, 500, "#5a4a6a"); rect(x, 6, 400, 500, 106, "#7b5a3a"); for (let i = 0; i < 5; i++) line(x, [60 + i * 95, 6, 60 + i * 95, 260], 6, "#c9a86a");
    box(x, 280, 110, 190, 220, 10, "#c98a4a"); rect(x, 300, 130, 150, 180, "#bfe3f2"); for (let i = 0; i < 5; i++) { dot(x, 290 + i * 42, 118, 9, "#fff6c9"); } for (let i = 0; i < 4; i++) dot(x, 290 + i * 0, 160 + i * 40, 9, "#fff6c9");
    box(x, 30, 290, 140, 110, 6, "#a8763a"); box(x, 70, 210, 100, 80, 6, "#c98a4a"); line(x, [40, 300, 160, 390], 5); line(x, [160, 300, 40, 390], 5);
  },
  // jungle: big leaves, vines
  butterflies_jungle: (x) => {
    rect(x, 6, 6, 500, 500, "#8fd8a0"); rect(x, 6, 400, 500, 106, "#5fa85a");
    for (const [a, b, r, c] of [[60, 120, 90, "#3f9a4a"], [450, 140, 100, "#2f8a3a"], [250, 60, 80, "#4fae5a"], [120, 330, 80, "#2f8a3a"], [400, 340, 90, "#3f9a4a"]] as const) ell(x, a, b, r, r * 0.55, c, 0.5);
    for (const a of [160, 320]) line(x, [a, 6, a + 20, 120, a - 10, 240], 8, "#2f6a2a");
  },
  // a cartoon tiger head
  butterflies_tiger: (x) => {
    for (const s of [-1, 1]) ell(x, 256 + s * 130, 120, 50, 50, "#f08a2c"); ell(x, 256, 270, 200, 180, "#f08a2c"); ell(x, 256, 340, 110, 80, "#fff3dc");
    for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) line(x, [256 + s * 200, 220 + i * 40, 256 + s * 140, 230 + i * 40], 14); dot(x, 256 + s * 70, 240, 18); }
    for (let i = 0; i < 3; i++) line(x, [226 + i * 30, 95, 226 + i * 30, 140], 14); poly(x, [226, 300, 286, 300, 256, 330], INK); line(x, [210, 370, 256, 350, 302, 370], 10);
  },
  // a butterfly
  butterflies_fly: (x) => bfly(x, 256, 256, 2.2, "#ff8fc7"),
  // a gut wrapped in a web of nerves
  butterflies_nerves: (x) => {
    x.beginPath(); x.moveTo(150, 60); x.bezierCurveTo(80, 200, 140, 260, 120, 360); x.bezierCurveTo(140, 470, 380, 470, 400, 360); x.bezierCurveTo(420, 240, 340, 160, 350, 60); x.closePath(); fs(x, "#ff9fb1");
    for (let i = 0; i < 14; i++) { const a = 140 + (i * 53) % 240, b = 90 + (i * 89) % 330; line(x, [a, b, a + 30, b + 20, a + 10, b + 50], 6, "#ffd23d"); dot(x, a, b, 9, "#ffd23d"); }
  },
  // a long phone cord from top to bottom
  butterflies_wire: (x) => { const p: number[] = []; for (let i = 0; i <= 16; i++) p.push(256 + (i % 2 ? 40 : -40), 20 + i * 29); line(x, p, 30); line(x, p, 16, "#ffd23d"); },
};
