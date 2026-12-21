// props and painted sets for ep-foodcoma: keys start with "foodcoma_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // school canteen: tiled wall, food posters, a big clock
  foodcoma_canteen: (x) => {
    rect(x, 6, 6, 500, 500, "#d8f0e0"); for (let i = 0; i < 11; i++) line(x, [6, 30 + i * 44, 506, 30 + i * 44], 2, "#b6d8c2"); for (let i = 0; i < 11; i++) line(x, [6 + i * 50, 6, 6 + i * 50, 506], 2, "#b6d8c2");
    ell(x, 256, 110, 70, 70, "#fff3dc"); line(x, [256, 110, 256, 65], 8); line(x, [256, 110, 290, 120], 8);
    box(x, 40, 60, 130, 170, 8, "#ffd23d"); ell(x, 105, 150, 45, 45, "#e8352b"); box(x, 342, 60, 130, 170, 8, "#ff8fc7"); poly(x, [407, 90, 370, 200, 444, 200], "#e8a856");
    rect(x, 6, 300, 500, 110, "#b8c4d0"); rect(x, 6, 290, 500, 20, "#e6ecf2"); for (let i = 0; i < 5; i++) ell(x, 60 + i * 100, 282, 34, 14, ["#e8a856", "#3fb56b", "#ff8fc7"][i % 3]);
  },
  // inside the body: warm orange belly wall with a busy gut loop
  foodcoma_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd2a6"); x.save(); x.lineCap = "round"; x.beginPath(); x.moveTo(30, 120); x.bezierCurveTo(480, 60, 480, 220, 60, 250); x.bezierCurveTo(-60, 300, 470, 330, 450, 430); x.lineWidth = 80; x.strokeStyle = INK; x.stroke(); x.lineWidth = 58; x.strokeStyle = "#ff8fa0"; x.stroke(); x.restore();
    for (const [a, b] of [[420, 60], [90, 470], [470, 280]]) ell(x, a, b, 22, 16, "#f4a05a");
  },
  // a mountain of pasta on a plate
  foodcoma_plate: (x) => { ell(x, 256, 400, 230, 70, "#fff"); poly(x, [70, 390, 256, 70, 442, 390], "#ffd86b"); for (let i = 0; i < 9; i++) line(x, [110 + i * 35, 380, 190 + i * 15, 200 + (i % 3) * 40, 256, 100], 6, "#e8b840"); for (const [a, b] of [[200, 260], [300, 300], [256, 180]]) ell(x, a, b, 26, 24, "#c0392b"); },
  // a switch from GO to CHILL; t "chill" flips it
  foodcoma_switch: (x, t) => { box(x, 120, 40, 272, 432, 30, "#fff3dc"); x.save(); x.font = "900 54px Inter"; x.textAlign = "center"; x.fillStyle = "#e8352b"; x.fillText("GO", 256, 110); x.fillStyle = "#3f8fd0"; x.fillText("CHILL", 256, 445); x.restore(); box(x, 216, 140, 80, 250, 30, "#4a4f66"); const y = t === "chill" ? 300 : 150; box(x, 196, y, 120, 80, 20, t === "chill" ? "#7cc9f7" : "#ff7a6b"); },
  // sleepiness meter over the day, with the afternoon dip
  foodcoma_dip: (x) => { box(x, 30, 60, 452, 380, 20, "#fff3dc"); line(x, [60, 160, 170, 140, 260, 300, 340, 180, 450, 150], 14, "#4a6fd0"); ell(x, 260, 300, 26, 26, "#e8352b"); x.save(); x.font = "800 34px Inter"; x.textAlign = "center"; x.fillStyle = INK; x.fillText("2 PM", 260, 400); x.restore(); },
};
