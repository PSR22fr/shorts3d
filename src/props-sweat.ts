// props and painted sets for ep-sweat: keys start with "sweat_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // school gym: wood floor, hoop, banners
  sweat_gym: (x) => {
    rect(x, 6, 6, 500, 500, "#9fc7e8"); for (let i = 0; i < 9; i++) rect(x, 6 + i * 56, 6, 28, 330, "#8fbadf");
    rect(x, 6, 330, 500, 176, "#e3a45c"); for (let i = 0; i < 8; i++) line(x, [6 + i * 64, 330, 6 + i * 64, 506], 3, "#c0823e"); line(x, [6, 420, 506, 420], 6, "#fff3dc");
    box(x, 196, 60, 120, 90, 6, "#fff3dc"); box(x, 232, 105, 48, 34, 4, "#fff3dc"); line(x, [220, 160, 292, 160], 8, "#f4402f"); for (let i = 0; i < 4; i++) line(x, [226 + i * 20, 166, 232 + i * 16, 220], 3, "#fff");
    for (const [a, c] of [[30, "#f4402f"], [400, "#ffd23d"]] as const) poly(x, [a, 40, a + 80, 40, a + 80, 150, a + 40, 125, a, 150], c);
  },
  // under the skin: two kinds of gland side by side
  sweat_skin: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd9c4"); rect(x, 6, 6, 500, 70, "#f6b99c"); line(x, [6, 76, 506, 76], 8);
    for (let i = 0; i < 6; i++) ell(x, 50 + i * 85, 380 + (i % 2) * 40, 26, 18, "#fff1a8");
  },
  // the two glands: t="small" = salty water coil, t="big" = armpit gland
  sweat_gland: (x, t) => {
    const big = t === "big", c = big ? "#ffd23d" : "#7cc9f7", r = big ? 120 : 70;
    line(x, [256, 30, 256, 380 - r], 22); line(x, [256, 30, 256, 380 - r], 10, c);
    for (let i = 0; i < 5; i++) ell(x, 256 + Math.cos(i * 1.3) * r * 0.6, 390 + Math.sin(i * 1.3) * r * 0.4, r * 0.5, r * 0.35, c);
    if (big) for (let i = 0; i < 4; i++) dot(x, 220 + i * 25, 390, 10, "#e8a856");
  },
  // a gym towel-wet t-shirt with dark armpit patch
  sweat_shirt: (x) => { poly(x, [150, 70, 362, 70, 470, 170, 410, 230, 380, 200, 380, 470, 132, 470, 132, 200, 102, 230, 42, 170], "#4a6fd0"); ell(x, 150, 215, 40, 52, "#2c4590"); ell(x, 362, 215, 40, 52, "#2c4590"); },
  // a deodorant stick
  sweat_deo: (x) => { box(x, 180, 40, 152, 80, 30, "#fff3dc"); box(x, 160, 110, 192, 360, 40, "#3fb56b"); box(x, 190, 220, 132, 120, 16, "#fff3dc"); poly(x, [256, 240, 296, 280, 256, 320, 216, 280], "#7cc9f7"); },
  // a test paper with a big red question mark
  sweat_test: (x) => { box(x, 100, 40, 312, 432, 12, "#fff"); rect(x, 130, 70, 140, 24, "#e8352b"); for (let i = 0; i < 7; i++) line(x, [130, 140 + i * 42, 380, 140 + i * 42], 6, "#9aa8b8"); x.save(); x.fillStyle = "#e8352b"; x.font = "900 120px Inter"; x.textAlign = "center"; x.fillText("?", 330, 440); x.restore(); },
  // stink cloud, green and wobbly
  sweat_stink: (x) => { for (const [a, b, r] of [[170, 300, 100], [300, 260, 120], [380, 340, 80], [240, 360, 90]]) ell(x, a, b, r, r * 0.8, "#9fd36b"); for (const s of [-1, 1]) line(x, [256 + s * 60, 130, 256 + s * 90, 60, 256 + s * 60, 10], 10, INK); },
};
