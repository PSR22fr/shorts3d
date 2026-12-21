// props and painted sets for ep-laugh: keys start with "laugh_"
import { ell, box, poly, line, dot, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
export const P: Record<string, (x: X, t: string) => void> = {
  // living room: couch, lamp, window, picture frames
  laugh_room: (x) => {
    rect(x, 6, 6, 500, 500, "#ffd8a6"); x.fillStyle = "#ffcc8f"; for (let i = 0; i < 10; i++) x.fillRect(6 + i * 50, 6, 18, 500);
    box(x, 40, 60, 150, 130, 8, "#fff3dc"); rect(x, 55, 75, 120, 100, "#9fd8ff"); line(x, [115, 75, 115, 175], 6);
    box(x, 250, 70, 80, 60, 4, "#ff8fc7"); box(x, 350, 60, 110, 80, 4, "#7cc9f7"); ell(x, 405, 100, 20, 20, "#ffd23d");
    box(x, 60, 280, 390, 130, 30, "#e8352b"); box(x, 80, 250, 350, 70, 24, "#f4402f"); box(x, 450, 200, 14, 210, 4, "#4a4f66"); poly(x, [420, 200, 494, 200, 470, 150, 444, 150], "#ffd23d");
  },
  // TV studio stage: curtains, spotlights, an APPLAUSE sign
  laugh_studio: (x) => {
    rect(x, 6, 6, 500, 500, "#2f1a3a"); for (const s of [0, 1]) { rect(x, s ? 396 : 6, 6, 110, 500, "#b8202b"); for (let i = 0; i < 4; i++) line(x, [(s ? 410 : 20) + i * 26, 6, (s ? 410 : 20) + i * 26, 506], 3, "#8a1520"); }
    box(x, 140, 40, 232, 70, 12, "#e8352b"); x.save(); x.font = "900 38px Inter"; x.fillStyle = "#fff3dc"; x.textAlign = "center"; x.fillText("APPLAUSE", 256, 88); x.restore();
    poly(x, [180, 130, 140, 506, 260, 506], "rgba(255,240,180,0.25)"); poly(x, [330, 130, 260, 506, 380, 506], "rgba(255,240,180,0.25)"); rect(x, 6, 420, 500, 86, "#c98a4a");
  },
  // a TV playing a laugh track
  laugh_tv: (x) => { box(x, 60, 110, 392, 280, 20, "#4a4f66"); rect(x, 85, 135, 342, 230, "#9fd8ff"); x.save(); x.font = "900 64px Inter"; x.fillStyle = INK; x.textAlign = "center"; x.fillText("HA HA", 256, 270); x.restore(); line(x, [200, 110, 150, 40], 6); line(x, [312, 110, 362, 40], 6); box(x, 200, 390, 112, 30, 6, "#4a4f66"); },
  // a sound wave of a laugh
  laugh_wave: (x) => { x.save(); x.lineCap = "round"; for (let i = 0; i < 14; i++) { const h = 40 + Math.abs(Math.sin(i * 1.3)) * 150; line(x, [60 + i * 28, 256 - h, 60 + i * 28, 256 + h], 14, ["#ffd23d", "#ff8fc7", "#7cc9f7"][i % 3]); } x.restore(); },
  // a little grey rat, laughing
  laugh_rat: (x) => { ell(x, 260, 320, 150, 100, "#b8b8c4"); ell(x, 130, 250, 80, 70, "#b8b8c4"); ell(x, 120, 170, 34, 34, "#ff8fc7"); ell(x, 190, 180, 30, 30, "#ff8fc7"); dot(x, 110, 240, 10); ell(x, 60, 270, 14, 12, "#ff6f7f"); line(x, [400, 340, 480, 300, 490, 220], 10, "#ff8fc7"); line(x, [80, 290, 130, 300], 6); },
  // a baby rattle
  laugh_rattle: (x) => { ell(x, 256, 180, 120, 120, "#7cc9f7"); for (let i = 0; i < 5; i++) dot(x, 200 + i * 28, 180, 12); box(x, 236, 290, 40, 180, 16, "#ffd23d"); },
};
