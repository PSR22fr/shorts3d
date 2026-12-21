// props and painted sets for ep-twitch: keys start with "twitch_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // your room at night: desk, glowing monitor, window with moon, posters
  twitch_room: (x) => {
    rect(x, 6, 6, 500, 500, "#5a5fa8"); rect(x, 6, 380, 500, 126, "#3e4280");
    box(x, 30, 50, 150, 130, 8, "#1c1d4a"); ell(x, 130, 95, 24, 24, "#fff3c2"); line(x, [105, 50, 105, 180], 6);
    box(x, 220, 40, 90, 120, 6, "#ff8fc7"); box(x, 330, 60, 80, 100, 6, "#7cc9f7"); poly(x, [370, 80, 395, 140, 345, 140], "#ffd23d");
    box(x, 210, 200, 260, 170, 12, "#2f3a4a"); rect(x, 228, 218, 224, 134, "#9fe0ff"); for (let i = 0; i < 5; i++) line(x, [245, 240 + i * 22, 245 + ((i * 53) % 160) + 40, 240 + i * 22], 6, "#4a6fd0"); line(x, [340, 370, 340, 395], 16);
    ell(x, 110, 330, 40, 12, "#fff3dc"); box(x, 85, 270, 50, 60, 10, "#fff3dc"); line(x, [135, 285, 152, 295, 135, 312], 8);
  },
  // inside the body: dark blue with glowing nerve wires
  twitch_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#2a2560"); for (const [y, c] of [[110, "#ffd23d"], [260, "#7cc9f7"], [410, "#ff8fc7"]] as const) { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(6, y); x.bezierCurveTo(170, y - 80, 330, y + 80, 506, y); x.lineWidth = 34; x.strokeStyle = INK; x.stroke(); x.lineWidth = 18; x.strokeStyle = c; x.stroke(); x.restore(); }
    for (const [a, b] of [[90, 60], [420, 200], [200, 330], [460, 460], [60, 470]]) { dot(x, a, b, 10, "#fff3c2"); dot(x, a, b, 4, "#ffd23d"); }
  },
  // a big eye; t: "" open, "twitch" lid half down with motion marks
  twitch_eye: (x, t) => {
    ell(x, 256, 260, 220, 140, "#fbeadf"); ell(x, 256, 270, 170, 100, "#fff"); ell(x, 256, 270, 70, 70, "#5fa8d8"); dot(x, 256, 270, 32); dot(x, 276, 250, 12, "#fff");
    const lid = t === "twitch" ? 210 : 175; x.save(); x.beginPath(); x.moveTo(80, lid); x.bezierCurveTo(150, lid - 110, 362, lid - 110, 432, lid); x.lineTo(432, 80); x.lineTo(80, 80); x.closePath(); fs(x, "#f3c9a8"); x.restore();
    line(x, [80, lid, 432, lid], 10); for (let i = 0; i < 7; i++) line(x, [120 + i * 45, lid - 30 - Math.sin(i / 6 * 3.14) * 40, 110 + i * 47, lid - 60 - Math.sin(i / 6 * 3.14) * 45], 8);
    if (t === "twitch") for (const s of [-1, 1]) { line(x, [256 + s * 215, 120, 256 + s * 245, 100], 9); line(x, [256 + s * 225, 160, 256 + s * 262, 160], 9); }
  },
  // the ring muscle around the eye, red bands; t "zap" adds sparks on a few threads
  twitch_ring: (x, t) => {
    ell(x, 256, 256, 230, 175, "#e8352b"); ell(x, 256, 256, 200, 150, "#f4766a"); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; line(x, [256 + Math.cos(a) * 140, 256 + Math.sin(a) * 105, 256 + Math.cos(a) * 225, 256 + Math.sin(a) * 170], 5, "#b8241c"); }
    ell(x, 256, 256, 135, 95, "#fff"); ell(x, 256, 256, 50, 50, "#5fa8d8"); dot(x, 256, 256, 22);
    if (t === "zap") for (const [a, b] of [[420, 140], [440, 330], [380, 395]]) poly(x, [a, b - 40, a - 22, b, a, b, a - 12, b + 40, a + 22, b - 6, a, b - 6], "#ffd23d");
  },
  // nerve wires from a little brain; t "fire" makes them crackle
  twitch_nerve: (x, t) => {
    ell(x, 110, 256, 85, 75, "#ff9fb8"); for (let i = 0; i < 4; i++) line(x, [60 + i * 25, 210, 75 + i * 25, 300], 5, "#c45a7a");
    for (const [y, c] of [[180, "#ffd23d"], [256, "#7cc9f7"], [332, "#ff8fc7"]] as const) { line(x, [190, 256, 320, y, 470, y], 26); line(x, [190, 256, 320, y, 470, y], 12, c); dot(x, 470, y, 18); }
    if (t === "fire") for (const y of [180, 256, 332]) poly(x, [400, y - 50, 380, y - 10, 400, y - 10, 388, y + 30, 420, y - 20, 402, y - 20], "#fff3c2");
  },
  // a steaming coffee mug
  twitch_coffee: (x) => { box(x, 130, 170, 210, 260, 30, "#fff3dc"); rect(x, 150, 190, 170, 40, "#6b3a1e"); x.save(); x.lineWidth = 26; x.beginPath(); x.arc(345, 300, 55, -1.4, 1.4); x.stroke(); x.lineWidth = 12; x.strokeStyle = "#fff3dc"; x.stroke(); x.restore(); for (const a of [190, 240, 290]) line(x, [a, 150, a - 15, 110, a + 10, 70, a - 5, 40], 10); box(x, 175, 290, 120, 60, 10, "#e8352b"); },
  // a phone with a clock showing 3 a.m.
  twitch_late: (x) => { box(x, 150, 40, 212, 430, 36, "#2f3a4a"); rect(x, 170, 80, 172, 330, "#9fe0ff"); x.save(); x.fillStyle = INK; x.font = "800 64px Inter"; x.textAlign = "center"; x.fillText("3:12", 256, 210); x.font = "800 30px Inter"; x.fillText("AM", 256, 255); x.restore(); },
};
