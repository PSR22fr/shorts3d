// 2D cut-out props, drawn in a 512 x 512 box (ink outline is set by the caller).
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { ART2 } from "./art2";
import { ART3 } from "./art3";
import { SETS } from "./sets";
import { ART4 } from "./art4";
import { ART5 } from "./art5";
import { SETS5 } from "./sets5";
import { ART6, SETS6 } from "./art6";
import { ART7, SETS7 } from "./art7";
import { ART8, SETS8 } from "./art8";
import { ART9, SETS9 } from "./art9";
import { ARTA } from "./artA";
import { ARTB } from "./artB";
import { ARTC } from "./artC";
import { ARTD } from "./artD";
import { ARTE } from "./artE";
import { ARTF } from "./artF";
import { ARTG } from "./artG";
import { ARTH } from "./artH";
import { ARTI } from "./artI";
import { ARTJ } from "./artJ";
import { ARTK } from "./artK";
import { ARTL } from "./artL";
import { ARTM } from "./artM";
import { ARTN } from "./artN";
import { ARTO } from "./artO";
import { ARTP } from "./artP";
import { ARTQ } from "./artQ";
import { ARTR } from "./artR";
import { ARTS } from "./artS";
import { ARTT } from "./artT";
import { ARTU } from "./artU";
import { ARTV } from "./artV";
const chilli = (x: X, c: string) => { x.beginPath(); x.moveTo(170, 120); x.bezierCurveTo(330, 70, 400, 190, 350, 320); x.bezierCurveTo(320, 410, 230, 450, 130, 470); x.bezierCurveTo(210, 390, 200, 330, 170, 260); x.bezierCurveTo(150, 210, 140, 150, 170, 120); fs(x, c); x.beginPath(); x.moveTo(165, 135); x.quadraticCurveTo(250, 160, 330, 120); x.quadraticCurveTo(290, 70, 240, 80); x.quadraticCurveTo(240, 40, 280, 20); x.lineTo(245, 12); x.quadraticCurveTo(200, 40, 205, 85); x.quadraticCurveTo(170, 95, 165, 135); fs(x, "#3fa65a"); };
const bird = (x: X) => { poly(x, [90, 300, 20, 250, 30, 340], "#2f7fd0"); ell(x, 240, 290, 160, 120, "#4aa3ee"); ell(x, 350, 190, 85, 80, "#4aa3ee"); poly(x, [425, 170, 500, 200, 425, 225], "#ffb52e"); dot(x, 370, 175, 14); ell(x, 210, 290, 85, 55, "#2f7fd0", 0.4); line(x, [210, 405, 200, 470], 11); line(x, [270, 405, 275, 470], 11); };
const door = (x: X, open: boolean) => { box(x, 110, 20, 292, 480, 14, "#7b4527"); x.beginPath(); x.rect(145, 55, 222, 445); fs(x, open ? "#2c1b3d" : "#e08a3c"); if (open) poly(x, [145, 55, 60, 95, 60, 500, 145, 500], "#e08a3c"); else { box(x, 180, 95, 152, 150, 10, "#c9702a"); box(x, 180, 285, 152, 170, 10, "#c9702a"); dot(x, 340, 275, 14, "#ffd23d"); } };

export const ART: Record<string, (x: X, t: string) => void> = {
  ...ART2,
  ...ART3,
  ...SETS,
  ...ART4,
  ...ART5,
  ...SETS5,
  ...ART6,
  ...SETS6,
  ...ART7,
  ...SETS7,
  ...ART8, ...ART9,
  ...SETS8,
  ...SETS9,
  ...ARTA, ...ARTB, ...ARTC, ...ARTD, ...ARTE, ...ARTF, ...ARTG, ...ARTH, ...ARTI, ...ARTJ, ...ARTK, ...ARTL, ...ARTM, ...ARTN, ...ARTO, ...ARTP, ...ARTQ, ...ARTR, ...ARTS, ...ARTT, ...ARTU, ...ARTV,
  bubble: (x, t) => { x.beginPath(); x.roundRect(20, 120, 472, 210, 90); fs(x, "#fff"); x.beginPath(); x.moveTo(215, 325); x.lineTo(240, 420); x.lineTo(300, 325); fs(x, "#fff"); x.fillStyle = "#fff"; x.fillRect(212, 300, 92, 22); words(x, t, 256, 224, 400, 96); },
  sign: (x, t) => { box(x, 16, 150, 480, 212, 26, "#fff3dc"); words(x, t, 256, 256, 430, 92); },
  tag: (x, t) => { box(x, 16, 150, 480, 212, 26, "#ffd23d"); words(x, t, 256, 256, 430, 110); },
  q: (x) => { x.font = "800 440px Inter"; x.lineWidth = 34; x.strokeText("?", 256, 270); x.fillStyle = "#ffd23d"; x.fillText("?", 256, 270); },
  bang: (x) => { x.font = "800 440px Inter"; x.lineWidth = 34; x.strokeText("!", 256, 270); x.fillStyle = "#f4402f"; x.fillText("!", 256, 270); },
  cross: (x) => { line(x, [110, 110, 402, 402], 100); line(x, [402, 110, 110, 402], 100); line(x, [110, 110, 402, 402], 66, "#f4402f"); line(x, [402, 110, 110, 402], 66, "#f4402f"); },
  tick: (x) => { line(x, [90, 270, 210, 390, 430, 120], 100); line(x, [90, 270, 210, 390, 430, 120], 66, "#3fb56b"); },
  feather: (x) => { line(x, [90, 460, 200, 320], 18); x.beginPath(); x.moveTo(180, 350); x.bezierCurveTo(110, 170, 270, 60, 430, 50); x.bezierCurveTo(440, 210, 350, 370, 180, 350); fs(x, "#ff8fc7"); line(x, [180, 350, 380, 110], 8); for (const i of [0, 1, 2]) line(x, [230 + i * 45, 290 - i * 55, 290 + i * 40, 290 - i * 50], 7); },
  hand: (x) => { for (let i = 0; i < 4; i++) box(x, 100 + i * 70, 60 + Math.abs(i - 1.4) * 22, 62, 250, 31, "#fbeadf"); box(x, 98, 230, 276, 210, 70, "#fbeadf"); x.fillStyle = "#fbeadf"; x.fillRect(112, 236, 248, 40); ell(x, 408, 270, 36, 90, "#fbeadf", 0.5); box(x, 150, 420, 180, 70, 14, "#f08a2c"); },
  ball: (x, t) => { poly(x, [130, 410, 382, 410, 420, 490, 92, 490], "#f6b53d"); ell(x, 256, 240, 190, 190, "#a9d8ff"); ell(x, 256, 250, 150, 145, "#cfe9ff"); words(x, t, 256, 250, 260, 120, "#5b3fa0"); x.save(); x.globalAlpha = 0.8; ell(x, 170, 130, 26, 14, "#fff", -0.6); x.restore(); },
  robot: (x) => { line(x, [256, 20, 256, 80]); dot(x, 256, 24, 22, "#f4402f"); box(x, 130, 70, 252, 180, 40, "#9fb6c9"); box(x, 160, 105, 192, 90, 30, "#20304a"); dot(x, 212, 150, 18, "#7dffb0"); dot(x, 300, 150, 18, "#7dffb0"); line(x, [215, 222, 297, 222], 9); box(x, 110, 265, 292, 190, 34, "#c5d5e2"); ell(x, 256, 355, 44, 44, "#ffd23d"); line(x, [110, 320, 40, 380], 26, "#7f95a8"); line(x, [402, 320, 480, 250], 26, "#7f95a8"); ell(x, 190, 478, 36, 24, INK); ell(x, 322, 478, 36, 24, INK); },
  stick: (x) => { box(x, 130, 360, 252, 110, 26, "#4a4f66"); line(x, [256, 370, 290, 150], 34, "#9fb6c9"); ell(x, 294, 128, 58, 58, "#f4402f"); },
  goat: (x) => { poly(x, [180, 150, 120, 20, 225, 120], "#b59a7a"); poly(x, [332, 150, 392, 20, 287, 120], "#b59a7a"); ell(x, 90, 200, 70, 30, "#e9e2d6", 0.3); ell(x, 422, 200, 70, 30, "#e9e2d6", -0.3); ell(x, 256, 260, 130, 170, "#fffaf0"); box(x, 160, 185, 70, 40, 20, "#ffd23d"); box(x, 282, 185, 70, 40, 20, "#ffd23d"); box(x, 178, 200, 34, 11, 5, INK); box(x, 300, 200, 34, 11, 5, INK); ell(x, 256, 350, 52, 60, "#5a1e28"); ell(x, 256, 385, 30, 20, "#e86e78"); poly(x, [215, 420, 297, 420, 256, 500], "#e9e2d6"); },
  clock: (x, t) => { ell(x, 256, 256, 210, 210, "#fff"); if (t) words(x, t, 256, 256, 330, 120, "#f4402f"); else { for (let i = 0; i < 12; i++) dot(x, 256 + Math.cos(i * 0.5236) * 170, 256 + Math.sin(i * 0.5236) * 170, 10); line(x, [256, 256, 256, 120], 18); line(x, [256, 256, 345, 300], 18); } },
  note: (x, t) => { const c = t || "#ff5fa2"; line(x, [180, 390, 180, 100, 390, 60, 390, 340], 34); line(x, [180, 130, 390, 90], 50); ell(x, 135, 395, 66, 48, c, -0.3); ell(x, 345, 345, 66, 48, c, -0.3); },
  mic: (x) => { poly(x, [190, 240, 322, 240, 286, 490, 226, 490], "#4a4f66"); ell(x, 256, 150, 110, 120, "#c5d5e2"); for (const i of [-1, 0, 1]) { line(x, [170, 150 + i * 45, 342, 150 + i * 45], 7); line(x, [256 + i * 45, 60, 256 + i * 45, 240], 7); } },
  gum: (x) => { x.save(); x.translate(256, 256); x.rotate(-0.4); box(x, -210, -75, 420, 150, 18, "#ff8fc7"); box(x, -210, -75, 110, 150, 18, "#dfe6ee"); x.rotate(0); words(x, "GUM", 55, 0, 250, 100, "#fff"); x.restore(); },
  record: (x) => { ell(x, 256, 256, 220, 220, "#2b2430"); for (const r of [180, 145, 110]) { x.lineWidth = 5; x.strokeStyle = "#57495f"; x.beginPath(); x.arc(256, 256, r, 0, 7); x.stroke(); } x.lineWidth = 10; x.strokeStyle = INK; ell(x, 256, 256, 72, 72, "#ffd23d"); dot(x, 256, 256, 14); dot(x, 290, 225, 10, "#f4402f"); },
  shower: (x) => { line(x, [400, 500, 400, 70, 210, 70, 210, 130], 34); line(x, [400, 500, 400, 70, 210, 70, 210, 130], 16, "#c5d5e2"); poly(x, [130, 200, 290, 200, 255, 125, 165, 125], "#c5d5e2"); for (let i = 0; i < 9; i++) line(x, [125 + (i % 3) * 85, 250 + Math.floor(i / 3) * 80, 115 + (i % 3) * 85, 295 + Math.floor(i / 3) * 80], 16, "#4aa3ee"); },
  chart: (x) => { box(x, 30, 60, 452, 390, 30, "#fff"); line(x, [80, 340, 170, 270, 256, 130, 342, 270, 432, 340], 30, "#ff5fa2"); poly(x, [256, 70, 296, 140, 216, 140], "#ffd23d"); },
  scissors: (x) => { poly(x, [235, 290, 150, 40, 290, 250], "#c5d5e2"); poly(x, [277, 290, 362, 40, 222, 250], "#dfe8ef"); x.lineWidth = 34; x.strokeStyle = INK; for (const a of [175, 337]) { x.beginPath(); x.ellipse(a, 390, 62, 78, 0, 0, 7); x.stroke(); } x.lineWidth = 18; x.strokeStyle = "#f4402f"; for (const a of [175, 337]) { x.beginPath(); x.ellipse(a, 390, 62, 78, 0, 0, 7); x.stroke(); } x.lineWidth = 13; x.strokeStyle = INK; dot(x, 256, 270, 16); },
  banana: (x) => { x.beginPath(); x.moveTo(120, 90); x.quadraticCurveTo(110, 400, 420, 420); x.quadraticCurveTo(460, 400, 440, 370); x.quadraticCurveTo(230, 330, 175, 80); x.closePath(); fs(x, "#ffdc3d"); poly(x, [115, 100, 180, 85, 165, 35, 125, 42], "#7b4527"); line(x, [165, 160, 225, 290, 350, 360], 7); },
  fridge: (x) => { box(x, 120, 12, 272, 480, 30, "#dff0f5"); line(x, [120, 180, 392, 180]); line(x, [350, 70, 350, 140], 18); line(x, [350, 230, 350, 360], 18); box(x, 160, 230, 80, 80, 6, "#ffd23d"); box(x, 170, 60, 60, 70, 6, "#ff8fc7"); },
  broom: (x) => { line(x, [400, 30, 220, 330], 34); line(x, [400, 30, 220, 330], 16, "#c98743"); poly(x, [165, 300, 275, 366, 190, 490, 40, 400], "#ffd23d"); line(x, [130, 360, 90, 420], 8); line(x, [180, 390, 140, 450], 8); },
  box: (x, t) => { poly(x, [60, 190, 452, 190, 420, 480, 92, 480], "#c98743"); poly(x, [60, 190, 20, 110, 220, 130, 256, 190], "#e0a35c"); poly(x, [452, 190, 492, 110, 292, 130, 256, 190], "#e0a35c"); words(x, t, 256, 340, 290, 90); },
  door: (x) => door(x, false), dooropen: (x) => door(x, true),
  paper: (x, t) => { x.save(); x.translate(256, 256); x.rotate(-0.05); box(x, -170, -200, 340, 400, 12, "#fff"); words(x, t || "PLAN", 0, -110, 270, 92, "#f4402f"); for (const i of [0, 1, 2]) line(x, [-120, 0 + i * 60, 120 - i * 40, 0 + i * 60], 12, "#9aa4b5"); x.restore(); },
  chilli: (x) => chilli(x, "#e8352b"),
  liar: (x) => { chilli(x, "#e8352b"); for (const a of [235, 310]) ell(x, a, 215, 25, 30, "#fff"); dot(x, 243, 220, 11); dot(x, 318, 220, 11); line(x, [205, 175, 262, 195], 11); line(x, [340, 175, 288, 195], 11); x.beginPath(); x.moveTo(225, 290); x.quadraticCurveTo(285, 335, 330, 270); x.lineWidth = 13; x.stroke(); },
  key: (x) => { line(x, [200, 256, 460, 256], 60); line(x, [200, 256, 460, 256], 32, "#ffb52e"); line(x, [395, 256, 395, 340], 50); line(x, [395, 262, 395, 335], 24, "#ffb52e"); line(x, [450, 256, 450, 320], 50); line(x, [450, 262, 450, 315], 24, "#ffb52e"); ell(x, 140, 256, 105, 105, "#ffb52e"); ell(x, 140, 256, 46, 46, "#7b4527"); },
  lock: (x, t) => { x.lineWidth = 60; x.beginPath(); x.arc(256, 190, 105, Math.PI, 0); x.lineTo(361, 260); x.moveTo(151, 190); x.lineTo(151, 260); x.stroke(); x.lineWidth = 34; x.strokeStyle = "#c5d5e2"; x.stroke(); x.lineWidth = 13; x.strokeStyle = INK; box(x, 90, 240, 332, 240, 36, t || "#f4402f"); ell(x, 256, 335, 30, 30, INK); line(x, [256, 340, 256, 410], 26); },
  bird: (x) => bird(x),
  birdeat: (x) => { bird(x); x.save(); x.translate(390, 160); x.scale(0.26, 0.26); chilli(x, "#e8352b"); x.restore(); },
  seed: (x) => { ell(x, 256, 256, 90, 140, "#ffe9a8", 0.5); line(x, [230, 200, 280, 310], 9); },
  plant: (x) => { line(x, [256, 490, 256, 210], 30); line(x, [256, 490, 256, 210], 14, "#3fa65a"); for (const s of [-1, 1]) { ell(x, 256 + s * 95, 250, 85, 38, "#4fc06c", s * -0.4); ell(x, 256 + s * 80, 130, 75, 36, "#4fc06c", s * 0.5); } x.save(); x.translate(90, 250); x.scale(0.38, 0.38); chilli(x, "#e8352b"); x.restore(); x.save(); x.translate(270, 270); x.scale(0.38, 0.38); chilli(x, "#e8352b"); x.restore(); },
  milk: (x, t) => { poly(x, [130, 170, 190, 60, 322, 60, 382, 170], "#dff0f5"); box(x, 130, 165, 252, 320, 10, "#fff"); x.fillStyle = "#4aa3ee"; x.fillRect(137, 360, 238, 70); words(x, t || "MILK", 256, 280, 210, 92, "#2f7fd0"); },
  soda: (x) => { box(x, 150, 60, 212, 400, 40, "#f4402f"); box(x, 170, 30, 172, 50, 14, "#c5d5e2"); box(x, 170, 440, 172, 44, 14, "#c5d5e2"); words(x, "FIZZ", 256, 250, 180, 90, "#fff"); for (const [a, b] of [[90, 70], [60, 140], [420, 60], [450, 130]]) ell(x, a, b, 20, 20, "#dff0f5"); },
  fire: (x) => { x.beginPath(); x.moveTo(256, 20); x.bezierCurveTo(300, 140, 440, 220, 410, 370); x.bezierCurveTo(390, 470, 310, 495, 256, 495); x.bezierCurveTo(190, 495, 100, 460, 100, 350); x.bezierCurveTo(100, 270, 160, 240, 170, 160); x.bezierCurveTo(220, 190, 250, 120, 256, 20); fs(x, "#ff7a1f"); x.beginPath(); x.moveTo(262, 240); x.bezierCurveTo(300, 320, 340, 350, 325, 410); x.bezierCurveTo(310, 470, 200, 480, 185, 410); x.bezierCurveTo(175, 350, 240, 330, 262, 240); fs(x, "#ffd23d"); },
  drop: (x) => { x.beginPath(); x.moveTo(256, 40); x.bezierCurveTo(300, 170, 410, 250, 400, 350); x.arc(256, 345, 145, 0.05, Math.PI - 0.05); x.bezierCurveTo(105, 250, 212, 170, 256, 40); fs(x, "#4aa3ee"); },
  snail: (x) => { x.beginPath(); x.moveTo(40, 420); x.lineTo(430, 420); x.quadraticCurveTo(480, 300, 440, 250); x.quadraticCurveTo(390, 250, 380, 340); x.lineTo(100, 350); x.closePath(); fs(x, "#ffcf9a"); line(x, [420, 255, 400, 170]); line(x, [450, 255, 470, 170]); dot(x, 400, 165, 20); dot(x, 470, 165, 20); ell(x, 230, 270, 140, 130, "#b07bd8"); x.beginPath(); x.arc(230, 275, 70, 0, 5); x.stroke(); },
  face: (x) => { ell(x, 256, 270, 150, 180, "#fbeadf"); box(x, 110, 70, 292, 110, 50, "#7b4527"); line(x, [170, 225, 225, 225], 14); line(x, [287, 225, 342, 225], 14); dot(x, 200, 258, 14); dot(x, 312, 258, 14); line(x, [256, 270, 240, 320, 265, 322], 9); x.beginPath(); x.moveTo(170, 355); x.quadraticCurveTo(210, 325, 256, 345); x.quadraticCurveTo(302, 325, 342, 355); x.quadraticCurveTo(300, 375, 256, 360); x.quadraticCurveTo(212, 375, 170, 355); fs(x, "#7b4527"); line(x, [215, 400, 297, 400], 11); },
  star: (x) => { const p: number[] = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 100 : 225, a = -Math.PI / 2 + (i * Math.PI) / 5; p.push(256 + r * Math.cos(a), 270 + r * Math.sin(a)); } poly(x, p, "#ffd23d"); },
  phone: (x, t) => { box(x, 130, 20, 252, 470, 44, "#2b2430"); box(x, 152, 65, 208, 370, 12, "#dff3ff"); words(x, t || "?", 256, 240, 190, 80, "#2f7fd0"); },
};
