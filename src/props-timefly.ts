// props and painted sets for ep-timefly: keys start with "timefly_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // gaming den: big TV with a game on, posters, string lights
  timefly_den: (x) => {
    rect(x, 6, 6, 500, 500, "#3b2f6b"); rect(x, 6, 400, 500, 106, "#5a4a8a");
    for (let i = 0; i < 9; i++) ell(x, 30 + i * 56, 30 + (i % 2) * 14, 9, 9, ["#ffd23d", "#ff8fc7", "#7cc9f7"][i % 3]);
    box(x, 110, 110, 292, 190, 12, "#1d1d2b"); rect(x, 128, 128, 256, 154, "#3fb56b"); rect(x, 128, 230, 256, 52, "#8a5a2b");
    box(x, 160, 190, 30, 40, 4, "#e8352b"); box(x, 300, 170, 40, 40, 4, "#ffd23d"); dot(x, 250, 160, 10);
    box(x, 20, 90, 70, 100, 6, "#ff8fc7"); box(x, 422, 90, 70, 100, 6, "#7cc9f7"); box(x, 150, 310, 212, 60, 8, "#c98a4a");
  },
  // summer beach: sun, sea, sand, an umbrella
  timefly_beach: (x) => {
    rect(x, 6, 6, 500, 500, "#9fd8ff"); ell(x, 410, 90, 55, 55, "#ffd23d"); rect(x, 6, 260, 500, 110, "#3f8fd0");
    for (let i = 0; i < 5; i++) line(x, [30 + i * 100, 300, 80 + i * 100, 300], 4, "#cfe9ff");
    rect(x, 6, 360, 500, 146, "#f4d58d"); poly(x, [80, 200, 230, 200, 155, 130], "#e8352b"); line(x, [155, 200, 155, 370], 8);
    ell(x, 360, 430, 40, 16, "#ff8fc7"); ell(x, 120, 450, 26, 26, "#fff3dc");
  },
  // a game controller
  timefly_pad: (x) => { box(x, 60, 170, 392, 190, 90, "#4a4f66"); box(x, 120, 245, 80, 26, 6, "#fff3dc"); box(x, 147, 218, 26, 80, 6, "#fff3dc"); for (const [a, b, c] of [[360, 220, "#e8352b"], [400, 260, "#3fb56b"], [320, 260, "#4a6fd0"], [360, 300, "#ffd23d"]] as const) ell(x, a, b, 18, 18, c); },
  // an hourglass, sand flowing
  timefly_glass: (x, t) => { box(x, 130, 40, 252, 40, 10, "#c98a4a"); box(x, 130, 432, 252, 40, 10, "#c98a4a"); poly(x, [160, 80, 352, 80, 262, 256, 352, 432, 160, 432, 250, 256], "#e8f6ff"); const top = t === "empty" ? 0 : 1; if (top) poly(x, [190, 110, 322, 110, 256, 240], "#f4b740"); poly(x, [190, 430, 322, 430, 256, t === "empty" ? 330 : 390], "#f4b740"); line(x, [256, 250, 256, 420], 5, "#f4b740"); },
  // a memory jar: full of colorful marbles, or empty
  timefly_jar: (x, t) => { box(x, 170, 60, 172, 50, 10, "#c98a4a"); box(x, 120, 100, 272, 360, 60, "#e8f6ff"); if (t !== "empty") for (let i = 0; i < 18; i++) ell(x, 170 + (i % 5) * 44, 410 - Math.floor(i / 5) * 60, 22, 22, ["#e8352b", "#ffd23d", "#3fb56b", "#ff8fc7", "#7cc9f7"][i % 5]); else ell(x, 256, 420, 22, 22, "#9aa8b8"); },
  // a stopwatch with a stretched (long) or squished (short) look
  timefly_ticks: (x) => { for (let i = 0; i < 6; i++) { x.save(); x.font = "900 58px Inter"; x.fillStyle = INK; x.textAlign = "center"; x.fillText(i % 2 ? "TOCK" : "TICK", 130 + (i % 2) * 250, 100 + i * 70); x.restore(); } },
};
