// A reusable paper-cutout stage: fold walls, floor, a big screen, 2D cut-out props, lights, and a small "director" for writing shots.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { std, add, folds, canvasTex } from "./world";
import { Pen, bodyFront, FrontOpts } from "./lib/toon";
import { CAST } from "./card";
import { Actor, BaseShot, V3, Word, timing, phrases, cl, lerp, back, hit, cam } from "./anim";
import { ART } from "./art";

export type Item = { k: string; p: V3; s?: number; rz?: number; t?: string; fit?: number };
export type Pic = { k: string; x: number; y: number; s: number; t?: string; rz?: number };
export type Screen = { bg: string; pics?: Pic[]; men?: { kind: string; x: number; y: number; k: number; o: FrontOpts }[]; text?: string; color?: string; size?: number; bar?: number };
export type Shot = BaseShot & { items: Item[]; screen: Screen | null; room: string; alarm: number; spot: number; puffs: { p: V3; t: number; s: number }[]; v: Record<string, number>; tint?: string };
export type Look = { wall: [number[], number[]]; floor: [number[], number[]]; disc: string; night: string; day: string };
const C = (s: string) => new THREE.Color(s);

const ITEM_N = 512;
/** draw a cut-out with a white paper edge */
const cutout = (k: string, t?: string) => {
  const mk = () => { const c = document.createElement("canvas"); c.width = c.height = ITEM_N; return c; };
  const a = mk(), m = mk(), out = mk(), x = a.getContext("2d")!, y = m.getContext("2d")!, z = out.getContext("2d")!;
  if (!ART[k]) throw new Error("no art: " + k);
  x.lineWidth = 13; x.lineJoin = x.lineCap = "round"; x.strokeStyle = "#241726"; x.textAlign = "center"; x.textBaseline = "middle"; ART[k](x, t ?? "");
  y.drawImage(a, 0, 0); y.globalCompositeOperation = "source-in"; y.fillStyle = "#fffaf0"; y.fillRect(0, 0, ITEM_N, ITEM_N);
  for (const r of [6, 12]) for (let i = 0; i < 18; i++) z.drawImage(m, Math.cos((i / 18) * 6.283) * r, Math.sin((i / 18) * 6.283) * r);
  z.drawImage(a, 0, 0); const tex = new THREE.CanvasTexture(out); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return { tex, cv: a };
};

export class Stage {
  root = new THREE.Group(); rooms: Record<string, THREE.Group> = {}; tick: ((f: number, S: Shot) => void)[] = [];
  sun = new THREE.DirectionalLight("#fff0dc", 2); hemi = new THREE.HemisphereLight("#ffe9f0", "#c86a80", 1); glow = new THREE.PointLight("#bfe0ff", 0, 12, 1.3); red = new THREE.PointLight("#ff2a2a", 0, 14, 1.1);
  dome: THREE.MeshBasicMaterial; cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = ""; frame = new THREE.Group();
  art: Record<string, ReturnType<typeof cutout>> = {}; items: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshLambertMaterial>[] = []; puffs: THREE.Sprite[] = []; wall!: THREE.Mesh; open: Record<string, [string, string]> = {}; ground!: THREE.Mesh<THREE.CircleGeometry, THREE.MeshStandardMaterial>; spot: THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;

  constructor(public look: Look, build: (room: (name: string) => THREE.Group, st: Stage) => void) {
    const R = this.root, w = folds(1024, 9, look.wall[0], look.wall[1]), fl = folds(1024, 8, look.floor[0], look.floor[1]);
    for (const t of [w.map, w.bump]) t.repeat.set(2, 1);
    for (const t of [fl.map, fl.bump]) t.repeat.set(5, 5);
    const floor = add(R, new THREE.CircleGeometry(26, 64), new THREE.MeshStandardMaterial({ map: fl.map, bumpMap: fl.bump, bumpScale: 2, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    this.wall = add(R, new THREE.CylinderGeometry(7.5, 7.5, 11, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8), new THREE.MeshStandardMaterial({ map: w.map, bumpMap: w.bump, bumpScale: 5, roughness: 0.7, side: THREE.BackSide }), 0, 5.4, 2); this.wall.castShadow = false;
    this.ground = add(R, new THREE.CircleGeometry(24.9, 64), std("#8fc971", 0.95), 0, 0.025, 0) as never; this.ground.rotation.x = -Math.PI / 2; this.ground.castShadow = false; // open-air rooms: no brain walls
    this.dome = new THREE.MeshBasicMaterial({ side: THREE.BackSide }); R.add(new THREE.Mesh(new THREE.SphereGeometry(25, 40, 24), this.dome));
    const disc = add(R, new THREE.CylinderGeometry(2.9, 2.9, 0.03, 64), std(look.disc, 0.95), 0, 0.03, 1.9); disc.castShadow = false; this.tick.push((_, S) => { disc.visible = ring.visible = !this.open[S.room]; });
    const ring = add(R, new THREE.TorusGeometry(2.65, 0.05, 8, 64), std("#fff3dc"), 0, 0.03, 1.9); ring.rotation.x = Math.PI / 2; ring.scale.z = 0.3;
    this.cv.width = 840; this.cv.height = 550; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.frame.position.set(0, 3.75, -3.7); R.add(this.frame); add(this.frame, new RoundedBoxGeometry(4.3, 2.9, 0.25, 4, 0.12), std("#f6b53d", 0.5)).castShadow = false;
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.62), new THREE.MeshBasicMaterial({ map: this.tex })); sc.position.z = 0.14; this.frame.add(sc);
    for (const x of [-1.5, 1.5]) add(this.frame, new THREE.CylinderGeometry(0.07, 0.07, 2.4, 10), std("#a8623a"), x, -2.6, -0.1);
    for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveIntensity: 0.42 })); m.castShadow = true; R.add(m); this.items.push(m); }
    const soft = canvasTex(128, 128, (x) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,250,240,.75)"); r.addColorStop(1, "rgba(255,250,240,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128); });
    for (let i = 0; i < 28; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, depthWrite: false })); R.add(s); this.puffs.push(s); }
    this.spot = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ map: soft, color: "#ffe9a8", transparent: true, depthWrite: false })); this.spot.rotation.x = -Math.PI / 2; this.spot.position.set(0, 0.05, 2.3); R.add(this.spot);
    build((n) => { const g = new THREE.Group(); R.add(g); this.rooms[n] = g; return g; }, this);
    const s = this.sun; s.position.set(-4.5, 9, 8); s.target.position.set(0, 0.8, 0); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 0.5, far: 28 }); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; s.shadow.radius = 5;
    this.glow.position.set(0, 3.4, -1.6); this.red.position.set(0, 3.4, 1.2); R.add(s, s.target, this.hemi, this.glow, this.red);
  }
  /** a big painted set piece (backdrop flat) standing in a room: ART drawing at 2x resolution, size w x w */
  flat(room: THREE.Group, k: string, x: number, y: number, z: number, w: number, t = "", ry = 0) {
    const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d")!; g.scale(2, 2);
    g.lineWidth = 13; g.lineJoin = g.lineCap = "round"; g.strokeStyle = "#241726"; g.textAlign = "center"; g.textBaseline = "middle";
    if (!ART[k]) throw new Error("no art: " + k); ART[k](g, t);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveIntensity: 0.25, emissiveMap: tex }));
    m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; room.add(m); return m;
  }
  get(k: string, t?: string) { const id = k + "|" + (t ?? ""); return (this.art[id] ??= cutout(k, t)); }
  paint(s: Screen) {
    const key = JSON.stringify(s); if (key === this.key) return; this.key = key;
    const x = this.cv.getContext("2d")!; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = s.bg; x.fillRect(0, 0, 840, 550); x.textAlign = "center"; x.textBaseline = "middle";
    if (s.bar !== undefined) { x.lineWidth = 12; x.strokeStyle = "#241726"; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(90, 300, 660, 120, 40); x.fill(); x.save(); x.clip(); x.fillStyle = s.bar > 0.5 ? "#f4402f" : "#3fb56b"; x.fillRect(90, 300, 660 * s.bar, 120); x.restore(); x.stroke(); }
    for (const p of s.pics ?? []) { x.save(); x.translate(p.x, p.y); x.rotate(p.rz ?? 0); x.drawImage(this.get(p.k, p.t).cv, -p.s / 2, -p.s / 2, p.s, p.s); x.restore(); }
    for (const m of s.men ?? []) { x.setTransform(m.k, 0, 0, m.k, m.x - 300 * m.k, m.y - 975 * m.k); bodyFront(new Pen(x), CAST[m.kind], m.o); x.setTransform(1, 0, 0, 1, 0, 0); }
    if (s.text) { const L = s.text.split("|"), z = s.size ?? 110; x.fillStyle = s.color ?? "#241726"; x.font = `800 ${z}px Inter`; L.forEach((l, i) => x.fillText(l, 420, (s.bar !== undefined ? 170 : 280) + (i - (L.length - 1) / 2) * z * 1.12)); }
    this.tex.needsUpdate = true;
  }
  update(f: number, S: Shot) {
    const k = Math.min(1, S.awake), on = !!S.screen; for (const n in this.rooms) this.rooms[n].visible = n === S.room;
    this.sun.intensity = 0.45 + 2.15 * k; this.sun.color.copy(C("#9a96ff").lerp(C("#fff0dc"), k)); this.hemi.intensity = 0.7 + 0.85 * k; this.hemi.color.copy(C("#7a78e8").lerp(C("#fff0ec"), k)); this.hemi.groundColor.copy(C("#5a3a86").lerp(C(this.look.day), k));
    this.dome.color.copy(C(this.look.night).lerp(C(this.look.day), k)); const op = this.open[S.room]; this.wall.visible = !op; this.ground.visible = !!op; if (op) { this.dome.color.set(op[0]); this.ground.material.color.set(op[1]); } this.frame.visible = on; if (S.screen) this.paint(S.screen);
    this.glow.intensity = S.tint ? 26 : on ? 14 * (1 - 0.7 * k) : 0; this.glow.color.set(S.tint ?? "#bfe0ff"); this.red.intensity = 45 * S.alarm * (0.5 + 0.5 * Math.sin(f * 0.75));
    this.items.forEach((m, i) => { const q = S.items[i]; m.visible = !!q && (q.s ?? 1) > 0.01; if (!m.visible) return; const tx = this.get(q.k, q.t).tex; if (m.material.map !== tx) { const first = !m.material.map; m.material.map = m.material.emissiveMap = tx; if (first) m.material.needsUpdate = true; } m.position.set(q.p[0], q.p[1], q.p[2] + i * 0.004); m.rotation.z = q.rz ?? 0; m.scale.setScalar(q.s ?? 1); });
    if (S.items.length > this.items.length) throw new Error("too many items at " + f);
    this.spot.visible = S.spot > 0; this.spot.material.opacity = S.spot; for (const t of this.tick) t(f, S);
    this.puffs.forEach((s) => (s.visible = false)); let pi = 0;
    for (const q of S.puffs) if (q.t >= 0 && q.t < 1) for (let j = 0; j < 7 && pi < 28; j++) { const s = this.puffs[pi++], a = (j / 7) * 6.283 + q.p[0], e = 0.3 + 0.7 * (1 - (1 - q.t) ** 3); s.visible = true; s.position.set(q.p[0] + Math.cos(a) * e * 0.8 * q.s, q.p[1] + Math.sin(a) * e * 0.45 * q.s + e * 0.2, q.p[2] + 0.1); s.scale.setScalar((0.35 + 0.55 * e) * q.s); s.material.opacity = (1 - q.t) * 0.7; }
  }
}

export type D = { S: Shot; f: number; a: number; b: number; put: (kind: string, p: V3, o: FrontOpts, x?: Partial<Actor>) => void; it: (k: string, p: V3, s?: number, rz?: number, t?: string) => void; pop: (f0: number, k: string, p: V3, s?: number, t?: string, rz?: number) => void; scr: (s: Screen) => void; wide: (push?: number) => void; mid: (x?: number, y?: number) => void; close: (x?: number, y?: number) => void; insert: (x?: number, y?: number, z?: number) => void; crane: (x?: number) => void; shake: (f0: number, k?: number) => void; puff: (p: V3, f0: number, s?: number) => void };
/** one function per spoken line; each one fills in the shot */
export const direct = (data: { duration: number; words: unknown }, room: string, awake: number, shots: (at: (l: number, w: string, n?: number) => number, L: number[]) => ((d: D) => void)[]) => {
  const words = data.words as Word[], { at, L, frames } = timing({ duration: data.duration, words }), list = shots(at, L);
  if (list.length !== L.length) throw new Error(`${list.length} shots for ${L.length} lines`);
  const shotAt = (f: number): Shot => {
    let s = 0; while (s < L.length - 1 && f >= L[s + 1]) s++;
    const a = L[s], b = s < L.length - 1 ? L[s + 1] : frames;
    const S: Shot = { cam: cam(f, a, b, [0, 2.7, 10], [0, 2.6, 9.5], [0, 2.15, -0.5], [0, 2.1, -0.5], 41), actors: [], shake: 0, awake, items: [], screen: null, room, alarm: 0, spot: 0, puffs: [], v: {} };
    const it: D["it"] = (k, p, s = 1, rz = 0, t) => S.items.push({ k, p, s, rz, t });
    list[s]({ S, f, a, b, it,
      put: (kind, p, o, x = {}) => S.actors.push({ kind, x: p[0], y: p[1], z: p[2], o, ...x }),
      pop: (f0, k, p, s = 1, t, rz = 0) => { if (f >= f0) { it(k, p, s * back((f - f0) / 8), rz + Math.sin(f * 0.25) * 0.05, t); S.items[S.items.length - 1].fit = s; } },
      scr: (x) => { S.screen = x; },
      wide: (push = 0.5) => { S.cam = cam(f, a, b, [0, 2.7, 10], [0, 2.6, 10 - push], [0, 2.15, -0.5], [0, 2.1, -0.5], 41); },
      mid: (x = 0, y = 1.25) => { S.cam = cam(f, a, b, [x, y + 0.6, 9.2], [x, y + 0.5, 8.6], [x, y, 0.5], [x, y, 0.5], 40); },
      insert: (x = 0, y = 1.3, z = 2.2) => { S.cam = cam(f, a, b, [x, y + 0.1, z + 3.3], [x, y + 0.05, z + 2.7], [x, y, z], [x, y, z], 36); },
      crane: (x = 0) => { S.cam = cam(f, a, b, [x, 5.2, 11.5], [x, 3.6, 9.8], [x, 1.0, -0.5], [x, 1.3, 0], 44); },
      close: (x = 0, y = 1.15) => { S.cam = cam(f, a, b, [x, y + 0.45, 7.9], [x, y + 0.35, 7.0], [x, y, 1.5], [x, y - 0.05, 1.5], 39); },
      shake: (f0, k = 1) => { S.shake = Math.max(S.shake, hit(f, f0, k)); }, puff: (p, f0, sz = 1) => S.puffs.push({ p, t: (f - f0) / 16, s: sz }),
    });
    const c = S.cam, h = Math.tan((c.fov * Math.PI) / 360), tilt = (c.l[1] - c.p[1]) / (c.p[2] - c.l[2]); // keep pop-ups inside the frame
    for (const i of S.items) if (i.fit) { const d = c.p[2] - i.p[2], cy = c.p[1] + tilt * d, r = i.fit * 0.5, w = Math.max(0, h * d * 0.5625 - r - 0.04); i.p = [Math.max(c.p[0] - w, Math.min(c.p[0] + w, i.p[0])), Math.min(i.p[1], cy + h * d * 0.82 - r * (/^(tag|sign|bubble)$/.test(i.k) ? 0.6 : 1)), i.p[2]]; }
    return S;
  };
  return { shotAt, frames, words, phrases: phrases(words) };
};
export const mixv = lerp, clamp01 = cl;
