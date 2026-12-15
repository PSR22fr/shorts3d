// The set: a toy-model waiting room inside a brain. Everything is built from primitives and painted canvases.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, y: number) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
};
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
/** brain folds: contour bands of warped noise -> soft ridges with dark grooves */
export const folds = (N: number, sc: number, lo: number[], hi: number[]) => {
  const height = document.createElement("canvas"); height.width = height.height = N;
  const hg = height.getContext("2d")!, him = hg.createImageData(N, N);
  const map = canvasTex(N, N, (g) => {
    const im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const X = (x / N) * sc, Y = (y / N) * sc, q = vn(X + 3, Y) * 2.2;
      const n = vn(X + q, Y + vn(X, Y + 9) * 2.2) + 0.35 * vn(X * 2.1, Y * 2.1 + 5);
      const r = Math.pow(Math.abs(Math.sin(n * 9.5)), 0.55), i = 4 * (y * N + x);
      for (let k = 0; k < 3; k++) { im.data[i + k] = lo[k] + (hi[k] - lo[k]) * r; him.data[i + k] = r * 255; }
      im.data[i + 3] = him.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  });
  hg.putImageData(him, 0, 0);
  const bump = new THREE.CanvasTexture(height);
  for (const t of [map, bump]) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
  return { map, bump };
};
export const std = (color: string, rough = 0.75, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
export const add = (p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o;
};

export const TIER = [0, 0.8, 1.75];
/** 0-3 = the usual chairs, 4-6 = the extra ones the rats grew: [x, tier, z] */
export const SLOT: [number, number, number][] = [[-0.86, 0, 0.5], [0.86, 0, 0.5], [-0.9, 1, -1.3], [0.9, 1, -1.3], [-1.5, 2, -3.1], [0, 2, -3.1], [1.5, 2, -3.1]];
export const seat = (i: number): [number, number, number] => [SLOT[i][0], TIER[SLOT[i][1]] + 0.36, SLOT[i][2] + 0.46];

export const makeChair = () => {
  const g = new THREE.Group(), a = std("#1fa8a0"), b = std("#27c2b4"), w = std("#f6c453", 0.5);
  add(g, new RoundedBoxGeometry(1.12, 0.46, 0.95, 4, 0.12), b, 0, 0.36, 0);
  add(g, new RoundedBoxGeometry(1.2, 1.5, 0.3, 4, 0.14), a, 0, 0.92, -0.42);
  for (const s of [-1, 1]) {
    add(g, new RoundedBoxGeometry(0.24, 0.76, 0.95, 4, 0.11), a, s * 0.62, 0.46, 0);
    for (const z of [-0.35, 0.35]) add(g, new THREE.CylinderGeometry(0.05, 0.035, 0.16, 10), w, s * 0.52, 0.07, z);
  }
  // moon badge: these chairs are for sleepiness
  const sh = new THREE.Shape(); sh.absarc(0, 0, 0.17, 0.9, 5.4, false); sh.absarc(0.1, 0, 0.135, 5.1, 1.2, true);
  add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false, curveSegments: 20 }), std("#ffd23d", 0.4, { emissive: "#ffb300", emissiveIntensity: 0.25 }), 0, 1.4, -0.27);
  return g;
};

export const makeMug = () => {
  const g = new THREE.Group(), c = std("#f4402f", 0.3), P = (x: number, y: number) => new THREE.Vector2(x, y);
  c.side = THREE.DoubleSide;
  add(g, new THREE.LatheGeometry([P(0, 0), P(0.72, 0), P(0.8, 0.06), P(0.84, 1.5), P(0.82, 1.56), P(0.76, 1.54), P(0.73, 0.2)], 56), c);
  const h = add(g, new THREE.TorusGeometry(0.38, 0.1, 14, 36, Math.PI * 1.15), c, 0.82, 0.8, 0); h.rotation.z = -Math.PI * 0.575;
  add(g, new THREE.CylinderGeometry(0.75, 0.75, 0.03, 48), std("#4a2412", 0.25), 0, 1.4, 0).castShadow = false;
  const bean = canvasTex(512, 340, (x) => {
    x.translate(256, 170); x.rotate(0.5); x.fillStyle = "#fff6e6"; x.beginPath(); x.ellipse(0, 0, 100, 140, 0, 0, 7); x.fill();
    x.strokeStyle = "#f4402f"; x.lineWidth = 18; x.beginPath(); x.moveTo(0, -140); x.bezierCurveTo(70, -50, -70, 50, 0, 140); x.stroke();
  });
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.845, 0.82, 0.8, 40, 1, true, -0.62, 1.24), new THREE.MeshStandardMaterial({ roughness: 0.4, transparent: true, map: bean }));
  face.position.y = 0.78; g.add(face);
  return g;
};

export type SceneState = {
  awake: number; sign: string; signDrop: number; extra: number[];
  mugs: { x: number; y: number; z: number; s: number; ry?: number; steam: number }[];
  clock: { y: number; h: number } | null; puffs: { x: number; y: number; z: number; t: number; s: number }[];
};
const C = (s: string) => new THREE.Color(s);

export class World {
  root = new THREE.Group(); chairs: THREE.Group[] = []; mugs: THREE.Group[] = [];
  sun = new THREE.DirectionalLight("#fff0dc", 2.4); hemi = new THREE.HemisphereLight("#ffe9f0", "#c86a80", 1.5);
  glow = new THREE.PointLight("#ffcf5a", 0, 12, 1.4); lamp = new THREE.PointLight("#8f86ff", 0, 14, 1.2);
  sign = new THREE.Group(); signCv = document.createElement("canvas"); signTex: THREE.CanvasTexture; signKey = "";
  bulbs: THREE.MeshBasicMaterial[] = []; stringBulbs: THREE.MeshBasicMaterial[] = [];
  clock = new THREE.Group(); hh = new THREE.Group(); mh = new THREE.Group();
  puffs: THREE.Sprite[] = []; steam: THREE.Sprite[] = []; dome: THREE.MeshBasicMaterial;

  constructor() {
    const R = this.root, f1 = folds(1024, 9, [196, 84, 112], [255, 160, 172]), f2 = folds(1024, 8, [232, 128, 140], [255, 182, 184]);
    for (const t of [f1.map, f1.bump]) t.repeat.set(2, 1);
    for (const t of [f2.map, f2.bump]) t.repeat.set(5, 5);
    const floor = add(R, new THREE.CircleGeometry(26, 64), new THREE.MeshStandardMaterial({ map: f2.map, bumpMap: f2.bump, bumpScale: 2, roughness: 0.8 }));
    floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    add(R, new THREE.CylinderGeometry(7.5, 7.5, 11, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8),
      new THREE.MeshStandardMaterial({ map: f1.map, bumpMap: f1.bump, bumpScale: 5, roughness: 0.7, side: THREE.BackSide }), 0, 5.4, 2.0).castShadow = false;
    const fd = f1.map.clone(); fd.repeat.set(6, 3); fd.needsUpdate = true;
    this.dome = new THREE.MeshBasicMaterial({ map: fd, side: THREE.BackSide, color: "#d58a98" });
    R.add(new THREE.Mesh(new THREE.SphereGeometry(25, 40, 24), this.dome));
    const cream = std("#ffe9cf"), coral = std("#ff7f6e");
    add(R, new RoundedBoxGeometry(5.0, 0.8, 2.0, 4, 0.12), cream, 0, 0.4, -1.4); add(R, new RoundedBoxGeometry(5.04, 0.12, 2.04, 3, 0.05), coral, 0, 0.75, -1.4);
    add(R, new RoundedBoxGeometry(5.6, 1.75, 2.2, 4, 0.12), cream, 0, 0.875, -3.4); add(R, new RoundedBoxGeometry(5.64, 0.12, 2.24, 3, 0.05), coral, 0, 1.7, -3.4);
    add(R, new THREE.CylinderGeometry(2.7, 2.7, 0.03, 64), std("#ffd9a8", 0.95), 0, 0.015, 1.9).castShadow = false;
    const ring = add(R, new THREE.TorusGeometry(2.45, 0.05, 8, 64), coral, 0, 0.03, 1.9); ring.rotation.x = Math.PI / 2; ring.scale.z = 0.3;
    SLOT.forEach((s) => { const c = makeChair(); c.position.set(s[0], TIER[s[1]], s[2]); R.add(c); this.chairs.push(c); });
    for (let i = 0; i < 3; i++) { const m = makeMug(); R.add(m); this.mugs.push(m); }

    // the AWAKE sign, hung from its left end so it can fall
    this.signCv.width = 1024; this.signCv.height = 320;
    this.signTex = new THREE.CanvasTexture(this.signCv); this.signTex.colorSpace = THREE.SRGBColorSpace;
    const b = new THREE.Group(); this.sign.position.set(-1.75, 5.05, -3.9); b.position.set(1.75, -0.62, 0); this.sign.add(b); R.add(this.sign);
    add(b, new RoundedBoxGeometry(3.9, 1.35, 0.25, 4, 0.12), std("#e23b5a", 0.5)).castShadow = false;
    const fc = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 1.08), new THREE.MeshBasicMaterial({ map: this.signTex })); fc.position.z = 0.135; b.add(fc);
    for (let i = 0; i < 30; i++) {
      const d = (i / 30) * 9.72; let x = -1.83, y = -0.6 + (d - 8.52);
      if (d < 3.66) { x = d - 1.83; y = 0.6; } else if (d < 4.86) { x = 1.83; y = 0.6 - (d - 3.66); } else if (d < 8.52) { x = 1.83 - (d - 4.86); y = -0.6; }
      const m = new THREE.MeshBasicMaterial(), o = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), m); this.bulbs.push(m); o.position.set(x, y, 0.15); b.add(o);
    }
    this.glow.position.set(0, 4.8, -2.2); this.lamp.position.set(-1.5, 4.5, 3.5); R.add(this.glow, this.lamp);

    // string lights
    for (let s = 0; s < 3; s++) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector3(-4.8 + 9.6 * t, 7.6 - s * 0.35 - Math.sin(t * Math.PI) * (1.1 + 0.2 * s), -3.2 + s * 1.5)); }
      R.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.015, 6), std("#7b3550")));
      pts.slice(1, 14).forEach((q) => { const m = new THREE.MeshBasicMaterial(), o = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), m); this.stringBulbs.push(m); o.position.set(q.x, q.y - 0.09, q.z); R.add(o); });
    }

    // clock
    const cl = this.clock; add(cl, new THREE.CylinderGeometry(1.15, 1.15, 0.22, 48), std("#f6b53d", 0.4)).rotation.x = Math.PI / 2;
    const dial = new THREE.Mesh(new THREE.CircleGeometry(1.0, 48), std("#fff8ea", 0.8)); dial.position.z = 0.12; cl.add(dial);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; add(cl, new THREE.BoxGeometry(i % 3 ? 0.05 : 0.09, i % 3 ? 0.12 : 0.22, 0.03), std("#3a2433"), Math.sin(a) * 0.82, Math.cos(a) * 0.82, 0.13).rotation.z = -a; }
    add(this.hh, new RoundedBoxGeometry(0.11, 0.55, 0.04, 2, 0.02), std("#e23b5a"), 0, 0.22, 0.17); add(this.mh, new RoundedBoxGeometry(0.07, 0.8, 0.04, 2, 0.02), std("#3a2433"), 0, 0.34, 0.21);
    cl.add(this.hh, this.mh); R.add(cl);

    // soft sprites: dust puffs and steam
    const soft = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,250,240,.75)"); r.addColorStop(1, "rgba(255,250,240,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    const sp = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, depthWrite: false })); s.visible = false; R.add(s); return s; };
    for (let i = 0; i < 56; i++) this.puffs.push(sp());
    for (let i = 0; i < 18; i++) this.steam.push(sp());

    const s = this.sun; s.position.set(-4.5, 9, 8); s.target.position.set(0, 0.8, 0); s.castShadow = true; s.shadow.mapSize.set(2048, 2048);
    Object.assign(s.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 0.5, far: 28 }); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; s.shadow.radius = 5;
    R.add(s, s.target, this.hemi);
  }

  paintSign(text: string, lit: number) {
    const L = Math.min(1, Math.round(lit * 12) / 12), key = text + L;
    if (key === this.signKey) return;
    this.signKey = key;
    const g = this.signCv.getContext("2d")!; g.shadowBlur = 0; g.fillStyle = "#2a1230"; g.fillRect(0, 0, 1024, 320);
    let s = 200; g.font = `800 ${s}px Inter`; const w = g.measureText(text).width; if (w > 940) s *= 940 / w;
    g.font = `800 ${s}px Inter`; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = "#ffb300"; g.shadowBlur = 40 * L; g.fillStyle = "#" + C("#6d5a86").lerp(C("#ffe45c"), L).getHexString(); g.fillText(text, 512, 172);
    this.signTex.needsUpdate = true;
  }

  update(f: number, S: SceneState) {
    const k = S.awake, n = Math.max(0, 1 - k), d = S.signDrop;
    this.sun.intensity = 0.5 + 2.1 * k; this.sun.color.copy(C("#9a96ff").lerp(C("#fff0dc"), Math.min(1, k)));
    this.hemi.intensity = 0.75 + 0.8 * k; this.hemi.color.copy(C("#7a78e8").lerp(C("#fff0ec"), Math.min(1, k))); this.hemi.groundColor.copy(C("#5a3a86").lerp(C("#d67a88"), Math.min(1, k)));
    this.dome.color.copy(C("#4b3f86").lerp(C("#e8a0a8"), Math.min(1, k))); this.lamp.intensity = 14 * n; this.glow.intensity = d > 0 ? 0 : 22 * k;
    this.paintSign(S.sign, d > 0 ? 0 : Math.max(0.15, k));
    this.sign.rotation.z = d > 0 ? -1.15 * (1 - Math.exp(-d * 5) * Math.cos(d * 13)) : 0;
    this.bulbs.forEach((m, i) => { const on = d > 0 ? 0.08 : (0.25 + 0.75 * k) * ((i + Math.floor(f / 5)) % 3 === 0 ? 1 : 0.45); m.color.setRGB(on, 0.86 * on, 0.45 * on); });
    this.stringBulbs.forEach((m, i) => { const on = 0.18 + 0.82 * k * (0.6 + 0.4 * Math.sin(f * 0.2 + i * 1.7)); m.color.setRGB(on, 0.75 * on + 0.1, 0.5 * on + 0.15 * n); });
    for (let i = 4; i < 7; i++) { const e = S.extra[i - 4] ?? 0; this.chairs[i].visible = e > 0.01; this.chairs[i].scale.setScalar(Math.max(0.01, e)); }
    this.steam.forEach((s) => (s.visible = false));
    this.mugs.forEach((m, i) => {
      const q = S.mugs[i]; m.visible = !!q; if (!q) return;
      m.position.set(q.x, q.y, q.z); m.scale.setScalar(q.s); m.rotation.y = q.ry ?? 0.35;
      for (let j = 0; j < 6; j++) {
        const s = this.steam[i * 6 + j], t = (f / 45 + j / 6) % 1; s.visible = q.steam > 0;
        s.position.set(q.x + Math.sin(t * 6 + j * 2) * 0.18 * q.s, q.y + (1.5 + t * 1.3) * q.s, q.z); s.scale.setScalar((0.35 + t * 0.6) * q.s); s.material.opacity = 0.4 * q.steam * Math.sin(t * Math.PI);
      }
    });
    this.clock.visible = !!S.clock;
    if (S.clock) { this.clock.position.set(0, S.clock.y, 1.9); this.hh.rotation.z = -(S.clock.h / 12) * Math.PI * 2; this.mh.rotation.z = -S.clock.h * Math.PI * 2; this.clock.rotation.z = Math.sin(f * 0.5) * 0.03; }
    this.puffs.forEach((s) => (s.visible = false)); let pi = 0;
    for (const q of S.puffs) if (q.t >= 0 && q.t < 1) for (let j = 0; j < 7 && pi < this.puffs.length; j++) {
      const s = this.puffs[pi++], a = (j / 7) * Math.PI * 2 + q.x, e = 0.3 + 0.7 * (1 - (1 - q.t) ** 3); s.visible = true;
      s.position.set(q.x + Math.cos(a) * e * 0.8 * q.s, q.y + Math.sin(a) * e * 0.45 * q.s + e * 0.2, q.z + 0.1); s.scale.setScalar((0.35 + 0.55 * e) * q.s); s.material.opacity = (1 - q.t) * 0.75;
    }
  }
}
