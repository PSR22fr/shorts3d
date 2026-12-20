// props and painted sets for ep-bruise: keys start with "bruise_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const SKIN = "#fbeadf";
const COL: Record<string, string[]> = { red: ["#e8352b"], purple: ["#7a3fb0", "#4a4ad0"], green: ["#6ab04a"], yellow: ["#e8c840"], sunset: ["#7a3fb0", "#e8352b", "#6ab04a", "#e8c840"] };
export const P: Record<string, (x: X, t: string) => void> = {
  // sets: living room, under the skin
  bruise_living: (x) => {
    rect(x, 6, 6, 500, 500, "#f6c9a0"); for (let i = 0; i < 12; i++) line(x, [6 + i * 44, 6, 6 + i * 44, 400], 3, "#eab890"); rect(x, 6, 400, 500, 106, "#a8683a");
    box(x, 40, 60, 150, 120, 6, "#fff3dc"); rect(x, 52, 72, 126, 96, "#7fc8ff"); ell(x, 115, 150, 70, 20, "#7cc46a");
    box(x, 260, 70, 200, 130, 8, "#33374a"); rect(x, 274, 84, 172, 102, "#5fb4f5"); words(x, "GAME ON", 360, 135, 150, 30, "#fff");
    box(x, 230, 280, 260, 110, 30, "#c9566a"); box(x, 230, 250, 260, 50, 20, "#e2788a"); ell(x, 80, 330, 40, 60, "#5fb85a"); box(x, 55, 360, 50, 40, 6, "#b8742c");
  },
  bruise_skin: (x) => {
    rect(x, 6, 6, 500, 500, "#ffcfae"); rect(x, 6, 6, 500, 90, "#fbeadf"); for (let i = 0; i < 10; i++) line(x, [6 + i * 56, 96, 30 + i * 56, 70], 6, "#e8b898");
    rect(x, 6, 330, 500, 176, "#ffe8a0"); for (let i = 0; i < 9; i++) ell(x, 40 + i * 58, 400 + (i % 2) * 40, 26, 24, "#fff3c0");
    for (const [y, c] of [[180, "#e8352b"], [270, "#4a6fd0"]] as [number, string][]) { x.save(); x.lineCap = "round"; x.lineWidth = 40; x.strokeStyle = INK; x.beginPath(); x.moveTo(6, y); x.bezierCurveTo(170, y - 50, 340, y + 50, 506, y); x.stroke(); x.lineWidth = 22; x.strokeStyle = c; x.stroke(); x.restore(); }
  },
  // props
  bruise_leg: (x, t) => { box(x, 170, 20, 170, 400, 70, SKIN); ell(x, 255, 250, 80, 50, "#f6d3c2"); box(x, 150, 420, 230, 80, 30, "#4a6fd0"); const c = COL[t]; if (c) c.forEach((k, i) => ell(x, 255 + (i - (c.length - 1) / 2) * 12, 220 + i * 8, 70 - i * 14, 52 - i * 10, k)); },
  bruise_table: (x) => { box(x, 30, 200, 452, 60, 12, "#b8742c"); for (const a of [60, 412]) box(x, a, 255, 40, 220, 8, "#8a5a32"); box(x, 300, 150, 90, 50, 8, "#fff3dc"); },
  bruise_blob: (x, t) => { const c = COL[t]?.[0] ?? "#e8352b"; x.beginPath(); for (let i = 0; i <= 12; i++) { const a = (i / 12) * 6.283, r = 170 + Math.sin(i * 2.3) * 30; x.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.8); } x.closePath(); fs(x, c); for (const [a, b] of [[200, 220], [300, 280], [250, 320]]) ell(x, a, b, 24, 18, "#ffffff55"); },
  bruise_crack: (x) => { x.save(); x.lineCap = "round"; x.lineWidth = 80; x.strokeStyle = INK; x.beginPath(); x.moveTo(20, 256); x.lineTo(220, 256); x.moveTo(292, 256); x.lineTo(492, 256); x.stroke(); x.lineWidth = 50; x.strokeStyle = "#e8352b"; x.stroke(); x.restore(); poly(x, [220, 200, 250, 230, 230, 260, 260, 290, 220, 310], "#e8352b"); for (const [a, b] of [[270, 200], [300, 320], [256, 360]]) ell(x, a, b, 18, 18, "#e8352b"); },
  bruise_crew: (x, t) => { ell(x, 256, 290, 170, 150, "#fff3dc"); for (const a of [140, 372]) ell(x, a, 200, 40, 50, "#fff3dc"); dot(x, 210, 260, 16); dot(x, 300, 260, 16); x.beginPath(); x.arc(256, 300, 45, 0.2, Math.PI - 0.2); x.stroke(); box(x, 170, 110, 172, 50, 20, "#ffd23d"); rect(x, 200, 90, 112, 30, "#ffd23d"); if (t === "carry") box(x, 330, 330, 120, 90, 12, "#e8c840"); else { line(x, [380, 330, 470, 120], 16, "#8a5a32"); ell(x, 380, 360, 40, 26, "#7cc9f7"); } },
  bruise_cal: (x, t) => { box(x, 50, 70, 412, 390, 20, "#fff"); rect(x, 50, 70, 412, 80, "#e8352b"); words(x, "2 WEEKS", 256, 112, 300, 50, "#fff"); for (let i = 0; i < 14; i++) { const a = 80 + (i % 7) * 52, b = 190 + Math.floor(i / 7) * 110; box(x, a, b, 44, 90, 6, "#f2f2f2"); const c = ["#7a3fb0", "#7a3fb0", "#4a4ad0", "#4a4ad0", "#6ab04a", "#6ab04a", "#6ab04a", "#e8c840", "#e8c840", "#e8c840", "#f0dca0", "#fbeadf", "#fbeadf", "#fbeadf"][i]; ell(x, a + 22, b + 45, 16, 16, c); } },
};
