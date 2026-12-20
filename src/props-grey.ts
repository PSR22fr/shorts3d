// props and painted sets for ep-grey: keys start with "grey_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const strand = (x: X, a: number, c: string, w = 22) => { x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(a, 480); x.quadraticCurveTo(a - 60, 260, a + 30, 40); x.lineWidth = w + 20; x.strokeStyle = INK; x.stroke(); x.lineWidth = w; x.strokeStyle = c; x.stroke(); x.restore(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // bathroom: tiles, big mirror, shelf with bottles, towel
  grey_bath: (x) => {
    rect(x, 6, 6, 500, 500, "#bfe8e0"); for (let i = 1; i < 10; i++) { line(x, [6, i * 50, 506, i * 50], 3, "#9fd0c6"); line(x, [i * 50, 6, i * 50, 506], 3, "#9fd0c6"); }
    box(x, 140, 60, 230, 250, 20, "#fff3dc"); rect(x, 158, 78, 194, 214, "#dff3ff"); line(x, [190, 110, 240, 90], 8, "#ffffff"); line(x, [200, 150, 280, 110], 8, "#ffffff");
    rect(x, 140, 330, 230, 14, "#8a5a32"); for (const [a, c] of [[170, "#ff8fc7"], [215, "#4a6fd0"], [260, "#ffd23d"], [310, "#3fb56b"]] as [number, string][]) box(x, a - 14, 285, 28, 45, 6, c);
    box(x, 410, 120, 70, 220, 10, "#e8352b"); line(x, [410, 160, 480, 160], 6, "#fff3dc"); rect(x, 395, 110, 100, 12, "#c8ccd6"); rect(x, 6, 430, 500, 76, "#fff");
  },
  // inside the hair factory: pipes, tanks of paint, conveyor, hairs coming out the top
  grey_factory: (x) => {
    rect(x, 6, 6, 500, 500, "#f2b7a8"); rect(x, 6, 400, 500, 106, "#c96a6a");
    for (const [a, c] of [[90, "#7b4527"], [200, "#3a2a20"], [310, "#e8a856"]] as [number, string][]) { box(x, a - 45, 180, 90, 170, 20, "#fff3dc"); rect(x, a - 35, 240, 70, 100, c); line(x, [a, 180, a, 90, a + 60, 90], 14, "#8a8a9a"); }
    box(x, 380, 120, 110, 230, 14, "#ffd23d"); for (let i = 0; i < 3; i++) dot(x, 435, 160 + i * 50, 14, ["#e8352b", "#3fb56b", "#4a6fd0"][i]);
    rect(x, 20, 360, 470, 24, "#5a4f7a"); for (let i = 0; i < 12; i++) dot(x, 35 + i * 40, 372, 7, "#c8ccd6");
    for (let i = 0; i < 6; i++) line(x, [40 + i * 85, 6, 50 + i * 85, 60], 10, "#3a2a20");
  },
  // family kitchen: cupboard, fridge, photo frames of grey grandparents
  grey_home: (x) => {
    rect(x, 6, 6, 500, 500, "#ffe6a8"); rect(x, 6, 380, 500, 126, "#b87a4a"); for (let i = 0; i < 6; i++) rect(x, 6, 390 + i * 20, 500, 4, "#a06a3a");
    box(x, 40, 60, 240, 110, 8, "#6cc46a"); line(x, [160, 60, 160, 170], 6); dot(x, 145, 115, 7); dot(x, 175, 115, 7);
    box(x, 360, 80, 120, 300, 12, "#f2fbff"); line(x, [360, 180, 480, 180], 6); line(x, [380, 120, 380, 160], 8); line(x, [380, 210, 380, 260], 8);
    for (const [a, b] of [[80, 230], [200, 230]]) { box(x, a, b, 90, 100, 6, "#8a5a32"); rect(x, a + 10, b + 10, 70, 80, "#dff3ff"); ell(x, a + 45, b + 50, 22, 24, "#fbd3bd"); ell(x, a + 45, b + 30, 26, 14, "#e8e8f0"); }
  },
  // a pocket in the skin (follicle) with a hair growing out; t "grey" = no colour
  grey_follicle: (x, t) => { rect(x, 10, 200, 492, 302, "#fbd3bd"); rect(x, 10, 200, 492, 30, "#f2b7a8"); x.beginPath(); x.moveTo(200, 230); x.quadraticCurveTo(170, 430, 256, 460); x.quadraticCurveTo(342, 430, 312, 230); fs(x, "#f2a090"); ell(x, 256, 430, 46, 34, "#c96a6a"); strand(x, 256, t === "grey" ? "#f2f2f8" : "#5a3420", 26); },
  // paint machine cell: round body with a nozzle and a tank
  grey_paint: (x, t) => { ell(x, 256, 280, 170, 150, t === "empty" ? "#c9b3c2" : "#ffb3c7"); box(x, 196, 160, 120, 80, 16, "#fff3dc"); rect(x, 206, t === "empty" ? 225 : 175, 100, t === "empty" ? 10 : 60, "#5a3420"); poly(x, [400, 260, 490, 240, 490, 320, 400, 300], "#8a8a9a"); dot(x, 200, 300, 16); dot(x, 300, 300, 16); x.beginPath(); x.arc(250, 340, 36, t === "empty" ? 3.5 : 0.3, t === "empty" ? 5.9 : 2.84); x.lineWidth = 12; x.stroke(); },
  // helper cell: little green blob with a paint can
  grey_helper: (x) => { ell(x, 220, 290, 150, 160, "#6cc46a"); dot(x, 180, 250, 16); dot(x, 260, 250, 16); x.beginPath(); x.arc(220, 300, 40, 0.3, 2.84); x.lineWidth = 12; x.stroke(); box(x, 340, 300, 120, 140, 14, "#8a8a9a"); rect(x, 350, 330, 100, 30, "#5a3420"); line(x, [350, 300, 400, 240, 450, 300], 10); },
  // two hairs side by side: brown and see-through
  grey_hairs: (x) => { strand(x, 180, "#5a3420", 30); x.save(); x.globalAlpha = 0.55; strand(x, 340, "#f8f8ff", 30); x.restore(); line(x, [320, 120, 330, 220], 6, "#ffffff"); },
};
