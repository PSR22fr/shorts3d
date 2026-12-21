// props and painted sets for ep-ring: keys start with "ring_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // concert: dark stage, spotlights, speaker stacks
  ring_concert: (x) => {
    rect(x, 6, 6, 500, 500, "#2a1f4a"); for (const [a, c] of [[90, "#ff8fc7"], [256, "#ffd23d"], [420, "#7cc9f7"]] as const) poly(x, [a - 20, 6, a + 20, 6, a + 90, 330, a - 90, 330], c);
    rect(x, 6, 330, 500, 176, "#4a3a6a"); for (const a of [20, 410]) { box(x, a, 170, 82, 160, 8, "#2f3a4a"); ell(x, a + 41, 215, 26, 26, "#8f9eae"); ell(x, a + 41, 290, 30, 30, "#8f9eae"); dot(x, a + 41, 215, 9); dot(x, a + 41, 290, 11); }
    box(x, 150, 40, 212, 60, 10, "#e8352b"); x.save(); x.fillStyle = "#fff3dc"; x.font = "900 38px Inter"; x.textAlign = "center"; x.fillText("LIVE!", 256, 84); x.restore();
  },
  // night car interior: dashboard, windshield, streetlights
  ring_car: (x) => {
    rect(x, 6, 6, 500, 500, "#3b3f66"); poly(x, [40, 60, 472, 60, 500, 300, 12, 300], "#1c1d4a"); for (const [a, b] of [[120, 140], [300, 110], [420, 170]]) dot(x, a, b, 7, "#ffd23d");
    rect(x, 6, 300, 500, 206, "#5a4a3a"); ell(x, 150, 360, 70, 70, "#2f3a4a"); ell(x, 150, 360, 40, 40, "#5a4a3a"); box(x, 300, 330, 150, 60, 10, "#2f3a4a"); line(x, [320, 360, 430, 360], 5, "#7cc9f7");
  },
  // inside the ear: pink tunnel with the cochlea swirl on the wall
  ring_ear: (x) => {
    rect(x, 6, 6, 500, 500, "#ffc2c9"); ell(x, 256, 256, 200, 200, "#ffadb8"); ell(x, 256, 256, 140, 140, "#ff97a6"); ell(x, 256, 256, 80, 80, "#f47f90");
    x.save(); x.lineWidth = 16; x.strokeStyle = "#fff3dc"; x.beginPath(); for (let i = 0; i < 120; i++) { const a = i * 0.16, r = 15 + i * 1.3; x.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); } x.stroke(); x.restore();
  },
  // bedroom morning: window with sun, bed edge
  ring_room: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe9a8"); box(x, 280, 50, 190, 170, 10, "#9fd8ff"); ell(x, 380, 130, 40, 40, "#ffd23d"); line(x, [375, 50, 375, 220], 8);
    box(x, 30, 300, 260, 120, 20, "#7cc9f7"); box(x, 40, 280, 90, 50, 18, "#fff"); rect(x, 6, 430, 500, 76, "#c98a4a");
  },
  // the cochlea: a little snail shell
  ring_cochlea: (x) => {
    ell(x, 256, 256, 200, 190, "#ffd0a8"); x.save(); x.lineWidth = 18; x.strokeStyle = INK; x.beginPath(); for (let i = 0; i < 140; i++) { const a = i * 0.14, r = 10 + i * 1.25; x.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); } x.stroke(); x.restore();
    line(x, [80, 380, 30, 470], 40, INK); line(x, [80, 380, 30, 470], 22, "#ffd0a8");
  },
  // a row of hair cells: standing and swaying, or bent flat
  ring_hairs: (x, t) => {
    box(x, 20, 360, 472, 110, 20, "#ff97a6"); for (let i = 0; i < 7; i++) { const a = 60 + i * 65, bent = t === "bent" && i % 3 !== 2, s = t === "dance" ? (i % 2 ? 30 : -30) : 0;
      if (bent) line(x, [a, 360, a + 30, 330, a + 110, 320], 18, INK), line(x, [a, 360, a + 30, 330, a + 110, 320], 9, "#fff3dc");
      else { line(x, [a, 360, a + s * 0.4, 230, a + s, 110], 18, INK); line(x, [a, 360, a + s * 0.4, 230, a + s, 110], 9, "#fff3dc"); ell(x, a + s, 105, 16, 16, "#ffd23d"); } }
  },
  // a stampede: three cartoon buffalo charging
  ring_herd: (x) => {
    for (const [a, b, k] of [[60, 220, 0.9], [220, 290, 1], [370, 210, 0.85]]) { x.save(); x.translate(a, b); x.scale(k, k);
      ell(x, 60, 40, 80, 55, "#7b4527"); ell(x, -10, 30, 40, 36, "#5a3018"); poly(x, [-30, 0, -55, -30, -20, 0], "#fff3dc"); poly(x, [10, 0, 30, -30, 0, 0], "#fff3dc"); dot(x, -18, 26, 6);
      for (const l of [10, 40, 80, 110]) line(x, [l, 80, l - 10, 130], 16); x.restore(); }
    for (const a of [80, 250, 420]) ell(x, a, 470, 60, 22, "#d8c8b0");
  },
  // an old TV full of static
  ring_tv: (x) => {
    line(x, [200, 110, 150, 30], 10); line(x, [312, 110, 362, 30], 10); box(x, 50, 110, 412, 320, 30, "#c98a4a"); box(x, 80, 140, 300, 260, 20, "#8f9eae");
    for (let i = 0; i < 160; i++) { const a = 90 + ((i * 97) % 280), b = 150 + ((i * 53) % 240); dot(x, a, b, 4, i % 2 ? "#fff" : "#2f3a4a"); } dot(x, 420, 200, 16); dot(x, 420, 260, 16);
  },
  // a pair of foam earplugs
  ring_earplug: (x) => { for (const [a, r] of [[180, -0.3], [340, 0.3]] as const) { ell(x, a, 256, 70, 130, "#ffb347", r); line(x, [a - 40, 200, a + 40, 200], 5, "#e8963a"); line(x, [a - 45, 300, a + 45, 300], 5, "#e8963a"); } line(x, [180, 380, 256, 460, 340, 380], 8, "#4a6fd0"); },
  // a volume knob turned up
  ring_knob: (x, t) => { ell(x, 256, 256, 190, 190, "#2f3a4a"); ell(x, 256, 256, 140, 140, "#8f9eae"); const a = t === "max" ? -0.6 : -2.4; line(x, [256, 256, 256 + Math.cos(a) * 120, 256 + Math.sin(a) * 120], 22, "#e8352b"); for (let i = 0; i < 9; i++) { const b = 2.4 + i * 0.58; dot(x, 256 + Math.cos(b) * 170, 256 + Math.sin(b) * 170, 9, i > 6 ? "#e8352b" : "#fff3dc"); } },
};
