// Paper-cutout characters: the skill's toon drawing on a canvas card, with a white paper margin.
import * as THREE from "three";
import { Pen, bodyFront, Outfit, FrontOpts, INK } from "./lib/toon";
import { cardShade, CARD_K } from "./lib/cardshade";

export const SU = 0.00216, TOP = 170;
const GEO = (() => {
  const g = new THREE.PlaneGeometry(700 * SU, (1000 + TOP) * SU);
  g.translate(0, (975 + TOP - (1000 + TOP) / 2) * SU, 0);
  return g;
})();
export const ADENO: Outfit = { jacket: "#8d86e0", pants: "#6a63c4", boots: "#fff6e6", hat: "nightcap", cap: "#5b57c0", buttons: "#fff6e6", build: "kid" };
export const CAFF: Outfit = { jacket: "#a3592a", pants: "#6b3518", boots: "#fff6e6", hat: "nightcap", cap: "#e8702a", buttons: "#ffd23d", build: "kid" };

/** our own lab rat */
const rat = (p: Pen, o: FrontOpts) => {
  const G = "#b9b4c4", P = "#f2a7b4", a = ((o.lean ?? 0) * Math.PI) / 180, up = o.armK ?? 0;
  p.rot = [a, 300, 960]; p.ol = 10;
  p.line([[370, 930], [480, 940], [520, 860], [570, 850]], P, 12);
  for (const s of [-1, 1]) p.ell(300 + s * 55, 955, 46, 20, P);
  p.ell(300, 800, 118, 165, G); p.ell(300, 830, 78, 115, "#e9e5f0", 0);
  for (const s of [-1, 1]) { p.ell(300 + s * 98, 500, 66, 70, G); p.ell(300 + s * 98, 505, 42, 46, P, 0); }
  p.ell(300, 590, 122, 112, G);
  for (const s of [-1, 1]) {
    p.ell(300 + s * 44, 570, 24, 28, "#ffffff", 6);
    p.ell(300 + s * 40, 574 - (o.look ?? 0) * 6, 12, o.blink ? 2 : 14, INK, 0);
    for (const k of [-1, 0, 1]) p.line([[300 + s * 40, 628 + k * 6], [300 + s * 170, 620 + k * 24]], INK, 3, false);
  }
  p.poly([[288, 650], [312, 650], [312, 676], [288, 676]], "#ffffff", 5);
  p.ell(300, 615, 17, 13, P, 6);
  for (const s of [-1, 1]) p.line([[300 + s * 92, 750], [300 + s * 160, 760 - up * 70], [300 + s * (150 + 20 * up), 800 - up * 210]], G, 24);
  p.rot = null;
};

export class Card {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; tex: THREE.CanvasTexture; key = "";
  cv = document.createElement("canvas"); tmp = document.createElement("canvas");
  constructor(parent: THREE.Object3D, public K: number) {
    for (const c of [this.cv, this.tmp]) { c.width = 700 * K; c.height = (1000 + TOP) * K; }
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.mesh = new THREE.Mesh(GEO, this.mat); CARD_K.uPx.value = 1;
    this.mesh.receiveShadow = true; this.mesh.castShadow = true; parent.add(this.mesh);
  }
  draw(kind: "A" | "C" | "R", opts: FrontOpts) {
    const key = kind + JSON.stringify(opts);
    if (key === this.key) return;
    this.key = key;
    const { K } = this, g = this.cv.getContext("2d")!, t = this.tmp.getContext("2d")!, W = this.cv.width, H = this.cv.height;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(K, 0, 0, K, 50 * K, TOP * K);
    if (kind === "R") rat(new Pen(g), opts); else bodyFront(new Pen(g), kind === "A" ? ADENO : CAFF, opts);
    g.setTransform(1, 0, 0, 1, 0, 0);
    t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, W, H); t.drawImage(this.cv, 0, 0);
    t.globalCompositeOperation = "source-in"; t.fillStyle = "#fffaf0"; t.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "destination-over";
    for (const r of [5, 10]) for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.drawImage(this.tmp, Math.cos(a) * r * K, Math.sin(a) * r * K); }
    g.globalCompositeOperation = "source-over"; this.tex.needsUpdate = true;
  }
}
