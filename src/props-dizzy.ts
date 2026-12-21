// props and painted sets for ep-dizzy: keys start with "dizzy_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // office/bedroom corner with a poster, shelf and window (t = tilt in degrees for the spinning view)
  dizzy_room: (x, t) => {
    const r = (+t || 0) * Math.PI / 180; x.save(); x.translate(256, 256); x.rotate(r); x.translate(-256, -256);
    rect(x, -100, -100, 712, 712, "#c9d8ff"); for (let i = -2; i < 13; i++) rect(x, -100 + i * 50, -100, 25, 712, "#bccdfa");
    box(x, 50, 60, 150, 120, 8, "#fff3dc"); rect(x, 62, 72, 126, 96, "#9fd8ff"); line(x, [125, 72, 125, 168], 6);
    box(x, 280, 50, 160, 200, 8, "#ffd23d"); poly(x, [300, 230, 360, 110, 420, 230], "#e8352b"); dot(x, 395, 90, 16);
    box(x, 40, 260, 200, 20, 4, "#c98a4a"); for (const [a, c] of [[60, "#4a6fd0"], [100, "#3fb56b"], [140, "#e8352b"]] as const) box(x, a, 200, 30, 60, 4, c);
    rect(x, -100, 420, 712, 200, "#8f6a4a"); x.restore();
  },
  // a dance studio: mirror, barre, wooden floor
  dizzy_studio: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe0ee"); box(x, 40, 60, 432, 270, 10, "#dff4ff"); for (let i = 0; i < 4; i++) line(x, [90 + i * 100, 90, 60 + i * 100, 300], 6, "#ffffff");
    line(x, [20, 350, 492, 350], 12); rect(x, 6, 400, 500, 106, "#e0a96d"); for (let i = 0; i < 6; i++) line(x, [6 + i * 90, 400, 6 + i * 90, 506], 3, "#c48a50"); dot(x, 256, 200, 16);
  },
  // inside the ear: dark pink tunnel
  dizzy_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffc2c9"); for (const r of [230, 170, 110, 55]) ell(x, 256, 256, r, r * 0.9, ["#f7a8b4", "#ef8f9f", "#e27688", "#c95c70"][[230, 170, 110, 55].indexOf(r)]);
    for (const [a, b] of [[90, 90], [420, 110], [400, 430], [100, 420]]) ell(x, a, b, 18, 12, "#f4909c");
  },
  // the three loops of the inner ear with liquid (t: "slosh" tilts liquid, "back" tilts other way); hair inside
  dizzy_loops: (x, t) => {
    const k = t === "slosh" ? 1 : t === "back" ? -1 : 0;
    for (const [cx, cy, rx, ry] of [[256, 150, 120, 95], [150, 290, 95, 120], [360, 300, 110, 90]] as const) { ell(x, cx, cy, rx, ry, "#fbeadf"); ell(x, cx, cy, rx - 26, ry - 26, "#ffffff00"); x.save(); x.beginPath(); x.ellipse(cx, cy, rx - 14, ry - 14, 0, 0, 6.283); x.lineWidth = 16; x.strokeStyle = "#7cc9f7"; x.stroke(); x.restore(); }
    box(x, 200, 330, 110, 140, 40, "#fbeadf"); for (let i = 0; i < 5; i++) line(x, [220 + i * 18, 450, 220 + i * 18 + k * 24, 380], 6, "#e8352b");
  },
  // an office chair
  dizzy_chair: (x) => { box(x, 160, 40, 200, 230, 40, "#4a6fd0"); box(x, 130, 270, 260, 60, 24, "#4a6fd0"); line(x, [260, 330, 260, 420], 22); line(x, [140, 450, 380, 450], 16); for (const a of [140, 260, 380]) dot(x, a, 470, 18); },
  // a big eye twitching sideways (t: "l" or "r")
  dizzy_eye: (x, t) => { ell(x, 256, 256, 210, 140, "#fff"); const o = t === "l" ? -70 : t === "r" ? 70 : 0; ell(x, 256 + o, 256, 75, 75, "#4a6fd0"); dot(x, 256 + o, 256, 34); dot(x, 236 + o, 232, 10, "#fff"); for (const a of [-1, 1]) line(x, [256 + a * 250, 256, 256 + a * 225, 256], 8); },
};
