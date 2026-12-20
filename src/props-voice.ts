// props and painted sets for ep-voice: keys start with "voice_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const wave = (x: X, y: number, amp: number, n: number, w: number, c: string) => { x.save(); x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= 120; i++) { const u = 40 + i * 3.6; x.lineTo(u, y + Math.sin((i / 120) * n * Math.PI * 2) * amp); } x.lineWidth = w + 22; x.strokeStyle = INK; x.stroke(); x.lineWidth = w; x.strokeStyle = c; x.stroke(); x.restore(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // living room at a party: TV, window, lamp, balloons, streamers
  voice_party: (x) => {
    rect(x, 6, 6, 500, 500, "#c98ad8"); for (let i = 0; i < 10; i++) line(x, [30 + i * 52, 6, 30 + i * 52, 506], 4, "#b97ac8"); rect(x, 6, 400, 500, 106, "#8a5a32");
    box(x, 150, 150, 220, 140, 10, INK); rect(x, 162, 162, 196, 116, "#4a6fd0"); ell(x, 260, 220, 30, 30, "#ffd23d"); rect(x, 200, 300, 120, 100, "#7b4527");
    box(x, 30, 90, 100, 150, 8, "#fff3dc"); rect(x, 42, 102, 76, 126, "#1c2050"); dot(x, 70, 130, 4, "#fff6c9"); dot(x, 100, 180, 4, "#fff6c9");
    line(x, [440, 400, 440, 200], 8); poly(x, [405, 200, 475, 200, 460, 150, 420, 150], "#ffd23d");
    for (const [a, b, c] of [[400, 70, "#e8352b"], [450, 100, "#3fb56b"], [360, 110, "#ffd23d"]] as [number, number, string][]) { line(x, [a, b + 40, a + 5, b + 110], 3); ell(x, a, b, 26, 32, c); }
    x.save(); x.lineWidth = 4; x.beginPath(); x.moveTo(10, 30); x.quadraticCurveTo(256, 80, 502, 30); x.strokeStyle = INK; x.stroke(); x.restore(); for (let i = 0; i < 9; i++) poly(x, [20 + i * 56, 34 + Math.sin((i / 8) * Math.PI) * 22, 50 + i * 56, 36 + Math.sin((i / 8) * Math.PI) * 22, 35 + i * 56, 70 + Math.sin((i / 8) * Math.PI) * 22], ["#ffd23d", "#ff8fc7", "#7cc9f7"][i % 3]);
  },
  // podcast studio: foam panels, ON AIR light, shelf, poster
  voice_studio: (x) => {
    rect(x, 6, 6, 500, 500, "#3a3550"); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const a = 40 + c * 70, b = 140 + r * 60; box(x, a, b, 62, 52, 6, (r + c) % 2 ? "#5a4f7a" : "#4a4268"); line(x, [a + 10, b + 26, a + 52, b + 26], 3, "#3a3550"); }
    box(x, 150, 40, 210, 70, 14, "#e8352b"); words(x, "ON AIR", 255, 75, 180, 44, "#fff3dc");
    rect(x, 340, 200, 140, 12, "#8a5a32"); for (let i = 0; i < 5; i++) ell(x, 360 + i * 26, 185, 10, 14, ["#ffd23d", "#7cc9f7", "#ff8fc7"][i % 3]);
    box(x, 350, 250, 120, 150, 6, "#ffd23d"); ell(x, 410, 310, 30, 30, INK); ell(x, 410, 310, 12, 12, "#ffd23d"); rect(x, 6, 420, 500, 86, "#2a2540");
  },
  // an ear with a sound path
  voice_ear: (x) => { x.beginPath(); x.moveTo(300, 60); x.bezierCurveTo(460, 60, 470, 300, 360, 340); x.bezierCurveTo(320, 360, 340, 460, 260, 460); x.bezierCurveTo(200, 460, 190, 400, 210, 380); x.bezierCurveTo(140, 300, 150, 60, 300, 60); fs(x, "#fbd3bd"); x.beginPath(); x.moveTo(300, 120); x.bezierCurveTo(400, 120, 400, 260, 330, 280); x.lineWidth = 12; x.stroke(); ell(x, 290, 250, 30, 40, "#c97a6a"); },
  // skull buzzing from the inside
  voice_skull: (x) => { ell(x, 256, 220, 170, 160, "#fff3dc"); box(x, 170, 330, 172, 110, 30, "#fff3dc"); ell(x, 195, 230, 42, 48, INK); ell(x, 317, 230, 42, 48, INK); poly(x, [256, 280, 236, 320, 276, 320], INK); for (let i = 0; i < 4; i++) line(x, [200 + i * 37, 400, 200 + i * 37, 440], 8); for (const s of [-1, 1]) for (const k of [0, 1]) { x.save(); x.lineWidth = 12; x.strokeStyle = "#ffd23d"; x.beginPath(); x.arc(256, 230, 200 + k * 40, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); x.stroke(); x.restore(); } },
  // sound wave: deep = big slow blue, high = tight thin yellow
  voice_wave: (x, t) => { if (t === "high") wave(x, 256, 40, 9, 14, "#ffd23d"); else wave(x, 256, 140, 2, 34, "#4a6fd0"); },
};
