// Props drawn by team agent F. Keys end in "f7". 512 x 512 box, ink outline set by the caller.
import { ell, box, poly, line, dot, words, fs, INK, X } from "./draw";
import { face5 } from "./art5";
const TAU = Math.PI * 2, SKIN = "#fbd3b4", PINK = "#ffa8bf", ROSE = "#c8506f";
const curve = (x: X, p: number[], c: string) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) x.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); x.closePath(); fs(x, c); };
const rect = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.beginPath(); x.rect(a, b, w, h); fs(x, c); };
const flatr = (x: X, a: number, b: number, w: number, h: number, c: string) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
const arc = (x: X, a: number, b: number, r: number, s: number, e: number, w: number, c = INK) => { x.save(); x.lineWidth = w; x.strokeStyle = c; x.beginPath(); x.arc(a, b, r, s, e); x.stroke(); x.restore(); };
const tube = (x: X, p: number[], w: number, c: string) => { line(x, p, w + 22); line(x, p, w, c); };
const at = (x: X, a: number, b: number, k: number, fn: () => void, r = 0) => { x.save(); x.translate(a, b); x.rotate(r); x.scale(k, k); x.lineWidth = 13 / k; fn(); x.restore(); };
const inside = (x: X, path: () => void, fn: () => void) => { x.save(); x.beginPath(); path(); x.clip(); fn(); x.restore(); x.beginPath(); path(); x.stroke(); };
/** the brain character (about 330 wide at k = 1), face mood as in face5 */
const brainy = (x: X, a: number, b: number, k: number, m: string, c = PINK) => at(x, a, b, k, () => {
  const L = [[-95, 15, 62], [-68, -58, 62], [10, -88, 68], [82, -50, 62], [104, 28, 56], [55, 66, 56], [-45, 68, 58], [0, 0, 100]];
  x.beginPath(); for (const [p, q, r] of L) { x.moveTo(p + r, q); x.arc(p, q, r, 0, 7); } x.lineWidth = 26 / k; x.stroke(); x.fillStyle = c; x.fill("nonzero");
  x.lineWidth = 11; x.strokeStyle = ROSE; for (const q of [[-130, -20, -90, -60, -90, 10, -60, -40], [-60, -100, -20, -60, -10, -130, 20, -80], [50, -130, 40, -70, 100, -90, 90, -50], [110, -30, 90, 10, 150, 20, 130, 50], [-120, 60, -80, 40, -80, 100, -50, 90]]) { x.beginPath(); x.moveTo(q[0], q[1]); x.bezierCurveTo(q[2], q[3], q[4], q[5], q[6], q[7]); x.stroke(); }
  x.strokeStyle = INK; face5(x, 0, 12, 1.35, m);
});
const limb = (x: X, p: number[]) => { tube(x, p, 16, PINK); ell(x, p[p.length - 2], p[p.length - 1], 20, 20, PINK); };
const legs = (x: X, a: number, b: number, h = 60) => { for (const s of [-1, 1]) { line(x, [a + s * 45, b, a + s * 45, b + h, a + s * 75, b + h], 15); } };
/** a smug orange cat head, about 300 wide at k = 1 */
const kitty = (x: X, a: number, b: number, k: number, m = "smug") => at(x, a, b, k, () => {
  poly(x, [-125, -60, -115, -165, -35, -105], "#f0963c"); poly(x, [125, -60, 115, -165, 35, -105], "#f0963c"); ell(x, 0, 0, 145, 122, "#f0963c");
  for (const s of [-30, 0, 30]) line(x, [s, -112, s * 0.8, -76], 12, "#b85f1c");
  if (m === "sleep") for (const s of [-1, 1]) arc(x, s * 58, -14, 24, 0.2, 2.94, 11);
  else for (const s of [-1, 1]) { ell(x, s * 58, -10, 34, m === "shock" ? 38 : 30, "#d9f27a"); ell(x, s * 58 + (m === "smug" ? 8 : 0), -8, 8, m === "shock" ? 12 : 22, INK); if (m === "smug") { x.fillStyle = "#f0963c"; x.fillRect(s * 58 - 38, -48, 76, 24); line(x, [s * 58 - 38, -24, s * 58 + 38, -24], 11); } }
  poly(x, [-15, 30, 15, 30, 0, 46], "#e8607a"); arc(x, -20, 48, 20, 0.1, 2.6, 9); arc(x, 20, 48, 20, 0.5, 3.04, 9);
  for (const s of [-1, 1]) for (const q of [20, 45]) line(x, [s * 85, q + 5, s * 165, q - 6 + (q - 20)], 7);
});
const park = (x: X, a: number, b: number, w: number, h: number) => { const u = w / 480; flatr(x, a, b, w, h, "#9adcf8"); ell(x, a + 90 * u, b + 80 * u, 42 * u, 42 * u, "#ffd23d"); ell(x, a + 120 * u, b + h, 260 * u, 130 * u, "#6abf5a"); ell(x, a + 400 * u, b + h + 10, 240 * u, 150 * u, "#8ad06a"); box(x, a + 210 * u, b + h * 0.45, 34 * u, h * 0.3, 6, "#8a5a32"); ell(x, a + 227 * u, b + h * 0.36, 78 * u, 70 * u, "#3fa65a"); };
type P = (x: X, t: string) => void;
/** blind spot */
const BLIND: Record<string, P> = {
  catf7: (x, t) => { if (t === "gone") { x.save(); x.setLineDash([30, 26]); x.lineWidth = 16; x.beginPath(); x.ellipse(256, 280, 175, 150, 0, 0, TAU); x.stroke(); x.restore(); return; } kitty(x, 256, 300, 1.45, t || "smug"); },
  plusf7: (x) => { line(x, [256, 80, 256, 432], 110); line(x, [80, 256, 432, 256], 110); line(x, [256, 80, 256, 432], 80, "#e8352b"); line(x, [80, 256, 432, 256], 80, "#e8352b"); },
  brainf7: (x, t) => {
    if (t === "paint") { legs(x, 215, 390); limb(x, [320, 290, 380, 250, 400, 190]); line(x, [405, 200, 405, 110], 18); box(x, 330, 50, 150, 62, 20, "#4a9fe8"); limb(x, [100, 290, 50, 330, 60, 390]); brainy(x, 215, 270, 1.05, "smile"); poly(x, [110, 165, 215, 60, 320, 165], "#fff3dc"); return; }
    if (/^(snip|mine|camera|sign|hide|note|erase)$/.test(t)) {
      legs(x, 205, 390); limb(x, [100, 300, 45, 340, 50, 400]); const m = { snip: "evil", mine: "smile", camera: "smile", sign: "smile", hide: "shock", note: "smile", erase: "evil" }[t]; brainy(x, 200, 260, 1.0, m);
      if (t === "snip") { limb(x, [300, 300, 370, 300]); for (const [q, w] of [[-0.55, 0], [-0.15, 0]]) line(x, [385, 300, 385 + Math.cos(q - 0.9 + w) * 190, 300 + Math.sin(q - 0.9 + w) * 190], 34); for (const q of [-0.55, -0.15]) line(x, [385, 300, 385 + Math.cos(q - 0.9) * 185, 300 + Math.sin(q - 0.9) * 185], 14, "#d8e4f0"); for (const [a, b] of [[350, 370], [425, 365]]) { ell(x, a, b, 34, 34, "#e8352b"); ell(x, a, b, 14, 14, "#fff"); } }
      if (t === "mine") { line(x, [410, 180, 410, 420], 18); limb(x, [300, 310, 400, 330]); box(x, 300, 60, 204, 130, 18, "#ffd23d"); words(x, "MINE!", 402, 125, 180, 70, "#e8352b"); }
      if (t === "camera") { box(x, 270, 180, 200, 140, 24, "#4a5a78"); box(x, 320, 150, 70, 40, 10, "#4a5a78"); ell(x, 370, 250, 52, 52, "#c5d5e2"); ell(x, 370, 250, 28, 28, "#1a2a44"); dot(x, 445, 205, 10, "#ffd23d"); limb(x, [290, 350, 340, 335]); }
      if (t === "sign") { box(x, 310, 190, 170, 220, 14, "#c98a4a"); box(x, 326, 215, 138, 180, 6, "#fff"); box(x, 365, 175, 60, 34, 8, "#8f9eae"); line(x, [345, 260, 445, 260], 9, "#8f9eae"); line(x, [345, 295, 445, 295], 9, "#8f9eae"); line(x, [345, 355, 365, 335, 380, 365, 400, 335, 415, 362, 445, 345], 10, "#2f7fd0"); limb(x, [290, 330, 360, 400]); }
      if (t === "hide") { limb(x, [300, 300, 390, 290]); curve(x, [300, 230, 340, 190, 440, 190, 490, 230, 500, 320, 490, 420, 500, 480, 440, 460, 350, 500, 300, 470, 310, 400, 290, 320, 300, 230], "#8a5ae8"); for (const a of [350, 400, 450]) line(x, [a, 250, a - 6, 440], 8, "#5a3ab0"); }
      if (t === "note") { limb(x, [300, 300, 370, 260]); box(x, 300, 90, 200, 170, 10, "#fff"); words(x, "SAW IT|ALL", 400, 172, 170, 56, INK); }
      if (t === "erase") { limb(x, [300, 300, 380, 250]); x.save(); x.translate(400, 210); x.rotate(-0.5); box(x, -90, -45, 180, 90, 14, "#ff8fa8"); box(x, 10, -45, 80, 90, 14, "#4a9fe8"); x.restore(); }
      return;
    }
    if (t === "whistle") { legs(x, 256, 400); limb(x, [120, 300, 60, 360, 110, 410]); limb(x, [392, 300, 452, 360, 402, 410]); brainy(x, 256, 270, 1.2, "none"); return; }
    if (t === "shrug") { legs(x, 256, 400); limb(x, [120, 290, 50, 290, 40, 220]); limb(x, [392, 290, 462, 290, 472, 220]); brainy(x, 256, 270, 1.15, "meh"); return; }
    legs(x, 256, 400); limb(x, [120, 300, 60, 350, 40, 300]); limb(x, [392, 300, 450, 240, 470, 170]); brainy(x, 256, 270, 1.15, t || "smile");
  },
  /** cutaway eye: "" sensors only | cable = nerve leaves through a gap | octo = nerve behind */
  eyecutf7: (x, t) => {
    if (t) { tube(x, [400, 300, 505, 320], 54, "#ffd23d"); for (const q of [-14, 0, 14]) line(x, [420, 303 + q, 505, 320 + q], 6, "#b8860b"); }
    ell(x, 240, 256, 215, 215, "#fff"); ell(x, 240, 256, 172, 172, "#ffe3dc");
    for (let i = -5; i <= 5; i++) { const a = i * 0.2, gone = t === "cable" && i >= 0 && i <= 2; if (!gone) { x.save(); x.translate(240 + Math.cos(a) * 178, 256 + Math.sin(a) * 178); x.rotate(a); box(x, -28, -17, 52, 34, 14, "#5cc46a"); x.restore(); } }
    if (t === "cable") { line(x, [395, 292, 505, 318], 72); line(x, [402, 294, 505, 318], 50, "#ffd23d"); for (const q of [-12, 0, 12]) line(x, [405, 294 + q, 505, 318 + q], 6, "#b8860b"); arc(x, 412, 294, 84, 0, TAU, 32); arc(x, 412, 294, 84, 0, TAU, 14, "#e8352b"); }
    ell(x, 50, 256, 42, 100, "#8ad0f8"); ell(x, 92, 256, 34, 76, "#d8f2ff");
    for (const s of [-1, 1]) line(x, [110, 256 + s * 45, 330, 256 - s * 60], 9, "#ffb52e");
    if (t !== "cable") face5(x, 235, 370, 0.9, t === "octo" ? "smile" : "smile"); else face5(x, 225, 380, 0.9, "shock");
  },
  /** wall of sensors: "" | hole | cat | paint */
  sensorsf7: (x, t) => {
    box(x, 14, 14, 484, 484, 26, "#ff9a9a");
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { if (t && Math.abs(i - 2) < 2 && Math.abs(j - 2) < 2) continue; const a = 72 + i * 92, b = 72 + j * 92; box(x, a - 37, b - 37, 74, 74, 24, "#7ad67a"); for (const s of [-1, 1]) dot(x, a + s * 14, b - 7, 7.5); arc(x, a, b + 6, 11, 0.2, 2.94, 6); }
    if (t === "hole" || t === "cat") { ell(x, 256, 256, 128, 128, "#241726"); if (t === "hole") { tube(x, [256, 256, 300, 330, 250, 400, 290, 512], 46, "#ffd23d"); ell(x, 256, 250, 40, 40, "#ffd23d"); } else kitty(x, 256, 275, 0.72); }
    if (t === "paint") { curve(x, [130, 150, 200, 110, 330, 120, 385, 150, 400, 240, 390, 330, 375, 380, 300, 400, 200, 396, 135, 375, 112, 300, 118, 210, 130, 150], "#7ad67a"); for (const [a, b] of [[190, 200], [310, 200], [190, 310], [310, 310]]) { dot(x, a - 12, b, 6, "#3f8a4a"); dot(x, a + 12, b, 6, "#3f8a4a"); arc(x, a, b + 10, 10, 0.2, 2.94, 5, "#3f8a4a"); } line(x, [200, 395, 200, 440], 18, "#7ad67a"); line(x, [300, 395, 300, 460], 18, "#7ad67a"); }
  },
  /** what one eye sees: "" | hole | paint | cat */
  viewf7: (x, t) => {
    inside(x, () => x.roundRect(14, 60, 484, 392, 70), () => park(x, 14, 60, 484, 392));
    if (t === "hole" || t === "cat") ell(x, 385, 210, 84, 90, "#241726");
    if (t === "cat") kitty(x, 385, 225, 0.5);
    if (t === "paint") { x.save(); x.setLineDash([16, 14]); x.lineWidth = 9; x.strokeStyle = "#fff"; x.beginPath(); x.ellipse(385, 210, 84, 90, 0, 0, TAU); x.stroke(); x.restore(); }
  },
  blankf7: (x) => { box(x, 10, 120, 492, 272, 20, "#fff3c8"); },
  moonsf7: (x) => { ell(x, 256, 256, 242, 242, "#241726"); const m = ["smile", "shock", "smile", "meh", "smile", "shock", "smile", "sleep", "smile"]; for (let i = 0; i < 9; i++) { const a = 256 + ((i % 3) - 1) * 132 * (Math.floor(i / 3) === 1 ? 1.12 : 0.98), b = 256 + (Math.floor(i / 3) - 1) * 132; ell(x, a, b, 62, 62, "#fff2c0"); face5(x, a, b, 0.62, m[i]); } },
  /** a head with one eye shut looking at a phone: "" far | near */
  testf7: (x, t) => {
    const n = t === "near"; curve(x, [30, 470, 10, 330, 20, 100, 130, 60, 220, 40, 262, 110, 258, 180, 262, 220, 300, 250, 292, 272, 280, 290, 262, 280, 262, 310, 262, 370, 230, 400, 190, 396, 180, 420, 190, 450, 195, 470], SKIN);
    curve(x, [22, 250, 10, 130, 50, 30, 150, 40, 230, 30, 270, 90, 255, 130, 200, 120, 150, 130, 120, 130, 110, 200, 90, 240, 22, 250], "#7a4a2a"); ell(x, 205, 190, 28, 26, "#fff"); dot(x, 218, 192, 12); arc(x, 222, 345, 26, 1.7, 3.6, 10);
    x.save(); x.translate(n ? 345 : 440, 210); x.rotate(0.08); box(x, -30, -110, 60, 220, 16, "#2b2430"); flatr(x, -24, -88, 12, 176, "#8ad0f8"); x.restore(); tube(x, [n ? 350 : 445, 290, n ? 400 : 470, 400, n ? 380 : 440, 500], 40, SKIN);
    if (!n) { line(x, [385, 60, 300, 60], 40); poly(x, [320, 10, 320, 110, 258, 60], "#e8352b"); line(x, [385, 60, 318, 60], 20, "#e8352b"); }
  },
  /** the two eyes cover for each other: "" both | one */
  twoviewsf7: (x, t) => {
    x.save(); x.globalAlpha = 0.95; ell(x, 180, 180, 165, 165, "#8ad0f8"); x.restore(); if (t !== "one") { x.save(); x.globalAlpha = 0.6; ell(x, 332, 180, 165, 165, "#ffd23d"); x.restore(); }
    if (t === "one") ell(x, 105, 180, 46, 50, "#241726"); else { for (const s of [-1, 1]) { x.save(); x.setLineDash([14, 12]); x.lineWidth = 9; x.beginPath(); x.ellipse(256 + s * 62, 180, 42, 46, 0, 0, TAU); x.stroke(); x.restore(); line(x, [256 + s * 62 - 18, 180, 256 + s * 62 - 4, 196, 256 + s * 62 + 22, 160], 14, "#2f9a55"); } }
    for (const s of [-1, 1]) { const shut = t === "one" && s > 0; if (shut) { ell(x, 256 + s * 90, 430, 70, 46, SKIN); arc(x, 256 + s * 90, 415, 44, 0.3, 2.84, 12); } else { ell(x, 256 + s * 90, 430, 76, 52, "#fff"); ell(x, 256 + s * 90, 420, 34, 36, "#7a4a2a"); dot(x, 256 + s * 90, 416, 16); } }
  },
  eyewallf7: (x) => { rect(x, 6, 6, 500, 500, "#ff9a8a"); for (const [a, b, r] of [[256, 256, 235], [256, 256, 175]]) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fillStyle = r > 200 ? "#ffb0a0" : "#ffc6b8"; x.fill(); } for (const p of [[0, 90, 90, 120, 150, 70, 210, 110], [130, 95, 150, 160, 120, 210], [512, 60, 430, 110, 360, 80, 310, 130], [400, 95, 380, 170, 420, 230], [0, 420, 80, 380, 150, 420, 210, 370], [512, 440, 430, 390, 370, 420, 300, 380], [100, 390, 90, 320]]) line(x, p, 14, "#e8553b"); },
};
/** stopped clock */
const dial = (x: X, a: number, b: number, k: number, m: string, c = "#4a9fe8", sec = -1.57) => at(x, a, b, k, () => { ell(x, 0, 0, 180, 180, c); ell(x, 0, 0, 148, 148, "#fff"); for (let i = 0; i < 12; i++) dot(x, Math.cos(i * 0.5236) * 124, Math.sin(i * 0.5236) * 124, i % 3 ? 7 : 11); if (m) face5(x, 0, 45, 1.35, m); line(x, [0, 0, 0, -78], 15); line(x, [0, 0, -58, -34], 15); line(x, [0, 0, Math.cos(sec) * 112, Math.sin(sec) * 112], 9, "#e8352b"); dot(x, 0, 0, 13, "#e8352b"); });
const STOP: Record<string, P> = {
  clockf7: (x, t) => {
    if (t === "ice") { box(x, 24, 24, 464, 464, 50, "#a8dcf8"); dial(x, 256, 262, 0.98, "shock"); for (const p of [[70, 60, 70, 170], [70, 60, 150, 60], [440, 330, 440, 440], [380, 440, 440, 440]]) line(x, p, 16, "#fff"); return; }
    for (const s of [-1, 1]) { line(x, [256 + s * 80, 390, 256 + s * 80, 480, 256 + s * 125, 480], 18); }
    if (t === "caught") { for (const s of [-1, 1]) { line(x, [256 + s * 180, 260, 256 + s * 225, 170, 256 + s * 215, 80], 18); ell(x, 256 + s * 215, 70, 24, 24, "#fff"); } dial(x, 256, 240, 1.02, "shock", "#4a9fe8", -1.05); ell(x, 420, 150, 14, 24, "#8ad0f8"); return; }
    for (const s of [-1, 1]) { line(x, [256 + s * 180, 260, 256 + s * 225, 330, 256 + s * 170, 390], 18); }
    dial(x, 256, 240, 1.02, t || "smile");
  },
  /** a pair of eyes: l | r | jump | shut */
  eyesf7: (x, t) => { for (const s of [-1, 1]) { const a = 256 + s * 122; if (t === "shut") { ell(x, a, 256, 112, 100, SKIN); arc(x, a, 235, 74, 0.35, 2.8, 16); continue; } ell(x, a, 256, 112, 128, "#fff"); if (t === "jump") { for (const q of [-40, 0, 40]) line(x, [a - 80, 256 + q, a + 70, 256 + q], 16, "#c8d8ea"); for (const [d, al] of [[-52, 0.3], [0, 0.55], [52, 1]] as const) { x.save(); x.globalAlpha = al; ell(x, a + d, 262, 46, 50, "#7a4a2a"); dot(x, a + d, 262, 22); x.restore(); } } else { const d = t === "l" ? -50 : t === "r" ? 50 : 0; ell(x, a + d, 262, 50, 54, "#7a4a2a"); dot(x, a + d, 262, 25); dot(x, a + d + 14, 244, 9, "#fff"); } } },
  /** the world as a photo: "" sharp | smear */
  smearf7: (x, t) => {
    box(x, 20, 40, 472, 432, 18, "#fff");
    inside(x, () => x.rect(48, 68, 416, 320), () => { if (t !== "smear") { park(x, 48, 68, 416, 320); return; } ["#9adcf8", "#c8ecfa", "#ffe9a0", "#9adcf8", "#7ac8a8", "#3fa65a", "#5a9a5a", "#8a6a42", "#6abf5a", "#a8dc8a", "#6abf5a"].forEach((c, i) => flatr(x, 48, 68 + i * 29.2, 416, 30, c)); for (let i = 0; i < 9; i++) line(x, [60 + (i * 83) % 200, 88 + i * 34, 210 + (i * 61) % 240, 88 + i * 34], 10, i % 2 ? "#ffffff" : "#d8f0c8"); });
    words(x, t === "smear" ? "OOPS" : "THE WORLD", 256, 428, 380, 56, INK);
  },
  /** the film in your head: smear | cut | fill */
  filmf7: (x, t) => {
    box(x, 4, 110, 504, 292, 12, "#2b2430"); for (let i = 0; i < 10; i++) for (const b of [124, 364]) box(x, 20 + i * 48, b, 26, 24, 5, "#fff3dc");
    const L = [14, 178, 342]; inside(x, () => x.rect(L[0], 160, 156, 192), () => { park(x, L[0], 160, 156, 192); });
    if (t === "fill") { inside(x, () => x.rect(L[1], 160, 320, 192), () => { flatr(x, L[1], 160, 320, 192, "#ffe9a0"); at(x, 420, 256, 0.48, () => dial(x, 0, 0, 1, "smile")); x.save(); x.globalAlpha = 0.55; at(x, 330, 256, 0.44, () => dial(x, 0, 0, 1, "")); at(x, 250, 256, 0.4, () => dial(x, 0, 0, 1, "")); x.restore(); }); line(x, [390, 60, 250, 60], 44); poly(x, [268, 8, 268, 112, 180, 60], "#e8352b"); line(x, [390, 60, 262, 60], 22, "#e8352b"); return; }
    inside(x, () => x.rect(L[2], 160, 156, 192), () => { flatr(x, L[2], 160, 156, 192, "#ffe9a0"); at(x, 420, 256, 0.42, () => dial(x, 0, 0, 1, "smile")); });
    if (t === "smear") inside(x, () => x.rect(L[1], 160, 156, 192), () => { ["#9adcf8", "#d8f2ff", "#ffe9a0", "#7ac8a8", "#8a6a42", "#6abf5a", "#ffe04a"].forEach((c, i) => flatr(x, L[1], 160 + i * 28, 156, 29, c)); });
    else { x.save(); x.setLineDash([18, 14]); x.lineWidth = 9; x.strokeStyle = "#fff"; x.strokeRect(L[1] + 8, 168, 140, 176); x.restore(); words(x, "?", L[1] + 78, 256, 120, 130, "#fff"); }
  },
  /** bathroom mirror with your face in it: l | r */
  mirrorf7: (x, t) => {
    box(x, 50, 10, 412, 492, 60, "#c98a4a"); box(x, 82, 42, 348, 428, 40, "#cfeefc"); line(x, [115, 150, 175, 80], 14, "#fff");
    inside(x, () => x.roundRect(82, 42, 348, 428, 40), () => { curve(x, [120, 480, 130, 400, 200, 390, 256, 390, 312, 390, 382, 400, 392, 480], "#ff9a3a"); box(x, 222, 340, 68, 80, 20, SKIN); ell(x, 256, 250, 122, 138, SKIN); curve(x, [128, 250, 110, 90, 200, 80, 256, 84, 320, 78, 402, 100, 384, 250, 360, 200, 350, 170, 300, 165, 250, 190, 180, 160, 150, 200, 140, 220, 128, 250], "#7a4a2a"); for (const s of [-1, 1]) { ell(x, 256 + s * 50, 250, 38, 42, "#fff"); const d = t === "l" ? -18 : t === "r" ? 18 : 0; dot(x, 256 + s * 50 + d, 252, 18); } arc(x, 256, 315, 26, 0.3, 2.84, 11); });
  },
  /** a day as a pie: "" whole | gone */
  dayf7: (x, t) => {
    ell(x, 246, 266, 212, 212, "#3a4a98"); x.beginPath(); x.moveTo(246, 266); x.arc(246, 266, 212, -2.6, 1.05); x.closePath(); fs(x, "#ffd23d");
    face5(x, 235, 320, 1.4, t === "gone" ? "shock" : "smile"); for (const [a, b] of [[90, 330], [140, 410], [70, 250]]) dot(x, a, b, 9, "#fff2c0");
    if (t === "gone") { x.save(); x.beginPath(); x.moveTo(246, 266); x.arc(246, 266, 224, -1.35, -0.75); x.closePath(); x.fillStyle = "#241726"; x.fill(); x.stroke(); x.restore(); x.beginPath(); x.moveTo(300, 190); x.arc(300, 190, 205, -1.35, -0.75); x.closePath(); fs(x, "#ff7a5a"); }
  },
};
/** your own nose */
const lump = (x: X, a: number, b: number, k: number, al = 1) => { x.save(); x.globalAlpha = al; at(x, a, b, k, () => { curve(x, [-150, 230, -150, 60, -70, -190, 0, -200, 70, -190, 150, 60, 150, 230], "#f2b490"); }); x.restore(); };
const NOSE: Record<string, P> = {
  /** first-person view. first part = scene (park cake movie sunset), second = nose side (l r ghost) */
  povf7: (x, t) => {
    const [sc, n] = t.split(","); inside(x, () => x.roundRect(10, 60, 492, 392, 80), () => {
      if (sc === "cake") { flatr(x, 10, 60, 492, 392, "#ffc0dc"); for (let i = 0; i < 6; i++) poly(x, [10 + i * 84, 60, 94 + i * 84, 60, 52 + i * 84, 120], ["#4a9fe8", "#ffd23d", "#5cc46a"][i % 3]); box(x, 120, 290, 272, 170, 20, "#fff3dc"); box(x, 120, 280, 272, 60, 24, "#ff7aa8"); for (const a of [180, 256, 332]) { line(x, [a, 280, a, 220], 24); line(x, [a, 280, a, 220], 10, "#8ad0f8"); ell(x, a, 196, 13, 22, "#ffb52e"); } }
      else if (sc === "movie") { flatr(x, 10, 60, 492, 392, "#3a2050"); box(x, 80, 95, 352, 210, 10, "#d8f2ff"); face5(x, 190, 200, 1.3, "smile"); face5(x, 330, 200, 1.3, "smile"); for (let i = 0; i < 5; i++) ell(x, 60 + i * 98, 400, 40, 46, "#1a1024"); }
      else if (sc === "sunset") { flatr(x, 10, 60, 492, 392, "#ff9a5a"); ell(x, 256, 300, 100, 100, "#ffd23d"); flatr(x, 10, 300, 492, 160, "#4a5a98"); line(x, [10, 300, 502, 300], 13); for (const [b, w] of [[340, 150], [375, 100]]) line(x, [256 - w / 2, b, 256 + w / 2, b], 14, "#ffd23d"); }
      else park(x, 10, 60, 492, 392);
      if (n === "l") lump(x, 40, 360, 1.05); if (n === "r") lump(x, 472, 360, 1.05); if (n === "ghost") lump(x, 256, 380, 0.95, 0.35); if (n === "mid") lump(x, 256, 400, 0.75);
    });
  },
  nosef7: (x, t) => {
    if (t === "ghost") { curve(x, [60, 480, 70, 330, 160, 40, 256, 34, 352, 40, 442, 330, 452, 480, 420, 440, 390, 440, 360, 480, 330, 440, 290, 440, 256, 480, 220, 440, 190, 440, 150, 480, 120, 440, 90, 440, 60, 480], "#f0f6ff"); face5(x, 256, 230, 1.7, "smile"); ell(x, 200, 370, 26, 16, "#c8d4e8"); ell(x, 312, 370, 26, 16, "#c8d4e8"); return; }
    for (const s of [-1, 1]) line(x, [256 + s * 60, 420, 256 + s * 60, 490, 256 + s * 100, 490], 18);
    if (t === "wave") { tube(x, [390, 330, 460, 270, 470, 170], 20, SKIN); ell(x, 470, 150, 26, 28, SKIN); }
    curve(x, [200, 30, 230, 14, 282, 14, 312, 30, 316, 170, 350, 250, 410, 320, 450, 390, 400, 450, 330, 420, 300, 445, 212, 445, 182, 420, 112, 450, 62, 390, 102, 320, 162, 250, 196, 170, 200, 30], SKIN); for (const s of [-1, 1]) ell(x, 256 + s * 82, 392, 36, 20, "#8a3a3a", s * 0.25);
    face5(x, 256, 245, 1.45, t === "wave" ? "smile" : t || "smile"); if (t === "sleep") words(x, "Zz", 420, 120, 130, 100, INK);
  },
  /** each eye's picture, and the mix: "" two pictures | mix */
  mixf7: (x, t) => {
    const pic = (a: number, b: number, w: number, h: number, n: string) => inside(x, () => x.roundRect(a, b, w, h, 34), () => { park(x, a, b, w, h); if (n === "r") lump(x, a + w - 10, b + h * 0.75, w / 520); if (n === "l") lump(x, a + 10, b + h * 0.75, w / 520); if (n === "g") lump(x, a + w / 2, b + h * 0.82, w / 520, 0.32); });
    if (t === "mix") { pic(16, 30, 480, 350, "g"); for (const s of [-1, 1]) { ell(x, 256 + s * 70, 440, 56, 42, "#fff"); dot(x, 256 + s * 70, 436, 20); } return; }
    pic(10, 90, 238, 210, "r"); pic(264, 90, 238, 210, "l"); for (const s of [-1, 1]) { line(x, [256 + s * 125, 380, 256 + s * 125, 320], 14); ell(x, 256 + s * 125, 415, 70, 52, "#fff"); dot(x, 256 + s * 125, 410, 24); }
  },
  /** a head wearing glasses, searching */
  glassesf7: (x, t) => {
    if (t === "only") { line(x, [90, 230, 30, 160], 24); line(x, [422, 230, 482, 160], 24); for (const s of [-1, 1]) { ell(x, 256 + s * 105, 280, 95, 90, "#2f7fd0"); ell(x, 256 + s * 105, 280, 68, 64, "#d8f2ff"); } line(x, [235, 265, 277, 265], 28); for (const s of [-1, 1]) { dot(x, 256 + s * 105 - 14, 285, 28); dot(x, 256 + s * 105 - 4, 274, 9, "#fff"); } arc(x, 256, 385, 60, 0.4, 2.74, 16); return; }
    curve(x, [60, 512, 80, 430, 180, 420, 256, 420, 332, 420, 432, 430, 452, 512], "#ff9a3a"); ell(x, 256, 250, 165, 190, SKIN); curve(x, [84, 250, 60, 40, 190, 20, 256, 24, 340, 16, 452, 50, 428, 250, 400, 170, 380, 130, 300, 120, 230, 150, 150, 110, 110, 170, 100, 200, 84, 250], "#7a4a2a");
    for (const s of [-1, 1]) { ell(x, 256 + s * 74, 250, 66, 62, "#2f7fd0"); ell(x, 256 + s * 74, 250, 46, 42, "#e8f8ff"); dot(x, 256 + s * 74 + 20, 234, 14); } line(x, [240, 245, 272, 245], 18); arc(x, 256, 390, 34, 3.6, 5.8, 13);
    words(x, "?", 440, 90, 120, 150, "#e8352b");
  },
  /** head in a VR headset: sick | fine */
  vrf7: (x, t) => {
    const sick = t !== "fine"; curve(x, [60, 512, 80, 430, 180, 420, 256, 420, 332, 420, 432, 430, 452, 512], "#5cc46a"); ell(x, 256, 260, 170, 195, sick ? "#b8dc8a" : SKIN); curve(x, [80, 230, 60, 30, 190, 10, 256, 14, 340, 6, 452, 40, 432, 230, 400, 150, 380, 120, 300, 110, 230, 130, 150, 100, 110, 150, 100, 200, 80, 230], "#ffd23d");
    box(x, 70, 175, 372, 140, 40, "#2b2430"); box(x, 105, 200, 302, 90, 28, "#4a5a78"); line(x, [130, 265, 190, 215], 14, "#8ad0f8");
    if (sick) { line(x, [200, 385, 225, 368, 250, 385, 275, 368, 312, 385], 13); for (const [a, b] of [[60, 90], [450, 100]]) { arc(x, a, b, 34, 0, 5, 12, "#2f8a3a"); arc(x, a, b, 14, 2, 7, 10, "#2f8a3a"); } } else { x.beginPath(); x.arc(256, 350, 52, 0.1, 3.04); x.closePath(); fs(x, "#7a1d2b"); }
  },
  /** the game inside: "" | nose */
  coasterf7: (x, t) => { inside(x, () => x.roundRect(10, 50, 492, 412, 60), () => { flatr(x, 10, 50, 492, 412, "#8ad0f8"); ell(x, 110, 130, 60, 26, "#fff"); ell(x, 400, 100, 60, 26, "#fff"); ell(x, 60, 470, 240, 120, "#6abf5a"); ell(x, 460, 480, 230, 130, "#8ad06a"); for (let i = 0; i < 7; i++) { const b = 215 + i * i * 7, w = 26 + i * 26; line(x, [256 - w - 12, b, 256 + w + 12, b], 12 + i * 2, "#8a5a32"); } line(x, [240, 200, 60, 470], 26); line(x, [272, 200, 452, 470], 26); line(x, [240, 200, 60, 470], 12, "#e8352b"); line(x, [272, 200, 452, 470], 12, "#e8352b"); if (t === "nose") lump(x, 256, 420, 0.62); }); box(x, 180, 20, 152, 50, 14, "#2b2430"); words(x, "VR", 256, 42, 120, 40, "#7dffb0"); },
};
/** rubber hand */
const palm = (x: X, a: number, b: number, k: number, c: string, m: string, r = 0) => at(x, a, b, k, () => { for (const [p, q, d, e] of [[-75, -30, -105, -165], [-25, -40, -35, -205], [28, -40, 38, -200], [75, -25, 108, -155]]) { line(x, [p, q, d, e], 74); line(x, [p, q, d, e], 50, c); } line(x, [85, 70, 175, -20], 74); line(x, [85, 70, 175, -20], 50, c); curve(x, [-115, -30, -50, -75, 50, -75, 112, -30, 130, 80, 110, 150, 70, 200, 20, 215, -30, 215, -80, 195, -115, 150, -130, 70, -115, -30], c); if (m) face5(x, 0, 60, 1.5, m); }, r);
const RUB = "#ffcf4a";
const HAND: Record<string, P> = {
  rubberf7: (x, t) => { palm(x, 256, 250, 1, RUB, t === "hurt" ? "sad" : t || "smile"); box(x, 150, 430, 212, 66, 16, "#e8352b"); words(x, "RUBBER", 256, 462, 190, 50, "#fff"); if (t === "hurt") { x.save(); x.translate(300, 130); x.rotate(0.1); box(x, -45, -24, 90, 48, 16, "#ffe0c0"); line(x, [-14, -8, 14, 8], 8); line(x, [14, -8, -14, 8], 8); x.restore(); } },
  realf7: (x, t) => { palm(x, 256, 250, 1, "#f2b48c", t || "smile"); box(x, 150, 430, 212, 66, 16, "#ff9a3a"); words(x, "REAL", 256, 462, 190, 50, "#fff"); },
  /** the trick from above: "" | brush | mine */
  setupf7: (x, t) => {
    box(x, 10, 40, 492, 300, 26, "#c98a4a"); line(x, [40, 90, 470, 100], 7, "#a86a32"); line(x, [40, 290, 470, 280], 7, "#a86a32");
    tube(x, [150, 470, 90, 400, 100, 280], 56, "#ff9a3a"); palm(x, 104, 200, 0.5, "#f2b48c", ""); palm(x, 370, 200, 0.62, RUB, t === "mine" ? "smile" : ""); box(x, 316, 312, 112, 40, 12, "#e8352b");
    box(x, 196, 14, 44, 336, 10, "#8ad0f8"); box(x, 206, 40, 24, 284, 6, "#5aa0d8");
    curve(x, [110, 512, 130, 440, 200, 420, 256, 420, 330, 420, 390, 440, 402, 512], "#ff9a3a"); ell(x, 256, 440, 74, 68, "#7a4a2a"); arc(x, 256, 440, 26, 0.5, 4.6, 9, "#4a2a14"); for (const q of [-1, 1]) ell(x, 256 + q * 80, 440, 14, 20, SKIN);
    if (t === "brush") for (const [a, b] of [[104, 100], [370, 80]]) { line(x, [a + 10, b, a + 70, b - 64], 34); line(x, [a + 10, b, a + 70, b - 64], 16, "#8a5a32"); ell(x, a + 4, b + 8, 26, 20, "#e8553b", -0.8); }
    if (t === "mine") { line(x, [285, 400, 330, 340], 34); line(x, [285, 400, 330, 340], 14, "#e8352b"); }
  },
  needlef7: (x) => { x.save(); x.translate(256, 256); x.rotate(0.65); poly(x, [-240, 0, -60, -26, -60, 26], "#d8e4f0"); box(x, -70, -46, 220, 92, 18, "#8ad0f8"); box(x, 150, -20, 60, 40, 6, "#8f9eae"); box(x, 205, -52, 28, 104, 10, "#8f9eae"); face5(x, 40, -2, 0.95, "evil"); x.restore(); },
  tablef7: (x, t) => { for (const a of [90, 422]) box(x, a - 24, 230, 48, 256, 10, "#8a5a32"); box(x, 10, 130, 492, 120, 24, "#c98a4a"); line(x, [40, 165, 200, 160], 7, "#a86a32"); line(x, [300, 220, 470, 225], 7, "#a86a32"); face5(x, 256, 190, 1.1, t || "smile"); if (t === "shock") for (const s of [-1, 1]) ell(x, 256 + s * 105, 208, 24, 14, "#ff9a8a"); },
  /** the list of body parts that doesn't exist */
  listf7: (x) => { box(x, 80, 24, 352, 464, 20, "#fff"); box(x, 180, 4, 152, 56, 14, "#8f9eae"); words(x, "MY BODY", 256, 110, 300, 64, "#e8352b"); for (let i = 0; i < 4; i++) { box(x, 115, 170 + i * 74, 44, 44, 8, "#fff"); words(x, ["?", "??", "?", "???"][i], 290, 192 + i * 74, 200, 58, "#8f9eae"); } },
  /** see + feel: "" apart | match */
  matchf7: (x, t) => { const g = t === "match" ? 0 : 46, L = 256 - g, R = 256 + g; const lc = "#8ad0f8", rc = "#ffc09a"; box(x, L - 200 + g * 0.2, 120, 200 - g * 0.2, 270, 24, lc); box(x, R, 120, 200 - g * 0.2, 270, 24, rc); ell(x, L + 16, 250, 40, 40, lc); if (t === "match") { flatr(x, L - 12, 226, 24, 48, lc); } else { flatr(x, L - 12, 226, 24, 48, lc); ell(x, R + 18, 250, 40, 40, "#2b2430"); } ell(x, L - 105, 210, 62, 42, "#fff"); dot(x, L - 105, 210, 22); words(x, "SEE", L - 105, 330, 150, 64, INK); palm(x, R + 118, 205, 0.27, "#f2b48c", ""); words(x, "FEEL", R + 98, 335, 140, 60, INK); if (t === "match") { line(x, [170, 60, 235, 105, 345, 20], 56); line(x, [170, 60, 235, 105, 345, 20], 32, "#3fb56b"); } },
  robohandf7: (x, t) => { const c = "#b8c8d8"; for (const [a, b, d, e] of [[180, 230, 140, 80], [232, 220, 222, 40], [286, 220, 300, 44], [336, 235, 378, 92]]) { line(x, [a, b, d, e], 66); line(x, [a, b, d, e], 42, c); dot(x, (a + d) / 2, (b + e) / 2, 12, "#4a5a78"); } line(x, [340, 330, 440, 240], 66); line(x, [340, 330, 440, 240], 42, c); box(x, 140, 210, 230, 220, 50, c); box(x, 170, 425, 170, 70, 16, "#4a5a78"); if (t === "love") { ell(x, 230, 300, 0, 0, c); face5(x, 255, 310, 1.5, "smile"); for (const s of [-1, 1]) ell(x, 255 + s * 82, 335, 18, 12, "#ff9ab0"); } else face5(x, 255, 310, 1.5, t || "meh"); },
  parcelf7: (x) => { palm(x, 265, 190, 0.72, RUB, "smile"); poly(x, [60, 280, 20, 200, 160, 220, 200, 280], "#d8a060"); poly(x, [452, 280, 492, 200, 352, 220, 312, 280], "#d8a060"); box(x, 60, 275, 392, 220, 10, "#c98a4a"); box(x, 130, 330, 252, 110, 12, "#fff"); words(x, "TO: BRAIN", 256, 385, 230, 52, INK); },
};
/** backwards wheels */
const rim = (x: X, a: number, b: number, k: number, rot: number, mark = false, c = "#ffd23d") => at(x, a, b, k, () => { ell(x, 0, 0, 225, 225, "#2b2430"); ell(x, 0, 0, 178, 178, "#e6edf4"); for (let i = 0; i < 5; i++) { const q = rot - Math.PI / 2 + (i / 5) * TAU, u = Math.cos(q), v = Math.sin(q); line(x, [0, 0, u * 170, v * 170], 60); line(x, [0, 0, u * 165, v * 165], 34, mark && i === 0 ? "#e8352b" : c); } ell(x, 0, 0, 52, 52, "#e8553b"); });
const curl = (x: X, a: number, b: number, r: number, s: number, e: number, w: number, c: string) => { const d = e > s ? 1 : -1; for (const [ww, cc] of [[w + 22, INK], [w, c]] as const) { x.save(); x.lineWidth = ww; x.strokeStyle = cc; x.beginPath(); x.arc(a, b, r, s, e, d < 0); x.stroke(); x.restore(); } const q = e + d * 0.02, h = w * 1.25, tx = -Math.sin(q) * d, ty = Math.cos(q) * d, nx = Math.cos(q), ny = Math.sin(q), px = a + nx * r, py = b + ny * r; poly(x, [px + nx * h, py + ny * h, px - nx * h, py - ny * h, px + tx * h * 1.5, py + ty * h * 1.5], c); };
const WHEEL: Record<string, P> = {
  wheelf7: (x, t) => rim(x, 256, 256, 1.05, 0, t === "mark"),
  /** car body with empty wheel holes at (125,370) and (387,370) */
  carf7: (x, t) => { curve(x, [10, 350, 10, 250, 80, 235, 120, 225, 170, 110, 340, 105, 400, 225, 470, 235, 504, 260, 502, 350, 500, 385, 14, 385, 10, 350], "#4a9fe8"); poly(x, [150, 225, 190, 145, 250, 143, 250, 225], "#dff3ff"); poly(x, [272, 225, 272, 143, 325, 145, 368, 225], "#dff3ff"); face5(x, 256, 290, 1.1, t || "smile"); for (const a of [118, 394]) ell(x, a, 370, 78, 78, "#2b2430"); },
  /** a photo of the wheel: 1 = start, 2 = almost at the next place, 3 = exactly there */
  photof7: (x, t) => { box(x, 60, 14, 392, 484, 12, "#fff"); rect(x, 88, 42, 336, 336, "#bfe6fa"); rim(x, 256, 210, 0.68, t === "2" ? (62 / 180) * Math.PI : t === "3" ? (72 / 180) * Math.PI : 0); words(x, "PHOTO " + (t || "1"), 256, 436, 320, 64, INK); },
  /** both photos on top of each other: "" | long (what it did) | short (what you see) */
  comparef7: (x, t) => {
    ell(x, 256, 270, 190, 190, "#2b2430"); ell(x, 256, 270, 152, 152, "#e6edf4"); const sp = (d: number, c: string, dash: boolean) => { for (let i = 0; i < 5; i++) { const q = d - Math.PI / 2 + (i / 5) * TAU, p = [256, 270, 256 + Math.cos(q) * 142, 270 + Math.sin(q) * 142]; if (dash) { line(x, p, 40, "#aab8c8"); } else { line(x, p, 40); line(x, p, 20, c); } } };
    sp(0, "", true); sp(-0.3, "#ffd23d", false); ell(x, 256, 270, 40, 40, "#e8553b");
    if (t === "long") curl(x, 256, 270, 212, -1.5, -0.75, 20, "#3fb56b"); if (t === "short") curl(x, 256, 270, 214, -1.35, -2.05, 34, "#e8352b");
  },
  helif7: (x, t) => { line(x, [300, 280, 480, 240], 46); line(x, [300, 280, 480, 240], 24, "#e8553b"); line(x, [480, 190, 480, 290], 20); ell(x, 200, 290, 160, 110, "#e8553b"); curve(x, [50, 290, 60, 200, 150, 190, 190, 195, 200, 250, 190, 300, 180, 320, 130, 330, 70, 330, 50, 290], "#d8f2ff"); face5(x, 235, 310, 1.05, t === "blur" ? "smile" : "shock"); for (const a of [140, 270]) line(x, [a, 385, a, 430], 16); line(x, [60, 435, 350, 435], 20); line(x, [210, 180, 210, 110], 20); if (t === "blur") { ell(x, 210, 100, 200, 30, "#c8d8ea"); line(x, [60, 100, 360, 92], 8, "#fff"); } else { box(x, 10, 82, 400, 34, 14, "#8f9eae"); box(x, 190, 70, 40, 56, 10, "#4a5a78"); } },
  /** tube lamp: on | off */
  lampf7: (x, t) => { const on = t !== "off"; for (const a of [120, 392]) line(x, [a, 10, a, 90], 12); box(x, 30, 90, 452, 90, 18, "#8f9eae"); box(x, 60, 160, 392, 80, 40, on ? "#fff6a0" : "#5a6478"); face5(x, 256, 200, 0.75, on ? "smile" : "sleep"); if (on) for (let i = 0; i < 5; i++) line(x, [100 + i * 78, 280, 70 + i * 93, 440], 24, "#ffe04a"); },
  /** a saw: spin | still */
  sawf7: (x, t) => { const p: number[] = []; for (let i = 0; i < 28; i++) { const q = (i / 28) * TAU, r = i % 2 ? 158 : 198; p.push(256 + Math.cos(q) * r, 215 + Math.sin(q) * r); } if (t === "spin") { ell(x, 256, 215, 200, 200, "#d8e4f0"); for (const r of [165, 130, 95]) { arc(x, 256, 215, r, -0.6, 0.9, 12, "#8f9eae"); arc(x, 256, 215, r, 2.3, 4.0, 12, "#8f9eae"); } } else poly(x, p, "#c5d5e2"); ell(x, 256, 215, 40, 40, "#e8352b"); if (t !== "spin") face5(x, 256, 130, 0.9, "sleep"); else face5(x, 256, 130, 0.9, "evil"); box(x, 40, 300, 432, 190, 20, "#ffb52e"); words(x, t === "spin" ? "ON" : "OFF?", 256, 395, 300, 110, t === "spin" ? "#e8352b" : INK); },
  /** two motion cells: "" | tired | argue */
  cellsf7: (x, t) => { const c = [["#5cc46a", 140, 1], ["#ff8a5a", 372, -1]] as const; c.forEach(([k, a, d], i) => { const m = t === "tired" && !i ? "sleep" : t === "argue" ? "angry" : i ? (t === "tired" ? "evil" : "sleep") : "smile"; for (const s of [-1, 0, 1]) { const q = [a + s * 40, 370, a + s * 70, 470]; line(x, q, 34); line(x, q, 14, k); } ell(x, a, 285, 112, 112, k); face5(x, a, 285, 1.25, m); line(x, [a - d * 70, 90, a + d * 20, 90], 60); poly(x, [a + d * 10, 26, a + d * 10, 154, a + d * 95, 90], k); line(x, [a - d * 70, 90, a + d * 25, 90], 34, k); }); if (t === "argue") poly(x, [256, 150, 222, 250, 250, 250, 232, 350, 290, 230, 262, 230, 284, 150], "#ffe04a"); },
  cinemaf7: (x) => { rect(x, 6, 6, 500, 500, "#4a2038"); box(x, 96, 60, 320, 210, 8, "#fff6e0"); for (const s of [-1, 1]) { const e = s < 0 ? 6 : 506; curve(x, [e, 6, e - s * 60, 6, e - s * 90, 6, e - s * 110, 6, e - s * 60, 160, e - s * 60, 260, e - s * 100, 340, e - s * 60, 344, e - s * 30, 344, e, 340], "#e8352b"); for (const q of [30, 62]) line(x, [e - s * q, 14, e - s * q * 0.7, 330], 7, "#a81a22"); } for (let i = 0; i < 6; i++) box(x, 14 + i * 82, 390, 74, 130, 24, "#c02838"); },
};
export const ARTF: Record<string, P> = {
  ...BLIND, ...STOP, ...NOSE, ...HAND, ...WHEEL,
};
void [words, tube];
