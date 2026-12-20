// props and painted sets for ep-headrush: keys start with "headrush_"
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const star = (x: X, a: number, b: number, r: number, c: string) => { const p: number[] = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.45 : r, t = -Math.PI / 2 + (i * Math.PI) / 5; p.push(a + q * Math.cos(t), b + q * Math.sin(t)); } poly(x, p, c); };
const body = (x: X) => { x.beginPath(); x.arc(256, 80, 55, 0, 7); x.moveTo(190, 150); x.lineTo(322, 150); x.lineTo(360, 300); x.lineTo(320, 300); x.lineTo(305, 495); x.lineTo(265, 495); x.lineTo(256, 330); x.lineTo(247, 495); x.lineTo(207, 495); x.lineTo(192, 300); x.lineTo(152, 300); x.closePath(); };
export const P: Record<string, (x: X, t: string) => void> = {
  // living room: sofa wall, framed picture, tv on a stand, lamp, plant, rug edge
  headrush_living: (x) => {
    rect(x, 6, 6, 500, 500, "#f6c48a"); for (let i = 0; i < 10; i++) line(x, [30 + i * 50, 6, 30 + i * 50, 380], 4, "#eab577"); rect(x, 6, 380, 500, 126, "#b0703f");
    box(x, 60, 70, 150, 110, 8, "#7b4527"); rect(x, 75, 85, 120, 80, "#9fd8ff"); poly(x, [75, 165, 120, 110, 160, 165], "#5fb85a"); ell(x, 170, 105, 14, 14, "#ffd23d");
    box(x, 290, 150, 180, 120, 10, "#3a3540"); rect(x, 305, 165, 150, 90, "#4a6fd0"); rect(x, 330, 270, 100, 110, "#8a5a32"); line(x, [345, 290, 415, 290], 6); line(x, [345, 330, 415, 330], 6);
    line(x, [250, 380, 250, 120], 8); poly(x, [215, 120, 285, 120, 270, 70, 230, 70], "#ffd23d");
    box(x, 30, 300, 60, 80, 10, "#e86a40"); for (const [a, r] of [[45, -0.5], [60, 0], [75, 0.5]]) ell(x, a, 270, 18, 40, "#4fa85a", r);
  },
  // inside the body: pink tunnel wall with red blood cells floating
  headrush_inside: (x) => {
    rect(x, 6, 6, 500, 500, "#c8445a"); for (let i = 0; i < 6; i++) ell(x, 256, 256, 250 - i * 38, 250 - i * 38, i % 2 ? "#d8566a" : "#b83a50");
    for (const [a, b] of [[90, 100], [400, 90], [120, 400], [380, 420], [256, 60], [60, 260], [450, 260]]) { ell(x, a, b, 30, 22, "#f4402f"); ell(x, a, b, 12, 8, "#c42a20"); }
  },
  // front hallway: front door with peephole, coat hooks, shoe rack, doormat
  headrush_hall: (x) => {
    rect(x, 6, 6, 500, 500, "#a8d8b0"); rect(x, 6, 400, 500, 106, "#8a5a32");
    box(x, 170, 80, 170, 320, 8, "#c0522a"); ell(x, 310, 250, 12, 12, "#ffd23d"); ell(x, 255, 140, 14, 14, "#9fd8ff"); box(x, 200, 200, 110, 70, 6, "#d8673a"); box(x, 200, 300, 110, 70, 6, "#d8673a");
    rect(x, 30, 120, 110, 12, "#7b4527"); for (const a of [50, 90, 125]) line(x, [a, 132, a, 150], 6); poly(x, [40, 150, 70, 150, 80, 250, 30, 250], "#4a6fd0");
    rect(x, 370, 340, 110, 60, "#7b4527"); for (const a of [385, 430]) ell(x, a + 15, 330, 20, 12, a > 400 ? "#e8352b" : "#ffd23d");
    rect(x, 180, 410, 150, 30, "#e8c860");
  },
  // a ring of cartoon stars that spins around a dizzy head
  headrush_stars: (x) => { for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; star(x, 256 + Math.cos(a) * 180, 256 + Math.sin(a) * 90, 52, ["#ffd23d", "#ffffff", "#ff8fc7"][i % 3]); } },
  headrush_halo: (x) => { x.save(); x.beginPath(); x.ellipse(256, 300, 200, 70, 0, 0, 7); x.lineWidth = 70; x.strokeStyle = INK; x.stroke(); x.lineWidth = 44; x.strokeStyle = "#ffe066"; x.stroke(); x.restore(); for (const s of [-1, 1]) poly(x, [256 + s * 60, 220, 256 + s * 230, 100, 256 + s * 200, 200], "#ffffff"); },
  // body outline with the blood (red) spread out, pooled in the legs, or back up top
  headrush_body: (x, t) => {
    body(x); x.fillStyle = "#fff3dc"; x.fill(); x.save(); body(x); x.clip();
    if (t === "down") { rect(x, 0, 330, 512, 200, "#e8352b"); for (const [a, b] of [[230, 220], [280, 260]]) dot(x, a, b, 10, "#f4a0a0"); }
    else if (t === "up") { rect(x, 0, 0, 512, 512, "#e8352b"); }
    else for (let i = 0; i < 40; i++) dot(x, 160 + (i * 73) % 200, 40 + (i * 131) % 460, 16, "#e8352b");
    x.restore(); body(x); x.stroke();
  },
  // a neck with two sensor dots lighting up
  headrush_neck: (x, t) => { ell(x, 256, 120, 120, 110, "#fbeadf"); box(x, 196, 200, 120, 200, 30, "#fbeadf"); poly(x, [80, 512, 120, 400, 392, 400, 432, 512], "#4a6fd0"); line(x, [230, 210, 230, 400], 18, "#e8352b"); line(x, [282, 210, 282, 400], 18, "#e8352b"); for (const a of [230, 282]) { ell(x, a, 300, 26, 26, t === "on" ? "#ffd23d" : "#c8ccd6"); if (t === "on") for (const r of [0, 1, 2, 3]) line(x, [a + (a > 256 ? 40 : -40), 300 + (r - 1.5) * 30, a + (a > 256 ? 90 : -90), 300 + (r - 1.5) * 60], 10, "#ffd23d"); } },
  // old tv: picture or static
  headrush_tv: (x, t) => { box(x, 40, 100, 432, 320, 30, "#8a5a32"); box(x, 70, 130, 300, 260, 20, t === "off" ? "#3a3540" : "#9fd8ff"); if (t === "off") for (let i = 0; i < 90; i++) dot(x, 80 + (i * 97) % 280, 140 + (i * 53) % 240, 8, i % 2 ? "#ffffff" : "#8a8a9a"); else { ell(x, 220, 260, 60, 60, "#ffd23d"); poly(x, [70, 390, 170, 280, 260, 390], "#5fb85a"); } for (const b of [180, 260]) ell(x, 420, b, 24, 24, "#ffd23d"); line(x, [200, 100, 140, 20], 10); line(x, [300, 100, 360, 20], 10); },
  headrush_pizza: (x) => { box(x, 30, 330, 452, 90, 12, "#d8a060"); poly(x, [70, 330, 256, 40, 442, 330], "#f2b040"); poly(x, [100, 310, 256, 70, 412, 310], "#ffd23d"); for (const [a, b] of [[256, 160], [200, 250], [310, 250], [256, 280]]) ell(x, a, b, 26, 26, "#e8352b"); words(x, "PIZZA", 256, 375, 300, 60, "#ffffff"); },
};
