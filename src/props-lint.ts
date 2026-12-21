// props and painted sets for ep-lint: keys start with "lint_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const fluff = (x: X, cx: number, cy: number, r: number, c = "#6c8fe0") => { for (let i = 0; i < 9; i++) { const a = i * 0.7; ell(x, cx + Math.cos(a) * r * 0.45, cy + Math.sin(a) * r * 0.4, r * 0.5, r * 0.42, c); } ell(x, cx, cy, r * 0.6, r * 0.5, c); for (let i = 0; i < 6; i++) { const a = i * 1.05; line(x, [cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.6, cx + Math.cos(a) * r * 1.1, cy + Math.sin(a) * r * 0.95], 4, "#3d5fb8"); } };
export const P: Record<string, (x: X, t: string) => void> = {
  // a giant belly close-up: skin, hairs, the navel pit in the middle
  lint_belly: (x) => {
    rect(x, 6, 6, 500, 500, "#f2c9a8"); ell(x, 256, 300, 70, 46, "#c98a6a"); ell(x, 256, 308, 46, 26, "#8a4f3a");
    for (let i = 0; i < 26; i++) { const a = 60 + (i * 37) % 400, b = 60 + (i * 83) % 420; if (Math.abs(a - 256) < 90 && Math.abs(b - 300) < 70) continue; line(x, [a, b, a + 8, b - 22, a + 4, b - 40], 5, "#5a3a28"); }
    for (let i = 0; i < 4; i++) line(x, [6, 470 - i * 8, 506, 470 - i * 8], 3, "#e2b490");
  },
  // a belly button with (t=ball) a blue fluff ball inside
  lint_navel: (x, t) => { ell(x, 256, 256, 230, 200, "#f2c9a8"); ell(x, 256, 270, 120, 80, "#c98a6a"); ell(x, 256, 285, 82, 46, "#8a4f3a"); for (let i = 0; i < 10; i++) { const a = i * 0.63; line(x, [256 + Math.cos(a) * 160, 270 + Math.sin(a) * 140, 256 + Math.cos(a) * 190, 260 + Math.sin(a) * 165], 5, "#5a3a28"); } if (t === "ball") fluff(x, 256, 275, 62); },
  // a single fluff ball
  lint_ball: (x) => fluff(x, 256, 256, 170),
  // one hair, zoomed in: scales like little hooks (t=thread: a thread caught on it)
  lint_hair: (x, t) => { box(x, 210, 20, 92, 472, 40, "#6b4630"); for (let i = 0; i < 9; i++) { const y = 50 + i * 50; poly(x, [210, y, 170, y + 30, 214, y + 26], "#8a5a3c"); poly(x, [302, y, 342, y + 30, 298, y + 26], "#8a5a3c"); } if (t === "thread") { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(30, 120); x.bezierCurveTo(160, 60, 300, 260, 490, 180); x.lineWidth = 22; x.strokeStyle = INK; x.stroke(); x.lineWidth = 12; x.strokeStyle = "#6c8fe0"; x.stroke(); x.restore(); } },
  // a T-shirt (t=new: shiny tag and loose threads)
  lint_shirt: (x, t) => { poly(x, [150, 60, 210, 40, 256, 80, 302, 40, 362, 60, 470, 140, 420, 220, 370, 190, 370, 470, 142, 470, 142, 190, 92, 220, 42, 140], "#6c8fe0"); if (t === "new") { box(x, 236, 60, 40, 50, 6, "#ffd23d"); for (let i = 0; i < 7; i++) line(x, [160 + i * 32, 470, 150 + i * 32, 500], 5, "#3d5fb8"); } },
  // a jar full of fluff balls with a label
  lint_jar: (x) => { box(x, 170, 40, 172, 50, 12, "#c98a4a"); box(x, 120, 80, 272, 400, 50, "#dff3ff"); for (let i = 0; i < 12; i++) fluff(x, 170 + (i % 4) * 58, 420 - Math.floor(i / 4) * 70, 32, ["#6c8fe0", "#9aa8b8", "#7b4527"][i % 3]); box(x, 170, 170, 172, 70, 8, "#fff3dc"); x.save(); x.fillStyle = INK; x.font = "800 40px Inter"; x.textAlign = "center"; x.fillText("503", 256, 220); x.restore(); },
  // a razor
  lint_razor: (x) => { box(x, 150, 60, 212, 70, 14, "#9aa8b8"); line(x, [165, 120, 345, 120], 6); box(x, 230, 120, 52, 340, 22, "#3fb56b"); dot(x, 256, 400, 10); },
};
