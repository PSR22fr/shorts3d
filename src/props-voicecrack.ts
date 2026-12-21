// props and painted sets for ep-voicecrack: keys start with "voicecrack_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // school hall stage: red curtains, a banner, spotlights
  voicecrack_hall: (x) => {
    rect(x, 6, 6, 500, 500, "#7a2030"); for (let i = 0; i < 10; i++) rect(x, 6 + i * 50, 6, 22, 500, "#9a2a3c");
    box(x, 90, 40, 332, 80, 12, "#ffd23d"); words(x, "SPEECH DAY", 256, 92, 290, 46);
    for (const a of [60, 452]) { poly(x, [a - 30, 6, a + 30, 6, a + 60, 420, a - 60, 420], "#c03040"); }
    rect(x, 6, 410, 500, 96, "#8a5a32"); for (let i = 0; i < 5; i++) line(x, [6, 420 + i * 20, 506, 420 + i * 20], 3, "#6e4526");
  },
  // inside the throat: pink tunnel, the voice box ring
  voicecrack_throat: (x) => {
    rect(x, 6, 6, 500, 500, "#ffb3bd"); for (const r of [230, 170, 110]) ell(x, 256, 256, r, r * 1.1, r === 110 ? "#c9505f" : r === 170 ? "#ff8fa0" : "#ffa3b0");
    for (let i = 0; i < 6; i++) { x.save(); x.lineWidth = 10; x.strokeStyle = "#e86f80"; x.beginPath(); x.arc(256, 256, 200, i, i + 0.5); x.stroke(); x.restore(); }
  },
  // the two vocal cords seen from above: t = "thin" | "thick" | "shake" | "slip"
  voicecrack_cords: (x, t) => {
    ell(x, 256, 256, 200, 230, "#c9505f"); const w = t === "thick" ? 46 : t === "thin" ? 18 : 30, L = t === "thin" ? 120 : 180, gap = t === "shake" ? 22 : t === "slip" ? 40 : 10;
    for (const s of [-1, 1]) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(256 + s * (gap + (t === "slip" && s > 0 ? 30 : 0)), 256 - L); x.quadraticCurveTo(256 + s * (gap + 50), 256, 256 + s * gap, 256 + L); x.lineWidth = w + 20; x.strokeStyle = INK; x.stroke(); x.lineWidth = w; x.strokeStyle = "#fff3dc"; x.stroke(); x.restore(); }
    if (t === "shake") for (const s of [-1, 1]) for (let k = 0; k < 3; k++) line(x, [256 + s * (90 + k * 30), 200, 256 + s * (100 + k * 30), 256, 256 + s * (90 + k * 30), 312], 6, "#ffd23d");
  },
  // an acoustic guitar with one string twanging
  voicecrack_guitar: (x) => { ell(x, 200, 340, 140, 130, "#e8a856"); ell(x, 280, 250, 100, 95, "#e8a856"); ell(x, 230, 310, 40, 40, INK); x.save(); x.translate(256, 256); x.rotate(-0.78); box(x, 40, -18, 230, 36, 6, "#7b4527"); box(x, 260, -28, 50, 56, 10, "#4a2a18"); x.restore(); for (let i = 0; i < 3; i++) line(x, [120 + i * 8, 420 - i * 8, 440 + i * 8, 100 - i * 8], 3, "#fff3dc"); },
  // a phone screen: "UPDATING..." with a progress bar
  voicecrack_update: (x) => { box(x, 140, 40, 232, 432, 36, INK); rect(x, 156, 80, 200, 352, "#2f3a4a"); words(x, "VOICE", 256, 170, 170, 40, "#fff3dc"); words(x, "UPDATING", 256, 220, 180, 34, "#ffd23d"); box(x, 176, 270, 160, 36, 14, "#fff3dc"); box(x, 180, 274, 96, 28, 12, "#3fb56b"); words(x, "60%", 256, 360, 100, 40, "#fff3dc"); },
};
