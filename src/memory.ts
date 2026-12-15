// Episode: why you cringe at 2 a.m. memories. Set = the brain's tape room. Reuses the coffee episode's materials.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-memory.json";
import { std, add, canvasTex, folds, makeChair } from "./world";
import { Pen, bodyFront, Outfit, FrontOpts } from "./lib/toon";
import { CAST } from "./card";
import { Actor, BaseShot, V3, Word, timing, phrases, cl, ease, lerp, back, hop, land, hit, g, idle, sit, cam } from "./anim";

export const WORDS = data.words as Word[], PHRASES = phrases(WORDS);
const { at, L, frames } = timing({ duration: data.duration, words: WORDS });
export const FRAMES = frames;

type Screen = "off" | "clock" | "static" | "mum" | "teeth" | "toast" | "sock" | "bus" | "wave";
type Tape = { p: V3; s?: number; rz?: number; gold?: boolean };
export type Shot = BaseShot & { screen: Screen; st: number; alarm: number; drawer: number; tapes: Tape[]; chair: V3 | null; marks: V3[]; set: boolean; spot: number; puffs: { p: V3; t: number; s: number }[] };
const C = (s: string) => new THREE.Color(s);
const SCREEN_Y = 4.2, CAB: V3 = [1.3, 0, -0.7], BIN: V3 = [-1.35, 0, 1.0];

export class MemoryWorld {
  root = new THREE.Group(); set = new THREE.Group(); sun = new THREE.DirectionalLight("#fff0dc", 2); hemi = new THREE.HemisphereLight("#ffe9f0", "#c86a80", 1);
  glow = new THREE.PointLight("#9fd0ff", 0, 12, 1.3); red = new THREE.PointLight("#ff2a2a", 0, 12, 1.1); dome: THREE.MeshBasicMaterial;
  cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = ""; beam: THREE.MeshBasicMaterial; bulb: THREE.MeshBasicMaterial; drawer = new THREE.Group(); reels: THREE.Mesh[] = [];
  tapes: { g: THREE.Group; m: THREE.MeshStandardMaterial }[] = []; marks: THREE.Sprite[] = []; puffs: THREE.Sprite[] = []; chair = makeChair(); spot = new THREE.Mesh();

  constructor() {
    const R = this.root, S = this.set, f1 = folds(1024, 9, [196, 84, 112], [255, 160, 172]), f2 = folds(1024, 8, [232, 128, 140], [255, 182, 184]); R.add(S);
    for (const t of [f1.map, f1.bump]) t.repeat.set(2, 1);
    for (const t of [f2.map, f2.bump]) t.repeat.set(5, 5);
    const floor = add(R, new THREE.CircleGeometry(26, 64), new THREE.MeshStandardMaterial({ map: f2.map, bumpMap: f2.bump, bumpScale: 2, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    add(R, new THREE.CylinderGeometry(7.5, 7.5, 11, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8), new THREE.MeshStandardMaterial({ map: f1.map, bumpMap: f1.bump, bumpScale: 5, roughness: 0.7, side: THREE.BackSide }), 0, 5.4, 2).castShadow = false;
    this.dome = new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: "#d58a98" }); R.add(new THREE.Mesh(new THREE.SphereGeometry(25, 40, 24), this.dome));
    add(R, new THREE.CylinderGeometry(2.7, 2.7, 0.03, 64), std("#8fd3c8", 0.95), 0, 0.015, 1.9).castShadow = false;
    const ring = add(R, new THREE.TorusGeometry(2.45, 0.05, 8, 64), std("#fff3dc"), 0, 0.03, 1.9); ring.rotation.x = Math.PI / 2; ring.scale.z = 0.3;

    // the big screen
    this.cv.width = 840; this.cv.height = 550; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    add(S, new RoundedBoxGeometry(4.5, 3.05, 0.25, 4, 0.12), std("#f6b53d", 0.5), 0, SCREEN_Y, -3.75).castShadow = false;
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.75), new THREE.MeshBasicMaterial({ map: this.tex })); sc.position.set(0, SCREEN_Y, -3.6); S.add(sc);

    // shelves full of old tapes on the back wall
    const cols = ["#e2453c", "#3f6fb5", "#f6b53d", "#27a08f", "#8d62c9", "#fff3dc"];
    for (let r = 0; r < 3; r++) {
      add(S, new RoundedBoxGeometry(5.6, 0.1, 0.6, 2, 0.04), std("#a8623a"), 0, 0.25 + r * 0.8, -3.6);
      for (let i = 0; i < 24; i++) { const h = 0.42 + 0.2 * Math.abs(Math.sin(i * 7.3 + r * 3)); add(S, new RoundedBoxGeometry(0.17, h, 0.4, 2, 0.02), std(cols[(i * 5 + r * 2 + (i % 3)) % 6]), -2.65 + i * 0.23, 0.3 + r * 0.8 + h / 2, -3.6).rotation.z = i % 7 === 3 ? 0.14 : 0; }
    }

    // projector on a table
    const pr = new THREE.Group(); pr.position.set(-1.35, 0, -1.2); S.add(pr);
    add(pr, new RoundedBoxGeometry(1.2, 0.1, 0.9, 3, 0.04), std("#a8623a"), 0, 0.95, 0); for (const x of [-0.5, 0.5]) add(pr, new THREE.CylinderGeometry(0.05, 0.05, 0.95, 10), std("#7b4527"), x, 0.47, 0);
    add(pr, new RoundedBoxGeometry(0.75, 0.5, 0.6, 4, 0.08), std("#3f6fb5", 0.5), 0, 1.26, 0);
    for (const x of [-0.24, 0.26]) { const r = add(pr, new THREE.CylinderGeometry(0.26, 0.26, 0.08, 6), std("#fff3dc", 0.5), x, 1.76, 0.1); r.rotation.x = Math.PI / 2; this.reels.push(r); }
    const q = [-2.1, SCREEN_Y - 1.37, -3.55, 2.1, SCREEN_Y - 1.37, -3.55, 2.1, SCREEN_Y + 1.37, -3.55, -2.1, SCREEN_Y + 1.37, -3.55], o = [-1.35, 1.35, -1.5], v: number[] = [];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; v.push(...o, ...q.slice(i * 3, i * 3 + 3), ...q.slice(j * 3, j * 3 + 3)); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    this.beam = new THREE.MeshBasicMaterial({ color: "#cfe6ff", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); S.add(new THREE.Mesh(bg, this.beam));

    // the "keep forever" cabinet with the alarm on top
    const cb = new THREE.Group(); cb.position.set(...CAB); S.add(cb); const body = std("#1fa8a0");
    add(cb, new RoundedBoxGeometry(1.5, 1.8, 0.95, 4, 0.08), body, 0, 0.92, -0.08);
    const label = (t: string, w: number, h: number) => canvasTex(w, h, (x) => { x.fillStyle = "#fff3dc"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a2433"; x.font = "800 62px Inter"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, w / 2, h / 2 + 4); });
    for (let i = 0; i < 2; i++) {
      const d = i ? new THREE.Group() : this.drawer; d.position.y = i ? 0.5 : 1.28; cb.add(d);
      add(d, new RoundedBoxGeometry(1.34, 0.68, 0.1, 3, 0.04), std("#27c2b4"), 0, 0, 0.43); add(d, new RoundedBoxGeometry(1.2, 0.5, 0.8, 2, 0.04), std("#14706b"), 0, -0.05, 0);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.25), new THREE.MeshStandardMaterial({ map: label(i ? "CRINGE 2-99" : "CRINGE", 480, 120), roughness: 0.8 })); p.position.set(0, 0.1, 0.49); d.add(p);
      add(d, new RoundedBoxGeometry(0.4, 0.07, 0.1, 2, 0.03), std("#f6c453", 0.4), 0, -0.17, 0.5);
    }
    this.bulb = new THREE.MeshBasicMaterial({ color: "#801515" }); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16, 0, 7, 0, Math.PI / 2), this.bulb); bl.position.set(0, 1.9, 0); cb.add(bl); add(cb, new THREE.CylinderGeometry(0.3, 0.32, 0.1, 24), std("#3a2433"), 0, 1.86, 0);

    // the bin
    const bn = std("#8d62c9", 0.5); bn.side = THREE.DoubleSide; add(S, new THREE.CylinderGeometry(0.52, 0.4, 0.9, 28, 1, true), bn, BIN[0], 0.46, BIN[2]); add(S, new THREE.TorusGeometry(0.52, 0.045, 10, 36), std("#fff3dc"), BIN[0], 0.91, BIN[2]).rotation.x = Math.PI / 2;
    const bt = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: label("BIN", 240, 120) })); bt.position.set(BIN[0], 0.5, BIN[2] + 0.485); S.add(bt);

    // tapes
    const face = (gold: boolean) => canvasTex(420, 250, (x) => {
      x.fillStyle = gold ? "#ffc928" : "#3a3347"; x.fillRect(0, 0, 420, 250); x.fillStyle = "#fff6e6"; x.fillRect(30, 24, 360, 84); x.fillStyle = "#3a2433"; x.font = "800 56px Inter"; x.textAlign = "center"; x.fillText(gold ? "THE TAPE" : "BORING", 210, 86);
      for (const cx of [125, 295]) { x.fillStyle = "#1c1320"; x.beginPath(); x.arc(cx, 175, 44, 0, 7); x.fill(); x.fillStyle = "#fff6e6"; x.beginPath(); x.arc(cx, 175, 20, 0, 7); x.fill(); } });
    const faces = [face(false), face(true)];
    for (let i = 0; i < 14; i++) { const tg = new THREE.Group(), m = std("#3a3347", 0.5); add(tg, new RoundedBoxGeometry(0.74, 0.46, 0.14, 3, 0.04), m); const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.4), new THREE.MeshBasicMaterial({ map: faces[0] })); fm.position.z = 0.075; tg.add(fm); tg.userData = { fm, faces }; R.add(tg); this.tapes.push({ g: tg, m }); }

    R.add(this.chair);
    const mk = canvasTex(128, 128, (x) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = "#f4402f"; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "800 92px Inter"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", 64, 70); });
    for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mk, transparent: true, depthTest: false })); s.renderOrder = 9; R.add(s); this.marks.push(s); }
    const soft = canvasTex(128, 128, (x) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,250,240,.75)"); r.addColorStop(1, "rgba(255,250,240,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128); });
    for (let i = 0; i < 28; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, depthWrite: false })); R.add(s); this.puffs.push(s); }
    this.spot = new THREE.Mesh(new THREE.CircleGeometry(1.35, 48), new THREE.MeshBasicMaterial({ map: soft, color: "#ffe9a8", transparent: true, depthWrite: false })); this.spot.rotation.x = -Math.PI / 2; this.spot.position.set(0, 0.05, 2.4); R.add(this.spot);

    const s = this.sun; s.position.set(-4.5, 9, 8); s.target.position.set(0, 0.8, 0); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 0.5, far: 28 }); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; s.shadow.radius = 5;
    this.glow.position.set(0, 3.6, -1.6); this.red.position.set(CAB[0], 2.4, 0.4); R.add(s, s.target, this.hemi, this.glow, this.red);
  }

  paint(kind: Screen, t: number, f: number) {
    const q = kind === "static" || kind === "mum" || kind === "wave" ? f - (f % 2) : 0, key = kind + q + (t > 0); if (key === this.key) return; this.key = key;
    const x = this.cv.getContext("2d")!, W = 840, H = 550; x.setTransform(1, 0, 0, 1, 0, 0); x.textAlign = "center"; x.textBaseline = "middle";
    const bg = (c: string) => { x.fillStyle = c; x.fillRect(0, 0, W, H); };
    const man = (o: Outfit, cx: number, foot: number, k: number, op: FrontOpts) => { x.setTransform(k, 0, 0, k, cx - 300 * k, foot - 975 * k); bodyFront(new Pen(x), o, op); x.setTransform(1, 0, 0, 1, 0, 0); };
    const bubble = (cx: number, cy: number, w: number, txt: string, size: number, tail: number) => { x.fillStyle = "#fff"; x.strokeStyle = "#241726"; x.lineWidth = 8; x.beginPath(); x.roundRect(cx - w / 2, cy - 52, w, 104, 40); x.fill(); x.stroke(); x.beginPath(); x.moveTo(tail - 18, cy + 46); x.lineTo(tail + 10, cy + 92); x.lineTo(tail + 26, cy + 46); x.fill(); x.stroke(); x.fillRect(tail - 14, cy + 34, 37, 16); x.fillStyle = "#e2453c"; x.font = `800 ${size}px Inter`; x.fillText(txt, cx, cy + 5); };
    if (kind === "off") bg("#1a1226");
    else if (kind === "clock") { bg("#1a1226"); x.fillStyle = "#ff5a4a"; x.shadowColor = "#ff2a1a"; x.shadowBlur = 40; x.font = "800 250px Inter"; x.fillText("2:00", 420, 250); x.font = "800 90px Inter"; x.fillText("AM", 420, 440); x.shadowBlur = 0; }
    else if (kind === "static") { bg("#2a2a38"); for (let i = 0; i < 900; i++) { const a = Math.abs(Math.sin(i * 91.7 + q * 13.1) * 9999) % 1, b = Math.abs(Math.sin(i * 37.3 + q * 7.7) * 9999) % 1; x.fillStyle = `rgba(255,255,255,${0.15 + 0.6 * a * b})`; x.fillRect(a * W, b * H, 26, 7); } }
    else if (kind === "mum") {
      bg("#f3d9a4"); x.fillStyle = "#8a5a34"; x.fillRect(70, 34, 520, 250); x.fillStyle = "#2f7a5b"; x.fillRect(86, 50, 488, 218); x.fillStyle = "#e8f5ea"; x.font = "800 60px Inter"; x.fillText("2 + 2 = 4", 390, 225); x.fillStyle = "#d9a86c"; x.fillRect(0, 420, W, 130);
      man(CAST.TEACH, 200, 520, 0.5, { mode: "stand", expr: t > 0 ? "alarmed" : "content", lean: Math.sin(q * 0.1) * 2, seed: 3 });
      man(CAST.YOU, 560, 525, 0.5, { mode: "stand", expr: t > 0 ? "cringe" : "delighted", arm: t > 0 ? "up" : undefined, flush: t > 0 ? 1 : 0, lean: Math.sin(q * 0.5) * (t > 0 ? 4 : 1), seed: 1 });
      if (t > 0) { for (let i = 0; i < 4; i++) man(CAST["P" + i], 110 + i * 215, 800 + Math.abs(Math.sin(q * 0.4 + i)) * -24, 0.5, { mode: "stand", expr: "laugh", seed: 1 + i, headTilt: Math.sin(q * 0.5 + i) * 8 }); bubble(590, 92, 420, "Thanks, MUM!", 56, 560); }
    } else if (kind === "wave") {
      bg("#9fd8ef"); x.fillStyle = "#8fc971"; x.fillRect(0, 380, W, 170); x.fillStyle = "#fff"; for (const [a, b] of [[180, 90], [520, 60]]) { x.beginPath(); x.arc(a, b, 40, 0, 7); x.arc(a + 50, b - 14, 50, 0, 7); x.arc(a + 100, b, 38, 0, 7); x.fill(); }
      man(CAST.YOU, 230, 530, 0.5, { mode: "stand", expr: "delighted", arm: "up", lean: Math.sin(q * 0.5) * 7, seed: 1 }); man(CAST.P2, 600, 530, 0.5, { mode: "stand", expr: "puzzled", lean: -4, seed: 4 }); bubble(230, 70, 240, "Hiii!", 64, 230); bubble(610, 70, 330, "Who's that?", 50, 600);
    } else {
      bg({ teeth: "#8fd3e8", toast: "#f7cf7a", sock: "#c9a6ea", bus: "#9ad7a0" }[kind as "teeth"]); x.lineWidth = 12; x.strokeStyle = "#241726"; x.lineJoin = "round";
      const box = (c: string, a: number, b: number, w: number, h: number, r: number) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); x.stroke(); };
      if (kind === "teeth") { box("#e2453c", 150, 250, 520, 56, 28); box("#ffffff", 170, 180, 170, 70, 12); }
      if (kind === "toast") { box("#c98743", 260, 110, 320, 320, 70); box("#f2c98a", 300, 150, 240, 240, 46); box("#ffe45c", 370, 220, 90, 80, 12); }
      if (kind === "sock") { x.fillStyle = "#ff7f6e"; x.beginPath(); x.moveTo(330, 80); x.lineTo(490, 80); x.lineTo(490, 290); x.quadraticCurveTo(650, 330, 630, 430); x.lineTo(380, 430); x.quadraticCurveTo(320, 400, 330, 300); x.closePath(); x.fill(); x.stroke(); box("#fff6e6", 320, 70, 180, 60, 14); }
      if (kind === "bus") { box("#e2453c", 150, 120, 540, 270, 44); for (let i = 0; i < 4; i++) box("#dff3ff", 185 + i * 122, 160, 96, 92, 12); for (const a of [270, 570]) { x.fillStyle = "#3a2433"; x.beginPath(); x.arc(a, 396, 52, 0, 7); x.fill(); x.stroke(); } }
    }
    this.tex.needsUpdate = true;
  }

  update(f: number, S: Shot) {
    const k = Math.min(1, S.awake), on = S.screen !== "off", v = (o: THREE.Object3D, p: V3) => o.position.set(...p);
    this.set.visible = S.set; this.sun.intensity = 0.4 + 2.2 * k; this.sun.color.copy(C("#9a96ff").lerp(C("#fff0dc"), k)); this.hemi.intensity = 0.65 + 0.9 * k; this.hemi.color.copy(C("#7a78e8").lerp(C("#fff0ec"), k)); this.hemi.groundColor.copy(C("#5a3a86").lerp(C("#d67a88"), k));
    this.dome.color.copy(C("#3d3478").lerp(C("#f0aeb2"), k)); this.paint(S.screen, S.st, f);
    this.glow.intensity = on && S.set ? (S.screen === "clock" ? 8 : 20) * (1 - 0.6 * k) * (0.92 + 0.08 * Math.sin(f * 1.7)) : 0; this.glow.color.set(S.screen === "clock" ? "#ff6a5a" : "#bfe0ff");
    this.beam.opacity = on && S.screen !== "clock" ? 0.1 * (1.2 - k) + 0.02 * Math.sin(f * 1.3) : 0; this.reels.forEach((r) => (r.rotation.y = on ? f * 0.12 : 0));
    const fl = S.alarm * (0.5 + 0.5 * Math.sin(f * 0.75)); this.red.intensity = 45 * fl; this.bulb.color.setRGB(0.45 + 0.55 * fl, 0.06 + 0.2 * fl, 0.06 + 0.15 * fl); this.drawer.position.z = S.drawer * 0.6;
    this.tapes.forEach(({ g: t, m }, i) => { const q = S.tapes[i]; t.visible = !!q; if (!q) return; v(t, q.p); t.rotation.set(0, 0, q.rz ?? 0); t.scale.setScalar(q.s ?? 1); m.color.set(q.gold ? "#ffb400" : "#3a3347"); t.userData.fm.material.map = t.userData.faces[q.gold ? 1 : 0]; });
    this.marks.forEach((s, i) => { const q = S.marks[i]; s.visible = !!q; if (q) { v(s, q); s.scale.setScalar(0.42 + 0.03 * Math.sin(f * 0.4 + i)); } });
    this.chair.visible = !!S.chair; if (S.chair) v(this.chair, S.chair); this.spot.visible = S.spot > 0; (this.spot.material as THREE.MeshBasicMaterial).opacity = S.spot;
    this.puffs.forEach((s) => (s.visible = false)); let pi = 0;
    for (const q of S.puffs) if (q.t >= 0 && q.t < 1) for (let j = 0; j < 7 && pi < 28; j++) { const s = this.puffs[pi++], a = (j / 7) * 6.283 + q.p[0], e = 0.3 + 0.7 * (1 - (1 - q.t) ** 3); s.visible = true; s.position.set(q.p[0] + Math.cos(a) * e * 0.8 * q.s, q.p[1] + Math.sin(a) * e * 0.45 * q.s + e * 0.2, q.p[2] + 0.1); s.scale.setScalar((0.35 + 0.55 * e) * q.s); s.material.opacity = (1 - q.t) * 0.7; }
  }
}

const CROWD: V3[] = [g(-1.15, 0.9), g(-0.4, 0.9), g(0.4, 0.9), g(1.15, 0.9), g(-0.8, -0.1), g(0, -0.1), g(0.8, -0.1), g(-1.2, -1.1), g(-0.1, -1.1), g(1.2, -1.1)];
const NOTICE = [1, 6, 3, 7, 4], KEEP = [6, 7]; // who they guess will notice, and who really does

export const shotAt = (f: number): Shot => {
  let s = 0; while (s < 15 && f >= L[s + 1]) s++;
  const a = L[s], b = s < 15 ? L[s + 1] : FRAMES, A: Actor[] = [];
  const S: Shot = { cam: cam(f, a, b, [0, 2.7, 10.2], [0, 2.6, 9.4], [0, 2.1, -0.5], [0, 2.1, -0.5], 41), actors: A, shake: 0, awake: 0.12, screen: "off", st: 0, alarm: 0, drawer: 0, tapes: [], chair: null, marks: [], set: true, spot: 0, puffs: [] };
  const put = (kind: string, p: V3, o: FrontOpts, x: Partial<Actor> = {}) => A.push({ kind, x: p[0], y: p[1], z: p[2], o, ...x });
  const shake = (f0: number, k: number) => { S.shake = Math.max(S.shake, hit(f, f0, k)); };
  const puff = (p: V3, f0: number, sz = 1) => S.puffs.push({ p, t: (f - f0) / 16, s: sz });
  const chest = (p: V3, bob = 0): V3 => [p[0], p[1] + 0.66 + bob, p[2] + 0.1];

  if (s === 0) { // 2 a.m.: the night shift finds it
    const t = at(0, "found"), tp = at(0, "tape"), p = g(0, 2.5), j = f > t ? Math.abs(Math.sin((f - t) * 0.33)) * 0.16 : 0; S.screen = "clock"; S.drawer = ease((f - t + 20) / 10);
    put("W", [p[0], p[1] + j, p[2]], f < t - 8 ? idle(f, 1, { expr: "sleepy", headTilt: 8 }) : idle(f, 1, { expr: f < tp ? "idea" : "biggrin", arm: "chest", lean: Math.sin(f * 0.5) * 4 }));
    if (f >= t - 8) S.tapes = [{ p: f < t + 4 ? hop(f, t - 8, 12, [CAB[0], 1.3, 0.2], chest(p), 1.1) : chest(p, j), gold: true, s: 0.95, rz: f < t + 4 ? f * 0.5 : Math.sin(f * 0.4) * 0.12 }]; shake(tp, 0.5); S.awake = 0.2;
    S.cam = f < t - 10 ? cam(f, 0, t, [0, 2.8, 10.4], [0, 2.6, 9.6], [0, 2.2, -0.5], [0, 2.1, -0.5], 41) : cam(f, t - 10, b, [0, 1.9, 8.0], [0, 1.5, 6.2], [0, 1.2, 1], [0, 0.95, 1.5], 40);
  } else if (s === 1) { // the memory
    const m = at(1, "mum"); S.screen = "mum"; S.st = f >= m - 3 ? 1 : 0; shake(m - 3, 1); put("W", g(0, 0.6), idle(f, 1, { expr: f < m ? "delighted" : "laugh", lean: f < m ? 0 : Math.sin(f * 0.6) * 8, arm: f < m ? undefined : "up" }));
    S.cam = cam(f, a, b, [0, 3.0, 9.0], [0, 3.3, 7.6], [0, 2.9, -3], [0, 3.2, -3], 40);
  } else if (s === 2) { // you, at 2 a.m.
    S.screen = "mum"; S.st = 1; put("YOU", g(0, 2.7), idle(f, 1, { expr: f < a + 22 ? "cringe" : "gloom", arm: "up", flush: 0.8, lean: Math.sin(f * 0.7) * 5 })); put("W", g(1.0, 1.2), idle(f, 2, { expr: "biggrin" }));
    S.cam = cam(f, a, b, [0, 1.7, 7.6], [0.1, 1.5, 6.6], [0.1, 1.15, 1], [0.15, 1.05, 1], 40);
  } else if (s === 3) { // most of the day is thrown away
    const ks: Screen[] = ["teeth", "toast", "bus", "sock"], m = at(3, "most"), bin = at(3, "bin"), p = g(0.35, 1.7); S.awake = 1; S.screen = ks[Math.floor((f - a) / 13) % 4];
    put("W", p, idle(f, 1, { expr: f < m ? "neutral" : "unbothered", arm: f > m - 10 && (f - m + 10) % 9 < 5 ? "reach" : undefined, facing: -1, turn: 0.4 }));
    for (let i = 0; i < 9; i++) { const t0 = m - 10 + i * 7; if (f >= t0 && f < t0 + 13) S.tapes.push({ p: hop(f, t0, 12, [0.2, 0.8, 1.8], [BIN[0], 0.6, BIN[2]], 1.1), rz: (f - t0) * 0.5, s: 0.8 }); if (i % 2) puff([BIN[0], 0.9, BIN[2] + 0.4], t0 + 12, 0.5); } shake(bin, 0.6);
    S.cam = cam(f, a, b, [0, 2.8, 10.4], [-0.1, 2.5, 9.6], [0, 2.3, -0.5], [-0.1, 1.9, -0.5], 41);
  } else if (s === 4) { // unless there is a big feeling
    const bg = at(4, "big"), al = at(4, "alarm"), sv = at(4, "saved"), p = g(0.1, 2.0), hold = f >= bg + 4, go = sv - 8; S.awake = lerp(1, 0.4, ease((f - al + 4) / 6)); S.screen = "mum"; S.st = f >= bg - 2 ? 1 : 0; S.alarm = f >= al - 2 ? 1 : 0;
    put("W", p, idle(f, 1, { expr: f < bg ? "neutral" : f < al ? "shock" : f < go ? "terror" : "determined", arm: hold && f < go ? "chest" : f >= go ? "reach" : undefined, lean: f > al && f < go ? Math.sin(f * 1.1) * 6 : 0 }));
    S.drawer = ease((f - go + 18) / 8) * (1 - ease((f - sv - 5) / 4)); const dr: V3 = [CAB[0], 1.25, CAB[2] + 0.75];
    if (f >= bg - 6 && f < sv + 6) S.tapes = [{ p: f < bg + 4 ? hop(f, bg - 6, 10, [0, SCREEN_Y, -3], chest(p), 0.6) : f < go ? chest(p) : hop(f, go, 11, chest(p), dr, 1.0), gold: true, s: f < go ? 0.95 : 0.8, rz: f < bg + 4 ? f * 0.4 : 0 }];
    shake(bg - 2, 0.8); shake(al, 1.3); shake(sv + 9, 1.4); puff([CAB[0], 1.3, 0.1], sv + 9, 1); S.cam = cam(f, a, b, [0, 2.8, 10.2], [0.3, 2.2, 8.6], [0, 2.2, -0.5], [0.4, 1.6, -0.5], 41);
  } else if (s === 5) { // embarrassment
    const v = at(5, "very"); S.alarm = 1; S.awake = 0.45; S.screen = "mum"; S.st = 1; put("YOU", g(0, 2.8), idle(f, 1, { expr: f < v ? "awkward" : "cringe", flush: cl((f - a) / 25), arm: f < v ? undefined : "up", lean: f < v ? 0 : Math.sin(f * 1.0) * 5 }), { s: lerp(1, 1.18, back((f - v) / 9)) }); shake(v, 1.3);
    S.cam = cam(f, a, b, [0, 1.5, 7.2], [0, 1.4, 6.0], [0, 1.05, 2], [0, 1.0, 2], 38);
  } else if (s === 6) { // daytime: busy
    S.awake = 1; S.screen = "bus"; put("B", g(0, 2.9), idle(f, 1, { expr: "yell", arm: "point", lean: Math.sin(f * 0.5) * 5, talk: Math.max(0, Math.sin(f * 0.9)) }));
    for (let i = 0; i < 4; i++) { const d = i % 2 ? -1 : 1, x = ((((f - a) * 0.055 + i * 1.2) % 4.8) - 2.4) * d, z = 1.9 - i * 0.55, bob = Math.abs(Math.sin(f * 0.42 + i)) * 0.06; put("W", [x, 0.03 + bob, z], { mode: "march", phase: f / 13 + i * 0.3, expr: "determined", facing: d as 1 | -1, turn: 0.5, seed: 1 + i }); S.tapes.push({ p: [x, 1.72 + bob, z + 0.05], s: 0.9, rz: Math.sin(f * 0.4 + i) * 0.1 }); }
    S.cam = cam(f, a, b, [0, 2.5, 9.6], [0, 2.3, 9.0], [0, 1.8, 0], [0, 1.7, 0], 41);
  } else if (s === 7) { // night: bored
    const q = at(7, "quiet"), bo = at(7, "bored"); S.awake = lerp(1, 0.1, ease((f - a) / Math.max(8, q - a))); S.screen = f < q ? "bus" : "off"; put("W", g(0, 2.6), f < bo - 8 ? sit(f, 1, "deadpan", { look: Math.sin(f * 0.1) }) : sit(f, 1, "bored", { headTilt: 14 * ease((f - bo + 8) / 10), lean: 6 * ease((f - bo + 8) / 10) }));
    S.cam = cam(f, a, b, [0, 2.7, 10.2], [0, 1.4, 7.0], [0, 2.0, -0.5], [0, 0.85, 1.5], 41);
  } else if (s === 8) { // press play
    const o = at(8, "opens"), pl = at(8, "play"), p = g(0.2, 1.9); S.awake = 0.15; S.drawer = back((f - o) / 8); S.screen = f < pl ? "off" : f < pl + 5 ? "static" : "mum"; S.st = 1;
    put("W", p, idle(f, 1, { expr: f < o + 8 ? "plotting" : "biggrin", arm: f < o + 14 ? "reach" : "chest", lean: f < o + 14 ? 8 : 0 })); if (f >= o + 6) S.tapes = [{ p: hop(f, o + 6, 11, [CAB[0], 1.3, 0.2], chest(p), 0.9), gold: true, s: 0.95 }]; shake(o + 3, 0.4); shake(pl, 0.5);
    S.cam = cam(f, a, b, [0.5, 2.2, 8.8], [0, 2.6, 9.8], [0.5, 1.5, -0.5], [0, 2.3, -0.5], 41);
  } else if (s === 9) { // the sensible one is asleep
    const n = at(9, "nobody's"), c: V3 = [0.75, 0, 1.6]; S.awake = 0.2; S.screen = "mum"; S.st = 1; S.chair = c; put("B", [c[0], 0.36, c[2] + 0.46], sit(f, 2, "sleepy", { headTilt: 10 + Math.sin(f * 0.08) * 6 }));
    put("W", g(-0.45, 2.2), idle(f, 1, f < n ? { expr: "suspicious", lean: 8, arm: "reach" } : { expr: "laugh", arm: "up", lean: Math.sin(f * 0.6) * 8 })); S.cam = f < n ? cam(f, a, n, [0.4, 1.8, 8.4], [0.2, 1.7, 7.8], [0.25, 1.05, 1], [0.15, 1.0, 1], 40) : cam(f, n, b, [0, 2.7, 9.6], [0, 2.6, 9.0], [0, 2.1, -0.5], [0, 2.1, -0.5], 41);
  } else if (s >= 10 && s <= 12) { // the T-shirt study
    const se = at(10, "sent"), em = at(10, "embarrassing"), h = at(11, "half"), le = at(12, "less"); S.set = false; S.awake = 1; const x = lerp(2.6, 0, ease((f - se) / (em - se - 6))), walk = f > se && f < em - 6;
    CROWD.forEach((p, i) => put("P" + (i % 6), p, idle(f, i, { expr: s === 12 && !KEEP.includes(i) ? (["bored", "content", "unbothered", "sleepy"] as const)[i % 4] : "neutral", prop: i === 2 || i === 5 || i === 9 ? "phone" : undefined })));
    if (f > se - 8) put("T", g(x, 2.9), walk ? { mode: "stroll", phase: f / 15, expr: "nervous", facing: -1, turn: 0.4, seed: 1 } : idle(f, 1, { expr: s === 10 ? "cringe" : s === 11 ? "worried" : f < le + 14 ? "puzzled" : "relief", arm: s === 10 ? "shrug" : undefined, flush: s === 12 ? 0 : 0.7 }));
    NOTICE.forEach((n, i) => { const t = h + i * 4, keep = KEEP.includes(n); if (f >= t && (keep || f < le)) S.marks.push([CROWD[n][0], 1.95, CROWD[n][2]]); if (!keep) puff([CROWD[n][0], 1.9, CROWD[n][2]], le, 0.45); }); shake(em, 0.8); shake(le, 0.6);
    S.cam = s === 10 ? cam(f, a, b, [0, 2.9, 10.2], [0, 1.9, 7.6], [0, 1.4, 0], [0, 1.15, 1], 41) : cam(f, L[11], L[13], [0, 2.7, 8.8], [0, 2.9, 9.4], [0, 1.35, 0], [0, 1.35, 0], 41);
  } else if (s === 13) { // still watching
    S.awake = 0.15; S.screen = "mum"; S.st = 1; put("YOU", g(-0.5, 1.5), sit(f, 1, "gloom")); put("W", g(0.5, 1.5), sit(f, 2, "biggrin", { lean: Math.sin(f * 0.5) * 5 })); S.cam = cam(f, a, b, [0, 2.6, 9.8], [0, 2.5, 9.0], [0, 2.1, -0.5], [0, 2.0, -0.5], 41);
  } else if (s === 14) { // the only copy
    const o = at(14, "only"), p = g(0, 2.4); S.awake = 0; S.set = f < a + 4; S.spot = 0.75; S.gain = 1; put("W", p, idle(f, 1, { expr: f < o ? "puzzled" : "awe", arm: "chest", look: 0.5 })); S.tapes = [{ p: chest(p), gold: true, s: lerp(0.95, 1.15, back((f - o) / 9)) }]; shake(o, 0.4);
    S.cam = cam(f, a, b, [0, 1.6, 6.8], [0, 1.4, 5.5], [0, 1.0, 1.5], [0, 0.9, 1.5], 40);
  } else { // one more
    const o = at(15, "oh"), n = at(15, "another"), p = g(0, 2.4); S.awake = f < o ? lerp(0.15, 0, ease((f - a) / 18)) : 0.22; S.screen = f < n ? "off" : "wave"; S.drawer = f < o ? 0 : back((f - o) / 8);
    put("W", p, f < o ? idle(f, 1, { expr: "sleepy", headTilt: 10 }) : idle(f, 1, { expr: f < n ? "idea" : "biggrin", arm: f < n ? undefined : "chest", lean: f < n ? 0 : Math.sin(f * 0.5) * 4 }), { sq: land(f, o + 2) }); if (f >= o + 4) S.tapes = [{ p: hop(f, o + 4, 11, [CAB[0], 1.3, 0.2], chest(p), 1.0), gold: true, s: 0.95, rz: f < o + 15 ? f * 0.4 : Math.sin(f * 0.4) * 0.12 }]; shake(o, 0.5); shake(n, 0.6);
    S.cam = cam(f, a, b, [0, 2.3, 8.8], [0, 2.7, 9.9], [0, 1.6, -0.5], [0, 2.2, -0.5], 41);
  }
  return S;
};
